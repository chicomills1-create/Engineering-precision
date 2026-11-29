import type { CityData } from "../types";

export const albany: CityData = {
  slug: "albany",
  name: "Albany",
  stateSlug: "new-york",
  county: "Albany County",
  ahj: {
    office: "City of Albany Department of Buildings & Regulatory Compliance, 200 Henry Johnson Boulevard, Suite 1, Albany, NY 12210",
    process:
      "Albany's Department of Buildings & Regulatory Compliance accepts permit applications by email and through its Citizen Self-Service portal, with payment arranged after submission; the city's published rule of thumb is 7–10 business days to approve a building permit depending on scope and corrections, and applicants are asked to call if they have heard nothing after 10 business days. Issued permits expire one year from issuance, and starting work early risks a stop-work order and a $300 fine. State law requires the department to examine every application for conformance with the Uniform Code and the Energy Code.",
  },
  codes: {
    building: "2025 Building Code of New York State — part of the 2025 New York State Uniform Fire Prevention and Building Code, effective December 31, 2025 (2020 Uniform Code before that date)",
    energy: "2025 Energy Conservation Construction Code of New York State, effective with the 2025 Uniform Code on December 31, 2025",
    amendments:
      "New York's Uniform Code is statewide and Albany administers it as written; the city's local layer is its own code chapters — Chapter 133 (Building Construction), Chapter 171 (Electricity), Chapter 261 (Plumbing), and the Unified Sustainable Development Ordinance (Chapter 375) for zoning — plus its Rental Occupancy Permit and Rental Dwelling Registry programs, which impose city-specific inspection and registration duties on rental housing that most New York cities do not layer onto the state code.",
  },
  utilities: {
    electric: "National Grid (electric and natural gas)",
    notes:
      "National Grid provides both electric and natural gas service in Albany, so service upgrades, interconnection, and state clean-energy incentive programs run through one utility — increasingly important as New York's 2025 code cycle pushes commercial buildings toward electrification. Water and sewer are municipal, operated by the City of Albany's Department of Water and Water Supply and its combined/separate sewer systems; older downtown districts include combined sewers that constrain added wet loads.",
  },
  climateNotes:
    "IECC climate zone 5A (cool-humid) in the Hudson River valley: cold snowy winters with frost-depth foundations and significant roof snow loads (with valley drift patterns), warm humid summers, and Hudson River and tributary flooding in the South End and riverfront districts. Freeze protection, snow, and flood-resistant design for low-lying parcels are the standard drivers.",
  marketNotes:
    "Albany is New York's capital and a government-anchored market: state government is the dominant employer, Albany Medical Center and St. Peter's Health Partners drive healthcare construction, the University at Albany and the Albany NanoTech Complex (NY CREATES) anchor higher-education and semiconductor research building, and downtown office-to-residential conversions plus warehouse/logistics growth along the I-87/I-90 interchange sustain steady commercial permitting.",
  narratives: {
    mep:
      "MEP design in Albany is documented to the 2025 New York State Uniform Code and the 2025 Energy Conservation Construction Code for applications from December 31, 2025, filed with Buildings & Regulatory Compliance at 200 Henry Johnson Boulevard against a published 7–10 business day review rule of thumb. National Grid supplies power and gas, and in climate zone 5A the mechanical design is a winter-first problem — heating capacity, freeze protection, and snow-country ventilation — now layered with New York's electrification direction for the state-government, hospital, and university buildings that dominate the workload.",
    structural:
      "Structural design in Albany follows the 2025 Building Code of New York State: zone 5A ground and roof snow loads with drift, frost-depth footings, Hudson valley wind, and Seismic Design Category B/C detailing depending on soil class. The city's building stock drives the specialty work — 19th-century masonry and brownstone in the historic districts, mid-century state-office concrete at the Empire State Plaza, and flood-exposed structures in the South End — so existing-building evaluation under the Uniform Code's existing-building provisions precedes most new framing.",
    civil:
      "Civil design in Albany works within the Chapter 375 Unified Sustainable Development Ordinance and a municipal water and sewer system that includes combined sewers in the older districts — added wet-weather load is a real review question downtown. Hudson River and tributary floodplains in the South End and along the riverfront, steep grade changes up from the river to the Pine Hills plateau, and state-agency frontage and curb-cut approvals on government corridors complete the typical civil scope.",
    energy:
      "Energy compliance in Albany follows the 2025 Energy Conservation Construction Code of New York State, which took effect with the 2025 Uniform Code on December 31, 2025 — applications filed before that date sit under the 2020 energy code, so the filing date fixes the standard on long-running capital projects. COMcheck documentation, envelope performance in a heating-dominated zone 5A climate, and National Grid incentive programs are the working levers, with state-owned and state-funded projects carrying additional New York clean-energy requirements.",
  },
  faqs: [
    {
      q: "What building code does Albany, NY enforce?",
      a: "The New York State Uniform Fire Prevention and Building Code — the 2025 edition, including the 2025 Building Code of New York State, effective for applications on or after December 31, 2025. Albany administers the state code through its Department of Buildings & Regulatory Compliance.",
    },
    {
      q: "How long does a building permit take in Albany, NY?",
      a: "The city's published rule of thumb is 7–10 business days for approval depending on scope and corrections; applicants submit by email or the Citizen Self-Service portal and are asked to call if they have heard nothing after 10 business days. Issued permits expire after one year.",
    },
    {
      q: "Who provides electric and gas service in Albany, NY?",
      a: "National Grid provides both electricity and natural gas. Water and sewer are municipal City of Albany systems, with combined sewers in parts of the older downtown districts.",
    },
  ],
  research: {
    lastVerified: "2026-11-28", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 55, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://albanyny.gov/m/directory/department?did=30"],
      codes: ["https://www.redemptionsteel.com/permits/new-york"],
      amendments: ["https://www.albanyny.gov/DocumentCenter/View/5306/H---Amendments-to-Chapter-133A-PDF?bidId="],
      utilities: ["https://www.nationalgridus.com"],
      climate: ["https://www.weather.gov/aly/"],
      market: ["https://www.albanyny.gov"],
    },
  },
};
