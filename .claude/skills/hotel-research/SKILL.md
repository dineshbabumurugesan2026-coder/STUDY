---
name: hotel-research
description: Research rules and JSON schema for the hotel stay finder agents (hotel-finder + hotel-researcher) - which booking and review sites to check, how to record prices for the exact dates vs approximate prices, amenity keys, review normalisation, Tanglish style, and the exact file formats that hotel/engine/run.py build reads.
---

# Hotel research rules

Read the trip first: `hotel/trips/<T>/request.json` (place, area, check_in, check_out, nights, adults,
children, rooms, sharing, budget_per_night, min_rating, stay_type, amenities_must, amenities_nice, notes).

## Sites
- Prices: Booking.com, MakeMyTrip, Goibibo, Agoda, Expedia / Hotels.com, Trip.com, Cleartrip, Yatra,
  Google Hotels (google.com/travel), the hotel's official site. Try at least 3 per hotel.
- Reviews: Google, TripAdvisor, Booking.com (/10), MakeMyTrip, Agoda (/10), Goibibo.
- Tools: WebSearch first ("<hotel> <city> price <month> booking.com makemytrip"), then WebFetch the hotel's
  page on a site. Many booking pages block bots or need JS: then use the price shown in search
  results / Google Hotels / Trivago-style snippets. Never guess.

## Price rules
- `per_night` = price for ONE room for ONE night in INR, for the trip's sharing type and guests.
  Convert a total-stay price by dividing by nights. Convert foreign currency only if the source shows INR nowhere,
  and say so in `note`.
- `price_type`: `"dated"` if it was quoted for the trip's dates, else `"indicative"` (a "from ₹X" / typical price).
- `taxes_included`: true / false / leave out if unknown. `breakfast_included`, `free_cancel`: same.
- `as_of`: the date you saw the price (today, YYYY-MM-DD). `url`: the page it came from.
- One entry per site (the cheapest room that fits the guests).

## Amenity keys and values
Keys: pool, breakfast, wifi, ac, parking, restaurant, room_service, gym, spa, kids, view, beach, bathtub,
kitchen, hot_water, lift, power_backup, pet, couple, free_cancel, airport, bonfire.
Values: `true` (has it, free / included), `"paid"` (has it at extra cost), `false` (clearly does not have it),
leave the key out if unknown. Always fill every key in amenities_must and amenities_nice if you can find it.

## Reviews
One entry per site: `{"site","rating","scale","count","url"}` – keep the site's own scale (5 or 10); the
engine converts. `review_summary`: 1-2 Tanglish lines on what guests say (clean? food? staff? noise?).
`pros` / `cons`: 2-3 short Tanglish points each, taken from real reviews.

## Style
Tanglish (Tamil in English letters + simple English), short. Example: "Room clean-a irukku, breakfast
variety kammi nu sila per solraanga."

## File: hotel/trips/<T>/candidates.json (hotel-finder)
```json
{"hotels": [{"name": "...", "area": "...", "type": "hotel|resort|homestay|hostel", "stars": 3,
  "why": "one Tanglish line", "hint_price": 3500, "urls": ["..."]}]}
```

## File: hotel/trips/<T>/research/<batch>.json (hotel-researcher)
```json
{"batch": "b1", "hotels": [{
  "name": "Exact hotel name", "city": "Ooty", "area": "Near boat house", "distance": "1.2 km from lake",
  "type": "resort", "stars": 4, "official_url": "https://...",
  "room": {"name": "Deluxe Double", "sharing": "double", "max_guests": 2, "bed": "1 king bed"},
  "amenities": {"pool": true, "breakfast": "paid", "wifi": true, "parking": true},
  "prices": [{"site": "Booking.com", "per_night": 4200, "price_type": "dated", "taxes_included": true,
              "breakfast_included": false, "free_cancel": true, "as_of": "2026-12-11",
              "url": "https://...", "note": ""}],
  "reviews": [{"site": "Google", "rating": 4.3, "scale": 5, "count": 2140, "url": "https://..."},
              {"site": "Booking.com", "rating": 8.6, "scale": 10, "count": 950, "url": "https://..."}],
  "review_summary": "...", "pros": ["..."], "cons": ["..."]
}]}
```
Validate with `python3 -m json.tool <file>` before finishing. A hotel with no price at all: leave it out and
mention it in your final report.
