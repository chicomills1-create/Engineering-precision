import type { CityData } from "../types";

export const oceanside: CityData = {
  slug: "oceanside",
  name: "Oceanside",
  stateSlug: "california",
  county: "San Diego County",
  ahj: {
    office: "City of Oceanside Building Division, Development Services Department",
    process:
      "Oceanside's Building Division at City Hall South, 300 North Coast Highway, has taken all building applications with plan submittals online only since January 2, 2025 — paper plans are no longer accepted. Contractors file eligible single-family permits (HVAC and water-heater replacements, re-pipes, roof work, solar including SolarAPP+, EV chargers, temporary power poles) directly in eTRAKiT; other projects file the electronic Building Permit Application, receive an invoice and payment link, and upload plans and documents as PDFs through a Box account for electronic plan review. Submitted applications expire after two years and issued permits after three calendar years.",
  },
  codes: {
    building: "2022 California Building Code (Title 24, Part 2), as amended in the City of Oceanside Code of Ordinances Chapter 6",
    energy: "2022 California Energy Code (Title 24, Part 6) and 2022 California Green Building Standards Code (CALGreen, Title 24, Part 11)",
    amendments:
      "Oceanside amends the California codes in Chapter 6 of its Code of Ordinances — its Informational Bulletin IB 116 restates CBC Section 105 permit requirements and the city's exempt-work list as locally amended, including a single 120-square-foot detached accessory structure allowance per single-family lot and a 6-foot fence threshold. The Building Division gives no verbal exemption determinations: an exemption counts only when confirmed in writing on the city's Permit Exemption Form, a local rule that trips up teams used to counter confirmations elsewhere.",
  },
  utilities: {
    electric: "San Diego Gas & Electric (SDG&E) delivers electricity and natural gas; Clean Energy Alliance, the community choice aggregator, has been the default generation provider since April 2024",
    notes:
      "Oceanside splits generation from delivery: SDG&E owns the wires, gas system, and meter work, while Clean Energy Alliance supplies default generation (customers may opt out to SDG&E supply), so service applications start with SDG&E regardless of generation choice. Water and sewer are City of Oceanside Water Utilities services — the city buys water from the San Diego County Water Authority — which puts new-service, capacity, and sewer coordination for commercial projects inside city hall while electric coordination runs through SDG&E's service process.",
  },
  climateNotes:
    "California Energy Commission climate zone 7 and ASHRAE zone 3B on the North San Diego County coast: the mildest heating/cooling regime in the state, with marine-layer mornings, salt-air corrosion exposure for coastal equipment, moderate seismic demand, and inland-valley heat and wildfire exposure in the city's eastern neighborhoods along the San Luis Rey River.",
  marketNotes:
    "Oceanside is San Diego County's northern coastal anchor, shaped by Marine Corps Base Camp Pendleton immediately to its north — driving housing, retail, and services demand from military households — plus a tourism economy built on its harbor, pier, and beaches, the Oceanside Boulevard and Mission Avenue commercial corridors, and employers including Genentech's Oceanside biologics campus and Tri-City Medical Center. Commercial work concentrates in hospitality, retail, medical, industrial along Oceanside Boulevard, and Camp Pendleton-adjacent housing.",
  narratives: {
    mep:
      "MEP design in Oceanside runs through a fully digital Building Division: submittals move by eTRAKiT for eligible trade permits and by electronic application plus Box upload for plan-review projects, under the 2022 Title 24 package as amended in city Code Chapter 6. Electric design must separate delivery from generation — SDG&E for service and meter work, Clean Energy Alliance as default supply since April 2024 — and coastal salt air argues for corrosion-resistant exterior equipment specification within a few blocks of the beach.",
    structural:
      "Oceanside structural design under the 2022 CBC balances moderate seismic demand against coastal conditions: marine corrosion exposure for connectors and reinforcement near the water, bluff and coastal-erosion setbacks on oceanfront sites, and San Luis Rey River floodplain constraints inland. The city's housing stock serving Camp Pendleton families and its older downtown building inventory add existing-building evaluation work under the California Existing Building Code.",
    civil:
      "Civil design in Oceanside coordinates city water and sewer — supplied wholesale by the San Diego County Water Authority — with drainage toward the San Luis Rey River, Buena Vista Creek, and the Pacific. Coastal sites add bluff stability, beach-access, and California Coastal Commission overlay considerations, while eastern sites carry river floodplain and wildland-edge grading conditions; frontage and utility work runs through the same Development Services Department as the building permit.",
    energy:
      "Energy compliance in Oceanside is documented to the 2022 California Energy Code (Title 24, Part 6) with CALGreen, in CEC climate zone 7 — California's mildest zone, where natural ventilation and marine-layer cooling can carry much of the load and compliance margins turn on lighting, controls, and envelope solar gain rather than mechanical capacity. Clean Energy Alliance default generation gives commercial owners a local renewable-supply option on top of code compliance.",
  },
  faqs: [
    {
      q: "How do building permits work in Oceanside, CA?",
      a: "All applications with plans have been online-only since January 2, 2025. Eligible single-family trade permits are filed by contractors in eTRAKiT; other projects use the electronic Building Permit Application and upload PDF plans through Box for electronic plan review by the Building Division.",
    },
    {
      q: "Who provides electric service in Oceanside?",
      a: "SDG&E delivers electricity and natural gas and handles service and meter work. Generation defaults to Clean Energy Alliance, the community choice aggregator, since April 2024, with an opt-out to SDG&E supply available.",
    },
    {
      q: "Can the Oceanside Building Division confirm a permit exemption by phone?",
      a: "No. The division does not give verbal exemption determinations — an exemption is valid only when confirmed in writing via the city's Permit Exemption Form, and the exempt-work list is published in Informational Bulletin IB 116 under the 2022 California codes as amended by city Code Chapter 6.",
    },
  ],
  research: {
    lastVerified: "2026-11-27", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 56, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://records.ci.oceanside.ca.us/gov/dev/bldg/permits.asp"],
      codes: ["https://records.ci.oceanside.ca.us/civicax/filebank/blobdload.aspx?blobid=59461"],
      amendments: ["https://records.ci.oceanside.ca.us/civicax/filebank/blobdload.aspx?blobid=59461"],
      utilities: ["https://www.movingtooceansideca.com/relocation-guide"],
      climate: ["https://www.weather.gov/sgx/"],
      market: ["https://remarkhomes.com/areas/oceanside/"],
    },
  },
};
