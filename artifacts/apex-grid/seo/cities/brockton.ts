import type { CityData } from "../types";

export const brockton: CityData = {
  slug: "brockton",
  name: "Brockton",
  stateSlug: "massachusetts",
  county: "Plymouth County",
  ahj: {
    office: "City of Brockton Building Department (Superintendent of Buildings), City Hall, 45 School Street, Brockton, MA 02301",
    process:
      "Brockton's Building Department at City Hall permits and inspects construction for the largest city in Plymouth County. Under the city's ordinances (Chapter 4), an application is routed for endorsements from the building, utilities and operations, health, wires, and fire departments before the Superintendent of Buildings approves or rejects it — the local ordinance sets a ten-day decision window from filing, while the state code allows 30 days on a complete application. Electrical work is permitted separately under the Massachusetts Electrical Code by the Inspector of Wires, and plumbing and gas under the state plumbing code by the plumbing inspector. Permits of $200 or more trigger notice to the ward councilor and councilors-at-large, a Brockton transparency rule with no parallel in most cities.",
  },
  codes: {
    building: "Massachusetts State Building Code, 780 CMR Tenth Edition (based on the 2021 International Building Code with Massachusetts amendments), sole edition in effect since June 30, 2025",
    energy: "Massachusetts Stretch Energy Code — commercial provisions at 225 CMR 23.00 (IECC 2021 with Massachusetts amendments), adopted by Brockton at Chapter 4, Article V of its ordinances",
    amendments:
      "Massachusetts writes one building code for the whole Commonwealth and municipalities may not amend it — there is no Brockton building code, only 780 CMR enforced locally. What Brockton controls is zoning, fees, conservation commission jurisdiction, and its energy code choice: the city adopted the Stretch Energy Code (formerly 780 CMR Appendix 115.AA, now 225 CMR 22/23) in 2016, making the tougher standard mandatory citywide rather than the base IECC 2021 energy code. Local ordinance layers include sprinkler requirements for basements over 2,500 square feet storing combustibles and the multi-department sign-off routing in Chapter 4.",
  },
  utilities: {
    electric: "National Grid",
    notes:
      "National Grid supplies electricity and natural gas across Brockton, so service requests, relocations, and interconnection for rooftop solar run through National Grid's Massachusetts processes. The Brockton Water Commission provides city water and the city provides sewer service. Mass Save — the statewide program sponsored by National Grid and the other utilities — funds commercial energy assessments and incentives that materially change retrofit economics in Brockton's older building stock, and National Grid's demand charges apply to the hospital and industrial loads that anchor the city's demand.",
  },
  climateNotes:
    "IECC climate zone 5A (cool-humid) in eastern Massachusetts: cold winters with ground snow loads around 40 psf in the Brockton area, nor'easters, freeze-thaw cycles, and humid summers make heating and snow the design drivers. Seismic Design Category B/C, and the Salisbury Plain River and Trout Brook corridors add localized floodplain areas.",
  marketNotes:
    "Brockton is Plymouth County's urban center and a healthcare and services hub: Signature Healthcare Brockton Hospital, Good Samaritan Medical Center (Steward/Boston Medical Center system), and the VA Boston Healthcare System's Brockton campus anchor institutional demand. The MBTA Commuter Rail's Fall River/New Bedford line service, the downtown Campello and Montello districts, the Brockton Fairgrounds redevelopment area, and a large stock of older industrial and multifamily buildings sustain healthcare, public, and adaptive-reuse construction, with the city actively courting downtown mixed-use redevelopment.",
  narratives: {
    mep:
      "MEP design in Brockton is documented to the Massachusetts State Building Code, 780 CMR Tenth Edition, with electrical work under the Massachusetts Electrical Code (527 CMR 12) permitted separately through the Inspector of Wires and plumbing and gas under the state code through the plumbing inspector. National Grid is the electric and gas utility, and in climate zone 5A the mechanical design is heating-led for the hospital, VA, and institutional work that dominates the market — with Mass Save incentives funding the efficiency measures the Stretch Code pushes toward. Brockton's Chapter 4 routing sends applications through utilities, health, wires, and fire sign-offs before the Superintendent decides, so MEP completeness at filing directly controls schedule.",
    structural:
      "Structural design in Brockton follows 780 CMR Tenth Edition (2021 IBC basis), the only building code in effect statewide since June 30, 2025: ground snow loads around 40 psf with drift, Seismic Design Category B/C, and foundations in glacial till and outwash over the Salisbury Plain. Because Massachusetts forbids local code amendments, the structural variables are Brockton's building stock itself — unreinforced masonry and heavy-timber mill buildings downtown and in Campello, hospital structures, and the adaptive reuse work the city is courting — rather than any local code text.",
    civil:
      "Civil design in Brockton works with city water (Brockton Water Commission) and sewer, Massachusetts Wetlands Protection Act review through the Brockton Conservation Commission along the Salisbury Plain River, Trout Brook, and their tributaries, and MassDEP stormwater standards for larger sites. Older combined infrastructure in the downtown core, MBTA commuter rail frontage, and Route 24/Route 123 corridor access through MassDOT shape most commercial packages. The fairgrounds and downtown redevelopment areas are the recurring large-site civil scopes.",
    energy:
      "Energy compliance in Brockton is documented to the Massachusetts Stretch Energy Code — commercial provisions at 225 CMR 23.00, built on IECC 2021 with Massachusetts amendments — which Brockton adopted citywide in 2016 (Chapter 4, Article V) instead of the base energy code. The stretch standard is performance-oriented, so most commercial projects comply by modeling rather than prescriptive checklists, and HERS/ERI infrastructure from the residential stretch code supports the analysis market. Mass Save incentives stack on the stretch requirements for Brockton's hospital and retrofit workload.",
  },
  faqs: [
    {
      q: "What building code does Brockton, MA enforce?",
      a: "The Massachusetts State Building Code, 780 CMR Tenth Edition (based on the 2021 IBC with Massachusetts amendments), the sole edition in effect since June 30, 2025. Massachusetts does not allow municipalities to amend the code — Brockton enforces the same 780 CMR as every other city in the Commonwealth.",
    },
    {
      q: "How are building permits filed in Brockton, MA?",
      a: "With the Building Department at City Hall, 45 School Street. Under Chapter 4 of the city ordinances, applications are routed for sign-offs from utilities, public works, health, wires, and fire departments before the Superintendent of Buildings decides; electrical and plumbing/gas work are permitted separately by the respective inspectors.",
    },
    {
      q: "What energy code applies in Brockton, MA?",
      a: "The Massachusetts Stretch Energy Code, which Brockton adopted in 2016 at Chapter 4, Article V of its ordinances — commercial work follows 225 CMR 23.00 (IECC 2021 with Massachusetts amendments), a tougher performance-oriented standard than the base energy code.",
    },
  ],
  research: {
    lastVerified: "2026-11-28", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 46, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://alliancepermitting.com/guides/massachusetts/brockton-building-permit"],
      codes: ["https://www.mass.gov/handbook/tenth-edition-of-the-ma-state-building-code-780"],
      amendments: ["https://cityrulelookup.com/blog/building-safety-rules-in-brockton-ma"],
      utilities: ["https://www.nationalgridus.com"],
      climate: ["https://www.weather.gov/box/"],
      market: ["https://www.brockton.ma.us"],
    },
  },
};
