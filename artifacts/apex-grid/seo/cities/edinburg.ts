import type { CityData } from "../types";

export const edinburg: CityData = {
  slug: "edinburg",
  name: "Edinburg",
  stateSlug: "texas",
  county: "Hidalgo County",
  ahj: {
    office: "City of Edinburg Development Services Department \u2014 Building Safety / Permit Center, Edinburg City Hall, 415 W. University Drive, Edinburg, TX 78539",
    process: "Edinburg's Development Services Department and Building Official review building permits under Unified Development Code Section 9.302: site plan or plat approval must precede permit issuance for subdivisions and for multifamily, institutional, commercial and industrial development. Applications are submitted to the Permit Center at City Hall, routed for planning, fire and utility review, and the Building Official approves, approves with conditions, or denies against the city's adopted 2018 I-code family.",
  },
  codes: {
    building: "2018 International Building Code with City of Edinburg Unified Development Code provisions (2018 IRC and companion 2018 mechanical, plumbing and fire codes; 2017 NEC)",
    energy: "2018 International Energy Conservation Code as adopted by the City of Edinburg",
    amendments: "Edinburg governs development through its Unified Development Code (Ord. 2022-4764), which requires site plan or plat approval before building permits for commercial, multifamily, institutional and industrial projects and exempts only accessory structures of 150 square feet or less and emergency work from the permit trigger. The city separately adopts the 2017 NEC in its Code of Ordinances and the 2018 International Plumbing Code, with the more restrictive provision controlling on conflicts.",
  },
  utilities: {
    electric: "AEP Texas \u2014 electric service across Edinburg (transmission and distribution in the Rio Grande Valley)",
    notes: "AEP Texas delivers electricity across Edinburg, so new commercial services and capacity for the university, hospital and logistics loads along US 281 and I-69C run through AEP's service process. The City of Edinburg provides water and wastewater, and drainage is the region's defining utility issue \u2014 flat Valley terrain and FEMA Special Flood Hazard Areas mean detention and floodplain compliance are confirmed before design. Natural gas is available from Texas Gas Service in developed corridors.",
  },
  climateNotes: "IECC climate zone 2A (hot-humid) in the Rio Grande Valley: long, very hot summers with high humidity make cooling and latent loads dominant, winter cold is brief, and hurricane-season rainfall plus flat terrain drive flood design. Wind design must account for inland hurricane remnants, and structures sit in FEMA floodplain pockets across the city.",
  marketNotes: "Edinburg is the Hidalgo County seat and one of the fastest-growing cities in the Rio Grande Valley: the University of Texas Rio Grande Valley and its medical school, DHR Health's hospital campus, the Bert Ogden Arena and H-E-B Park anchor institutional demand, while I-69C/US 281 logistics, retail and cross-border trade with Reynosa drive commercial and industrial growth. County government and Edinburg CISD add steady public-sector construction.",
  narratives: {
    mep: "MEP design in Edinburg is documented to the city's adopted 2018 I-code family with the 2017 NEC, filed with the Development Services Permit Center after the site plan or plat approvals the Unified Development Code requires first. AEP Texas is the electric utility, and in zone 2A the mechanical design is a cooling-and-dehumidification problem: long hot-humid summers, high latent loads for the hospital and university occupancies, and AEP service sizing for the large I-69C corridor loads decide the design margins.",
    structural: "Structural design in Edinburg follows the 2018 IBC as adopted through the Unified Development Code: modest seismic demand, but wind design for inland hurricane remnants and the Valley's expansive clay soils control foundations. FEMA Special Flood Hazard Areas cross the city, so finished-floor elevation and flood openings are structural inputs from day one, and the tilt-up and pre-engineered metal building product serving the US 281 logistics corridor must be detailed for uplift and drift in flat, exposed terrain.",
    civil: "Civil design in Edinburg starts with drainage: flat Rio Grande Valley terrain, FEMA floodplain pockets and Hidalgo County drainage district channels make detention and outfall capacity the controlling site questions, ahead of the City-provided water and sewer taps. The Unified Development Code's site plan and plat sequence gates the building permit, and impervious-cover limits in residential standards plus county drainage review shape every commercial pad along I-69C and University Drive.",
    energy: "Energy compliance in Edinburg is documented to the 2018 IECC as adopted by the city. In zone 2A the compliance margin is won on cooling efficiency, envelope solar control and latent-load handling, and Texas's state energy framework sets the floor the city's adoption sits on. Because Edinburg's adopted family is the 2018 edition rather than the newest I-codes, teams carrying details from newer-code jurisdictions must re-verify envelope and mechanical requirements against the 2018 text.",
  },
  faqs: [
    {
      q: "What building codes does Edinburg, TX enforce?",
      a: "Edinburg has adopted the 2018 International Building Code and 2018 International Residential Code, plus the companion 2018 mechanical, plumbing, energy and fire codes, under its Unified Development Code. Electrical work is governed by the 2017 National Electrical Code adopted in the city Code of Ordinances.",
    },
    {
      q: "How are building permits reviewed in Edinburg, TX?",
      a: "The Development Services Department's Building Official reviews permits under UDC Section 9.302. Site plan or plat approval must come first for subdivisions and for multifamily, institutional, commercial and industrial development, and only accessory structures of 150 square feet or less are exempt from the permit requirement.",
    },
    {
      q: "Who provides electric and water service in Edinburg, TX?",
      a: "AEP Texas provides electric service. The City of Edinburg provides water and wastewater service, and Texas Gas Service provides natural gas in developed corridors.",
    },
  ],
  research: {
    lastVerified: "2026-11-28", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 54, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://cityrulelookup.com/cities/edinburg-tx/building-safety"],
      codes: ["https://cityrulelookup.com/cities/edinburg-tx/building-safety"],
      amendments: ["https://online.encodeplus.com/regs/edinburg-tx-udc-update/doc-view.aspx?ajax=0&secid=6421&_=1774169876549"],
      utilities: ["https://www.aeptexas.com"],
      climate: ["https://www.weather.gov/bro/"],
      market: ["https://www.cityofedinburg.com"],
    },
  },
};
