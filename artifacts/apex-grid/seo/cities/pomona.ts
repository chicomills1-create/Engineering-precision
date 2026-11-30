import type { CityData } from "../types";

export const pomona: CityData = {
  slug: "pomona",
  name: "Pomona",
  stateSlug: "california",
  county: "Los Angeles County",
  ahj: {
    office: "City of Pomona Development Services Department, Building & Safety Division",
    process:
      "Pomona's Building & Safety Division at City Hall (505 South Garey Avenue) takes commercial submittals electronically — complete plans are emailed to the division, and all plans route through Building & Safety to Planning, Public Works, and Water for concurrent review. Fire review runs separately through the Los Angeles County Fire Department, which serves Pomona under contract, via its EPIC portal. Plan check is charged at 75% of the building permit fee, and grading approval must be in hand before building or public improvement permits issue. City Hall operates Monday through Thursday, with inspectors available at the counter in early-morning and late-afternoon windows.",
  },
  codes: {
    building: "2025 California Building Code (Title 24, Part 2, based on the 2024 IBC), adopted by the City of Pomona with local amendments at City Code §74-31, effective January 1, 2026",
    energy: "2025 California Energy Code (Title 24, Part 6), with CALGreen (Title 24, Part 11) mandatory measures",
    amendments:
      "Pomona adopts the California Building Standards Code by reference in Chapter 74 of the City Code (most recently Ordinance No. 4364 for the 2025 editions, following Ordinance No. 4326 for 2022) with administrative and procedural local amendments. Grading follows the 2025 CBC Appendix J as implemented by the city's grading handout — permits at 50 cubic yards of disturbance, a stamped geotechnical report, hydrology calculations, and a SUSMP/LID report for on-site retention — and §74-133 adds a specific work/live unit permit sequence for conversions in the city's mixed-use stock.",
  },
  utilities: {
    electric: "Southern California Edison (SCE)",
    notes:
      "Southern California Edison delivers electricity in Pomona, so new commercial services, panel upgrades, and transformer capacity run through SCE's service-planning process, and rooftop solar is expedited through the city's SolarAPP+ application path. Water and sewer are City of Pomona utilities — the Water Resources Department supplies a blend of local groundwater and imported water purchased through the Three Valleys Municipal Water District — so water capacity and sewer connection review sit inside the same City Hall routing as the building permit.",
  },
  climateNotes:
    "ASHRAE/IECC climate zone 3B (warm-dry) at the east end of the San Gabriel Valley: hot inland summers, Santa Ana wind events, and high seismic demand — Pomona sits near the Sierra Madre, San Jose Hills, and Puente Hills fault systems and designs to Seismic Design Category D. Title 24 envelope and cool-roof requirements are driven by cooling load and solar exposure rather than heating.",
  marketNotes:
    "Pomona's commercial market is anchored by Cal Poly Pomona, Pomona Valley Hospital Medical Center, and Fairplex — home of the LA County Fair — with a large industrial and logistics stock along the SR-60, SR-71, and I-10 corridors. The 2025 opening of the Metro A Line extension to Pomona has added transit-oriented redevelopment pressure downtown and around the North Pomona station, and much of the private work is medical, institutional, warehouse, and older retail re-tenanting rather than greenfield development.",
  narratives: {
    mep:
      "MEP design in Pomona is a Title 24 exercise from the first load calculation: the 2025 California Energy Code governs envelope, lighting, and mechanical efficiency, CALGreen adds mandatory commissioning and waste measures, and electrical work is documented to the 2025 California Electrical Code (2023 NEC base). Service coordination runs through Southern California Edison while the permit routes through Building & Safety, and fire protection systems take a second review track with the Los Angeles County Fire Department — so sprinkler and alarm submittals should be sequenced early, not left to the end of plan check.",
    structural:
      "Structural design in Pomona is seismic-first: Seismic Design Category D detailing under the 2025 CBC, with the Sierra Madre and Puente Hills fault systems setting the hazard and Santa Ana wind gusts checking the envelope. Soils split between San Gabriel Valley alluvium and the granitic San Jose Hills foothills, and the city's grading rules require a stamped geotechnical report with the grading package — retaining walls over two feet need city standard details or engineered calculations, and any wall containing a slope needs engineered design regardless of height.",
    civil:
      "Civil design in Pomona starts with the grading permit: 50 cubic yards of disturbance triggers it, grading approval precedes building permits, and the package carries hydrology calculations plus a SUSMP/LID report demonstrating on-site stormwater retention under Los Angeles County's MS4 regime. Public Works takes the SWPPP and all public street, sewer, water, and storm drain improvements, while private on-site systems stay with Building & Safety — splitting the submittal correctly between the two departments is the common schedule risk.",
    energy:
      "Energy compliance in Pomona is documented to the 2025 California Energy Code (Title 24, Part 6) with CALGreen mandatory measures, using the state's performance or prescriptive paths and the required compliance forms in the submittal set. In zone 3B the margin is decided by cooling efficiency, envelope solar control, and lighting power density, and SCE territory adds a utility layer — demand charges and time-of-use rates reward load-shifting designs that the code minimum alone does not capture.",
  },
  faqs: [
    {
      q: "What building code does Pomona enforce?",
      a: "Pomona enforces the 2025 California Building Standards Code — the 2025 CBC (Title 24, Part 2, based on the 2024 IBC) and companion California codes — adopted at City Code §74-31 with local amendments and effective January 1, 2026. Energy work is documented to the 2025 California Energy Code (Title 24, Part 6) plus CALGreen.",
    },
    {
      q: "Who reviews fire protection systems in Pomona?",
      a: "The Los Angeles County Fire Department, which provides fire services to Pomona under contract with the Consolidated Fire Protection District. Fire plan review runs through the county's EPIC portal, separate from the city's Building & Safety routing, so fire submittals should be filed early.",
    },
    {
      q: "Who provides electric, water, and sewer service in Pomona?",
      a: "Electricity comes from Southern California Edison. Water and sewer are City of Pomona utilities — the Water Resources Department blends local groundwater with imported water from the Three Valleys Municipal Water District — so utility capacity review happens inside City Hall alongside the building permit.",
    },
  ],
  research: {
    lastVerified: "2026-11-27", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 52, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://www.pomonaca.gov/home/showpublisheddocument/2572/638690022867870000"],
      codes: ["https://www.pomonaca.gov/home/showpublisheddocument/9181"],
      amendments: ["https://mcclibraryfunctions.azurewebsites.us/api/ordinanceDownload/13712/1234720/pdf"],
      utilities: ["https://www.pomonaca.gov/home/showpublisheddocument/9181"],
      climate: ["https://www.pomonaca.gov/home/showpublisheddocument/9181"],
      market: ["https://www.jaspector.com/permits/california/los-angeles/pomona/"],
    },
  },
};
