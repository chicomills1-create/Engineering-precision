import type { CityData } from "../types";

export const danbury: CityData = {
  slug: "danbury",
  name: "Danbury",
  stateSlug: "connecticut",
  county: "Fairfield County",
  ahj: {
    office: "City of Danbury Permit Center — Department of Permit Coordination and Building Department, City Hall, 155 Deer Hill Avenue, Danbury, CT 06810",
    process:
      "Danbury routes applications through the city's OpenGov online permit portal, and the Department of Permit Coordination manages the file across every reviewing department — building, zoning, engineering, health, fire marshal, and wetlands — setting priorities and deadlines for each review. The Permit Center counter at City Hall keeps a four-day week (Monday–Thursday, closed Fridays) while the portal accepts applications continuously, and building officials record plan review and inspections in the same system. Because Connecticut has a single statewide building code, the technical review standard is identical to every other Connecticut city; Danbury's coordination desk is what moves a file.",
  },
  codes: {
    building: "2022 Connecticut State Building Code (based on the 2021 International Building Code with Connecticut amendments, with the 2020 National Electrical Code), in force for permit applications filed on or after October 1, 2022",
    energy: "2021 International Energy Conservation Code as amended by the 2022 Connecticut State Building Code",
    amendments:
      "Connecticut law forbids local amendment — the State Building Code is the building code of every city and town, and a proposed successor edition built on the 2024 model codes was not approved in 2026, so the 2022 code continues to govern until a new edition is adopted, with the application date fixing the governing edition. Danbury's local layer is administrative and zoning-based: valuation-based permit fees set by city ordinance (with a 50 percent fee reduction inside the Downtown Revitalization Zone) and the city's zoning regulations, which the Permit Coordination review enforces alongside the state code.",
  },
  utilities: {
    electric: "Eversource Energy (electric and natural gas service across Danbury)",
    notes:
      "Eversource supplies both electricity and natural gas in Danbury, so new commercial services, capacity upgrades, and distributed-generation interconnection all run through Eversource's Connecticut service process — an early scheduling step for the manufacturing and logistics loads growing on the city's west side. Water and sewer are City of Danbury public utilities, and the city's engineering review coordinates utility connections in the right-of-way as part of the coordinated permit file.",
  },
  climateNotes:
    "IECC climate zone 5A (moist-cool) in the Housatonic valley of western Connecticut: cold winters with a 42-inch frost depth and meaningful snow loads, warm humid summers, and nor'easter and tropical-remnant wind and rain events. Glacial-till soils with variable drainage and ledge are the recurring geotechnical theme.",
  marketNotes:
    "Danbury is western Connecticut's commercial hub on the I-84 corridor at the New York state line: Nuvance Health's Danbury Hospital anchors medical construction, Linde maintains a major engineering campus from its Praxair heritage, and Ethan Allen and Cartus are headquartered in the city. Western Connecticut State University, the Danbury Fair mall district, and west-side manufacturing and distribution space round out a steady mix of healthcare, industrial, and tenant work, with New York metro demand spilling across the state line.",
  narratives: {
    mep:
      "MEP design in Danbury is documented to the 2022 Connecticut State Building Code — the 2021 I-codes with Connecticut amendments and the 2020 NEC — and filed through the city's OpenGov portal, where the Department of Permit Coordination sequences building, fire marshal, health, and engineering reviews on one tracked file. Eversource is the single point of contact for both electric and gas service, so service sizing and interconnection start with the utility, not the city. In climate zone 5A the mechanical design balances real heating loads and humid summers, and Connecticut's amended 2021 IECC energy chapter governs the envelope and systems documentation.",
    structural:
      "Structural design in Danbury follows the 2021 IBC as amended by the 2022 Connecticut State Building Code: climate zone 5A snow loads, a 42-inch frost depth for footings, and wind design for nor'easter and tropical-remnant events. Glacial till, ledge, and variable drainage make the geotechnical report the controlling early document, particularly on the hillside and west-side industrial sites where much of the city's commercial growth sits. Because the code is uniform statewide, a set detailed for Danbury's reviewers carries no local-amendment surprises — the discipline is in the soils and snow, not the code book.",
    civil:
      "Civil design in Danbury is reviewed inside the same coordinated permit file as the building plans — city engineering, wetlands, and zoning reviewers all act on the application under the Permit Coordination desk's deadlines. Water and sewer are city utilities, while Eversource handles electric and gas in the right-of-way. Housatonic-valley drainage, glacial-till soils, and ledge shape grading and stormwater design, and sites in the Downtown Revitalization Zone pick up both a fee reduction and the district's zoning standards.",
    energy:
      "Energy compliance in Danbury is documented to the 2021 IECC as amended by the 2022 Connecticut State Building Code — the commercial chapter, not a local energy code, since Connecticut preempts local codes entirely. Zone 5A design is won on envelope performance against winter heating loads, air sealing in till-and-ledge construction, and efficient systems for humid summers. A successor state code built on the 2024 model codes stalled in 2026, so the 2021-based energy chapter remains the governing standard and the permit application date fixes which edition applies.",
  },
  faqs: [
    {
      q: "What building code does Danbury, CT enforce?",
      a: "The 2022 Connecticut State Building Code, based on the 2021 I-codes with Connecticut amendments and the 2020 NEC, in force for applications filed on or after October 1, 2022. Connecticut has one statewide code and cities may not amend it; a proposed successor built on the 2024 model codes was not approved in 2026, so the 2022 edition continues to govern.",
    },
    {
      q: "How are building permits filed in Danbury, CT?",
      a: "Through the city's OpenGov online portal. The Department of Permit Coordination manages each application across building, zoning, engineering, health, fire marshal, and wetlands reviewers, and the Permit Center counter at City Hall, 155 Deer Hill Avenue, is open Monday through Thursday.",
    },
    {
      q: "Who provides electric and gas service in Danbury, CT?",
      a: "Eversource Energy provides both electricity and natural gas in Danbury. Water and sewer are City of Danbury public utilities, coordinated through the same permit file.",
    },
  ],
  research: {
    lastVerified: "2026-11-28", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 48, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://alliancepermitting.com/guides/connecticut/danbury-building-permit", "https://www.doineedapermit.org/permits/basement-finishing/danbury-ct"],
      codes: ["https://portal.ct.gov/das/-/media/das/office-of-state-building-inspector/2022-csbc-public-comment.pdf?rev=6ece2562d83a4d3bb1aaefdab85ea07a&"],
      amendments: ["https://library.municode.com/ct/danbury/codes/code_of_ordinances?nodeId=PTIICOOR_CH6BUBURE_ARTVIHOBLXTPR_S6-144CRCELIBLPR"],
      utilities: ["https://www.eversource.com"],
      climate: ["https://www.doineedapermit.org/permits/basement-finishing/danbury-ct"],
      market: ["https://alliancepermitting.com/guides/connecticut/danbury-building-permit"],
    },
  },
};
