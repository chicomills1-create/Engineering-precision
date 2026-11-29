import type { CityData } from "../types";

export const burbank: CityData = {
  slug: "burbank",
  name: "Burbank",
  stateSlug: "california",
  county: "Los Angeles County",
  ahj: {
    office: "City of Burbank Community Development Department \u2014 Building Division, 150 N. Third Street, Burbank, CA 91502",
    process: "Burbank's Building Division takes commercial submittals electronically through ProjectDox for online plan review, with all departments providing conditions-of-approval clearances through the same electronic review before the permit issues. Separate permits are required for demolition, grading and shoring, and architectural/structural work, and plans and calculations must be stamped and signed by a California-licensed architect or engineer. Plan check applications expire 180 days after the plan check fee is paid.",
  },
  codes: {
    building: "2022 California Building Standards Code (Title 24) adopted by reference with City of Burbank local amendments, Burbank Municipal Code Title 9 (effective January 1, 2023)",
    energy: "2022 California Energy Code (Title 24, Part 6) and 2022 CALGreen as adopted by the City of Burbank",
    amendments: "Burbank adopted the 2022 California Building Standards Code with local amendments in Title 9 of the Burbank Municipal Code, supported by express findings that the modifications are reasonably necessary due to local climatic, geological, topographical and environmental conditions. The adoption package also covers the 2021 International Property Maintenance Code for code enforcement and the city's Very High Fire Hazard Severity Zone map for the hillside areas above the valley floor.",
  },
  utilities: {
    electric: "Burbank Water and Power (BWP) \u2014 city-owned electric and water utility serving Burbank",
    notes: "Burbank Water and Power is a city-owned utility providing both electricity and water inside Burbank, so service applications, capacity and interconnection are handled with the same municipal utility that reviewers coordinate with \u2014 a simpler path than investor-owned territory, with BWP's own service standards and timelines. SoCalGas provides natural gas. BWP's local generation and imported power mix, plus its published commercial rates, make early load letters important for studio and industrial users with large, spiky demand.",
  },
  climateNotes: "IECC climate zone 3B (warm-dry; California Title 24 climate zone 9) in the eastern San Fernando Valley: hot dry summers, mild winters, and Santa Ana winds, with the Verdugo Hills creating Very High Fire Hazard Severity Zones on the city's north edge. Seismic Design Category D applies, with the Verdugo fault nearby; snow is not a design factor.",
  marketNotes: "Burbank is a media-production capital: Warner Bros. Studios, Walt Disney Studios, Nickelodeon and dozens of support and post-production firms anchor demand for sound stages, creative office and specialized industrial space. Providence Saint Joseph Medical Center, the Burbank Town Center retail district, Hollywood Burbank Airport and the Golden State District's studio and logistics projects sustain steady commercial and tenant-improvement volume.",
  narratives: {
    mep: "MEP design in Burbank is documented to the 2022 California Building Standards Code with Title 9 local amendments and reviewed electronically in ProjectDox, where every city department clears through the same portal. Burbank Water and Power \u2014 the municipal utility \u2014 is the electric provider, and in zone 3B the studio-driven loads are the story: sound stages, post-production suites and data-heavy creative office need early BWP load coordination, demand management and Title 24 Part 6 controls documentation that matches the phased way media tenants actually fit out space.",
    structural: "Structural design in Burbank follows the 2022 California Building Code with city amendments in Seismic Design Category D, with the Verdugo fault and hillside Very High Fire Hazard Severity Zones adding fire and slope considerations on the north edge. The dominant structural work is studio and industrial: long-span sound stages, heavy rooftop mechanical for production ventilation, and seismic retrofit of the older concrete and masonry stock in the Golden State District, all detailed to ASCE 7 loads with no snow but real Santa Ana wind exposure.",
    civil: "Civil design in Burbank works in a mature, fully served grid where Burbank Water and Power provides water and the city provides sewer, so the civil scope centers on stormwater quality, frontage improvements and the grading and shoring permits the city issues separately from the building permit. Hillside parcels below the Verdugos add drainage and fire-access review, while flat valley-floor industrial sites compete on how cleanly site utilities and truck courts fit the Golden State District's specific plan standards.",
    energy: "Energy compliance in Burbank is documented to the 2022 California Energy Code (Title 24, Part 6) with CALGreen. In zone 9 the compliance trade-offs run through cooling efficiency, lighting power and controls, and the media sector's long operating hours make the operational case for beating the minimum. Because Burbank's adoption on record is the 2022 cycle with local findings-based amendments, the submittal date and the Title 9 amendment list \u2014 not the statewide headline edition \u2014 fix what a given project must meet.",
  },
  faqs: [
    {
      q: "What building codes does Burbank, CA enforce?",
      a: "Burbank adopted the 2022 California Building Standards Code (Title 24) by reference, effective January 1, 2023, with local amendments in Title 9 of the Burbank Municipal Code, plus the 2021 International Property Maintenance Code. Projects that applied on or before December 31, 2022 remain under the 2019 standards.",
    },
    {
      q: "How are building permits filed in Burbank, CA?",
      a: "Commercial plans are submitted electronically for review in ProjectDox, and every department's clearance is provided through that online review before the Building Division issues the permit. Separate permits are required for demolition, grading/shoring and architectural/structural work, and plans must be stamped by a California-licensed design professional.",
    },
    {
      q: "Who provides electric and water service in Burbank, CA?",
      a: "Burbank Water and Power \u2014 the city-owned utility \u2014 provides both electricity and water inside the city. SoCalGas provides natural gas.",
    },
  ],
  research: {
    lastVerified: "2026-11-28", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 58, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://burbank.granicus.com/MetaViewer.php?view_id=56&clip_id=9956&meta_id=403357"],
      codes: ["https://burbank.granicus.com/MetaViewer.php?clip_id=9956&meta_id=403356&view_id=49"],
      amendments: ["https://burbank.granicus.com/MetaViewer.php?clip_id=9956&meta_id=403356&view_id=49"],
      utilities: ["https://www.burbankwaterandpower.com"],
      climate: ["https://www.weather.gov/lox/"],
      market: ["https://www.burbankca.gov"],
    },
  },
};
