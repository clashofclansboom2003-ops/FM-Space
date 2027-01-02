"""Collect FM Blog FM27 player profiles into a resumable local JSONL file."""

import argparse
import csv
import gzip
import json
import re
import sys
import time
import unicodedata
from concurrent.futures import FIRST_COMPLETED, ThreadPoolExecutor, wait
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen


BASE = "https://www.footballmanagerblog.org"
GROUPS = {
    "goalkeeping": "Aerial Reach|Command Of Area|Communication|Eccentricity|Handling|Kicking|One-on-ones|Reflexes|Rushing out|Punching|Throwing",
    "technical": "Crossing|Dribbling|Finishing|First Touch|Heading|Long Shots|Marking|Passing|Tackling|Technique|Corners|Free-kick taking|Long Throws|Penalties",
    "mental": "Aggression|Anticipation|Bravery|Composure|Concentration|Decisions|Determination|Flair|Leadership|Off the ball|Positioning|Teamwork|Vision|Work Rate",
    "physical": "Acceleration|Agility|Balance|Jumping reach|Natural Fitness|Pace|Stamina|Strength",
    "hidden": "Adaptability|Ambition|Consistency|Big Matches|Professional Habits|Pressure Handling|Commitment|Fair Play|Emotional Control|Tactical Flexibility|Discipline|Durability|Stability",
}
PATTERNS = {key: re.compile(r"\b(" + values + r")\s+(\d{1,2})\b", re.I) for key, values in GROUPS.items()}


class VisibleText(HTMLParser):
    def __init__(self):
        super().__init__()
        self.parts = []
        self.skip = 0

    def handle_starttag(self, tag, attrs):
        if tag in ("script", "style"):
            self.skip += 1

    def handle_endtag(self, tag):
        if tag in ("script", "style"):
            self.skip -= 1

    def handle_data(self, data):
        if not self.skip and data.strip():
            self.parts.append(" ".join(data.split()))


def get(url):
    for attempt in range(4):
        try:
            with urlopen(Request(url, headers={"User-Agent": "FM-Space research importer", "Accept": "text/html", "Accept-Encoding": "gzip"}), timeout=20) as response:
                body = response.read()
                if response.headers.get("Content-Encoding") == "gzip":
                    body = gzip.decompress(body)
                return body.decode("utf-8", "replace")
        except HTTPError as error:
            if error.code not in (429, 500, 502, 503, 504) or attempt == 3:
                raise
            delay = error.headers.get("Retry-After")
            time.sleep(min(float(delay), 60) if delay and delay.isdigit() else 2**attempt)
        except URLError:
            if attempt == 3:
                raise
            time.sleep(2**attempt)


def slug(name):
    ascii_name = unicodedata.normalize("NFKD", name).encode("ascii", "ignore").decode().lower()
    return re.sub(r"-+", "-", re.sub(r"[^a-z0-9]+", "-", ascii_name)).strip("-")


def load_players(path):
    if path.suffix.lower() == ".csv":
        with path.open(newline="") as stream:
            players = [(row["name"].strip(), row["id"].strip()) for row in csv.DictReader(stream)]
    else:
        players = [match.groups() for line in path.read_text().splitlines() if (match := re.fullmatch(r"\| (.+?) \| (\d+) \|", line))]
    if not players or any(not re.fullmatch(r"\d+", uid) or not name for name, uid in players):
        raise ValueError("Input must contain player names and numeric FM IDs")
    if len({uid for _, uid in players}) != len(players):
        raise ValueError("Duplicate FM ID in input")
    return players


def section(text, start, end):
    match = re.search(re.escape(start) + r"(.*?)" + re.escape(end), text, re.S)
    if not match:
        raise ValueError(f"Missing profile section: {start} → {end}")
    return match.group(1).strip()


def numbers(text, group):
    return {name: int(value) for name, value in PATTERNS[group].findall(text)}


def parse_profile(html, expected_name, uid, url, version):
    embedded = re.search(r'<script id="fm27-page-data" type="application/json">(.*?)</script>', html, re.S)
    if not embedded:
        raise ValueError("Missing profile identity data")
    payload = json.loads(embedded.group(1))
    player = payload["player"]
    if str(player["uid"]) != uid or payload["entity"]["name"].casefold() != expected_name.casefold():
        raise ValueError("FM ID or player name does not match input")

    parser = VisibleText()
    parser.feed(html)
    page = " ".join(parser.parts)
    profile = section(page, "FM27 Database / Players /", "Find an alternative")
    if f"ID {uid}" not in profile:
        raise ValueError("FM ID is absent from visible profile")
    overview = section(profile, f"ID {uid}", "Attributes Info Compare")
    attributes_text = section(profile, "Role Fit", "Key Preferred Attribute ratings")
    attributes = {}
    for group in ("goalkeeping", "technical", "mental", "physical"):
        attributes[group] = numbers(attributes_text, group)
    if sum(map(len, attributes.values())) < 30:
        raise ValueError("Too few individual attributes on profile")
    hidden = numbers(section(profile, "Hidden attributes +", "Player development"), "hidden")
    if len(hidden) < 10:
        raise ValueError("Too few hidden attributes on profile")
    ability = re.search(r"Current Ability (\d+) Potential Ability (\d+)", overview)
    feet = re.search(r"Left foot (\d+) /99 Right foot (\d+) /99 Height (\d+) cm", profile)
    age = re.search(r"(\d+) years old \(([^)]+)\)", overview)
    value = re.search(r"Value ([^ ]+)", overview)
    wage = re.search(r"Weekly wage ([^ ]+ p/w)", overview)
    contract = re.search(r"Contract until (\d{1,2}/\d{1,2}/\d{4})", overview)
    if not ability or not feet:
        raise ValueError("Missing ability, foot, or height values")
    traits = section(profile, "Description Player traits", "Compare players")
    return {
        "id": uid, "name": expected_name, "source_url": url,
        "source_database_version": version, "fetched_at": datetime.now(timezone.utc).isoformat(),
        "scale": "FM Blog 1–99", "current_ability": int(ability[1]), "potential_ability": int(ability[2]),
        "age": int(age[1]) if age else None, "birth_date_text": age[2] if age else None,
        "value_text": value[1] if value else None, "weekly_wage_text": wage[1] if wage else None,
        "contract_end_text": contract[1] if contract else None,
        "positions": player["positions"], "position_levels": player["positionLevels"],
        "left_foot": int(feet[1]), "right_foot": int(feet[2]), "height_cm": int(feet[3]),
        "attributes": attributes, "hidden_attributes": hidden,
        "in_possession_roles": player["ip"], "out_of_possession_roles": player["oop"],
        "overview_text": overview, "traits_text": traits,
        "development_text": section(profile, "Player development", "Career history"),
        "career_history_text": profile.split("Career history", 1)[1].strip() if "Career history" in profile else "",
        "profile_text": profile,
    }


def collect(item, version):
    name, uid = item
    url = f"{BASE}/database/fm27/players/{uid}-{slug(name)}"
    return parse_profile(get(url), name, uid, url, version)


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--input", type=Path, default=Path("docs/player-ids-2028-save.md"))
    cli.add_argument("--output", type=Path, default=Path("data/fmblog-squad.jsonl"))
    cli.add_argument("--workers", type=int, default=8)
    args = cli.parse_args()
    if not 1 <= args.workers <= 16:
        cli.error("--workers must be between 1 and 16")
    players = load_players(args.input)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    existing = {}
    if args.output.exists():
        with args.output.open() as stored:
            for line in stored:
                record = json.loads(line)
                existing[record["id"]] = record["name"]
    if any(uid in existing and existing[uid].casefold() != name.casefold() for name, uid in players):
        raise ValueError("Existing output has an ID/name conflict")
    pending = [(name, uid) for name, uid in players if uid not in existing]
    if not pending:
        print(f"Already stored {len(players)} players; 0 fetched")
        return
    listing = get(f"{BASE}/database/fm27/players")
    version_match = re.search(r"Database version (\d+\.\d+\.\d+)", listing)
    if not version_match:
        raise ValueError("Could not verify FM Blog database version")
    version = version_match[1]
    start = time.perf_counter()
    failed = []
    with args.output.open("a") as output, ThreadPoolExecutor(max_workers=args.workers) as pool:
        iterator = iter(pending)
        running = {pool.submit(collect, item, version): item for item in (next(iterator, None) for _ in range(args.workers)) if item}
        completed = 0
        while running:
            done, _ = wait(running, return_when=FIRST_COMPLETED)
            for task in done:
                item = running.pop(task)
                try:
                    record = task.result()
                    output.write(json.dumps(record, ensure_ascii=False) + "\n")
                    output.flush()
                    completed += 1
                except Exception as error:
                    failed.append((item[1], str(error)))
                following = next(iterator, None)
                if following:
                    running[pool.submit(collect, following, version)] = following
    elapsed = time.perf_counter() - start
    print(f"FM Blog {version}: {completed}/{len(pending)} fetched in {elapsed:.2f}s ({completed / elapsed:.2f} players/s); {len(existing)} previously stored")
    for uid, reason in failed:
        print(f"FAILED {uid}: {reason}", file=sys.stderr)
    if failed:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
