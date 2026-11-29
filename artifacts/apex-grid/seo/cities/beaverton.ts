import type { CityData } from "../types";

export const beaverton: CityData = {
  slug: "beaverton",
  name: "Beaverton",
  stateSlug: "oregon",
  county: "Washington County",
  ahj: {
    office: "City of Beaverton Community Development Department — Building Division, The Beaverton Building, 12725 SW Millikan Way, 4th Floor",
    process:
      "All Beaverton Building Division applications are processed electronically through the Beaverton Electronic Permitting System (BEPS), which takes applications, payments, and inspection requests; applications are checked for completeness within about 24 hours, and commercial projects needing plan review include a signed Tri-County Application Checklist. Commercial plan review runs concurrently across departments — building code, structural, fire and life safety, energy, and accessibility — with fire review coordinated through Tualatin Valley Fire & Rescue. The permit counter on the 4th floor of The Beaverton Building at 12725 SW Millikan Way is open Monday through Thursday; parcels in unincorporated Washington County permit through the county instead, under the same state codes but a different system.",
  },
  codes: {
    building: "2025 Oregon Structural Specialty Code (OSSC) — based on the 2024 IBC with Oregon amendments; administrative provisions mandatory October 1, 2025 and construction provisions mandatory April 1, 2026 (2022 OSSC, based on the 2021 IBC, before)",
    energy: "2025 Oregon Energy Efficiency Specialty Code (OEESC) — Oregon's statewide commercial energy code, adopted with the 2025 state code package",
    amendments:
      "Oregon law (ORS Chapter 455) makes the building codes statewide specialty codes: Beaverton's own adopted-codes sheet states the city adopts the State of Oregon building codes without local amendments, and no Oregon city may write different technical code provisions. The local layer is land use — the Beaverton Development Code, design review in Beaverton Central and the downtown districts, and system development charges. The city's published design criteria include Seismic Design Category D and a 12-inch frost depth.",
  },
  utilities: {
    electric: "Portland General Electric (PGE)",
    notes:
      "Portland General Electric provides electric service across Beaverton, and the Silicon Forest's large commercial and light-industrial loads — cleanrooms, labs, and data-support facilities — make PGE capacity and service-timeline coordination an early design step rather than a permit-stage errand. Water comes from the City of Beaverton system supplied through the regional Joint Water Commission, and sanitary sewer and stormwater run through Clean Water Services, the county-wide utility whose development standards apply alongside the city's on every site plan.",
  },
  climateNotes:
    "IECC Climate Zone 4C (marine) in the Tualatin Valley west of Portland: mild wet winters, dry warm summers, minimal snow, and Seismic Design Category D from the Cascadia subduction zone and local faults. Rain management — not temperature extremes — drives envelope and site design, and seismic detailing governs structural systems throughout.",
  marketNotes:
    "Beaverton is a core Silicon Forest city: Nike's World Headquarters campus is the dominant private employer and a continuous construction client, Tektronix anchors the legacy tech base, and Reser's Fine Foods is headquartered here, with Intel's Hillsboro campuses minutes away driving supplier, lab, and office demand. Beaverton Central and the Round redevelopment, a growing downtown restaurant and mixed-use district, and Washington County's steady housing growth sustain commercial, tenant-improvement, and multifamily work.",
  narratives: {
    mep:
      "MEP design in Beaverton is documented to Oregon's statewide specialty codes — the 2025 OSSC package with the 2025 Oregon Energy Efficiency Specialty Code for commercial energy — and filed electronically through BEPS, where commercial plan review runs concurrently across building, fire, energy, and accessibility reviewers. Portland General Electric is the utility, and the Silicon Forest workload — Nike campus projects, Tektronix and supplier labs, cleanroom and data-support space — brings process loads and redundancy requirements well beyond base commercial design. In Climate Zone 4C, ventilation and moisture control outweigh peak heating and cooling.",
    structural:
      "Structural design in Beaverton follows the 2025 Oregon Structural Specialty Code (based on the 2024 IBC) with Seismic Design Category D as the governing fact: Cascadia subduction and crustal-fault demands drive lateral systems, nonstructural bracing, and detailing on every commercial project, while frost depth is only 12 inches and snow is a minor load. The workload mixes campus-scale corporate construction, tilt-up and lab buildings in the tech corridor, and seismic evaluation and retrofit of the region's older unreinforced and non-ductile stock.",
    civil:
      "Civil design in Beaverton is stormwater design under Clean Water Services standards: the county-wide utility's water-quality and detention requirements apply on top of city review, and Tualatin Valley rainfall makes erosion control and treatment facilities the center of every site plan. Water service is the city's, supplied through the Joint Water Commission, and land-use approvals under the Beaverton Development Code — especially design review in Beaverton Central — sequence ahead of the building permit through the same Community Development Department.",
    energy:
      "Energy compliance in Beaverton is documented to the 2025 Oregon Energy Efficiency Specialty Code, Oregon's statewide commercial energy code, in Climate Zone 4C — a mild marine climate where the compliance margin is earned on envelope air sealing, ventilation energy recovery, and lighting controls rather than extreme insulation or cooling plant. Because Oregon bars local code amendments, the target is uniform statewide; the Beaverton-specific work is fitting the energy submittal into the concurrent BEPS review, where the energy reviewer comments alongside fire and structural.",
  },
  faqs: [
    {
      q: "What building code does Beaverton, OR enforce?",
      a: "The 2025 Oregon Structural Specialty Code, based on the 2024 IBC with Oregon amendments — construction provisions mandatory April 1, 2026 — plus the 2025 Oregon Energy Efficiency Specialty Code. Oregon codes are statewide under ORS Chapter 455, and Beaverton adopts them without local amendments.",
    },
    {
      q: "How are building permits filed in Beaverton, OR?",
      a: "Electronically, through the Beaverton Electronic Permitting System (BEPS) — the Building Division at 12725 SW Millikan Way processes all applications online, checks completeness within about 24 hours, and runs commercial plan review concurrently across departments. Fire review coordinates with Tualatin Valley Fire & Rescue.",
    },
    {
      q: "Who provides electric and water service in Beaverton, OR?",
      a: "Portland General Electric provides electricity. Water is provided by the City of Beaverton, supplied regionally through the Joint Water Commission, and sewer and stormwater services run through Clean Water Services, the Washington County utility.",
    },
  ],
  research: {
    lastVerified: "2026-11-28", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 52, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://www.instapreview.co/or/beaverton-building-code-review"],
      codes: ["https://www.oregon.gov/bcd/epermitting/howto/pages/index.aspx"],
      amendments: ["https://www.instapreview.co/or/beaverton-building-code-review"],
      utilities: ["https://portlandgeneral.com"],
      climate: ["https://www.instapreview.co/or/beaverton-building-code-review"],
      market: ["https://modernnw.com/commercial-construction-beaverton-or/"],
    },
  },
};
