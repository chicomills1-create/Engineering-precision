import type { CityData } from "../types";

export const northCharleston: CityData = {
  slug: "north-charleston",
  name: "North Charleston",
  stateSlug: "south-carolina",
  county: "Charleston County",
  ahj: {
    office: "City of North Charleston Building Inspection Department — One Stop Shop, 3rd Floor, 2500 City Hall Lane",
    process:
      "North Charleston's Building Inspection Department issues permits and conducts inspections for new construction, renovations, and commercial and residential projects from the One Stop Shop on the third floor of City Hall — and it is the single permitting authority inside the city limits even though the city spans Charleston, Dorchester, and Berkeley counties; none of the three counties permits inside the city. Permits are issued Monday through Friday between 8:00 a.m. and 4:00 p.m., all inspections must be scheduled online through the city's portal, and after an inspection the fastest route to an explanation is contacting the inspector who performed it directly. The department also administers floodplain management for the city's extensive mapped flood areas.",
  },
  codes: {
    building: "2021 South Carolina Building Code (2021 International Building Code with South Carolina modifications), mandatory statewide as adopted by the SC Building Codes Council, effective January 1, 2023",
    energy: "2009 South Carolina Energy Conservation Code (2009 IECC) — South Carolina's statutory energy code, which remains in force even as the rest of the code family updates; electrical work to the 2021 National Electrical Code with SC modifications",
    amendments:
      "South Carolina's code layer is state-written, not city-written: the SC Building Codes Council's modifications to the 2021 I-codes govern, administrative procedures are each jurisdiction's own, and the energy code is frozen by statute at the 2009 IECC — the Council has adopted the 2024 code family with a statewide implementation date of January 1, 2027, while the energy code stays at 2009. Locally, North Charleston's floodplain management ordinance and its One Stop Shop administrative procedures are the city-specific layer a design team must satisfy.",
  },
  utilities: {
    electric: "Dominion Energy South Carolina serves most of the city; Berkeley Electric Cooperative and Santee Cooper serve parts, principally on the Berkeley County and northern side",
    notes:
      "North Charleston's utilities split along the same county lines as the city itself, so service must be verified by street address: Dominion Energy South Carolina provides electric and gas service in most of the city, with Berkeley Electric Cooperative and Santee Cooper in parts. Water comes from Charleston Water System on the Charleston County side and Dorchester County Water and Sewer on the Dorchester side, and sewer is provided by the North Charleston Sewer District or Dorchester County depending on the parcel — a project can face two different water/sewer counterparties across one development.",
  },
  climateNotes:
    "ASHRAE/IECC climate zone 3A (hot-humid) on the South Carolina Lowcountry coast: hurricane wind exposure, storm-surge and tidal/riverine flooding along the Ashley and Cooper rivers, very high water tables, and pluff mud and loose sandy soils that complicate foundations. Seismic demand is real and locally defining — the 1886 Charleston earthquake is the design precedent — making North Charleston one of the few Southeast coastal cities where both wind and seismic detailing genuinely compete.",
  marketNotes:
    "North Charleston is South Carolina's third-largest city and its industrial engine: Boeing South Carolina's 787 final-assembly campus (with a roughly $1 billion second assembly building expansion broken ground in 2025), the SC Ports Authority's North Charleston and Veterans terminals, Charleston International Airport and Joint Base Charleston, and Trident Medical Center anchor employment, with Volvo Cars' Ridgeville plant just up the I-26 corridor. Commercial construction is aerospace-, port-, and logistics-led — large industrial and distribution work along I-26 and I-526, plus medical and retail redevelopment inside the city.",
  narratives: {
    mep:
      "MEP design in North Charleston is documented to the 2021 South Carolina code family — mechanical, plumbing, and fuel gas codes with SC modifications, and the 2021 NEC — while energy work answers to the state's 2009 Energy Conservation Code, far older than the surrounding code set. The practical MEP risk is utilities: Dominion Energy, Berkeley Electric Cooperative, or Santee Cooper may serve a given address, and water and sewer counterparties change across the three-county city, so service verification by exact address belongs at schematic design, not at permit.",
    structural:
      "North Charleston structural design must satisfy two hazard regimes at once: Lowcountry hurricane wind under the 2021 SC Building Code and seismic detailing rooted in the 1886 Charleston earthquake, which keeps the Charleston area among the highest seismic design categories in the Southeast. Foundations contend with pluff mud, loose sands, liquefaction potential, and a water table often within feet of grade, and floodplain elevation requirements administered by the city shape the ground floor of nearly every commercial project.",
    civil:
      "Civil design in North Charleston starts with floodplain and soils: large areas sit in mapped flood zones along the Ashley and Cooper rivers and Filbin and Goose creeks, stormwater discharges are constrained by tidal systems, and pluff mud demands geotechnical programs that inland teams underestimate. Utility coordination is parcel-specific — Charleston Water System or Dorchester County for water, the North Charleston Sewer District or Dorchester County for sewer — and the Building Inspection Department's floodplain review runs with the permit at the One Stop Shop.",
    energy:
      "Energy compliance in North Charleston is documented to the 2009 South Carolina Energy Conservation Code (2009 IECC), which state law keeps in force even though the rest of the mandatory code family moves to the 2024 editions on January 1, 2027. That makes code-minimum compliance comparatively light in zone 3A — but owners in the Boeing, port, and logistics sectors routinely specify above-code performance, and Dominion Energy's commercial programs, not the code, set the real efficiency target on most large projects.",
  },
  faqs: [
    {
      q: "What building codes does North Charleston enforce?",
      a: "The mandatory statewide South Carolina codes: the 2021 SC Building Code (2021 IBC with SC modifications) and companion 2021 SC codes, with the 2021 NEC and the 2009 SC Energy Conservation Code. The SC Building Codes Council has adopted the 2024 code family for statewide implementation on January 1, 2027; the energy code remains the 2009 IECC.",
    },
    {
      q: "Which county permits a project in North Charleston?",
      a: "None of them — the City of North Charleston's Building Inspection Department is the permitting authority everywhere inside the city limits, even though the city spans Charleston, Dorchester, and Berkeley counties. Permits issue from the One Stop Shop at 2500 City Hall Lane, Monday–Friday 8:00 a.m.–4:00 p.m., and inspections are scheduled online only.",
    },
    {
      q: "Who provides utilities in North Charleston, SC?",
      a: "It depends on the address. Dominion Energy South Carolina serves most of the city for electric and gas, with Berkeley Electric Cooperative and Santee Cooper in parts. Water is Charleston Water System (Charleston County side) or Dorchester County Water and Sewer; sewer is the North Charleston Sewer District or Dorchester County — verify by street address before design.",
    },
  ],
  research: {
    lastVerified: "2026-11-27", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 45, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://alliancepermitting.com/guides/south-carolina/north-charleston-building-permit"],
      codes: ["https://www.charleston-sc.gov/1466/Notice-to-Construction-Industry"],
      amendments: ["https://www.llr.sc.gov/bcc/PDFfiles/2024 Final Modification Index with Hyperlinks.pdf"],
      utilities: ["https://brokerfind.hcrealestateservices.com/brokerage/9394730474/"],
      climate: ["https://www.charleston-sc.gov/1466/Notice-to-Construction-Industry"],
      market: ["https://brokerfind.hcrealestateservices.com/brokerage/9394730474/"],
    },
  },
};
