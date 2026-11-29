import type { CityData } from "../types";

export const orange: CityData = {
  slug: "orange",
  name: "Orange",
  stateSlug: "california",
  county: "Orange County",
  ahj: {
    office: "City of Orange Community Development Department — Building and Safety Services (City Hall, 300 E. Chapman Ave.)",
    process:
      "The City of Orange's Building and Safety Services handles plan review, permit issuance, and inspections for work inside the city limits — a distinct authority from Orange County. All permit applications are submitted through the city's Civic Portal, which requires a registered account and a signature on file before anything can be filed. The city's residential and commercial plan submittal checklists require complete scaled plans with energy compliance forms, and project-specific items such as soils reports, structural calculations, FEMA flood-zone and fire hazard severity zone maps, and seismic/liquefaction information where applicable. Plan-check applications expire if a permit is not issued within 180 days of initial submittal, with extensions of up to 90 days on request.",
  },
  codes: {
    building: "2025 California Building Code (based on the 2024 IBC), adopted at Orange Municipal Code Section 15.04.010 as part of the 2025 California Building Standards Code enforced for plan-check submittals after January 1, 2026",
    energy: "2025 California Energy Code (Title 24, Part 6), Climate Zone 8, with the 2025 CALGreen Code adopted at OMC Chapter 15.17",
    amendments:
      "Orange adopts the 2025 California codes in Title 15 of its Municipal Code with local amendments, including the 2025 California Electrical Code (2023 NEC) at Section 15.24.010 and the 2025 California Plumbing Code (2024 UPC) at Section 15.16.010. Its CALGreen amendment at Chapter 15.17 requires weather-based or soil moisture-based irrigation controllers for new landscaping, checked at final inspection. Separately, work in and around the Old Towne historic district — one of Southern California's largest preserved historic districts — can draw design review before a building permit issues.",
  },
  utilities: {
    electric: "Southern California Edison (SCE)",
    notes:
      "Southern California Edison provides electric service and Southern California Gas provides natural gas in Orange, so new services and upgrades are SCE processes with SCE timelines. The City of Orange operates its own water utility, and sewer service is city collection with regional treatment through the Orange County Sanitation District. Because the city is a distinct authority from the county, utility and permit coordination for an Orange address never routes through Orange County departments.",
  },
  climateNotes:
    "Title 24 Climate Zone 8 in central Orange County: warm Mediterranean conditions with hot inland summer afternoons, modest winter heating, and Seismic Design Category D. Eastern Orange reaches into foothill fire hazard severity zones and Santiago Creek flood considerations, so a parcel's fire and flood maps are part of the standard submittal package where applicable.",
  marketNotes:
    "Orange's commercial market is anchored by healthcare and education: UCI Medical Center, Children's Hospital of Orange County (CHOC), and St. Joseph Hospital form one of Southern California's densest medical clusters, and Chapman University anchors the Old Towne area. Commercial work concentrates in medical campus expansion and support facilities, university projects, Old Towne retail and hospitality under historic-district review, and renovation of a mature commercial stock along the Chapman and Tustin corridors.",
  narratives: {
    mep:
      "MEP design in Orange works to the 2025 California codes in Title 24 Climate Zone 8, with SCE electric service and a medical-campus-heavy load profile — UCI Medical Center, CHOC, and St. Joseph Hospital work carries healthcare mechanical and electrical standards well beyond standard commercial. Submittals file through the Civic Portal only, with energy compliance forms required in the plan package and a 180-day clock running from initial submittal to permit issuance.",
    structural:
      "Structural design in Orange follows the 2025 California Building Code (2024 IBC base) in Seismic Design Category D, with the city's Title 15 amendments and, in Old Towne, historic structures whose existing fabric constrains structural interventions and triggers design review. Foothill parcels add fire hazard severity zone construction requirements, and the city's checklist expects soils, seismic, and liquefaction information where the site conditions call for it.",
    civil:
      "Civil design in Orange ties into city water and city sewer collection with Orange County Sanitation District treatment, in a built-out city where most sites are redevelopment. Santiago Creek and FEMA flood-zone mapping affect eastern and low-lying parcels, water quality management documents are part of the submittal checklist, and Old Towne frontage and streetscape standards shape site work in the historic core.",
    energy:
      "Energy compliance in Orange is documented to the 2025 California Energy Code in Climate Zone 8, with CALGreen measures that include the city's local amendment requiring weather-based or soil moisture-based irrigation controllers on new landscaping, verified at final inspection. Healthcare and university projects — the market's anchors — typically model performance-path compliance and carry owner efficiency standards above code minimums.",
  },
  faqs: [
    {
      q: "What building code does the City of Orange enforce?",
      a: "The 2025 California Building Standards Code — including the 2025 California Building Code (2024 IBC base) adopted at Orange Municipal Code Section 15.04.010 — for over-the-counter permits issued and projects submitted for plan check after January 1, 2026, with local amendments throughout Title 15.",
    },
    {
      q: "How are permits filed in Orange, CA?",
      a: "Only through the city's Civic Portal, which requires a registered account and a signature on file. Plan-check applications expire if a permit is not issued within 180 days of initial submittal, with extensions of up to 90 days available on request.",
    },
    {
      q: "What local rules catch projects in Orange by surprise?",
      a: "Two: the CALGreen amendment requiring weather-based or soil moisture-based irrigation controllers for new landscaping, checked at final inspection, and design review for work in the Old Towne historic district, which can be required before a building permit issues.",
    },
  ],
  research: {
    lastVerified: "2026-11-27", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 50, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://www.jaspector.com/permits/california/orange/orange-city/"],
      codes: ["https://www.jaspector.com/permits/california/orange/orange-city/"],
      amendments: ["https://cityrulelookup.com/blog/building-safety-rules-in-orange-ca"],
      utilities: ["https://alliancepermitting.com/guides/california/orange-building-permit"],
      climate: ["https://www.jaspector.com/permits/california/orange/orange-city/"],
      market: ["https://alliancepermitting.com/guides/california/orange-building-permit"],
    },
  },
};
