import type { CityData } from "../types";

export const pompanoBeach: CityData = {
  slug: "pompano-beach",
  name: "Pompano Beach",
  stateSlug: "florida",
  county: "Broward County",
  ahj: {
    office: "City of Pompano Beach Building Department (City Hall, 100 West Atlantic Boulevard)",
    process:
      "Pompano Beach runs all permitting electronically: intake starts in Click2Gov, where generating an application number automatically establishes an ePlan account for document upload, and plan review is conducted electronically across the Building, Zoning, Fire, and Engineering disciplines. The city publishes submittal checklists by permit type and a permit fee estimator, and projects that trigger Broward County review are coordinated through ePermitsOneStop — county-required plan sets are submitted from the city ePlan project into the county system, and county approvals must land before city issuance where applicable. The city adopted the Broward County Uniform Building Permit Application in November 2025, so forms from other Broward cities are not interchangeable.",
  },
  codes: {
    building: "Florida Building Code, 8th Edition (2023), Building — based on the 2021 IBC with Florida amendments, including the High-Velocity Hurricane Zone (HVHZ) provisions for Broward County",
    energy: "Florida Building Code, Energy Conservation, 8th Edition (2023) — based on the 2021 IECC, Climate Zone 1 (prescriptive glazed fenestration SHGC maximum 0.25)",
    amendments:
      "Broward County sits inside the HVHZ, so Pompano Beach enforces the FBC's HVHZ sections on top of the statewide code: exterior products must carry a Florida Product Approval or Miami-Dade Notice of Acceptance tested to TAS 201/202/203, and the Risk Category II design wind speed is 170 mph under the 8th Edition's ASCE 7-22 maps. Locally, the city uses the Broward County Uniform Building Permit Application (updated February 2026 to add a Private Provider section) and a one-time private provider registration adopted in September 2025.",
  },
  utilities: {
    electric: "Florida Power & Light (FPL)",
    notes:
      "Florida Power & Light serves essentially all of Broward County, so new commercial services, capacity upgrades, and interconnections in Pompano Beach run through FPL's service-planning process, and FPL's storm-hardening and undergrounding programs are an ongoing factor on coastal feeders. Water, wastewater, reuse, and stormwater are City of Pompano Beach utilities — the city operates its own water and reuse systems — so water capacity and sewer connection review sit with the city rather than Broward County Water & Wastewater Services.",
  },
  climateNotes:
    "ASHRAE/IECC climate zone 1A (hot-humid) on the Broward coast: year-round cooling and dehumidification loads, extreme rainfall and coastal flood exposure, and hurricane wind design at 170 mph (Risk Category II) inside the HVHZ. Salt-air corrosion shapes exterior equipment and envelope material choices, and flood-zone finished-floor elevations drive civil and structural design along the Intracoastal and canal network.",
  marketNotes:
    "Pompano Beach is in a fast redevelopment cycle between Fort Lauderdale and Deerfield Beach: CRA-driven reinvestment along Atlantic Boulevard and the beach, the Harrah's Pompano Beach casino district, a nationally significant marine industry cluster along the Intracoastal, and medical demand anchored by Broward Health North just north in Deerfield Beach and John Knox Village. Much of the commercial work is hospitality, marine, multifamily, and older retail and industrial re-tenanting rather than greenfield construction.",
  narratives: {
    mep:
      "MEP design in Pompano Beach is documented to the Florida Building Code, 8th Edition (2023), with energy compliance under the FBC Energy Conservation volume for Climate Zone 1 — where the 0.25 SHGC cap and cooling-dominated loads decide the envelope and equipment selections. Electrical service coordination runs through Florida Power & Light, while the permit itself routes electronically through the city's Click2Gov and ePlan system across Building, Zoning, Fire, and Engineering reviewers, so MEP sheets must be complete at first upload to avoid a full re-review cycle.",
    structural:
      "Structural design in Pompano Beach is hurricane design: the city is inside the High-Velocity Hurricane Zone, with a 170 mph Risk Category II design wind speed under ASCE 7-22 as adopted by the 8th Edition FBC. Every exterior product — glazing, doors, roofing, shutters — must carry a Florida Product Approval or Miami-Dade NOA with large-missile impact testing, and coastal flood zones set finished-floor elevations and foundation scour considerations along the Intracoastal and canals.",
    civil:
      "Civil design in Pompano Beach works on flat, low coastal ground: stormwater must be retained and treated on site under Broward County and South Florida Water Management District expectations, finished floors are set by FEMA flood zones, and water, sewer, reuse, and stormwater are all City of Pompano Beach utilities, which consolidates capacity review inside the city. Projects triggering county review also coordinate through ePermitsOneStop before the city can issue.",
    energy:
      "Energy compliance in Pompano Beach is documented to the Florida Building Code, Energy Conservation, 8th Edition (2023) for Climate Zone 1, by the prescriptive path or the performance path with the required energy calculations in the submittal. In zone 1A the margin is won on solar heat gain — SHGC 0.25 maximum on glazed fenestration — cooling efficiency, and latent-load control, and FPL territory adds demand and time-of-use considerations that reward right-sized, high-efficiency equipment.",
  },
  faqs: [
    {
      q: "What building code does Pompano Beach enforce?",
      a: "The Florida Building Code, 8th Edition (2023), including its Energy Conservation volume. Because Broward County is in the High-Velocity Hurricane Zone, the FBC's HVHZ sections also apply, with a 170 mph Risk Category II design wind speed and product-approval requirements for exterior components.",
    },
    {
      q: "How are permits filed and reviewed in Pompano Beach?",
      a: "Electronically. Intake starts in Click2Gov, which automatically creates an ePlan account for document upload, and Building, Zoning, Fire, and Engineering review the plans electronically. Projects needing Broward County review coordinate through ePermitsOneStop, and county approvals must be in hand before city issuance where applicable.",
    },
    {
      q: "Who provides electric, water, and sewer service in Pompano Beach?",
      a: "Electricity comes from Florida Power & Light (FPL), which serves essentially all of Broward County. Water, wastewater, reuse, and stormwater are City of Pompano Beach utilities, so capacity and connection review for those services happens with the city.",
    },
  ],
  research: {
    lastVerified: "2026-11-27", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 42, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://alliancepermitting.com/guides/florida/pompano-beach-building-permit", "https://www.pompanobeachfl.gov/government"],
      codes: ["https://permitplace.com/florida-2026-building-code-changes/"],
      amendments: ["https://alliancepermitting.com/guides/florida/pompano-beach-building-permit"],
      utilities: ["https://maxliferealty.com/county-services/broward-county"],
      climate: ["https://permitplace.com/florida-2026-building-code-changes/"],
      market: ["https://alliancepermitting.com/guides/florida/pompano-beach-building-permit"],
    },
  },
};
