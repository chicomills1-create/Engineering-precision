import type { CityData } from "../types";

export const conroe: CityData = {
  slug: "conroe",
  name: "Conroe",
  stateSlug: "texas",
  county: "Montgomery County",
  ahj: {
    office: "City of Conroe Community Development Department \u2014 Building Inspections / Permit Office, Conroe City Hall, 300 W. Davis Street, Conroe, TX 77301",
    process: "Conroe's building inspection department at City Hall issues permits and enforces the code, and no work may commence until the permit has issued (Code of Ordinances Section 14-33). Submittals require two complete sets of drawings for residential and three for nonresidential construction, reviewed alongside the Fire Marshal's Office, and the city transitioned its permitting and inspection system to the OpenGov portal in December 2025. Fire code plan review runs through the Fire Marshal, whose approvals do not relieve the project of adopted fire code and ordinance compliance.",
  },
  codes: {
    building: "2009 International Building Code for nonresidential construction (Code of Ordinances Section 14-81; 2009 IRC for one- and two-family dwellings, Section 14-61), with City of Conroe local amendments",
    energy: "2015 International Energy Conservation Code as adopted by the City of Conroe (consistent with the Texas statewide commercial energy code framework)",
    amendments: "Conroe enforces a notably old adopted family: the 2009 IBC for nonresidential work and the 2009 IRC for dwellings, each with local amendments in Chapter 14 of the Code of Ordinances, and the 2009 International Fire Code \u2014 while newer pieces have been layered on, including the 2018 International Swimming Pool and Spa Code and the NEC as adopted by the Texas Department of Licensing and Regulation under the Texas Electrical Safety and Licensing Act. Variances from the code are granted only through a City Council equivalency evaluation, and violations carry fines up to $2,000 per day.",
  },
  utilities: {
    electric: "Entergy Texas \u2014 electric service across most of Conroe (MidSouth Electric Cooperative serves northern and rural edges)",
    notes: "Entergy Texas serves most of Conroe, with MidSouth Electric Cooperative on northern edges \u2014 confirm the provider by address, since the two territories interleave in the growth corridors. The City of Conroe provides water and sewer, drawing on San Jacinto River Authority surface water and groundwater, and utility capacity in the fast-growing I-45 and SH-105 corridors is a genuine feasibility question as the city extends mains. CenterPoint Energy provides natural gas. Entergy service lead times for large commercial loads should be started at site selection.",
  },
  climateNotes: "IECC climate zone 2A (hot-humid) in the Piney Woods of Montgomery County: long hot humid summers make cooling and latent loads dominant, winters are mild with occasional freezes, and the forested, creek-cut terrain (San Jacinto River tributaries) produces localized flooding in intense Gulf rainfall events. Wind design accounts for inland hurricane remnants; seismic demand is negligible.",
  marketNotes: "Conroe is the Montgomery County seat and one of the fastest-growing cities in Texas: Conroe ISD, HCA Houston Healthcare Conroe and the medical district, the I-45 industrial and logistics corridor, Lake Conroe's tourism and second-home economy to the northwest, and county government anchor demand. Master-planned growth spilling south toward The Woodlands and the Grand Parkway (SH 99) corridor sustains retail, multifamily and light industrial construction across the city.",
  narratives: {
    mep: "MEP design in Conroe is documented to the city's adopted 2009 I-code family with the TDLR-adopted NEC for electrical work, filed with the building inspection department \u2014 three drawing sets for nonresidential work \u2014 with Fire Marshal review in parallel and permitting now run through OpenGov. Entergy Texas is the principal electric utility, and in zone 2A the mechanical design is governed by cooling capacity and humidity control for medical, school and industrial occupancies, with Entergy service sizing started early on the I-45 corridor's large loads.",
    structural: "Structural design in Conroe follows the 2009 IBC as adopted in Section 14-81: negligible seismic demand, wind design for inland hurricane remnants, and foundations governed by Piney Woods soils \u2014 sands and clays with a high water table near the San Jacinto tributaries. The structural pipeline is tilt-up industrial along I-45, wood-frame multifamily and the medical district's steel and concrete work, and teams must consciously design to the 2009 text rather than the newer IBC editions most Texas jurisdictions now enforce.",
    civil: "Civil design in Conroe runs through the City's own water and sewer utilities, where capacity and main extensions in the I-45, SH-105 and Grand Parkway growth corridors are real feasibility gates, and dry utilities split between Entergy Texas, MidSouth Electric at the edges and CenterPoint gas. Forested, creek-cut terrain makes drainage and floodplain work central: San Jacinto River tributaries cross the growth areas, and Montgomery County drainage criteria layer onto the city's subdivision standards.",
    energy: "Energy compliance in Conroe is documented to the 2015 IECC as adopted by the city, consistent with Texas's statewide commercial energy framework \u2014 a newer energy standard than the city's 2009 building code, so the two halves of a submittal sit in different code generations. In zone 2A the compliance margin is won on cooling efficiency, envelope solar control and latent load management, and the mismatch between the 2009 IBC envelope references and the 2015 IECC must be reconciled explicitly in the energy documentation.",
  },
  faqs: [
    {
      q: "What building codes does Conroe, TX enforce?",
      a: "Conroe enforces the 2009 International Building Code for nonresidential construction (Code of Ordinances Section 14-81) and the 2009 International Residential Code for one- and two-family dwellings (Section 14-61), each with local amendments, plus the 2009 International Fire Code. Newer overlays include the 2018 ISPSC and the NEC as adopted by TDLR.",
    },
    {
      q: "How are building permits issued in Conroe, TX?",
      a: "The building inspection department at City Hall issues permits \u2014 no work may start before issuance under Section 14-33 \u2014 with two drawing sets for residential and three for nonresidential submittals, Fire Marshal review in parallel, and permitting and inspections run through the city's OpenGov portal since December 2025.",
    },
    {
      q: "Who provides electric and water service in Conroe, TX?",
      a: "Entergy Texas provides electricity to most of the city, with MidSouth Electric Cooperative on northern edges. The City of Conroe provides water and sewer, and CenterPoint Energy provides natural gas.",
    },
  ],
  research: {
    lastVerified: "2026-11-28", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 52, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://cityrulelookup.com/cities/conroe-tx/building-safety"],
      codes: ["https://cityrulelookup.com/cities/conroe-tx/building-safety"],
      amendments: ["https://www.cityofconroe.org/services/fire/fire_marshal_s_office/new_page.php"],
      utilities: ["https://www.entergytexas.com"],
      climate: ["https://www.weather.gov/hgx/"],
      market: ["https://www.cityofconroe.org"],
    },
  },
};
