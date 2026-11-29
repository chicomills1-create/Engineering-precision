import type { CityData } from "../types";

export const palmdale: CityData = {
  slug: "palmdale",
  name: "Palmdale",
  stateSlug: "california",
  county: "Los Angeles County",
  ahj: {
    office: "City of Palmdale Building and Safety Division, Department of Economic and Community Development",
    process:
      "Palmdale's Building and Safety Division takes commercial applications through the Accela Citizen Portal with electronic plan review in DigEplan, routing concurrent reviews to Planning, Public Works/Engineering, and the Los Angeles County Fire Department for fire approval. Every application must include a Construction and Demolition Waste Management Plan under Palmdale Municipal Code Section 8.06, with a refundable deposit based on project valuation. Standard plan-check cycles run about two to three weeks for a first review on straightforward work, and permits are valuation-based under the city's Master Schedule of Fees.",
  },
  codes: {
    building: "2022 California Building Code (Title 24, Part 2, based on the 2021 IBC) as adopted and amended in Palmdale Municipal Code Chapter 8.04",
    energy: "2022 California Energy Code (Title 24, Part 6), with Title 24 energy calculations required at submittal; Palmdale is in California Climate Zone 14",
    amendments:
      "Palmdale amends the CBC in PMC Sections 8.04.200-8.04.270 for its high-desert and seismic conditions, including a 20 psf ground snow load amendment to CBC Chapter 16, grading amendments in Appendix J, and locally enacted chapters for signs and grading. The city has also adopted the Cal Fire Fire Hazard Severity Zone map, so hillside-edge parcels in designated zones carry Chapter 7A wildland-urban interface and ember-resistant vent requirements, and fire code administration runs through the Los Angeles County Fire Department rather than a city fire marshal.",
  },
  utilities: {
    electric: "Southern California Edison (SCE) delivers electricity in Palmdale; the city's Energy for Palmdale's Independent Choice (EPIC) community choice program is the default generation provider, with SCE handling transmission and distribution",
    notes:
      "New commercial electric service and interconnection run through SCE for delivery, while generation supply defaults to the city's EPIC community choice program unless the customer opts out. Water is split between two purveyors — Palmdale Water District serves the central and southern city and Los Angeles County Waterworks District No. 40 serves areas generally east and west of SR-14 — so the serving district must be confirmed by address before civil design. Sewer collection is city-maintained with treatment through Los Angeles County Sanitation Districts Nos. 14 and 20, and natural gas is Southern California Gas Company.",
  },
  climateNotes:
    "High-desert Antelope Valley in California Climate Zone 14 (ASHRAE 3B, hot-dry): extreme summer heat above 100F, cold winter nights, high diurnal swings, and strong winds drive envelope and mechanical design. Palmdale sits in a highly active seismic area with much of the city crossed by or within a mile of San Andreas fault traces, and the city carries a local 20 psf ground snow load despite the desert floor.",
  marketNotes:
    "Palmdale is the Antelope Valley's aerospace city: U.S. Air Force Plant 42 hosts Lockheed Martin's Skunk Works, Northrop Grumman (B-2 and B-21 work), and Boeing, and is among the valley's largest employers alongside Edwards Air Force Base to the northeast. Commercial work concentrates in aerospace supplier and industrial buildings near Plant 42, retail and medical along the SR-14 and Palmdale Boulevard corridors, and logistics space serving the high desert — the city's Aerospace Incentive Program targets projects creating at least 50 primary jobs and 70,000 square feet of new construction.",
  narratives: {
    mep:
      "MEP design in Palmdale is shaped by high-desert loads and a split utility picture: cooling design must handle 100F-plus Antelope Valley afternoons in California Climate Zone 14 under the 2022 Title 24 Part 6 Energy Code, while electric delivery is Southern California Edison with generation defaulting to the city's EPIC community choice program. Title 24 energy calculations are a required submittal element through the Building and Safety Division's Accela/DigEplan review, and gas service is SoCalGas.",
    structural:
      "Structural design in Palmdale starts with seismic demand: the city is crossed by San Andreas fault traces and Palmdale's local amendments to CBC Chapter 16 reflect that geology, including a 20 psf ground snow load unusual for Southern California. High desert winds, expansive and collapsible desert soils requiring a geotechnical report, and Chapter 7A wildland-urban interface detailing on hillside-edge parcels in the adopted Fire Hazard Severity Zones complete the governing load picture under the 2022 CBC.",
    civil:
      "Civil design in Palmdale must first resolve which water purveyor serves the parcel — Palmdale Water District in the central and southern city or Los Angeles County Waterworks District No. 40 elsewhere — because connection standards differ. Grading follows Palmdale's locally amended CBC Appendix J in PMC Chapter 8.04, drainage must manage intense desert storm events across alluvial fans, and sewer ties into city collection with treatment by County Sanitation Districts 14 and 20.",
    energy:
      "Energy compliance in Palmdale is documented to the 2022 California Energy Code (Title 24, Part 6) for Climate Zone 14, the high-desert zone where cooling load, duct location, and cool-roof requirements dominate the compliance margin. Title 24 calculations are filed with the permit package, CALGreen measures apply under Part 11, and the mandatory Construction and Demolition Waste Management Plan under PMC 8.06 is a separate Palmdale submittal that out-of-town teams often miss.",
  },
  faqs: [
    {
      q: "What building code does Palmdale enforce?",
      a: "Palmdale enforces the 2022 California Building Standards Code (Title 24), including the 2022 CBC based on the 2021 IBC, as adopted and locally amended in Palmdale Municipal Code Chapter 8.04. Fire code review runs through the Los Angeles County Fire Department.",
    },
    {
      q: "Who provides electric and water service in Palmdale?",
      a: "Southern California Edison delivers electricity, with generation defaulting to the city's EPIC community choice program. Water is split: Palmdale Water District serves the central and southern city, and Los Angeles County Waterworks District No. 40 serves most other areas — confirm the purveyor by address.",
    },
    {
      q: "What local submittal does Palmdale require that other cities do not?",
      a: "A Construction and Demolition Waste Management Plan under PMC Section 8.06 is mandatory for permit applications, with a refundable deposit based on project valuation (minimum $1,000) plus a processing fee, refunded at project completion.",
    },
  ],
  research: {
    lastVerified: "2026-11-27", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 54, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://www.jaspector.com/permits/california/los-angeles/palmdale/"],
      codes: ["https://ecode360.com/46596511"],
      amendments: ["https://ecode360.com/46596511"],
      utilities: ["https://en.wikipedia.org/wiki/Palmdale"],
      climate: ["https://www.doineedapermit.org/permits/roof-replacement/palmdale-ca"],
      market: ["https://en.wikipedia.org/wiki/Plant_42"],
    },
  },
};
