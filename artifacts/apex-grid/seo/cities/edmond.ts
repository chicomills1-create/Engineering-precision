import type { CityData } from "../types";

export const edmond: CityData = {
  slug: "edmond",
  name: "Edmond",
  stateSlug: "oklahoma",
  county: "Oklahoma County",
  ahj: {
    office: "City of Edmond Building & Fire Code Services, 22 East Main Street",
    process:
      "Edmond combines building and fire code review in one department: Building & Fire Code Services at 22 East Main Street handles plan review (checking zoning and city ordinances alongside the construction codes), permits, inspections, and fire protection review under one roof. Every permit request goes through the city's online portal at permits.edmondok.gov as PDF files, and the plan review fee is paid when the application is made rather than at issuance. The office keeps long hours — 7:30 a.m. to 5:30 p.m. Monday through Thursday — and because Edmond runs its own municipal electric utility, service connection and metering on a new building are arranged with the city in parallel with the building permit, not after it.",
  },
  codes: {
    building: "2024 International Building Code as adopted by the Oklahoma Uniform Building Code Commission with Oklahoma amendments, in effect since September 14, 2026 (2018 IBC before that date), with City of Edmond amendments above the state minimum",
    energy: "International Energy Conservation Code as adopted statewide by the Oklahoma Uniform Building Code Commission with Oklahoma amendments (2024 edition package effective September 14, 2026)",
    amendments:
      "Oklahoma sets statewide minimum codes through the Uniform Building Code Commission, and cities enforce them and may strengthen them through the commission's procedure — Edmond's layer is its own amendments above the state floor, its contractor registration and city licensing for building contractors, its zoning and platting requirements, and its municipal utility rules. Edmond's electrical code has been locally specific: the city adopted the 2020 NEC by ordinance for electrical installations, with utility-side work before the service point under IEEE C2 instead. Unpermitted work carries a penalty of three times the permit cost.",
  },
  utilities: {
    electric: "Edmond Electric — the City of Edmond's municipal electric utility",
    notes:
      "Edmond Electric is one of fewer than ten municipally owned electric utilities in Oklahoma, buying wholesale power through the Oklahoma Municipal Power Authority (OMPA) — so new services, metering, and capacity requests are city transactions coordinated alongside the building permit, and the city requires improvements using utilities to connect to Edmond Electric and Edmond Water Resources. The city also provides water and wastewater service. The University of Central Oklahoma sources 100 percent wind power through its Edmond Electric partnership, a precedent commercial customers can follow through the utility's green power program.",
  },
  climateNotes:
    "IECC Climate Zone 3A (warm-humid) on the central Oklahoma plains: hot humid summers, mild-to-cold winters, and the country's most demanding severe-weather profile — tornadoes, large hail, and high straight-line winds. Wind design, storm shelter requirements for schools and assembly uses, and hail-resistant roofing are routine design topics; the city sits in the core of Tornado Alley.",
  marketNotes:
    "Edmond is Oklahoma City's affluent northern suburb and one of Oklahoma's fastest-growing cities, anchored by the University of Central Oklahoma — one of the state's largest universities — and INTEGRIS Health Edmond. Pelco Products, the traffic-signal equipment manufacturer, is headquartered here, and the city sustains deep retail corridors along Broadway Extension and Second Street, medical and professional office growth, and premium residential development that feeds neighborhood commercial work. Public school construction for Edmond Public Schools, among the state's top districts, is a steady institutional pipeline.",
  narratives: {
    mep:
      "MEP design in Edmond is documented to the Oklahoma-adopted I-codes with Edmond's amendments, filed as PDFs through the permits.edmondok.gov portal to Building & Fire Code Services at 22 East Main Street, with the plan review fee paid at application. The distinctive coordination is the utility: Edmond Electric is the city's own municipal utility, so service, metering, and capacity are arranged with the city in parallel with the permit rather than through an investor-owned utility afterward. In Climate Zone 3A, cooling dominates the mechanical design, and tornado-safe-room and generator requirements shape electrical scope on schools and assembly buildings.",
    structural:
      "Structural design in Edmond follows the 2024 IBC as adopted by Oklahoma's Uniform Building Code Commission, in the heart of Tornado Alley: wind design is the governing lateral case, ICC 500 storm shelters are a standard scope item for schools and public assembly, and hail exposure drives roofing specification. Soils on the city's red-bed plains and shales can be expansive, making the geotechnical report a foundation-design driver. The workload is growth product — retail along Broadway and Second Street, medical office, UCO campus work, and school construction for Edmond Public Schools.",
    civil:
      "Civil design in Edmond runs through the same city hall ecosystem as the permit: platting and zoning under the city's development standards, Edmond Water Resources for water and wastewater taps, and Edmond Electric for dry-utility coordination — a genuinely one-stop municipal picture. Intense convective rainfall on flat plains sites makes detention and drainage design the center of most site plans, and tornado-season construction sequencing is a practical scheduling input. Corridor commercial along Broadway Extension and the I-35 frontage carries the bulk of private civil work.",
    energy:
      "Energy compliance in Edmond is documented to the IECC as adopted statewide by the Oklahoma Uniform Building Code Commission with Oklahoma amendments, in Climate Zone 3A, where cooling efficiency and envelope solar control carry the model through long hot summers. The September 14, 2026 statewide move to the 2024 code package makes the application date the fact that fixes the governing energy edition — a live trap for projects designed under the 2018 package. Edmond Electric's wind-power program also gives commercial projects a documented renewable procurement path alongside code compliance.",
  },
  faqs: [
    {
      q: "What building code does Edmond, OK enforce?",
      a: "The statewide minimum codes adopted by the Oklahoma Uniform Building Code Commission — the 2024 I-code editions with Oklahoma amendments since September 14, 2026 (the 2018 editions applied before) — plus City of Edmond amendments above the state minimum. Electrical work has its own local adoption: the city adopted the 2020 NEC by ordinance.",
    },
    {
      q: "How are building permits filed in Edmond, OK?",
      a: "Online through permits.edmondok.gov, submitting PDF files to Building & Fire Code Services at 22 East Main Street, with the plan review fee paid at application. The department combines building plan review, permits, inspections, and fire protection review in one office.",
    },
    {
      q: "Who provides electric service in Edmond, OK?",
      a: "Edmond Electric — the city's own municipal electric utility, one of fewer than ten in Oklahoma, buying wholesale power through the Oklahoma Municipal Power Authority. The City of Edmond also provides water and wastewater service, so utility connections are coordinated with the city alongside the building permit.",
    },
  ],
  research: {
    lastVerified: "2026-11-28", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 49, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://alliancepermitting.com/guides/oklahoma/edmond-building-permit"],
      codes: ["https://alliancepermitting.com/guides/oklahoma/edmond-building-permit"],
      amendments: ["https://cityrulelookup.com/cities/edmond-ok/building-safety"],
      utilities: ["https://www.edmondok.gov/DocumentCenter/View/9974/Do-You-Need-A-Building-Permit"],
      climate: ["https://alliancepermitting.com/guides/oklahoma/edmond-building-permit"],
      market: ["https://alliancepermitting.com/guides/oklahoma/edmond-building-permit"],
    },
  },
};
