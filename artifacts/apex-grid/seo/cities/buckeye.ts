import type { CityData } from "../types";

export const buckeye: CityData = {
  slug: "buckeye",
  name: "Buckeye",
  stateSlug: "arizona",
  county: "Maricopa County",
  ahj: {
    office: "City of Buckeye Development Services Department — Building Safety Division, Buckeye City Hall, 530 E. Monroe Avenue, Buckeye, AZ 85326",
    process:
      "Buckeye's Building Safety Division administers plan review, permits, and inspections inside the Development Services Department, with inspection requests run through the city's online inspection portal — new customers create an account and call the division for an access code before first use. The 2024 construction codes apply to all new projects submitted on or after January 1, 2025, and the city published transition rules for production builders: standard plans approved under the 2018 codes had until December 31, 2025 to update, with small subdivisions (10 or fewer lots) allowed to run 2018 plans through the end of 2026 and mid-size subdivisions eligible for written appeals to the Building Official. Commercial projects coordinate building review with the city's civil and fire review through Development Services.",
  },
  codes: {
    building: "2024 International Building Code with City of Buckeye amendments (2024 I-code family and 2023 NEC, effective January 1, 2025)",
    energy: "2018 International Energy Conservation Code (retained by the City of Buckeye in its January 1, 2025 code update)",
    amendments:
      "Buckeye's January 1, 2025 update adopted the 2024 IBC, IRC, IMC, IPC, IFGC, and IFC and the 2023 NEC but deliberately retained the 2018 IECC as the energy code — the split adoption is codified in Chapter 15 of the Buckeye Code of Ordinances (Municode), which also adopts IBC Appendices B, C, F, I, and J and carries the city's detailed administrative amendments. The standard-plan transition provisions in the city's code update notice are the other practical local rule: which code edition governs a production home depends on lot count and appeal status through the end of 2026.",
  },
  utilities: {
    electric: "Arizona Public Service (APS)",
    notes:
      "APS supplies electricity across Buckeye, and capacity planning with APS is the pacing item for the data center, logistics, and manufacturing loads arriving along I-10 and the Sun Valley Parkway — desert summer demand charges shape operating cost for every large user. The City of Buckeye operates its own water and wastewater utility in the developed core and Tartesso/Verrado areas, while EPCOR Water serves other portions of the city's vast planning area (including areas toward Tonopah), so the water provider must be confirmed by address. Southwest Gas provides natural gas, and many outer-area parcels still rely on wells and septic pending city utility extension.",
  },
  climateNotes:
    "IECC climate zone 2B (hot-dry) in the far west Sonoran Desert valley: extreme summer heat with design temperatures around 110°F makes cooling the dominant load, monsoon storms bring flash flooding across desert washes, and water scarcity shapes site and cooling design. Seismic Design Category B, negligible snow, and desert soils with caliche and expansive pockets complete the criteria — Buckeye is Arizona's largest city by land area, so conditions vary across its 640 square miles.",
  marketNotes:
    "Buckeye is repeatedly among the fastest-growing cities in the United States, building out master plans — Verrado, Tartesso, Sundance, Festival Ranch, and Blue Horizons — across the largest municipal land area in Arizona. Growth drivers include I-10 and Sun Valley Parkway logistics and data center development, the Kore Power battery plant and other manufacturing in the city's industrial districts, Abrazo Buckeye and Banner health facilities, and retail following rooftops along Watson and Miller roads, all roughly 30 miles west of downtown Phoenix.",
  narratives: {
    mep:
      "MEP design in Buckeye is documented to the 2024 I-code family with city amendments and the 2023 NEC for projects submitted on or after January 1, 2025, through the Building Safety Division in Development Services. APS is the electric utility, and in climate zone 2B the mechanical design is an extreme-heat problem — 110°F design days, APS summer demand charges, and equipment derating decide margins for the data center, battery plant, and logistics work driving the market. The retained 2018 IECC (not the 2024 edition) governs the energy documentation, a split adoption the MEP set must reflect. Water service varies between the city utility and EPCOR by area, which affects plumbing and fire service design.",
    structural:
      "Structural design in Buckeye follows the 2024 IBC with the city's Chapter 15 amendments: Seismic Design Category B, roughly 115 mph ultimate wind for typical Risk Category II buildings, negligible snow, and desert soils where caliche hardpan, expansive pockets, and collapsible alluvium near washes make the geotechnical report controlling. The structural market is tilt-up logistics and manufacturing along I-10, data center shells, and the retail and civic buildings following the Verrado, Tartesso, and Sundance rooftops across the city's enormous planning area.",
    civil:
      "Civil design in Buckeye is greenfield design at desert scale: FEMA and local floodplain along the Gila River's north bank and the Hassayampa River corridor, dry-wash crossings, and Maricopa County and city retention requirements shape every master-planned section. The threshold question is utilities — city water and sewer in the developed core versus EPCOR service areas and interim well/septic in the outer planning area — because Buckeye's 640 square miles are mostly not yet served. Sun Valley Parkway and I-10 corridor projects add ADOT and county road coordination to the civil package.",
    energy:
      "Energy compliance in Buckeye is documented to the 2018 IECC, which the city expressly retained when it adopted the 2024 I-codes on January 1, 2025 — documenting to the 2024 IECC is the common error for teams arriving from Phoenix or Surprise, which adopted the newer energy code. In zone 2B the prescriptive and performance paths both turn on cooling efficiency and envelope solar control, and APS demand charges reward load management beyond the 2018 floor, especially for the data center and industrial users whose loads dominate new construction.",
  },
  faqs: [
    {
      q: "What building codes does Buckeye, AZ enforce?",
      a: "For projects submitted on or after January 1, 2025: the 2024 International Building, Residential, Mechanical, Plumbing, Fuel Gas, and Fire Codes with City of Buckeye amendments and the 2023 NEC — but the energy code remains the 2018 IECC, which the city retained in the update. Production builders' 2018 standard plans phase out on published deadlines through the end of 2026.",
    },
    {
      q: "How are building permits filed in Buckeye, AZ?",
      a: "Through the Building Safety Division of the Development Services Department at City Hall, 530 E. Monroe Avenue. Inspection requests run through the city's online portal; new customers create an account and call the division at 623-349-6200 for an access code before first use.",
    },
    {
      q: "Who provides electric and water service in Buckeye, AZ?",
      a: "Arizona Public Service (APS) provides electricity and Southwest Gas provides natural gas. The City of Buckeye provides water and wastewater in the developed core, while EPCOR Water serves other portions of the planning area, so confirm the water provider for the specific parcel.",
    },
  ],
  research: {
    lastVerified: "2026-11-28", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 54, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://www.buckeyeaz.gov/business/development-services/building-safety"],
      codes: ["https://www.buckeyeaz.gov/business/development-services/building-safety"],
      amendments: ["https://library.municode.com/az/buckeye/codes/code_of_ordinances?nodeId=CD_ORD_CH15BURE"],
      utilities: ["https://www.aps.com"],
      climate: ["https://www.weather.gov/psr/"],
      market: ["https://www.buckeyeaz.gov"],
    },
  },
};
