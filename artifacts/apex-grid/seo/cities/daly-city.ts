import type { CityData } from "../types";

export const dalyCity: CityData = {
  slug: "daly-city",
  name: "Daly City",
  stateSlug: "california",
  county: "San Mateo County",
  ahj: {
    office: "City of Daly City Building Division — Economic & Community Development Department, City Hall, 333 90th Street, Daly City, CA 94015",
    process:
      "Daly City takes quick over-the-counter permits through its online permit portal, with plan-check submittals reviewed by the Building Division alongside Planning and the North County Fire Authority. The edition in force is fixed by the application date: the 2025 California codes apply to all building permits made on or after January 1, 2026. Commercial work requires California-licensed design professionals, and fire review runs as a separate agency sign-off before permit issuance.",
  },
  codes: {
    building: "2025 California Building Code (Title 24, Part 2, based on the 2024 IBC) with City of Daly City local amendments, effective January 1, 2026",
    energy: "2025 California Energy Code (Title 24, Part 6)",
    amendments:
      "Daly City's 2025 adoption ordinance repealed and re-adopted Title 15 of its municipal code as a housekeeping cycle, retaining only local amendments justified by climatic, geologic, topographic, or administrative findings — including removal of the prior EERO (Exterior Elevated Residential Occupancy) exemption in favor of an Alternate Means and Methods path. Daly City also requires Class B or better roof fire classification, with Class C roof assemblies not permitted.",
  },
  utilities: {
    electric: "Pacific Gas and Electric Company (PG&E)",
    notes:
      "PG&E provides both electric and natural gas service in Daly City, so new services, panel upgrades, and capacity increases run through PG&E's service planning process — an early critical-path item for electrified commercial projects under the 2025 Energy Code. Water is provided by the City of Daly City's own water system and sewer service is city-run, while the Bayshore Sanitary District serves a small eastern pocket, so the sewer agency should be confirmed by address.",
  },
  climateNotes:
    "IECC climate zone 3C (warm-marine) and California Energy Commission climate zone 3 on the foggy San Francisco Peninsula coast: mild temperatures year-round, persistent coastal fog and wind-driven rain, no meaningful snow or frost, and high seismic exposure near the San Andreas Fault. Corrosion-resistant detailing for the marine air and Seismic Design Category D detailing dominate the exterior design drivers.",
  marketNotes:
    "Daly City is San Mateo County's largest city and the 'Gateway to the Peninsula': Serramonte Center and the Westlake shopping districts anchor retail, Seton Medical Center is a major institutional employer, and the Cow Palace sits on the San Francisco border. Commercial work concentrates in retail tenant improvements, medical office, and dense multifamily and mixed-use infill along Mission Street and the Daly City BART corridor, with San Francisco spillover demand driving much of it.",
  narratives: {
    mep:
      "MEP design in Daly City is documented to the 2025 California codes — the 2025 CBC and 2025 California Energy Code (Title 24, Part 6) for permits filed on or after January 1, 2026 — through the Building Division's portal with North County Fire Authority review in parallel. PG&E is the electric and gas utility, and in marine climate zone 3C the mechanical problem is not peak heat but ventilation, moisture, and electrification: heat-pump conversions, kitchen and garage exhaust, and PG&E service capacity decide most tenant-improvement scopes in the Serramonte and Mission Street corridors.",
    structural:
      "Structural design in Daly City follows the 2025 California Building Code with city amendments: Seismic Design Category D exposure a short distance from the San Andreas Fault, coastal wind, and hillside and filled soils on the city's slopes and former marsh edges make the geotechnical report and lateral system the controlling documents. Typical structural work supports podium multifamily near BART, retail redevelopment at Serramonte and Westlake, and seismic evaluation of the city's older concrete and soft-story building stock.",
    civil:
      "Civil design in Daly City works on a fully built-out, steep coastal city: grading and drainage must manage wind-driven storm runoff down the San Bruno Mountain and coastal slopes toward Lake Merced and the bay, and sewer capacity must be confirmed with the city — or the Bayshore Sanitary District in its eastern pocket — before design. PG&E joint-trench coordination, tight urban frontage improvements, and Daly City's Class B roof and hillside standards shape most site packages.",
    energy:
      "Energy compliance in Daly City is documented to the 2025 California Energy Code (Title 24, Part 6) in CEC climate zone 3. The mild marine climate makes envelope and ventilation strategy, heat-pump performance, and lighting controls the compliance levers rather than extreme insulation levels, and the January 1, 2026 transition means the application date fixes whether the 2022 or 2025 energy code governs — a real trap for phased Peninsula projects carried across the code change.",
  },
  faqs: [
    {
      q: "What building code does Daly City, CA enforce?",
      a: "For permits made on or after January 1, 2026, the 2025 California Building Standards Code (Title 24), including the 2025 California Building Code and 2025 California Energy Code, with City of Daly City local amendments under Title 15 of the municipal code.",
    },
    {
      q: "How are building permits filed in Daly City, CA?",
      a: "Quick over-the-counter permits are applied for, paid, and searched through the city's online permit portal; larger projects go through Building Division plan check at City Hall, 333 90th Street, with Planning and North County Fire Authority sign-offs before issuance.",
    },
    {
      q: "Who provides electric, gas, and water service in Daly City, CA?",
      a: "PG&E provides electricity and natural gas. Water is supplied by the City of Daly City's municipal water system, and sewer service is city-run except for a small eastern area served by the Bayshore Sanitary District.",
    },
  ],
  research: {
    lastVerified: "2026-11-28", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 52, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://www.dalycity.org/199/The-Building-Codes"],
      codes: ["https://www.dalycity.org/1302/2025-California-Building-Standards-Code-"],
      amendments: ["https://www.dalycity.org/DocumentCenter/View/11766/DalyCity_2025_Code_Adoption_Ordinance_DRAFT?bidId"],
      utilities: ["https://www.pge.com"],
      climate: ["https://www.energy.ca.gov/programs-and-topics/programs/building-energy-efficiency-standards/climate-zone-tool-inputs-and"],
      market: ["https://www.dalycity.org"],
    },
  },
};
