import type { CityData } from "../types";

export const palmBay: CityData = {
  slug: "palm-bay",
  name: "Palm Bay",
  stateSlug: "florida",
  county: "Brevard County",
  ahj: {
    office: "City of Palm Bay Building Department (190 Malabar Road SW, Suite 105)",
    process:
      "Palm Bay's Building Department takes all permit applications electronically through the city's iMS portal, and since March 3, 2025, plan review runs in the ePermitHub Digital Plan Room — applicants upload plans, track review status, resolve outstanding issues, and download approved plans and permit documents online. Building, Planning/Zoning, Fire, and Utilities review within the same filing, while sitework, right-of-way, and commercial driveway permits run through Public Works' own iMS instance, including a pre-sitework meeting. State-licensed contractors must register in iMS with license and insurance documents before pulling permits, and the city publishes a checklist for each permit type.",
  },
  codes: {
    building: "Florida Building Code, 8th Edition (2023), including the city's adopted Chapter 1 administrative amendments — governing all applications submitted on or after December 31, 2023",
    energy: "Florida Building Code, Energy Conservation, 8th Edition (2023)",
    amendments:
      "Florida's code is genuinely statewide, so Palm Bay's local layer is administrative rather than technical: the city adopts the FBC's Chapter 1 with its own amendments, and its permit checklists add city-specific submittal items — digitally signed and sealed plans, plumbing and electrical riser diagrams, and glazing U-factor/SHGC data. Two local rules catch out-of-area teams: work started without a permit can draw a penalty of up to four times the permit fee, and no permit involving temporary access along a Melbourne-Tillman Water Control District canal issues until the District's own permit is in hand.",
  },
  utilities: {
    electric: "Florida Power & Light (FPL)",
    notes:
      "FPL delivers electricity in Palm Bay, so new commercial services, capacity, and any service termination (the city's demolition checklist requires proof of FPL termination) run through FPL's process. Water and sewer are City of Palm Bay Utilities Department services, and Utilities is one of the reviewing departments inside the building permit — capacity and connection fees are settled with the city alongside plan review. The canal network is the local wrinkle: parcels adjacent to Melbourne-Tillman Water Control District canals need the District's permit before the city will issue anything involving canal right-of-way access.",
  },
  climateNotes:
    "ASHRAE/IECC climate zone 2A (hot-humid) on Florida's Space Coast: year-round cooling and dehumidification loads, extreme rainfall, and hurricane exposure. Palm Bay sits in Brevard County's wind-borne debris region under the FBC — impact protection and FBC wind-load design govern the envelope — but outside the High-Velocity Hurricane Zone, which covers only Miami-Dade and Broward. Much of the city's grid of platted lots drains through the Melbourne-Tillman canal system, so flood and drainage design are standing items.",
  marketNotes:
    "Palm Bay is Brevard County's largest city and the residential engine of the Space Coast, feeding the Melbourne–Cape Canaveral aerospace and defense economy: L3Harris operates a major Palm Bay campus, with Northrop Grumman and the Kennedy Space Center contractor base across the metro. Commercial work follows the rooftops — retail and medical along Malabar and Palm Bay Roads, industrial space near the I-95 interchanges, and a deep backlog of platted residential lots from the city's General Development Corporation grid still building out.",
  narratives: {
    mep:
      "MEP design in Palm Bay is documented to the Florida Building Code, 8th Edition (2023), including the FBC Energy Conservation volume, and the city's checklists demand the engineering up front: signed and sealed plans, plumbing and electrical riser diagrams, panel schedules with load summaries, and glazing performance data. Electrical service runs through FPL while water and sewer capacity clear with Palm Bay Utilities inside the same permit, and the whole package moves through the ePermitHub Digital Plan Room — corrections are resolved electronically, so a clean first upload is the schedule.",
    structural:
      "Structural design in Palm Bay is wind design: Brevard County's wind-borne debris region under the FBC 8th Edition requires impact protection or impact-rated assemblies, continuous load path detailing, and product approvals from the state's approval system. Seismic demand is negligible and snow nonexistent; the governing cases are hurricane uplift, wind-driven rain, and corrosion in the coastal environment. The city's canal-grid lots add drainage and finished-floor checks against the Melbourne-Tillman system.",
    civil:
      "Civil design in Palm Bay splits across two desks: the Building Department permit in iMS/ePermitHub, and Public Works' own iMS instance for sitework, right-of-way, and commercial driveway permits, starting with a pre-sitework meeting. Stormwater design answers to the Melbourne-Tillman Water Control District's canal network — and any temporary canal access needs the District's permit before the city issues — while lot drainage permits cover the city's vast platted residential grid. Sequencing the Public Works and District approvals ahead of the building permit is the standard schedule risk.",
    energy:
      "Energy compliance in Palm Bay follows the Florida Building Code, Energy Conservation, 8th Edition (2023), documented with the FBC's compliance forms in the permit set — the city's checklists expressly call for glazing U-factor and SHGC data. In zone 2A the margin is won on cooling efficiency, latent load control, and solar heat gain, and FPL's commercial programs sit on top of code compliance. Florida's triennial code cycle means the edition is stable statewide; the local risk is checklist completeness, not code selection.",
  },
  faqs: [
    {
      q: "What building code does Palm Bay enforce?",
      a: "The Florida Building Code, 8th Edition (2023), including the city's adopted Chapter 1 administrative amendments, for all applications submitted on or after December 31, 2023. Energy work is documented to the FBC Energy Conservation volume of the same edition.",
    },
    {
      q: "How are building permits filed in Palm Bay?",
      a: "Electronically. Applications go through the city's iMS portal and, since March 3, 2025, plan review runs in the ePermitHub Digital Plan Room with online tracking and downloads. Sitework, right-of-way, and commercial driveway permits are filed separately through Public Works' iMS instance.",
    },
    {
      q: "Who provides electric, water, and sewer service in Palm Bay?",
      a: "Florida Power & Light provides electricity. Water and sewer are City of Palm Bay Utilities Department services, reviewed inside the building permit. Parcels on Melbourne-Tillman Water Control District canals also need the District's permit before the city issues anything involving canal access.",
    },
  ],
  research: {
    lastVerified: "2026-11-27", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 45, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://www.palmbayfl.gov/government/city-departments-a-to-e/building-permits-inspections/forms-guides/general-information-5856"],
      codes: ["https://alliancepermitting.com/guides/florida/palm-bay-building-permit"],
      amendments: ["https://www.nationaltradesinstitute.com/florida/cities/palm-bay"],
      utilities: ["https://www.flcontractors.org/cities/palm-bay/"],
      climate: ["https://www.adufloridainfo.com/blog/how-to-build-adu-palm-bay-2026"],
      market: ["https://alliancepermitting.com/guides/florida/palm-bay-building-permit"],
    },
  },
};
