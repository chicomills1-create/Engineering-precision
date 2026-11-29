import type { CityData } from "../types";

export const davie: CityData = {
  slug: "davie",
  name: "Davie",
  stateSlug: "florida",
  county: "Broward County",
  ahj: {
    office: "Town of Davie Building Division, 8800 SW 36th Street, Davie, FL 33328",
    process:
      "Davie takes building permit applications through its OAS (Online Application Submittal) portal on the Avolve platform, with plans uploaded into ProjectDox for electronic plan review by the Building Division's discipline chiefs under Broward County's administrative chapter. Permit status, inspection scheduling, and results run through the separate Tyler eSuite system, and inspections can also be scheduled by phone with a hard 4:30 p.m. cutoff for next-day scheduling. Review follows the Florida Building Code as administered locally, including Broward Board of Rules and Appeals amendments.",
  },
  codes: {
    building: "Florida Building Code, 8th Edition (2023), based on the 2021 I-codes with Florida and Broward County amendments",
    energy: "Florida Building Code, Energy Conservation, 8th Edition (2023)",
    amendments:
      "Davie enforces the statewide Florida Building Code with Broward County Board of Rules and Appeals administrative amendments; Broward is a wind-borne debris region, so opening protection and product approvals with Miami-Dade or Florida product approval numbers are checked at plan review. The town's western equestrian and agricultural districts also layer local land-development rules on rural commercial sites, and floodplain regulations apply along the C-11 and other canal corridors.",
  },
  utilities: {
    electric: "Florida Power & Light (FPL)",
    notes:
      "FPL supplies electricity across Davie, so new commercial services, transformer capacity, and undergrounding requests run through FPL's service planning process — an early critical-path item for the warehouse and institutional loads along I-595 and SR 84. The Town of Davie Utilities Department provides water and wastewater inside its service area, while parts of western Davie rely on Broward County Water and Wastewater Services or septic, so the serving provider must be confirmed by address. FPL's storm-hardening and feeder reliability programs matter for healthcare and university tenants that need resilient power.",
  },
  climateNotes:
    "IECC climate zone 1A (very hot-humid) in South Florida: year-round cooling and dehumidification dominate, design wind speeds in Broward County reach roughly 170 mph ultimate for typical Risk Category II buildings under the Florida Building Code's hurricane provisions, and intense rainfall on a high water table drives flood and stormwater design. Seismic Design Category A; no snow load.",
  marketNotes:
    "Davie is Broward's education and equestrian hub: Nova Southeastern University's main campus and HCA Florida University Hospital anchor the University Drive corridor, alongside Broward College, FAU and FIU Davie campuses, and the South Florida Education Center. The town's western ranches sustain an equestrian and agricultural economy, while I-595/SR 84 frontage supports logistics, automotive, and flex-industrial development, and the historic downtown and Orange Drive corridor draw steady retail and municipal work.",
  narratives: {
    mep:
      "MEP design in Davie is documented to the Florida Building Code, 8th Edition (2023), filed through the town's OAS portal with plan review in ProjectDox and trade review under Broward's administrative chapter. FPL is the electric utility, and in climate zone 1A the mechanical design is a latent-load problem: year-round dehumidification, dedicated outdoor air for university and healthcare occupancies, and FPL demand rates decide operating cost. Electrical design must also coordinate hurricane resilience — standby power, elevated gear above flood levels, and protected openings for the systems that keep buildings running after a storm.",
    structural:
      "Structural design in Davie follows the Florida Building Code, 8th Edition (2023), where hurricane engineering governs: Broward County ultimate wind speeds around 170 mph for Risk Category II, wind-borne debris opening protection, and Florida or Miami-Dade product approvals verified at plan review. Seismic demand is negligible (Category A), so the lateral system is a wind system, and foundations work in limestone and sand over a high water table. Most structural demand comes from Nova Southeastern University and hospital expansion, tilt-wall logistics along SR 84, and mid-rise mixed-use along University Drive.",
    civil:
      "Civil design in Davie starts with water: the town sits in the South Florida Water Management District's canal network, so stormwater management, compensating storage, and Broward County surface-water licensing shape every site plan before vertical design begins. Water and sewer service split between the Town of Davie Utilities Department and Broward County by address, and western parcels may still be on septic with future sewer conversion planned. Flat grades, a high seasonal water table, and canal rights-of-way along the C-11 corridor make drainage and finished-floor elevation the controlling civil decisions.",
    energy:
      "Energy compliance in Davie is documented to the Florida Building Code, Energy Conservation, 8th Edition (2023), by prescriptive or performance path. In zone 1A the model is won on cooling efficiency, latent control, and solar heat gain through glazing — west-facing glass on University Drive and SR 84 retail is the usual failure point. FPL rates reward demand management, and the performance path often pays for institutional and logistics clients whose schedules differ from the baseline building.",
  },
  faqs: [
    {
      q: "What building code does Davie, FL enforce?",
      a: "The Florida Building Code, 8th Edition (2023), based on the 2021 I-codes with Florida amendments and Broward County Board of Rules and Appeals administrative amendments, including the 8th Edition Energy Conservation volume.",
    },
    {
      q: "How are building permits filed in Davie, FL?",
      a: "Through the town's OAS (Online Application Submittal) portal, with plans uploaded to ProjectDox for electronic review by the Building Division at 8800 SW 36th Street. Permit status and inspections run through the eSuite system, with a 4:30 p.m. cutoff for next-day inspection scheduling.",
    },
    {
      q: "Who provides electric, water, and sewer service in Davie, FL?",
      a: "Florida Power & Light (FPL) provides electricity. Water and wastewater are provided by the Town of Davie Utilities Department in its service area and by Broward County Water and Wastewater Services elsewhere, so confirm the provider for the specific parcel.",
    },
  ],
  research: {
    lastVerified: "2026-11-28", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 54, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://alliancepermitting.com/guides/florida/davie-building-permit"],
      codes: ["https://www2.myfloridalicense.com/building-codes-and-standards/"],
      amendments: ["https://alliancepermitting.com/guides/florida/davie-building-permit"],
      utilities: ["https://www.fpl.com"],
      climate: ["https://www.weather.gov/mfl/"],
      market: ["https://www.davie-fl.gov"],
    },
  },
};
