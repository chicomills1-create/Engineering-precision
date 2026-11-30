import type { CityData } from "../types";

export const dearborn: CityData = {
  slug: "dearborn",
  name: "Dearborn",
  stateSlug: "michigan",
  county: "Wayne County",
  ahj: {
    office: "City of Dearborn Department of Economic Development — Building & Safety / Building Support Services, Dearborn Administrative Center, 16901 Michigan Avenue, Dearborn, MI 48126",
    process:
      "Dearborn issues building, electrical, mechanical, and plumbing permits through BS&A Online Services: applicants register for an account, submit applications and plans, pay, and schedule inspections in the portal. The city publishes typical plan review times of 5 to 10 business days, longer for complex projects, with the reviewer in contact through the process; approved plans and the permit are picked up at the Dearborn Administrative Center. A Dearborn-specific rule shapes transactions: a certificate of occupancy is required before occupancy or reoccupancy of any building, so resale and re-letting projects carry an inspection and C-of-O track alongside construction permits.",
  },
  codes: {
    building: "2021 Michigan Building Code (based on the 2021 International Building Code with Michigan amendments), effective April 9, 2025",
    energy: "2021 Michigan Commercial Energy Code (Part 10a — 2021 IECC commercial provisions or ANSI/ASHRAE/IES 90.1-2019), effective April 22, 2025",
    amendments:
      "Michigan enforces one statewide construction code under the Stille-DeRossett-Hale Single State Construction Code Act (1972 PA 230): local units cannot amend the technical code, so Dearborn's variables are its ordinances, fees, and occupancy rules rather than code text. The staggered state rollout matters — the 2021 mechanical, plumbing, and electrical codes took effect in March 2024, the building code on April 9, 2025, and the commercial energy code on April 22, 2025, while the residential code update was stayed by court order and the 2015 Michigan Residential Code remains in force for houses. Dearborn's certificate-of-occupancy-on-transfer ordinance is the notable local layer.",
  },
  utilities: {
    electric: "DTE Energy",
    notes:
      "DTE Energy supplies electricity and natural gas across Dearborn, so service upgrades, relocations, and new services run through DTE's construction process — a lead-time item for the industrial and institutional loads along the Rouge River and Michigan Avenue corridors. The City of Dearborn provides water and sewer service from the Great Lakes Water Authority supply system. DTE's commercial demand rates and its energy efficiency incentive programs (through the DTE Energy Efficiency Program for Business) shape the economics of lighting and HVAC retrofits in the city's large existing building stock.",
  },
  climateNotes:
    "IECC climate zone 5A (cool-humid) in southeast Michigan: cold winters with ground snow loads around 30 psf, lake-influenced humidity, freeze-thaw cycles, and summer design temperatures in the low 90s make heating the dominant load. Seismic Design Category B, and Rouge River floodplain areas in the city's south and west ends add flood design considerations.",
  marketNotes:
    "Dearborn is Ford Motor Company's hometown: Ford's world headquarters, the Rouge manufacturing complex, and its product development campuses anchor the economy, surrounded by a deep automotive supplier base. Beaumont Hospital Dearborn (Corewell Health), Henry Ford College, and the University of Michigan–Dearborn drive institutional construction, while Michigan Avenue and the Fairlane Town Center area sustain retail, hotel, and office redevelopment. The city also has one of the largest Arab American communities in the U.S., supporting a dense Warren Avenue commercial and restaurant corridor.",
  narratives: {
    mep:
      "MEP design in Dearborn is documented to Michigan's single statewide code — the 2021 Michigan mechanical, plumbing, and electrical codes (in force since March 2024) under the 2021 Michigan Building Code — and filed through BS&A Online with the Department of Economic Development, which publishes 5-to-10-business-day typical review times. DTE Energy is the electric and gas utility, and in climate zone 5A the mechanical design is heating-led: boiler and rooftop plant sizing for sub-zero design days, freeze protection, and DTE demand rates shape the Ford supplier, hospital, and university work that dominates the market. Dearborn's certificate-of-occupancy-on-reoccupancy rule adds an MEP inspection track to resale and tenant-change projects.",
    structural:
      "Structural design in Dearborn follows the 2021 Michigan Building Code (2021 IBC basis, effective April 9, 2025): ground snow loads around 30 psf with drift at rooftop steps, Seismic Design Category B, and foundations in glacial clays and fill near the Rouge River where the geotechnical report controls. Because Michigan's code is statewide and cannot be locally amended, the structural variables are the city's C-of-O process and its older building stock — adaptive reuse and heavy industrial work around the Rouge complex and Michigan Avenue carry the structural workload.",
    civil:
      "Civil design in Dearborn works with city water and sewer (Great Lakes Water Authority supply) and Wayne County and city stormwater requirements in the Rouge River watershed, where combined-sewer history and floodplain along the river's south and middle branches shape site design. Flat grades, older separated and combined infrastructure in the east end, and MDOT jurisdiction on Michigan Avenue (M-153) access make utility verification and agency coordination the early civil tasks. Ford's campuses and the Fairlane district generate the large-site civil work.",
    energy:
      "Energy compliance in Dearborn is documented to the 2021 Michigan Commercial Energy Code (Part 10a), effective April 22, 2025, which lets commercial projects comply through either the 2021 IECC commercial provisions or ASHRAE 90.1-2019 — the path choice should be made at design development because documentation differs. In zone 5A heating efficiency, envelope air sealing, and heat recovery earn the compliance margin, and DTE's business efficiency incentives stack on code for the retrofit-heavy workload in Dearborn's existing office, hospital, and industrial buildings.",
  },
  faqs: [
    {
      q: "What building code does Dearborn, MI enforce?",
      a: "Michigan's single statewide code: the 2021 Michigan Building Code (2021 IBC with Michigan amendments, effective April 9, 2025), with the 2021 Michigan Commercial Energy Code (2021 IECC or ASHRAE 90.1-2019) effective April 22, 2025. Michigan law does not allow Dearborn to amend the technical code locally.",
    },
    {
      q: "How are building permits filed in Dearborn, MI?",
      a: "Through BS&A Online Services, where applicants register, submit applications and plans, pay, and schedule inspections. The Department of Economic Development at the Dearborn Administrative Center, 16901 Michigan Avenue, publishes typical plan review times of 5 to 10 business days, and a certificate of occupancy is required before any occupancy or reoccupancy.",
    },
    {
      q: "Who provides electric and water service in Dearborn, MI?",
      a: "DTE Energy provides electricity and natural gas. The City of Dearborn provides water and sewer service, supplied through the Great Lakes Water Authority system.",
    },
  ],
  research: {
    lastVerified: "2026-11-28", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 55, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://www.dearborn.gov/residents/home-property/home-improvement-construction"],
      codes: ["https://www.grossepointefarms.org/departments/building/commercial_and_residential_codes.php"],
      amendments: ["https://alliancepermitting.com/guides/michigan/dearborn-building-permit"],
      utilities: ["https://www.dteenergy.com"],
      climate: ["https://www.weather.gov/dtx/"],
      market: ["https://www.dearborn.gov"],
    },
  },
};
