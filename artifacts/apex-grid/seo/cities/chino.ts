import type { CityData } from "../types";

export const chino: CityData = {
  slug: "chino",
  name: "Chino",
  stateSlug: "california",
  county: "San Bernardino County",
  ahj: {
    office: "City of Chino Development Services Department — Building Division, 13220 Central Avenue, Chino, CA 91710",
    process:
      "Chino's Building Division issues permits and performs plan review and inspection from the Development Services counter on Central Avenue, with online submittal through the city's Accela Citizen Access portal. The city's published plan-check expectations are specific: new residential or commercial work takes about 4–5 weeks for the first review and 1–2 weeks for second and subsequent reviews. A separate agency sits in the path of fire-related scopes — the Chino Valley Fire District, an independent district headquartered in Chino Hills, must approve fire protection work from its own office — and permits expire 180 days after issuance or after work is suspended, with only one 180-day extension available.",
  },
  codes: {
    building: "2025 California Building Code (Title 24, Part 2, based on the 2024 IBC) with City of Chino amendments in Chapter 15 of the Chino Municipal Code, for applications submitted on or after January 1, 2026; the 2022 edition governs earlier applications",
    energy: "2025 California Energy Code (Title 24, Part 6), with CALGreen (Part 11) mandatory measures",
    amendments:
      "Chino's Title 24 amendments are codified in Chapter 15 of its municipal code, and the city publishes unusually transparent fee and submittal schedules — including a tiered photovoltaic fee schedule that tracks the state's statutory caps almost line for line. Solar submittals follow the city's published requirements (site plan, roof plan, partial framing plan, engineer- or architect-stamped structural and lateral calculations, electrical plan, and equipment listings), and the Chino Valley Fire District's separate approval applies on top of the city's building permit for fire protection and related scopes.",
  },
  utilities: {
    electric: "Southern California Edison (SCE) — electric service across Chino (natural gas from SoCalGas)",
    notes:
      "Southern California Edison supplies electricity, and SCE interconnection and permission-to-operate timelines govern the rooftop solar that Chino's logistics rooftops attract; SoCalGas supplies natural gas. Water is a City of Chino system supplied at wholesale by the Inland Empire Utilities Agency (IEUA), and the city is one of IEUA's sewage collection agencies — the city collects, IEUA treats regionally — so water capacity and sewer questions split between the City and IEUA depending on whether the constraint is local or regional. Confirming which side of that split a project's constraint sits on is an early civil task.",
  },
  climateNotes:
    "California Energy Commission climate zone 10 (ASHRAE/IECC zone 3B) in the western Inland Empire: hot summers with cooling-dominated commercial loads, Santa Ana wind events, and mild winters. Seismic design is significant — the Chino and San Jose fault zones cross the area, putting commercial work in Seismic Design Category D — and Chino Creek and the Santa Ana River (Prado Basin) floodplain shape drainage and flood review on the city's southern and western edges.",
  marketNotes:
    "Chino is transitioning from a dairy and agricultural preserve city into one of the Inland Empire's planned growth centers: The Preserve master-planned community continues to add housing, schools, and commercial product, while the SR-71 and SR-60 corridors carry logistics, industrial, and the Chino Airport and California Institution campuses at the city's edges. Its position between the Ontario logistics cluster and Orange County sustains steady warehouse, retail, medical, and municipal construction, and the city's published fee schedules and plan-check timelines make it a comparatively predictable Inland Empire jurisdiction.",
  narratives: {
    mep:
      "MEP design in Chino is documented to the 2025 California codes for applications filed on or after January 1, 2026 — the CBC with the California Mechanical and Plumbing Codes and the 2023 NEC-based Electrical Code, as amended in Chapter 15 of the municipal code — filed through the Accela Citizen Access portal to the Building Division at 13220 Central Avenue, with first plan review running about 4–5 weeks. SCE interconnection governs rooftop solar on the logistics stock, the Chino Valley Fire District separately approves fire protection scopes, and in CEC zone 10 the mechanical design answers hot inland summers rather than coastal conditions.",
    structural:
      "Structural design in Chino follows the 2025 California Building Code with Chapter 15 amendments under Seismic Design Category D criteria from the Chino and San Jose fault zones, with Santa Ana wind exposure and alluvial Chino Basin soils in the geotechnical scope. The structural market follows the city's transition: tilt-up logistics and industrial product along the SR-71/SR-60 corridors, commercial cores for The Preserve, and institutional work — much of it large-footprint, low-rise construction where solar-ready roof design and the city's engineer-stamped lateral calculation requirements for PV are routine scopes.",
    civil:
      "Civil design in Chino splits utility authority three ways: the City for local water distribution and sewer collection, the Inland Empire Utilities Agency for wholesale water supply and regional wastewater treatment, and SCE and SoCalGas for dry utilities — plus the Chino Valley Fire District on fire access and water-for-fire scopes. Prado Basin and Chino Creek floodplain edges, dairy-legacy soils in the former agricultural districts, and the grading scale of master-planned development at The Preserve make drainage, recycled-water, and phased-infrastructure design the civil center of gravity.",
    energy:
      "Energy compliance in Chino is documented to the 2025 California Energy Code (Title 24, Part 6) with CALGreen mandatory measures, under the application-date transition of January 1, 2026. Zone 10 cooling dominance makes envelope solar control and high-efficiency cooling the performance levers, and Chino is unusually transparent about the solar path: its published PV fee schedule mirrors the state caps tier by tier, and its submittal requirements demand engineer-stamped structural and lateral calculations — so the energy, structural, and fire-district reviews for a rooftop system must be packaged together from the start.",
  },
  faqs: [
    {
      q: "What building code does Chino, CA enforce?",
      a: "The 2025 California Building Standards Code (Title 24) with City of Chino amendments codified in Chapter 15 of the municipal code — the 2025 CBC (based on the 2024 IBC) and 2025 California Energy Code for applications on or after January 1, 2026; earlier applications remain under the 2022 edition.",
    },
    {
      q: "How long does plan check take in Chino, and who else approves a project?",
      a: "The Building Division publishes about 4–5 weeks for a first review of new residential or commercial work and 1–2 weeks for subsequent reviews, with submittal through the Accela Citizen Access portal. Fire protection scopes additionally require approval from the Chino Valley Fire District, an independent district separate from the city.",
    },
    {
      q: "Who provides utilities in Chino, CA?",
      a: "Southern California Edison provides electricity and SoCalGas provides natural gas. Water is a City of Chino system supplied wholesale by the Inland Empire Utilities Agency (IEUA); the city collects sewage and IEUA treats it regionally.",
    },
  ],
  research: {
    lastVerified: "2026-11-28", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 50, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://cityofchino.org/DocumentCenter/View/238/Building-Division-Frequently-Asked-Questions-PDF", "https://alliancepermitting.com/guides/california/chino-building-permit"],
      codes: ["https://alliancepermitting.com/guides/california/chino-building-permit"],
      amendments: ["https://www.solarlearninglab.com/solar/california/chino/"],
      utilities: ["https://www.ieua.org/wp-content/uploads/2026/01/Full-AR-Final.pdf", "https://ocsolar.com/service-areas/chino"],
      climate: ["https://www.weather.gov/lox/"],
      market: ["https://www.cityofchino.org"],
    },
  },
};
