import type { CityData } from "../types";

export const bloomington: CityData = {
  slug: "bloomington",
  name: "Bloomington",
  stateSlug: "minnesota",
  county: "Hennepin County",
  ahj: {
    office: "City of Bloomington Building and Inspections Division, Community Development Department, Civic Plaza, 1800 W. Old Shakopee Road, Bloomington, MN 55431",
    process:
      "Bloomington's Building and Inspections Division issues building and trade permits, reviews plans, and inspects work, adopting the codes the Minnesota Department of Labor and Industry sets forth rather than writing its own. All applications go through the city's online permit portal (CityView-based) — paper applications are not accepted — and commercial submittals must be signed by Minnesota-registered design professionals, with review starting only when the proper plans and specifications are received. The division also licenses mechanical, HVAC, and fuel-gas contractors locally (the one trade Minnesota leaves to cities) and runs the Time-of-Sale housing inspection program.",
  },
  codes: {
    building: "2020 Minnesota State Building Code (based on the 2018 International Building Code with Minnesota amendments, Minn. Rules Ch. 1305; effective March 31, 2020)",
    energy: "Minnesota Commercial Energy Code, Minn. Rules Chapter 1323 — incorporating ASHRAE 90.1-2019 (per the City of Bloomington's commercial plan review submittal requirements)",
    amendments:
      "Minnesota's State Building Code supersedes any municipal code and cities cannot rewrite it, so Bloomington's local layer is administrative and land-use: Chapter 21 zoning review by the Planning Division runs alongside building review, mechanical/HVAC contractors need a city license on top of the state bond, and the Time-of-Sale inspection program touches residential transactions. Elevator work is reviewed separately by the Minnesota Department of Labor and Industry under Chapter 1307.",
  },
  utilities: {
    electric: "Xcel Energy — electric service in Bloomington (natural gas from CenterPoint Energy)",
    notes:
      "Xcel Energy supplies electricity in Bloomington, so new services and capacity for the Mall of America district and the I-494 corridor's hotels, offices, and data-heavy users run through Xcel's service process, and Minnesota's cold-climate demand profile shapes rate design. CenterPoint Energy provides natural gas. The City of Bloomington provides water (drawn from both Minneapolis-supplied and city sources) and sewer service, with the Metropolitan Council handling regional wastewater treatment.",
  },
  climateNotes:
    "IECC climate zone 6A (cold-humid) in the Twin Cities metro: severe winters with design temperatures below 0°F, frost depths around 42 inches, and significant snow loads dominate the criteria, while humid summers still require real cooling and dehumidification. Freeze protection, roof snow drift, and foundation frost depth are routine design drivers.",
  marketNotes:
    "Bloomington hosts the Mall of America — the largest mall in the United States — and the I-494 hospitality and office corridor around Minneapolis–St. Paul International Airport, which sits at its border: hotels, corporate offices, and airport-serving commercial work anchor construction. HealthPartners is headquartered in Bloomington, The Toro Company's headquarters campus is in the city, and the South Loop district around the mall continues to add mixed-use, hotel, and entertainment development.",
  narratives: {
    mep:
      "MEP design in Bloomington is documented to the 2020 Minnesota State Building Code and the Minnesota Commercial Energy Code (Chapter 1323, ASHRAE 90.1-2019), filed through the city's online portal with the Building and Inspections Division at Civic Plaza — signed by Minnesota-registered professionals, since unsigned plans are rejected and review does not start until a complete set arrives. Xcel Energy is the electric utility, and in climate zone 6A the mechanical design is heating-led: below-zero design temperatures, energy recovery on ventilation air, and freeze protection, serving the hotel, office, and Mall of America district loads that dominate the city's commercial work.",
    structural:
      "Structural design in Bloomington follows the 2020 Minnesota Building Code (2018 IBC with Minnesota amendments): ground snow loads for the Twin Cities with drift surcharges on the big low-slope retail and warehouse roofs along I-494, frost depth of roughly 42 inches for foundations, low seismic demand, and wind criteria for open suburban exposures. Large-span retail, hotel podium, and parking-structure work around the South Loop and Mall of America district is the recurring structural program.",
    civil:
      "Civil design in Bloomington works within Chapter 21 zoning and the city's stormwater requirements in a fully built suburban fabric: Minnesota River bluff and floodplain areas along the city's southern edge, wetland and shoreland rules, and retrofit drainage on redeveloped corridor sites shape the site scope. City water and Metropolitan Council wastewater are uniform, so civil schedules turn on Xcel and CenterPoint service coordination and on phased work around operating hotels and offices.",
    energy:
      "Energy compliance in Bloomington is documented under Minnesota Rules Chapter 1323, which incorporates ASHRAE 90.1-2019 for commercial buildings — the city's own commercial submittal list calls this out as a plan review requirement. In zone 6A the model is decided by envelope performance at below-zero design temperatures, heat recovery effectiveness, and heating plant efficiency, and Xcel Energy's Minnesota efficiency programs are a practical incentive source for both new construction and the corridor's constant tenant improvement cycle.",
  },
  faqs: [
    {
      q: "What building code does Bloomington, MN enforce?",
      a: "The 2020 Minnesota State Building Code (2018 IBC-based with Minnesota amendments), effective March 31, 2020. Minnesota's code is statewide and supersedes municipal codes, so Bloomington administers and enforces it without local technical amendments.",
    },
    {
      q: "How are building permits filed in Bloomington, MN?",
      a: "Only through the city's online permit portal — paper applications are not accepted. The Building and Inspections Division at Civic Plaza, 1800 W. Old Shakopee Road, reviews plans and inspects; commercial plans must be signed by Minnesota-registered design professionals before review begins.",
    },
    {
      q: "What energy code applies to commercial buildings in Bloomington?",
      a: "The Minnesota Commercial Energy Code, Minn. Rules Chapter 1323, which incorporates ASHRAE 90.1-2019 — the city's commercial plan review submittal list states this requirement expressly. Xcel Energy provides electric service and CenterPoint Energy provides natural gas.",
    },
  ],
  research: {
    lastVerified: "2026-11-28", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 56, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://www.bloomingtonmn.gov/bldg/building-and-inspections"],
      codes: ["https://www.dli.mn.gov/business/codes-and-laws/2020-minnesota-state-building-codes"],
      amendments: ["https://www.bloomingtonmn.gov/handouts/building-and-inspections/building-plan-review-submittal-list"],
      utilities: ["https://mn.my.xcelenergy.com"],
      climate: ["https://www.weather.gov/mpx/"],
      market: ["https://www.bloomingtonmn.gov"],
    },
  },
};
