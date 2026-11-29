import type { CityData } from "../types";

export const pearland: CityData = {
  slug: "pearland",
  name: "Pearland",
  stateSlug: "texas",
  county: "Brazoria County",
  ahj: {
    office: "City of Pearland Permits and Inspections Division, Community Development Department (3519 Liberty Drive)",
    process:
      "Pearland's Permits and Inspections Division reviews plans against the city's adopted codes and local ordinances before a permit issues, with applications, permit status, and inspection scheduling handled online through the city's CityWorks portal. Developers submit plans for review, the permit issues once the set is in substantial compliance, and a Certificate of Occupancy follows only after all inspections pass. The city's published design criteria are county-specific — Pearland spans Brazoria, Harris, and Fort Bend counties, and the wind-load criteria differ by which county the parcel sits in — so confirming the parcel's county is a first step, not a detail.",
  },
  codes: {
    building: "2021 International Building Code, adopted at Pearland Code of Ordinances §7-13 (2021 I-code family with the 2023 National Electrical Code)",
    energy: "2021 International Energy Conservation Code, as adopted by the City of Pearland with local amendments to the energy code",
    amendments:
      "Pearland adopts the 2021 IBC by reference at Code §7-13 and publishes separate local amendment packages for the building, residential, mechanical, and energy codes. Its amendment to IBC §109.4 doubles the permit fee for work started before a permit issues — and quadruples it for electrical and plumbing work. The 2023 NEC was adopted by Ordinance No. 1416-2024, effective February 26, 2024. Site and development standards sit in the Unified Development Code, and civil work must also meet the Pearland Engineering Design Criteria Manual.",
  },
  utilities: {
    electric: "CenterPoint Energy — the transmission and distribution utility for the Houston area, including Pearland (deregulated ERCOT retail market)",
    notes:
      "CenterPoint Energy owns the wires and the natural gas system in Pearland, so new electric services, capacity, and gas connections all run through CenterPoint's processes while the customer chooses a retail electric provider. Water and sewer are City of Pearland utilities within the city system, but Pearland's growth areas include numerous municipal utility districts that provide water and sewer at the subdivision level — the serving entity must be confirmed by parcel. Utility coordination therefore splits three ways on many sites: CenterPoint, the city, and a MUD.",
  },
  climateNotes:
    "ASHRAE climate zone 2A (hot-humid) on the Gulf Coast plain: severe cooling and humidity loads, hurricane and tropical-storm rainfall, and flat, flood-prone terrain. The city's published Brazoria County design criteria specify expansive soils, Seismic Design Category A, a 4.5 inch-per-hour rain load, and Texas Department of Insurance Inland II wind criteria (110 mph 3-second gust under the 2006 IBC reference), with the FEMA flood maps revised December 30, 2020 — while Harris and Fort Bend county parcels in the city carry a 150 mph ultimate design wind speed under the 2018 IBC criteria, making the parcel's county a structural design input.",
  marketNotes:
    "Pearland is one of the Houston metro's fastest-growing suburbs, a master-planned community city — Shadow Creek Ranch and Pearland Town Center anchor the SH-288 corridor — positioned between downtown Houston and the Texas Medical Center. Healthcare is a leading sector (Memorial Hermann Pearland Hospital and HCA Houston Healthcare Pearland), Kelsey-Seybold Clinic bases major operations here, and the SH-288, Beltway 8, and FM 518 corridors carry continuous retail, medical office, and logistics development. Most work is growth-driven: new commercial pads, medical facilities, and subdivision-serving retail.",
  narratives: {
    mep:
      "MEP design in Pearland is documented to the 2021 I-codes with the 2023 NEC (adopted by Ordinance 1416-2024), with the city's own amendment packages for the mechanical and energy codes layered on top. Electrical and gas service both run through CenterPoint Energy, while water and sewer may be city or MUD depending on the parcel — three possible utility counterparts on one project. The fee amendment is worth knowing before anyone jumps the gun: starting electrical or plumbing work before the permit issues quadruples the permit fee under the city's amended §109.4.",
    structural:
      "Structural design in Pearland begins with a county question: the city publishes different design criteria by county — Brazoria County parcels use TDI Inland II wind criteria with expansive soils, Seismic Design Category A, and a 4.5 in/hr rain load, while Harris and Fort Bend parcels carry a 150 mph ultimate design wind speed. Gulf Coast practice follows from there: drilled-pier or post-tension foundations on expansive clay, hurricane wind detailing, and flood elevation checks against the December 2020 FEMA maps on flat, poorly draining terrain.",
    civil:
      "Civil design in Pearland must meet the city's Engineering Design Criteria Manual and Unified Development Code, with drainage the dominant discipline: flat Gulf Coast terrain, a 4.5 inch-per-hour design rainfall, and bayou and detention systems that carry tropical-storm volumes. Water and sewer service may come from the city or from one of the many MUDs serving the growth areas, and permits, status, and inspections run through the CityWorks portal. On redevelopment sites, existing drainage capacity — not the building — is usually the long pole.",
    energy:
      "Energy compliance in Pearland is documented to the 2021 IECC as adopted with the city's energy code amendments, with Texas SECO state requirements behind it; COMcheck is the standard commercial path. In zone 2A the compliance margin is decided by cooling efficiency, dehumidification, and envelope solar control, and CenterPoint's commercial efficiency programs add a utility layer on top of code. Because Pearland publishes its own energy amendments, a compliance run to Houston's construction code across the city line does not transfer.",
  },
  faqs: [
    {
      q: "What building codes does Pearland enforce?",
      a: "The 2021 I-codes — the 2021 IBC is adopted at Code §7-13, alongside the 2021 IRC, IPC, IMC, IFGC, IECC, IFC, and Existing Building Code — with the 2023 NEC adopted by Ordinance 1416-2024 and separate city amendment packages for the building, residential, mechanical, and energy codes.",
    },
    {
      q: "Why does the county matter for a Pearland project's design criteria?",
      a: "Pearland spans Brazoria, Harris, and Fort Bend counties, and the city publishes different criteria for each: Brazoria parcels use Texas Department of Insurance Inland II wind criteria (110 mph, 2006 IBC reference), while Harris and Fort Bend parcels carry a 150 mph ultimate design wind speed under the 2018 IBC. Confirm the parcel's county before structural design starts.",
    },
    {
      q: "Who provides utilities in Pearland?",
      a: "CenterPoint Energy delivers electricity and natural gas (with retail electric choice in the ERCOT market). Water and sewer come from the City of Pearland inside its system, but many growth areas are served by municipal utility districts — confirm the serving entity for the specific parcel.",
    },
  ],
  research: {
    lastVerified: "2026-11-27", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 46, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://www.pearlandtx.gov/departments/community-development/permits/adopted-building-codes"],
      codes: ["https://www.pearlandtx.gov/departments/community-development/permits/adopted-building-codes"],
      amendments: ["https://cityrulelookup.com/cities/pearland-tx/building-safety"],
      utilities: ["https://credahouston.org/development-construction/permit-requirements-search-tool/"],
      climate: ["https://www.pearlandtx.gov/departments/community-development/permits/adopted-building-codes"],
      market: ["https://www.pearlandtx.gov/business"],
    },
  },
};
