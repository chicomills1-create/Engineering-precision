import type { CityData } from "../types";

export const avondale: CityData = {
  slug: "avondale",
  name: "Avondale",
  stateSlug: "arizona",
  county: "Maricopa County",
  ahj: {
    office: "City of Avondale Development Services Department — Building Services Division, 11465 W. Civic Center Drive, Avondale, AZ 85323",
    process:
      "Avondale takes permit applications online through its Accela Citizen Access portal (an account is required), with the Building Services Division (623-333-4000, open Monday through Thursday) handling plan review, permits, and inspection scheduling. The division publishes plan review checklists by project type — including a soils-report requirement for construction containing livable area — and the city's adopted 2024 code amendments govern submittal content for projects under the current code cycle.",
  },
  codes: {
    building: "2024 International Building Code with City of Avondale local amendments (2024 I-code family and 2023 NEC, effective January 1, 2026; 2018 editions with the 2017 NEC previously)",
    energy: "2024 International Energy Conservation Code with City of Avondale local amendments",
    amendments:
      "Avondale's December 1, 2025 amendment package modifies the 2024 I-codes and the 2023 NEC for local conditions — adopted IBC appendices include C, H, I, K, and N, flood-hazard modifications route through the city floodplain manager, and the amended residential provisions set the city's permit-exemption list (finish work and fences up to 6 feet exempt; re-roofs are not). The city's Single Family Residential Design Manual (2018) is also evaluated during design review for single-family development.",
  },
  utilities: {
    electric: "Arizona Public Service (APS) and Salt River Project (SRP) — electric service splits by address across Avondale (natural gas from Southwest Gas)",
    notes:
      "Electric service in Avondale splits between APS and SRP depending on the address, so the serving utility must be confirmed parcel by parcel before service design — a quirk the city's own engineering standards flag. Solar interconnection follows the serving utility's process (APS publishes an export rate for new applications, held for 10 years). The City of Avondale is the water provider inside its service area and holds a 100-year Designation of Assured Water Supply from the Arizona Department of Water Resources, which settles the water question early for most projects.",
  },
  climateNotes:
    "IECC climate zone 2B (hot-dry) in the west Salt River Valley: extreme summer heat with design temperatures around 110°F makes cooling the dominant load, monsoon storms deliver intense short-duration rainfall, and rainfall is scarce the rest of the year. Seismic Design Category B, minimal snow, and west-valley soils with expansive and collapsible pockets round out the design criteria.",
  marketNotes:
    "Avondale is a fast-growing Southwest Valley city on I-10: the Avondale Auto Mall, Phoenix Raceway (NASCAR) in the Estrella foothills south of the city, and logistics and manufacturing growth along the I-10 and Loop 202 South Mountain corridors anchor commercial demand. Estrella Mountain Ranch and other master-planned growth, plus Banner Estrella and Abrazo medical campuses nearby in Phoenix and Goodyear, sustain steady retail, medical, and tenant work.",
  narratives: {
    mep:
      "MEP design in Avondale is documented to the 2024 I-codes with the 2023 NEC for projects under the code cycle effective January 1, 2026, filed through the city's Accela Citizen Access portal with the Building Services Division. The first MEP question is the utility split: APS and SRP divide electric service by address, with different interconnection and service processes. In climate zone 2B the mechanical design is an extreme-heat problem — 110°F-class design days, rooftop derating, and summer demand management decide margins for the I-10 corridor's logistics, auto retail, and medical product.",
    structural:
      "Structural design in Avondale follows the 2024 IBC with city amendments: Seismic Design Category B, roughly 115 mph ultimate wind for typical Risk Category II buildings, negligible snow, and west-valley soils where expansive and collapsible pockets make the geotechnical report controlling — the city requires a soils report for construction containing livable area. The workload is tilt-up logistics and manufacturing product along I-10 and Loop 202, auto-mall retail, and structural support for master-planned commercial centers.",
    civil:
      "Civil design in Avondale starts from a settled water answer — the city is the water provider in its service area under a 100-year assured supply designation — then turns to desert drainage: the Agua Fria River corridor, dry washes, and monsoon flash flows shape grading and retention under city and Maricopa County standards. Electric service is the split question, with APS and SRP territories crossing the city, so utility coordination begins with an address-level territory check before site electrical design.",
    energy:
      "Energy compliance in Avondale is documented to the 2024 IECC with city amendments, which include a dedicated local amendment section for the energy code. In zone 2B the model is won or lost on cooling efficiency, envelope solar control, and duct location, and the serving utility — APS or SRP by address — sets the demand and export economics that reward load shifting and right-sized equipment. The January 1, 2026 transition means phased master-planned projects can straddle the 2018 and 2024 energy codes by submittal date.",
  },
  faqs: [
    {
      q: "What building codes does Avondale, AZ enforce?",
      a: "Effective January 1, 2026, the 2024 International Codes — IBC, IRC, IEBC, IMC, IPC, IFGC, IECC, IPMC and ISPSC — with the 2023 National Electrical Code and City of Avondale local amendments dated December 1, 2025. The prior cycle was the 2018 I-codes with the 2017 NEC.",
    },
    {
      q: "How are building permits filed in Avondale, AZ?",
      a: "Online through the city's Accela Citizen Access portal; the Building Services Division at 11465 W. Civic Center Drive (623-333-4000) handles plan review and inspections. City checklists require a soils report for construction containing livable area.",
    },
    {
      q: "Who provides electric and water service in Avondale, AZ?",
      a: "Electricity splits by address between Arizona Public Service (APS) and Salt River Project (SRP), with natural gas from Southwest Gas. The City of Avondale provides water inside its service area and holds a 100-year assured water supply designation.",
    },
  ],
  research: {
    lastVerified: "2026-11-28", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 58, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://www.avondaleaz.gov/government/departments/development-services/building-division"],
      codes: ["https://www.avondaleaz.gov/government/departments/development-services/building-division"],
      amendments: ["https://avondaleaz.b-cdn.net/app/uploads/2026/04/Building-Code-Adoption-Final.pdf"],
      utilities: ["https://www.aps.com", "https://www.srpnet.com", "https://www.avondaleaz.gov"],
      climate: ["https://www.weather.gov/psr/"],
      market: ["https://www.avondaleaz.gov"],
    },
  },
};
