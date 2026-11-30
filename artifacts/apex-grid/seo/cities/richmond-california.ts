import type { CityData } from "../types";

export const richmond: CityData = {
  slug: "richmond",
  name: "Richmond",
  stateSlug: "california",
  county: "Contra Costa County",
  ahj: {
    office: "City of Richmond Community Development Department, Building Division",
    process:
      "Richmond's Building Division at the Civic Center (450 Civic Center Plaza) is the sole building authority inside city limits, handling plan check, permit issuance, and inspections under Title 24 as adopted and amended by the city. All new permit applications are submitted through the city's iMS web portal, with plans uploaded as PDFs to the ePermitHub Digital Plan Room; final sign-off can also require Fire, Planning, Engineering, and sanitary district approvals depending on scope. Contractors must hold a current City of Richmond business license before a permit can issue to them, and applications are deemed abandoned after 180 days unless pursued in good faith.",
  },
  codes: {
    building: "2025 California Building Code (Title 24, Part 2, based on the 2024 IBC), as adopted by the City of Richmond with local amendments in Richmond Municipal Code Chapter 6.02 (see §6.02.030), effective January 1, 2026",
    energy: "2025 California Energy Code (Title 24, Part 6), with CALGreen (Title 24, Part 11) mandatory measures and Richmond's local energy amendments",
    amendments:
      "Richmond adopts the California Building Standards Code in Richmond Municipal Code Chapter 6.02, with local amendments at §6.02.030. Richmond has a documented history of reach-code energy amendments — its 2019-code adoption carried Energy Code amendments requiring higher levels of building electrification and solar production for new construction, reviewed by the California Energy Commission — so new-construction energy design must be checked against the current Richmond ordinance rather than the statewide Title 24 baseline alone.",
  },
  utilities: {
    electric: "Pacific Gas and Electric Company (PG&E) — electric and natural gas delivery; MCE (Marin Clean Energy) is the community-choice electricity generation provider",
    notes:
      "PG&E owns the wires and gas system in Richmond, so new commercial services, capacity upgrades, and interconnections run through PG&E's service-planning process, while most accounts take generation from MCE, the community-choice aggregator. Water is East Bay Municipal Utility District (EBMUD). Sewer splits by neighborhood: the Richmond Municipal Sewer District (city Water Resource Recovery) serves much of the city, and West County Wastewater serves northern areas including parts of Richmond — confirming the correct sewer district for the parcel is an early design step because connection requirements and fees differ.",
  },
  climateNotes:
    "ASHRAE/IECC climate zone 3C (warm-marine) on the San Francisco Bay shoreline: mild temperatures, marine-layer summers, and very high seismic demand — the Hayward fault runs through the city and the San Andreas system is across the Bay, putting Richmond in Seismic Design Category D. Bay shoreline sites add liquefaction, soft bay-mud soils, and sea-level exposure to the design criteria.",
  marketNotes:
    "Richmond's commercial market is industrial at its core: the Chevron Richmond Refinery is the city's defining industrial employer, the Port of Richmond is a deep-water bulk and auto terminal, and Kaiser Permanente's Richmond Medical Center anchors healthcare. Large wartime and postwar industrial stock, Hilltop-area retail, and warehouse/logistics space along the I-80 and I-580 corridors generate steady re-tenanting and expansion work, and the city's shoreline and former industrial land continues to draw remediation-led redevelopment.",
  narratives: {
    mep:
      "MEP design in Richmond is a Title 24 exercise with a local twist: the 2025 California Energy Code and CALGreen set the baseline, but Richmond's own energy amendments — historically including electrification and solar requirements beyond the state code — must be verified against the current ordinance before systems are selected. Electrical service coordination runs through PG&E, fire protection and life-safety review involves the Richmond Fire Department, and industrial work near the refinery and port stock frequently carries existing-building and hazardous-process documentation that residential-grade submittals never face.",
    structural:
      "Structural design in Richmond is seismic-first: the Hayward fault crosses the city, design is to Seismic Design Category D under the 2025 CBC, and shoreline parcels add liquefaction and bay-mud soil profiles that push foundations toward deep systems or ground improvement. The large stock of wartime industrial and tilt-up buildings makes seismic evaluation and retrofit under the existing building code a recurring scope, and Title 24 Chapter 11B accessibility upgrades routinely ride along with commercial alterations.",
    civil:
      "Civil design in Richmond must first answer a jurisdictional question — whether the parcel drains to the Richmond Municipal Sewer District or West County Wastewater — because connection standards and fees differ between them. EBMUD water service, Bay-shoreline stormwater requirements under the regional MS4 permit, and low-lying shoreline grades with sea-level exposure shape grading and drainage design, and Engineering Division approval is part of the permit sign-off chain alongside the Building Division.",
    energy:
      "Energy compliance in Richmond is documented to the 2025 California Energy Code (Title 24, Part 6) with CALGreen mandatory measures, using the state's performance or prescriptive paths and the required compliance forms in the submittal set. Richmond's history of local reach amendments on electrification and solar means the energy model should be run against the city's ordinance as well as the state baseline, and in mild zone 3C the compliance margin is decided by lighting, controls, and electrified mechanical systems rather than envelope heating load.",
  },
  faqs: [
    {
      q: "What building code does Richmond, CA enforce?",
      a: "The 2025 California Building Standards Code — the 2025 CBC (Title 24, Part 2, based on the 2024 IBC) and companion California codes — adopted by the City of Richmond with local amendments in Richmond Municipal Code Chapter 6.02 (§6.02.030), effective January 1, 2026. Energy work follows the 2025 California Energy Code plus CALGreen.",
    },
    {
      q: "How are permits filed in Richmond?",
      a: "All new applications go through the city's iMS web portal, with plans uploaded to the ePermitHub Digital Plan Room for Building Division plan check. Contractors must hold a current City of Richmond business license, and final sign-off may also require Fire, Planning, Engineering, or sanitary district approvals.",
    },
    {
      q: "Who provides utilities in Richmond, CA?",
      a: "PG&E delivers electricity and natural gas (with MCE as the community-choice generation provider), EBMUD provides water, and sewer service splits between the Richmond Municipal Sewer District and West County Wastewater depending on the parcel — confirm the district before designing the connection.",
    },
  ],
  research: {
    lastVerified: "2026-11-27", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 44, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://www.jaspector.com/permits/california/contra-costa/richmond/"],
      codes: ["https://www.jaspector.com/permits/california/contra-costa/richmond/"],
      amendments: ["https://efiling.energy.ca.gov/GetDocument.aspx?tn=232413-3&DocumentContentId=64419"],
      utilities: ["https://www.matthewsmithrealty.com/local/contracosta-richmond"],
      climate: ["https://www.jaspector.com/permits/california/contra-costa/richmond/"],
      market: ["https://alliancepermitting.com/guides/california/richmond-building-permit"],
    },
  },
};
