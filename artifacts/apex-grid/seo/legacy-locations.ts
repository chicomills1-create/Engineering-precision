import type { DirectoryCity } from "./location-verticals";

/**
 * Historical location URLs must never disappear during Census name
 * normalization. Each changed slug either redirects to its current canonical
 * place or remains as a canonical legacy page when no incorporated-place
 * replacement exists in the current Gazetteer.
 */
export const LEGACY_LOCATION_REDIRECTS: Readonly<Record<string, string>> = {
  "/locations/idaho/coeur-dalene/": "/locations/idaho/coeur-d-alene/",
  "/locations/illinois/ofallon/": "/locations/illinois/o-fallon/",
  "/locations/kentucky/lexington-fayette/": "/locations/kentucky/lexington-fayette-urban-county/",
  "/locations/kentucky/lexington/": "/locations/kentucky/lexington-fayette-urban-county/",
  "/locations/mississippi/diberville/": "/locations/mississippi/d-iberville/",
  "/locations/missouri/lees-summit/": "/locations/missouri/lee-s-summit/",
  "/locations/missouri/ofallon/": "/locations/missouri/o-fallon/",
  "/locations/missouri/st-louis/": "/locations/missouri/saint-louis/",
  "/locations/missouri/st-louis/mep-engineering/": "/locations/missouri/saint-louis/mep-engineering/",
  "/locations/missouri/st-louis/structural-engineering/": "/locations/missouri/saint-louis/structural-engineering/",
  "/locations/missouri/st-louis/civil-engineering/": "/locations/missouri/saint-louis/civil-engineering/",
  "/locations/missouri/st-louis/energy-code-compliance/": "/locations/missouri/saint-louis/energy-code-compliance/",
  "/locations/missouri/st-louis/energy-compliance/": "/locations/missouri/saint-louis/energy-compliance/",
  "/locations/missouri/st-louis/pe-stamped-drawings/": "/locations/missouri/saint-louis/pe-stamped-drawings/",
  "/locations/nevada/carson/": "/locations/nevada/carson-city/",
  "/locations/new-york/new-york-city/": "/locations/new-york/new-york/",
  "/locations/new-york/new-york-city/mep-engineering/": "/locations/new-york/new-york/mep-engineering/",
  "/locations/new-york/new-york-city/structural-engineering/": "/locations/new-york/new-york/structural-engineering/",
  "/locations/new-york/new-york-city/civil-engineering/": "/locations/new-york/new-york/civil-engineering/",
  "/locations/new-york/new-york-city/energy-code-compliance/": "/locations/new-york/new-york/energy-code-compliance/",
  "/locations/new-york/new-york-city/energy-compliance/": "/locations/new-york/new-york/energy-compliance/",
  "/locations/new-york/new-york-city/pe-stamped-drawings/": "/locations/new-york/new-york/pe-stamped-drawings/",
  "/locations/pennsylvania/bethel-park/": "/locations/pennsylvania/bethel-park-municipality/",
  "/locations/pennsylvania/monroeville/": "/locations/pennsylvania/monroeville-municipality/",
  "/locations/pennsylvania/murrysville/": "/locations/pennsylvania/murrysville-municipality/",
  "/locations/utah/kearns-metro-township/": "/locations/utah/kearns/",
  "/locations/utah/magna-metro-township/": "/locations/utah/magna/",
  // CTR Phase 1 consolidation (2026-10-12): fragmented/duplicate URLs folded
  // into their single canonical hubs (GSC-verified, ChatGPT-approved).
  "/metros/salt-lake-city-murray-ut/": "/locations/utah/salt-lake-city/",
  "/metros/salt-lake-city-murray-ut/pe-stamp/": "/locations/utah/salt-lake-city/",
  // CTR consolidation (2026-10-19): the remaining live subpages of the
  // Salt Lake City metro — folded Oct 12 at hub level only — now fold to
  // their canonical city counterparts (targets live-verified 200; city
  // service pages verified; permit-guide / plan-check-corrections /
  // engineering-calculations have no city counterpart and fold to the hub,
  // matching the Oct-12 pe-stamp treatment). GSC 28d: the head query family
  // ("mep documentation salt lake city" + misspelling) split 54/33/12/2
  // across locations hub / metro hub / metro pe-stamp / resources hub.
  "/metros/salt-lake-city-murray-ut/energy-compliance/": "/locations/utah/salt-lake-city/energy-code-compliance/",
  "/metros/salt-lake-city-murray-ut/engineering-calculations/": "/locations/utah/salt-lake-city/",
  "/metros/salt-lake-city-murray-ut/mep-engineering/": "/locations/utah/salt-lake-city/mep-engineering/",
  "/metros/salt-lake-city-murray-ut/permit-guide/": "/locations/utah/salt-lake-city/",
  "/metros/salt-lake-city-murray-ut/plan-check-corrections/": "/locations/utah/salt-lake-city/",
  "/metros/salt-lake-city-murray-ut/structural-engineering/": "/locations/utah/salt-lake-city/structural-engineering/",
  "/mep-engineering/": "/services/mep",
  "/industries/healthcare/hospitals/mep-engineering/": "/industries/healthcare-engineering/",
  "/industries/healthcare/mep-engineering/": "/industries/healthcare-engineering/",
  // Lane 4 answers consolidation (2026-10-12, ChatGPT-approved R1/R2/R3/R4/R6):
  // duplicate /answers/ topics folded into their single canonical winners.
  // R5 (cold-storage-warehouse-refrigeration) was held here pending a
  // refrigeration-consultant content merge into the winner — completed in
  // CTR Stage 2 (2026-10-19); the fold ships in the Stage-2 block below.
  "/answers/911-dispatch-center-design/": "/answers/911-center-design/",
  "/answers/911-dispatch-design/": "/answers/911-center-design/",
  "/answers/cold-storage-warehouse-engineering/": "/answers/cold-storage-design/",
  "/answers/cold-storage-warehouse-design/": "/answers/cold-storage-design/",
  "/answers/cold-storage-facility-design/": "/answers/cold-storage-design/",
  // CTR Stage 2 consolidation (2026-10-19): R5 completed — the zombie's
  // refrigeration-differences content merged into cold-storage-design; the
  // cold-storage ammonia page's application content (centralized plants,
  // compressor staging by temperature zone, zone-matched evaporators and
  // defrost, warehouse machinery-room safety) merged into the ammonia
  // survivor. Both folded URLs land single-hop on their winners.
  "/answers/cold-storage-warehouse-refrigeration/": "/answers/cold-storage-design/",
  "/answers/cold-storage-ammonia-system-design/": "/answers/ammonia-refrigeration-design/",
  // B2 fold (2026-11-07, Director decision): the ranked -engineering URL
  // was lost from the answers build (live 404); the cure content lives on
  // the -design winner, so the dead URL folds to it permanently.
  "/answers/coffee-shop-engineering/": "/answers/coffee-shop-design/",
  // Census fix Wave B (2026-10-19): internal links pointed at these URLs,
  // which 404'd. Each folds to its live canonical equivalent (targets
  // live-verified 200 before adding).
  "/licensing/": "/licensing-service-coverage/",
  "/services/energy-code-compliance/": "/services/energy-compliance/",
  "/industries/agriculture/geotechnical-engineering/": "/industries/agriculture-cannabis-facility-engineering/",
  "/industries/agriculture/structural-engineering/": "/industries/agriculture-cannabis-facility-engineering/",
  // "/locations/georgia/athens/" removed 2026-10-19 (Apex residuals): Athens
  // was restored to cities-directory.json, so the hub generates again and the
  // redirect would overwrite it (legacy pages are written after the tree).
  // W4-A47 (2026-12-30, census-governed per A47-CENSUS.md): metros architecture
  // child routes with a legitimate architecture carrier 301 to that carrier.
  // Exactly the 76 census routes (75 CITY + 1 STATE); all other metros
  // architecture routes stay direct 404 by design.
"/metros/abilene-tx/architecture/": "/architecture/locations/texas/abilene/",
  "/metros/amarillo-tx/architecture/": "/architecture/locations/texas/amarillo/",
  "/metros/auburn-opelika-al/architecture/": "/architecture/locations/alabama/auburn/",
  "/metros/baton-rouge-la/architecture/": "/architecture/locations/louisiana/baton-rouge/",
  "/metros/birmingham-al/architecture/": "/architecture/locations/alabama/birmingham/",
  "/metros/bloomington-il/architecture/": "/architecture/locations/illinois/bloomington/",
  "/metros/bremerton-silverdale-port-orchard-wa/architecture/": "/architecture/locations/washington/bremerton/",
  "/metros/brownsville-harlingen-tx/architecture/": "/architecture/locations/texas/brownsville/",
  "/metros/cape-coral-fort-myers-fl/architecture/": "/architecture/locations/florida/cape-coral/",
  "/metros/champaign-urbana-il/architecture/": "/architecture/locations/illinois/champaign/",
  "/metros/chicago-naperville-elgin-il-in/architecture/": "/architecture/locations/illinois/chicago/",
  "/metros/corpus-christi-tx/architecture/": "/architecture/locations/texas/corpus-christi/",
  "/metros/dallas-fort-worth-arlington-tx/architecture/": "/architecture/locations/texas/dallas/",
  "/metros/daphne-fairhope-foley-al/architecture/": "/architecture/locations/alabama/daphne/",
  "/metros/decatur-al/architecture/": "/architecture/locations/alabama/decatur/",
  "/metros/deltona-daytona-beach-ormond-beach-fl/architecture/": "/architecture/locations/florida/deltona/",
  "/metros/dothan-al/architecture/": "/architecture/locations/alabama/dothan/",
  "/metros/el-paso-tx/architecture/": "/architecture/locations/texas/el-paso/",
  "/metros/florence-muscle-shoals-al/architecture/": "/architecture/locations/alabama/florence/",
  "/metros/fresno-ca/architecture/": "/architecture/locations/california/fresno/",
  "/metros/gainesville-fl/architecture/": "/architecture/locations/florida/gainesville/",
  "/metros/hammond-la/architecture/": "/architecture/locations/louisiana/hammond/",
  "/metros/hanford-corcoran-ca/architecture/": "/architecture/locations/california/hanford/",
  "/metros/houston-pasadena-the-woodlands-tx/architecture/": "/architecture/locations/texas/houston/",
  "/metros/huntsville-al/architecture/": "/architecture/locations/alabama/huntsville/",
  "/metros/jacksonville-fl/architecture/": "/architecture/locations/florida/jacksonville/",
  "/metros/kennewick-richland-wa/architecture/": "/architecture/locations/washington/kennewick/",
  "/metros/lafayette-la/architecture/": "/architecture/locations/louisiana/",
  "/metros/lake-charles-la/architecture/": "/architecture/locations/louisiana/lake-charles/",
  "/metros/lakeland-winter-haven-fl/architecture/": "/architecture/locations/florida/lakeland/",
  "/metros/longview-kelso-wa/architecture/": "/architecture/locations/washington/longview/",
  "/metros/los-angeles-long-beach-anaheim-ca/architecture/": "/architecture/locations/california/los-angeles/",
  "/metros/lubbock-tx/architecture/": "/architecture/locations/texas/lubbock/",
  "/metros/mcallen-edinburg-mission-tx/architecture/": "/architecture/locations/texas/mcallen/",
  "/metros/merced-ca/architecture/": "/architecture/locations/california/merced/",
  "/metros/miami-fort-lauderdale-west-palm-beach-fl/architecture/": "/architecture/locations/florida/miami/",
  "/metros/midland-tx/architecture/": "/architecture/locations/texas/midland/",
  "/metros/mobile-al/architecture/": "/architecture/locations/alabama/mobile/",
  "/metros/modesto-ca/architecture/": "/architecture/locations/california/modesto/",
  "/metros/monroe-la/architecture/": "/architecture/locations/louisiana/monroe/",
  "/metros/montgomery-al/architecture/": "/architecture/locations/alabama/montgomery/",
  "/metros/mount-vernon-anacortes-wa/architecture/": "/architecture/locations/washington/mount-vernon/",
  "/metros/napa-ca/architecture/": "/architecture/locations/california/napa/",
  "/metros/naples-marco-island-fl/architecture/": "/architecture/locations/florida/naples/",
  "/metros/new-orleans-metairie-la/architecture/": "/architecture/locations/louisiana/new-orleans/",
  "/metros/north-port-bradenton-sarasota-fl/architecture/": "/architecture/locations/florida/north-port/",
  "/metros/odessa-tx/architecture/": "/architecture/locations/texas/odessa/",
  "/metros/olympia-lacey-tumwater-wa/architecture/": "/architecture/locations/washington/olympia/",
  "/metros/orlando-kissimmee-sanford-fl/architecture/": "/architecture/locations/florida/orlando/",
  "/metros/oxnard-thousand-oaks-ventura-ca/architecture/": "/architecture/locations/california/oxnard/",
  "/metros/peoria-il/architecture/": "/architecture/locations/illinois/peoria/",
  "/metros/phoenix-mesa-chandler-az/architecture/": "/architecture/locations/arizona/phoenix/",
  "/metros/port-st-lucie-fl/architecture/": "/architecture/locations/florida/port-st-lucie/",
  "/metros/punta-gorda-fl/architecture/": "/architecture/locations/florida/punta-gorda/",
  "/metros/redding-ca/architecture/": "/architecture/locations/california/redding/",
  "/metros/riverside-san-bernardino-ontario-ca/architecture/": "/architecture/locations/california/riverside/",
  "/metros/rockford-il/architecture/": "/architecture/locations/illinois/rockford/",
  "/metros/sacramento-roseville-folsom-ca/architecture/": "/architecture/locations/california/sacramento/",
  "/metros/san-antonio-new-braunfels-tx/architecture/": "/architecture/locations/texas/san-antonio/",
  "/metros/san-francisco-oakland-fremont-ca/architecture/": "/architecture/locations/california/san-francisco/",
  "/metros/san-jose-sunnyvale-santa-clara-ca/architecture/": "/architecture/locations/california/san-jose/",
  "/metros/santa-cruz-watsonville-ca/architecture/": "/architecture/locations/california/santa-cruz/",
  "/metros/seattle-tacoma-bellevue-wa/architecture/": "/architecture/locations/washington/seattle/",
  "/metros/sebastian-vero-beach-west-vero-corridor-fl/architecture/": "/architecture/locations/florida/sebastian/",
  "/metros/sherman-denison-tx/architecture/": "/architecture/locations/texas/sherman/",
  "/metros/shreveport-bossier-city-la/architecture/": "/architecture/locations/louisiana/shreveport/",
  "/metros/slidell-mandeville-covington-la/architecture/": "/architecture/locations/louisiana/slidell/",
  "/metros/spokane-spokane-valley-wa/architecture/": "/architecture/locations/washington/spokane/",
  "/metros/springfield-il/architecture/": "/architecture/locations/illinois/springfield/",
  "/metros/stockton-lodi-ca/architecture/": "/architecture/locations/california/stockton/",
  "/metros/tallahassee-fl/architecture/": "/architecture/locations/florida/tallahassee/",
  "/metros/tucson-az/architecture/": "/architecture/locations/arizona/tucson/",
  "/metros/tyler-tx/architecture/": "/architecture/locations/texas/tyler/",
  "/metros/vallejo-ca/architecture/": "/architecture/locations/california/vallejo/",
  "/metros/wildwood-the-villages-fl/architecture/": "/architecture/locations/florida/wildwood/",
  "/metros/yuba-city-ca/architecture/": "/architecture/locations/california/yuba-city/",
};

export const RETAINED_LEGACY_LOCATIONS: ReadonlyArray<{
  stateSlug: string;
  city: DirectoryCity;
}> = [
  {
    stateSlug: "hawaii",
    city: {
      slug: "honolulu",
      name: "Honolulu",
      designation: "Consolidated city-county service area",
      lat: 21.3099,
      lng: -157.8581,
    },
  },
  {
    stateSlug: "kentucky",
    city: {
      slug: "louisville",
      name: "Louisville",
      designation: "Consolidated city-county service area",
      lat: 38.2527,
      lng: -85.7585,
    },
  },
];

export function locationPath(stateSlug: string, citySlug: string): string {
  return `/locations/${stateSlug}/${citySlug}/`;
}