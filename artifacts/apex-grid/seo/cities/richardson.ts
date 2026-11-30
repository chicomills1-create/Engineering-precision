import type { CityData } from "../types";

export const richardson: CityData = {
  slug: "richardson",
  name: "Richardson",
  stateSlug: "texas",
  county: "Dallas County",
  ahj: {
    office: "City of Richardson Building Inspection Department",
    process:
      "Richardson's Building Inspection Department (temporarily housed at the City Hall Annex, 2360 Campbell Creek Blvd.) takes commercial submittals through its online permit portal, by email to permits@cor.gov, or in person, and reviews them against the city's adopted 2021 International Codes. A computer-generated energy code compliance report demonstrating 2021 IECC compliance is a required submittal element, and engineered work must carry the seal of the Texas Professional Engineer of record with a letter stating compliance with the adopted code edition. Every contractor must register with the city before a permit issues, and inspections run in twice-daily windows — morning requests are inspected the same morning, midday requests the same afternoon. The city also runs an Express Permitting Program for qualifying commercial work.",
  },
  codes: {
    building: "2021 International Building Code (adopted by the Richardson City Council on April 24, 2023, with regional and local amendments; electrical work under the 2020 National Electrical Code)",
    energy: "2021 International Energy Conservation Code, with a computer-generated energy compliance report required at submittal; the Texas state energy code administered through SECO also applies to commercial construction",
    amendments:
      "Richardson adopted the 2021 I-codes with the North Central Texas Council of Governments (NCTCOG) regional amendments plus its own local amendments, replacing the 2018 editions effective in 2023 — so a set documented to a DFW neighbor still on another edition or amendment package will draw corrections. The city layers its own contractor registration requirement ($100, one year) on top of Texas state trade licensure, and its lawn-irrigation ordinance (Ordinance No. 3747) ties irrigation permits to TCEQ backflow and cross-connection rules.",
  },
  utilities: {
    electric: "Oncor Electric Delivery (transmission and distribution) — Richardson sits in the deregulated ERCOT retail market, so commercial customers choose a retail electric provider while Oncor builds and maintains the delivery service",
    notes:
      "Electric delivery in Richardson is Oncor's: new commercial services, capacity, and timelines run through Oncor's builder/developer service process, while the energy supply itself is a retail contract the owner shops in the ERCOT market — the two tracks are separate and both belong on the project's critical path. Water and sewer are City of Richardson utilities, with treated water supplied wholesale by the North Texas Municipal Water District (Richardson is a member city) from Lavon Lake and Bois d'Arc Lake, and natural gas from Atmos Energy.",
  },
  climateNotes:
    "ASHRAE climate zone 3A (hot-humid) in North Texas: NWS Fort Worth normals for DFW show roughly 20 days a year at or above 100°F and about 46 thunderstorm days, with large hail and severe straight-line winds a standing envelope concern and episodic hard freezes (the February 2021 Uri event) testing plumbing and sprinkler design. Expansive Blackland Prairie clay underlies most of the city, driving foundation movement design.",
  marketNotes:
    "Richardson is the historic Telecom Corridor along US-75: a dense cluster of telecom, semiconductor, software, and insurance operations — including State Farm's CityLine campus, Blue Cross and Blue Shield of Texas, and Raytheon/RTX operations — plus the University of Texas at Dallas, one of the region's fastest-growing research universities. Commercial work concentrates on corporate campus renovations, CityLine and DART-station mixed-use (the Silver Line opened through Richardson in October 2025), medical and lab fit-outs, and re-tenanting of mature corridor office and flex stock.",
  narratives: {
    mep:
      "MEP design in Richardson starts with the split Texas electric model: Oncor delivers the power and sets service capacity and lead time, while the owner separately contracts retail supply in the ERCOT market — so service sizing conversations with Oncor belong at schematic design, not at permit. The enforced set is the 2021 I-codes with NCTCOG regional amendments and the 2020 NEC, and the city requires a computer-generated energy compliance report in the submittal, which makes the 2021 IECC documentation a plan-check item rather than a close-out exercise. Trade contractors must also be city-registered before permits issue.",
    structural:
      "Richardson structural design is dominated by expansive Blackland Prairie clay: foundations follow the geotechnical report, typically drilled piers or post-tensioned systems that ride seasonal moisture movement, while the 2021 IBC wind provisions and North Texas hail exposure shape roof and envelope detailing. Seismic demand is low, so gravity, uplift, and soil movement control most designs, and the corridor's mature office and flex stock adds a steady stream of existing-structure evaluation and re-tenanting work under the existing building code.",
    civil:
      "Civil design in Richardson is redevelopment work in a built-out first-ring suburb: drainage ties into established systems draining toward Duck Creek and White Rock Creek, and the city's development standards govern paving, utilities, and site work. Because water and sewer are city utilities fed wholesale by the North Texas Municipal Water District, capacity and connection review sits inside city hall, while Oncor easements and service routes must be coordinated in parallel on corridor sites.",
    energy:
      "Energy compliance in Richardson is documented to the 2021 IECC, with the city requiring a computer-generated compliance report (COMcheck or equivalent) in the commercial submittal, and the Texas state energy code through SECO applying alongside. In zone 3A, with DFW averaging some 2,800 cooling degree days a year, the compliance margin is decided by cooling efficiency, envelope solar control, and lighting controls — and Oncor territory adds demand-charge economics that reward load management beyond the code minimum.",
  },
  faqs: [
    {
      q: "What building codes does Richardson, TX enforce?",
      a: "Richardson adopted the 2021 International Codes — including the 2021 IBC and 2021 IECC — with NCTCOG regional and local amendments on April 24, 2023, and enforces the 2020 National Electrical Code. Engineered plans must be sealed by a Texas PE with a letter stating compliance with the adopted editions.",
    },
    {
      q: "Who provides electric service in Richardson?",
      a: "Oncor Electric Delivery owns and maintains the poles, wires, and meters and builds new commercial services. Richardson is in Texas's deregulated market, so the energy supply itself comes from a retail electric provider the customer chooses — service capacity runs through Oncor, supply pricing through the retailer.",
    },
    {
      q: "Do contractors have to register with the City of Richardson?",
      a: "Yes. Every contractor must register with the city's Building Inspection Department before the city will issue them a permit — registration costs $100 and lasts one year, on top of any Texas state trade license the work requires.",
    },
  ],
  research: {
    lastVerified: "2026-11-27", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 45, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://www.cor.net/departments/building-inspection/residential/permit-types/new-single-family-homes"],
      codes: ["https://www.cor.net/Home/Components/News/News/7021/73?arch=1&npage=10"],
      amendments: ["https://www.cor.net/Home/Components/News/News/7021/73?arch=1&npage=10"],
      utilities: ["https://www.cor.net/our-city/new-resident-guide/service-activation"],
      climate: ["https://www.weather.gov/fwd/dfwannual"],
      market: ["https://themovegenie.com/texas/richardson/cost-of-living"],
    },
  },
};
