# Which stories can the 2026 data tell?

Research for issue #3 (map: #2, Wrapped 2026). Throwaway branch, never merged.

**Answer in short:** almost everything a Wrapped video wants is computable, and the real data has strong stories. The best are: one player wins 75% of games alone but 48% with friends; the full five-stack is the group's *worst* line-up (46%, against 57% for duos); Kai'Sa killed the roster 1,551 times; one player pinged 49,593 times (60 a game); one played 61 games during Tết week; the year's highest damage (104,300) came in a 71-minute loss. The ranked list with values is in section 3.

Players are anonymised as **P1 to P10**. The labels follow the bot's own order of the `players` table (sorted by lower-cased Riot ID), so they stay the same across reruns. The mapping to real players, the full per-player output and the scripts are kept locally in the git-ignored `private/wrapped-2026/` folder.

## 1. Sources and scope

- **Database:** the live SQLite file on the bot server, opened read-only (`mode=ro`). A single niced Python pass streamed one compact extract (2,795 games) to a local machine, and all analysis ran there.
- **Tables used:** `matches.data` (normalized `Match` JSON, `src/model.rs`), `raw_matches.data` and `raw_timelines.data` (gzip-compressed Riot match-v5 match and timeline JSON, `gzip()` / `gunzip()` in `src/store.rs`), `ranks` (rank snapshots, `Rank` in `src/model.rs`) and `players`.
- **Tracked games:** queue 420 or 440, or queue 0 with 6 or more tracked participants (`RANKED` / `IN_HOUSE` in `src/store.rs`). The window is `ended_at` from 2026-01-01 00:00 to 2026-11-30 23:59:59 Asia/Ho_Chi_Minh (unix 1767200400 to 1796058000). Hours and days below are local (UTC+7), taken from game start.
- **Counted games:** 2,795 tracked games. 49 remakes (`remake`, which is Riot's `gameEndedInEarlySurrender`) and 2 games without any roster player are left out, which leaves **2,744 games**. "Win rate" (WR) always means the roster side's result.

## 2. Catalogue of computable stats

Each stat lists its source. **N** = normalized `matches.data`. **R** = raw match payload (`info.participants[]`, including `challenges`, plus `info.teams[]`). **T** = timeline (`info.frames[].participantFrames` every 60 s, and `events`). **K** = `ranks` table.

### Volume and habits
| Stat | Source | Notes |
|---|---|---|
| Games, wins, WR, Solo/Flex split, hours played | N | `duration`, `queue`, `win` |
| Games and WR per month, weekday, hour of day | N | `started_at` / `ended_at` in local time |
| Busiest day, active days, longest gap | N | |
| Sessions (games less than 60 min apart): count, longest, W–L, "ended on a win" | N | |
| Streaks: longest win and loss run, with dates | N | the same logic as `highlights::Streak`, over Solo and Flex together |
| First and last game of the year, New Year's game, Tết week | N | |
| Remakes per player | N | |
| Summoner level at the start and end of the year | R | `summonerLevel` |

### Champions and matchups
| Stat | Source | Notes |
|---|---|---|
| Most played, distinct champions, one-trick share, best and worst champion (15+ games) | N | |
| Champions dropped or picked up between the two halves of the year | N | |
| Nemesis and victim per player (enemy champion WR, 10+ games) | N | the same idea as `highlights::Matchups` |
| Group-wide most-faced enemy champions, best and worst matchups | N | |
| Champion that killed each player most often; deaths to non-champions | T | `CHAMPION_KILL` events, `killerId` 0 = turret, minion or monster |
| Bans by the roster's teams, per player | R | `teams[].bans`; `pickTurn` lines up with `participantId` in all 27,440 bans |

### Fights and performance
| Stat | Source | Notes |
|---|---|---|
| K/D/A totals, KDA, kill participation, damage share, DPM, vision per minute | N, R | `challenges.killParticipation`, `teamDamagePercentage`, … |
| Single-game records: kills, deaths, assists, damage, CS, vision, gold, CS/min | N | |
| Pentas, quadras, triples (with champion and date) | R | older normalized rows lack these fields, so use the raw payload |
| Deathless wins, the most deaths with zero kills | N | |
| Solo kills, outnumbered kills, kills under own turret, saves of an ally from death, flawless aces, buffs stolen, epic monster steals | R | `challenges.*` |
| First blood: killer and victim, earliest first-blood death, deaths before 3:00, median time of first death | T | |
| Shutdown gold given and taken | T | `shutdownBounty` |
| Time spent dead, longest time alive | R | `totalTimeSpentDead`, `longestTimeSpentLiving` |
| Flash casts | R | `summonerNCasts` where `summonerNId == 4` |
| Pings by type | R | `allInPings`, `onMyWayPings`, `enemyMissingPings`, `commandPings`, … (14 types) |
| Skillshots hit and dodged, ability uses | R | `challenges.*`, `abilityUses` |
| Item undos | T | `ITEM_UNDO` events |

### Games and teams
| Stat | Source | Notes |
|---|---|---|
| Duos and stacks: games together and WR per pair; WR by number of roster players | N | there are no games with roster players on both teams |
| Recurring outsiders (non-roster teammates and opponents) | R | by puuid; anonymous only |
| Comebacks and throws: the biggest team gold deficit overcome, the biggest lead lost | T | team gold summed from each 60 s frame |
| Lane gold difference at 14:00 against the opponent in the same position | T, N | `teamPosition` |
| Barons, elders, dragon souls (ours against theirs) | T | `ELITE_MONSTER_KILL`, `DRAGON_SOUL_GIVEN` |
| Losses by surrender, wins by enemy surrender | R | `gameEndedInSurrender` |

### Rank (LP)
| Stat | Source | Notes |
|---|---|---|
| Start, end, peak and low rank per queue; net LP | K | **only from 2026-09-30** (see section 4) |
| LP per game, best and worst game, tier promotions and demotions | N | `lp_delta`, `rank_before`, `rank_after`: **only from October** |

## 3. Candidate stories, ranked

Ranked by how striking, surprising or funny each is for a friend-group video. Every value is from the real data.

| # | Story | Who | Values |
|---|---|---|---|
| 1 | **Different person alone.** Wins 75% of games with no other roster player, but 48% with friends. | P10 | alone 118 games at 75% (Solo/Duo 53 games at 77%); with friends 526 games at 48% |
| 2 | **The five-stack curse.** The more of us in a game, the worse it goes: a full 5-stack is the worst line-up. | group | WR by roster players in the game: 1 → 52% (1,595), 2 → 57% (339), 3 → 52% (292), 4 → 53% (251), 5 → 46% (267, all Flex) |
| 3 | **Kai'Sa, public enemy #1.** The most-faced enemy champion and the top killer of 7 of the 10 players. | group | faced in 391 games; killed roster players 1,551 times (next: Graves 1,024, Sylas 1,004); killed P6 alone 309 times |
| 4 | **The ping machine.** | P4 | 49,593 pings (60.2 a game; the group's next highest is 46.4, the quietest 14.2). The group as a whole: 162,233 pings |
| 5 | **Tết marathon.** | P1 | 61 of the group's 92 games in Tết week (14–22 Feb); 19 games on 20 Feb (the 4th day of Tết), including a 15-game, 8.9-hour session (7–8) |
| 6 | **104,300 damage and still lost.** The year's longest game. | P5 | Zed 28/18/14, 104,300 damage to champions, 31,923 gold, 71 minutes, loss (26 Oct) |
| 7 | **The Yasuo paradox.** The roster's teams ban Yasuo more than anything, yet beat him most of the time. | group | Yasuo banned 868 times (top ban for 8 of 10 players); against Yasuo the group wins 60% (167 games). Zed: 60% in 253 games |
| 8 | **The champion collector.** | P6 | 154 different champions in 821 games (the whole group used 173); the most played was only 61 games |
| 9 | **13 up, 13 down.** | P10 | a 13-game win streak (9–15 May) and a 13-game loss streak (18–25 Sep) |
| 10 | **Summer vanishing act, October explosion.** | group | 108 / 118 / 111 / 85 games in May–Aug (only 4 players active in June–July); October 611 games (22% of the year); busiest day 20 Sep (34 games). The summer WR was the best: May 65% |
| 11 | **Poppy: 0–10.** | P8 | 0 wins in 10 games against Poppy |
| 12 | **Three pentas, one on Halloween.** | P6, P8, P2 | P6 Smolder (2 Feb), P8 Jhin (31 Oct, Halloween), P2 Lucian (8 Nov). The group: 51 quadras, 433 triples |
| 13 | **The climber.** | P3 | Flex Master I 154 → 411 LP (peak 29 Nov); Solo/Duo Emerald I → Diamond II (promoted 8 Nov); +594 LP over games with known LP; the best lane at 14:00: +517 gold on average, ahead in 63% of games |
| 14 | **Master and back.** | P2 | reached Master in Flex (21 Oct), peaked at 234 LP (30 Oct), ended at Diamond I 43 LP; 23 deathless wins; the best KDA (3.68); first-blood victim in only 4.9% of games (the group's lowest) |
| 15 | **37 kills.** The year's top kill game. | P6 | Locke 37/9/11, 43 minutes, win (13 Aug) |
| 16 | **Throwers and comeback kids.** | group | 126 losses after leading by 5k+ gold, 119 wins after trailing by 5k+. Biggest throw: +11,944 gold at 30:00, lost (4 Feb, P2 P6 P8 P9). Biggest comeback: −10,671 at 21:00, won (18 Sep, 5-stack P3 P6 P7 P8 P10). P6 is in the most of both (46 throws, 35 comebacks) |
| 17 | **Perfectly balanced Barons.** | group | Barons taken 1,472 against 1,469 conceded. Elders 124 against 79 |
| 18 | **Loyal to Caitlyn.** | P4 | Caitlyn 175 games at 45% (the worst of P4's champions with 15+ games), next to Lulu 250 games at 54%; only 28 champions all year. Lulu is the group's champion of the year (286 games) |
| 19 | **Rock bottom to the top.** | P4 | a 14-game loss streak (2–6 Sep; September WR 28%), then an 11-game win streak (18–20 Oct); a 20-game, 12.2-hour session (30 Oct 12:42 → 31 Oct 00:57) |
| 20 | **The pure support.** | P7 | 551 kills and 3,745 assists in 240 games; 0 deathless wins; the group's top "saved an ally from death" (275); WR after midnight 30%, otherwise 55% |
| 21 | **The year in numbers.** | group | 2,744 games, 1,341 hours of games (2,699 player-hours), 37,114 kills, 35,776 deaths, 298 hours spent dead, 22,713 Flashes, 86,080 wards, 67.3M gold, 173 champions |
| 22 | **The Emerald–Diamond yo-yo.** | P8 | crossed the Emerald/Diamond line 6 times between 21 Oct and 5 Nov (Flex) |
| 23 | **Happy New Year?** | group | the year's first game: 1 Jan 01:08, a 5-stack (P1 P4 P6 P8 P10), lost. The last game in the window: 30 Nov 22:47, P7 + P10, won |
| 24 | **The 11th member.** | outsider | one non-roster player played 127 games on the roster's side (Jan–Nov); the top four outsiders each passed 75 games, all at about 58% WR (above the roster's 51%) |
| 25 | **The group's real nemesis: Ryze.** | group | 36% WR in 67 games against Ryze; Kayn 40% (62). P5 and P10 each fall to Kayn (20% and 27%) |
| 26 | **22 deaths.** The year's worst game. | P1 | Lux 1/22/14 (26 Oct, loss); also the longest loss streak in the group outside P4 and P10: 11 (27 Feb – 5 Mar) |
| 27 | **Night owls.** | group | the peak start hour is 22:00 (313 games); 214 games started between 00:00 and 04:59 (50% WR); the earliest-morning starts were around 05:10–05:50 in January |
| 28 | **Duo of the year.** | P6 + P8 | the most games together: 424 at 48%; the best pair with 40+ games: P5 + P9, 50 games at 64% |

Other per-player numbers that could fill scenes (per game unless stated):

| | Games | WR | Main role | Top champion | KDA | Pings | Flash | Hours dead |
|---|---|---|---|---|---|---|---|---|
| P1 | 583 | 51.5 | Jungle | Xerath 45 | 2.36 | 20.0 | 4.30 | 37.4 |
| P2 | 429 | 50.8 | Jungle | Lee Sin 30 | 3.68 | 20.3 | 3.79 | 18.3 |
| P3 | 443 | 51.9 | Top | K'Sante 46 | 2.66 | 14.2 | 3.98 | 24.8 |
| P4 | 824 | 51.3 | Support | Lulu 250 | 3.01 | 60.2 | 4.12 | 36.7 |
| P5 | 626 | 47.9 | Top | Jayce 92 | 2.00 | 31.0 | 4.45 | 40.7 |
| P6 | 821 | 50.7 | Support | Senna 61 | 2.65 | 18.0 | 4.23 | 48.4 |
| P7 | 240 | 52.9 | Support | Nautilus 68 | 2.45 | 15.8 | 4.74 | 12.9 |
| P8 | 678 | 50.1 | Top | Kled 63 | 2.71 | 22.1 | 3.89 | 34.3 |
| P9 | 200 | 53.0 | Bottom | Xayah 30 | 2.47 | 46.4 | 3.92 | 10.6 |
| P10 | 644 | 53.4 | Middle | Akali 122 | 2.81 | 36.9 | 4.05 | 33.8 |

## 4. Data quality

- **No in-house customs.** There is no queue-0 game in the window at all, so the `IN_HOUSE` rule adds nothing. Tracked games are 2,073 Flex (74%) and 722 Solo/Duo. Four players (P2, P6, P7, P8) have 7 or fewer Solo/Duo games, so "Solo/Duo" stories only work for P1, P3, P4, P5, P9 and P10.
- **Rank history starts on 30 Sep 2026.** The `ranks` table has no snapshot before 2026-09-30, and `rank_before` / `rank_after` / `lp_delta` on matches are empty before October (all games before then were archived by the quiet backfill). An "LP journey" can only cover October and November. Earlier peaks are unknown. P6, P7 and P8 have no Solo/Duo rank snapshots at all.
- **Two games without roster players.** Two Solo/Duo games on 30 Sep 2026 (23:09 and 23:41) are stored with no tracked participant and have no raw payload or timeline. Most likely a roster account changed around the switch to live tracking. They are excluded.
- **Raw coverage is otherwise complete.** All other 2,793 games have both a raw payload and a timeline.
- **Older normalized rows lack newer fields** (`penta_kills`, `quadra_kills`, `game_version`, …: missing on backfilled rows). Sums over `matches.data` undercount them (41 quadras there, against 51 in the raw payloads), so read these from `raw_matches`.
- **Summer gap.** June and July have only 4 active players and about 115 games each. That is real inactivity, not missing data: the longest gap with no game by anyone is 4 days.
- **Suspicious challenge counters.** `challenges.fistBumpParticipation` is large for one player only (2,292 against 0–179 for the others), and `maxKillDeficit` does not add up meaningfully. Avoid both. Ping types are Riot's field names; do not label `enemyMissingPings` as the "?" ping without checking.
- **"Alone"** means no other *roster* player in the game; the player may still be queued with outsiders (four outsiders played 78–127 games with the roster).
- **Comebacks and throws** use team gold at 60-second frames, so a lead between two frames is not seen.
