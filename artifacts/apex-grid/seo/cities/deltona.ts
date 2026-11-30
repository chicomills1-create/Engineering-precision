import type { CityData } from "../types";

export const deltona: CityData = {
  slug: "deltona",
  name: "Deltona",
  stateSlug: "florida",
  county: "Volusia County",
  ahj: {
    office: "City of Deltona Building Services Division, 2345 Providence Boulevard",
    process:
      "Deltona's Building Services Division at 2345 Providence Boulevard provides plan review, permitting, and inspections, with applications, status checks, document uploads, and fee payments running through the city's online Self-Service portal (Tyler EnerGov). The city's own timing guidance is that small jobs take a few days while larger projects needing plan review take several weeks or more. Certificates of Occupancy issue through the same division — including on tenant and occupancy-type changes for commercial space — while sign permits route through Planning and Development Services for size and location approval before Building Services reviews the structure. Permits expire 180 days after issuance, with the clock resetting on each passed inspection.",
  },
  codes: {
    building: "Florida Building Code, 8th Edition (2023) — based on the 2021 I-codes with Florida amendments, in effect statewide since December 31, 2023",
    energy: "Florida Building Code, Energy Conservation, 8th Edition (2023) — based on the 2021 IECC with Florida amendments",
    amendments:
      "Deltona enforces the statewide Florida Building Code without a local technical code of its own; its local layer is procedural and land-use based — the city's master fee schedule (set by resolution), the 180-day permit expiration that resets with each passed inspection, and Planning and Development Services' sign and zoning approvals that precede building review. As an inland Volusia County city platted in the 1960s as a Mackle Brothers bedroom community, much of Deltona's stock predates modern wind codes, so alteration and addition work frequently triggers Florida Existing Building Code compliance upgrades.",
  },
  utilities: {
    electric: "Florida Power & Light (FPL) and Duke Energy Florida — service splits by address",
    notes:
      "Deltona is one of the Florida cities where the electric utility depends on the street address: the city's own electrical permit application prints two utility boxes, Duke Energy Florida and FPL, because both serve parts of the city — confirm the provider before scheduling disconnects, service changes, or new service. Deltona Water, the city utility, provides water and sewer across most of the city. The split-utility map is the most common early stumble on Deltona service work, since Duke and FPL run different service-request processes and timelines.",
  },
  climateNotes:
    "IECC Climate Zone 2A (hot-humid) in the lake-dotted hills of southwest Volusia County: long hot humid summers, mild winters, and hurricane wind exposure moderated by the inland location. Karst terrain and hundreds of lakes mean high water tables, localized flooding, and sinkhole awareness belong in site due diligence; afternoon convective storms drive drainage design.",
  marketNotes:
    "Deltona is Volusia County's largest city but functions primarily as a residential commuter community between Orlando and Daytona Beach, so its construction market is housing-led with commercial work concentrated along the Saxon Boulevard and Howland Boulevard corridors. Halifax Health's Deltona medical campus anchors healthcare growth, and retail, medical office, school, and municipal projects follow the rooftops. Commercial engineering demand skews to tenant build-outs, corridor retail, and the public and institutional work of a still-maturing city.",
  narratives: {
    mep:
      "MEP design in Deltona is documented to the Florida Building Code, 8th Edition (2023), and filed through the Building Services Division's Self-Service portal at 2345 Providence Boulevard. The defining local quirk is split electric service — FPL and Duke Energy Florida divide the city, and the city's own permit application makes the applicant declare which one serves the address — so service design starts with a utility determination. In Climate Zone 2A the mechanical scope is cooling and dehumidification, and the large stock of 1960s-80s homes and strip retail means alteration work regularly triggers existing-building compliance upgrades.",
    structural:
      "Structural design in Deltona follows the Florida Building Code, 8th Edition (2023), with inland Volusia wind design — lower than the coast but still hurricane-governed, with continuous load path and opening protection deciding the details. Karst limestone under sandy soils makes sinkhole screening part of foundation due diligence, and the high water table around the city's lakes constrains below-grade work. Most structural commissions support corridor retail, medical, and the steady addition and alteration market in the city's aging Mackle-era housing stock.",
    civil:
      "Civil design in Deltona is shaped by lakes and karst: stormwater systems must respect high water tables and the city's many lake basins, and site work coordinates with Deltona Water for water and sewer service. Sign and zoning approvals run through Planning and Development Services ahead of Building Services, and the 180-day permit clock — resetting with each passed inspection — keeps phased site work on a disciplined inspection cadence. Corridor projects along Saxon and Howland Boulevards carry the bulk of the commercial civil work.",
    energy:
      "Energy compliance in Deltona is documented to the Florida Building Code, Energy Conservation, 8th Edition (2023), in Climate Zone 2A, where cooling efficiency and duct performance decide the model. Florida's code is uniform statewide; the Deltona-specific work is matching the compliance path to the project type — corridor commercial build-outs and medical work through the portal's plan review, and existing-building energy triggers on the alteration-heavy workload the city's older building stock generates.",
  },
  faqs: [
    {
      q: "What building code does Deltona, FL enforce?",
      a: "The Florida Building Code, 8th Edition (2023), based on the 2021 I-codes with Florida amendments and in effect statewide since December 31, 2023, including the 8th Edition Energy Conservation volume. Deltona adds procedural rules of its own, such as a 180-day permit expiration that resets with each passed inspection.",
    },
    {
      q: "How are building permits filed in Deltona, FL?",
      a: "Through the Building Services Division at 2345 Providence Boulevard, using the city's online Self-Service portal (Tyler EnerGov) for applications, uploads, status, and payments. Small jobs take a few days; larger projects needing plan review take several weeks or more, per the city's own guidance.",
    },
    {
      q: "Who provides electric service in Deltona, FL?",
      a: "Both Florida Power & Light and Duke Energy Florida serve parts of Deltona — the city's electrical permit application lists both — so the provider must be confirmed for the specific address. Deltona Water, the city utility, provides water and sewer across most of the city.",
    },
  ],
  research: {
    lastVerified: "2026-11-28", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 44, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://alliancepermitting.com/guides/florida/deltona-building-permit"],
      codes: ["https://hardenscout.com/guides/volusia-window-door-shutter-permits/"],
      amendments: ["https://alliancepermitting.com/guides/florida/deltona-building-permit"],
      utilities: ["https://www.panelletter.com/cities/deltona"],
      climate: ["https://alliancepermitting.com/guides/florida/deltona-building-permit"],
      market: ["https://alliancepermitting.com/guides/florida/deltona-building-permit"],
    },
  },
};
