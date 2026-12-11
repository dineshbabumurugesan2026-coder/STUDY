# Hotel stay finder agent (Tanglish)

Enga thanga poreenga, ethana per, enna amenities (swimming pool, breakfast…), evlo budget nu sonna, agent ella
booking site-layum price check panni, reviews paathu, unga budget-ku best hotel-a order wise-a kudukkum.

## Eppadi use panradhu
1. **Form vazhiya:** `hotel/index.html` open panni **Pudhu search** tab la place, dates, adults/children, rooms,
   room sharing, budget, amenities (1 click = venum, 2 click = kandippa) fill pannunga → **Check pannu** →
   summary paathu **Okay** → command copy aagum. Adha Claude Code la paste pannunga: `/hotel {...}`.
2. **Chat vazhiya:** Claude Code la `/hotel` nu type pannunga. Agent ellathaiyum kekkum, summary kaattum,
   neenga "okay" sonna apram dhaan search start aagum.

## Agent enna pannum
| Step | Who | Output |
|---|---|---|
| Ask + confirm | `/hotel` skill | `hotel/trips/<id>/request.json` |
| Hotel list (12-15) | `hotel-finder` agent | `candidates.json` |
| Price on every site + room/sharing + amenities + reviews | `hotel-researcher` × 3 (parallel) | `research/b1..b3.json` |
| Score + rank + page | `hotel/engine/run.py build` | `hotel/reports/<id>.html`, `hotel/index.html` |

Sites: Booking.com, MakeMyTrip, Goibibo, Agoda, Expedia, Trip.com, Cleartrip, Google Hotels, official site.
Reviews: Google, TripAdvisor, Booking.com, MakeMyTrip, Agoda – ellam /5 ku convert panni review count weight vechu average.

## Results page la enna irukkum
- Top 3 "order wise" recommendation (unga budget-ku best, 2nd, 3rd) with why.
- Each hotel: best rate/night + site, stay total, site wise rate bars, room name + sharing + max guests,
  neenga ketta amenities ✔ / ✘ / ₹ (paid) / ?, average review + count, review summary, pros/cons, booking links.
- **Sort:** best for budget, rate kammi → adhigam, rate adhigam → kammi, rating, reviews count, amenities match.
- Filters: budget kulla mattum, must-have ellam irukkuradhu mattum, table view.

## Score (budget match)
`35% rating (review count trust) + 30% budget fit + 25% must-have amenities + 10% nice-to-have`.
Must-have clearly illana ×0.6, min rating-ku keezha na ×0.75.

## Engine
```
python3 hotel/engine/run.py new --json '<request>'   # trip create
python3 hotel/engine/run.py build --trip <id>        # merge + score + pages
python3 hotel/engine/run.py check --trip <id>        # validation
```
`hotel/trips/demo` = sample data (fictional hotels) – page eppadi irukkum nu kaatta mattum.
Rate maaralam – book panna munnadi site-la final price check pannunga.
