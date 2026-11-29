import type { CityData } from "../types";

export const olathe: CityData = {
  slug: "olathe",
  name: "Olathe",
  stateSlug: "kansas",
  county: "Johnson County",
  ahj: {
    office: "City of Olathe Building Codes Division (100 East Santa Fe Street)",
    process:
      "Olathe's Building Codes Division issues permits and inspects construction for the Johnson County seat, with all permit applications submitted online through the city's EnerGov portal (energov.olatheks.gov). The county-seat geography creates a two-organization workflow out-of-town teams miss: the city issues the permit, but the contractor's license comes from Johnson County's Contractor Licensing Division — 11 license classes covering the county's cities — and the county license is checked when the city permit issues. Fire review runs under the city's adopted fire code alongside the statewide Kansas Fire Prevention Code administered by the State Fire Marshal.",
  },
  codes: {
    building: "2018 International Building Code with City of Olathe local amendments (adopted by Ordinance 19-27, effective September 1, 2019)",
    energy: "2018 International Energy Conservation Code as adopted by the City of Olathe (Ordinance 19-34)",
    amendments:
      "Kansas has no general statewide building code, so Olathe's adopted set is its own: the 2018 ICC family — IBC (Ord. 19-27), IEBC (Ord. 19-29), IECC (Ord. 19-34), and IFC (Ord. 19-37) — with the 2017 NEC (Ord. 19-33), all effective September 1, 2019, with local amendments. Neighboring Johnson County cities run different editions (some are on 2024 codes), so the Olathe set must be confirmed per project. Beneath every Kansas project sits the statewide Kansas Fire Prevention Code (K.A.R. 22-1-3), enforced by the State Fire Marshal.",
  },
  utilities: {
    electric: "Evergy",
    notes:
      "Evergy delivers electricity in Olathe, and its interconnection process is built into the city's permitting: solar PV permit applications must include a net metering agreement letter from Evergy, so utility coordination starts before or alongside the city submittal rather than after it. Water and wastewater are City of Olathe municipal utilities, and Kansas Gas Service supplies natural gas — meaning a commercial project coordinates electric with Evergy, gas with Kansas Gas Service, and water/sewer capacity inside city hall.",
  },
  climateNotes:
    "ASHRAE/IECC climate zone 4A (mixed-humid) on the Kansas plains: a 36-inch local frost depth, hot humid summers, cold winters, and severe-thunderstorm, hail, and tornado exposure. Wind and hail resistance — including impact-resistant roofing expectations on major roof work — and expansive clay soils in the eastern part of the city are recurring design drivers.",
  marketNotes:
    "Olathe is a fast-growing Johnson County suburb anchored by Garmin's world headquarters, Olathe Medical Center, and logistics and industrial development along the I-35 corridor, with Panasonic's $4 billion EV battery plant in nearby De Soto (opened 2025) pulling supplier and housing demand across the county. The commercial pipeline runs to corporate office, medical, warehouse and distribution, retail, and multifamily serving one of the Midwest's most affluent suburban counties.",
  narratives: {
    mep:
      "MEP design in Olathe is documented to the city's own adopted set — the 2018 ICC family with the 2017 NEC — because Kansas leaves code adoption to its cities and neighboring Johnson County jurisdictions enforce different editions. The process traps are licensing and interconnection: trade contractors must hold the matching Johnson County contractor license class, which the city verifies at permit issuance, and solar work requires an Evergy net metering agreement letter in the permit file, pulling utility coordination ahead of the building permit instead of behind it.",
    structural:
      "Olathe structural design answers zone 4A plains conditions under the 2018 IBC: a 36-inch frost depth, severe-thunderstorm wind and hail exposure, and snow loads that matter on the large low-slope roofs of the I-35 logistics stock. Soils split between loess in the west and expansive clays in the east around Monticello, so foundation design follows the geotechnical report, and footing detailing in clay areas is a common plan-review comment. Seismic demand is low; gravity, wind, and soil movement control.",
    civil:
      "Civil design in Olathe serves a still-growing suburb: new subdivisions and commercial sites tie into city water and wastewater utilities, stormwater detention and water-quality requirements apply to greenfield and infill alike, and right-of-way and access design along the I-35 and K-7 corridors goes through city review. Expansive-clay areas need pavement and utility-trench detailing that tolerates seasonal movement, and incomplete site plans — missing property lines, setbacks, or lot coverage — are the city's most common submittal rejection.",
    energy:
      "Energy compliance in Olathe is documented to the 2018 IECC as the city adopted it (Ordinance 19-34) — older than the editions in several neighboring Johnson County cities, so the energy set must be re-based when a design moves across a city limit. In zone 4A both heating and cooling seasons matter, and the compliance margin is split between envelope performance and equipment efficiency; Evergy's commercial efficiency programs add a rebate layer on top of code compliance.",
  },
  faqs: [
    {
      q: "Do contractors need a county license to work in Olathe?",
      a: "Yes. Olathe issues the building permit, but contractor licenses come from Johnson County's Contractor Licensing Division — 11 license classes used across the county's cities — and the city checks the county license when the permit issues. Satisfying one organization does not satisfy the other.",
    },
    {
      q: "What building code does Olathe enforce?",
      a: "The 2018 ICC family with local amendments — 2018 IBC, IEBC, IECC, and IFC with the 2017 NEC — adopted by 2019 ordinances effective September 1, 2019. Kansas has no statewide building code and neighboring Johnson County cities enforce different editions, so confirm Olathe's set per project; the statewide Kansas Fire Prevention Code also applies.",
    },
    {
      q: "Who provides electric service in Olathe, and how does solar permitting work?",
      a: "Evergy. Solar PV permits require a net metering agreement letter from Evergy in the application package, so the Evergy interconnection review runs before or alongside the city's EnerGov permit process. Water and wastewater are City of Olathe utilities; natural gas is Kansas Gas Service.",
    },
  ],
  research: {
    lastVerified: "2026-11-27", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 50, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://alliancepermitting.com/guides/kansas/olathe-building-permit"],
      codes: ["https://www.innowave-studio.com/site-plan-kansas"],
      amendments: ["https://www.innowave-studio.com/site-plan-kansas"],
      utilities: ["https://www.doineedapermit.org/permits/solar-panels/olathe-ks"],
      climate: ["https://www.doineedapermit.org/permits/cities/olathe-ks"],
      market: ["https://alliancepermitting.com/guides/kansas/olathe-building-permit"],
    },
  },
};
