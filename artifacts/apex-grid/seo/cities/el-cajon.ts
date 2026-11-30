import type { CityData } from "../types";

export const elCajon: CityData = {
  slug: "el-cajon",
  name: "El Cajon",
  stateSlug: "california",
  county: "San Diego County",
  ahj: {
    office: "City of El Cajon Community Development Department \u2014 Building and Fire Safety Division, 200 Civic Center Way, El Cajon, CA 92020",
    process: "El Cajon's Building and Fire Safety Division \u2014 a combined building and fire review shop \u2014 takes applications through PACO, the city's Project Assistance Center Online on Tyler EnerGov, and invoices the plan check fee within one to two business days before review begins. As-built and unpermitted work is plan checked against current codes, and where concealed work cannot be inspected the city requires stamped certification from a California registered civil engineer or architect. Eligible rooftop solar can use the city's SolarAPP+ automated path.",
  },
  codes: {
    building: "2025 California Building Code (Title 24, Part 2) with City of El Cajon local amendments, Municipal Code Chapter 15.04 (Ordinance 5158, adopted October 28, 2025; 2025 Title 24 editions effective January 1, 2026)",
    energy: "2025 California Energy Code (Title 24, Part 6) with the 2025 CALGreen (including Appendix Chapters A4 and A5) as adopted by the City of El Cajon",
    amendments: "El Cajon adopted the full 2025 California Building Standards Code in Municipal Code Title 15 (Ordinances 5158\u20135163, October 28, 2025), amending CBC Section 105.2 accessory-structure exemptions and adding a satellite-dish exemption, and adopting CALGreen with Appendix Chapters A4 and A5 rather than the base chapters alone. Residential amendments are limited \u2014 appeals, the Table R301.2 climatic design criteria and a wood-shake prohibition \u2014 and the city's large mobile home park inventory is split between city and state Title 25 jurisdiction.",
  },
  utilities: {
    electric: "San Diego Gas & Electric (SDG&E) \u2014 electric and natural gas service across El Cajon",
    notes: "San Diego Gas & Electric provides both electricity and natural gas in El Cajon, so service upgrades, meter work and solar-plus-storage interconnection all run through SDG&E \u2014 whose time-of-use rates and demand charges strongly shape commercial operating costs in this hot inland valley. Helix Water District supplies water to most of the city while the City of El Cajon provides sewer service, so water capacity and sewer capacity are confirmed with two different agencies on larger projects.",
  },
  climateNotes: "IECC climate zone 3B (warm-dry; California Title 24 climate zone 10) in an inland San Diego County valley: hot summers regularly above 100\u00b0F make cooling the dominant load, winters are mild, and the surrounding hills carry fire hazard severity zones. Seismic Design Category D applies near regional fault systems; rainfall is low but intense winter storms drive drainage design.",
  marketNotes: "El Cajon's market centers on the Fletcher Parkway and Main Street commercial corridors, Parkway Plaza retail, a large stock of older multifamily and mobile home parks, and light industrial space serving East County. Grossmont College and Cuyamaca College sit just outside the city in Rancho San Diego, Sharp Grossmont Hospital anchors regional medical demand nearby, and Sycuan Casino Resort east of the city drives hospitality and services work.",
  narratives: {
    mep: "MEP design in El Cajon is documented to the 2025 Title 24 family the city adopted in Title 15 and filed through PACO (EnerGov) with the combined Building and Fire Safety Division, which invoices plan check before review begins. SDG&E supplies both power and gas, and in hot zone 3B/Title 24 zone 10 the mechanical design is a peak-cooling problem: SDG&E time-of-use and demand charges, rooftop equipment performance at 100\u00b0F-plus design days, and the 2025 Energy Code's controls requirements decide both compliance and operating cost.",
    structural: "Structural design in El Cajon follows the 2025 California Building Code with Title 15 amendments in Seismic Design Category D. The city's housing and commercial stock is largely older wood-frame and masonry, so seismic evaluation of existing buildings, the local wood-shake prohibition, and fire-hazard-zone construction on the hillside edges recur constantly. New work concentrates along Fletcher Parkway and the industrial districts, where tilt-up and wood-frame multifamily are detailed for seismic loads with negligible snow.",
    civil: "Civil design in El Cajon must split its utility homework: Helix Water District for water capacity, the City for sewer, and SDG&E for dry utilities \u2014 three agencies before site design can close. The valley floor drains toward Forrester Creek and the San Diego River system, so stormwater quality and detention under San Diego County regional standards shape grading, and the Downtown Specific Plan (Specific Plan 182) layers its own frontage and site standards on the Main Street corridor.",
    energy: "Energy compliance in El Cajon is documented to the 2025 California Energy Code, with CALGreen adopted including Appendix Chapters A4 and A5 \u2014 a broader local adoption than the base code alone. In this hot inland valley the model turns on cooling efficiency, duct design and solar control, and SDG&E's rate structure rewards load shifting. Projects permitted across the January 1, 2026 transition must confirm whether the 2022 or 2025 Title 24 cycle governs, because the submittal date fixes the edition.",
  },
  faqs: [
    {
      q: "What building codes does El Cajon, CA enforce?",
      a: "El Cajon adopted the 2025 California Building Standards Code \u2014 including the 2025 California Building Code under Ordinance 5158 (Municipal Code Chapter 15.04) \u2014 effective January 1, 2026, with local amendments in Title 15. Its CALGreen adoption includes Appendix Chapters A4 and A5.",
    },
    {
      q: "How are building permits filed in El Cajon, CA?",
      a: "Through PACO, the city's Project Assistance Center Online (Tyler EnerGov); the Building and Fire Safety Division invoices the plan check fee within one to two business days before review starts. Unpermitted as-built work is checked against current codes, and eligible rooftop solar can be permitted instantly through SolarAPP+.",
    },
    {
      q: "Who provides electric, gas and water service in El Cajon, CA?",
      a: "San Diego Gas & Electric provides electricity and natural gas. Helix Water District supplies water to most of the city, and the City of El Cajon provides sewer service.",
    },
  ],
  research: {
    lastVerified: "2026-11-28", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 50, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://ecode360.com/44371944"],
      codes: ["https://ecode360.com/44371944"],
      amendments: ["https://cityrulelookup.com/cities/el-cajon-ca/building-safety"],
      utilities: ["https://www.sdge.com"],
      climate: ["https://www.weather.gov/sgx/"],
      market: ["https://www.elcajon.gov"],
    },
  },
};
