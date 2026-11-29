import type { CityData } from "../types";

export const bocaRaton: CityData = {
  slug: "boca-raton",
  name: "Boca Raton",
  stateSlug: "florida",
  county: "Palm Beach County",
  ahj: {
    office: "City of Boca Raton Development Services — Building Division, 200 NW 2nd Avenue, Boca Raton, FL 33432",
    process:
      "Boca Raton runs a deliberate two-part electronic system: applications, payments, inspections, and records run through Boca eHub, while plans upload for review, comments, and approved-file download through Boca Eplans (ProjectDox), which takes a day or two to set up after the eHub application. Submittals use the Palm Beach County Universal Building Permit Application, with notarization thresholds and a Notice of Commencement for work over $5,000 under Florida Statute 713.135. Multi-discipline review across building, MEP, zoning, and fire is the standard path for commercial work.",
  },
  codes: {
    building: "Florida Building Code, 8th Edition (2023) — based on the 2021 I-codes with Florida amendments",
    energy: "Florida Building Code, Energy Conservation, 8th Edition (2023)",
    amendments:
      "Boca Raton sits in Palm Beach County — not the High-Velocity Hurricane Zone, which covers only Broward and Miami-Dade — but ultimate design wind speeds still run 150–160 mph across the city under FBC Figure 1609.3(1), and Florida product approvals (not Miami-Dade NOAs) govern components. The city's own layer includes Community Appearance Board review for visible alterations, a Beach Area Lighting Restriction Affidavit for sea-turtle compliance on beach parcels, and re-roof mitigation and secondary water barrier affidavits.",
  },
  utilities: {
    electric: "Florida Power & Light (FPL)",
    notes:
      "Florida Power & Light provides electric service in Boca Raton, so new services, undergrounding, and interconnection run through FPL's process — relevant for the backup-power and resilience designs hurricane country demands. Water and sewer are provided by the City of Boca Raton's own utilities department, a well-capitalized municipal system; capacity and connection charges should be confirmed for large projects along the Glades Road and Town Center corridors, and reclaimed-water irrigation service is available in parts of the city.",
  },
  climateNotes:
    "IECC climate zone 1A (very hot-humid) on the South Florida Atlantic coast: cooling and dehumidification dominate the year, design wind speeds of 150–160 mph with wind-driven rain, intense convective and tropical rainfall, a high water table, and salt-air corrosion. Hurricane-resistant envelope and openings protection, flood elevation near the Intracoastal and canals, and mold-conscious moisture design are the governing drivers.",
  marketNotes:
    "Boca Raton is southern Palm Beach County's corporate and luxury hub: the Town Center mall district and Glades Road corridor carry Class A office and retail, Florida Atlantic University and Lynn University anchor education construction, Boca Raton Regional Hospital drives medical work, and the Mizner-era resort and country-club communities (Royal Palm, Boca West, St. Andrews) sustain high-end residential and club construction. Corporate relocations from the Northeast keep office and multifamily permitting active.",
  narratives: {
    mep:
      "MEP design in Boca Raton is documented to the Florida Building Code, 8th Edition (2023), filed through the Boca eHub application system with plan review in Boca Eplans (ProjectDox) across building, mechanical, electrical, plumbing, and fire reviewers. FPL is the electric utility, and in climate zone 1A the mechanical design is a humidity problem first — dedicated dehumidification, corrosion-resistant coastal equipment, and standby power for medical, senior-living, and hospitality loads at Boca Raton Regional Hospital and the resort and club communities.",
    structural:
      "Structural design in Boca Raton follows the Florida Building Code, 8th Edition (2023): ultimate design wind speeds of 150–160 mph across Palm Beach County contours, wind-borne debris protection for glazed openings, and flood design near the Intracoastal Waterway and canal network — while noting Boca is outside the High-Velocity Hurricane Zone, so Florida product approvals rather than Miami-Dade NOAs govern. Concrete construction predominates, and the high water table makes foundation dewatering and hydrostatic design routine on commercial sites.",
    civil:
      "Civil design in Boca Raton must satisfy the city's Engineering Design Standards Manual alongside county and South Florida Water Management District stormwater requirements: flat grades, a high water table, and tropical rainfall intensities make retention, exfiltration, and finished-floor elevation the controlling calculations. City water and sewer connections, beach-area sea-turtle lighting restrictions on coastal parcels, and Community Appearance Board review for visible work complete the local civil and site layer.",
    energy:
      "Energy compliance in Boca Raton is documented to the Florida Building Code, Energy Conservation, 8th Edition (2023). In zone 1A the model is decided by cooling efficiency, solar heat gain control on glazing, duct location and leakage, and dehumidification energy — and Florida's code is a statewide floor that Boca cannot loosen, with compliance forms signed by the design professional as part of the permit set. FPL commercial programs can reward beyond-code performance on the Town Center and Glades Road office stock.",
  },
  faqs: [
    {
      q: "What building code does Boca Raton, FL enforce?",
      a: "The Florida Building Code, 8th Edition (2023), based on the 2021 I-codes with Florida amendments — including the 8th Edition Energy Conservation volume. Boca Raton is not in the High-Velocity Hurricane Zone, but design wind speeds still run 150–160 mph.",
    },
    {
      q: "How are building permits filed in Boca Raton, FL?",
      a: "Through a two-part system: Boca eHub for the application, payments, inspections, and records, and Boca Eplans (ProjectDox) for plan upload, review comments, and approved files. Submittals use the Palm Beach County Universal Building Permit Application.",
    },
    {
      q: "Who provides electric and water service in Boca Raton, FL?",
      a: "Florida Power & Light provides electricity. Water and sewer are provided by the City of Boca Raton's municipal utilities department, with reclaimed-water irrigation available in parts of the city.",
    },
  ],
  research: {
    lastVerified: "2026-11-28", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 56, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://alliancepermitting.com/guides/florida/boca-raton-building-permit"],
      codes: ["https://www.flopermit.us/cities/boca-raton.html"],
      amendments: ["https://perkinsroofing.net/south-florida-service-areas/palm-beach/boca-raton/"],
      utilities: ["https://www.fpl.com"],
      climate: ["https://www.weather.gov/mfl/"],
      market: ["https://www.myboca.us"],
    },
  },
};
