import type { CityData } from "../types";

export const miramar: CityData = {
  slug: "miramar",
  name: "Miramar",
  stateSlug: "florida",
  county: "Broward County",
  ahj: {
    office: "City of Miramar Building Division, Building, Planning & Zoning Department (Miramar City Hall, 2300 Civic Center Place)",
    process:
      "Miramar requires all building permit applications to be submitted through its online Development HUB portal, with over-the-counter assistance available Monday through Thursday. The Building Division reviews applications for compliance with national, state, county, and municipal codes, performs all building inspections, and publishes daily inspection times; inspections run 8:00 a.m. to 3:00 p.m. Monday through Thursday. The city publishes its own timelines: about 15 business days for residential permits and about 30 business days for commercial permits. Contractors must register with the Building Division — by email, before applying — with licenses and insurance naming the City of Miramar as certificate holder.",
  },
  codes: {
    building: "Florida Building Code, 8th Edition (2023), effective for applications submitted on or after January 1, 2024, including the Broward County amendments and High-Velocity Hurricane Zone provisions",
    energy: "Florida Building Code — Energy Conservation, 8th Edition (2023), Climate Zone 1A compliance paths",
    amendments:
      "Broward County is a High-Velocity Hurricane Zone, so Miramar enforces the FBC's HVHZ wind-borne debris and product-approval regime — fenestration and exterior products need Florida product approval or Miami-Dade Notices of Acceptance — together with the Broward County Chapter 1 amendments to the Florida Building Code. Locally, City Code Section 18-7 requires construction and demolition debris to be removed by the city's contracted vendor, Waste Pro of Florida, and building fees carry an 8% surcharge.",
  },
  utilities: {
    electric: "Florida Power & Light Company (FPL)",
    notes:
      "Florida Power & Light provides electric service in Miramar under Florida's regulated model — there is no retail choice — so new services, capacity, and storm-hardening coordination run through FPL, whose Broward grid is built and hardened for hurricane restoration. Florida City Gas provides natural gas where available. Water and sewer are City of Miramar utilities, treated at the city's east and west plants drawing on the Biscayne Aquifer, which consolidates wet-utility coordination with the same city hall that issues the building permit.",
  },
  climateNotes:
    "ASHRAE / Florida Energy Code Climate Zone 1A (very hot-humid) at the western edge of the Broward urban corridor against the Everglades: year-round cooling and dehumidification loads, High-Velocity Hurricane Zone wind design, intense rainfall and high water table, and flood-zone parcels across the city's canal network. Envelope design is a moisture and wind problem first and a temperature problem second.",
  marketNotes:
    "Miramar is a master-planned western Broward growth city anchored by Memorial Hospital Miramar and the Memorial Healthcare System, Comcast's regional operations, and logistics, retail, and corporate office stock along the Florida Turnpike, I-75, and Miramar Parkway corridors, with the Miramar Park of Commerce among Broward's largest business parks. Commercial work concentrates in healthcare, warehouse and flex-industrial, retail, and continued residential-driven support construction at the county's western edge.",
  narratives: {
    mep:
      "MEP design in Miramar starts with FPL's regulated service process and Climate Zone 1A loads: cooling and latent dehumidification dominate equipment selection under the Florida Building Code — Energy Conservation, 8th Edition. Mechanical systems also carry a hurricane duty — equipment anchorage, flood elevation of components, and post-storm operability — and all applications file through the city's Development HUB with commercial review running about 30 business days.",
    structural:
      "Structural design in Miramar is hurricane design. Broward County sits in the High-Velocity Hurricane Zone, so the 8th Edition Florida Building Code's HVHZ provisions govern wind pressures, wind-borne debris protection, and product approvals for the entire envelope. High water table and canal-adjacent flood zones add foundation and finished-floor elevation constraints, and every exterior product needs its Florida approval or Miami-Dade NOA documented in the submittal.",
    civil:
      "Civil design in Miramar works around water: a high Biscayne Aquifer water table, an extensive canal and lake system, and Broward stormwater and environmental review requirements that shape site grading and retention. City water and sewer from Miramar's own east and west plants simplify utility coordination, while the local debris rule — Waste Pro removal under City Code 18-7 — belongs in the construction documents and the project budget from the start.",
    energy:
      "Energy compliance in Miramar is documented to the Florida Building Code — Energy Conservation, 8th Edition, in Climate Zone 1A, where the margin is won on cooling efficiency, latent capacity, duct location and sealing, and solar heat gain control at the glazing. FPL's hardened, smart-grid Broward network is the service backdrop, and envelope choices must simultaneously satisfy HVHZ impact and pressure requirements.",
  },
  faqs: [
    {
      q: "What building code does Miramar enforce?",
      a: "The Florida Building Code, 8th Edition (2023), for all applications submitted on or after January 1, 2024 — including Broward County's Chapter 1 amendments and the High-Velocity Hurricane Zone provisions that apply countywide.",
    },
    {
      q: "How long does a commercial permit take in Miramar?",
      a: "The Building Division publishes about 30 business days for commercial projects (about 15 for residential). Applications are submitted through the online Development HUB portal, and inspections run Monday through Thursday, 8:00 a.m. to 3:00 p.m.",
    },
    {
      q: "Who provides electric, water, and sewer service in Miramar?",
      a: "Florida Power & Light provides electricity and Florida City Gas provides natural gas where available. Water and sewer are City of Miramar utilities, treated at the city's east and west plants drawing on the Biscayne Aquifer.",
    },
  ],
  research: {
    lastVerified: "2026-11-27", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 49, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://www.miramarfl.gov/Departments/Building-Planning-Zoning/Building-Permits-Inspections"],
      codes: ["https://www.miramarfl.gov/Departments/Building-Planning-Zoning/Building-Permits-Inspections"],
      amendments: ["https://www.miramarfl.gov/Departments/Building-Planning-Zoning/Building-Permits-Inspections/Permitting-Information"],
      utilities: ["https://whoismyutility.com/florida/miramar"],
      climate: ["https://www.miramarfl.gov/Departments/Building-Planning-Zoning/Building-Permits-Inspections/Permitting-Information"],
      market: ["https://www.listalysis.com/market-intelligence/zipcode/33025"],
    },
  },
};
