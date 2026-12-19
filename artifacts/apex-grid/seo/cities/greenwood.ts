import type { CityData } from "../types";

export const greenwood: CityData = {
  slug: "greenwood",
  name: "Greenwood",
  stateSlug: "indiana",
  county: "Johnson County",
  ahj: {
    office: "City of Greenwood Community Development Services (Building, Engineering and Planning Divisions), Greenwood City Center, 300 S. Madison Ave., Greenwood, IN",
    process:
      "Building permits in Greenwood issue from the Building Commissioner: Municipal Code §7-11 requires a permit before construction, alteration or repair, and §7-12 requires the application to be accompanied by a plat or sketch plus plans and specifications. Where a state design release applies, a copy of the Construction Design Release issued under IC 22-15-3-1 must reach the Building Commissioner before the city permit issues, and development projects are reviewed by the city's Technical Review Committee, which brings city departments, schools and utilities to the same table. Online filing runs through INBiz into the Greenwood Cityworks system — Greenwood was Indiana's first municipality on INBiz, in 2018 — while Johnson County Planning & Zoning, with its Improvement Location Permit and roughly 10-business-day average review, covers only unincorporated areas, so inside the city limits the city is the permitting authority.",
  },
  codes: {
    building:
      "2014 Indiana Building Code (675 IAC 13-2.6, based on the 2012 IBC with Indiana amendments) for Class 1 structures; 2020 Indiana Residential Code (675 IAC 14-4.4, based on the 2018 IRC) for one- and two-family dwellings",
    energy: "Indiana Energy Conservation Code (675 IAC 19; ANSI/ASHRAE 90.1-2007 basis for commercial buildings)",
    amendments:
      "Greenwood Municipal Code §7-10 incorporates Title 675 IAC by reference, so Indiana's statewide code family — including the Indiana Fire Code (675 IAC 22-2.6, 2012 IFC basis) — governs without a separate layer of Greenwood building-code amendments, and Johnson County likewise has none. The local layer in Greenwood is procedural rather than technical: the §7-11 and §7-12 permit application, Technical Review Committee review of development projects, and INBiz/Cityworks filing.",
  },
  utilities: {
    electric: "Duke Energy Indiana",
    notes:
      "Duke Energy Indiana provides electric service in Greenwood, with natural gas from CenterPoint Energy and water from Indiana American Water; sanitary sewer is the City of Greenwood's own system. For the I-65 logistics buildings and the Southtech Drive industrial stock that dominate Greenwood's commercial load, service design, transformer placement and metering should be confirmed with Duke Energy Indiana before drawings are finalized, because a distribution or service-hub tenant's load profile rarely matches the shell it inherits.",
  },
  climateNotes:
    "IECC/ASHRAE climate zone 4A in Johnson County, south of Indianapolis: the 2020 Indiana Residential Code Table R301.2(1) Johnson County row sets wind at 115 mph, seismic design category B, ground snow load at 20 psf, frost depth at 30 inches and winter design temperature at 2°F. Those numbers, not a national template, size Greenwood foundations, roof snow and uplift detailing, and heating plant for cold snaps against humid summer cooling.",
  marketNotes:
    "Greenwood is Johnson County's largest municipality — 63,830 people at the 2020 Census and about 69,349 in the 2025 estimate — though Franklin, not Greenwood, is the county seat. Its construction market is defined by the I-65 corridor logistics and distribution cluster (Amazon, FedEx and Ulta Beauty distribution operations), Milwaukee Tool's 150,000-square-foot U.S. service hub on Southtech Drive, Endress+Hauser's U.S. headquarters campus and its $50.9 million, roughly 108,000-square-foot Innovation Center opened in June 2026, the Greenwood Park Mall retail corridor on US 31, healthcare at OrthoIndy Greenwood Hospital on Innovation Parkway and Franciscan Health at Stones Crossing, and Indy South Greenwood Airport.",
  narratives: {
    mep: "MEP design in Greenwood is documented to Indiana's statewide codes — the 2014 Indiana Building Code for Class 1 structures with the Indiana Energy Conservation Code's ASHRAE 90.1-2007 commercial baseline — and filed with the Building Commissioner through INBiz into Cityworks, with the state Construction Design Release in hand first where IC 22-15-3-1 requires one. Duke Energy Indiana electric service, CenterPoint Energy gas, Indiana American Water and city sanitary sewer frame every service design, and climate zone 4A with a 2°F winter design temperature means distribution warehouses on I-65, the Milwaukee Tool service hub and hospital work at Stones Crossing all balance real winter heating against humid summer cooling.",
    structural:
      "Structural design in Greenwood follows the 2014 Indiana Building Code (2012 IBC with Indiana amendments) and the Johnson County design criteria in the 2020 Indiana Residential Code Table R301.2(1): 115 mph wind, seismic design category B, 20 psf ground snow and 30-inch frost depth. Because §7-10 adopts Title 675 IAC without separate Greenwood amendments, the structural variables are the project types themselves — long-span I-65 distribution buildings, Endress+Hauser's headquarters and Innovation Center campus, Greenwood Park Mall retail on US 31 and healthcare structures at OrthoIndy Greenwood Hospital — each needing design professionals and a state design release where it is a Class 1 structure, subject to the exemptions at 675 IAC 12-6-9 such as the 30,000-cubic-foot threshold.",
    civil:
      "Civil work in Greenwood runs through Community Development Services' Building, Engineering and Planning Divisions at 300 S. Madison Ave. and the Technical Review Committee, where city departments, schools and utilities review development projects together, rather than through Johnson County Planning & Zoning, which permits only unincorporated areas. The §7-12 application — plat or sketch plus plans and specifications — makes the site package the center of the submittal for I-65 and Worthsville Road corridor development, Southtech Business Park industrial sites and US 31 retail, with Indiana American Water supply and City of Greenwood sanitary sewer to coordinate on every parcel.",
    energy:
      "Energy compliance in Greenwood is documented to the Indiana Energy Conservation Code (675 IAC 19), which sets ANSI/ASHRAE 90.1-2007 as the commercial standard — a materially older baseline than the current ASHRAE editions most national design teams default to, in IECC/ASHRAE climate zone 4A rather than the 5A zone used farther north in Indiana. Compliance documentation for Greenwood's logistics, headquarters and healthcare buildings should be built to 90.1-2007 explicitly rather than a newer edition, so the set the Building Commissioner and the state design-release review see matches the code actually in force.",
  },
  faqs: [
    {
      q: "What building code does Greenwood, IN enforce?",
      a: "Indiana's statewide codes, adopted locally by Greenwood Municipal Code §7-10, which incorporates Title 675 IAC: the 2014 Indiana Building Code (675 IAC 13-2.6, 2012 IBC basis with Indiana amendments) for Class 1 structures, the 2020 Indiana Residential Code (675 IAC 14-4.4, 2018 IRC basis) for one- and two-family dwellings, the Indiana Energy Conservation Code (675 IAC 19, ASHRAE 90.1-2007 commercial basis) and the Indiana Fire Code (675 IAC 22-2.6, 2012 IFC basis), with no separate Greenwood amendments. Johnson County design criteria in Table R301.2(1) set wind at 115 mph, seismic category B, ground snow at 20 psf and frost depth at 30 inches.",
    },
    {
      q: "How are commercial permits issued in Greenwood, IN?",
      a: "The Building Commissioner issues Greenwood building permits from Community Development Services at Greenwood City Center, 300 S. Madison Ave. Municipal Code §7-11 requires a permit before construction, alteration or repair, and §7-12 requires a plat or sketch plus plans and specifications with the application; filing runs online through INBiz into the Greenwood Cityworks system, and development projects go through the city's Technical Review Committee of city departments, schools and utilities. Johnson County Planning & Zoning permits only unincorporated areas, so projects inside Greenwood are permitted by the city, not the county.",
    },
    {
      q: "When does a Greenwood project need a state Construction Design Release and sealed drawings?",
      a: "Class 1 structures — public, employee or three-or-more-tenant occupancy — need a Construction Design Release from the Indiana Department of Homeland Security under IC 22-15-3-1 before construction, unless exempt under 675 IAC 12-6-9 (for example, 30,000 cubic feet or less), and where a release applies a copy must reach Greenwood's Building Commissioner before the city permit issues. Indiana sealing under IC 25-31-1-16 and 864 IAC 1.1-7-3 puts the engineer's seal, signature and date adjacent to one another and on each page of drawings submitted to a governmental body (the title page for specifications), and firm practice under 864 IAC 1.1-14-1 runs through a full-time professional engineer in responsible charge.",
    },
  ],
  research: {
    lastVerified: "2026-12-19",
    reviewStatus: "approved",
    reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: {
      commercialOpportunity: 82,
      searchConsoleImpressions: 0,
      searchConsolePeriod: "unavailable",
    },
    sources: {
      ahj: ["https://www.greenwood.in.gov"],
      codes: ["https://www.in.gov/dhs/"],
      amendments: ["https://www.greenwood.in.gov"],
      utilities: ["https://www.duke-energy.com"],
      climate: ["https://codes.iccsafe.org"],
      market: ["https://aspirejohnsoncounty.com", "https://www.census.gov"],
    },
  },
};
