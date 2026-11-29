import type { CityData } from "../types";

export const murrieta: CityData = {
  slug: "murrieta",
  name: "Murrieta",
  stateSlug: "california",
  county: "Riverside County",
  ahj: {
    office: "City of Murrieta Development Services Department, Building & Safety Division (1 Town Square)",
    process:
      "Murrieta's Building & Safety Division at 1 Town Square is the sole building authority inside the city: submittals and inspection requests run through the city's Citizen Self-Service portal, the city assigns a permit technician to each project, and appointments are booked with the assigned technician (tract-related submittals are by appointment only). The city's completeness check currently takes about 15 business days, and an optional expedited review of 5 to 10 business days is offered at 1.5 times the hourly rate when approved at submittal. Submittals follow the division's project-specific handouts (the DS series, including DS-147 permit application and DS-148 plan review application), with one complete digital set of architectural, structural, and PME plans, Title 24 energy forms showing COMPLIES, and CALGreen checklists. Inspections run weekdays 8 a.m. to 4 p.m., with next-day requests due by 4 p.m. the prior business day.",
  },
  codes: {
    building: "2025 California Building Code (Title 24, Part 2, based on the 2024 IBC), adopted locally by Ordinance 625-25 in Chapter 15.08 of the Murrieta Municipal Code, effective for all new submittals from January 1, 2026",
    energy: "2025 California Energy Code (Title 24, Part 6), with CALGreen (Title 24, Part 11) mandatory measures — California Climate Zone 10",
    amendments:
      "Murrieta adopts the 2025 California codes locally through Ordinance 625-25 (Municipal Code Chapter 15.08), with companion Ordinances 626-25 and 627-25 adopting the 2025 Fire Code and the new California Wildland-Urban Interface Code (Title 24, Part 7) — a live layer on the city's mapped fire-hazard foothill edges. Two standing local rules catch design teams: the city's Universal Design ordinance for residential dwellings, carried in its submittal handouts alongside the state codes, and the geotechnical requirement that a current soils report (dated within one year, or an older report with an update letter from the same firm) accompany the submittal. Note that several city handouts still print the superseded 2022 editions — the Permit Processing page and Ordinance 625-25 govern.",
  },
  utilities: {
    electric: "Southern California Edison (SCE)",
    notes:
      "Southern California Edison delivers electricity in Murrieta, so new commercial services, panel upgrades, and transformer capacity run through SCE's service-planning process. Water is the fragmented utility: Murrieta is split among four districts — Eastern Municipal Water District, Rancho California Water District, Western Municipal Water District (which serves the historic downtown Murrieta division), and Elsinore Valley Municipal Water District — with boundaries the city itself describes as approximate, so the serving district must be confirmed by address before capacity or connection work is scoped.",
  },
  climateNotes:
    "California Energy Commission climate zone 10 (ASHRAE 3B, warm-dry) in the Temecula Valley: hot inland summers with large diurnal swings, mild winters, and Santa Ana wind events. Seismic demand is high — the Elsinore fault zone runs through the valley — and the foothill edges carry mapped very-high fire hazard severity zones now governed by the state's Wildland-Urban Interface Code. Title 24 compliance is driven by cooling load, solar control, and cool-roof performance.",
  marketNotes:
    "Murrieta is a fast-built Temecula Valley city — most of its housing stock dates from 1990 onward — whose commercial market is healthcare- and services-led: Loma Linda University Medical Center–Murrieta and Southwest Healthcare Rancho Springs Medical Center anchor a growing medical corridor, joined by Kaiser Permanente facilities, the Murrieta Valley Unified School District, and retail and professional-office growth along Murrieta Hot Springs Road, Clinton Keith Road, and the I-215/I-15 corridors. Proximity to Temecula's wine country and the March Air Reserve Base employment orbit adds hospitality and logistics demand, and much of the work is medical office, retail, and tenant improvement in a young building stock.",
  narratives: {
    mep:
      "MEP design in Murrieta is a Title 24 exercise: the 2025 California Energy Code governs envelope, lighting, and mechanical efficiency, CALGreen adds mandatory measures, and electrical work is documented to the 2025 California Electrical Code. The submittal must carry Title 24 energy forms in fillable format showing COMPLIES, and service coordination runs through Southern California Edison while the permit routes through Building & Safety's Citizen Self-Service portal. Fire sprinkler submittals take a separate track with Murrieta Fire & Rescue, and the new Wildland-Urban Interface Code adds requirements on foothill-edge projects.",
    structural:
      "Structural design in Murrieta is seismic-first under the 2025 CBC: the Elsinore fault zone crosses the Temecula Valley, Alquist-Priolo fault studies can be triggered on affected parcels, and Santa Ana wind gusts check the envelope. The city's submittal handouts require a current geotechnical soils report — within one year, or updated by letter from the same firm — and valley alluvium gives way to granitic foothill soils at the edges, so the soils report and fault screening set the foundation design before framing is detailed.",
    civil:
      "Civil design in Murrieta starts with two verifications: which of the four water districts serves the parcel — Eastern, Rancho California, Western, or Elsinore Valley Municipal, with approximate boundaries — and whether grading triggers the city's Engineering Department grading permit, which must be in hand before building permit issuance on applicable projects. Drainage runs toward Murrieta Creek and the Santa Margarita watershed, hillside and foothill sites add slope and fire-access constraints, and tract development follows the city's appointment-only submittal track with the assigned permit technician.",
    energy:
      "Energy compliance in Murrieta is documented to the 2025 California Energy Code (Title 24, Part 6) with CALGreen mandatory measures, in California Climate Zone 10, using the performance or prescriptive paths with the required compliance forms copied onto the plan sheets. In zone 10 the margin is decided by cooling efficiency, envelope solar control, and lighting controls, and SCE's time-of-use rates reward load-shifting designs — while several older city handouts still cite the 2022 Energy Code, the 2025 edition governs every submittal filed from January 1, 2026.",
  },
  faqs: [
    {
      q: "What building code does Murrieta enforce?",
      a: "The 2025 California Building Standards Code — the 2025 CBC (Title 24, Part 2, based on the 2024 IBC) and companion California codes — adopted locally by Ordinance 625-25 (Municipal Code Chapter 15.08) and effective for all new submittals from January 1, 2026. Energy work follows the 2025 California Energy Code plus CALGreen. Some city handouts still print the 2022 editions; the ordinance governs.",
    },
    {
      q: "How long does Murrieta plan check take?",
      a: "The city's completeness check currently runs about 15 business days. An optional expedited review of 5 to 10 business days is offered at 1.5 times the hourly rate when approved at submittal. Submittals go through the Citizen Self-Service portal, and the city assigns a permit technician to each project — appointments must be booked with that technician.",
    },
    {
      q: "Who provides electric and water service in Murrieta?",
      a: "Electricity comes from Southern California Edison (SCE). Water is split among four districts — Eastern Municipal Water District, Rancho California Water District, Western Municipal Water District, and Elsinore Valley Municipal Water District — with approximate boundaries, so the serving district must be confirmed by address.",
    },
  ],
  research: {
    lastVerified: "2026-11-27", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 42, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://www.jaspector.com/permits/california/riverside/murrieta/"],
      codes: ["https://alliancepermitting.com/guides/california/murrieta-building-permit"],
      amendments: ["https://MyDesignGuide.com/areas/murrieta/"],
      utilities: ["https://greenlitewindows.com/service-areas/murrieta/"],
      climate: ["https://greenlitewindows.com/service-areas/murrieta/"],
      market: ["https://alliancepermitting.com/guides/california/murrieta-building-permit"],
    },
  },
};
