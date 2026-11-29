import type { CityData } from "../types";

export const bellingham: CityData = {
  slug: "bellingham",
  name: "Bellingham",
  stateSlug: "washington",
  county: "Whatcom County",
  ahj: {
    office: "City of Bellingham Permit Center, Planning and Community Development Department, City Hall, 210 Lottie Street, 1st Floor, Bellingham, WA 98225",
    process:
      "The Permit Center handles building, land use, public works, and fire permits from the first floor of City Hall, but the intake routes split by permit type: mechanical, plumbing, electrical, fire, water heater, re-roof, and sign permits are applied for online through the city's TRAKiT portal, while building permit applications are submitted electronically by email to permits@cob.org or on a flash drive at the counter. Energy code compliance forms are version-specific — non-residential and larger multifamily submittals must use the 2021 Washington State Energy Code versions of the envelope, lighting, and mechanical forms the city specifies.",
  },
  codes: {
    building: "2021 International Building Code with Washington State amendments (Chapter 51-50 WAC) and City of Bellingham local amendments, effective March 15, 2024 (Washington State Building Code, RCW 19.27)",
    energy: "2021 Washington State Energy Code — Commercial Provisions (Chapter 51-11C WAC), among the most stringent commercial energy codes in the United States",
    amendments:
      "Bellingham adopts the state codes in Municipal Code Chapter 17.10, replacing the model codes' administrative chapters with its own Construction Administrative Code (BMC 17.10.020) and adding local amendments to the IBC and IRC — but no local technical amendments to the electrical code. The live transition is electrical: the city currently enforces the 2023 NEC with state amendments (WAC 296-46B), and Washington's adoption of the reorganized 2026 NEC takes effect December 31, 2026, with permits issued and plan reviews accepted before that date grandfathered.",
  },
  utilities: {
    electric: "Puget Sound Energy — electric and natural gas service in Bellingham",
    notes:
      "Puget Sound Energy supplies both electricity and natural gas, so commercial service, capacity, and electrification questions run through one utility — significant in a city with strong decarbonization policy, where all-electric commercial design is increasingly the default conversation. Water and sewer are City of Bellingham utilities drawing on the Lake Whatcom watershed, and the city's stormwater regime is shaped by salmon habitat, wetlands, and shoreline protection, which makes stormwater review a substantive design gate rather than a formality on sites near creeks and the bay.",
  },
  climateNotes:
    "IECC climate zone 4C (marine) on Bellingham Bay in Washington's northwest corner: mild, wet winters, cool dry summers, and minimal snow or extreme heat — the design drivers are rain, moisture management, and envelope durability rather than thermal extremes. Seismic design is significant (Cascadia subduction and crustal fault sources), and shoreline and creek-adjacent sites add flood, wetland, and habitat review layers.",
  marketNotes:
    "Bellingham is the Whatcom County seat and the economic center of Washington's northwest corner: Western Washington University and PeaceHealth St. Joseph Medical Center are the anchor institutions, the Port of Bellingham runs the airport, marina, and the Alaska Marine Highway ferry terminal, and BP's Cherry Point refinery and the Canadian border economy shape the wider county market. Downtown and waterfront redevelopment — including the former Georgia-Pacific mill site — plus steady multifamily and institutional work define the commercial pipeline.",
  narratives: {
    mep:
      "MEP design in Bellingham is documented to Washington's 2021 code family — the state-amended IMC and IPC and the NEC as adopted in WAC 296-46B (2023 edition today; the reorganized 2026 NEC takes effect December 31, 2026) — with trade permits filed through the TRAKiT portal and building permits submitted electronically to the Permit Center at 210 Lottie Street. Puget Sound Energy is the single electric and gas utility. The 2021 Washington State Energy Code's commercial provisions push mechanical design toward heat pumps, energy recovery, and electrification, and the city's version-specific energy forms must match the submittal or it comes back.",
    structural:
      "Structural design in Bellingham follows the 2021 IBC with Washington amendments (51-50 WAC) and the city's BMC 17.10 local amendments, under Pacific Northwest criteria: significant seismic design from Cascadia and crustal sources, modest snow, marine wind exposure on the bay, and soils that range from glacial till to soft shoreline deposits on the waterfront redevelopment sites. Much of the structural market is institutional and multifamily work for the university and hospital anchors, plus the long-running conversion of the former Georgia-Pacific waterfront — where existing-structure and geotechnical questions dominate.",
    civil:
      "Civil design in Bellingham is environmental first: the city's stormwater, wetland, shoreline, and salmon-habitat protections review sites against Lake Whatcom watershed rules and creek buffers before the building code conversation starts. Water and sewer are city utilities, Puget Sound Energy handles power and gas, and the Permit Center coordinates building, land use, public works, and fire permits from one counter — but with split intake routes (TRAKiT for trades, electronic submittal for building permits) that the civil set must be packaged to match.",
    energy:
      "Energy compliance in Bellingham is documented to the 2021 Washington State Energy Code, Commercial Provisions (51-11C WAC) — a code materially stricter than the model IECC, with fossil-fuel restrictions and efficiency credits that push commercial design toward all-electric heat-pump systems. The city enforces version discipline: submittals must use the 2021 WSEC envelope, lighting, and mechanical compliance forms it specifies. In mild zone 4C, the compliance margin is won on system selection and controls rather than envelope extremes, and PSE's single-utility electric/gas position makes the electrification analysis straightforward to document.",
  },
  faqs: [
    {
      q: "What building codes does Bellingham, WA enforce?",
      a: "Washington's mandatory statewide codes as adopted in BMC Chapter 17.10, effective March 15, 2024: the 2021 IBC with state (51-50 WAC) and local amendments, the 2021 Washington State Energy Code commercial provisions (51-11C WAC), and the 2023 NEC — which Washington replaces with the 2026 NEC effective December 31, 2026.",
    },
    {
      q: "How are permits filed in Bellingham?",
      a: "It depends on the permit type. Trade permits (mechanical, plumbing, electrical, fire, re-roof, sign) go through the city's TRAKiT portal, while building permit applications are submitted electronically by email to permits@cob.org or on a flash drive at the Permit Center, City Hall, 210 Lottie Street. Energy submittals must use the city's specified 2021 WSEC form versions.",
    },
    {
      q: "Who provides utilities in Bellingham, WA?",
      a: "Puget Sound Energy provides both electricity and natural gas. Water and sewer are City of Bellingham utilities, supplied from the Lake Whatcom watershed.",
    },
  ],
  research: {
    lastVerified: "2026-11-28", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 48, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://cob.org/services/permits/getting-started-2", "https://alliancepermitting.com/guides/washington/bellingham-building-permit"],
      codes: ["https://www.cob.org/documents/planning/applications-forms/114-adopted-codes.pdf", "https://cob.org/services/permits/construction-codes"],
      amendments: ["https://cob.org/services/permits/construction-codes"],
      utilities: ["https://www.pse.com"],
      climate: ["https://www.weather.gov/sew/"],
      market: ["https://www.cob.org"],
    },
  },
};
