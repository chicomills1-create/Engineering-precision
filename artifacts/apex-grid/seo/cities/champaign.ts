import type { CityData } from "../types";

export const champaign: CityData = {
  slug: "champaign",
  name: "Champaign",
  stateSlug: "illinois",
  county: "Champaign County",
  ahj: {
    office: "City of Champaign Building Safety Division, Planning & Development Department, Champaign City Building, 102 N. Neil Street, Champaign, IL 61820",
    process:
      "Champaign moved permitting to an online portal (OpenGov) on January 1, 2025 — applications, plan uploads, fees, and inspection requests all run through it, with a dedicated plan review module for commercial building permits submitted on or after March 16, 2026. The city's signature efficiency is concurrent review: commercial and multi-family permits are processed simultaneously by three city departments rather than sequentially. The Building Safety Division (217-403-8700) enforces the codes from the Champaign City Building; work in the public right-of-way additionally needs Engineering Division permits, and the University of Illinois permits its own construction separately through the state.",
  },
  codes: {
    building: "2021 International Building Code with City of Champaign amendments (2021 International Codes adopted January 9, 2024, applicable to projects submitted on or after February 1, 2024; 2020 NEC and 2014 Illinois Plumbing Code with city amendments)",
    energy: "2024 Illinois Energy Conservation Code, effective November 30, 2025 (statewide code based on the 2021 IECC / ASHRAE 90.1 framework with Illinois amendments)",
    amendments:
      "Champaign is a home-rule city with a full local amendment set for each adopted code — published amendment documents accompany the 2021 IBC, IEBC, IRC, IMC, IFGC, IFC, and ISPSC, the 2020 NEC, and the 2014 Illinois Plumbing Code. Three Illinois codes apply statewide on top of the local set: the Illinois Energy Conservation Code (now the 2024 edition), the Illinois Plumbing Code, and the 2018 Illinois Accessibility Code. Since January 1, 2025, Illinois law (Public Act 103-0510) also sets statewide baseline editions for structural codes that local codes must meet or exceed.",
  },
  utilities: {
    electric: "Ameren Illinois — electric and natural gas service across Champaign",
    notes:
      "Ameren Illinois is the dual utility in Champaign for both electricity and natural gas, and it also runs the state's major energy-efficiency program — the city itself points applicants to the Ameren Illinois Energy Efficiency Program, which materially affects retrofit and new-construction economics for commercial projects. Water is provided by Illinois American Water. University of Illinois growth loads around Campustown and the Research Park make early Ameren service conversations standard for larger projects.",
  },
  climateNotes:
    "IECC climate zone 5A (cool-humid) on the flat central Illinois prairie: cold winters with design temperatures near 0°F, ground snow loads around 20–25 psf, hot humid summers, and high design wind speeds with tornado exposure across open terrain. A frost depth of about 42 inches and flat, poorly drained prairie soils (the city sits between the Boneyard Creek and Embarras headwaters) shape foundation and drainage design.",
  marketNotes:
    "Champaign's market is the University of Illinois Urbana-Champaign — one of the largest public universities in the country — whose enrollment growth drives Campustown high-rise student housing, Research Park tech offices (home to Fortune 500 innovation centers), and institutional construction. Carle Foundation Hospital and OSF Heart of Mary Medical Center anchor medical work, downtown Champaign and the I-57/I-74 interchange corridors add retail and logistics, and the twin-city dynamic with Urbana shapes regional demand.",
  narratives: {
    mep:
      "MEP design in Champaign is documented to the 2021 International Codes with city amendments — 2021 IMC and IFGC, 2020 NEC, and the 2014 Illinois Plumbing Code — filed through the OpenGov portal with concurrent review by three city departments, a genuinely faster structure than sequential review. Ameren Illinois supplies both power and gas and runs the efficiency program the city itself promotes to applicants. In zone 5A the mechanical design spans near-0°F winter design temperatures and humid prairie summers, and the workload is Campustown student housing, Research Park offices, and hospital work where ventilation and redundancy dominate.",
    structural:
      "Structural design in Champaign follows the 2021 IBC with city amendments: 20–25 psf ground snow, high prairie design wind speeds with tornado exposure, a 42-inch frost depth, and low seismic category. Flat prairie soils with high water tables make the geotechnical report and foundation drainage the controlling documents. The structural workload is mid- and high-rise student housing in Campustown — where podium and cold-formed and concrete systems compete — Research Park office product, and hospital expansions for Carle and OSF.",
    civil:
      "Civil design in Champaign is flat-prairie civil engineering: Boneyard Creek runs through Campustown and downtown, stormwater detention is mandatory in practice because the terrain offers almost no natural gradient, and the city's Engineering Division permits right-of-way work separately from the building permit. Illinois American Water provides water and the Urbana-Champaign Sanitary District provides sewer across the twin cities — a regional district, not the city — so sewer capacity sign-off is an outside-agency step in the civil sequence.",
    energy:
      "Energy compliance in Champaign is documented to the 2024 Illinois Energy Conservation Code, effective November 30, 2025 — the statewide code applies in Champaign regardless of the city's local code set, documented typically through COMcheck or the ASHRAE 90.1 path. In zone 5A the margin is decided by envelope and air-sealing performance against near-0°F design temperatures, and Ameren Illinois's efficiency incentives stack on top of code compliance for the university-driven housing and office market, frequently pulling projects beyond the prescriptive minimum.",
  },
  faqs: [
    {
      q: "What building codes does Champaign, IL enforce?",
      a: "The 2021 International Codes with City of Champaign amendments (adopted January 9, 2024, for projects submitted on or after February 1, 2024), plus the 2020 NEC, the 2014 Illinois Plumbing Code with city amendments, the 2018 Illinois Accessibility Code, and the statewide 2024 Illinois Energy Conservation Code effective November 30, 2025.",
    },
    {
      q: "How are building permits filed in Champaign, IL?",
      a: "Online through the city's OpenGov portal (in use since January 1, 2025), administered by the Building Safety Division at 102 N. Neil Street (217-403-8700). Commercial and multi-family permits are reviewed simultaneously by three city departments to shorten the process; right-of-way work needs separate Engineering Division permits.",
    },
    {
      q: "Who provides electric, gas, and water service in Champaign, IL?",
      a: "Ameren Illinois provides both electricity and natural gas and runs the state energy-efficiency program. Illinois American Water provides water, and sewer service is provided regionally by the Urbana-Champaign Sanitary District.",
    },
  ],
  research: {
    lastVerified: "2026-11-28", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 60, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://champaignil.gov/fire/building-safety/building-codes-and-amendments/"],
      codes: ["https://champaignil.gov/fire/building-safety/building-codes-and-amendments/"],
      amendments: ["https://champaignil.gov/?p=2742"],
      utilities: ["https://www.ameren.com/illinois", "https://champaignil.gov"],
      climate: ["https://www.weather.gov/ilx/"],
      market: ["https://champaignil.gov"],
    },
  },
};
