import type { CityData } from "../types";

export const boulder: CityData = {
  slug: "boulder",
  name: "Boulder",
  stateSlug: "colorado",
  county: "Boulder County",
  ahj: {
    office: "City of Boulder Planning and Development Services, 1101 Arapahoe Avenue (Municipal Building / Park Central), Boulder, CO 80302; permit services also at 1777 Broadway",
    process:
      "Boulder's Planning and Development Services department issues building permits, inspections, design review, and zoning approvals for the city — unincorporated Boulder County is a separate authority with its own code. Applications are submitted through the city's EnerGov Customer Self-Service portal, construction value is determined under the city's published valuation guidance and a cost estimate must accompany the application, and many commercial projects pass through the city's site review and design advisory processes before building plan review. Walk-in service runs limited weekday hours, so the portal is the working channel for submittals, corrections, and inspection scheduling.",
  },
  codes: {
    building: "2024 International Building Code with City of Boulder local amendments (Title 10, Boulder Revised Code), effective August 1, 2025",
    energy: "2024 City of Boulder Energy Conservation Code (CoBECC), effective December 1, 2024 — commercial new construction must beat ASHRAE 90.1-2022 performance by 10–15% and be all-electric or non-fossil with limited exceptions",
    amendments:
      "Boulder writes its own energy conservation code, far beyond the state minimum: the 2024 CoBECC requires new homes to be all-electric, homes of 3,000 square feet and larger to reach net-zero energy (ERI 0), smaller homes ERI 30 or less, and commercial construction above $500,000 valuation to meet performance targets beating ASHRAE 90.1-2022 by 10 or 15 percent; Level 3 alterations trigger ERI 50 or a 30 percent improvement. The city also adopted the 2024 International Wildland-Urban Interface Code with local amendments for permits after August 1, 2025 — including noncombustible fence sections within 8 feet of buildings in the WUI area — and the city charter caps building height at 55 feet.",
  },
  utilities: {
    electric: "Xcel Energy",
    notes:
      "Xcel Energy supplies electricity and natural gas in Boulder, but the 2024 CoBECC's all-electric requirements for new construction mean gas service is largely designed out of new projects and Xcel electric service capacity — panel and transformer sizing for heat pumps, induction, and EV charging — becomes the pacing utility item. The City of Boulder provides water, wastewater, and stormwater utilities from its mountain watershed system. Xcel time-of-use rates and the city's climate goals make on-site solar and load flexibility economic as well as code-relevant, and projects in the WUI area should confirm service routing against wildfire mitigation plans.",
  },
  climateNotes:
    "IECC climate zone 5B (cool-dry) at 5,400 feet against the Flatirons: ground snow loads with foothill variability, extreme downslope (chinook) wind events, intense sun and hail, and wildfire in the wildland-urban interface — the 2021 Marshall Fire in adjacent communities — drive design. Altitude derates equipment, seismic demand is low (Category B), and creek floodplains from Boulder Creek and its tributaries cross the city.",
  marketNotes:
    "Boulder's economy runs on the University of Colorado Boulder, federal research laboratories (NOAA, NIST, NCAR), and a dense technology and natural-products sector — Google's Pearl Place campus, Apple, Amazon, and a biotech cluster around the CU research park. That base sustains laboratory, research, and high-spec office construction under some of the tightest energy rules in the country, plus Pearl Street retail, hospitality, and constrained multifamily infill shaped by the 55-foot height limit and the city's growth boundaries.",
  narratives: {
    mep:
      "MEP design in Boulder is documented to the 2024 I-codes with city amendments (effective August 1, 2025) and, decisively, to the 2024 City of Boulder Energy Conservation Code, which requires new commercial work to be all-electric or non-fossil and to beat ASHRAE 90.1-2022 performance by 10 to 15 percent. Permits run through Planning and Development Services' EnerGov portal with city valuation rules. Xcel Energy is the electric utility; at 5,400 feet, altitude derating, heat pump performance in zone 5B winters, and laboratory ventilation loads for the CU and federal-lab market make the MEP design the project's central engineering problem, not a compliance afterthought.",
    structural:
      "Structural design in Boulder follows the 2024 IBC with city amendments: foothill snow loads and drifting, extreme chinook wind events off the Flatirons, and the 2024 IWUIC ignition-resistant construction classes in the WUI area are the controlling criteria, with Seismic Design Category B keeping lateral design wind-governed. Soils range from foothill colluvium and expansive clays on the east side to creek alluvium along Boulder Creek. The 55-foot charter height limit shapes a low-rise structural market of mass timber, steel, and concrete laboratory, office, and multifamily buildings.",
    civil:
      "Civil design in Boulder works with the city's own water, wastewater, and stormwater utilities and some of Colorado's strictest drainage and floodplain rules: Boulder Creek and its tributaries carry mapped floodplains through the city, and stormwater quality and detention standards are enforced at site review before building permit. WUI-area projects add defensible space and access requirements, and the city's complete-streets and bike infrastructure standards shape frontage design on nearly every commercial project. County parcels outside the city limits answer to Boulder County instead — jurisdiction must be confirmed by parcel.",
    energy:
      "Energy compliance in Boulder is documented to the 2024 City of Boulder Energy Conservation Code (CoBECC), in effect since December 1, 2024 — not the IECC. New commercial construction and additions above $500,000 in valuation must meet the code's performance requirements and applicable energy use intensity targets, beating ASHRAE 90.1-2022 by 10 or 15 percent, and must be all-electric or non-fossil with limited exceptions. Documentation is by alteration level for existing buildings, with ERI reports for larger scopes; Xcel time-of-use rates and on-site solar economics reward designing past the floor the code sets.",
  },
  faqs: [
    {
      q: "What building and energy codes does Boulder, CO enforce?",
      a: "The 2024 International Codes with City of Boulder amendments (Title 10, Boulder Revised Code), effective August 1, 2025 — and for energy, the city's own 2024 City of Boulder Energy Conservation Code (CoBECC), effective December 1, 2024, which requires all-electric new construction and commercial performance 10–15% better than ASHRAE 90.1-2022.",
    },
    {
      q: "How are building permits filed in Boulder, CO?",
      a: "Through the City of Boulder Planning and Development Services EnerGov Customer Self-Service portal, with a cost estimate accompanying the application under the city's valuation guidance. Many commercial projects complete site review before building plan review. Unincorporated Boulder County parcels are permitted by the county, not the city.",
    },
    {
      q: "Who provides electric and water service in Boulder, CO?",
      a: "Xcel Energy provides electricity and natural gas, though the 2024 CoBECC designs gas out of most new construction. The City of Boulder provides water, wastewater, and stormwater service from its municipal utility system.",
    },
  ],
  research: {
    lastVerified: "2026-11-28", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 62, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://bouldercolorado.gov/residential-building-permit-guide"],
      codes: ["https://alliancepermitting.com/guides/colorado/boulder-building-permit"],
      amendments: ["https://alliancepermitting.com/guides/colorado/boulder-building-permit"],
      utilities: ["https://co.my.xcelenergy.com"],
      climate: ["https://www.weather.gov/bou/"],
      market: ["https://bouldercolorado.gov"],
    },
  },
};
