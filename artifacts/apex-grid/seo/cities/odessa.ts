import type { CityData } from "../types";

export const odessa: CityData = {
  slug: "odessa",
  name: "Odessa",
  stateSlug: "texas",
  county: "Ector County",
  ahj: {
    office: "City of Odessa Building Inspection Division",
    process:
      "Odessa commercial permits are applied for online through MyGovernment Online (mgoconnect.org) or in person at the Building Inspection Office, and applicants can follow plan review and inspection results through the same portal. The Building Inspection Division reviews the full construction set — building, electrical, plumbing, and mechanical — computes permit fees, verifies the project's TDLR registration with the state, verifies the asbestos survey certification on additions and renovations, and confirms receipt of certifications that the plans comply with the 2018 IECC before approving issuance. The Stormwater Department separately reviews every new project's site plan and erosion controls, and its requirements must be satisfied before the building permit issues.",
  },
  codes: {
    building: "2018 International Building Code, as adopted by the City of Odessa (with the 2018 IMC, IPC, IFGC, the 2021 International Fire Code, and the 2017 National Electrical Code per the city's published commercial submittal requirements)",
    energy: "2018 International Energy Conservation Code — the city requires certifications of 2018 IECC compliance plus energy code documentation and a commissioning plan in the commercial submittal; Texas state energy requirements through SECO also apply",
    amendments:
      "Odessa adopts its code set by city ordinance with local amendments — Ordinance No. 2022-37, for example, adopted the 2021 International Fire Code with an amended Chapter 5 of the Odessa City Code covering fire permit fees, reinspection fees, and operational permits. The city's mixed-edition set (2018 I-codes, 2021 fire code, 2017 NEC) is the standing trap: a package documented to a single model-code year will draw corrections, and Texas Accessibility Standards compliance through TDLR is verified by the city before issuance.",
  },
  utilities: {
    electric: "Oncor Electric Delivery — transmission and distribution in the ERCOT market; retail electricity is purchased from a competitive retail electric provider",
    notes:
      "Odessa sits in Oncor's West Texas service territory inside ERCOT: Oncor owns the wires and handles new services, capacity, and interconnections, while the building owner contracts separately with a retail electric provider for energy — both tracks must be started early on industrial-scale loads. Natural gas is Atmos Energy. Water and sewer are City of Odessa utilities supplied largely with raw water from the Colorado River Municipal Water District's Permian Basin reservoirs, so water availability and tap capacity are real design constraints in a desert market and are confirmed with the city at site selection.",
  },
  climateNotes:
    "ASHRAE/IECC climate zone 3B (hot-dry) in the Permian Basin of West Texas: extreme summer heat with design temperatures over 100°F, low humidity, high wind and dust exposure, and episodic hard freezes. Cooling load and equipment derating at temperature dominate mechanical design; seismic demand is low but oilfield-induced seismicity is monitored in the basin, and expansive desert soils vary sharply by site.",
  marketNotes:
    "Odessa is, with Midland, one of the two anchors of the Permian Basin oil and gas economy: drilling, completions, and oilfield services firms drive industrial, shop, yard, and office demand that rises and falls with the rig count. Medical Center Hospital is the region's major healthcare employer, Odessa College and the University of Texas Permian Basin anchor institutional work, and the I-20 corridor carries warehouse and logistics projects serving the basin — commercial volume here is cyclical and energy-priced like nowhere else in Texas.",
  narratives: {
    mep:
      "MEP design in Odessa is documented to the city's mixed-edition set — 2018 IMC, IPC, and IFGC with the 2017 NEC — and the Building Inspection Division reviews all trades in-house, verifying TDLR registration and the 2018 IECC compliance certification before issuance. In zone 3B, cooling equipment selection must be derated for design temperatures over 100°F and dust exposure, and electrical service planning splits in two: Oncor for delivery capacity and a retail electric provider for the energy contract, a sequencing step out-of-market teams routinely start too late.",
    structural:
      "Structural design in Odessa follows the 2018 IBC with West Texas drivers: high wind exposure across flat, open terrain, low seismic demand, and soils that swing between caliche, sand, and expansive clays across short distances — the geotechnical report, which the city's submittal checklist requires, effectively sets the foundation system. Industrial shop and yard buildings for oilfield services dominate the structural workload, and long-span metal building systems with crane loads are the recurring local type.",
    civil:
      "Civil design in Odessa runs through two city gates: the Building Inspection Division's site and civil review, and the Stormwater Department, which reviews every new project's site plan, stormwater pollution prevention plan, and erosion controls and must clear its requirements before the building permit issues. Water supply is the strategic constraint — city water comes largely from Colorado River Municipal Water District reservoirs — so tap capacity and any process-water demand should be confirmed with the city before the site plan is finalized.",
    energy:
      "Energy compliance in Odessa is documented to the 2018 IECC: the city requires a certification that the plans comply with the 2018 IECC plus energy code documentation and a commissioning plan in the commercial submittal package, and Texas state energy requirements administered through SECO sit behind the local set. In hot-dry zone 3B the compliance margin is won on cooling efficiency at extreme design temperatures, envelope solar control, and lighting — and Oncor demand charges make peak-load shaving worth modeling beyond the code minimum.",
  },
  faqs: [
    {
      q: "What building codes does Odessa, TX enforce?",
      a: "A mixed-edition set published in the city's commercial submittal packets: the 2018 IBC, IMC, IPC, IFGC, and IECC, the 2021 International Fire Code (adopted by Ordinance No. 2022-37 with local amendments), and the 2017 National Electrical Code, plus City of Odessa ordinances and the Texas Accessibility Standards.",
    },
    {
      q: "How do I apply for a commercial permit in Odessa?",
      a: "Online through MyGovernment Online (mgoconnect.org) or in person at the Building Inspection Office. The Building Inspection Division reviews all trades, verifies TDLR registration and the asbestos survey certification where applicable, and the Stormwater Department must clear its site and erosion-control review before the permit issues.",
    },
    {
      q: "Who provides electric service in Odessa?",
      a: "Oncor Electric Delivery owns the transmission and distribution system in the ERCOT market — it handles new services and interconnections — while energy itself is bought from a competitive retail electric provider of the owner's choice. Natural gas is Atmos Energy, and water and sewer are City of Odessa utilities supplied largely by the Colorado River Municipal Water District.",
    },
  ],
  research: {
    lastVerified: "2026-11-27", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 44, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://tx-odessa.civicplus.com/DocumentCenter/View/18186/Commercial-New-Construction-and-Addition-Information-Packet"],
      codes: ["https://tx-odessa.civicplus.com/DocumentCenter/View/18186/Commercial-New-Construction-and-Addition-Information-Packet"],
      amendments: ["https://ecode360.com/OD6428/laws/LF1665795.pdf"],
      utilities: ["https://tx-odessa.civicplus.com/DocumentCenter/View/18187/Commercial-Renovations-Etc-Information-Packet"],
      climate: ["https://tx-odessa.civicplus.com/DocumentCenter/View/18186/Commercial-New-Construction-and-Addition-Information-Packet"],
      market: ["https://tx-odessa.civicplus.com/DocumentCenter/View/18187/Commercial-Renovations-Etc-Information-Packet"],
    },
  },
};
