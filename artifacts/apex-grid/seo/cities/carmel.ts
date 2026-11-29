import type { CityData } from "../types";

export const carmel: CityData = {
  slug: "carmel",
  name: "Carmel",
  stateSlug: "indiana",
  county: "Hamilton County",
  ahj: {
    office: "City of Carmel Building Safety Office — Department of Community Services (DOCS), One Civic Square, Carmel, IN 46032",
    process:
      "Carmel issues a single Improvement Location Permit per project through its online permitting system, with plans uploaded to ProjectDox once a permit number is assigned; the Builder of Record is responsible for all construction, inspections, and fees. Class 1 (commercial) structures also need a state Construction Design Release from Indiana before construction unless exempt under 675 IAC 12-6-4. Carmel's ADLS architecture and design review through the Plan Commission is a separate, slower track — the city advises allowing roughly 2–4 months for it.",
  },
  codes: {
    building: "2014 Indiana Building Code (675 IAC 13, based on the 2012 IBC with Indiana amendments) for Class 1 structures; 2020 Indiana Residential Code for dwellings",
    energy: "2010 Indiana Energy Conservation Code (675 IAC 19) — ANSI/ASHRAE 90.1-2007 for commercial buildings",
    amendments:
      "Indiana's Fire Prevention and Building Safety Commission rules are statewide law and preempt conflicting or more-stringent local ordinances, so Carmel cannot write its own building code; its local layer is the Unified Development Ordinance, overlay and planned-unit-development standards, and ADLS design review. That makes Carmel's code editions older than its peer suburbs in other states — the 2014 Indiana Building Code and ASHRAE 90.1-2007 commercial energy standard still govern.",
  },
  utilities: {
    electric: "Duke Energy Indiana",
    notes:
      "Duke Energy Indiana provides electric service in Carmel (natural gas from CenterPoint Energy), and service design, transformer placement, and metering must be confirmed with Duke before drawings are finalized — the city's reviewers flag mismatched utility assumptions. Water and sewer are municipal through Carmel Utilities, whose capacity and tap process is straightforward in the city's newer growth areas but should be confirmed early for large commercial loads along the US-31 and Meridian corridors.",
  },
  climateNotes:
    "IECC climate zone 5A (cool-humid) in central Indiana: cold winters with a meaningful frost depth and ground snow load, hot humid summers, and severe convective storms with straight-line wind and tornado exposure. Freeze-protected foundations, snow and wind design under ASCE 7 as adopted by Indiana, and stormwater detention for intense summer rainfall are the standard design drivers.",
  marketNotes:
    "Carmel is Hamilton County's corporate and medical hub: the US-31/Meridian Street corridor carries national-scale office campuses (Allied Solutions, KAR Global/OPENLANE, and CNO Financial among them), IU Health North Hospital anchors medical construction, and the Arts & Design District, Midtown, and City Center sustain continuous mixed-use, hospitality, and multifamily work. High design-review expectations and affluent demographics keep tenant-improvement and civic project volume steady.",
  narratives: {
    mep:
      "MEP design in Carmel is documented to Indiana's statewide codes — the 2014 Indiana Building Code family with the 2010 Indiana Energy Conservation Code (ASHRAE 90.1-2007) for commercial energy — filed as a single Improvement Location Permit with plans in ProjectDox, plus a state Construction Design Release for Class 1 structures. Duke Energy Indiana is the electric utility, and in climate zone 5A the mechanical design balances real winter heating against humid summer cooling for the Meridian corridor's office, medical, and mixed-use stock.",
    structural:
      "Structural design in Carmel follows the 2014 Indiana Building Code (2012 IBC with Indiana amendments) and its ASCE 7 load basis: zone 5A ground snow, central-Indiana wind with tornado-aware detailing for essential facilities, and Seismic Design Category B. Local ordinances cannot exceed the state code, so the structural variables are Carmel's soils — glacial till and localized fill — and the project types themselves: structured parking, podium mixed-use in Midtown and City Center, and hospital-campus expansions at IU Health North.",
    civil:
      "Civil design in Carmel runs through the Unified Development Ordinance and ADLS design review as much as through the building code: stormwater detention sized for intense convective rainfall, Carmel Utilities water and sewer taps, and the city's exacting streetscape, roundabout, and trail standards shape every commercial site. Because Indiana preempts local building-code amendments, the civil and site package — not the technical codes — is where Carmel projects most often pick up review cycles.",
    energy:
      "Energy compliance in Carmel is documented to the 2010 Indiana Energy Conservation Code, which sets ANSI/ASHRAE 90.1-2007 as the commercial standard (675 IAC 19-4) — a materially older baseline than the current ASHRAE editions most national design teams default to. Compliance documentation should be built to 90.1-2007 explicitly rather than a newer edition, and Duke Energy Indiana efficiency programs can reward designs that exceed the dated state minimum on lighting and HVAC for corridor office and medical projects.",
  },
  faqs: [
    {
      q: "What building code does Carmel, IN enforce?",
      a: "Indiana's statewide codes: the 2014 Indiana Building Code (2012 IBC with state amendments) for commercial Class 1 structures and the 2020 Indiana Residential Code for dwellings. Indiana law preempts more-stringent local building codes, so Carmel's own layer is zoning and design review.",
    },
    {
      q: "How are commercial permits issued in Carmel, IN?",
      a: "Through the Building Safety Office at One Civic Square as a single Improvement Location Permit, with plans uploaded to ProjectDox. Class 1 structures also generally require a state Construction Design Release before construction, and Plan Commission ADLS design review can take roughly 2–4 months on its own track.",
    },
    {
      q: "Who provides electric service in Carmel, IN?",
      a: "Duke Energy Indiana provides electricity and CenterPoint Energy provides natural gas. Water and sewer are municipal, operated by Carmel Utilities.",
    },
  ],
  research: {
    lastVerified: "2026-11-28", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 54, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://www.carmel.in.gov/286/Building-Safety-Office"],
      codes: ["https://alliancepermitting.com/guides/indiana/carmel-building-permit"],
      amendments: ["https://energycodes.gov/status/states/indiana"],
      utilities: ["https://www.duke-energy.com"],
      climate: ["https://www.weather.gov/ind/"],
      market: ["https://www.carmel.in.gov"],
    },
  },
};
