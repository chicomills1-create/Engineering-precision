import type { CityData } from "../types";

export const rioRancho: CityData = {
  slug: "rio-rancho",
  name: "Rio Rancho",
  stateSlug: "new-mexico",
  county: "Sandoval County",
  ahj: {
    office: "City of Rio Rancho Development Services Department, Building Inspection Division (City Hall, 3200 Civic Center Circle NE)",
    process:
      "Rio Rancho is a certified local enforcement agency: its Building Inspection Division takes applications, reviews plans, issues building, electrical, mechanical, and plumbing permits, and inspects the work itself against the state codes adopted by the New Mexico Construction Industries Division. Completed applications are submitted through the city's Click2Gov portal or emailed to the permits address, following the division's published submittal checklists, and work must not start until the city permit is in hand. Contractor licensing itself stays with the state Construction Industries Division — the city permit does not replace the state license.",
  },
  codes: {
    building: "2021 New Mexico Commercial Building Code (adopting the 2021 International Building Code with New Mexico amendments), as listed in the City of Rio Rancho's adopted code cycles with state amendments",
    energy: "2021 New Mexico Commercial Energy Conservation Code (14.7.5 NMAC, based on the 2021 IECC with New Mexico amendments, effective January 30, 2024); the city's adopted list also carries the 2021 International Energy Conservation Code with state amendments",
    amendments:
      "Rio Rancho enforces the state code package as amended in the New Mexico Administrative Code — the 2021 IBC/IRC/IEBC/IFC set with the 2021 Uniform Plumbing and Uniform Mechanical Codes (New Mexico does not use the ICC plumbing and mechanical books) and the 2020 NEC — layered with the Rio Rancho Municipal Code. Drainage design additionally answers to the Southern Sandoval County Arroyo Flood Control Authority (SSCAFCA) drainage policy, a local layer with no equivalent in most New Mexico cities. Note the state transition: the 2024 New Mexico Plumbing and Mechanical Codes took effect August 1, 2026, with either edition usable until January 1, 2027.",
  },
  utilities: {
    electric: "PNM (Public Service Company of New Mexico)",
    notes:
      "PNM delivers electricity in Rio Rancho, so new commercial services and capacity upgrades run through PNM's service process. Water and wastewater are City of Rio Rancho utilities — the city is the retail water provider of record for its system — and connection is mandatory where a line is available: city rules require connection within 200 feet of a line, and a private well inside the city needs a city permit after State Engineer approval. Gas service is New Mexico Gas Company where available, which is not every address on the city's platted fringe.",
  },
  climateNotes:
    "IECC climate zone 4B (cold-dry) on the high desert mesa at roughly 5,300 feet elevation northwest of Albuquerque: intense solar gain, large diurnal temperature swings, cold nights with light snow, and monsoon-season flash flooding in the arroyos that cross the city. Seismic demand is moderate — the Rio Grande rift's fault system runs through the Albuquerque basin — and wind-blown dust and arroyo drainage shape site design as much as temperature does.",
  marketNotes:
    "Rio Rancho is New Mexico's third-largest city, and its commercial market orbits one anchor: Intel's Rio Rancho semiconductor campus, the city's largest employer with more than 3,500 staff, which draws supplier, cleanroom-support, and light-industrial work around the Southern Boulevard corridor. Presbyterian Rust Medical Center anchors healthcare, the City Center district holds the arena and government offices, and the Unser and NM-528 corridors carry retail — while the city's 1960s AMREP subdivision legacy leaves thousands of small platted lots whose access and utility status must be verified before any project is real.",
  narratives: {
    mep:
      "MEP design in Rio Rancho follows New Mexico's state code package, not the national ICC set: plumbing and mechanical work are documented to the 2021 Uniform Plumbing and Uniform Mechanical Codes as amended in the NMAC — with the 2024 NM plumbing and mechanical editions usable in the transition window through January 1, 2027 — and electrical work to the 2020 NEC as adopted by the state. All four trade permits issue from the city's Building Inspection Division, service runs through PNM, and the Intel campus sets the local standard for process-adjacent commercial MEP work.",
    structural:
      "Structural design in Rio Rancho follows the 2021 New Mexico Commercial Building Code at 5,300 feet: moderate seismic demand from the Rio Grande rift fault system, high-desert wind, and light snow govern the lateral and roof design, while expansive and collapsible desert soils on the mesa make the geotechnical report the controlling document for foundations. The city's legacy of small AMREP-era platted lots means many commercial assemblages also carry lot-consolidation and access questions before structure is even reached.",
    civil:
      "Civil design in Rio Rancho is arroyo engineering: drainage must satisfy the Southern Sandoval County Arroyo Flood Control Authority's drainage policy for the ephemeral washes that cross the mesa, monsoon flash flooding is the design storm that matters, and grading in desert soils has to hold against wind and water erosion. Water and sewer are city utilities with mandatory connection within 200 feet of a line, and on legacy platted lots the first civil task is verifying that legal access and utility service actually reach the parcel.",
    energy:
      "Energy compliance in Rio Rancho is documented to the 2021 New Mexico Commercial Energy Conservation Code (14.7.5 NMAC), the state's 2021 IECC-based code effective January 30, 2024. In zone 4B at altitude, the compliance story is solar control and night-time temperature swing: envelope shading, mass, and controls that exploit the diurnal cycle outperform a heating-plant-first approach, and PNM's commercial programs layer utility incentives on top of the state code minimum.",
  },
  faqs: [
    {
      q: "Who issues building permits in Rio Rancho?",
      a: "The City of Rio Rancho's Building Inspection Division, within Development Services — Rio Rancho is a certified local enforcement agency that takes applications (through Click2Gov or by email to its permits address), reviews plans, and inspects work itself against the state codes. Contractor licensing remains with the New Mexico Construction Industries Division.",
    },
    {
      q: "What building codes does Rio Rancho enforce?",
      a: "The city's adopted list carries the 2021 IBC, IRC, IEBC, and IFC with state amendments, the 2021 Uniform Plumbing and Uniform Mechanical Codes, the 2020 NEC, and the 2021 IECC — New Mexico uses the Uniform plumbing and mechanical codes, not the ICC versions. The 2024 NM plumbing and mechanical codes took effect August 1, 2026, with either edition usable until January 1, 2027.",
    },
    {
      q: "Who provides electric, water, and sewer service in Rio Rancho?",
      a: "PNM provides electricity and New Mexico Gas Company provides gas where available. Water and wastewater are City of Rio Rancho utilities, and connection is required within 200 feet of a city line; a private well inside the city needs a city permit after State Engineer approval.",
    },
  ],
  research: {
    lastVerified: "2026-11-27", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 43, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://alliancepermitting.com/guides/new-mexico/rio-rancho-building-permit"],
      codes: ["https://www.riorancholibraries.org/DocumentCenter/View/81808/New-Home-Submittal-PDF-?bidId="],
      amendments: ["https://www.riorancholibraries.org/DocumentCenter/View/81808/New-Home-Submittal-PDF-?bidId="],
      utilities: ["https://www.thenewplace.com/albuquerque-santa-fe/neighborhoods/"],
      climate: ["https://patinorealestate.com/moving-to-new-mexico/"],
      market: ["https://aztinylife.com/tiny-homes-for-sale/new-mexico/rio-rancho/"],
    },
  },
};
