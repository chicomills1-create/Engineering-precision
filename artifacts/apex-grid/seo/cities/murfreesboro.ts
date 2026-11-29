import type { CityData } from "../types";

export const murfreesboro: CityData = {
  slug: "murfreesboro",
  name: "Murfreesboro",
  stateSlug: "tennessee",
  county: "Rutherford County",
  ahj: {
    office: "City of Murfreesboro Building and Codes Department",
    process:
      "Murfreesboro's Building and Codes Department at City Hall, 111 West Vine Street, reviews commercial plans inside the city limits, with commercial plan review generally completed within about two weeks. Projects requiring Tennessee State Fire Marshal approval submit the state-approved copy to the city with an additional copy for city review, so state and city reviews run in sequence rather than concurrently. The city is a separate permitting jurisdiction from Rutherford County Building Codes, which permits the unincorporated county — confirming which side of the city line the parcel sits on is the first step, because the two jurisdictions have adopted different code editions.",
  },
  codes: {
    building: "2024 International Building Code, including Appendix Chapters A, C, and D, adopted by Ordinance 26-O-34 (superseding the 2018 I-codes adopted by Ordinance 18-O-71)",
    energy: "2024 International Energy Conservation Code, adopted by Ordinance 26-O-34; Tennessee state energy provisions also apply",
    amendments:
      "Ordinance 26-O-34 adopts the full 2024 I-code family with the 2023 NEC and carries Murfreesboro's local amendments in City Code Chapter 7, including designating the Building and Codes Department as the enforcement agency, deleting the IBC flood-hazard provisions in favor of Zoning Ordinance Section 34 (Floodplain Zoning), and routing appeals to the Construction Board of Adjustments and Appeals. The city also levies Development Impact Fees on new construction, and new dwellings can owe the separate Rutherford County Schools Facilities Tax.",
  },
  utilities: {
    electric: "Middle Tennessee Electric (MTE), the member-owned cooperative that absorbed the former Murfreesboro Electric Department on July 1, 2020",
    notes:
      "Electric service, metering, and new-service applications run through Middle Tennessee Electric, a TVA distributor cooperative — the old city electric department no longer exists, having merged into MTE in 2020. Water and sewer inside most of the city are provided by the Murfreesboro Water Resources Department, while Consolidated Utility District of Rutherford County serves other areas, so the water provider must be confirmed by address using the city's service-area map. Natural gas is Atmos Energy. The city separately licenses electrical contractors by class, and that city license — not just a state credential — is required for electrical work.",
  },
  climateNotes:
    "ASHRAE climate zone 4A (mixed-humid) in Middle Tennessee: hot, humid summers and freezing winters both size mechanical systems, with design conditions spanning the mid-90s to the teens. Tornado and severe-thunderstorm wind exposure, Stones River watershed flooding, and karst limestone geology are the city-specific design drivers.",
  marketNotes:
    "Murfreesboro is one of Tennessee's fastest-growing cities, anchored by Middle Tennessee State University (the state's largest undergraduate enrollment), Nissan's Smyrna assembly plant just up I-24 (about 8,000 county jobs), Amazon's fulfillment center (about 2,700 jobs), Ascension Saint Thomas Rutherford Hospital, and Ingram Content Group. Commercial work concentrates in logistics and distribution along the I-24 and I-840 corridors, healthcare expansion around Medical Center Parkway, retail, and multifamily feeding sustained population growth southeast of Nashville.",
  narratives: {
    mep:
      "MEP design in Murfreesboro works under the 2024 I-codes with the 2023 NEC adopted by Ordinance 26-O-34, in ASHRAE zone 4A where both humid summer cooling and winter heating loads are real. Electric service comes from Middle Tennessee Electric — the cooperative that absorbed the city electric department in 2020 — while the permit itself and the city's own electrical contractor licensing run through the Building and Codes Department. Where State Fire Marshal approval applies, the state-approved set must come back to the city for its review, which sequences the MEP approval path.",
    structural:
      "Structural design in Murfreesboro follows the 2024 IBC on Middle Tennessee karst: limestone geology makes sinkhole screening and the geotechnical report first-order inputs, and severe-thunderstorm and tornado wind exposure shapes roof and envelope detailing in zone 4A. Flood-hazard design is not in the IBC locally — Ordinance 26-O-34 deletes those provisions and points designers to Zoning Ordinance Section 34 floodplain rules along the Stones River system.",
    civil:
      "Civil design in Murfreesboro begins with jurisdiction and water provider: city parcels permit through Building and Codes while unincorporated Rutherford County permits separately under a different code edition, and water/sewer may be Murfreesboro Water Resources or Consolidated Utility District depending on the address. Stones River tributary floodplains under Zoning Section 34, karst drainage behavior, city Development Impact Fees, and the county Schools Facilities Tax on residential work all price into site design.",
    energy:
      "Energy compliance in Murfreesboro is documented to the 2024 IECC as adopted by Ordinance 26-O-34 — a newer edition than many Tennessee peers still enforce — with COMcheck the standard commercial documentation path. In mixed-humid zone 4A the compliance margin turns on latent-load control, envelope air sealing through freeze-thaw winters, and efficient cooling for long humid summers, with MTE and TVA efficiency programs available as an incentive layer.",
  },
  faqs: [
    {
      q: "What building code edition does Murfreesboro enforce?",
      a: "Ordinance 26-O-34 adopted the 2024 International Building Code and the full 2024 I-code family with the 2023 NEC, superseding the 2018 codes. Unincorporated Rutherford County permits separately, so confirm the parcel's jurisdiction before designing.",
    },
    {
      q: "Who provides electric service in Murfreesboro, TN?",
      a: "Middle Tennessee Electric (MTE), a member-owned TVA distributor cooperative. The former Murfreesboro Electric Department merged into MTE on July 1, 2020. Water is Murfreesboro Water Resources in most of the city or Consolidated Utility District in other areas.",
    },
    {
      q: "Does Murfreesboro require its own electrical contractor license?",
      a: "Yes. Electrical work in Murfreesboro must be performed by an electrician holding a City of Murfreesboro license, issued by class through the city's Board of Electrical Examiners, in addition to the building permit issued by the Building and Codes Department.",
    },
  ],
  research: {
    lastVerified: "2026-11-27", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 55, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://www.murfreesborotn.gov/ArchiveCenter/ViewFile/Item/4477"],
      codes: ["https://www.murfreesborotn.gov/ArchiveCenter/ViewFile/Item/4477"],
      amendments: ["https://journeymenhub.com/trades/place/murfreesboro-tn"],
      utilities: ["https://murfreesboronow.com/moving-here/"],
      climate: ["https://www.murfreesborotn.gov/DocumentCenter/View/8985/Plan-Review-Checklist--PDF"],
      market: ["https://en.wikipedia.org/wiki/Murfreesboro,_TN"],
    },
  },
};
