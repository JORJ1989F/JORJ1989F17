# Dab and the Colourless Book: design checklist audit

Status key: DONE (built and exercised by a headless test or replay), PARTIAL (built in a reduced form), NOT DONE (not built).
This audit is a summary by area, not a line-by-line mapping of the ~300 points. Nothing here was play-tested by a human, and audio, gamepad and touch were not checked.

## List 1: onboarding, movement, pacing, enemies, secrets, risk/reward, structure, map, hazards, polish

| Area | Status | What exists |
|---|---|---|
| Teaching and onboarding | PARTIAL | Penny's "watch me!" demo ghosts, training pits (2 tiles deep) before each new gap type, death tips, first-walker snail in worlds 1-2. No full tutorial level. |
| Movement | DONE | Coyote time, jump buffer, variable jump, ledge step-up forgiveness, dash, run (C / Ctrl), walk, swim stroke, sticky, low gravity. |
| Pacing | PARTIAL | Per-world final gauntlets, mechanics inserted by fraction of each level, GAPY padding, par times. Difficulty curve not playtested. |
| Enemies | PARTIAL | Walkers, dash-kill, stomp tolerance, rollers, spinners, bolt and lob turrets, jets, crushers, swingers. No enemy variety beyond that. |
| Secrets | DONE | Hidden nooks, secret exits, warps, breakable walls, gold drops, 1UPs, shields. Hidden-pit secrets NOT DONE. |
| Risk/reward | PARTIAL | Par bonus, perfect marks, gold drops in hazard spots, bonus levels b1 to b5. |
| Level structure | DONE | 20 levels plus 5 bonus levels, all proven completable by the planner. |
| Map design | PARTIAL | Bonus nodes and a shortcut on the overworld. Never screenshotted or navigated by test. |
| Hazards | PARTIAL | See list 3. |
| Polish | PARTIAL | Shake and effects settings, new-best marks, shield bubble, water fx. |

## List 2: controls and feel

| Area | Status | What exists |
|---|---|---|
| Remapping | PARTIAL | Remap scene adds keys; it cannot remove or unbind existing ones. Not tested by interaction. |
| Assist mode | PARTIAL | 5 hearts. Other assist options (slower game, infinite air) NOT DONE. |
| Glide ability | NOT DONE | |
| Gamepad, touch | NOT DONE | Not checked in this pass. |

## List 3: hazards and traps

| Hazard | Status |
|---|---|
| Ceiling spikes, wall spikes | DONE (wall spikes at the foot of a 2-high wall only) |
| Crushers, swingers, spinners, rollers, jets | DONE |
| Bolt and lob turrets | DONE (cover and range tuning NOT DONE) |
| Water, currents, breath meter | PARTIAL |
| Conveyors, sticky glue | DONE |
| Moving platforms (horizontal, vertical) | DONE |
| Pressure pad and gate | DONE (keys, timed gates NOT DONE) |
| Chase (eraser) and rising tide | DONE |
| Darkness | PARTIAL (b4 only) |
| Mirrored-input zones | PARTIAL (built; never viewed) |
| Slopes, rotating platforms, falling-platform variants, quicksand | NOT DONE |

## Verification run
- Planner: 25 of 25 levels reachable, no unreachable collectibles.
- Replay through the real game code: 20 of 20 non-boss levels won.
- Boss bot: all 5 boss levels won (3 hearts, calmed).
- Enemy-aware bot: won 1-1 to 3-2; levels 3-3 onward unverified.
- Not verified: audio, gamepad, touch, fullscreen, remap interaction, overworld bonus nodes, mirror zone, darkness, chase and tide visuals, assist-mode effect, balance.

## Lists 4 to 7 (added later): enemies, obstacles and traps, character design, health/UI/difficulty/level length

| Area | Status | What exists |
|---|---|---|
| Enemy variants | PARTIAL | Fast walker (red scarf), hopping walker (squash and stretch), spiked walker (stomp hurts, dash kills; worlds 4-5), swooping gull (shake and "!" before the dive). Variants appear in later worlds only. |
| Enemy fairness | PARTIAL | Enemies within 240 px of the spawn point are removed. Swoop dive is telegraphed ~0.5 s. Offscreen enemy sound cues NOT DONE. Winged/shell/burrower/chain-reaction enemies NOT DONE. |
| Crumbling platforms | DONE | Crumble after 40 frames on contact, cracks and shake, return after ~3.5 s. In 5 levels (training version in 2-1). Falling-platform and rotating variants NOT DONE. |
| Obstacles not built | NOT DONE | Slopes, quicksand, slippery ice, bouncy floors, wind, second-pass traps, hidden triggers. |
| Character | PARTIAL | Run animation pace follows speed, skid dust. New sprites (duck, look-up, new idle poses, transformation frames) NOT DONE: the existing art atlas has none. Second playable character NOT DONE. |
| Health and HUD | PARTIAL | Low-health red pulse and beep (1 heart), time turns red over par with a countdown beep in the last 10 s, score counter rolls up. Health-pickup placement and continue system were already present or partial. |
| Difficulty, level length | PARTIAL | Assist mode (5 hearts, slower hazards), bonus levels, par times. Secret hard mode, difficulty options NOT DONE. Level lengths were not re-tuned. |

Verification for this batch: planner 25/25, replay 20/20 non-boss levels, crumble and variant behaviour checked in-page, armored walker and swoop screenshots. The hopping and fast walkers were not screenshotted and enemy balance was not playtested.

## List 8 (added later): story, cutscenes, dialog

| Area | Status | What exists |
|---|---|---|
| Story and cutscenes | DONE earlier | One-sentence premise, 7 animated cutscenes (prologue, 4 world finales, finale, epilogue), Esc skips, Enter advances, text types out and completes on press. |
| Story replay (67) | DONE | Title screen item cycles through the cutscenes you have already seen. |
| Dialog voices (74, 84) | PARTIAL | Speech blips per speaker (narrator, Penny, villain, Dab). Only narrator and Penny captions exist in the story script, so villain and Dab blips and portraits are built but unused. |
| Boss taunts (94) | DONE | One line per boss on arrival. |
| Encouragement and praise (92, 93) | DONE | Penny line every third death; result-card line that depends on stars, perfect runs and deaths. |
| Sequel hint (30) | DONE | Two lines after the credits. |
| Not done | NOT DONE | Choices, varying repeated conversations, extra optional dialog for explorers, hidden story clues in levels, a localisation check, and new cutscene shots (no new shots were painted). |

## Master design reference (about 3,300 items)

Honest scope: I did not implement or individually check ~3,300 items. About half of them are for other kinds of project (top-down adventure, time-travel RPG, multiplayer, store/legal/marketing, team process). Here is how the platformer-relevant sections stand.

| Section group | Status |
|---|---|
| Level design, controls, enemies, obstacles, health, UI, difficulty, level length, story, cutscenes, dialog | See lists 1 to 8 above. Partial overall. |
| Soundtrack and sound effects | PARTIAL. Procedural music per world, ~40 effects, warnings, pitch-rising pickups, speech blips. NOT DONE: layered/dynamic music, hurried music at low time, panned and distance-attenuated sound, separate music/effects volume. |
| Mobile | NOT DONE. No touch controls, safe areas, or low-graphics option beyond the automatic effects scaling. Fixed-timestep physics, offline play and auto-save are in. |
| Game feel and juice | PARTIAL. Hit-stop, adjustable shake, particles, squash/stretch, trails, floating scores, shadow blobs. NOT DONE: camera punch-in, slow-motion on last hit, speed lines. |
| Camera and presentation | PARTIAL. Look-ahead, forward-only chase sections, parallax. NOT DONE: foreground fade, letterbox, photo mode, scanline filter, replay camera. |
| Progression and meta (new) | PARTIAL. Added: ghost of your best clean run, bronze/silver/gold time medals on the map, page-completion percentage, costumes (Berry, Ocean, Moss, Gold, unlocked by clearing worlds; chosen on the title screen), persistent stats line. Already had: stars, par times, bonus levels, secret exits. NOT DONE: New Game Plus, mirror mode, boss rush, daily seeds, gallery, hub that grows. |
| Collectibles | PARTIAL. Drops, swatches, gold drops, shields, hearts, 1UPs. NOT DONE: rarity tiers, shop, lore unlocks. |
| Rich-world, rides, launchers, partners, creatures | NOT DONE. No launchers, rails, ropes beyond swingers, vehicles, rideables or partner character. |
| Multiplayer, level editor, procedural generation, analytics, localization, legal | NOT DONE. Not applicable to this build. |
| Testing and QA | PARTIAL. Path planner proves reachability, replay and boss bots, in-page unit tests. No fresh-player playtests. |
| Top-down adventure and time-travel RPG sections | NOT APPLICABLE. |
