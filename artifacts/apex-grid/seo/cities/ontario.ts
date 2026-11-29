import type { CityData } from "../types";

export const ontario: CityData = {
  slug: "ontario",
  name: "Ontario",
  stateSlug: "california",
  county: "San Bernardino County",
  ahj: {
    office: "City of Ontario Building Department",
    process:
      "Ontario's Building Department, at City Hall, 303 East B Street, takes commercial submittals digitally through the City's Citizen Portal Access (automation.ontarioca.gov): one flattened, sealed PDF plan file, staff review of the filing within about two business days, and plan-check fees — 80% of the permit fee — as the only charge due at submittal. After approval, the inspection card is picked up at the Building Department counter and the City-stamped digital plan set is printed for the job site. Since August 2025, residential rooftop solar, smaller energy-storage systems, and re-roof permits also file through the City's Symbium portal.",
  },
  codes: {
    building: "2025 California Building Code (Title 24, Part 2 — based on the 2024 IBC with California amendments), adopted by Ontario Municipal Code §8-1.02",
    energy: "2025 California Energy Code (Title 24, Part 6), with the 2025 CALGreen code (Part 11) adopted at Municipal Code §8-12.01",
    amendments:
      "Ontario adopts the 2025 Title 24 parts by reference with local amendments (most recently Ordinance 3321): the Municipal Code sets structural design criteria at 110 mph wind, Exposure C, and Seismic Design Category D, routes disputed permit decisions to a five-member Building Appeals Board, and the Fire Code (§4-4.62) requires NFPA 13D sprinklers throughout new one- and two-family dwellings, Group R-3, R-4 Condition 1, and townhouses. The 2025 California Electrical Code is adopted at §8-4.01 and the Plumbing Code likewise by reference.",
  },
  utilities: {
    electric: "Southern California Edison (SCE)",
    notes:
      "Southern California Edison delivers electricity in Ontario, and service changes, capacity upgrades, and interconnections run through SCE's service-planning process — early engagement matters in the warehouse districts, where large services and EV fleet charging loads are now routine. Water, sewer, and recycled water are the city's own: the Ontario Municipal Utilities Company (OMUC) runs all three and is mid-way through updated water, recycled water, sewer, and drainage master plans sized for continued growth, so connection and capacity questions stay inside city hall.",
  },
  climateNotes:
    "Title 24 climate zone 10 (IECC 3B, hot-dry) in the western Inland Empire: summers routinely above 100°F, Santa Ana wind events, and cool-roof requirements on major roof replacements under the Energy Code. Seismic Design Category D governs — Ontario sits between the San Andreas and San Jacinto fault systems — and the City's published criteria set design wind at 110 mph, Exposure C.",
  marketNotes:
    "Ontario is the Inland Empire's logistics capital: Ontario International Airport's cargo operation and the I-10/I-15 interchange anchor one of the largest warehouse and distribution concentrations in the country, with major Amazon, Walmart, UPS, and FedEx facilities and a deep third-party logistics base. Ontario Ranch, the 13-square-mile master-planned community on the city's south side, is adding tens of thousands of homes and their supporting retail and civic construction, while the historic Euclid Avenue core redevelops. Industrial tilt-ups, cold storage, airport-support facilities, and master-plan production work dominate the permit mix.",
  narratives: {
    mep:
      "MEP design in Ontario is documented to the 2025 Title 24 suite — the 2025 California Building, Electrical, Mechanical, and Plumbing Codes — with energy compliance under the 2025 California Energy Code in climate zone 10. The market's center of gravity is logistics: warehouse and distribution projects live or die on SCE service capacity, rooftop and EV-charging loads, and Title 24 lighting and controls documentation, all filed as one digital set through the City's Citizen Portal. Water and sewer run through the city's own OMUC, keeping utility coordination inside one municipal counter.",
    structural:
      "Structural design in Ontario is seismic-first: Seismic Design Category D under the 2025 California Building Code, with the City publishing 110 mph wind, Exposure C as its design criteria. The dominant building type — large-footprint tilt-up concrete warehouse — turns on panel and diaphragm design, dock and mezzanine loads, and the alluvial soils of the Cucamonga fan, while Ontario Ranch's production housing and civic work run under the same Title 24 structural provisions.",
    civil:
      "Civil design in Ontario answers to a city that is still building its utility backbone: OMUC's updated water, recycled water, sewer, and drainage master plans set the capacity framework, and sites drain toward the Cucamonga, Day Creek, and San Antonio channels. Logistics sites add truck-court grading, detention, and recycled-water irrigation connections, while Ontario Ranch greenfield work phases infrastructure tract by tract under City standards.",
    energy:
      "Energy compliance in Ontario is documented to the 2025 California Energy Code (Title 24, Part 6) in climate zone 10, with CALGreen mandatory measures layered on top. In a 100°F-plus summer climate the margin is won on cool roofs — required on major roof replacements — high-efficiency cooling, and the lighting and controls packages that dominate warehouse compliance, where the sheer roof and floor areas make envelope and lighting trade-offs worth real money.",
  },
  faqs: [
    {
      q: "What building code does Ontario, CA enforce?",
      a: "The 2025 California Building Standards Code (Title 24), adopted by reference in the Ontario Municipal Code — the 2025 California Building Code (§8-1.02), Electrical Code (§8-4.01), and CALGreen (§8-12.01) among them, with local amendments including 110 mph wind, Exposure C, and Seismic Design Category D design criteria.",
    },
    {
      q: "How are building permits filed in Ontario?",
      a: "Digitally, through the City's Citizen Portal Access: one flattened, sealed PDF plan set, staff review of the filing within about two business days, and plan-check fees (80% of the permit fee) due at submittal. Residential solar, smaller storage systems, and re-roofs file through the Symbium portal.",
    },
    {
      q: "Who provides utilities in Ontario, CA?",
      a: "Southern California Edison provides electricity. Water, sewer, and recycled water are provided by the Ontario Municipal Utilities Company (OMUC), the city-owned utility.",
    },
  ],
  research: {
    lastVerified: "2026-11-27", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 57, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://alliancepermitting.com/guides/california/ontario-building-permit"],
      codes: ["https://cityrulelookup.com/blog/building-safety-rules-in-ontario-ca"],
      amendments: ["https://cityrulelookup.com/blog/building-safety-rules-in-ontario-ca"],
      utilities: ["https://content.ontarioca.gov/sites/default/files/2025-08/2025%20OMUC%20and%20PW%20Rate%20Flyer.pdf"],
      climate: ["https://greenlitewindows.com/service-areas/ontario/"],
      market: ["https://www.gosbcta.com/wp-content/uploads/2024/10/ONTConnector_APPEN-L_Growth-Inducing-TR.pdf"],
    },
  },
};
