# FM27 public database test

Test set: the 28 distinct FM27 player names and unique IDs transcribed from the user-provided screenshots in [player-ids-2028-save.md](player-ids-2028-save.md). These websites describe FM27 baseline data, not the user’s 2028 save. No data was imported into the application.

## Results

| Source | Matching ID and name | Full individual profile | Practical information score* |
| --- | ---: | ---: | ---: |
| [FM Blog FM27](https://www.footballmanagerblog.org/database/fm27/players) | 28/28 | 28/28 | **80/100** |
| [FM27 Database Wiki](https://fm27database.wiki/players/) | 28/28 | 21/28 | **75/100** |

*The score tests the information shown in a complete profile: exact name and ID (10), individual numeric attributes (30), hidden attributes (10), CA/PA and positions (15), feet and height (10), club and contract (5), native FM 1–20 scale (10), and reputation and personality (10). FM Blog scores 80 for each verified full page: its displayed attributes use 1–99, and reputation/personality were not found. Wiki full pages score 100 on this rubric. The practical score multiplies that full-profile score by the proportion with a full page: 80 × 28/28 = 80; 100 × 21/28 = 75. Wiki index-only records are deliberately excluded from this full-profile score; they still provide partial information.

## Source characteristics

- **FM Blog:** The listing reports 473,920 matching players and labels itself FM27 database version 27.2.1. All 28 tested player URLs returned a matching name and FM ID, individual numeric attributes, a hidden-attributes section, CA/PA, positions, preferred-foot values, height, club, and contract information. Its displayed attribute scores use a derived 1–99 scale, not native FM 1–20. Its public delivery method was HTML profile pages; a complete bulk download or API was not verified.
- **FM27 Database Wiki:** The listing and public index manifest report 521,488 players (men and women), with 41,995 full profile pages. It labels the data FM27 database 2700, version 27.1.1, exported 2026-12-07. Its full pages show native 1–20 attributes, hidden attributes, CA/PA, reputation, personality, positions, feet, height, club, and contracts. Public JSON index chunks contain all 28 tested IDs and some 1–20 attribute values even where no full page exists. The index-only records lack some full-profile fields. A complete bulk file with full attributes for every indexed player was not verified.
- **Data quality:** The Wiki index record for Ashton Muir (`2000191899`) reports height `65354`, an invalid value. It has only two populated attribute characters and no full profile page. Any ingestion would need validation and missing-value handling.
- **Scope:** These sources have different FM27 versions. Their values should not be silently combined into one apparent snapshot. Neither site was verified to grant bulk republication rights. This report tests availability and information quality; it is not an approval to ingest either entire dataset.

## Per-player result

“Index only” means the Wiki ID and name matched its public JSON index, but no full player page was available. The FM Blog column links to the verified individual profile.

| Player | FM ID | FM Blog | FM27 Database Wiki |
| --- | ---: | --- | --- |
| Cieran Slicker | `28126243` | [Full profile](https://www.footballmanagerblog.org/database/fm27/players/28126243-cieran-slicker) | Index only (36 populated attribute values) |
| Emanuele Lulli | `2000298875` | [Full profile](https://www.footballmanagerblog.org/database/fm27/players/2000298875-emanuele-lulli) | [Full profile](https://fm27database.wiki/players/emanuele-lulli/) |
| Dylan Leonard | `2000258267` | [Full profile](https://www.footballmanagerblog.org/database/fm27/players/2000258267-dylan-leonard) | [Full profile](https://fm27database.wiki/players/dylan-leonard/) |
| Adebola Oluwo | `2000050758` | [Full profile](https://www.footballmanagerblog.org/database/fm27/players/2000050758-adebola-oluwo) | [Full profile](https://fm27database.wiki/players/adebola-oluwo/) |
| Hodei Arrillaga | `2000386080` | [Full profile](https://www.footballmanagerblog.org/database/fm27/players/2000386080-hodei-arrillaga) | [Full profile](https://fm27database.wiki/players/hodei-arrillaga/) |
| Joe Powell | `28106490` | [Full profile](https://www.footballmanagerblog.org/database/fm27/players/28106490-joe-powell) | [Full profile](https://fm27database.wiki/players/joe-powell/) |
| Toni Langsteiner | `2000465705` | [Full profile](https://www.footballmanagerblog.org/database/fm27/players/2000465705-toni-langsteiner) | [Full profile](https://fm27database.wiki/players/toni-langsteiner/) |
| Charlie Webster | `2000018177` | [Full profile](https://www.footballmanagerblog.org/database/fm27/players/2000018177-charlie-webster) | [Full profile](https://fm27database.wiki/players/charlie-webster/) |
| Luke Molyneux | `28099481` | [Full profile](https://www.footballmanagerblog.org/database/fm27/players/28099481-luke-molyneux) | [Full profile](https://fm27database.wiki/players/luke-molyneux/) |
| Kelly Nmai | `2000125434` | [Full profile](https://www.footballmanagerblog.org/database/fm27/players/2000125434-kelly-nmai) | [Full profile](https://fm27database.wiki/players/kelly-nmai/) |
| Noah Ringbeck | `2000392397` | [Full profile](https://www.footballmanagerblog.org/database/fm27/players/2000392397-noah-ringbeck) | [Full profile](https://fm27database.wiki/players/noah-ringbeck/) |
| Henry Gray | `2000127883` | [Full profile](https://www.footballmanagerblog.org/database/fm27/players/2000127883-henry-gray) | Index only (18 populated attribute values) |
| Jordan Williams | `29175037` | [Full profile](https://www.footballmanagerblog.org/database/fm27/players/29175037-jordan-williams) | [Full profile](https://fm27database.wiki/players/jordan-williams/) |
| Will Aimson | `29107135` | [Full profile](https://www.footballmanagerblog.org/database/fm27/players/29107135-will-aimson) | Index only (36 populated attribute values) |
| Dan Scarr | `90065502` | [Full profile](https://www.footballmanagerblog.org/database/fm27/players/90065502-dan-scarr) | [Full profile](https://fm27database.wiki/players/dan-scarr/) |
| Zach Awe | `2000047214` | [Full profile](https://www.footballmanagerblog.org/database/fm27/players/2000047214-zach-awe) | Index only (36 populated attribute values) |
| Ben Nelson | `2000023537` | [Full profile](https://www.footballmanagerblog.org/database/fm27/players/2000023537-ben-nelson) | [Full profile](https://fm27database.wiki/players/ben-nelson/) |
| Joe Johnson | `2000197961` | [Full profile](https://www.footballmanagerblog.org/database/fm27/players/2000197961-joe-johnson) | [Full profile](https://fm27database.wiki/players/joe-johnson/) |
| Luke Fahrenhorst | `2000512563` | [Full profile](https://www.footballmanagerblog.org/database/fm27/players/2000512563-luke-fahrenhorst) | [Full profile](https://fm27database.wiki/players/luke-fahrenhorst/) |
| Elliot Bonds | `223133` | [Full profile](https://www.footballmanagerblog.org/database/fm27/players/223133-elliot-bonds) | [Full profile](https://fm27database.wiki/players/elliot-bonds/) |
| Brendan Wiredu | `29164970` | [Full profile](https://www.footballmanagerblog.org/database/fm27/players/29164970-brendan-wiredu) | [Full profile](https://fm27database.wiki/players/brendan-wiredu/) |
| Sam Rak-Sakyi | `2000108696` | [Full profile](https://www.footballmanagerblog.org/database/fm27/players/2000108696-sam-rak-sakyi) | Index only (32 populated attribute values) |
| Kallum Cesay | `28127310` | [Full profile](https://www.footballmanagerblog.org/database/fm27/players/28127310-kallum-cesay) | Index only (36 populated attribute values) |
| Ashton Muir | `2000191899` | [Full profile](https://www.footballmanagerblog.org/database/fm27/players/2000191899-ashton-muir) | Index only (2 populated attribute values) |
| Patrik Johnsen | `2000465585` | [Full profile](https://www.footballmanagerblog.org/database/fm27/players/2000465585-patrik-johnsen) | [Full profile](https://fm27database.wiki/players/patrik-johnsen/) |
| Macaulay Langstaff | `95040954` | [Full profile](https://www.footballmanagerblog.org/database/fm27/players/95040954-macaulay-langstaff) | [Full profile](https://fm27database.wiki/players/macaulay-langstaff/) |
| Benoný Breki Andrésson | `2000092884` | [Full profile](https://www.footballmanagerblog.org/database/fm27/players/2000092884-benony-breki-andresson) | [Full profile](https://fm27database.wiki/players/benony-breki-andresson/) |
| Gabriel Kulla | `2000364224` | [Full profile](https://www.footballmanagerblog.org/database/fm27/players/2000364224-gabriel-kulla) | [Full profile](https://fm27database.wiki/players/gabriel-kulla/) |

## Practical next step

Use FM Blog as the more complete reference for this 28-player sample. Use Wiki full pages when native 1–20 values, reputation, and personality are needed. Before importing site-wide data, verify a supported bulk access method, field mapping, data validation, and reuse terms. No commit or push was made.
