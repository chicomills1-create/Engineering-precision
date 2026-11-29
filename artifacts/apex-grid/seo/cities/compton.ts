import type { CityData } from "../types";

export const compton: CityData = {
  slug: "compton",
  name: "Compton",
  stateSlug: "california",
  county: "Los Angeles County",
  ahj: {
    office: "City of Compton Building and Safety Department, City Hall, 205 S. Willowbrook Avenue, Compton, CA 90220",
    process:
      "Compton's Building and Safety Department runs plan check, permit issuance, inspections, and certificates of occupancy for the city from City Hall on Willowbrook Avenue, on a four-day city schedule (Monday–Thursday), with Planning, Fire, and Public Works/Engineering reviews added depending on scope. The department holds plan sets to a strict standard that catches outside teams: plans must be wet-signed by the preparer on every page, with architects and engineers affixing seal and wet signature, and marked, altered, or paste-on plans are not accepted. Permit exemptions are enumerated in Compton Municipal Code § 15-4.2, and a city business license number is required on the application.",
  },
  codes: {
    building: "2025 California Building Code (Title 24, Part 2, based on the 2024 IBC) with City of Compton amendments for applications submitted on or after January 1, 2026; the 2022 California Building Code governs applications received through December 31, 2025",
    energy: "2025 California Energy Code (Title 24, Part 6), with CALGreen (Part 11) mandatory measures",
    amendments:
      "Compton administers Title 24 with city amendments and publishes its own design criteria, including the seismic design category and energy climate zone that govern local projects. The city's distinctive requirements are documentary: wet-signed, sealed plan sets on every page with no paste-on or altered sheets accepted, permit exemptions enumerated at Municipal Code § 15-4.2 (which exempts, among other things, one-story detached accessory structures up to 120 square feet and low masonry fences), and a city business license number required on every permit application.",
  },
  utilities: {
    electric: "Southern California Edison (SCE) — electric service across Compton (natural gas from SoCalGas)",
    notes:
      "Southern California Edison supplies electricity — its service center sits on North Bullis Road in Compton — and SoCalGas supplies natural gas. Water is the city's own system: the Compton Municipal Water Department draws roughly half its supply from Metropolitan Water District imported water and the rest from its own groundwater wells, so water capacity and fire flow are city questions answered at the same City Hall that issues the permit. Sewer collection is also municipal, which consolidates most utility coordination for Compton's industrial and logistics projects into city departments plus SCE.",
  },
  climateNotes:
    "California Energy Commission climate zone 8 (ASHRAE/IECC zone 3C) in the central Los Angeles coastal plain: mild temperatures and modest cooling loads, with seismic design the dominant structural driver — the Newport-Inglewood fault zone crosses the area, putting commercial work in Seismic Design Category D, and Compton Creek and the Los Angeles River corridor define the city's drainage and localized flood considerations. Liquefaction-susceptible alluvial soils are a routine geotechnical finding.",
  marketNotes:
    "Compton is a central Los Angeles County city with a substantial industrial base along the Alameda Corridor freight spine: logistics, freight terminals, and manufacturing occupy its eastern districts — the 2025 redesign and expansion of the Alameda Street freight terminal is a representative current project — while the Metro A Line and the Willowbrook/Rosa Parks station area anchor transit-oriented investment. Martin Luther King Jr. Community Hospital nearby in Willowbrook, Compton College, and the city's retail corridors sustain institutional, industrial, and tenant work.",
  narratives: {
    mep:
      "MEP design in Compton is documented to the 2025 California codes for applications filed on or after January 1, 2026 — the CBC with the California Mechanical and Plumbing Codes and the 2023 NEC-based Electrical Code — through the Building and Safety Department at 205 S. Willowbrook Avenue. Submittal discipline is the local lesson: every plan page must carry the preparer's wet signature and the engineers' seals, and altered or paste-on sheets are rejected outright. SCE service coordination serves the Alameda Corridor industrial loads, and Title 24 Part 6 compliance in mild zone 8 turns on lighting, controls, and right-sized cooling.",
    structural:
      "Structural design in Compton follows the 2025 California Building Code with city amendments and the city's published design criteria, under Seismic Design Category D from the Newport-Inglewood fault zone, on alluvial soils where liquefaction analysis is routine. The structural workload is industrial: freight terminals, cross-dock facilities, and warehouse product along Alameda Street being redesigned, merged, and expanded — work that mixes new tilt-up construction with evaluation of existing industrial buildings — plus seismic strengthening of the city's older commercial and civic stock.",
    civil:
      "Civil design in Compton coordinates mostly inside the city's own government: the Compton Municipal Water Department — supplied roughly half by Metropolitan Water District imports and half by city wells — handles water, the city handles sewer, and Public Works/Engineering reviews site work alongside the Building and Safety filing, with SCE the principal outside utility. Compton Creek and LA River drainage patterns, flat grades, and industrial truck-court and containment requirements shape the civil set, and Planning Division approvals (conditional use permits for industrial expansions) typically precede the building submittal.",
    energy:
      "Energy compliance in Compton is documented to the 2025 California Energy Code (Title 24, Part 6) with CALGreen mandatory measures, under the application-date rule that moved the city to the 2025 family on January 1, 2026. Zone 8's mild climate keeps envelope demands modest; the live compliance scopes are warehouse and industrial lighting and controls, rooftop solar readiness on logistics product, and EV charging in truck and fleet facilities. Compton's published design criteria state the energy climate zone the city enforces, and its wet-signature plan standard applies to the Title 24 documentation as to every other sheet.",
  },
  faqs: [
    {
      q: "What building code does Compton, CA enforce?",
      a: "Title 24, the California Building Standards Code, with City of Compton amendments — the 2025 edition (2025 CBC, based on the 2024 IBC, and the 2025 California Energy Code) for applications submitted on or after January 1, 2026, and the 2022 edition for earlier applications. The city publishes its own design criteria, including seismic design category and energy climate zone.",
    },
    {
      q: "What plan standards does Compton enforce that other cities do not?",
      a: "Wet signatures: plans must be wet-signed by the preparer on every page, with architects and engineers affixing their seal and wet signature, and the Building and Safety Department will not accept marked, altered, or paste-on plans. A city business license number is also required on the permit application, and exemptions are listed at Municipal Code § 15-4.2.",
    },
    {
      q: "Who provides utilities in Compton, CA?",
      a: "Southern California Edison provides electricity and SoCalGas provides natural gas. Water comes from the Compton Municipal Water Department — the city's own system, supplied roughly half by Metropolitan Water District imported water and half by city groundwater wells — and sewer service is municipal.",
    },
  ],
  research: {
    lastVerified: "2026-11-28", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 48, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://alliancepermitting.com/guides/california/compton-building-permit", "https://www.jaspector.com/permits/california/los-angeles/compton/"],
      codes: ["https://www.dgs.ca.gov/-/media/Divisions/BSC/06-News/Information-Bulletins/2025/BSC-Bulletin-25-01-FINAL.pdf"],
      amendments: ["https://alliancepermitting.com/guides/california/compton-building-permit"],
      utilities: ["https://ecode360.com/35619672", "https://utilitiesformyhome.com/utilities/california/compton/"],
      climate: ["https://www.weather.gov/lox/"],
      market: ["https://ceqanet.lci.ca.gov/2025041233"],
    },
  },
};
