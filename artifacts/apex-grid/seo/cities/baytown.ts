import type { CityData } from "../types";

export const baytown: CityData = {
  slug: "baytown",
  name: "Baytown",
  stateSlug: "texas",
  county: "Harris County",
  ahj: {
    office: "City of Baytown Planning and Development Services — Building Services Division, 2401 Market Street, Baytown, TX 77520",
    process:
      "Baytown runs permitting through its EnerGov Citizen Self Service portal (css.baytown.org), where applicants submit applications, upload plans, receive review comments, resubmit, pay fees, and schedule inspections without visiting City Hall. The Building Services Division administers plan review and inspections under the chief building official, and the city publishes project checklists and pre-construction materials so submittals arrive complete. Parts of the city also carry floodplain and drainage overlays that can add review steps and shape site design before a permit issues.",
  },
  codes: {
    building: "2015 International Building Code with City of Baytown local amendments (Code of Ordinances §18-92; 2015 I-code family with the 2023 NEC per the city's published design criteria)",
    energy: "2015 International Energy Conservation Code, as applied through the city's design criteria and its Energy Efficiency Building Program (Code of Ordinances §18-2)",
    amendments:
      "Baytown's local amendments sit in §18-92 of its Code of Ordinances, and §18-2 layers a city Energy Efficiency Building Program over the base codes: every new residential and commercial building must demonstrate energy code compliance, use at least 20 percent less interior water than the plumbing-code baseline, and meet cool-roof and shielded outdoor-lighting standards enforced by the chief building official. The city's published design criteria set an ultimate design wind speed of 150 mph, reflecting its Gulf Coast hurricane exposure.",
  },
  utilities: {
    electric: "CenterPoint Energy Houston Electric — transmission and distribution utility for Baytown (retail supply chosen from competing Retail Electric Providers; CenterPoint also distributes natural gas)",
    notes:
      "CenterPoint Energy delivers electricity across Baytown as the regulated TDU, so new commercial services, capacity upgrades, and interconnections run through CenterPoint even though the energy itself is bought from a chosen Retail Electric Provider in the ERCOT market. CenterPoint also distributes natural gas locally. The City of Baytown provides water and sewer service, and industrial-scale users near the Ship Channel coordinate early with CenterPoint on substation capacity and lead times, which can govern project schedules.",
  },
  climateNotes:
    "IECC climate zone 2A (hot-humid) on Galveston Bay at the mouth of the San Jacinto River: long, humid cooling seasons, hurricane and tropical-storm exposure with a published 150 mph ultimate design wind speed, and heavy rainfall with meaningful floodplain area. Seismic demand is low, but expansive Gulf Coast clays and high water tables drive foundation and drainage design.",
  marketNotes:
    "Baytown is a global petrochemical and refining center: the ExxonMobil Baytown Complex — one of the world's largest integrated refining and chemical operations, with the largest refinery in the United States — Chevron Phillips Chemical's Cedar Bayou plant, its largest U.S. manufacturing site, and Covestro's Baytown plant, its largest in North and Central America, anchor the economy. JSW Steel, Houston Methodist Baytown Hospital, Goose Creek CISD, and new semiconductor-materials and hydrogen plants add industrial, medical, and institutional construction demand.",
  narratives: {
    mep:
      "MEP design in Baytown is documented to the 2015 I-codes with the 2023 NEC under the city's published design criteria, filed through the EnerGov Citizen Self Service portal with the Building Services Division at 2401 Market Street. CenterPoint Energy is the delivery utility, and in climate zone 2A the mechanical design is a humidity problem as much as a temperature problem: latent loads, corrosion-resistant coastal equipment, and hurricane-season reliability shape selections, while industrial clients near the Ship Channel add process-adjacent ventilation and hazardous-location electrical scopes.",
    structural:
      "Structural design in Baytown follows the 2015 IBC with local amendments in §18-92 and the city's published 150 mph ultimate design wind speed — a hurricane-governed lateral system for nearly every commercial building. Seismic demand is low, so wind uplift, wind-borne debris considerations near the bay, and foundations in expansive Gulf Coast clay with a high water table control the engineering. Much of the work supports industrial and logistics product serving the ExxonMobil, Chevron Phillips, and Covestro complexes and the Houston Ship Channel corridor.",
    civil:
      "Civil design in Baytown starts with floodplain and drainage: the city sits on Galveston Bay at the mouth of the San Jacinto River, and the city itself flags floodplain and drainage considerations as design drivers that can affect how a site is laid out and permitted. City water and sewer service, Harris County drainage criteria, and flat coastal grades with intense Gulf rainfall make detention and finished-floor elevation early decisions, and sites in the Chambers County portion of the city must confirm which county standards apply.",
    energy:
      "Energy compliance in Baytown is documented to the 2015 IECC, but the city's own §18-2 Energy Efficiency Building Program adds requirements beyond the base code for every new building: demonstrated energy compliance, at least 20 percent less interior water use than the plumbing-code baseline, cool-roof standards, and shielded outdoor lighting, all enforced by the chief building official. In zone 2A the model turns on cooling and dehumidification efficiency, and CenterPoint delivery charges make demand management a real operating-cost lever for industrial and warehouse users.",
  },
  faqs: [
    {
      q: "What building codes does Baytown, TX enforce?",
      a: "The 2015 International Building Code with local amendments in §18-92 of the Baytown Code of Ordinances, within a 2015 I-code family applied with the 2023 NEC under the city's published design criteria. The city's checklist design criteria also set a 150 mph ultimate design wind speed.",
    },
    {
      q: "How are building permits filed in Baytown, TX?",
      a: "Through the city's EnerGov Citizen Self Service portal at css.baytown.org — applications, plan uploads, review comments, resubmittals, fee payment, and inspection scheduling are all handled online. The Building Services Division of Planning and Development Services administers review from 2401 Market Street.",
    },
    {
      q: "What extra energy rules apply to new buildings in Baytown?",
      a: "Beyond the 2015 IECC, Baytown's §18-2 Energy Efficiency Building Program requires every new residential and commercial building to demonstrate energy code compliance, cut interior water use at least 20 percent below the plumbing-code baseline, and meet cool-roof and shielded outdoor-lighting standards.",
    },
  ],
  research: {
    lastVerified: "2026-11-28", reviewStatus: "approved", reviewedBy: "Apex Grid editorial review",
    supportedServiceSlugs: ["mep-engineering", "structural-engineering", "civil-engineering", "energy-compliance"],
    priority: { commercialOpportunity: 58, searchConsoleImpressions: 0, searchConsolePeriod: "unavailable" },
    sources: {
      ahj: ["https://www.baytown.org/DocumentCenter/View/6597/City-of-Baytown-Residential-Checklist-PDF", "https://credahouston.org/development-construction/permit-requirements-search-tool/"],
      codes: ["https://cityrulelookup.com/cities/baytown-tx/building-safety"],
      amendments: ["https://cityrulelookup.com/cities/baytown-tx/building-safety"],
      utilities: ["https://www.electricchoice.com/utilities/centerpoint/"],
      climate: ["https://www.baytown.org/DocumentCenter/View/6597/City-of-Baytown-Residential-Checklist-PDF"],
      market: ["https://baytownedf.org/site-selection/competitive-advantages/"],
    },
  },
};
