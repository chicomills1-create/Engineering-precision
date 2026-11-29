import type { CityData } from "../types";

export const asheville: CityData = {
  slug: "asheville",
  name: "Asheville",
  stateSlug: "north-carolina",
  county: "Buncombe County",
  ahj: {
    office: "City of Asheville Development Services Department — Permit Application Center, 161 S. Charlotte Street, Asheville, NC 28801",
    process:
      "Inside the city limits, permits, plan review, and inspections run through the Development Services Department's Permit Application Center or online through the city's Development Portal; Buncombe County permits only outside the city, and the city's SimpliCity lookup settles which jurisdiction an address sits in. Applications and payments received after 4:30 p.m. are processed the next business day. Larger projects (Level II and above) also pass the Technical Review Committee for Unified Development Ordinance compliance before permits, and the city runs its own stormwater, grading, and floodplain review alongside building review.",
  },
  codes: {
    building: "2018 North Carolina State Building Code (based on the 2015 International Building Code with North Carolina amendments) — the 2024 NC code has been adopted but its effective date is delayed under Session Law 2025-2 and the 2018 code remains in full force",
    energy: "2018 North Carolina Energy Conservation Code",
    amendments:
      "North Carolina's code is written and amended at the state level, so Asheville's local layer is land-use rather than code text: the Unified Development Ordinance, a steep-slope ordinance that adds standards on slopes at or above 2,220 feet elevation with grades of 15 percent or more, city stormwater and floodplain rules, and historic-district review downtown. The delayed 2024 state code may be used voluntarily as an alternate method with the code official's coordination — a live design decision while the 2018 code governs by default.",
  },
  utilities: {
    electric: "Duke Energy Progress — electric service across Asheville (natural gas from Enbridge Gas North Carolina, formerly Dominion Energy North Carolina)",
    notes:
      "Duke Energy Progress is the electric utility, so new services and capacity upgrades for the hospitality, healthcare, and brewery loads that dominate Asheville's commercial market run through Duke's service process. Water is a city utility — Asheville Water Resources draws from mountain reservoirs — while sanitary sewer is handled regionally by the Metropolitan Sewerage District of Buncombe County, so a project answers to two separate utility authorities for water and sewer capacity. Mountain terrain makes gravity sewer and water pressure zones site-specific questions, not assumptions.",
  },
  climateNotes:
    "IECC climate zone 4A (mixed-humid) at roughly 2,100 feet in the Blue Ridge Mountains: real winter freeze and snow loads unusual for North Carolina, a 12–18 inch frost depth range across the county, and intense mountain rainfall that drives stormwater and slope-stability design. The French Broad and Swannanoa river valleys carry genuine flood risk — the September 2024 Hurricane Helene flooding reset floodplain expectations across the city.",
  marketNotes:
    "Asheville's market runs on healthcare, tourism, and craft production: Mission Hospital (HCA Healthcare) is the region's trauma center and largest employer, the Biltmore Estate anchors a hospitality economy of hotels, restaurants, and breweries (New Belgium's east coast brewery sits on the French Broad), and Pratt & Whitney's Buncombe County plant added advanced manufacturing. Post-Helene reconstruction — commercial repair, flood-resilient rebuilding, and infrastructure work — is a major current workload layered on steady downtown and corridor development.",
  narratives: {
    mep:
      "MEP design in Asheville is documented to the 2018 North Carolina State Building Code suite — the 2018 NC Mechanical, Plumbing, and Energy Conservation codes and the 2020 NC Electrical Code — because the adopted 2024 state code's effective date remains delayed under Session Law 2025-2. Submittals run through the city's Development Portal to the Permit Application Center on South Charlotte Street. Duke Energy Progress service sizing matters early for the hotel, hospital, and brewery loads that dominate the market, and at 2,100 feet the mechanical design carries real heating and freeze-protection duty alongside summer humidity control.",
    structural:
      "Structural design in Asheville follows the 2018 NC Building Code (2015 IBC base with NC amendments) under mountain criteria: ground snow loads and frost depths that vary with elevation across Buncombe County, steep-slope sites governed by the city's slope ordinance above 2,220 feet, and retaining and foundation systems that answer clay soils and slope stability as much as gravity loads. Post-Helene work has added a flood-damage and substantial-improvement caseload along the French Broad and Swannanoa corridors, where elevation and flood-resistant construction drive the structural scope.",
    civil:
      "Civil design in Asheville splits utility authority three ways — Duke Energy Progress for power, city Water Resources for water, and the Metropolitan Sewerage District for sewer — on terrain that punishes assumptions: steep grades, mountain stormwater, and floodplains redrawn in practice by Hurricane Helene. Larger projects clear the Technical Review Committee under the Unified Development Ordinance, and the city's own stormwater, grading, and flood hotline exists because grading and drainage review is where Asheville projects most often stall.",
    energy:
      "Energy compliance in Asheville is documented to the 2018 North Carolina Energy Conservation Code, the commercial companion to the still-governing 2018 state code suite. Zone 4A mountain conditions — cold winters at elevation, humid summers in the valleys — make envelope performance and right-sized heat-pump systems the compliance levers. Designers should confirm the edition at application: the 2024 NC code is adopted but not yet effective, and it can be used voluntarily as an alternate method only in coordination with the local code official.",
  },
  faqs: [
    {
      q: "What building code does Asheville, NC enforce?",
      a: "The 2018 North Carolina State Building Code (2015 IBC base with NC amendments), enforced statewide. The 2024 NC code has been adopted but Session Law 2025-2 delayed its effective date until a certification trigger is met, so the 2018 code — including the 2018 NC Energy Conservation Code — remains in full force.",
    },
    {
      q: "Where do I get a building permit in Asheville?",
      a: "From the City of Asheville Development Services Department — the Permit Application Center at 161 S. Charlotte Street or online through the city's Development Portal. Buncombe County does not permit inside the city; check SimpliCity if an address's jurisdiction is unclear. Applications received after 4:30 p.m. process the next business day.",
    },
    {
      q: "Who provides utilities in Asheville, NC?",
      a: "Duke Energy Progress provides electricity and Enbridge Gas North Carolina provides natural gas. Water comes from the City of Asheville's Water Resources Department, while sewer service is regional, through the Metropolitan Sewerage District of Buncombe County.",
    },
  ],
  research: {
    lastVerified: "2026-11-28", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 50, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://alliancepermitting.com/guides/north-carolina/asheville-building-permit", "https://www.ashevillenc.gov/department/planning-urban-design/zoning-administration/?lang=ru"],
      codes: ["https://www.ncosfm.gov/engineering-newsletter-december-2024/open", "https://rimkus.com/article/north-carolina-building-code/"],
      amendments: ["https://ashevillepros.com/articles/city-of-asheville-permits-vs-county/"],
      utilities: ["https://www.duke-energy.com", "https://www.msdbc.org"],
      climate: ["https://www.weather.gov/gsp/"],
      market: ["https://www.exploreasheville.com"],
    },
  },
};
