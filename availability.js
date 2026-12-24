/* Trinity Atmos · flat availability
   This one file drives the availability section, the colours on the building
   and the floor card. Change a flat's status here and redeploy.
   Status: "available", "booked" or "sold".
   Flat names: A-301 = Block A, 3rd floor, Flat A (01 = Flat A, 02 = Flat B).
   Block A floor 6 holds the two penthouses.
   SAMPLE STATUSES FOR THE DEMO, not Trinity's real sales data. */
window.TA_AVAIL = {
  updated: "2026-12-24",
  sample: true,
  flats: {
    "A-101": "sold",      "A-102": "sold",
    "A-201": "sold",      "A-202": "booked",
    "A-301": "available", "A-302": "booked",
    "A-401": "available", "A-402": "available",
    "A-501": "available", "A-502": "booked",
    "A-601": "available", "A-602": "sold",

    "B-101": "sold",      "B-102": "sold",
    "B-201": "booked",    "B-202": "sold",
    "B-301": "available", "B-302": "available",
    "B-401": "booked",    "B-402": "available",
    "B-501": "available", "B-502": "available",
    "B-601": "available", "B-602": "booked"
  }
};
