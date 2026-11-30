import type { CityData } from "../types";

export const deerfieldBeach: CityData = {
  slug: "deerfield-beach",
  name: "Deerfield Beach",
  stateSlug: "florida",
  county: "Broward County",
  ahj: {
    office: "City of Deerfield Beach Building Services Division, City Hall, 150 NE 2nd Avenue, Deerfield Beach, FL 33441",
    process:
      "Deerfield Beach's Building Services Division administers permitting under the Florida Building Code and the Broward County Board of Rules & Appeals, with the code work itself — permit intake, plan review, inspections, and close-out — performed by the city's contractor, CAP Government, whose inspectors are identified by CAP-marked vehicles. Since December 15, 2025, new applications and plans are submitted online through the city's Geocivix portal, review comments and approvals arrive by email, and inspection results post online; inspections requested by 3:00 p.m. are performed the next business day. Fees follow the schedule adopted by Resolution 2024/202 (for example, 2.5 percent of construction cost for jobs between $5,000 and $2 million).",
  },
  codes: {
    building: "Florida Building Code, 8th Edition (2023) — based on the 2021 IBC with Florida amendments, including the Broward County High Velocity Hurricane Zone (HVHZ) provisions (the 9th Edition is scheduled to take effect December 31, 2026)",
    energy: "Florida Building Code, Energy Conservation, 8th Edition (2023)",
    amendments:
      "Deerfield Beach sits in the Broward County HVHZ, the most demanding wind regime in Florida: every exterior envelope component — roofing, windows, doors, cladding — needs a Miami-Dade Notice of Acceptance or Florida Product Approval listed for HVHZ use, and Broward County Board of Rules & Appeals policies layer uniform county amendments (such as the mandatory rooftop-mounted equipment affidavit) on top of the state code. The city's own checklists add HOA affidavits for residential permits and hurricane mitigation affidavits for higher-value re-roofs.",
  },
  utilities: {
    electric: "Florida Power & Light (FPL) — electric service in Deerfield Beach",
    notes:
      "FPL supplies electricity across Deerfield Beach, so service design must meet FPL's standards and hurricane-hardened construction practices, and FPL's service planning is an early item for the I-95 corridor industrial buildings and condo restorations. The City of Deerfield Beach provides water and wastewater service. Condominium milestone inspections and recertification work under Florida's post-Surfside statutes frequently drive combined structural, electrical (40-year-style safety), and life-safety scopes in the city's large condo stock.",
  },
  climateNotes:
    "IECC climate zone 1A (very hot-humid) on the Atlantic coast: cooling and dehumidification dominate year-round, there is no heating season to speak of, and the design drivers are hurricane wind (HVHZ, ultimate wind speeds in the 170 mph class for typical buildings), wind-driven rain, flooding, and salt-air corrosion. Seismic demand is negligible (Category A).",
  marketNotes:
    "Deerfield Beach is northern Broward's mixed industrial and coastal city: JM Family Enterprises and MAPEI Americas are headquartered here, logistics and light industrial fill the I-95 and SW 10th Street corridors, and the oceanfront and Intracoastal condo stock — including Century Village East, one of Florida's largest retirement communities with over 8,500 units — generates constant restoration, milestone-inspection, and recertification work. The Cove waterfront district and Sullivan Park anchor public and hospitality investment.",
  narratives: {
    mep:
      "MEP design in Deerfield Beach is documented to the Florida Building Code, 8th Edition (2023), filed online through the Building Services Division's Geocivix portal with plan review and inspections performed by CAP Government. FPL is the electric utility, and in climate zone 1A the mechanical design is a dehumidification and corrosion problem — coastal air destroys standard equipment, so coastal-rated condensers, ventilation moisture control, and the FBC Energy Conservation volume decide system selection for the condo, industrial, and restaurant work that fills the city's permit queue.",
    structural:
      "Structural design in Deerfield Beach is wind design: the city is in the Broward High Velocity Hurricane Zone under the FBC 8th Edition, with ultimate wind speeds in the 170 mph class, HVHZ product-approval requirements for every envelope component, and impact protection throughout. Seismic Category A is negligible by comparison. The signature structural workload is the existing condo stock — concrete restoration, milestone inspections, and recertification engineering for the oceanfront towers and Century Village buildings built before the statewide code existed.",
    civil:
      "Civil design in Deerfield Beach starts with water levels: FEMA flood zones cover the Intracoastal, canal, and oceanfront areas, the Coastal Construction Control Line runs east of A1A, and finished-floor and floodproofing strategy must be set before architectural design. City water and wastewater are uniform, so the civil scope concentrates on stormwater quality and quantity in a high water table, seawall and marina conditions at The Cove, and Broward County environmental review for sites near the coast.",
    energy:
      "Energy compliance in Deerfield Beach follows the Florida Building Code, Energy Conservation, 8th Edition (2023). In zone 1A the model turns on cooling efficiency, latent capacity, envelope solar heat gain, and lighting — and the scheduled arrival of the 9th Edition on December 31, 2026 makes the permit application date a real design decision for projects straddling the transition. FPL incentive programs and the operating cost of dehumidification reward exceeding the minimum in the city's condo and hospitality retrofits.",
  },
  faqs: [
    {
      q: "What building code does Deerfield Beach, FL enforce?",
      a: "The Florida Building Code, 8th Edition (2023), based on the 2021 IBC with Florida amendments — including the Broward County High Velocity Hurricane Zone provisions, which require Miami-Dade NOA or HVHZ-listed Florida Product Approvals for envelope components. The 9th Edition is scheduled to take effect December 31, 2026.",
    },
    {
      q: "How are building permits filed in Deerfield Beach?",
      a: "Online through the Building Services Division's Geocivix portal (online submittal since December 15, 2025); the division is at City Hall, 150 NE 2nd Avenue, and its contractor CAP Government performs plan review, inspections, and close-out. Inspections requested by 3:00 p.m. occur the next business day.",
    },
    {
      q: "Who provides electric and water service in Deerfield Beach?",
      a: "Florida Power & Light (FPL) provides electricity. The City of Deerfield Beach provides water and wastewater service.",
    },
  ],
  research: {
    lastVerified: "2026-11-28", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 48, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://alliancepermitting.com/guides/florida/deerfield-beach-building-permit"],
      codes: ["https://www.floridabuilding.org"],
      amendments: ["https://klearskyroofing.com/service-areas/broward-county/deerfield-beach/"],
      utilities: ["https://www.fpl.com"],
      climate: ["https://www.weather.gov/mfl/"],
      market: ["https://www.deerfield-beach.com"],
    },
  },
};
