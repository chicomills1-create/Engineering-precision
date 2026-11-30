import type { CityData } from "../types";

export const pueblo: CityData = {
  slug: "pueblo",
  name: "Pueblo",
  stateSlug: "colorado",
  county: "Pueblo County",
  ahj: {
    office: "Pueblo Regional Building Department (PRBD) — the enforcement agency named in the Pueblo Municipal Code, with commercial plan routing through the City of Pueblo Planning Department",
    process:
      "Commercial submittals in Pueblo are digital-only and start with the Planning Department, not the building department: applicants file through the city's online PLACE system (Pueblo Permitting, Licensing, and Code Enforcement), pay the review fee, and upload PDF plans with the Pueblo Regional Building Department routing sheet. Stormwater, Sanitary Sewer, Public Works, Transportation, Planning, and Landscape review concurrently, redlines come back inside the PLACE application, and the final submittal is a hard copy of the full-size plans carrying the Planning approval stamp and the design professionals' stamps and signatures before PRBD issues the building permit.",
  },
  codes: {
    building: "2021 International Building Code (IBC), adopted by City of Pueblo Ordinance No. 10466 (2023) with Appendices C, H, and I, Pueblo Municipal Code Title IV, Chapter 2",
    energy: "2021 International Energy Conservation Code (IECC), adopted with the 2021 IBC and IEBC by Ordinance No. 10466",
    amendments:
      "Ordinance No. 10466 rewrote Pueblo Municipal Code §4-2-2 with the city's local amendments to the 2021 IBC and IECC and expressly delegates administration and enforcement to the Pueblo Regional Building Department — wherever the code says 'building official,' it means PRBD's. Pueblo adopts only IBC Appendices C (Group U agricultural), H (signs), and I (patio covers), and plumbing runs under the Uniform Plumbing Code as adopted by the city rather than the IPC chapter of the IBC.",
  },
  utilities: {
    electric: "Black Hills Energy (Black Hills Colorado Electric) serves the City of Pueblo; San Isabel Electric Association serves parts of surrounding Pueblo County",
    notes:
      "New commercial electric service in the city runs through Black Hills Energy, whose Colorado rates are PUC-regulated, and solar interconnection requires utility approval before the system is switched on — PRBD issues the permit, but Black Hills controls the connection. Water is its own utility story: Pueblo Water (the Board of Water Works) supplies city water from Arkansas River and transmountain sources, and city wastewater is a City of Pueblo utility, so wet-utility capacity is confirmed with two separate city-side entities during the PLACE review.",
  },
  climateNotes:
    "IECC climate zone 4B (dry) in Colorado's 'Banana Belt' at the confluence of the Arkansas River and Fountain Creek: semi-arid high desert with about 12 inches of annual precipitation, roughly 28 inches of snow that melts fast in strong sun, and hot summers with 90°F-plus highs on more than 60 days a year. Hail, high wind, and large diurnal swings are the envelope drivers, and Arkansas River flood history — the devastating 1921 flood — keeps floodplain review real along the river corridor.",
  marketNotes:
    "Pueblo is the Steel City: EVRAZ Rocky Mountain Steel — the former CF&I mill — still anchors heavy industry on the south side, joined by Trane Commercial Systems and Vestas' wind-tower plant. UCHealth Parkview Medical Center is the city's largest employer (about 4,300 employees), followed by the Colorado Mental Health Hospital in Pueblo, Colorado State University Pueblo, and Pueblo Community College. Commercial work concentrates in healthcare, industrial and rail-served manufacturing along I-25, public and institutional projects, and Arkansas River riverwalk and downtown redevelopment.",
  narratives: {
    mep:
      "MEP design in Pueblo is documented to the 2021 I-codes as locally amended by Ordinance No. 10466 — 2021 IECC for energy, the Uniform Plumbing Code for plumbing rather than the IPC, and PRBD as the enforcing building official. Electrical service is a Black Hills Energy coordination exercise: the utility controls service capacity and must approve solar interconnection before energizing, so service sizing belongs in the first PLACE submittal conversation, not after plan approval. Zone 4B loads are cooling-heavy with big diurnal swings, rewarding right-sized equipment and economizer strategies.",
    structural:
      "Structural design in Pueblo under the 2021 IBC balances modest snow loads — Banana Belt winters are milder and drier than the northern Front Range — against high-plains wind, hail exposure, and expansive soils in the Arkansas River valley clays. Seismic demand is low to moderate, so wind uplift, soil movement, and the heavy floor and crane loads of the city's steel and manufacturing stock control most designs, and floodplain elevation governs sites along the Arkansas River and Fountain Creek confluence.",
    civil:
      "Civil design in Pueblo routes through the same PLACE review as the building: Stormwater, Sanitary Sewer, Public Works, and Transportation all review the utility and grading plans uploaded with the commercial submittal, and redlines return inside the application. Drainage design answers to a semi-arid hydrology — long dry periods punctuated by intense convective storms on the Arkansas River and Fountain Creek systems — and water capacity is confirmed with Pueblo Water while sewer capacity sits with the city's wastewater utility.",
    energy:
      "Energy compliance in Pueblo is documented to the 2021 IECC as adopted by Ordinance No. 10466, using the prescriptive or performance paths with COMcheck documentation in the submittal. In zone 4B the margin is won on cooling efficiency, envelope solar control under intense high-altitude sun, and economizer operation through large day-night swings. Black Hills Energy's demand charges make peak management a design input for larger commercial buildings, not just an operating concern.",
  },
  faqs: [
    {
      q: "What building code does Pueblo, CO enforce?",
      a: "The 2021 International Building Code with Appendices C, H, and I, adopted by Ordinance No. 10466 (2023) at Pueblo Municipal Code Title IV, Chapter 2, together with the 2021 IECC and 2021 IEBC. Administration and enforcement are delegated to the Pueblo Regional Building Department.",
    },
    {
      q: "How do commercial permits work in Pueblo?",
      a: "Commercial plans are submitted digitally only, through the City Planning Department's PLACE online system with the PRBD routing sheet and a review fee. Stormwater, Sewer, Public Works, Transportation, Planning, and Landscape review concurrently; the final submittal is stamped hard-copy plans before PRBD issues the permit.",
    },
    {
      q: "Who provides electric and water service in Pueblo?",
      a: "Black Hills Energy provides electric service in the city (San Isabel Electric Association serves parts of the surrounding county) and must approve solar interconnections. Water comes from Pueblo Water, the Board of Water Works utility, and wastewater is a City of Pueblo utility.",
    },
  ],
  research: {
    lastVerified: "2026-11-27", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 43, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://www.PUEBLO.US/DocumentCenter/View/33496/Commercial-Electronic-Submittal-Information-9-16-22"],
      codes: ["https://docs.pueblo.us/WebLink/DocView.aspx?id=36565&dbid=0&repo=Pueblo"],
      amendments: ["https://docs.pueblo.us/WebLink/DocView.aspx?id=36565&dbid=0&repo=Pueblo"],
      utilities: ["https://solutionenergy.com/locations/colorado/pueblo/"],
      climate: ["https://www.weather.gov/pub/climatePubDailyNormalsRecords"],
      market: ["https://en.wikipedia.org/wiki/Pueblo,_Colorado"],
    },
  },
};
