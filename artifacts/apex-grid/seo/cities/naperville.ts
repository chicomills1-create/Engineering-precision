import type { CityData } from "../types";

export const naperville: CityData = {
  slug: "naperville",
  name: "Naperville",
  stateSlug: "illinois",
  county: "DuPage County",
  ahj: {
    office: "City of Naperville Transportation, Engineering and Development (TED) Business Group — Building Permits & Inspections, Naperville Municipal Center (400 S. Eagle St.)",
    process:
      "Naperville's TED Business Group takes permit applications, payments, and resubmittals through the city's online Permitting, Plans and Licensing portal (Civic Access), with the Chief Building Official as code official. Commercial work splits into two tracks that out-of-town teams often confuse: a Tenant Build-Out Permit when the space itself is modified, and a Business Occupancy Permit when a business simply takes an existing space — and the city holds Tuesday-morning pre-application meetings for businesses moving into existing commercial, retail, or industrial space. Fire alarm and fire suppression permits run separately through the Naperville Fire Department, and food establishments add DuPage County Health Department plan review.",
  },
  codes: {
    building: "2024 International Building Code with City of Naperville local amendments (Municipal Code Title 5, Chapter 1; Ordinance 26-010, applying to plans submitted on or after April 1, 2026)",
    energy: "Illinois Energy Conservation Code — 2024 International Energy Conservation Code with Illinois amendments (71 Ill. Adm. Code 600), mandatory statewide for permits from November 30, 2025; ASHRAE 90.1-2022 is the alternate commercial compliance path",
    amendments:
      "Naperville's Title 5 amendments reach deep into the model codes: Section 5-1A-3 deletes the IBC elevator chapter outright and substitutes the state-mandated Illinois Elevator Safety Rules (41 Ill. Admin. Code 1000.60), Section 5-1F-2 deletes the NEC's alternative engineered design option and its appeals chapter, and plumbing is governed primarily by the Illinois State Plumbing Code ahead of the adopted IPC. Electrical work follows the 2023 NEC (Section 5-1F-1) and must be performed by state-licensed contractors registered with the city.",
  },
  utilities: {
    electric: "Naperville Electric Utility — the city-owned municipal electric utility — serves most of Naperville; Commonwealth Edison serves some fringe areas",
    notes:
      "Naperville owns its electric utility, which purchases power supply through the Illinois Municipal Electric Agency (IMEA), so new commercial services, capacity checks, and interconnections are handled by a city department rather than an investor-owned utility — the city even publishes residential and commercial solar capacity maps showing where the distribution system can accept generation. Solar and battery systems need a signed Interconnection Agreement with the Electric Utility before they can be energized, on top of the TED building permit. Water and sewer are also City of Naperville utilities.",
  },
  climateNotes:
    "ASHRAE/IECC climate zone 5A (cool-humid) in the western Chicago suburbs: 42-inch frost depth governs foundation design, ground snow loads and lake-influenced winter storms shape roof design, and hot, humid summers drive real cooling loads. Flat glacial terrain and the DuPage River watershed make stormwater detention a first-order site design constraint.",
  marketNotes:
    "Naperville anchors the I-88 Illinois Technology and Research Corridor, with Nokia's Naperville campus (the former Bell Labs/Lucent site), BP's Naperville research campus, and a deep bench of corporate offices along Warrenville and Diehl Roads. Edward Hospital, North Central College, and one of the region's strongest downtown retail districts round out a market dominated by office and lab tenant work, healthcare, hospitality, and high-end retail and restaurant build-outs.",
  narratives: {
    mep:
      "MEP design in Naperville starts with the city's two-track commercial permitting: a Tenant Build-Out Permit for modified spaces versus a Business Occupancy Permit for unmodified ones, both filed through the Civic Access portal under the TED Business Group. Electrical design follows the 2023 NEC as locally amended — Naperville deletes the NEC's alternative engineered design option — and all electrical work must be by city-registered, state-licensed contractors. Because the electric utility is the city itself, service capacity and any solar or battery interconnection agreement are coordinated with the Naperville Electric Utility in parallel with plan review.",
    structural:
      "Structural design in Naperville is documented to the 2024 IBC with Title 5 local amendments for submittals from April 1, 2026. Zone 5A fundamentals control: 42-inch frost depth for foundations, ground snow and drift loads on the large low-slope roofs typical of the I-88 corridor's office and warehouse stock, and wind design for open suburban exposures. One amendment with direct structural coordination impact: elevators are designed to the Illinois Elevator Safety Rules, not the IBC's elevator chapter, which Naperville deletes.",
    civil:
      "Civil design in Naperville is dominated by stormwater: the city's detention and DuPage River watershed requirements, administered through TED's engineering reviewers, size basins and restrict release rates on nearly every commercial site, and final grading and top-of-foundation surveys are formal permit sub-records in the Civic Access portal. Water and sewer are city utilities, so service sizing and tap coordination stay inside the same municipal review as the building permit.",
    energy:
      "Energy compliance in Naperville follows the Illinois Energy Conservation Code — the 2024 IECC with Illinois amendments, mandatory statewide for permit applications from November 30, 2025 — with ASHRAE 90.1-2022 available as the alternate commercial path through the IECC. The Naperville Electric Utility layers local incentives on top of code: non-residential renewable energy grants, EV charger rebates, and published solar capacity maps, so the energy package and the utility interconnection are designed together.",
  },
  faqs: [
    {
      q: "Who provides electric service in Naperville, IL?",
      a: "The Naperville Electric Utility — the city-owned municipal utility, powered through the Illinois Municipal Electric Agency — serves most of the city; Commonwealth Edison serves some fringe areas. New services and solar interconnections are coordinated with the city utility, and solar systems need a signed Interconnection Agreement before energizing.",
    },
    {
      q: "What building codes does Naperville enforce?",
      a: "Under Ordinance 26-010, plans submitted on or after April 1, 2026 are reviewed against the 2024 I-codes with Naperville's Title 5 amendments — 2024 IBC, IEBC, IFC, IMC, IPC, and IFGC — plus the 2023 NEC and the current Illinois Accessibility, State Plumbing, and Energy Conservation Codes. Energy compliance is the 2024 IECC with Illinois amendments.",
    },
    {
      q: "What is the difference between a Naperville Tenant Build-Out Permit and a Business Occupancy Permit?",
      a: "A Tenant Build-Out Permit covers businesses modifying the interior or exterior of an existing space; a Business Occupancy Permit covers a new business taking a space with no modification. The TED Business Group holds pre-application meetings on Tuesday mornings for businesses occupying existing commercial space, and permits are filed through the city's Civic Access portal.",
    },
  ],
  research: {
    lastVerified: "2026-11-27", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 52, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://www.naperville.il.us/css-permits-plans-licensing/knowledge-center/"],
      codes: ["https://naperville.legistar1.com/naperville/attachments/dd35456d-3318-4b07-b4d2-6823a5bb7d55.pdf"],
      amendments: ["https://www.naperville.il.us/458/Electrical-Electrical-Low-Voltage-Permit"],
      utilities: ["https://www.naperville.il.us/solar-panel-guidelines"],
      climate: ["https://cdb.illinois.gov/business/codes/illinois-energy-codes/illinois-energy-conservation-code.html"],
      market: ["https://www.naperville.il.us/313/Building-Development"],
    },
  },
};
