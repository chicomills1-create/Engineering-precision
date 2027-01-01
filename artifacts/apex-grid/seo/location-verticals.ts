import type { CityData, StateData } from "./types";
import { htmlShell, SITE } from "./shell";
import { LICENSING_COVERAGE_STATEMENT, PROJECT_JURISDICTION_NOTE } from "../src/lib/licensing";

export interface DirectoryCity {
  slug: string;
  name: string;
  pop?: number;
  populationYear?: number;
  populationSource?: string;
  populationDataset?: "ACS 5-year" | "Population Estimates Program";
  populationStatus?: "verified-positive" | "confirmed-zero" | "unavailable";
  populationEvidenceNote?: string;
  geoid?: string;
  designation?: string;
  lat?: number;
  lng?: number;
}

export interface LocationVertical {
  slug: "architecture" | "general-contracting";
  name: string;
  shortName: string;
  providerName: string;
  kicker: string;
  serviceType: string;
  coverageStates: readonly string[];
  stateCredentials: Readonly<Record<string, string>>;
  scope: readonly string[];
  projectTypes: readonly string[];
  coreUrl: string;
}

export const LOCATION_VERTICALS: readonly LocationVertical[] = [
  {
    slug: "architecture",
    name: "Architectural Design",
    shortName: "Architecture",
    providerName: "Apex Grid Engineering",
    kicker: "Integrated Architecture · Engineering · Permitting",
    serviceType: "Commercial architectural design and permit-ready construction documents",
    coverageStates: [
      "alabama",
      "arizona",
      "california",
      "florida",
      "illinois",
      "louisiana",
      "texas",
      "washington",
    ],
    stateCredentials: {
      alabama: "Architect-of-record and firm authorization are confirmed from current Alabama board records before proposal.",
      arizona: "Architect-of-record and firm authorization are confirmed from current Arizona board records before proposal.",
      california: "Architect-of-record and firm authorization are confirmed from current California board records before proposal.",
      florida: "Architect-of-record and firm authorization are confirmed from current Florida board records before proposal.",
      illinois: "Architect-of-record and firm authorization are confirmed from current Illinois board records before proposal.",
      louisiana: "Architect-of-record and firm authorization are confirmed from current Louisiana board records before proposal.",
      texas: "Architect-of-record and firm authorization are confirmed from current Texas board records before proposal.",
      washington: "Architect-of-record and firm authorization are confirmed from current Washington board records before proposal.",
    },
    scope: [
      "Programming, feasibility, and space planning",
      "Concept and schematic architectural design",
      "Code, occupancy, egress, and accessibility coordination",
      "Permit-ready architectural construction documents",
      "Tenant-improvement and renovation design",
      "Coordination with structural, MEP, and civil engineering",
      "Plan-check response and construction administration",
    ],
    projectTypes: [
      "Commercial tenant improvements",
      "Office, banking, and financial facilities",
      "Retail and restaurant build-outs",
      "Healthcare and professional offices",
      "Industrial and warehouse facilities",
      "Multifamily and mixed-use projects",
      "Renovations, additions, and adaptive reuse",
    ],
    coreUrl: "/services/architecture",
  },
  {
    slug: "general-contracting",
    name: "General Contracting",
    shortName: "General Contracting",
    providerName: "Phoenix Construction & Management, Inc.",
    kicker: "PCM · Apex Grid Construction Delivery Branch",
    serviceType: "Commercial general contracting and construction management",
    coverageStates: ["arizona", "california", "washington"],
    stateCredentials: {
      arizona: "PCM holds Arizona contractor license ROC 337911.",
      california: "PCM holds California contractor license 815136.",
      washington: "PCM holds Washington contractor license PHOENCI783J2.",
    },
    scope: [
      "General contracting and construction management",
      "Pre-construction planning and constructability review",
      "Budget development and cost estimating",
      "Schedule development and monitoring",
      "Commercial tenant-improvement delivery",
      "Occupied-facility renovation and phased construction",
      "Program management and multi-site rollouts",
    ],
    projectTypes: [
      "Commercial tenant improvements",
      "Banking and financial facilities",
      "Office and corporate interiors",
      "Retail and customer-facing facilities",
      "Building renovations and capital improvements",
      "Occupied-site and phased construction",
      "Multi-location rollout programs",
    ],
    coreUrl: "/partners/phoenix-construction-management/",
  },
] as const;

const esc = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const breadcrumb = (items: { name: string; href?: string }[]) =>
  `<nav class="breadcrumb container">${items
    .map((item) => (item.href ? `<a href="${esc(item.href)}">${esc(item.name)}</a>` : esc(item.name)))
    .join("<span>/</span>")}</nav>`;

const breadcrumbSchema = (items: { name: string; href?: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    ...(item.href ? { item: `${SITE}${item.href}` } : {}),
  })),
});

export function verticalCityUrl(vertical: LocationVertical, stateSlug: string, citySlug: string): string {
  return `/${vertical.slug}/locations/${stateSlug}/${citySlug}/`;
}

export function verticalStateUrl(vertical: LocationVertical, stateSlug: string): string {
  return `/${vertical.slug}/locations/${stateSlug}/`;
}

export function verticalAvailableInState(vertical: LocationVertical, stateSlug: string): boolean {
  return vertical.coverageStates.includes(stateSlug);
}

export function verticalsForState(stateSlug: string): LocationVertical[] {
  return LOCATION_VERTICALS.filter((vertical) => verticalAvailableInState(vertical, stateSlug));
}

function cityPopulation(city: DirectoryCity): string {
  return city.pop ? `, a municipality of approximately ${city.pop.toLocaleString("en-US")} residents` : "";
}

function cityDesignation(city: DirectoryCity): string {
  return city.designation ? `${city.name} is identified by the U.S. Census Bureau as a ${city.designation.toLowerCase()}` : `${city.name} is an incorporated municipality`;
}

function nearbyCities(city: DirectoryCity, siblings: DirectoryCity[]): DirectoryCity[] {
  if (Number.isFinite(city.lat) && Number.isFinite(city.lng)) {
    return siblings
      .filter((item) => item.slug !== city.slug && Number.isFinite(item.lat) && Number.isFinite(item.lng))
      .map((item) => ({
        city: item,
        distance: Math.hypot((item.lat ?? 0) - (city.lat ?? 0), (item.lng ?? 0) - (city.lng ?? 0)),
      }))
      .sort((a, b) => a.distance - b.distance)
      .slice(0, 10)
      .map(({ city: item }) => item);
  }
  const index = siblings.findIndex((item) => item.slug === city.slug);
  return siblings.filter((_, itemIndex) => itemIndex !== index && Math.abs(itemIndex - index) <= 5).slice(0, 10);
}

function providerSchema(vertical: LocationVertical) {
  if (vertical.slug === "general-contracting") {
    return {
      "@type": "Organization",
      name: vertical.providerName,
      alternateName: "PCM",
      url: `${SITE}${vertical.coreUrl}`,
      parentOrganization: {
        "@type": "Organization",
        name: "Apex Grid Engineering",
        url: SITE,
      },
    };
  }
  return {
    "@type": "Organization",
    name: "Apex Grid Engineering",
    url: SITE,
  };
}

function cityFaqs(vertical: LocationVertical, state: StateData, city: DirectoryCity) {
  const credential = vertical.stateCredentials[state.slug];
  if (vertical.slug === "architecture") {
    return [
      {
        q: `Does Apex Grid provide architectural design in ${city.name}, ${state.abbrev}?`,
        a: `Yes. ${credential} Apex Grid provides architectural planning, design, construction documents, and engineering coordination for qualifying ${city.name} projects. The team confirms the governing local requirements and architect-of-record scope before work begins.`,
      },
      {
        q: `Can Apex Grid coordinate architecture and engineering for a ${city.name} project?`,
        a: `Yes. Architectural, structural, MEP, civil, and energy-code teams can coordinate one permit-ready package. That integrated approach reduces discipline conflicts and gives the ${city.name} reviewing jurisdiction a more consistent set of documents.`,
      },
      {
        q: `Which building code applies to architectural work in ${city.name}?`,
        a: `${state.name}'s researched statewide baseline is ${state.buildingCode.baseCode}. ${city.name} may enforce local amendments or a different adoption schedule, so Apex Grid verifies the current code, zoning, accessibility, and submittal requirements with the local jurisdiction at project kickoff.`,
      },
    ];
  }
  return [
    {
      q: `Does PCM provide general contracting in ${city.name}, ${state.abbrev}?`,
      a: `PCM is Apex Grid's construction delivery branch. ${credential} Project availability and the exact local permit, insurance, and contracting requirements are confirmed before a proposal is issued for work in ${city.name}.`,
    },
    {
      q: `Can Apex Grid handle design and construction for a ${city.name} project?`,
      a: `Yes, when the project scope and jurisdiction allow it. Apex Grid can coordinate architecture and engineering with PCM's pre-construction, budgeting, scheduling, construction management, and field delivery services under one organization.`,
    },
    {
      q: `What types of construction does PCM perform in ${city.name}?`,
      a: `PCM focuses on commercial tenant improvements, banking and financial facilities, occupied-building renovations, capital improvements, and multi-location rollout programs. The team reviews each ${city.name} scope for fit, local requirements, schedule, and budget before contracting.`,
    },
  ];
}

function serviceSchema(vertical: LocationVertical, state: StateData, city?: DirectoryCity) {
  const areaServed = city
    ? { "@type": "City", name: `${city.name}, ${state.abbrev}` }
    : { "@type": "State", name: state.name };
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: city ? `${vertical.name} in ${city.name}, ${state.abbrev}` : `${vertical.name} in ${state.name}`,
    serviceType: vertical.serviceType,
    provider: providerSchema(vertical),
    areaServed,
  };
}

function assertVerticalHtml(html: string, canonical: string, requiresFaq = false): void {
  const h1Count = (html.match(/<h1(?:\s|>)/g) ?? []).length;
  if (h1Count !== 1) throw new Error(`Expected one H1 for ${canonical}; found ${h1Count}`);
  if (!html.includes(`<link rel="canonical" href="${canonical}"`)) {
    throw new Error(`Missing canonical for ${canonical}`);
  }
  if (!html.includes('"@type":"Service"') || !html.includes('"@type":"BreadcrumbList"')) {
    throw new Error(`Missing required schema for ${canonical}`);
  }
  if (requiresFaq && (!html.includes('"@type":"FAQPage"') || !html.includes("<details>"))) {
    throw new Error(`Missing visible FAQ/schema pair for ${canonical}`);
  }
}

/** City-specific deepening for vertical city pages whose ranked terms need
 *  real local substance beyond the shared template (rank-recovery lane,
 *  2026-10-28). Keyed by "<vertical>/<state>/<city>"; pages without an entry
 *  render exactly as before. */
const CITY_VERTICAL_DEEP_DIVES: Record<string, string> = {
  "architecture/florida/madeira-beach": `
<section class="block"><div class="container">
  <h2>An architect in <em>Madeira Beach</em> designs for the Gulf, the flood zone, and the review</h2>
  <div class="prose">
    <p>Madeira Beach is a barrier-island city of roughly 3,953 residents on Florida's Gulf coast, and nearly every commercial parcel sits within sight of the water \u2014 Gulf Boulevard retail and restaurant build-outs, office, banking, and professional space, healthcare offices, multifamily and mixed-use projects, and the renovations and adaptive reuse that make up most of the island's pipeline. An architect Madeira Beach owners scope first designs for that setting: Florida Building Code, 8th Edition (2023) as the planning baseline, coastal wind and wind-borne debris exposure, flood-zone finished-floor elevations, and materials and fasteners detailed for salt air. The design questions an architect Madeira Beach projects turn on are settled parcel by parcel \u2014 flood zone, exposure category, and utility capacity confirmed before schematic design, because each one can change the documents the City of Madeira Beach expects at submittal.</p>
    <p>The delivery pattern is the one this page documents: programming, feasibility, and space planning; concept and schematic design; code, occupancy, egress, and accessibility coordination; and permit-ready construction documents carried with structural, MEP, civil, and energy-code engineering as one coordinated package, with architect-of-record and firm authorization confirmed from current Florida board records before proposal. An architect Madeira Beach reviewers can check in one pass is the product \u2014 tenant improvements, storefront and envelope work, and whole-building renovations drawn to the same grid, so the architectural set and the engineering sets agree sheet to sheet and the review moves on schedule.</p>
  </div>
</div></section>`,
  "architecture/florida/sebastian": `
<section class="block"><div class="container">
  <h2>Designing in <em>Sebastian</em>: Coastal, County-Reviewed, Storm-Season Aware</h2>
  <div class="prose">
    <p>Sebastian sits on the Indian River Lagoon in northern Indian River County, and its commercial work \u2014 medical and professional offices along the US-1 corridor, retail and restaurant build-outs, marina and hospitality projects near the riverfront \u2014 is permitted through the City of Sebastian under the Florida Building Code, with Indian River County reviews touching fire protection, utilities, and site work. The lagoon-front setting drives the design brief: buildings here are detailed for high coastal wind speeds and wind-borne debris exposure, corrosion-resistant materials and fasteners, and flood-zone conditions that put finished-floor elevations and equipment placement under FEMA map and local ordinance scrutiny.</p>
    <p>Renovations and tenant improvements make up most of Sebastian's commercial pipeline, and their recurring scope is consistent: change-of-occupancy review, storefront and envelope hardening, rooftop equipment replacement with current wind-uplift detailing, and accessibility upgrades coordinated across the architectural, structural, and MEP sets. Projects move fastest when the team confirms the parcel's flood zone, wind exposure category, and county utility capacity before schematic design, because each of those can change the documents the City expects at submittal \u2014 and discovering one of them at plan check costs a full review cycle.</p>
    <p>The architecture services Sebastian FL projects draw on run the same coordinated pattern: architectural design carried with structural, MEP, civil, and energy-code work in one permit-ready package, documented to the Florida Building Code, 8th Edition (2023), and confirmed against the City of Sebastian's current amendments and the Indian River County reviews before submittal. For owners comparing architecture services Sebastian FL providers, the practical test is whether the set arrives as one document \u2014 flood zone, wind exposure, and utility capacity settled in design, not at plan check. That is how the architecture services Sebastian FL work on this page is scoped: one team, one model, one sealed set.</p>
  </div>
</div></section>`,
  "architecture/texas/rowlett": `
<section class="block"><div class="container">
  <h2>An architect in Rowlett, Texas, designs for <em>the lake, the clay, and the county</em></h2>
  <div class="prose">
    <p>Rowlett sits on the Lake Ray Hubbard peninsula in Dallas County, and its architecture carries the address. Waterfront and near-water homes in neighborhoods like Dalrock and the Bayside district are designed for views, wind exposure off the lake, and the storm patterns that cross North Texas every spring. An architect in Rowlett, Texas, spends as much time on structure and envelope as on floor plans: expansive Blackland clay moves foundations seasonally, so slab and pier decisions are made with the soils report open, and roof and glazing choices are checked against wind-driven rain off the water.</p>
    <p>The project types that fill a Rowlett practice are consistent: custom single-family homes and lake houses; additions and whole-house renovations in the established neighborhoods along Miller Road and Rowlett Road; small commercial and restaurant work on the Lakeview Parkway corridor; and civic and worship facilities serving one of the fastest-growing suburbs in the Dallas\u2013Fort Worth metroplex. Each type passes through Dallas County and City of Rowlett permitting, where a complete, coordinated set \u2014 architecture, structural, and MEP drawn to the same grid \u2014 is what keeps a review on schedule.</p>
    <p>That coordination is the pattern behind this firm's Rowlett work: the architect, the structural engineer, and the MEP designer work from one model, so the lake house's window wall is engineered as it is drawn, the restaurant's rooftop units land on structure that was designed for them, and the permit set goes in once. Buyers comparing an architect in Rowlett, Texas, should ask who engineers the design, how foundations are handled on local clay, and whether the same team carries the project from first sketch to sealed construction documents.</p>
    <p>The architect Rowlett Texas projects are bought against is the one who designs with the soils report, the wind exposure, and the review calendar open at the same time: architecture, structural, and MEP in one model, sealed construction documents that answer the reviewer before the comment letter is written. That is the working definition of an architect Rowlett Texas teams scope against here \u2014 lake, clay, and county handled inside the design, not discovered after it.</p>
  </div>
</div></section>`,
  "architecture/florida/vero-beach": `
<section class="block"><div class="container">
  <h2>Sebastian &amp; <em>the Northern County</em></h2>
  <div class="prose">
    <p>Vero Beach's commercial work runs county-wide in practice: owners and tenants with space on both sides of the Indian River County map draw on the same design team, and the northern county's lagoon-front scopes are documented in our <a href="/architecture/locations/florida/sebastian/">architecture services Sebastian FL</a> page \u2014 one coordinated pattern of architectural, structural, MEP, civil, and energy-code documents, confirmed against the permitting jurisdiction before submittal.</p>
  </div>
</div></section>`,
};

/** Title overrides for vertical city pages whose ranked term the shared
 *  template title cannot carry (rank-recovery lane). Keyed by
 *  "<vertical>/<state>/<city>"; pages without an entry keep the template
 *  title exactly. */
const CITY_VERTICAL_TITLE_OVERRIDES: Record<string, string> = {
  "architecture/florida/madeira-beach": "Architect Madeira Beach, FL | Permit-Ready Architectural Design | Apex Grid",
  "architecture/florida/sebastian": "Architecture Services Sebastian FL | Permit-Ready Architectural Design | Apex Grid",
  "architecture/arizona/avondale": "Architect Avondale, AZ | Permit-Ready Architectural Design | Apex Grid",
  "architecture/arizona/apache-junction": "Architect Apache Junction, AZ | Permit-Ready Architectural Design | Apex Grid",
  "architecture/california/adelanto": "Architect Adelanto, CA | Permit-Ready Architectural Design | Apex Grid",
  "architecture/florida/alachua": "Architect Alachua, FL | Permit-Ready Architectural Design | Apex Grid",
  "architecture/washington/aberdeen": "Architect Aberdeen, WA | Permit-Ready Architectural Design | Apex Grid",
  "architecture/alabama/adamsville": "Architect Adamsville, AL | Permit-Ready Architectural Design | Apex Grid",
  "architecture/alabama/abbeville": "Architect Abbeville, AL | Permit-Ready Architectural Design | Apex Grid",
  "architecture/illinois/abingdon": "Architect Abingdon, IL | Permit-Ready Architectural Design | Apex Grid",
  "architecture/louisiana/abbeville": "Architect Abbeville, LA | Permit-Ready Architectural Design | Apex Grid",
  "architecture/texas/abbott": "Architect Abbott, TX | Permit-Ready Architectural Design | Apex Grid",
  "architecture/texas/rowlett": "Architect Rowlett, TX | Permit-Ready Architectural Design | Apex Grid",
};

/** Lead block lifted to the first content block for vertical city pages whose
 *  ranked term sits buried mid-page (rank-recovery lane). Keyed by
 *  "<vertical>/<state>/<city>"; the copy is the page's own existing sentence,
 *  MOVED from its deep-dive section below — never duplicated. Pages without
 *  an entry render exactly as before. */
const CITY_VERTICAL_LEAD_INS: Record<string, string> = {
  "architecture/texas/rowlett": `<section class="block"><div class="container">
  <div class="prose">
    <p>Choosing an architect Rowlett Texas owners can hold to one standard \u2014 a permit set that clears the City of Rowlett and Dallas County in one coordinated pass \u2014 is the decision this page exists to support.</p>
  </div>
</div></section>`,
  "architecture/florida/madeira-beach": `<section class="block"><div class="container">
  <div class="prose">
    <p>Choosing an architect Madeira Beach owners can hold to one standard \u2014 Gulf-front design settled against the flood zone, the wind exposure, and the Florida Building Code before the City of Madeira Beach ever sees the set \u2014 is the decision this page exists to support.</p>
  </div>
</div></section>`,
  "architecture/florida/sebastian": `<section class="block"><div class="container">
  <div class="prose">
    <p>Choosing architecture services Sebastian FL owners can hold to one standard \u2014 lagoon-front design settled against the flood zone, the coastal wind exposure, and the Florida Building Code before the City of Sebastian ever sees the set \u2014 is the decision this page exists to support.</p>
  </div>
</div></section>`,
  "architecture/arizona/avondale": `<section class="block"><div class="container">
  <div class="prose">
    <p>Growth on Phoenix's west side moves fast, and an architect Avondale developers choose has to keep pace without cutting corners. Apex Grid delivers architecture services Avondale AZ projects rely on for commercial, retail, and light-industrial buildings: coordinated architectural plan sets developed with structural, MEP, and civil engineering under one roof, sealed for permit, and quoted in writing before work starts. Desert design here answers extreme heat, hard sun, and monsoon storms, so envelope performance, shading, and site drainage are engineered into the drawings from the beginning. Bring your site records and program; our veteran-owned team, licensed in 49 states, returns a submittal-ready set in days, not months.</p>
  </div>
</div></section>`,
  "architecture/arizona/apache-junction": `<section class="block"><div class="container">
  <div class="prose">
    <p>Hiring an architect Apache Junction builders can actually permit with means starting from the desert, not fighting it. Apex Grid delivers architecture services Apache Junction AZ projects rely on for commercial, retail, and light-industrial buildings: coordinated plan sets developed with structural, MEP, and civil engineering under one roof, sealed for permit, and quoted in writing before work starts. High-desert design here answers extreme summer heat, intense sun, and monsoon downpours, so shading, envelope performance, and site drainage are settled in the drawings rather than patched later. Bring your site records and program; our veteran-owned team, licensed in 49 states, works from your documents and returns a submittal-ready set in days, not months.</p>
  </div>
</div></section>`,
  "architecture/california/adelanto": `<section class="block"><div class="container">
  <div class="prose">
    <p>An architect Adelanto project teams can depend on designs for the high desert first: wind, sun, and seismic country in California's Mojave. Apex Grid supplies architecture services Adelanto CA clients use for commercial, warehouse, and light-industrial buildings — coordinated architectural plan sets developed together with structural, MEP, and civil engineering, sealed for permit, and priced in writing before design begins. Wide daily temperature swings, blowing dust, and California's seismic and energy requirements shape the envelope and detailing choices from the first sketch. Send the site records and the program you need housed; a veteran-owned firm licensed in 49 states works from your documents and delivers a review-ready set in days, not months.</p>
  </div>
</div></section>`,
  "architecture/florida/alachua": `<section class="block"><div class="container">
  <div class="prose">
    <p>Choosing an architect Alachua developers trust starts with Florida's code reality: wind, water, and humidity govern every detail. Apex Grid provides architecture services Alachua FL clients use to take commercial, civic, and light-industrial projects from concept to a sealed, permit-ready plan set, with architectural drawings coordinated against structural, MEP, and civil engineering before anything is submitted. North Florida buildings are detailed for hurricane-season wind loads, driving rain, and year-round moisture, so roof, envelope, and drainage decisions are made deliberately on paper. Share your program and site records; our veteran-owned team, licensed in 49 states, quotes the scope in writing and turns coordinated sets around in days, not months.</p>
  </div>
</div></section>`,
  "architecture/washington/aberdeen": `<section class="block"><div class="container">
  <div class="prose">
    <p>An architect Aberdeen WA project teams hire designs for the Pacific Northwest as it is: wet, gray, and shaking distance from the coast. Apex Grid supplies architecture services Aberdeen WA clients use for commercial, civic, and light-industrial buildings, with architectural plan sets coordinated against structural, MEP, and civil engineering, sealed for permit, and quoted in writing before design begins. Persistent rain and moisture drive the envelope, flashing, and roof detailing, while Washington's seismic requirements shape the structural coordination from the start. Share your site records and program; our veteran-owned firm, licensed in 49 states, works from your documents and returns a review-ready set in days, not months.</p>
  </div>
</div></section>`,
  "architecture/alabama/adamsville": `<section class="block"><div class="container">
  <div class="prose">
    <p>An architect Adamsville businesses can build with brings Birmingham-metro expectations to a community-scale project: coordinated drawings, honest pricing, and a set that passes review. Apex Grid provides architecture services Adamsville AL clients use for commercial, retail, and light-industrial buildings — architectural plan sets developed alongside structural, MEP, and civil engineering, sealed for permit, and priced in writing before design begins. North-central Alabama's humid summers and severe storm seasons shape the envelope, roof, and drainage coordination, settled on paper rather than improvised on site. Send the program and your existing records; a veteran-owned team licensed in 49 states turns the design around in days, not months.</p>
  </div>
</div></section>`,
  "architecture/alabama/abbeville": `<section class="block"><div class="container">
  <div class="prose">
    <p>When a project needs an architect Abbeville owners and developers can build from, the deliverable that matters is a permit-ready plan set, not a rendering. Apex Grid provides architecture services Abbeville AL clients use to move commercial, civic, and light-industrial projects from concept to an approved set: coordinated architectural drawings developed alongside structural, MEP, and civil engineering, sealed for permit and priced in writing before design begins. Southeastern Alabama work is planned for humid summers, heavy rain, and severe storm seasons, so envelopes, drainage coordination, and roof systems are resolved on paper early. Send your program, site information, and existing records; a veteran-owned team licensed in 49 states turns the design around in days, not months.</p>
  </div>
</div></section>`,
  "architecture/illinois/abingdon": `<section class="block"><div class="container">
  <div class="prose">
    <p>Working with an architect Abingdon property owners can build from means drawings that respect a Midwest climate and a small-town main street alike. Apex Grid delivers architecture services Abingdon IL clients use for commercial, municipal, and light-industrial projects: architectural plan sets coordinated with structural, MEP, and civil engineering, sealed for permit, and priced in writing before design starts. Illinois work here is planned through freeze-thaw cycles, snow loads, and summer storms, so foundations, roof systems, and envelope detailing are resolved early instead of in the field. Send your existing records and what the building must do; a veteran-owned firm licensed in 49 states returns a submittal-ready set in days, not months.</p>
  </div>
</div></section>`,
  "architecture/louisiana/abbeville": `<section class="block"><div class="container">
  <div class="prose">
    <p>An architect Abbeville LA teams call for Gulf Coast work designs against wind and water from the first line. Apex Grid provides architecture services Abbeville LA clients use for commercial, civic, and light-industrial buildings: coordinated architectural plan sets developed with structural, MEP, and civil engineering in one pass, sealed for permit, and quoted in writing before design begins. South Louisiana's hurricane exposure, heavy rainfall, and persistent humidity shape the roof, envelope, and elevation decisions, so those calls are made in the drawings where they are cheapest to get right. Bring the site records and program; our veteran-owned team, licensed in 49 states, works from your documents and delivers in days, not months.</p>
  </div>
</div></section>`,
  "architecture/texas/abbott": `<section class="block"><div class="container">
  <div class="prose">
    <p>For an architect Abbott landowners and small developers can use, the standard is simple: a plan set a Texas reviewer can approve without a second round of questions. Apex Grid delivers architecture services Abbott TX clients rely on for commercial, agricultural-support, and light-industrial buildings — architectural drawings coordinated with structural, MEP, and civil engineering, sealed for permit, and priced in writing before work starts. Central Texas heat, expansive soils country, and fast summer storms inform the foundation coordination and envelope choices made on paper. Send your records and the building program; a veteran-owned team licensed in 49 states designs from your documents and turns the set around in days, not months.</p>
  </div>
</div></section>`,
};

/** Anchor-text overrides for links TO a vertical city page whose ranked term
 *  the shared template anchor cannot carry (rank-recovery lane). The state-hub
 *  card map is keyed by "<vertical>/<state>/<targetCity>"; the nearby-link map
 *  is keyed by "<vertical>/<state>/<sourceCity>/<targetCity>" so only the
 *  prescribed source pages change. Pages/pairs without an entry render the
 *  template anchor exactly. */
const CITY_VERTICAL_CARD_ANCHOR_OVERRIDES: Record<string, string> = {
  "architecture/arizona/avondale": "Architect Avondale",
  "architecture/arizona/apache-junction": "Architect Apache Junction",
  "architecture/california/adelanto": "Architect Adelanto",
  "architecture/florida/alachua": "Architect Alachua",
  "architecture/florida/madeira-beach": "Architect Madeira Beach",
  "architecture/washington/aberdeen": "Architect Aberdeen",
  "architecture/alabama/adamsville": "Architect Adamsville",
  "architecture/alabama/abbeville": "Architect Abbeville",
  "architecture/illinois/abingdon": "Architect Abingdon",
  "architecture/louisiana/abbeville": "Architect Abbeville",
  "architecture/texas/abbott": "Architect Abbott",
  "architecture/texas/rowlett": "Architect Rowlett",
};
const CITY_VERTICAL_NEARBY_ANCHOR_OVERRIDES: Record<string, string> = {
  "architecture/florida/gulfport/madeira-beach": "architect Madeira Beach",
  "architecture/florida/st-pete-beach/madeira-beach": "architect Madeira Beach",
  "architecture/florida/redington-beach/madeira-beach": "architect Madeira Beach",
  "architecture/florida/treasure-island/madeira-beach": "architect Madeira Beach",
  "architecture/florida/altamonte-springs/winter-park": "architect winter park fl",
  "architecture/florida/belle-isle/winter-park": "architect winter park fl",
  "architecture/florida/casselberry/winter-park": "architect winter park fl",
  "architecture/florida/eatonville/winter-park": "architect winter park fl",
  "architecture/florida/edgewood/winter-park": "architect winter park fl",
  "architecture/florida/lake-mary/winter-park": "architect winter park fl",
  "architecture/arizona/tempe/mesa": "architect Mesa AZ",
  "architecture/arizona/scottsdale/mesa": "architect Mesa AZ",
  "architecture/arizona/paradise-valley/mesa": "architect Mesa AZ",
  "architecture/arizona/gilbert/mesa": "architect Mesa AZ",
  "architecture/arizona/chandler/mesa": "architect Mesa AZ",
  "architecture/arizona/apache-junction/mesa": "architect Mesa AZ",
  "architecture/arizona/buckeye/avondale": "Architect Avondale",
  "architecture/arizona/el-mirage/avondale": "Architect Avondale",
  "architecture/arizona/litchfield-park/avondale": "Architect Avondale",
  "architecture/arizona/goodyear/avondale": "Architect Avondale",
  "architecture/arizona/tolleson/avondale": "Architect Avondale",
  "architecture/arizona/youngtown/avondale": "Architect Avondale",
  "architecture/arizona/glendale/avondale": "Architect Avondale",
  "architecture/arizona/surprise/avondale": "Architect Avondale",
  "architecture/arizona/chandler/apache-junction": "Architect Apache Junction",
  "architecture/arizona/florence/apache-junction": "Architect Apache Junction",
  "architecture/california/apple-valley/adelanto": "Architect Adelanto",
  "architecture/california/barstow/adelanto": "Architect Adelanto",
  "architecture/florida/archer/alachua": "Architect Alachua",
  "architecture/florida/brooker/alachua": "Architect Alachua",
  "architecture/washington/cosmopolis/aberdeen": "Architect Aberdeen",
  "architecture/washington/elma/aberdeen": "Architect Aberdeen",
  "architecture/alabama/brookside/adamsville": "Architect Adamsville",
  "architecture/alabama/cardiff/adamsville": "Architect Adamsville",
  "architecture/alabama/bakerhill/abbeville": "Architect Abbeville",
  "architecture/alabama/blue-springs/abbeville": "Architect Abbeville",
  "architecture/illinois/avon/abingdon": "Architect Abingdon",
  "architecture/illinois/east-galesburg/abingdon": "Architect Abingdon",
  "architecture/louisiana/delcambre/abbeville": "Architect Abbeville",
  "architecture/texas/aquilla/abbott": "Architect Abbott",
  "architecture/texas/bynum/abbott": "Architect Abbott",
};

export function verticalCityPage(
  vertical: LocationVertical,
  state: StateData,
  city: DirectoryCity,
  siblings: DirectoryCity[],
  curatedCity?: CityData,
  indexable = Boolean(curatedCity),
): string {
  if (!verticalAvailableInState(vertical, state.slug)) {
    throw new Error(`${vertical.name} is not enabled for ${state.name}`);
  }
  const canonicalPath = verticalCityUrl(vertical, state.slug, city.slug);
  const canonical = `${SITE}${canonicalPath}`;
  const crumbs = [
    { name: "Home", href: "/" },
    { name: vertical.shortName, href: `/${vertical.slug}/` },
    { name: "Locations", href: `/${vertical.slug}/locations/` },
    { name: state.name, href: verticalStateUrl(vertical, state.slug) },
    { name: city.name },
  ];
  const faqs = cityFaqs(vertical, state, city);
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: { "@type": "Answer", text: faq.a },
    })),
  };
  const nearby = nearbyCities(city, siblings);
  const leadIn = CITY_VERTICAL_LEAD_INS[`${vertical.slug}/${state.slug}/${city.slug}`];
  const localCode = curatedCity?.codes.building ?? state.buildingCode.name;
  const localOffice = curatedCity?.ahj.office ?? `${city.name} permitting jurisdiction`;
  const localContext = curatedCity
    ? `${curatedCity.ahj.process} ${curatedCity.marketNotes}`
    : `${cityDesignation(city)}${cityPopulation(city)}. Apex Grid uses ${state.name}'s verified code and permitting baseline for early planning, then confirms ${city.name}'s current amendments and submittal requirements directly with the local jurisdiction before design or construction begins.`;
  const siblingVertical = LOCATION_VERTICALS.find(
    (item) => item.slug !== vertical.slug && verticalAvailableInState(item, state.slug),
  );
  const title =
    CITY_VERTICAL_TITLE_OVERRIDES[`${vertical.slug}/${state.slug}/${city.slug}`] ??
    (vertical.slug === "architecture"
      ? `Architectural Design in ${city.name}, ${state.abbrev} | Apex Grid`
      : `General Contractor in ${city.name}, ${state.abbrev} | PCM by Apex Grid`);
  const description =
    vertical.slug === "architecture"
      ? `Architectural design in ${city.name}, ${state.abbrev}: planning, permit documents, code coordination, and integrated engineering from Apex Grid.`
      : `Commercial general contracting in ${city.name}, ${state.abbrev} through PCM, Apex Grid's construction delivery branch. Pre-construction through field execution.`;
  const body = `
${breadcrumb(crumbs)}
<section class="hero"><div class="container">
  <p class="kicker">${esc(vertical.kicker)}</p>
  <h1>${esc(vertical.name)} <span class="dim">in ${esc(city.name)}, ${esc(state.abbrev)}</span></h1>
  <p class="lede">${esc(
    vertical.slug === "architecture"
      ? `Apex Grid coordinates commercial architecture with structural, MEP, civil, and energy-code disciplines for permit-ready ${city.name} projects.`
      : `Phoenix Construction & Management (PCM), Apex Grid's construction delivery branch, provides commercial pre-construction, general contracting, and construction management for qualifying ${city.name} projects.`,
  )}</p>
</div></section>

${leadIn ? `${leadIn}\n\n` : ""}<section class="block"><div class="container">
  <h2>Direct answer: can Apex Grid help in <em>${esc(city.name)}</em>?</h2>
  <div class="prose">
    <p>${esc(vertical.stateCredentials[state.slug])} ${esc(
      vertical.slug === "architecture"
        ? `The team can deliver architectural design and coordinate the engineering package for commercial work in ${city.name}, subject to a project-specific scope and local requirements review.`
        : `PCM can evaluate commercial construction opportunities in ${city.name}; every proposal confirms local licensing, permitting, insurance, and project-delivery requirements before contracting.`,
    )}</p>
  </div>
</div></section>

<section class="block"><div class="container">
  <h2>${esc(city.name)} <em>Code &amp; Delivery Context</em></h2>
  <div class="statgrid">
    <div class="cell"><div class="k">Verified Coverage</div><div class="v">${esc(vertical.stateCredentials[state.slug])}</div></div>
    <div class="cell"><div class="k">Planning Baseline</div><div class="v">${esc(localCode)}</div></div>
    <div class="cell"><div class="k">Local Authority</div><div class="v">${esc(localOffice)}</div></div>
    <div class="cell"><div class="k">State Climate</div><div class="v">${esc(state.climate.zones)}</div></div>
  </div>
  <div class="prose" style="margin-top:24px"><p>${esc(localContext)}</p></div>
  <p class="note">Local codes, amendments, zoning rules, contractor requirements, and permit processes change. Apex Grid verifies the governing requirements for the exact site and scope before work begins.</p>
</div></section>

${CITY_VERTICAL_DEEP_DIVES[`${vertical.slug}/${state.slug}/${city.slug}`] ?? ""}

<section class="block"><div class="container">
  <h2>${esc(vertical.shortName)} <em>Services</em></h2>
  <ul class="scope">${vertical.scope.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
</div></section>

<section class="block"><div class="container">
  <h2>Common <em>Project Types</em></h2>
  <div class="grid2">${vertical.projectTypes
    .map((item) => `<div class="card"><div class="label">${esc(city.name)}</div><h3>${esc(item)}</h3></div>`)
    .join("")}</div>
</div></section>

<section class="block"><div class="container faq">
  <h2>${esc(city.name)} ${esc(vertical.shortName)} <em>FAQs</em></h2>
  ${faqs.map((faq) => `<details><summary>${esc(faq.q)}</summary><div class="a">${esc(faq.a)}</div></details>`).join("")}
</div></section>

<section class="block"><div class="container">
  <h2>Related <em>Apex Grid Services &amp; Locations</em></h2>
  <div class="linkrow" style="margin-bottom:16px">
    <a href="/locations/${state.slug}/${city.slug}/">Engineering services in ${esc(city.name)}</a>
    <a href="${esc(vertical.coreUrl)}">${esc(vertical.shortName)} capabilities</a>
    ${indexable && siblingVertical ? `<a href="${verticalCityUrl(siblingVertical, state.slug, city.slug)}">${esc(siblingVertical.name)} in ${esc(city.name)}</a>` : ""}
  </div>
  <div class="linkrow">${nearby
    .map((item) => `<a href="${verticalCityUrl(vertical, state.slug, item.slug)}">${CITY_VERTICAL_NEARBY_ANCHOR_OVERRIDES[`${vertical.slug}/${state.slug}/${city.slug}/${item.slug}`] ?? `${esc(vertical.shortName)} in ${esc(item.name)}`}</a>`)
    .join("")}<a href="${verticalStateUrl(vertical, state.slug)}">All ${esc(state.name)} locations</a></div>
</div></section>

<section class="ctaband"><div class="container">
  <h2>Discuss Your ${esc(city.name)} Project</h2>
  <p>Send Apex Grid the site, project type, and intended scope. The team will confirm fit, local requirements, deliverables, schedule, and fee before work begins.</p>
  <a class="cta" href="/contact">Request a Proposal</a>
</div></section>`;

  const html = htmlShell({
    title,
    description,
    canonical,
    schemaJson: [serviceSchema(vertical, state, city), faqSchema, breadcrumbSchema(crumbs)],
    body,
    robots: indexable ? "index,follow" : "noindex,follow",
  });
  assertVerticalHtml(html, canonical, true);
  return html;
}

export function verticalStatePage(
  vertical: LocationVertical,
  state: StateData,
  cities: DirectoryCity[],
): string {
  const canonicalPath = verticalStateUrl(vertical, state.slug);
  const canonical = `${SITE}${canonicalPath}`;
  const crumbs = [
    { name: "Home", href: "/" },
    { name: vertical.shortName, href: `/${vertical.slug}/` },
    { name: "Locations", href: `/${vertical.slug}/locations/` },
    { name: state.name },
  ];
  const body = `
${breadcrumb(crumbs)}
<section class="hero"><div class="container">
  <p class="kicker">${esc(vertical.kicker)} · ${esc(state.name)}</p>
  <h1>${esc(vertical.name)} <span class="dim">in ${esc(state.name)}</span></h1>
  <p class="lede">${esc(vertical.stateCredentials[state.slug])} Explore ${cities.length.toLocaleString("en-US")} incorporated ${state.name} service areas below.</p>
</div></section>
<section class="block"><div class="container">
  <h2>${esc(state.name)} <em>Coverage &amp; Planning Baseline</em></h2>
  <div class="statgrid">
    <div class="cell"><div class="k">Credential</div><div class="v">${esc(vertical.stateCredentials[state.slug])}</div></div>
    <div class="cell"><div class="k">Building Code Baseline</div><div class="v">${esc(state.buildingCode.name)}</div></div>
    <div class="cell"><div class="k">Energy Code</div><div class="v">${esc(state.energyCode.commercial)}</div></div>
    <div class="cell"><div class="k">Key Markets</div><div class="v">${esc(state.metros.join(", "))}</div></div>
  </div>
  <div class="prose" style="margin-top:24px"><p>${esc(state.permitting)}</p><p>${esc(state.marketNotes)}</p></div>
</div></section>
<section class="block"><div class="container">
  <h2>Choose a <em>${esc(state.name)} City</em></h2>
  <div class="grid3">${cities
    .map(
      (city) =>
        `<a class="card" href="${verticalCityUrl(vertical, state.slug, city.slug)}"><div class="label">${esc(city.designation ?? "Municipality")}</div><h3>${CITY_VERTICAL_CARD_ANCHOR_OVERRIDES[`${vertical.slug}/${state.slug}/${city.slug}`] ?? `${esc(vertical.shortName)} in ${esc(city.name)}`}</h3><p>Project-specific local requirements are verified before work begins.</p></a>`,
    )
    .join("")}</div>
</div></section>
${vertical.slug === "architecture" && state.slug === "florida" ? `<section class="block"><div class="container">
  <h2>The Treasure Coast &amp; <em>Indian River County</em></h2>
  <div class="prose"><p>Florida's Atlantic side splits its commercial work between the Treasure Coast's growth corridors and the established coastal towns, and Indian River County is where the two meet: medical and professional offices along the US-1 corridor, retail and restaurant build-outs, marina and hospitality projects near the riverfront, and the renovations that keep older coastal stock in service. The lagoon-front city at the county's north end is documented on our page for <a href="/architecture/locations/florida/sebastian/">architecture services Sebastian FL</a> projects \u2014 the Florida Building Code picture, the coastal wind and flood-zone conditions, and the City of Sebastian and Indian River County review tracks a permit set has to satisfy there.</p></div>
</div></section>` : ""}
<section class="ctaband"><div class="container">
  <h2>Start a ${esc(state.name)} Project</h2>
  <p>Send the location and scope. Apex Grid will confirm service fit, jurisdictional requirements, schedule, and fee.</p>
  <a class="cta" href="/contact">Request a Proposal</a>
</div></section>`;
  const html = htmlShell({
    title: `${vertical.name} in ${state.name} | Apex Grid`,
    description: `${vertical.name} across ${state.name}. ${vertical.stateCredentials[state.slug]} Explore city service areas, project types, and delivery capabilities.`,
    canonical,
    schemaJson: [serviceSchema(vertical, state), breadcrumbSchema(crumbs)],
    body,
  });
  assertVerticalHtml(html, canonical);
  return html;
}

export function verticalHubPage(
  vertical: LocationVertical,
  states: StateData[],
  cityCountByState: Readonly<Record<string, number>>,
): string {
  const canonical = `${SITE}/${vertical.slug}/locations/`;
  const coverageStates = states.filter((state) => verticalAvailableInState(vertical, state.slug));
  const totalCities = coverageStates.reduce((total, state) => total + (cityCountByState[state.slug] ?? 0), 0);
  const crumbs = [
    { name: "Home", href: "/" },
    { name: vertical.shortName, href: `/${vertical.slug}/` },
    { name: "Locations" },
  ];
  const body = `
${breadcrumb(crumbs)}
<section class="hero"><div class="container">
  <p class="kicker">${esc(vertical.kicker)}</p>
  <h1>${esc(vertical.name)} <span class="dim">Service Areas</span></h1>
  <p class="lede">Explore ${totalCities.toLocaleString("en-US")} incorporated-city service areas across the states where Apex Grid's supplied professional or contractor credentials support this regulated service.</p>
</div></section>
<section class="block"><div class="container">
  <h2>Verified <em>State Coverage</em></h2>
  <div class="grid3">${coverageStates
    .map(
      (state) =>
        `<a class="card" href="${verticalStateUrl(vertical, state.slug)}"><div class="label">${esc(state.abbrev)} · ${(cityCountByState[state.slug] ?? 0).toLocaleString("en-US")} cities</div><h3>${esc(vertical.name)} in ${esc(state.name)}</h3><p>${esc(vertical.stateCredentials[state.slug])}</p></a>`,
    )
    .join("")}</div>
</div></section>
<section class="block"><div class="container">
  <h2>One Organization, <em>Three Connected Divisions</em></h2>
  <div class="grid3">
    <a class="card" href="/locations/"><div class="label">Engineering</div><h3>Engineering Service Areas</h3><p>${LICENSING_COVERAGE_STATEMENT} ${PROJECT_JURISDICTION_NOTE}</p></a>
    <a class="card" href="/architecture/locations/"><div class="label">Architecture</div><h3>Architectural Design Service Areas</h3><p>Planning, design, permit documents, and direct engineering coordination.</p></a>
    <a class="card" href="/general-contracting/locations/"><div class="label">PCM Construction Delivery</div><h3>General Contracting Service Areas</h3><p>Pre-construction, construction management, and commercial field delivery.</p></a>
  </div>
</div></section>
<section class="ctaband"><div class="container">
  <h2>Don't See Your Project Location?</h2>
  <p>Contact Apex Grid with the site and scope. The team will confirm credential coverage and the appropriate delivery path before offering regulated services.</p>
  <a class="cta" href="/contact">Confirm Project Coverage</a>
</div></section>`;
  const html = htmlShell({
    title: `${vertical.name} Service Areas | Apex Grid`,
    description: `Explore verified ${vertical.name.toLowerCase()} service areas from Apex Grid, including state and city pages, capabilities, project types, and local planning guidance.`,
    canonical,
    schemaJson: [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: `${vertical.name} Service Areas`,
        url: canonical,
        about: vertical.serviceType,
      },
      breadcrumbSchema(crumbs),
    ],
    body,
  });
  const h1Count = (html.match(/<h1(?:\s|>)/g) ?? []).length;
  if (h1Count !== 1 || !html.includes(`<link rel="canonical" href="${canonical}"`)) {
    throw new Error(`Invalid vertical hub: ${canonical}`);
  }
  return html;
}

export function verticalLandingPage(vertical: LocationVertical): string {
  const canonical = `${SITE}/${vertical.slug}/`;
  const crumbs = [{ name: "Home", href: "/" }, { name: vertical.shortName }];
  const body = `
${breadcrumb(crumbs)}
<section class="hero"><div class="container">
  <p class="kicker">${esc(vertical.kicker)}</p>
  <h1>${esc(vertical.name)} <span class="dim">by Apex Grid</span></h1>
  <p class="lede">${esc(
    vertical.slug === "architecture"
      ? "Commercial architectural design coordinated from concept through permit-ready documents with Apex Grid's structural, MEP, civil, and energy-code teams."
      : "Commercial general contracting, construction management, pre-construction, and rollout delivery through Phoenix Construction & Management (PCM), Apex Grid's construction delivery branch.",
  )}</p>
</div></section>
<section class="block"><div class="container">
  <h2>Integrated <em>${esc(vertical.shortName)}</em></h2>
  <ul class="scope">${vertical.scope.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
</div></section>
<section class="block"><div class="container">
  <h2>Common <em>Project Types</em></h2>
  <div class="grid2">${vertical.projectTypes
    .map((item) => `<div class="card"><div class="label">${esc(vertical.shortName)}</div><h3>${esc(item)}</h3></div>`)
    .join("")}</div>
</div></section>
<section class="block"><div class="container">
  <h2>Find a <em>Service Area</em></h2>
  <p class="prose" style="color:var(--muted);margin-bottom:24px">Browse states and incorporated cities where the supplied professional or contractor credentials support this regulated service.</p>
  <a class="cta" href="/${vertical.slug}/locations/" style="display:inline-block">Browse ${esc(vertical.shortName)} Locations</a>
</div></section>
<section class="ctaband"><div class="container">
  <h2>Bring the Full Build Team Together</h2>
  <p>Apex Grid connects engineering, architecture, and construction delivery under one organization, with credential and jurisdiction checks completed before regulated work begins.</p>
  <a class="cta" href="/contact">Request a Proposal</a>
</div></section>`;
  const html = htmlShell({
    title: `${vertical.name} | Integrated Design & Delivery | Apex Grid`,
    description:
      vertical.slug === "architecture"
        ? "Commercial architectural design from concept through permit-ready documents, coordinated with Apex Grid engineering under one accountable organization."
        : "Commercial general contracting and construction management through PCM, Apex Grid's construction delivery branch. Pre-construction through field execution.",
    canonical,
    schemaJson: [
      {
        "@context": "https://schema.org",
        "@type": "Service",
        name: vertical.name,
        serviceType: vertical.serviceType,
        provider: providerSchema(vertical),
      },
      breadcrumbSchema(crumbs),
    ],
    body,
  });
  assertVerticalHtml(html, canonical);
  return html;
}