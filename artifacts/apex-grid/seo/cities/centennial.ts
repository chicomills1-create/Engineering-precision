import type { CityData } from "../types";

export const centennial: CityData = {
  slug: "centennial",
  name: "Centennial",
  stateSlug: "colorado",
  county: "Arapahoe County",
  ahj: {
    office: "City of Centennial Building Division, Centennial Civic Center, 13133 E. Arapahoe Road, Centennial, CO 80112",
    process:
      "Centennial's Building Division handles permits, inspections, and contractor licensing, with both permit and license applications filed online through the city's Self-Service Portal. The city publishes building permit review times of roughly 5 to 20 business days, and permits stay active for 180 days. Fire code review is separate: South Metro Fire Rescue enforces the 2021 International Fire Code in Centennial and requires its own application, so commercial projects run city plan check and fire district review as parallel tracks that must both clear before issuance.",
  },
  codes: {
    building: "2021 International Building Code with City of Centennial amendments (Ordinance 2023-O-06, adopting the 2021 I-code family)",
    energy: "2018 International Energy Conservation Code as adopted by Ordinance 2023-O-06 (with the city's 2021 I-code package)",
    amendments:
      "Centennial Ordinance 2023-O-06 adopted the 2021 IBC, IRC, IMC, IFGC, IPC, IFC, IEBC, and ISPSC while expressly keeping the energy code on the 2018 IECC — a split adoption that design teams miss when they assume the whole package is 2021. The city has also adopted the 2025 Colorado Wildfire Resiliency Code for parcels in mapped wildfire areas, and South Metro Fire Rescue's separate fire code amendments apply on top of the city's building amendments. Most of Centennial lies in Arapahoe County, with a southern tier in Douglas County where county standards can also touch site work.",
  },
  utilities: {
    electric: "Xcel Energy",
    notes:
      "Xcel Energy supplies electricity and natural gas across most of Centennial, so service sizing, transformer placement, and EV-ready requirements under Colorado's electric-ready code run through Xcel's application process. Water is split among several districts — most of the city is served by the Centennial Water and Sanitation District (Highlands Ranch system connections in the south) and other local districts including Arapahoe County Water and Wastewater Authority in the east — so the water provider must be confirmed by address before civil design. Xcel time-of-use and demand rates shape rooftop solar and load management economics for the city's office parks.",
  },
  climateNotes:
    "IECC climate zone 5B (cool-dry) on the high plains at roughly 5,800 feet: ground snow loads, Front Range wind exposure, freeze-thaw cycles, and intense summer sun with large diurnal swings drive design. Altitude derates combustion appliances and cooling equipment, hail is a material roofing and glazing risk, and wildfire exposure affects the city's southern and eastern edges.",
  marketNotes:
    "Centennial is a south Denver metro employment suburb built around the Denver Tech Center and Inverness business parks just north and east of the city, Centennial Airport (the busiest general aviation reliever in Colorado, in unincorporated Arapahoe County adjacent to the city), and the Arapahoe Road and Smoky Hill retail corridors. Major employers and demand drivers include UnitedHealthcare, Comcast, Arrow Electronics' regional presence, and Greenwood Village/DTC spillover office, medical, and flex-industrial development along I-25.",
  narratives: {
    mep:
      "MEP design in Centennial is documented to the 2021 I-code family adopted by Ordinance 2023-O-06 — but with the energy code held at the 2018 IECC, a split adoption that must be reflected in the compliance documentation. Permits and contractor licenses are filed through the city's Self-Service Portal, while South Metro Fire Rescue runs a separate fire review track. Xcel Energy is the electric and gas utility, and at 5,800 feet altitude derating of cooling and combustion equipment, Xcel demand rates, and Colorado's electric- and solar-ready requirements shape the mechanical and electrical design for the DTC-area office and medical market.",
    structural:
      "Structural design in Centennial follows the 2021 IBC with city amendments: ground snow load and drifting at elevation, Front Range wind exposure, and expansive Front Range soils — bentonite-bearing formations that make the geotechnical report and foundation system (often drilled piers or structurally supported floors) the controlling decisions. Seismic Design Category B keeps lateral design wind-governed. The structural workload is office and flex-industrial work around the Tech Center and Centennial Airport, medical office, and retail along Arapahoe Road.",
    civil:
      "Civil design in Centennial begins with an address-level water question — Centennial Water and Sanitation District, Arapahoe County Water and Wastewater Authority, and several smaller districts split service across the city — then works within Arapahoe County and city drainage criteria in the Cherry Creek and Little Dry Creek watersheds. Expansive soils, detention requirements for the metro stormwater system, and CDOT access permitting on Arapahoe Road and Parker Road corridors shape most commercial site packages, and parcels near Centennial Airport add FAA height notification to the checklist.",
    energy:
      "Energy compliance in Centennial is documented to the 2018 IECC as expressly retained by Ordinance 2023-O-06, even though the rest of the adopted package is the 2021 I-codes — documenting to the wrong IECC edition is the common submittal error here. In zone 5B the prescriptive envelope values and altitude-adjusted equipment performance drive compliance, and Xcel Energy rebates and time-of-use rates reward demand control beyond the code floor. Colorado's statewide electric-ready and solar-ready code overlays also apply to new construction.",
  },
  faqs: [
    {
      q: "What building codes does Centennial, CO enforce?",
      a: "The 2021 I-code family (IBC, IRC, IMC, IPC, IFGC, IFC, IEBC, ISPSC) with city amendments under Ordinance 2023-O-06 — but the energy code is the 2018 IECC, which the ordinance expressly retained. South Metro Fire Rescue separately enforces the 2021 International Fire Code.",
    },
    {
      q: "How are building permits filed in Centennial, CO?",
      a: "Online through the City of Centennial Building Division's Self-Service Portal; contractor licenses are also applied for online. The city publishes review times of about 5 to 20 business days, permits stay active 180 days, and fire code review requires a separate application to South Metro Fire Rescue.",
    },
    {
      q: "Who provides electric and water service in Centennial, CO?",
      a: "Xcel Energy provides electricity and natural gas. Water and wastewater vary by address among districts including Centennial Water and Sanitation District and Arapahoe County Water and Wastewater Authority, so confirm the district for the specific parcel.",
    },
  ],
  research: {
    lastVerified: "2026-11-28", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 55, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://www.centennialco.gov"],
      codes: ["https://www.centennialco.gov/files/content/public/government/departments/city-clerk/ordinances-resolutions-public-hearings/ordinance-2023-o-06.pdf"],
      amendments: ["https://www.centennialco.gov/files/content/public/government/departments/city-clerk/ordinances-resolutions-public-hearings/ordinance-2023-o-06.pdf"],
      utilities: ["https://co.my.xcelenergy.com"],
      climate: ["https://www.weather.gov/bou/"],
      market: ["https://www.centennialco.gov"],
    },
  },
};
