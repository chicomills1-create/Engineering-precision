import type { CityData } from "../types";

export const duluth: CityData = {
  slug: "duluth",
  name: "Duluth",
  stateSlug: "minnesota",
  county: "St. Louis County",
  ahj: {
    office: "City of Duluth Construction Services & Inspections (CSI), City Hall Room 100, 411 West First Street, Duluth, MN 55802",
    process:
      "Duluth's Construction Services & Inspections division issues building, plumbing, mechanical, and gas-piping permits and performs plan review and inspections, with applications submitted through the city's ePlace online portal. One trade sits outside City Hall: electrical permitting and inspection are delegated to the Minnesota Department of Labor and Industry, so electrical scope is permitted and paid for through the state. Zoning review runs separately through the Planning Division under Chapter 50, the Unified Development Chapter, and a permit coordinator at CSI will research a space's previously approved use and confirm whether a design professional is required before application.",
  },
  codes: {
    building: "2020 Minnesota State Building Code (Minnesota Rules Chapter 1305, based on the 2018 International Building Code with Minnesota amendments) — the statewide code, which supersedes any municipal code",
    energy: "2020 Minnesota Energy Code (Minnesota Rules Chapter 1323, commercial provisions based on the 2018 IECC and ASHRAE 90.1-2016)",
    amendments:
      "Minnesota law bars Duluth from amending the state building code — the edition, exemptions, and technical provisions are identical statewide, and the city's local layer is land-use instead: the Unified Development Chapter's shoreland, steep-slope, and Skyline Parkway overlays govern hillside and waterfront sites. One city-published design rule matters structurally: pole and post-frame buildings do not meet the code's prescriptive requirements in Duluth and must be engineered to performance-based criteria with plans stamped by a Minnesota-licensed structural engineer.",
  },
  utilities: {
    electric: "Minnesota Power (an ALLETE company) — electric service across Duluth",
    notes:
      "Minnesota Power, headquartered in Duluth, supplies electricity across the city, and its service territory's hydro and wind-heavy generation mix makes it the first call for new commercial services and capacity on the hillside and waterfront districts. City water comes from Lake Superior through the Lakewood Water Treatment Plant, and wastewater flows to the Western Lake Superior Sanitary District (WLSSD) — so both water and sewer capacity conversations run through regional public utilities rather than private providers. Natural gas is supplied by ComfortSystems — the City of Duluth's own municipal gas utility, an unusual arrangement that puts gas service inside City Hall.",
  },
  climateNotes:
    "IECC climate zone 7 (very cold) on the steep north shore of Lake Superior: among the heaviest snow loads in the continental United States, deep frost penetration, lake-effect snow and wind off Superior, and a short construction season. The hillside terrain — roughly 800 feet of relief from the harbor to the ridge — drives retaining, drainage, and foundation design.",
  marketNotes:
    "Duluth's construction market is anchored by healthcare and the port: Essentia Health's billion-dollar-scale downtown medical campus redevelopment and Aspirus St. Luke's dominate institutional work, Cirrus Aircraft designs and builds its personal jets in Duluth, and Maurices is headquartered downtown. The Port of Duluth-Superior — the largest inland port in the world by tonnage — plus the University of Minnesota Duluth, ALLETE/Minnesota Power headquarters, and Canal Park tourism development round out a market heavy in medical, industrial, and waterfront projects.",
  narratives: {
    mep:
      "MEP design in Duluth is documented to the 2020 Minnesota State Building Code and filed through the city's ePlace portal with Construction Services & Inspections — with one structural quirk every project plan must respect: electrical permits are issued by the Minnesota Department of Labor and Industry, not the city, so the electrical package runs on a separate state track from the building, plumbing, mechanical, and gas permits. Minnesota Power is the electric utility, and in climate zone 7 the mechanical design is a heating problem first — deep-winter design temperatures off Lake Superior, heavy ventilation heat recovery value, and freeze protection on every water-bearing system.",
    structural:
      "Structural design in Duluth follows Minnesota Rules Chapter 1305 (2018 IBC with state amendments) under some of the heaviest ground snow loads in the country, deep frost penetration, and lake-effect wind exposure on the ridge above Superior. The city's hillside terrain — hundreds of feet of relief — makes retaining structures, slope stability, and foundation drainage routine structural scope, and Duluth's own guidance requires pole and post-frame buildings to be fully engineered and stamped rather than built prescriptively. Older industrial and port structures add heavy-timber and masonry assessment work to the practice.",
    civil:
      "Civil design in Duluth is governed as much by the Unified Development Chapter as by the building code: shoreland and steep-slope overlays, Skyline Parkway protections, and stormwater rules for a city where nearly every site drains toward Lake Superior. Water comes from the city's Lake Superior supply and wastewater goes to the Western Lake Superior Sanitary District, so capacity and connection design run through two public agencies. Steep grades, deep frost, and a short paving season shape every grading and utility plan, and erosion control on hillside sites is a first-order review item.",
    energy:
      "Energy compliance in Duluth is documented to the 2020 Minnesota Energy Code (Chapter 1323), whose commercial provisions rest on the 2018 IECC and ASHRAE 90.1-2016. Zone 7 economics reward envelope investment more than almost anywhere in the country: heating degree days off Lake Superior make insulation, air sealing, and heat recovery the compliance levers, and Minnesota Power's conservation programs layer utility incentives on top of the code floor. Because Minnesota's code is uniform statewide, the energy standard in Duluth is the standard in Minneapolis — only the climate inputs change.",
  },
  faqs: [
    {
      q: "What building code does Duluth, MN enforce?",
      a: "The 2020 Minnesota State Building Code (Minnesota Rules Chapter 1305, based on the 2018 IBC with Minnesota amendments). Minnesota's code is uniform statewide and supersedes municipal codes, so Duluth administers but cannot amend it. The commercial energy code is the 2020 Minnesota Energy Code, Chapter 1323.",
    },
    {
      q: "Who issues electrical permits in Duluth, MN?",
      a: "The Minnesota Department of Labor and Industry — Duluth has delegated electrical permitting and inspection to the state. The city's Construction Services & Inspections division issues building, plumbing, mechanical, and gas-piping permits through the ePlace portal.",
    },
    {
      q: "Who provides utilities in Duluth, MN?",
      a: "Minnesota Power provides electricity, the City of Duluth's ComfortSystems utility provides natural gas, city water is drawn from Lake Superior, and wastewater is treated by the Western Lake Superior Sanitary District.",
    },
  ],
  research: {
    lastVerified: "2026-11-28", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 45, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://duluthmn.gov/licenses-permits/", "https://govcodex.com/blog/duluth-building-permit-guide"],
      codes: ["https://govcodex.com/blog/duluth-building-permit-guide", "https://alliancepermitting.com/guides/minnesota/duluth-building-permit"],
      amendments: ["https://alliancepermitting.com/guides/minnesota/duluth-building-permit"],
      utilities: ["https://www.mnpower.com"],
      climate: ["https://alliancepermitting.com/guides/minnesota/duluth-building-permit"],
      market: ["https://duluthmn.gov"],
    },
  },
};
