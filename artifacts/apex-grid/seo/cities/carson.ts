import type { CityData } from "../types";

export const carson: CityData = {
  slug: "carson",
  name: "Carson",
  stateSlug: "california",
  county: "Los Angeles County",
  ahj: {
    office: "City of Carson Building and Safety Division, Community Development Department, City Hall, 701 E. Carson Street, Carson, CA 90745",
    process:
      "Carson is its own building authority — permits come from the city's Building and Safety Division, not Los Angeles County — and plan check applications are filed through the Carson Civic Access Portal, which also carries permit records and inspection scheduling. The counter runs a four-day week (Monday–Thursday, 7 a.m.–6 p.m.), and inspection requests submitted by 2:00 p.m. may be considered for next-day inspection, subject to availability. Published timelines put commercial plan review at roughly 15–30 business days depending on complexity and submittal completeness, and a plan check application expires if no permit issues within one year. Fire review sits with the Los Angeles County Fire Department alongside the city's building review, notably on solar and energy storage work.",
  },
  codes: {
    building: "2025 California Building Code (Title 24, Part 2, based on the 2024 IBC) with City of Carson amendments, adopted by Ordinance 25-2520 (November 5, 2025) for the statewide January 1, 2026 Title 24 effective date; the 2022 edition governs earlier applications",
    energy: "2025 California Energy Code (Title 24, Part 6), with CALGreen (Part 11) mandatory measures",
    amendments:
      "Carson adopted the full 2025 Title 24 family — Building, Residential, Electrical, Mechanical, Plumbing, Energy, Existing Building, Historical Building, and Green Building Standards codes — by Ordinance 25-2520 with local amendments in its municipal code (permit requirements at § 8102, exemptions at § 8103). Two Carson particulars shape practice: the Building and Safety Division also administers the city's residential property report on property transfers, and grading and drainage work references Los Angeles County Public Works technical standards alongside the city's own requirements.",
  },
  utilities: {
    electric: "Southern California Edison (SCE) — electric service across Carson (natural gas from SoCalGas)",
    notes:
      "Southern California Edison supplies electricity and SoCalGas supplies natural gas, so the refinery, logistics, and stadium-district loads that define Carson run through SCE's service and study process — SCE will-serve letters for area projects note that utility studies may be required to determine infrastructure additions. Water service splits by address between California Water Service's Dominguez district and Golden State Water, so the water provider must be confirmed per parcel, and Los Angeles County Fire Department review runs in parallel with the city on fire protection, solar, and energy storage.",
  },
  climateNotes:
    "California Energy Commission climate zone 8 (ASHRAE/IECC zone 3C) in the South Bay coastal plain: mild marine-influenced temperatures with modest cooling loads, where the real design drivers are seismic — the Newport-Inglewood and Palos Verdes fault zones put commercial work in Seismic Design Category D — and the flat, low-lying terrain's drainage behavior in winter storms. Refinery-adjacent industrial sites add soil and vapor considerations to foundation and envelope design.",
  marketNotes:
    "Carson is a South Bay industrial and logistics city: the Marathon and Phillips 66 refineries anchor its industrial base, the I-405/I-110/I-710 junction sustains extensive warehouse and distribution stock, and Dignity Health Sports Park — home of the LA Galaxy — anchors a sports and entertainment district. California State University, Dominguez Hills sits within the city, and the Carson Circuit and South Bay Pavilion retail centers plus steady industrial re-tenanting generate continuous commercial, tilt-up, and tenant-improvement work.",
  narratives: {
    mep:
      "MEP design in Carson is documented to the 2025 California codes adopted by Ordinance 25-2520 — the CBC with the California Mechanical and Plumbing Codes and the 2023 NEC-based Electrical Code — with plan check filed through the Civic Access Portal to the Building and Safety Division at 701 E. Carson Street. Southern California Edison service studies gate the larger refinery-adjacent and logistics loads, and Los Angeles County Fire Department review runs alongside the city's on sprinkler, solar, and energy storage scopes. Commercial plan review typically runs 15–30 business days, so MEP completeness at intake is the schedule lever.",
    structural:
      "Structural design in Carson follows the 2025 California Building Code with city amendments under Seismic Design Category D criteria from the Newport-Inglewood and Palos Verdes fault zones, on flat coastal-plain soils where liquefaction screening and refinery-adjacent soil conditions belong in the geotechnical scope. The structural market is the city's industrial stock: tilt-up warehouse and distribution buildings along the freeway junction, refinery support structures, and the sports-park district — work where existing-building evaluation and seismic retrofit of older industrial product is as common as new design.",
    civil:
      "Civil design in Carson coordinates a split utility map — SCE for power, SoCalGas for gas, and water service that alternates between California Water Service (Dominguez) and Golden State Water by address — against Los Angeles County Public Works grading and drainage standards that the city references for technical work. Flat terrain makes storm drainage capacity and finished-floor relationships genuine design questions in winter storm events, and industrial sites carry truck-court, containment, and vapor considerations that belong in the civil set from the first submittal through the Civic Access Portal.",
    energy:
      "Energy compliance in Carson is documented to the 2025 California Energy Code (Title 24, Part 6) with CALGreen mandatory measures, under the 2025 code family the city adopted in November 2025 ahead of the January 1, 2026 statewide effective date. Zone 8's mild coastal-plain climate keeps cooling loads modest; the compliance work concentrates on lighting, controls, and envelope measures in the warehouse and industrial stock, where rooftop solar and energy storage — reviewed jointly by the city and LA County Fire — are now standard scopes on logistics product.",
  },
  faqs: [
    {
      q: "What building code does Carson, CA enforce?",
      a: "The 2025 California Building Standards Code (Title 24) with City of Carson amendments, adopted by Ordinance 25-2520 on November 5, 2025 — including the 2025 CBC (based on the 2024 IBC) and the 2025 California Energy Code. Applications under the prior cycle remain under the 2022 edition.",
    },
    {
      q: "Does Los Angeles County issue building permits in Carson?",
      a: "No. Carson's own Building and Safety Division at City Hall, 701 E. Carson Street, processes applications, plan checks, permits, and inspections through the Carson Civic Access Portal. The county's role is fire protection — LA County Fire Department review runs alongside the city's, particularly for solar and energy storage — and its Public Works standards inform grading and drainage.",
    },
    {
      q: "Who provides utilities in Carson, CA?",
      a: "Southern California Edison provides electricity and SoCalGas provides natural gas. Water service depends on the address — California Water Service's Dominguez district serves much of the city, with Golden State Water serving other portions — so confirm the provider per parcel.",
    },
  ],
  research: {
    lastVerified: "2026-11-28", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 50, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://alliancepermitting.com/guides/california/carson-building-permit", "https://permitplace.com/city/carson-ca-building-permits/"],
      codes: ["https://www.jaspector.com/permits/california/los-angeles/carson/"],
      amendments: ["https://www.jaspector.com/permits/california/los-angeles/carson/"],
      utilities: ["https://utilitiesformyhome.com/utilities/california/carson/"],
      climate: ["https://www.weather.gov/lox/"],
      market: ["https://carsonca.gov"],
    },
  },
};
