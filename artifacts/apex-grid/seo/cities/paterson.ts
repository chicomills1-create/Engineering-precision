import type { CityData } from "../types";

export const paterson: CityData = {
  slug: "paterson",
  name: "Paterson",
  stateSlug: "new-jersey",
  county: "Passaic County",
  ahj: {
    office: "City of Paterson Construction Code Enforcing Agency (UCC Construction/Buildings Office), Community Improvements Division, Department of Community Development",
    process:
      "Paterson's UCC office at 111 Broadway is the single storefront for construction permits: the Construction Official and the state-licensed building, electrical, plumbing, and fire protection subcode officials review the subcode technical sections, inspect, and issue certificates of occupancy, using the state-standard UCC application forms. A zoning permit sign-off precedes the construction permit, the construction office must act on a complete application within 20 business days, and a plan review fee of 20 percent of the permit fee is paid at submission and credited toward the final fee. Exterior work in Paterson's four municipal historic districts — Great Falls, Downtown Commercial, Eastside Park, and Court House — and every demolition citywide require Historic Preservation Commission review before the UCC permit can issue.",
  },
  codes: {
    building: "2021 International Building Code with New Jersey amendments (Building Subcode, N.J.A.C. 5:23-3.14), adopted statewide under the New Jersey Uniform Construction Code effective September 6, 2022",
    energy: "New Jersey Energy Subcode (N.J.A.C. 5:23-3.18): ASHRAE 90.1-2019 for commercial buildings, with the 2021 IECC applying to low-rise residential",
    amendments:
      "New Jersey's UCC is uniform statewide and municipalities may not amend the technical subcodes, so Paterson's local layer is procedural, in City Code Chapter 183: before any construction permit issues, the applicant must file a Tax Collector certification that all municipal taxes and assessments on the property are paid and current, every permit carries a $20 safe disposal fee for debris, and documentation of disposal at a licensed facility must be filed before the certificate of occupancy. Building subcode fees are set locally — $0.034 per cubic foot for new construction (minimum $50) and a sliding per-$1,000 scale for alterations (minimum $90).",
  },
  utilities: {
    electric: "Public Service Electric and Gas Company (PSE&G) provides both electric delivery and natural gas service in Paterson",
    notes:
      "PSE&G is the single energy counterparty in Paterson: it owns the electric wires and gas distribution, reads the meters, and runs service and interconnection, while New Jersey's retail choice lets commercial customers buy supply from a third-party supplier over PSE&G delivery. Water is provided by the Passaic Valley Water Commission — co-owned by Paterson, Passaic, and Clifton and operating the Little Falls treatment plant — which is also running a lead service line replacement program in the city, a live coordination item for older buildings. Sewer service runs to the Passaic Valley Sewerage Commission system.",
  },
  climateNotes:
    "ASHRAE climate zone 4A (mixed-humid) in northern New Jersey: cold winters with design temperatures in the single digits, roughly 36-inch frost depth, ground snow loads in the 25-30 psf range, and hot humid summers. Passaic River flooding — Paterson sits at the Great Falls of the Passaic — is the city's defining hazard, with large areas in mapped floodplains.",
  marketNotes:
    "Paterson is the Passaic County seat and a dense, older industrial city reinventing its mill building stock: the Great Falls National Historical Park anchors a downtown and Hinchliffe Stadium redevelopment district, St. Joseph's University Medical Center is a major healthcare employer and builder, and the city's manufacturing base in textiles, food production, and metalworking continues in adapted mill and warehouse buildings. Commercial work concentrates in adaptive reuse of historic industrial buildings, healthcare expansion, multifamily rehabilitation, and public and institutional projects — much of it inside the four historic districts that add preservation review.",
  narratives: {
    mep:
      "MEP design in Paterson follows New Jersey's statewide subcodes — 2021 IMC, 2020 NEC, and 2021 NSPC plumbing — enforced by the city's own licensed subcode officials at 111 Broadway, so the technical rules match the rest of New Jersey while review capacity and sequencing are purely local. PSE&G supplies both electricity and gas, giving one utility for service design, and commercial energy compliance runs through ASHRAE 90.1-2019 under the state energy subcode. In the mill building stock that dominates the market, existing steam and hot-water systems and PVWC lead service line replacement frequently scope the plumbing and mechanical work.",
    structural:
      "Structural design in Paterson follows the 2021 IBC with New Jersey amendments in climate zone 4A: snow loads in the 25-30 psf ground range with drift, frost footings at roughly 36 inches, and Passaic River floodplain design near the Great Falls and river wards. The defining structural scope is the existing building stock itself — 19th and early 20th century mill construction in heavy timber, cast iron, and unreinforced masonry being evaluated and adapted under the UCC's rehabilitation subcode.",
    civil:
      "Civil design in Paterson is flood-first: large areas along the Passaic River sit in mapped floodplains, and stormwater must be designed for an intensely built-out city with combined older infrastructure discharging toward the Passaic Valley Sewerage Commission system. Water service is Passaic Valley Water Commission, whose lead service line replacement program intersects street and service work, and any project touching the four historic districts or a demolition needs Historic Preservation Commission clearance before the UCC permit — a sequencing item civil schedules must carry.",
    energy:
      "Energy compliance in Paterson is set by the state, not the city: the New Jersey Energy Subcode requires commercial buildings to comply with ASHRAE 90.1-2019, documented through COMcheck or performance modeling, with the 2021 IECC reserved for low-rise residential. PSE&G's commercial efficiency and rebate programs are the local incentive layer, and in Paterson's older commercial and mill stock the compliance work is usually envelope and systems upgrades within a rehabilitation project rather than new-construction prescriptive design.",
  },
  faqs: [
    {
      q: "What must be filed before a Paterson construction permit issues?",
      a: "A certification from the Tax Collector that all municipal taxes and assessments on the property are paid and current (City Code Chapter 183), plus the permit fee including a $20 safe disposal fee. Proof of debris disposal at a licensed facility is required before the certificate of occupancy.",
    },
    {
      q: "What building code applies in Paterson, NJ?",
      a: "The New Jersey Uniform Construction Code, statewide and not locally amendable: the building subcode is the 2021 IBC with New Jersey amendments, electrical is the 2020 NEC, plumbing is the 2021 National Standard Plumbing Code, and commercial energy compliance is ASHRAE 90.1-2019.",
    },
    {
      q: "Who provides utilities in Paterson?",
      a: "PSE&G provides electric delivery and natural gas. Water comes from the Passaic Valley Water Commission, co-owned by Paterson, Passaic, and Clifton, and sewer service runs to the Passaic Valley Sewerage Commission.",
    },
  ],
  research: {
    lastVerified: "2026-11-27", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 52, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://ecode360.com/8550766"],
      codes: ["https://www.nj.gov/dca/codes/codreg/pdf_rule_adoptions/2021_ICode_2020_NEC_adopt.pdf"],
      amendments: ["https://ecode360.com/8550766"],
      utilities: ["https://utilitywallet.com/utilities/new-jersey/electricity/"],
      climate: ["https://apexgrideng.com/engineering-cost-estimator/new-jersey/"],
      market: ["https://alliancepermitting.com/guides/new-jersey/paterson-building-permit"],
    },
  },
};
