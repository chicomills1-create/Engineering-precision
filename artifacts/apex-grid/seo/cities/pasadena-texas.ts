import type { CityData } from "../types";

export const pasadena: CityData = {
  slug: "pasadena",
  name: "Pasadena",
  stateSlug: "texas",
  county: "Harris County",
  ahj: {
    office: "City of Pasadena Permit Department (Pasadena City Hall)",
    process:
      "Pasadena's Permit Department administers building and trade permits through the city's EnerGov system, with the fee schedule itself codified in Code Section 9-60 — the code states that the identification of a fee determines whether a permit is required in any discipline, and mechanical, electrical, and plumbing permits are required for every category of work carrying a fee. Work begun before a permit issues puts the property on HOLD until double fees plus a $25 administrative fee are paid. Commercial and multifamily projects are reviewed against the city's Chapter 9 building code and Chapter 28 site plan review, and — uniquely — a floodplain development permit must be approved before a building permit application may even be submitted.",
  },
  codes: {
    building: "2024 International Building Code with City of Pasadena local amendments (Code of Ordinances Sec. 9-60, adopted by Ordinance 25-198, October 21, 2025); one- and two-family dwellings follow the 2024 International Residential Code",
    energy: "2015 International Energy Conservation Code — the Texas state commercial energy code under Texas Health & Safety Code Chapter 388, administered by the State Energy Conservation Office (SECO)",
    amendments:
      "Pasadena's Chapter 9 amendments are unusually design-active: Ordinance 25-198 requires every foundation and footing — and any addition to an existing post-tension foundation — to be designed and sealed by a Texas-registered engineer, and the city's Flood Damage Prevention article (Art. IX) requires a floodplain development permit and a sealed elevation certificate for every building citywide, with the lowest floor at least 1 foot above the adjacent street centerline or the 500-year flood elevation, whichever is higher. Electrical work follows the city's own Chapter 12 code adopting the 2023 NEC.",
  },
  utilities: {
    electric: "CenterPoint Energy provides electric transmission and delivery service in Pasadena (retail supply is chosen in the ERCOT market); the City of Pasadena provides water and sewer",
    notes:
      "Electric service design, meter loops, and service equipment run through CenterPoint Energy's Houston-area service standards — Pasadena's electrical code (Chapter 12) expressly carves the meter loop and service equipment out of homeowner-permit eligibility, keeping service work with licensed electricians and the utility. Water and sewer are city utilities with tap fees set in the code, and industrial water rates are a live policy item for the city's large process-water users. Flood-driven drainage review by the city's floodplain administrator (the Director of Public Works) gates utility and site work on most commercial projects.",
  },
  climateNotes:
    "ASHRAE climate zone 2A (hot-humid) on the upper Texas Gulf Coast: extreme cooling and humidity loads, hurricane and tropical-storm wind exposure, and some of the heaviest design rainfall in the continental U.S. (Atlas 14). The portion of Pasadena east of State Highway 146 sits in the TDI-designated windstorm catastrophe area, and flat bayou terrain makes flood elevation and detention the controlling site-design facts.",
  marketNotes:
    "Pasadena is Houston's industrial east side: petrochemical plants and refineries line the Houston Ship Channel and the SH-225 corridor, the Bayport container terminal and industrial district anchor the city's southeast, and the Pasadena Freeway retail corridor and San Jacinto College's central campus drive institutional and commercial work. Commercial construction skews industrial, process-support, warehouse, and healthcare (HCA Houston Healthcare Southeast), with steady redevelopment of the city's mature suburban retail stock.",
  narratives: {
    mep:
      "MEP design in Pasadena is documented to the city's 2024 IBC package and its own Chapter 12 electrical code adopting the 2023 NEC — trade permits are required for every category of work carrying a fee under Section 9-60, and starting work early puts the property on HOLD at double fees. CenterPoint Energy controls the meter loop and service equipment, which the city expressly reserves to licensed electricians, and in zone 2A the mechanical design is dominated by cooling capacity and latent humidity control for industrial and commercial occupancies alike.",
    structural:
      "Structural design in Pasadena follows the 2024 IBC with the city's amendments, and two local rules shape every project: all foundations and footings must be designed and sealed by a Texas-registered engineer under Ordinance 25-198, and Gulf Coast wind design — with TDI windstorm inspection and WPI-8 certification for the portion of the city east of SH-146 — governs the envelope and connections. Expansive coastal clays and a high water table make the geotechnical report and foundation system (typically drilled piers or post-tension) the critical path.",
    civil:
      "Civil design in Pasadena is governed by the strictest flood regime in this batch: Chapter 9, Article IX requires a floodplain development permit — approved before the building permit application — and a sealed elevation certificate for every building in the city, with lowest floors at least 1 foot above street centerline or the 500-year flood elevation (2 feet near a floodway). New development and redevelopment over 50% of a site must use Atlas 14 rainfall data and provide detention at 0.55 acre-feet per acre, so drainage design leads the civil scope on nearly every commercial site.",
    energy:
      "Energy compliance in Pasadena follows the Texas state commercial energy code — the 2015 IECC under Health & Safety Code Chapter 388, administered by SECO — documented with the permit package alongside the city's 2024 building code submittal. In climate zone 2A the compliance margin is won on cooling efficiency, dehumidification, and envelope solar control, and industrial-adjacent commercial buildings must reconcile code-minimum envelope design with process ventilation and exhaust loads.",
  },
  faqs: [
    {
      q: "Who provides electric service in Pasadena, TX?",
      a: "CenterPoint Energy owns and operates the electric delivery system in Pasadena; customers choose a retail provider in the ERCOT market. The city's electrical code (Chapter 12, adopting the 2023 NEC) reserves meter loop and service equipment work to licensed electricians. Water and sewer are City of Pasadena utilities.",
    },
    {
      q: "What building code does Pasadena, TX enforce?",
      a: "The 2024 International Building Code with local amendments, adopted by Ordinance 25-198 (October 21, 2025) at Code Section 9-60; one- and two-family dwellings follow the 2024 IRC. Commercial energy design follows the Texas state energy code (2015 IECC via SECO). The amendments require every foundation to be designed and sealed by a Texas-registered engineer.",
    },
    {
      q: "What flood rules apply to a commercial project in Pasadena, TX?",
      a: "Pasadena's Flood Damage Prevention article applies citywide, not just in mapped flood zones: a floodplain development permit must be approved before the building permit application, every building needs a sealed elevation certificate, the lowest floor must sit at least 1 foot above the adjacent street centerline or the 500-year flood elevation (whichever is higher), and larger developments must detain 0.55 acre-feet per acre using Atlas 14 rainfall data.",
    },
  ],
  research: {
    lastVerified: "2026-11-27", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 50, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://credahouston.org/development-construction/permit-requirements-search-tool/"],
      codes: ["https://library.municode.com/tx/pasadena/codes/code_of_ordinances?nodeId=COOR_CH9BUGEBURE_ARTIIIBUCO_DIV1GE_S9-602024INBUCODO"],
      amendments: ["https://www.vanplex.ca/texas-multiplex/pasadena/flood-and-drainage-rules/"],
      utilities: ["https://www.nearbyelectricians.com/permits/texas/pasadena/"],
      climate: ["https://www.vanplex.ca/texas-multiplex/pasadena/flood-and-drainage-rules/"],
      market: ["https://www.vanplex.ca/texas-multiplex/pasadena/"],
    },
  },
};
