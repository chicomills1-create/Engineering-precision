import type { CityData } from "../types";

export const pembrokePines: CityData = {
  slug: "pembroke-pines",
  name: "Pembroke Pines",
  stateSlug: "florida",
  county: "Broward County",
  ahj: {
    office: "City of Pembroke Pines Building Department (Building Code Services)",
    process:
      "Pembroke Pines' Building Department at 601 City Center Way runs permitting digitally through the city's Development Hub (Tyler EnerGov) — paper and email submittals have not been accepted since April 2022 — with plans uploaded by trade as separate digitally signed and sealed PDFs and the Broward County Uniform Building Permit Application required in every packet. The department, administered under contract by CGA Solutions, commits to a written approval or denial within 15 working days excluding Planning & Zoning, Engineering, and Fire review, and contractors register by filing state/Broward licenses and insurance with the department before pulling permits.",
  },
  codes: {
    building: "Florida Building Code, 8th Edition (2023), with the Broward County Administrative Provisions and High-Velocity Hurricane Zone (HVHZ) requirements",
    energy: "Florida Building Code, Energy Conservation, 8th Edition (2023)",
    amendments:
      "Pembroke Pines enforces the statewide Florida Building Code through Broward County's local administrative layer: the Broward County Board of Rules and Appeals (BORA) governs code amendments countywide and collects its own per-$1,000 fee on every permit, and the city sits in the High-Velocity Hurricane Zone, so opening products require Miami-Dade Notices of Acceptance (NOAs) and structures are designed to Exposure Category C under ASCE 7 unless D applies. Broward's 25-Year Building Safety Inspection Program (BORA Policy 05-05, under Florida Statute 553.899) additionally applies to buildings three stories and taller.",
  },
  utilities: {
    electric: "Florida Power & Light Company (FPL)",
    notes:
      "FPL provides electric service throughout Pembroke Pines, so new commercial services, capacity, and interconnections run through FPL's service process. Water and sewer are City of Pembroke Pines utilities, natural gas is available from TECO Peoples Gas in parts of the city, and projects on South Broward Drainage District lands may need a separate SBDD permit or release. Broward County Environmental Protection approval and, where applicable, Broward County elevator review must be obtained before Building Department submittal — two county pre-approvals that set the critical path.",
  },
  climateNotes:
    "ASHRAE climate zone 1A (very hot-humid) in South Florida's tropical monsoon belt: year-round cooling and dehumidification loads, roughly 60 inches of annual rain, a high water table with flood-zone elevation requirements across much of the city, and full hurricane exposure inside the High-Velocity Hurricane Zone, where ultimate wind speeds and wind-borne debris protection govern the envelope.",
  marketNotes:
    "Pembroke Pines is Broward County's second-largest city, a master-planned suburban market anchored by Memorial Healthcare System (Memorial Hospital West and Memorial Hospital Pembroke), the Shops at Pembroke Gardens and Pembroke Lakes Mall retail corridors, Broward College's Pines Center, and major employers including Ryder, AutoNation operations, and the Broward County school system. Commercial work concentrates in healthcare facilities, retail re-tenanting, education, and multi-family and senior-living development along Pines Boulevard and I-75.",
  narratives: {
    mep:
      "MEP design in Pembroke Pines is documented to the Florida Building Code 8th Edition (2023) and reviewed by trade through the Development Hub, with digitally signed and sealed PDFs filed separately for structural, mechanical, electrical, and plumbing. FPL electric service and city water and sewer frame the utility coordination, and in zone 1A the mechanical design margin is won on dehumidification and part-load performance as much as peak cooling — with HVHZ product approvals checked as part of permit review.",
    structural:
      "Pembroke Pines structural design is hurricane engineering: the city is inside the High-Velocity Hurricane Zone, so the 2023 FBC's HVHZ chapters, ASCE 7 Exposure C wind loads, and Miami-Dade NOA product approvals for every opening govern the envelope. Flood elevation and a high water table shape foundations and finished-floor decisions, and Broward's 25-year safety inspection program adds a recertification lens to work on existing buildings three stories and taller.",
    civil:
      "Civil design in Pembroke Pines is water management on flat, low land: sites drain toward the South Broward Drainage District canal system, an SBDD permit or release may be required before city work proceeds, and surveys must document flood zone, existing finished-floor elevation, and setbacks. City water and sewer connections, Broward County environmental approval ahead of building submittal, and stormwater retention for 60 inches of annual rain drive most commercial site designs.",
    energy:
      "Energy compliance in Pembroke Pines follows the Florida Building Code, Energy Conservation, 8th Edition (2023), in ASHRAE zone 1A — the most cooling-dominated compliance environment in the continental U.S. Solar heat gain through glazing, latent loads, and duct and air-handler placement decide the margin, and FPL's commercial programs and rates frame the payback case for exceeding code on healthcare and retail projects.",
  },
  faqs: [
    {
      q: "How do I apply for a building permit in Pembroke Pines, FL?",
      a: "Through the city's Development Hub (EnerGov) — all applications have been digital-only since April 2022. Plans upload by trade as separate digitally signed and sealed PDFs, the Broward County Uniform Building Permit Application is required, and the Building Department targets a written approval or denial within 15 working days excluding Zoning, Engineering, and Fire review.",
    },
    {
      q: "Is Pembroke Pines in the High-Velocity Hurricane Zone?",
      a: "Yes. All of Pembroke Pines is in the HVHZ, so structures are designed to Exposure Category C under ASCE 7 (unless D applies) and windows and exterior doors must carry Miami-Dade Notices of Acceptance (NOAs), verified during permit review.",
    },
    {
      q: "Who provides electric, water, and sewer service in Pembroke Pines?",
      a: "Florida Power & Light (FPL) provides electric service. Water and sewer are City of Pembroke Pines utilities, and TECO Peoples Gas provides natural gas in parts of the city.",
    },
  ],
  research: {
    lastVerified: "2026-11-27", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 56, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://www.ppines.com/DocumentCenter/View/8077/2021-2022-Building-Permit-Fee-Schedule?bidId"],
      codes: ["https://alliancepermitting.com/guides/florida/pembroke-pines-building-permit"],
      amendments: ["https://alliancepermitting.com/guides/florida/pembroke-pines-building-permit"],
      utilities: ["https://www.ppines.com/DocumentCenter/View/8077/2021-2022-Building-Permit-Fee-Schedule?bidId"],
      climate: ["https://www.weather.gov/mfl/"],
      market: ["https://www.gflalliance.org/information-center/pembroke-pines/"],
    },
  },
};
