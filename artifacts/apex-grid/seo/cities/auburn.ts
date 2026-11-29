import type { CityData } from "../types";

export const auburn: CityData = {
  slug: "auburn",
  name: "Auburn",
  stateSlug: "washington",
  county: "King County",
  ahj: {
    office: "City of Auburn Permit Center, Community Development Department — Building Division, City Hall Annex, 2nd Floor, 25 W. Main Street, Auburn, WA 98001 (the city also extends into Pierce County)",
    process:
      "Auburn takes most permit applications online through MyBuildingPermit.com, the regional portal shared by Puget Sound jurisdictions, with the Permit Center at the City Hall Annex as the counter. The city publishes its own Code & Design Requirements sheet — updated November 2025 — that fixes the local design values every submittal is checked against, and states current building review times of roughly two to three weeks, with resubmittals running about two weeks more. One trade is carved out entirely: Auburn does not issue electrical permits, which come from the Washington State Department of Labor & Industries. Fire review follows Valley Regional Fire Authority standards.",
  },
  codes: {
    building: "2021 International Building Code with Washington State amendments (WAC 51-50, Washington State Building Code), as adopted by the City of Auburn — the state's 2021 I-code package, effective statewide March 15, 2024",
    energy: "2021 International Energy Conservation Code — Commercial, with Washington State amendments (WAC 51-11C, the Washington State Energy Code), among the most stringent commercial energy codes in the country",
    amendments:
      "Auburn's own design sheet and Municipal Code Title 15 supply the local layer: published design values of 110 mph wind (Risk Category II), 25 psf ground snow plus a 5 psf rain-on-snow surcharge, Seismic Design Category D, 12-inch frost depth, and presumed soil bearing of 1,000 psf on the valley floor and 1,500 psf on the hillside absent a geotechnical report. Title 15 adds a construction administrative code (Ch. 15.07), floodplain development management (Ch. 15.68), and land clearing, filling, and grading rules (Ch. 15.74), and the city's amended fire code requires automatic sprinklers in most new buildings over 10,000 square feet, taller than 30 feet, or needing more than 2,500 gpm fire flow. Steep-slope work requires a geotechnical report.",
  },
  utilities: {
    electric: "Puget Sound Energy (PSE) — electric and natural gas service across Auburn",
    notes:
      "Puget Sound Energy supplies both electricity and natural gas in Auburn, so service design for the SR-167 corridor's warehouse and industrial stock runs through PSE. Water and sewer are City of Auburn utilities — the city operates its own water system from valley wells and springs — which keeps wet-utility capacity inside the same City Hall that issues the permit. Auburn's position at the King–Pierce county line means the serving tax and fee schedules differ by which side of the line a parcel sits on, a detail the Permit Center confirms at intake.",
  },
  climateNotes:
    "IECC climate zone 4C (marine) in the Green and White River valley between Seattle and Tacoma: mild wet winters with a shallow 12-inch frost depth, 25 psf ground snow, dry summers, and Seismic Design Category D demands from the Cascadia and Seattle fault systems. Valley-floor flood exposure on the Green River and steep glacial bluffs at the city edges are the site drivers.",
  marketNotes:
    "Auburn's construction market is industrial and logistical: Boeing's Auburn fabrication plant — one of the largest machine shops in the Boeing enterprise — anchors advanced manufacturing, and the SR-167 and SR-18 corridors carry some of the Puget Sound region's deepest warehouse and distribution stock serving the Ports of Seattle and Tacoma. MultiCare Auburn Medical Center, Green River College, Emerald Downs racetrack, and the Outlet Collection Seattle mall add institutional, medical, and retail work, with the Muckleshoot Indian Tribe's casino expansion a recurring major project.",
  narratives: {
    mep:
      "MEP design in Auburn is documented to Washington's 2021 I-code package with state amendments and filed through MyBuildingPermit.com — minus the electrical scope, which is permitted separately by the Washington State Department of Labor & Industries, a split every project schedule must respect. Puget Sound Energy provides electric and gas service. The Washington State Energy Code's commercial provisions (WAC 51-11C) are the real MEP driver: the state's amended 2021 IECC pushes heat-pump space and water heating, energy-recovery ventilation, and credit-based compliance well beyond the base model code, which shapes mechanical selection for the warehouse and industrial stock along SR-167 from the first schematic.",
    structural:
      "Structural design in Auburn follows the 2021 IBC with Washington amendments (WAC 51-50) to the city's published design values: Seismic Design Category D, 110 mph Risk Category II wind, 25 psf ground snow with a 5 psf rain-on-snow surcharge for flat roofs, and presumed bearing of 1,000 psf on the valley floor or 1,500 psf on the hillside unless a geotechnical report says otherwise. Steep-slope parcels require that geotechnical report by local rule. The structural workload follows the market — long-span warehouse and distribution frames, Boeing-adjacent industrial work, and seismic upgrades of older valley-floor commercial stock.",
    civil:
      "Civil design in Auburn is governed by Title 15's local chapters as much as by the state code: floodplain development management (Ch. 15.68) for Green River valley-floor sites, and land clearing, filling, and grading rules (Ch. 15.74) for the bluff-edge parcels where a geotechnical report is mandatory. Water and sewer are city utilities, so capacity and connection design stay at the Permit Center, while PSE coordination covers the dry utilities. Auburn Public Works Standard Details govern frontage and right-of-way work, and the King–Pierce county line through the city changes the fee and tax schedule by parcel.",
    energy:
      "Energy compliance in Auburn is documented to the Washington State Energy Code — the 2021 IECC Commercial with Washington amendments (WAC 51-11C) — which is not the model IECC: Washington's amendments layer a credit system, stringent envelope and lighting requirements, and heat-pump mandates for space and water heating onto the base code, making it one of the strictest commercial energy codes in the United States. In zone 4C's mild marine climate the compliance margin is won on mechanical system selection and ventilation energy recovery, and Auburn's inspectors verify it with a dedicated multi-part energy-efficiency envelope inspection sequence.",
  },
  faqs: [
    {
      q: "What building codes does Auburn, WA enforce?",
      a: "Washington's 2021 I-code package with state amendments — 2021 IBC (WAC 51-50), IMC, IFC, and the 2021 Uniform Plumbing Code — plus the Washington State Energy Code (2021 IECC Commercial with state amendments, WAC 51-11C). Auburn publishes its own design values: 110 mph wind, 25 psf ground snow plus 5 psf rain-on-snow, Seismic Design Category D, and a 12-inch frost line.",
    },
    {
      q: "How are building permits filed in Auburn, WA?",
      a: "Online through MyBuildingPermit.com for most applications, coordinated by the Permit Center in the City Hall Annex, 25 W. Main Street, with building review running roughly two to three weeks. Electrical permits are not issued by the city — they come from the Washington State Department of Labor & Industries.",
    },
    {
      q: "Who provides utilities in Auburn, WA?",
      a: "Puget Sound Energy provides electricity and natural gas. Water and sewer are City of Auburn utilities. Fire protection review follows Valley Regional Fire Authority standards.",
    },
  ],
  research: {
    lastVerified: "2026-11-28", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 50, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://web.auburnwa.gov/contacts/auburnwa/forms/CODES%20&%20DESIGN%20REQUIREMENTS%202021.pdf", "https://giantbuilderswa.com/remodel-guide/auburn"],
      codes: ["https://web.auburnwa.gov/contacts/auburnwa/forms/CODES%20&%20DESIGN%20REQUIREMENTS%202021.pdf", "https://app.leg.wa.gov/wAc/default.aspx?cite=51"],
      amendments: ["https://web.auburnwa.gov/contacts/auburnwa/forms/CODES%20&%20DESIGN%20REQUIREMENTS%202021.pdf", "https://cityrulelookup.com/blog/building-safety-rules-in-auburn-wa"],
      utilities: ["https://www.pse.com"],
      climate: ["https://web.auburnwa.gov/contacts/auburnwa/forms/CODES%20&%20DESIGN%20REQUIREMENTS%202021.pdf"],
      market: ["https://www.auburnwa.gov"],
    },
  },
};
