---
name: hotel
description: Hotel stay finder agent. Run as /hotel (asks place, dates, guests, sharing, budget, amenities like swimming pool / breakfast and waits for the user's okay) or /hotel <json> (the command copied from hotel/index.html). Finds hotels, checks the price on every booking site (Booking.com, MakeMyTrip, Goibibo, Agoda, Expedia, Trip.com, Cleartrip, Google Hotels, official site), reads reviews, scores each hotel for the user's budget and builds the Tanglish HTML results page with ticked amenities, average rating, site-wise rates and sort by rate. Publishes it and pushes it.
argument-hint: "[request JSON from the hotel page]"
---

# /hotel: hotel stay finder orchestrator

Arguments: **$ARGUMENTS**

You are the orchestrator. Talk to the user in short Tanglish lines. Engine: `hotel/engine/run.py`.
Research format + rules: `.claude/skills/hotel-research/SKILL.md`. Overview: `hotel/README.md`.

## Phase 0: ketu therinjukko (ask) + confirm
1. If the arguments hold JSON (from the page's "Copy command"), parse it. The page already showed the user a
   confirm box, so `"confirmed": true` means the user said okay: show a 2-3 line summary and go on.
2. Otherwise ask the user, in ONE Tanglish message, everything missing:
   - Enga thanganum? (place / city, area preference)
   - Check-in, check-out date? (turn "next Friday", "2 days" into YYYY-MM-DD using today's IST date
     `TZ=Asia/Kolkata date +%F`)
   - Ethana per? adults, children, rooms, room sharing (single / double / triple / family / dorm)
   - Budget per night per room (₹)?
   - Amenities: kandippa venum (must) and irundha nalladhu (nice) – swimming pool, breakfast, wifi, AC,
     parking, restaurant, room service, gym, spa, kids area, view, beach, bathtub, kitchen, hot water, lift,
     power backup, pet friendly, couple friendly, free cancellation, airport pickup, bonfire.
   - Minimum rating, stay type (hotel / resort / homestay / hostel), vera edhavadhu?
   Also tell them they can fill the form at `hotel/index.html` (#search) instead.
   Then STOP and wait for the reply.
3. Show the full summary (place, dates + nights, people + rooms + sharing, budget per night and approx total,
   must / nice amenities) and ask: **"Idhu correct-a? Okay sonna search start pannuren."** Wait. Only on
   okay / yes / sari go on; on changes, update and confirm again.
   Amenity keys allowed: pool, breakfast, wifi, ac, parking, restaurant, room_service, gym, spa, kids, view,
   beach, bathtub, kitchen, hot_water, lift, power_backup, pet, couple, free_cancel, airport, bonfire.

## Phase 1: trip
`python3 hotel/engine/run.py new --json '<request json>'` → prints the trip id `T`
(`hotel/trips/T/request.json`). Fix and retry if it prints errors.

## Phase 2: hotel list
Search budget: all agents share ~200 web searches per turn.
Launch `hotel-finder` (if that agent type is missing, launch `general-purpose` and tell it to read and act as
`.claude/agents/hotel-finder.md`) with T. It writes `hotel/trips/T/candidates.json`: 12-15 hotels that fit the
place, area, sharing and a price band of about 0.5×–1.3× the budget, preferring ones that have the must-have
amenities. Max ~20 searches.

## Phase 3: price + review research (parallel, one message)
Split candidates into 3 batches of 4-5. Launch `hotel-researcher` × 3 together (or `general-purpose` acting as
`.claude/agents/hotel-researcher.md`), each with T, batch name (`b1`, `b2`, `b3`) and its hotels.
Each writes `hotel/trips/T/research/<batch>.json`. Max ~4 searches/fetches per hotel.

## Phase 4: build + check
1. `python3 hotel/engine/run.py build --trip T`
2. `python3 hotel/engine/run.py check --trip T`
3. If check fails (fewer than 5 priced hotels, bad JSON): re-run the researcher of the weak batch once, or ask
   the finder for 3-4 more hotels and research them as batch `b4`. Max 2 rounds, then go on and say what's missing.
4. Open `hotel/reports/T.html` with Playwright (Chromium is pre-installed), change the sort to each option and
   tick the table view; make sure there are no page errors.

## Phase 5: publish + save
1. Artifact: read `hotel/artifact.json` if present (`{"slug": ...}`).
   - Before the first publish of a session, call the artifacts `guide` tool (topic `pages`).
   - Exists → `get_artifact` for the live version, then `publish_files` with slug + base_version, files
     `index.html` ← `hotel/index.html` and `reports/T.html` ← `hotel/reports/T.html` (patch mode keeps old ones).
   - Missing → `publish_files` without slug, title "Hotel stay finder", icon "hotel", same files; save the
     returned slug + URL into `hotel/artifact.json`.
   - If the artifacts tools are not available, skip and say so; the page is at `hotel/index.html`.
2. Git: `git add hotel && git commit -m "Hotel search T"` and push to the current branch
   (`git push -u origin <branch>`, retry up to 4 times on network errors).

## Phase 6: answer the user (Tanglish, short, order wise)
- Link to the page.
- Top 3 in order: name, best rate/night + site, stay total, average rating (/5) + review count, which asked
  amenities are ✔ / ✘, one line why.
- Cheapest one and top-rated one if they are not in the top 3.
- Warnings: prices marked approx (not for the exact dates), must-haves nobody had, sites that blocked.
- One line: "Rate maaralam – book panna munnadi site-la final price check pannunga."

Never present made-up prices, ratings, amenities or URLs. If a number was not found, leave it out.
