import type { CityData } from "../types";

export const ranchoCucamonga: CityData = {
  slug: "rancho-cucamonga",
  name: "Rancho Cucamonga",
  stateSlug: "california",
  county: "San Bernardino County",
  ahj: {
    office: "City of Rancho Cucamonga Building and Safety Division, Community Development Department",
    process:
      "Rancho Cucamonga's Building and Safety Division administers Title 15 of the Municipal Code (Buildings and Construction), reviewing commercial submittals against the California codes the city adopts by reference with local amendments, deletions, additions, and exceptions spelled out in the adopting ordinance. Plan review runs through the Community Development Department alongside Planning and the Rancho Cucamonga Fire Protection District, which adopts and enforces its own California Fire Code ordinance — so fire review is a separate district track that design teams should sequence early, not an afterthought at permit issuance.",
  },
  codes: {
    building: "2022 California Building Code (Title 24, Part 2, incorporating the 2021 International Building Code), adopted by Ordinance No. 1011 with local amendments",
    energy: "2022 California Energy Code (Title 24, Part 6) and 2022 California Green Building Standards Code (CALGreen, Title 24, Part 11)",
    amendments:
      "Ordinance No. 1011 amends Title 15 of the Rancho Cucamonga Municipal Code to adopt the 2022 California code package by reference — CBC, CRC, Mechanical, Plumbing, Electrical (2020 NEC), Green Building Standards, Historical, and Referenced Standards codes, plus the 2021 International Swimming Pool and Spa Code and 2021 International Property Maintenance Code — 'together with certain amendments, deletions, additions, exceptions, and penalties' that are stated in the ordinance itself and control over the model text where they differ.",
  },
  utilities: {
    electric: "Southern California Edison (SCE) serves most of Rancho Cucamonga; the Rancho Cucamonga Municipal Utility (RCMU) serves newer development areas, principally around Victoria Gardens",
    notes:
      "Rancho Cucamonga has a two-provider electric map that catches out-of-town teams: SCE serves most of the city, but the city-owned Rancho Cucamonga Municipal Utility serves the newer eastern development areas, so the serving utility must be confirmed by address before service design begins. Water and sewer are provided by the Cucamonga Valley Water District, and natural gas by Southern California Gas Company — three separate utility coordinations on a typical commercial project, each with its own service-application track.",
  },
  climateNotes:
    "California Energy Commission climate zone 10 and ASHRAE zone 3B at the foot of the San Gabriel Mountains: hot dry summers with design temperatures over 100°F, Santa Ana wind events, high seismic demand near the Cucamonga and San Andreas fault systems, and wildfire exposure where development meets the foothill front country.",
  marketNotes:
    "Rancho Cucamonga is an Inland Empire logistics and manufacturing center: roughly seven square miles of distribution centers and manufacturing around Milliken Avenue between Foothill Boulevard and Fourth Street, the Victoria Gardens lifestyle center and Terra Vista Town Center retail, Chaffey College, and employers including Amphastar Pharmaceuticals, Frito-Lay, Coca-Cola, and CMC Steel's mini-mill — the only steel mini-mill in California. Commercial work concentrates in industrial/logistics buildings, retail, and medical and office parks along Haven Avenue.",
  narratives: {
    mep:
      "MEP design in Rancho Cucamonga starts with the address-level utility question: SCE serves most of the city, but the Rancho Cucamonga Municipal Utility serves the newer Victoria Gardens-area development, and designing service gear to the wrong provider's standards restarts the service process. The enforced package is the 2022 Title 24 suite adopted by Ordinance 1011, with Cucamonga Valley Water District water and sewer and SoCalGas completing a three-utility coordination set on top of Building and Safety Division review.",
    structural:
      "Rancho Cucamonga structural design is governed by proximity: the Cucamonga fault zone runs along the foothill front and the San Andreas is close behind it, so 2022 CBC seismic design is a primary driver, compounded by Santa Ana wind exposure at the mountain front. Foothill sites add alluvial-fan soils and debris-flow awareness, while the city's logistics stock — large-footprint tilt-up warehouses around Milliken Avenue — turns on panel anchorage, diaphragm design, and high-pile storage coordination with the Fire District.",
    civil:
      "Civil design in Rancho Cucamonga works on an alluvial fan draining south from the San Gabriels: flood control runs through San Bernardino County channels and city storm systems, and foothill-adjacent sites carry debris and mudflow considerations that valley-floor sites do not. Water and sewer service from the Cucamonga Valley Water District, frontage improvements on wide logistics arterials, and detention for intense convective storms shape most commercial site designs.",
    energy:
      "Energy compliance in Rancho Cucamonga is documented to the 2022 California Energy Code (Title 24, Part 6) with CALGreen, in CEC climate zone 10 where cooling dominates and warehouse and logistics buildings win their margin on roof insulation, skylighting and lighting controls, and high-volume fan strategy. The dual SCE/RCMU electric map also matters commercially: which utility serves the address sets the rate structure the energy model should assume.",
  },
  faqs: [
    {
      q: "Who provides electric service in Rancho Cucamonga, CA?",
      a: "Southern California Edison serves most of the city, but the city-owned Rancho Cucamonga Municipal Utility (RCMU) serves newer development areas around Victoria Gardens. Confirm the serving utility by address before starting service design.",
    },
    {
      q: "What building code does Rancho Cucamonga enforce?",
      a: "The 2022 California Building Code (Title 24, Part 2, based on the 2021 IBC), adopted by Ordinance No. 1011 with local amendments in Title 15 of the Municipal Code, together with the 2022 California Energy Code and CALGreen.",
    },
    {
      q: "Who provides water and sewer in Rancho Cucamonga?",
      a: "The Cucamonga Valley Water District provides water supply and sewage service in Rancho Cucamonga; natural gas comes from Southern California Gas Company.",
    },
  ],
  research: {
    lastVerified: "2026-11-27", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 57, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://testweb.cityofrc.us/sites/default/files/2025-03/1011%20-%20Ordinances_0.pdf"],
      codes: ["https://testweb.cityofrc.us/sites/default/files/2025-03/1011%20-%20Ordinances_0.pdf"],
      amendments: ["https://testweb.cityofrc.us/sites/default/files/2025-03/1011%20-%20Ordinances_0.pdf"],
      utilities: ["https://en.wikipedia.org/wiki/Cucamonga,_Rancho_Cucamonga,_California"],
      climate: ["https://www.weather.gov/sgx/"],
      market: ["https://en.wikipedia.org/wiki/Cucamonga,_Rancho_Cucamonga,_California"],
    },
  },
};
