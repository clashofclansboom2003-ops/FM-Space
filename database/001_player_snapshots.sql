begin;
create extension if not exists pg_trgm;
create schema if not exists scouting;
revoke all on schema scouting from public;
create table scouting.snapshot (
  edition text not null check (edition in ('pc','touch')),
  update_key text not null check (update_key ~ '^[a-z0-9][a-z0-9_-]{0,63}$' and update_key not like 'demo-%'),
  metadata jsonb not null,
  import_hash text not null,
  public_approved boolean not null default false,
  is_current boolean not null default false check (not is_current or public_approved),
  primary key (edition, update_key)
);
create unique index snapshot_current on scouting.snapshot (edition) where is_current;
create table scouting.player (
  edition text not null,
  update_key text not null,
  id text not null check (id ~ '^[a-z0-9][a-z0-9_-]{0,63}$'),
  sort_name text not null,
  data jsonb not null,
  primary key (edition, update_key, id),
  foreign key (edition, update_key) references scouting.snapshot (edition, update_key)
);
create index player_browse on scouting.player (edition, update_key, sort_name, id);
create table scouting.term (
  edition text not null,
  update_key text not null,
  id text not null,
  term text not null,
  primary key (edition, update_key, id, term),
  foreign key (edition, update_key, id) references scouting.player (edition, update_key, id)
);
create index term_search on scouting.term using gin (term gin_trgm_ops);
create table scouting.verified_match (
  pc_edition text generated always as ('pc') stored,
  pc_update text not null,
  pc_id text not null,
  touch_edition text generated always as ('touch') stored,
  touch_update text not null,
  touch_id text not null,
  evidence text not null,
  primary key (pc_update, pc_id),
  unique (touch_update, touch_id),
  foreign key (pc_edition, pc_update, pc_id) references scouting.player (edition, update_key, id),
  foreign key (touch_edition, touch_update, touch_id) references scouting.player (edition, update_key, id)
);
create view scouting.public_snapshots as
  select edition, update_key, metadata, is_current from scouting.snapshot where public_approved;
create view scouting.public_players as
  select p.* from scouting.player p join scouting.public_snapshots s using (edition, update_key);
create view scouting.public_terms as
  select t.* from scouting.term t join scouting.public_snapshots s using (edition, update_key);
create view scouting.public_matches as
  select m.pc_update, m.pc_id, m.touch_update, m.touch_id from scouting.verified_match m
  join scouting.public_snapshots p on p.edition = 'pc' and p.update_key = m.pc_update
  join scouting.public_snapshots t on t.edition = 'touch' and t.update_key = m.touch_update;
revoke all on all tables in schema scouting from public;
commit;
