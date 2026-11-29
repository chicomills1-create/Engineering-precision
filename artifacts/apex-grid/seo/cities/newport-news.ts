import type { CityData } from "../types";

export const newportNews: CityData = {
  slug: "newport-news",
  name: "Newport News",
  stateSlug: "virginia",
  county: "Independent City of Newport News",
  ahj: {
    office: "City of Newport News Department of Codes Compliance",
    process:
      "Newport News is an independent city — no county building department has jurisdiction inside the city limits. Building and trade permits (building, electrical, plumbing, mechanical, fuel gas, fire protection, and elevator) are applied for online through the City's Citizen Self-Service Portal, or in person at Codes Compliance on the 3rd floor of City Hall, 2400 Washington Avenue. An approved site plan is required before constructing or modifying a building, with the City publishing site-plan reviews on a 40-plus-30-day cycle, and every business occupying commercial space first needs a Zoning Certificate confirming the use is permitted (typically 5 to 7 days).",
  },
  codes: {
    building: "2021 Virginia Uniform Statewide Building Code (Virginia Construction Code, based on the 2021 I-Codes with Virginia amendments, effective January 18, 2024)",
    energy: "2021 Virginia Energy Conservation Code (2021 IECC commercial provisions with Virginia amendments)",
    amendments:
      "Virginia law bars localities from amending the USBC, so Newport News's local layer sits outside the building code: its floodplain regulations and its Chesapeake Bay Preservation gate (City Code §13-5, with the USBC adopted at §13-23) condition permit issuance, and the City publishes its own Table R301.2 design criteria — 118 mph design wind speed, 15 psf ground snow load, seismic design category A, and a 12-inch frost line.",
  },
  utilities: {
    electric: "Dominion Energy Virginia",
    notes:
      "Dominion Energy Virginia delivers electricity across Newport News, and new commercial services run through Dominion's service and interconnection process. Water is a city utility with regional reach: Newport News Waterworks supplies the city and neighboring Peninsula communities. Wastewater treatment is regional rather than municipal — the Hampton Roads Sanitation District (HRSD) treats sewage for the region, and permit packets require HRSD and city sewer receipts before a building permit issues. Virginia Natural Gas provides gas service.",
  },
  climateNotes:
    "IECC climate zone 3A (warm-humid) — Virginia's 2021 code cycle moved Newport News from zone 4A to 3A — on the Chesapeake Bay waterfront: hurricane and nor'easter wind exposure at a published 118 mph design wind speed, tidal and storm-surge flooding along the James River and Bay shoreline, high summer humidity, and a shallow 12-inch frost line.",
  marketNotes:
    "Newport News is a shipbuilding city: HII's Newport News Shipbuilding — the nation's sole designer, builder, and refueler of Navy aircraft carriers and one of two nuclear-submarine yards — is the largest industrial employer in Virginia with roughly 26,000 shipbuilders, and it anchors a deep defense-supplier base. Jefferson Lab, Joint Base Langley-Eustis (Fort Eustis), Canon Virginia, and Ferguson's headquarters round out the market, driving industrial, secure-facility, laboratory, and supplier-plant construction alongside Peninsula retail and multifamily work.",
  narratives: {
    mep:
      "MEP design in Newport News is governed by the 2021 Virginia USBC and the 2021 Virginia Energy Conservation Code — Virginia's statewide code cannot be locally amended, so the design conversation is about the site, not the code book. Electric service is Dominion Energy Virginia, water is the city's own Newport News Waterworks, and wastewater treatment runs through HRSD, whose receipts are part of the permit packet. In zone 3A, humidity control and corrosion-resistant detailing for the Bay-side environment drive mechanical selections as much as sensible cooling load.",
    structural:
      "Structural design in Newport News is a coastal problem: the City publishes a 118 mph design wind speed, and hurricane wind, wind-driven rain, and flood exposure along the James River and Chesapeake Bay shoreline shape the lateral system and the envelope. Ground snow is light at 15 psf, seismic design category is A, and the frost line is only 12 inches — so wind uplift, flood venting and elevation, and durable connections control designs that in most of Virginia would be governed by other loads.",
    civil:
      "Civil design in Newport News starts with the City's site-plan requirement — an approved site plan precedes building permits, on a published 40-plus-30-day review cycle — and with the Chesapeake Bay Preservation and floodplain ordinances that gate permit issuance under City Code §13-5. Low, flat Peninsula terrain draining to the James River makes stormwater quantity and quality, tidal tailwater, and HRSD sewer capacity the recurring civil issues on commercial sites.",
    energy:
      "Energy compliance in Newport News is documented to the 2021 Virginia Energy Conservation Code (2021 IECC with Virginia amendments), and the 2021 cycle's climate-zone remap matters here: Newport News designs to zone 3A, not the 4A used across most of Virginia. The compliance margin is won on cooling and dehumidification efficiency, envelope air sealing in a humid coastal climate, and lighting controls — with Virginia's state amendments, including its envelope appendix for F, S, and U occupancies, available as an alternate path.",
  },
  faqs: [
    {
      q: "Who issues building permits in Newport News, VA?",
      a: "The City of Newport News Department of Codes Compliance, at City Hall, 2400 Washington Avenue. Newport News is an independent city, so no county building department is involved. Building and trade permits are filed through the City's Citizen Self-Service Portal.",
    },
    {
      q: "What building code does Newport News enforce?",
      a: "The 2021 Virginia Uniform Statewide Building Code, effective January 18, 2024. Virginia localities may not amend the USBC; Newport News's local conditions come from its floodplain and Chesapeake Bay Preservation ordinances and its published design criteria, including a 118 mph design wind speed.",
    },
    {
      q: "Who provides utilities in Newport News?",
      a: "Dominion Energy Virginia provides electricity, Newport News Waterworks (a city department serving the Peninsula) provides water, the Hampton Roads Sanitation District (HRSD) provides wastewater treatment, and Virginia Natural Gas provides gas service.",
    },
  ],
  research: {
    lastVerified: "2026-11-27", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 58, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://apps.nnva.gov/plan-comply-build/"],
      codes: ["https://smithenergycodes.com/codes/virginia"],
      amendments: ["https://alliancepermitting.com/guides/virginia/newport-news-building-permit"],
      utilities: ["https://www.utilityprovidercheck.com/cities/newport-news-va-utility-providers/"],
      climate: ["https://dhcd.es.virginia.gov/sites/default/files/Docx/2021-code-development-cycle/Energy-Sub-Workgroup-Meeting-Documents-03-24-2022.pdf"],
      market: ["https://hii.com/wp-content/uploads/2025/07/Contractor-EHS-Manual-Intro03_Part1-2025.pdf"],
    },
  },
};
