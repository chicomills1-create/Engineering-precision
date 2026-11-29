import type { CityData } from "../types";

export const peoria: CityData = {
  slug: "peoria",
  name: "Peoria",
  stateSlug: "illinois",
  county: "Peoria County",
  ahj: {
    office: "City of Peoria Community Development Department, Development Center (City Hall, 419 Fulton Street, Room 203)",
    process:
      "Peoria's Community Development Department runs plan review, permit issuance, and inspections from the Development Center on the second floor of City Hall under the city's home-rule code; applications are accepted by email as well as at the counter. Permit fees are based on construction cost rounded up to the next $1,000 — larger residential jobs pay 0.8% of cost, with commercial work on the city's published schedule. The Illinois River riverfront and bluff topography bring floodplain and slope review into the process for riverfront and bluff-edge sites, and unincorporated Peoria County and East Peoria are separate permitting authorities, so confirming the parcel is inside city limits is the first step.",
  },
  codes: {
    building: "2018 International Building Code (City of Peoria home-rule adoption, effective May 1, 2021, with local amendments), in a package with the other 2018 International Codes and the 2017 National Electrical Code",
    energy: "Illinois Energy Conservation Code (statewide; based on the 2021 International Energy Conservation Code with Illinois amendments), which applies in Peoria on top of the city's locally adopted code package",
    amendments:
      "Peoria's local amendments sit in its home-rule adoption of the 2018 I-Code package (from May 1, 2021), and the site overlays matter as much as the text amendments: Illinois River floodplain regulation and bluff-slope considerations apply to riverfront and bluff sites across the city. Statewide, the Illinois Plumbing Code (tied to a state-licensed plumber), the Illinois Accessibility Code, and the Illinois Energy Conservation Code apply on top of the city code, and since January 1, 2025 Illinois Public Act 103-0510 has set a statewide baseline floor under every local code.",
  },
  utilities: {
    electric: "Ameren Illinois (electric and natural gas delivery)",
    notes:
      "Ameren Illinois delivers both electricity and natural gas in Peoria — it serves about 1.2 million electric customers across downstate Illinois from its Peoria-area operations — so new commercial electric and gas services and interconnections run through Ameren's construction process. Water is the exception: Illinois American Water, which is headquartered in Peoria, provides water and wastewater service, so a commercial project coordinates with two utilities — Ameren for energy and Illinois American Water for water and sewer capacity.",
  },
  climateNotes:
    "IECC climate zone 4A (mixed-humid) on the Illinois River: cold winters with frost depth around 36–42 inches and meaningful snow load, hot humid summers, and severe convective weather with tornado exposure. The riverfront-and-bluff topography is the local signature — floodplain along the river and slope stability on the bluffs — and coal-bearing clay soils in the southern part of the city affect foundation and drainage design.",
  marketNotes:
    "Peoria's economy is heavy industry and healthcare on the Illinois River: Caterpillar remains the defining manufacturer — its East Peoria plant is the single source for the company's large track-type tractors and its Mossville campus is a major technical center — joined by Komatsu's mining-truck plant, OSF HealthCare (headquartered in Peoria and one of the region's largest employers), UnityPoint Health, Bradley University, and the BioUrja ethanol plant on the riverfront. Commercial work concentrates in industrial plants and support buildings, hospitals, university facilities, and riverfront redevelopment.",
  narratives: {
    mep:
      "MEP design in Peoria is documented to the city's home-rule package — the 2018 I-codes with the 2017 NEC — while energy documentation follows the statewide Illinois Energy Conservation Code (2021 IECC base) and plumbing follows the Illinois Plumbing Code with state-licensed plumbers. Utility coordination splits in two: Ameren Illinois for electric and gas service, Illinois American Water for water and sewer. Industrial and hospital work dominates the local market, so process loads, plant utilities, and healthcare MEP standards drive most commercial sets beyond the base code review at the Development Center.",
    structural:
      "Structural design in Peoria follows the 2018 IBC as locally adopted, with central-Illinois criteria: frost depth in the 36-to-42-inch range, ground snow load, and wind and tornado exposure from severe river-valley storms. The local differentiators are ground conditions — coal-bearing clays in the south of the city and bluff slopes above the Illinois River — which make the geotechnical report and slope assessment controlling documents on bluff-edge and riverfront sites. Seismic demand is low to moderate.",
    civil:
      "Civil design in Peoria is shaped by the Illinois River: floodplain regulation governs riverfront sites, bluff-slope stability governs the hills above it, and stormwater discharges toward the river and its tributaries. Water and wastewater service come from Illinois American Water rather than the city, so capacity review sits with the utility while the permit runs through the Community Development Department's Development Center — and parcels in East Peoria or unincorporated Peoria County are under entirely separate authorities.",
    energy:
      "Energy compliance in Peoria is documented to the Illinois Energy Conservation Code — the statewide code based on the 2021 IECC with Illinois amendments — which applies on top of the city's older 2018 local package, a split design teams miss when they document everything to the local editions. In climate zone 4A the margin splits between winter envelope performance and summer cooling, and Ameren Illinois's commercial efficiency programs layer incentives on top of code compliance.",
  },
  faqs: [
    {
      q: "What building code does Peoria, Illinois enforce?",
      a: "A home-rule package built on the 2018 International Codes with the 2017 National Electrical Code, in force from May 1, 2021, with local amendments. The statewide Illinois Energy Conservation Code, Illinois Plumbing Code, and Illinois Accessibility Code apply on top of the city code.",
    },
    {
      q: "Who issues building permits in Peoria, IL?",
      a: "The City of Peoria Community Development Department, from the Development Center in City Hall (419 Fulton Street, Room 203). Fees are based on construction cost. East Peoria and unincorporated Peoria County are separate authorities.",
    },
    {
      q: "Who provides electric, gas, and water service in Peoria, IL?",
      a: "Ameren Illinois delivers electricity and natural gas. Water and wastewater service come from Illinois American Water, which is headquartered in Peoria — so commercial projects coordinate utility capacity with both companies.",
    },
  ],
  research: {
    lastVerified: "2026-11-27", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 42, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://alliancepermitting.com/guides/illinois/peoria-building-permit"],
      codes: ["https://alliancepermitting.com/guides/illinois/peoria-building-permit"],
      amendments: ["https://alliancepermitting.com/guides/illinois/peoria-building-permit"],
      utilities: ["https://www.countyoffice.org/illinois-american-water-co-peoria-il-cec/"],
      climate: ["https://www.doineedapermit.org/permits/cities/peoria-il"],
      market: ["https://arcflashtraining.org/in-person-training/peoria-il/"],
    },
  },
};
