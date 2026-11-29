import type { CityData } from "../types";

export const chico: CityData = {
  slug: "chico",
  name: "Chico",
  stateSlug: "california",
  county: "Butte County",
  ahj: {
    office: "City of Chico Community Development Department \u2014 Building Division, Chico City Hall, 411 Main Street, 2nd Floor, Chico, CA 95928",
    process: "Chico's Building Division at City Hall reviews all residential, commercial and industrial projects in the city, with permits run through the eTRAKiT portal (upgraded to a cloud-based system in June 2025) and a staffed permit counter on the second floor. The division also runs a Permit Compliance Program that gives unpermitted structures a pathway to a complete permit record judged on essential life-safety concerns, applying the codes in force at the established date of construction rather than current codes for older work.",
  },
  codes: {
    building: "2025 California Building Standards Code (Title 24) with City of Chico local provisions, Chico Municipal Code Title 16R (2025 CALGreen adopted at Section 16R.16.010)",
    energy: "2025 California Energy Code (Title 24, Part 6) as adopted by the City of Chico",
    amendments: "Chico adopts the state's Title 24 family by reference with comparatively light local amendment \u2014 its Municipal Code Section 16R.16.010 adopts the 2025 California Green Building Standards Code (Part 11) for all new construction, alteration and repair citywide. Distinctive local rules sit in the zoning code instead: Traditional Neighborhood Development standards require fire sprinklers in buildings on off-network streets more than 150 feet from the Emergency Response Network, while ADUs are expressly not required to add sprinklers to a primary home that does not require them.",
  },
  utilities: {
    electric: "Pacific Gas and Electric (PG&E) \u2014 electric and natural gas service across Chico",
    notes: "PG&E provides electricity and natural gas across Chico, so service work, solar interconnection and the wildfire-era PSPS resilience planning that matters in Butte County all run through PG&E. California Water Service (Cal Water) provides retail water in Chico and the City of Chico provides sewer service, so capacity confirmation splits between Cal Water and the city. PG&E's fire-season shutoff protocols make backup power a genuine design consideration for medical, campus and communications occupancies.",
  },
  climateNotes: "IECC climate zone 3B (warm-dry; California Title 24 climate zone 11) on the Sacramento Valley floor below the Sierra foothills: very hot dry summers, mild winters, no snow in the city, and wildfire hazard in the foothill edges \u2014 the 2018 Camp Fire destroyed neighboring Paradise and reshaped regional fire design. Seismic Design Category D applies; valley fog (tule fog) and intense winter rain events are secondary drivers.",
  marketNotes: "Chico is the economic hub of the northern Sacramento Valley: California State University, Chico and Enloe Medical Center are the largest anchors, joined by Sierra Nevada Brewing Co., a strong agricultural processing sector (almonds, rice, olives) for surrounding Butte County, and the downtown and North Chico retail corridors. Post-Camp Fire regional housing demand, Butte College and county government work sustain residential, medical and commercial construction.",
  narratives: {
    mep: "MEP design in Chico is documented to the Title 24 family the city adopts in Municipal Code Title 16R and filed with the Building Division through eTRAKiT. PG&E is the electric and gas utility, and Butte County's fire era shapes the MEP scope: backup power and resilience for Enloe Medical Center and campus occupancies against PG&E public-safety shutoffs, plus cooling-dominated mechanical design for very hot zone 11 summers. The 2025 Energy Code and CALGreen documentation rides with every commercial submittal, and the city's light local amendment keeps the state text central.",
    structural: "Structural design in Chico follows the California Building Code in Seismic Design Category D, with the post-Camp Fire reality that wildfire-resistant construction governs the foothill edges of the city even though the valley floor itself is urban. Wind and snow are minor in the city proper but climb quickly toward the foothills, and the structural pipeline \u2014 university, medical, brewery and agricultural-industrial work \u2014 mixes steel, concrete and heavy timber, including Sierra Nevada Brewing's campus expansions and CSU Chico's continuing capital program.",
    civil: "Civil design in Chico splits utilities between Cal Water for water, the City for sewer and PG&E for dry utilities, and works a valley-floor drainage system of creeks \u2014 Big Chico Creek, Little Chico Creek and Lindo Channel \u2014 that cross the city and drive flood and stormwater review. The Traditional Neighborhood Development sprinkler and street-network rules, plus the city's growth pattern toward North Chico and the foothills, make fire access and water supply for fire flow early civil questions rather than plan-check afterthoughts.",
    energy: "Energy compliance in Chico is documented to the 2025 California Energy Code with CALGreen adopted at Municipal Code Section 16R.16.010 for all construction, alteration and repair. In Title 24 climate zone 11 the model is a cooling and solar-control exercise, and the region's solar resource plus PG&E shutoff exposure makes PV-plus-storage both a compliance asset and a resilience measure. Chico's by-reference adoption means the state edition in force at submittal \u2014 currently the 2025 cycle \u2014 is the text to design to.",
  },
  faqs: [
    {
      q: "What building codes does Chico, CA enforce?",
      a: "Chico enforces the California Building Standards Code (Title 24) adopted by reference in Municipal Code Title 16R \u2014 including the 2025 California Green Building Standards Code at Section 16R.16.010 \u2014 with comparatively light local amendment, so the state text governs most technical questions.",
    },
    {
      q: "How are building permits handled in Chico, CA?",
      a: "The Building Division at City Hall, 411 Main Street (2nd floor), reviews projects with permits run through the eTRAKiT portal. The division also operates a Permit Compliance Program that brings unpermitted work into compliance, applying the codes in force at the established construction date with a focus on essential life safety.",
    },
    {
      q: "Who provides electric and water service in Chico, CA?",
      a: "PG&E provides electricity and natural gas. California Water Service (Cal Water) provides retail water, and the City of Chico provides sewer service.",
    },
  ],
  research: {
    lastVerified: "2026-11-28", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 50, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://chicoca.gov/Departments/Community-Development/"],
      codes: ["https://cityrulelookup.com/cities/chico-ca/building-safety"],
      amendments: ["https://cityrulelookup.com/cities/chico-ca/building-safety"],
      utilities: ["https://www.pge.com"],
      climate: ["https://www.weather.gov/sto/"],
      market: ["https://www.chicoca.gov"],
    },
  },
};
