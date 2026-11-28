# Part 3: Chambers + Appointment

## Files
- `appointment.html`, `assets/js/pages/appointment.js` (booking flow)
- `chambers.html`, `assets/js/pages/chambers.js` (chamber list, map, schedule)
- `docs/PART-3-CHAMBERS-BOOKING.md`

## URL parameters and hashes
- `appointment.html?service=<slug>&chamber=<id>`: both optional and validated. `chamber=online` sets the visit type to Video. `service=tele-neurology` without a chamber selects Video and `online`.
- `chambers.html#bashundhara|#mirpur|#sylhet|#online`: selects the row, switches the map and scrolls to the row. The page rewrites the hash only after the visitor picks a chamber.

## `dak:appointments` record
`{ref, service, serviceName, chamber, chamberName, date, time, name, phone, email, notes, createdAt}`. The contract has no fields for visit type, age or gender, so they go into `notes`.
```json
{"ref":"DAK-2611-4821","service":"epilepsy-care","serviceName":"Epilepsy Care","chamber":"mirpur","chamberName":"Crescent Specialist Clinic, Mirpur","date":"2026-11-28","time":"4:15 PM","name":"Rubel Hossain","phone":"01811402300","email":"rubel@example.com","notes":"Visit type: New patient. Age 34, Male. Reason: Recurring night seizures.","createdAt":"2026-11-23T09:12:44.000Z"}
```

## Slot rules
- Open days: bashundhara Sun/Tue/Thu 5:00 PM to 9:00 PM; mirpur Sat/Mon 4:00 PM to 8:00 PM; sylhet Wed 10:00 AM to 2:00 PM; online Fri 8:00 PM to 10:00 PM.
- 15-minute slots; the last slot starts 15 minutes before closing.
- The date strip shows the next 14 days, open days only, and skips any day with no free slot.
- On today, slots at or before the current time are disabled.
- About 28% of slots are "taken", chosen by a hash of `chamber|date|minutes`, so a date always shows the same pattern.
- Slots already in `dak:appointments` are never offered. The slot is re-checked on Continue and again on Confirm.
- Dates use local parts and a manual `YYYY-MM-DD` format.

## Outgoing links
`tel:` links, `tel:999`, `privacy.html`, Google Maps directions (`/maps/dir/?api=1&destination=`) and the Google Maps embed. Inbound: `appointment.html?chamber=<id>`.

## Images
`assets/img/doctor/portrait-square.webp` (appointment aside, parallax Pattern A) and `assets/img/brand/contours-mint.svg`. No chamber photos.

## Decisions
- Visit type and chamber stay linked: choosing Video forces `online`, and choosing `online` forces Video. Choosing a physical chamber while Video is selected resets the type to New patient.
- Changing the chamber clears the chosen date and time.
- Step state lives in one object. Panels are hidden rather than rebuilt, so Back keeps everything.
- If `localStorage` is blocked, bookings are held in memory for the session.
- "Print" uses `window.print()`; no print CSS is allowed by the contract, so the shared header prints too.
- `.ics` uses `TZID=Asia/Dhaka` with an inline VTIMEZONE (+06, no DST) and a 2-hour reminder.
- A pulsing dot appears when a chamber is open now or opens later today.

## Self-test checklist
- [ ] Book end to end for bashundhara, mirpur, sylhet and online; check the saved record and that the slot is disabled afterwards.
- [ ] Validation: empty step 1; no date or time; bad mobile (`0171`), bad email, age 0 or 111, no gender, no consent; the error summary links focus the fields.
- [ ] 300-character limit and counter on the reason field.
- [ ] `.ics` opens in a calendar at the right Dhaka time.
- [ ] Back and Edit keep entered data; Enter submits steps; Escape and Tab behave.
- [ ] `?service=tele-neurology`, `?chamber=sylhet`, `?chamber=online` prefill correctly.
- [ ] 360px: compact stepper, scrolling date strip, aside below the form, no sideways scroll.
- [ ] Open the page with storage blocked: the flow still completes.

## Merge notes
Only these five paths are added. The pages use `window.Toast` and `DAK.refresh` from `core.js`. `components.js` has no active nav key for `appointment`, so no nav link is highlighted there. The service slugs match the content bible and should match Part 2's data.
