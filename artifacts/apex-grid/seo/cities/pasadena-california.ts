import type { CityData } from "../types";

export const pasadena: CityData = {
  slug: "pasadena",
  name: "Pasadena",
  stateSlug: "california",
  county: "Los Angeles County",
  ahj: {
    office: "City of Pasadena Building and Safety Division, Planning & Community Development Department (Permit Center, 175 North Garfield Avenue)",
    process:
      "Pasadena's Permit Center is a one-stop shop where Building and Safety and the other reviewing departments run concurrent plan review and return one consolidated correction list, rather than routing a project serially. Simple projects that meet the city's thresholds can clear over the counter; complex work goes behind the counter. New construction, tenant improvements, ADUs, additions, commercial solar, and commercial seismic retrofits must be submitted online through Permit Center Online (Pasadena Citizen Self Service), and plan review status and inspection scheduling are handled online.",
  },
  codes: {
    building: "2025 California Building Code (Title 24, Part 2, based on the 2024 IBC) with Pasadena local amendments, adopted by Ordinance 7461 (Pasadena Municipal Code Chapter 14.04), effective January 1, 2026",
    energy: "2025 California Energy Code (Title 24, Part 6), with CALGreen (Title 24, Part 11) mandatory measures; Pasadena is in California climate zone 9",
    amendments:
      "Pasadena adopts Title 24 with its own amendments in Municipal Code Chapter 14.04, justified by local climatic, geologic, and topographic findings: a soils investigation report is required for all new buildings and for projects in mapped fault hazard and liquefaction zones, the 2025 California Wildland-Urban Interface Code applies in the foothill fire zones with Pasadena's stricter ban on fire-retardant-treated wood shingles extending into the moderate hazard zone, and projects under the 2025 cycle carry 36-month completion deadlines for multifamily and nonresidential work.",
  },
  utilities: {
    electric: "Pasadena Water and Power (PWP) — the city-owned municipal electric and water utility",
    notes:
      "Pasadena is not an Edison town: PWP, the municipal utility, provides both electricity and water inside city limits. New or upgraded electric service starts with a meter-spot appointment with PWP's Utility Services Planning Division under Regulation 21, and services over 200 amps single-phase or 100 amps three-phase require provision for a city-owned transformer on private property — a space commitment to design around early. PWP inspects the panel and conduit, Building and Safety performs the final electrical inspection, and PWP energizes after all clearances and charges; self-generation interconnects under Regulation 23. Natural gas is Southern California Gas Company.",
  },
  climateNotes:
    "California Energy Code climate zone 9 / ASHRAE 3B (warm-dry) in the San Gabriel Valley foothills: hot summers, mild winters, and two dominant hazards — high seismicity near the Raymond and Sierra Madre faults, and wildfire in the Very High Fire Hazard Severity Zone along the Arroyo Seco and foothill edges. Pasadena's published design wind speed is 95 mph (110 mph in the special wind region).",
  marketNotes:
    "Pasadena's market is institutions plus a deep historic building stock: Caltech, ArtCenter College of Design, and Kaiser Permanente anchor employment, NASA's Jet Propulsion Laboratory sits at the city's northwest edge, and Old Pasadena drives retail and hospitality work. Commercial volume runs on medical and lab fit-outs, adaptive reuse of landmark buildings, seismic retrofits, multifamily near the Metro A Line, and — since the January 2025 Eaton Fire in neighboring Altadena — a sustained regional rebuild and home-hardening workload.",
  narratives: {
    mep:
      "MEP design in Pasadena answers to two city desks: Building and Safety for the permit, and Pasadena Water and Power for the service. PWP's meter-spot process and its transformer-on-private-property requirement for larger services (over 200A single-phase / 100A three-phase) must be settled before the electrical design can finalize, and energy documentation follows the 2025 California Energy Code in climate zone 9 with CALGreen mandatory measures layered on. Concurrent plan review means the MEP set is judged alongside every other discipline at once — incomplete coordination shows up as a consolidated correction list.",
    structural:
      "Pasadena structural design is seismic design: the city sits between the Raymond and Sierra Madre faults, site accelerations are site-specific under ASCE 7-22, and a soils investigation report is required for all new construction and for projects in mapped fault and liquefaction zones. The 2025 CBC as locally amended governs, the Wildland-Urban Interface Code shapes foothill construction, and the city's landmark and pre-war stock generates steady soft-story, unreinforced-masonry-adjacent, and adaptive-reuse evaluation work under the California Existing Building and Historical Building codes.",
    civil:
      "Civil work in Pasadena splits between the flat urban grid — where stormwater, Low Impact Development requirements, and street-frontage improvements dominate — and the hillside and Arroyo Seco edges, where soils reports, slope, and fire-zone access drive the design. Because PWP is also the water utility, water service sizing and fire flow run through the same municipal family as the permit, and projects in the foothills coordinate grading and drainage with the city's hillside standards early.",
    energy:
      "Energy compliance in Pasadena is documented to the 2025 California Energy Code (Title 24, Part 6) in climate zone 9, where cooling load, solar readiness, and envelope performance in hot San Gabriel Valley summers set the compliance margin. CALGreen mandatory measures apply on top of the energy code, and PWP's business rebate programs and its 100% carbon-free-by-2030 power goal give owners a local incentive and procurement layer beyond minimum code — electrification-ready design is increasingly the path of least resistance at plan check.",
  },
  faqs: [
    {
      q: "What building code does Pasadena, CA enforce?",
      a: "The 2025 California Building Standards Code (Title 24) with Pasadena local amendments — including the 2025 California Building Code based on the 2024 IBC — adopted by Ordinance 7461 in Municipal Code Chapter 14.04 and effective January 1, 2026.",
    },
    {
      q: "Who provides electric service in Pasadena?",
      a: "Pasadena Water and Power, the city-owned municipal utility — not Southern California Edison. New and upgraded services start with a PWP meter-spot appointment, and larger services must provide space for a city-owned transformer on private property.",
    },
    {
      q: "How does plan review work at the Pasadena Permit Center?",
      a: "Reviews are concurrent: Building and Safety and the other departments examine the submittal at the same time and return one consolidated correction list. New construction, tenant improvements, ADUs, additions, and commercial solar or seismic retrofits must be submitted online through Permit Center Online.",
    },
  ],
  research: {
    lastVerified: "2026-11-27", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 50, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://www.cityofpasadena.net/planning/building-and-safety/", "https://www.cityofpasadena.net/planning/permit-center/apply-for-permit/"],
      codes: ["https://gocodebook.com/library/us/ca/pasadena/title-14-buildings-and-construction/chapter-14.04-building-code-and-related-codes-2"],
      amendments: ["https://www.cityofpasadena.net/planning/wp-content/uploads/sites/30/Design-Parameters-and-Special-Considerations-2025.pdf"],
      utilities: ["https://pwp.cityofpasadena.net/newservices/"],
      climate: ["https://www.weather.gov/lox/"],
      market: ["https://alliancepermitting.com/guides/california/pasadena-building-permit"],
    },
  },
};
