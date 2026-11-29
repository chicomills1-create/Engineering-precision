import type { CityData } from "../types";

export const nampa: CityData = {
  slug: "nampa",
  name: "Nampa",
  stateSlug: "idaho",
  county: "Canyon County",
  ahj: {
    office: "City of Nampa Building Safety Department (Department of Building Safety)",
    process:
      "Nampa's Building Safety Department reviews commercial applications in the order they are received, using the city's published permit checklists: architectural sheets must be stamped by an Idaho-licensed architect and all structural, mechanical, electrical, and plumbing sheets by an Idaho-licensed engineer. Electrical, mechanical, and plumbing work each requires its own separate permit application with its own fee schedule on top of the building permit, and applications and payments must reach the department at least 24 hours before the first inspection is needed. Civil site work is checked against the Nampa Engineering Development and Policy Manual.",
  },
  codes: {
    building: "2018 International Building Code, as adopted by the City of Nampa with Idaho state amendments",
    energy: "2018 International Energy Conservation Code (commercial), with COMcheck documentation — the city checklist requires an electrical COMcheck and full energy-code elements (R-values, U-factors, SHGC) on the plans",
    amendments:
      "Nampa layers city ordinances and IDAPA administrative rules over the state-adopted 2018 I-code set, and pairs it with the 2017 Idaho State Plumbing Code and the 2023 National Electrical Code — a mixed-edition set that catches teams who assume one code year governs every trade. The city's published design criteria fix the local numbers: seismic design category B, 115 mph wind, 20 psf ground snow load, and a 24-inch frost depth.",
  },
  utilities: {
    electric: "Idaho Power",
    notes:
      "Idaho Power delivers electricity in Nampa, so new commercial services and capacity upgrades run through Idaho Power's service process in a system built heavily on low-cost hydro generation. Water and sewer are City of Nampa utilities — unlike the private Veolia system in Ada County, Canyon County cities run their own water and wastewater arrangements — so utility capacity, connection, and the civil site review all coordinate through City of Nampa departments alongside the building permit.",
  },
  climateNotes:
    "IECC climate zone 5B (cold-dry) in the western Snake River Plain: real winters with a 20 psf ground snow load and 24-inch frost depth, hot dry summers, and large diurnal swings. The city's published design criteria set 115 mph wind and seismic design category B — modest seismic demand, but snow, frost, and envelope performance against winter cold drive the design.",
  marketNotes:
    "Nampa is Canyon County's largest city and the Treasure Valley's manufacturing and food-processing center: Amalgamated Sugar, Sorrento Lactalis, Materne North America, and Great American Snacks anchor food processing, Plexus Corp. anchors electronics manufacturing, and Saint Alphonsus and St. Luke's operate hospital campuses in the city. Union Pacific's Nampa rail yard, the College of Western Idaho, and Northwest Nazarene University round out a market heavy in industrial, warehouse, medical, and institutional work.",
  narratives: {
    mep:
      "MEP design in Nampa has to track a mixed-edition code set: the 2018 I-codes for building, mechanical, and energy, the 2017 Idaho State Plumbing Code for plumbing, and the 2023 NEC for electrical — all stamped by Idaho-licensed engineers, with each trade pulling its own separate permit and fee. The city checklist requires an electrical COMcheck and full energy-code data on the plans, and service coordination runs through Idaho Power while water and sewer stay inside City of Nampa departments.",
    structural:
      "Structural design in Nampa is governed by the city's published criteria under the 2018 IBC: 115 mph wind, a 20 psf ground snow load, 24-inch frost depth, and seismic design category B. Snow drift at the parapets and rooftop units of the city's large food-processing and warehouse roofs, and frost protection for shallow foundations, matter more here than seismic detailing — and the geotechnical picture changes between Snake River Plain volcanic soils and irrigated farmland at the city's edges.",
    civil:
      "Civil design in Nampa follows the Nampa Engineering Development and Policy Manual, with drainage shaped by the irrigation landscape: canal and lateral easements, Bureau of Reclamation facilities, and floodplain development permits under Nampa City Code Section 4-9 where a site falls in the 100-year flood zone. Water and sewer are city utilities, so capacity and connection review sit with the same city departments that review the civil site package.",
    energy:
      "Energy compliance in Nampa is documented to the 2018 IECC, with the city's checklist requiring insulation R-values, glazing U-factors and SHGC, and air-sealing notes on the plans plus an electrical COMcheck for lighting. In zone 5B the winter heating load and envelope performance decide compliance, and Idaho Power's low hydro-based rates change the payback math on efficiency measures compared with neighboring states.",
  },
  faqs: [
    {
      q: "What building codes does Nampa enforce?",
      a: "Nampa's published code list is the 2018 I-codes — 2018 IBC, 2018 IECC, 2018 IMC and IFGC, 2018 IEBC and IFC — with the 2017 Idaho State Plumbing Code and the 2023 National Electrical Code. It is a mixed-edition set, so confirm each trade's edition rather than assuming a single code year.",
    },
    {
      q: "Do plans need Idaho stamps for a Nampa commercial permit?",
      a: "Yes. The city's commercial checklists require architectural sheets stamped by an Idaho-licensed architect and all structural, mechanical, electrical, and plumbing sheets stamped by an Idaho-licensed engineer. Electrical, mechanical, and plumbing work also each need a separate permit application with its own fees.",
    },
    {
      q: "Who provides electric, water, and sewer service in Nampa?",
      a: "Idaho Power provides electricity. Water and wastewater are City of Nampa utilities — Canyon County cities run their own systems rather than the private water utility that serves most of Ada County — so capacity and connection coordination happens through city departments.",
    },
  ],
  research: {
    lastVerified: "2026-11-27", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 42, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://www.cityofnampa.us/DocumentCenter/View/19172/Civil-Site-Commercial-Application-2025-?bidId="],
      codes: ["https://www.cityofnampa.us/DocumentCenter/View/19176/Tenant-Improvement-Commercial-Application-12-2025?bidId="],
      amendments: ["https://www.cityofnampa.us/DocumentCenter/View/6205/Sign-Permit-"],
      utilities: ["https://www.thenewplace.com/boise/relocating"],
      climate: ["https://www.cityofnampa.us/DocumentCenter/View/6205/Sign-Permit-"],
      market: ["https://www.cityofnampa.us/DocumentCenter/View/4345/Community-Profile-Dec-2016-for-website?bidId="],
    },
  },
};
