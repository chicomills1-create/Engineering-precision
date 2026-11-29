import type { CityData } from "../types";

export const clifton: CityData = {
  slug: "clifton",
  name: "Clifton",
  stateSlug: "new-jersey",
  county: "Passaic County",
  ahj: {
    office: "City of Clifton Building Department (Clifton Enforcing Agency), Clifton City Hall, 900 Clifton Avenue, Clifton, NJ 07013",
    process:
      "Clifton's Building Department is the local enforcing agency for the New Jersey Uniform Construction Code: the Construction Official administers the agency and the building, electrical, plumbing, and fire protection subcode officials — all holding Class 1 state licenses — review their sections after the zoning officer's sign-off. The construction permit fee is the sum of the applicable subcode fees under Chapter 197 of the city code, with the certificate of occupancy fee (10 percent of the subcode total) prepaid at issuance. The department also inspects for certificates of business compliance and continued occupancy on commercial sales and tenant transfers, and appeals go to the Passaic County Construction Board of Appeals.",
  },
  codes: {
    building: "New Jersey Uniform Construction Code, Building Subcode (N.J.A.C. 5:23-3.14) — International Building Code/2024, New Jersey edition, effective August 17, 2026 (complete applications filed by February 17, 2027 may still use the prior IBC/2021 NJ edition under the UCC grace period)",
    energy: "New Jersey UCC Energy Subcode (N.J.A.C. 5:23-3.18) — ASHRAE 90.1-2022 for commercial and other non-low-rise residential buildings, effective August 17, 2026 (prior ASHRAE 90.1-2019 available during the grace period through February 17, 2027)",
    amendments:
      "New Jersey's code is written by the state, so Clifton cannot amend the technical subcodes; its local layer is the Chapter 197 fee ordinance, zoning approval under Chapter 461, and its certificate of business compliance and certificate of continued occupancy regime, which requires an inspection and full compliance before a commercial space changes hands or tenants. The August 2026 statewide move to the 2024 model codes is the amendment that most affects current design work in Clifton.",
  },
  utilities: {
    electric: "Public Service Electric & Gas (PSE&G) — electric and natural gas service in Clifton",
    notes:
      "PSE&G supplies both electricity and natural gas in Clifton, so service upgrades, meter work, and interconnection for rooftop solar or standby generation all run through one utility — a scheduling advantage for the industrial and warehouse buildings along Routes 3 and 46 and the Passaic River corridor. The City of Clifton provides water through its municipal system drawing on the Passaic Valley Water Commission supply, and sewer service runs to the Passaic Valley Sewerage Commission.",
  },
  climateNotes:
    "IECC climate zone 4A (mixed-humid) in the Passaic River valley of northern New Jersey: cold winters with meaningful snow loads, hot humid summers, and nor'easters drive the envelope and structural criteria. The Passaic River and its tributaries put a significant share of Clifton's industrial land in mapped flood hazard areas, making flood-resistant design a routine check.",
  marketNotes:
    "Clifton is a mature inner-ring industrial and logistics city at the Routes 3, 46, and Garden State Parkway junction: food processing and distribution, light manufacturing, and warehouse conversions line the Passaic River and the former industrial corridors, medical office and retail work follows the parkway interchanges, and the city's large stock of older industrial buildings sustains constant tenant-fit-out, change-of-occupancy, and rehabilitation-subcode work.",
  narratives: {
    mep:
      "MEP design in Clifton is documented to the New Jersey Uniform Construction Code subcodes — the IBC/2024 New Jersey edition for building work and ASHRAE 90.1-2022 for commercial energy — with each trade reviewed by its own Class 1 subcode official in the Building Department at 900 Clifton Avenue. PSE&G is the single electric and gas utility, and in climate zone 4A the mechanical design balances winter heating against humid summer cooling for the warehouse, food-processing, and medical-office fit-outs that dominate Clifton's permit volume; submittals filed during the grace period through February 17, 2027 must state whether they use the 2021/90.1-2019 or 2024/90.1-2022 editions.",
    structural:
      "Structural design in Clifton follows the IBC/2024 New Jersey edition under the UCC: snow loads for northern New Jersey, roughly 115 mph ultimate wind for typical Risk Category II buildings, and Seismic Design Category B. Much of the work is in the existing industrial stock — mezzanine additions, rooftop equipment on older mill and warehouse frames, and change-of-occupancy upgrades under the UCC Rehabilitation Subcode — where verifying the capacity of early-1900s heavy-timber and steel framing is the controlling engineering task.",
    civil:
      "Civil design in Clifton is dominated by the Passaic River: flood hazard areas cover much of the industrial riverfront, so floodplain permits, finished-floor elevations, and flood-venting or dry-floodproofing strategies must be resolved before the building review. Redevelopment of fully built, older sites means stormwater retrofits, Passaic Valley Sewerage Commission capacity, and PSE&G service coordination drive the site scope, with zoning approval under Chapter 461 preceding the construction permit.",
    energy:
      "Energy compliance in Clifton follows the UCC Energy Subcode: commercial buildings document to ASHRAE 90.1-2022 for applications under the code effective August 17, 2026, with the prior 90.1-2019 path available only during the grace period ending February 17, 2027. In zone 4A the model turns on envelope thermal bridging, air leakage, and mechanical efficiency, and PSE&G's incentive programs reward exceeding the minimum on the lighting and HVAC retrofits common in Clifton's older commercial stock.",
  },
  faqs: [
    {
      q: "What building code does Clifton, NJ enforce?",
      a: "The New Jersey Uniform Construction Code. The Building Subcode is the International Building Code/2024, New Jersey edition, effective August 17, 2026; complete applications filed by February 17, 2027 may still be reviewed under the prior 2021 edition during the UCC grace period.",
    },
    {
      q: "How are construction permits handled in Clifton?",
      a: "Through the Clifton Enforcing Agency in the Building Department at City Hall, 900 Clifton Avenue. The Construction Official and the building, electrical, plumbing, and fire subcode officials review their sections after zoning sign-off; the permit fee is the sum of subcode fees under Chapter 197, with the certificate of occupancy fee prepaid at issuance.",
    },
    {
      q: "Who provides electric and gas service in Clifton, NJ?",
      a: "Public Service Electric & Gas (PSE&G) provides both electricity and natural gas. Water is municipal (Passaic Valley Water Commission supply) and sewer service runs to the Passaic Valley Sewerage Commission.",
    },
  ],
  research: {
    lastVerified: "2026-11-28", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 48, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://cliftonnj.org/227/Building"],
      codes: ["https://www.nj.gov/dca/codes/codreg/current.shtml"],
      amendments: ["https://ecode360.com/8515279"],
      utilities: ["https://nj.pseg.com"],
      climate: ["https://www.weather.gov/phi/"],
      market: ["https://www.cliftonnj.org"],
    },
  },
};
