/**
 * Exact-phrase anchor override map — W6-A-ANCH systemic cure (Wave-5 carry).
 *
 * The Wave-5 packets A13–A40 (+A25) prescribed exact cluster phrases as the
 * anchor text for their hub/sibling inbound links. The metro and location
 * renderers compose those anchors from slug/label parts instead, so the
 * phrases never served. This module is the single map the renderers consult
 * BEFORE their composed default anchor text (the Apex analog of the house's
 * Torch NEARBY_ANCHOR_OVERRIDES / HUB_ANCHOR_OVERRIDES gates):
 *
 * - Keyed (source-route, target-route) -> { phrase, at }.
 * - `at` names the ONE composition point allowed to fire for the pair
 *   (packet law 1: where a source renders a target twice, the gate keys on
 *   the designated instance only).
 * - A lookup that misses returns the composed default untouched — the map
 *   emits zero bytes on a miss, so every page without an entry renders
 *   byte-identical.
 * - Phrases are the Wave-5 packets' prescribed phrases verbatim.
 *
 * Composition-point tags:
 *   metro-related    phase1MetroServicePage related-services strip
 *   metro-hub        phase1MetroHubPage (card source — companion emission)
 *   b2-serviceLinks  batch2StatePage "local services" linkrow (instance 1)
 *   b2-metroLinks    batch2StatePage metro service linkrows
 *   state-priority   statePage priorityMoneyLinks linkrow
 *   state-specialty  statePage specialty location-services linkrow
 *   city-specialty   cityPage specialty services linkrow
 *   city-hub         cityPage (card source — companion emission)
 *   citysvc-sibling  cityServicePage other-services linkrow
 *   b2-sibling       batch2ServicePage local service linkrow
 *   lsp-related      locationServicePage related-services linkrow
 *
 * Card sources (metro-hub / city-hub) have no discrete anchor-text
 * composition to override — the card is a block anchor — so for those
 * entries the hub renderer emits a companion exact-phrase anchor section
 * (the house's Wave-4 companion-section pattern) driven by this map; the
 * card itself renders byte-identical.
 */

export interface AnchorOverride {
  phrase: string;
  at: string;
}

export const ANCHOR_OVERRIDES: Record<string, AnchorOverride> = {
  // ── Metro tranche A13–A24: sibling strips (metro-related) ──────────────
  "/metros/houston-pasadena-the-woodlands-tx/mep-engineering/|/metros/houston-pasadena-the-woodlands-tx/structural-engineering/": { phrase: "structural engineering houston tx", at: "metro-related" },
  "/metros/atlanta-sandy-springs-roswell-ga/structural-engineering/|/metros/atlanta-sandy-springs-roswell-ga/mep-engineering/": { phrase: "mep engineering atlanta ga", at: "metro-related" },
  "/metros/detroit-warren-dearborn-mi/structural-engineering/|/metros/detroit-warren-dearborn-mi/pe-stamp/": { phrase: "pe stamp detroit mi", at: "metro-related" },
  "/metros/seattle-tacoma-bellevue-wa/mep-engineering/|/metros/seattle-tacoma-bellevue-wa/structural-engineering/": { phrase: "structural engineering seattle wa", at: "metro-related" },
  "/metros/minneapolis-st-paul-bloomington-mn-wi/structural-engineering/|/metros/minneapolis-st-paul-bloomington-mn-wi/mep-engineering/": { phrase: "mep engineering minneapolis mn", at: "metro-related" },
  "/metros/denver-aurora-centennial-co/permit-guide/|/metros/denver-aurora-centennial-co/plan-check-corrections/": { phrase: "plan check corrections denver co", at: "metro-related" },
  "/metros/st-louis-mo-il/permit-guide/|/metros/st-louis-mo-il/energy-compliance/": { phrase: "energy compliance st louis mo", at: "metro-related" },
  "/metros/kansas-city-mo-ks/plan-check-corrections/|/metros/kansas-city-mo-ks/permit-guide/": { phrase: "permit guide kansas city mo", at: "metro-related" },
  "/metros/portland-vancouver-hillsboro-or-wa/structural-engineering/|/metros/portland-vancouver-hillsboro-or-wa/engineering-calculations/": { phrase: "engineering calculations portland or", at: "metro-related" },
  "/metros/sacramento-roseville-folsom-ca/mep-engineering/|/metros/sacramento-roseville-folsom-ca/structural-engineering/": { phrase: "structural engineering sacramento ca", at: "metro-related" },
  "/metros/jacksonville-fl/structural-engineering/|/metros/jacksonville-fl/mep-engineering/": { phrase: "mep engineering jacksonville fl", at: "metro-related" },
  "/metros/orlando-kissimmee-sanford-fl/permit-guide/|/metros/orlando-kissimmee-sanford-fl/pe-stamp/": { phrase: "pe stamp orlando fl", at: "metro-related" },

  // ── Metro tranche A13–A24: hub cards (metro-hub companion) ─────────────
  "/metros/houston-pasadena-the-woodlands-tx/|/metros/houston-pasadena-the-woodlands-tx/structural-engineering/": { phrase: "structural engineering houston tx", at: "metro-hub" },
  "/metros/atlanta-sandy-springs-roswell-ga/|/metros/atlanta-sandy-springs-roswell-ga/mep-engineering/": { phrase: "mep engineering atlanta ga", at: "metro-hub" },
  "/metros/detroit-warren-dearborn-mi/|/metros/detroit-warren-dearborn-mi/pe-stamp/": { phrase: "pe stamp detroit mi", at: "metro-hub" },
  "/metros/seattle-tacoma-bellevue-wa/|/metros/seattle-tacoma-bellevue-wa/structural-engineering/": { phrase: "structural engineering seattle wa", at: "metro-hub" },
  "/metros/minneapolis-st-paul-bloomington-mn-wi/|/metros/minneapolis-st-paul-bloomington-mn-wi/mep-engineering/": { phrase: "mep engineering minneapolis mn", at: "metro-hub" },
  "/metros/denver-aurora-centennial-co/|/metros/denver-aurora-centennial-co/plan-check-corrections/": { phrase: "plan check corrections denver co", at: "metro-hub" },
  "/metros/st-louis-mo-il/|/metros/st-louis-mo-il/energy-compliance/": { phrase: "energy compliance st louis mo", at: "metro-hub" },
  "/metros/kansas-city-mo-ks/|/metros/kansas-city-mo-ks/permit-guide/": { phrase: "permit guide kansas city mo", at: "metro-hub" },
  "/metros/portland-vancouver-hillsboro-or-wa/|/metros/portland-vancouver-hillsboro-or-wa/engineering-calculations/": { phrase: "engineering calculations portland or", at: "metro-hub" },
  "/metros/sacramento-roseville-folsom-ca/|/metros/sacramento-roseville-folsom-ca/structural-engineering/": { phrase: "structural engineering sacramento ca", at: "metro-hub" },
  "/metros/jacksonville-fl/|/metros/jacksonville-fl/mep-engineering/": { phrase: "mep engineering jacksonville fl", at: "metro-hub" },
  "/metros/orlando-kissimmee-sanford-fl/|/metros/orlando-kissimmee-sanford-fl/pe-stamp/": { phrase: "pe stamp orlando fl", at: "metro-hub" },

  // ── Location state hubs ────────────────────────────────────────────────
  "/locations/georgia/|/locations/georgia/atlanta/civil-engineering/": { phrase: "civil engineering atlanta ga", at: "b2-serviceLinks" },
  "/locations/georgia/|/locations/georgia/savannah/structural-engineering/": { phrase: "structural engineering savannah ga", at: "b2-metroLinks" },
  "/locations/georgia/|/locations/georgia/augusta/civil-engineering/": { phrase: "civil engineering augusta ga", at: "b2-metroLinks" },
  "/locations/indiana/|/locations/indiana/indianapolis/mep-engineering/": { phrase: "mep engineering indianapolis in", at: "b2-serviceLinks" },
  "/locations/texas/|/locations/texas/dallas/mep-engineering/": { phrase: "mep engineering dallas tx", at: "state-priority" },
  "/locations/texas/|/locations/texas/austin/structural-engineering/": { phrase: "structural engineering austin tx", at: "state-priority" },
  "/locations/virginia/|/locations/virginia/virginia-beach/mep-engineering/": { phrase: "mep engineering virginia beach va", at: "state-priority" },
  "/locations/virginia/|/locations/virginia/richmond/structural-engineering/": { phrase: "structural engineering richmond va", at: "state-priority" },
  // Wave-7 A6: first state-service-page source — servicePage() passes its own route to priorityMoneyLinks.
  "/locations/colorado/energy-code-compliance/|/locations/colorado/denver/energy-code-compliance/": { phrase: "iecc compliance denver", at: "state-priority" },
  "/locations/florida/|/locations/florida/jacksonville/structural-engineering/": { phrase: "structural engineering jacksonville fl", at: "state-specialty" },
  "/locations/florida/|/locations/florida/tampa/mep-engineering/": { phrase: "mep engineering tampa fl", at: "state-specialty" },
  "/locations/virginia/|/locations/virginia/norfolk/civil-engineering/": { phrase: "civil engineering norfolk va", at: "state-specialty" },

  // ── Location city hubs: specialty linkrow instances ────────────────────
  "/locations/florida/jacksonville/|/locations/florida/jacksonville/structural-engineering/": { phrase: "structural engineering jacksonville fl", at: "city-specialty" },
  "/locations/florida/tampa/|/locations/florida/tampa/mep-engineering/": { phrase: "mep engineering tampa fl", at: "city-specialty" },
  "/locations/virginia/virginia-beach/|/locations/virginia/virginia-beach/mep-engineering/": { phrase: "mep engineering virginia beach va", at: "city-specialty" },
  "/locations/virginia/richmond/|/locations/virginia/richmond/structural-engineering/": { phrase: "structural engineering richmond va", at: "city-specialty" },
  "/locations/virginia/norfolk/|/locations/virginia/norfolk/civil-engineering/": { phrase: "civil engineering norfolk va", at: "city-specialty" },

  // ── Location city hubs: card instances (city-hub companion) ────────────
  "/locations/georgia/atlanta/|/locations/georgia/atlanta/civil-engineering/": { phrase: "civil engineering atlanta ga", at: "city-hub" },
  "/locations/georgia/savannah/|/locations/georgia/savannah/structural-engineering/": { phrase: "structural engineering savannah ga", at: "city-hub" },
  "/locations/georgia/augusta/|/locations/georgia/augusta/civil-engineering/": { phrase: "civil engineering augusta ga", at: "city-hub" },
  "/locations/florida/orlando/|/locations/florida/orlando/civil-engineering/": { phrase: "civil engineering orlando fl", at: "city-hub" },
  "/locations/florida/miami/|/locations/florida/miami/structural-engineering/": { phrase: "structural engineering miami fl", at: "city-hub" },
  "/locations/texas/dallas/|/locations/texas/dallas/mep-engineering/": { phrase: "mep engineering dallas tx", at: "city-hub" },
  "/locations/texas/houston/|/locations/texas/houston/civil-engineering/": { phrase: "civil engineering houston tx", at: "city-hub" },
  "/locations/texas/austin/|/locations/texas/austin/structural-engineering/": { phrase: "structural engineering austin tx", at: "city-hub" },
  "/locations/texas/san-antonio/|/locations/texas/san-antonio/mep-engineering/": { phrase: "mep engineering san antonio tx", at: "city-hub" },
  "/locations/west-virginia/charleston/|/locations/west-virginia/charleston/mep-engineering/": { phrase: "mep engineering charleston wv", at: "city-hub" },
  "/locations/indiana/indianapolis/|/locations/indiana/indianapolis/mep-engineering/": { phrase: "mep engineering indianapolis in", at: "city-hub" },

  // ── Location city siblings: cityServicePage other-services linkrow ─────
  "/locations/florida/orlando/structural-engineering/|/locations/florida/orlando/civil-engineering/": { phrase: "civil engineering orlando fl", at: "citysvc-sibling" },
  "/locations/florida/miami/electrical-engineering/|/locations/florida/miami/structural-engineering/": { phrase: "structural engineering miami fl", at: "citysvc-sibling" },
  "/locations/texas/dallas/structural-engineering/|/locations/texas/dallas/mep-engineering/": { phrase: "mep engineering dallas tx", at: "citysvc-sibling" },
  "/locations/texas/houston/structural-engineering/|/locations/texas/houston/civil-engineering/": { phrase: "civil engineering houston tx", at: "citysvc-sibling" },
  "/locations/texas/austin/civil-engineering/|/locations/texas/austin/structural-engineering/": { phrase: "structural engineering austin tx", at: "citysvc-sibling" },
  "/locations/texas/san-antonio/structural-engineering/|/locations/texas/san-antonio/mep-engineering/": { phrase: "mep engineering san antonio tx", at: "citysvc-sibling" },
  "/locations/west-virginia/charleston/structural-engineering/|/locations/west-virginia/charleston/mep-engineering/": { phrase: "mep engineering charleston wv", at: "citysvc-sibling" },
  "/locations/indiana/indianapolis/energy-code-compliance/|/locations/indiana/indianapolis/mep-engineering/": { phrase: "mep engineering indianapolis in", at: "citysvc-sibling" },

  // ── Location city siblings: batch2ServicePage local service linkrow ───
  "/locations/georgia/atlanta/structural-engineering/|/locations/georgia/atlanta/civil-engineering/": { phrase: "civil engineering atlanta ga", at: "b2-sibling" },
  "/locations/georgia/savannah/civil-engineering/|/locations/georgia/savannah/structural-engineering/": { phrase: "structural engineering savannah ga", at: "b2-sibling" },
  "/locations/georgia/augusta/structural-engineering/|/locations/georgia/augusta/civil-engineering/": { phrase: "civil engineering augusta ga", at: "b2-sibling" },

  // ── Location city siblings: LSP related-services linkrow ───────────────
  "/locations/florida/jacksonville/civil-engineering/|/locations/florida/jacksonville/structural-engineering/": { phrase: "structural engineering jacksonville fl", at: "lsp-related" },
  "/locations/florida/tampa/structural-engineering/|/locations/florida/tampa/mep-engineering/": { phrase: "mep engineering tampa fl", at: "lsp-related" },
  "/locations/virginia/virginia-beach/structural-engineering/|/locations/virginia/virginia-beach/mep-engineering/": { phrase: "mep engineering virginia beach va", at: "lsp-related" },
  "/locations/virginia/richmond/civil-engineering/|/locations/virginia/richmond/structural-engineering/": { phrase: "structural engineering richmond va", at: "lsp-related" },
  "/locations/virginia/norfolk/structural-engineering/|/locations/virginia/norfolk/civil-engineering/": { phrase: "civil engineering norfolk va", at: "lsp-related" },
};

/**
 * State-hub ADD rows (census class MISSING): the hub renders no link to the
 * target at all, so there is no composed anchor to override. These entries
 * append an exact-phrase anchor into the state hub's priority-markets
 * linkrow (the hub's grid composition). Keyed by state-hub source route.
 */
export const ANCHOR_HUB_ADDS: Record<string, Array<{ target: string; phrase: string }>> = {
  "/locations/florida/": [
    { target: "/locations/florida/orlando/civil-engineering/", phrase: "civil engineering orlando fl" },
    { target: "/locations/florida/miami/structural-engineering/", phrase: "structural engineering miami fl" },
  ],
  "/locations/texas/": [
    { target: "/locations/texas/houston/civil-engineering/", phrase: "civil engineering houston tx" },
    { target: "/locations/texas/san-antonio/mep-engineering/", phrase: "mep engineering san antonio tx" },
  ],
  "/locations/west-virginia/": [
    { target: "/locations/west-virginia/charleston/mep-engineering/", phrase: "mep engineering charleston wv" },
  ],
};

/** The renderer's consultation: returns the prescribed phrase when an entry
 * exists for (source, target) AND this composition point is its designated
 * instance; otherwise returns the composed default untouched. */
export function anchorText(
  sourceRoute: string,
  targetRoute: string,
  at: string,
  composedDefault: string,
): string {
  const entry = ANCHOR_OVERRIDES[`${sourceRoute}|${targetRoute}`];
  return entry && entry.at === at ? entry.phrase : composedDefault;
}

/** Companion exact-phrase anchor section for card sources (metro-hub /
 * city-hub entries). Emits zero bytes when the source has no companion
 * entry — the whitespace law every Apex gate obeys. */
export function anchorCompanion(sourceRoute: string, at: string): string {
  for (const [key, entry] of Object.entries(ANCHOR_OVERRIDES)) {
    if (entry.at !== at) continue;
    const sep = key.indexOf("|");
    if (key.slice(0, sep) !== sourceRoute) continue;
    const target = key.slice(sep + 1);
    const heading = at === "metro-hub" ? "A Companion <em>Metro Guide</em>" : "A Companion <em>Guide</em>";
    return `<section class="block"><div class="container"><h2>${heading}</h2><div class="prose"><p>Companion guide for this market: <a href="${target}">${entry.phrase}</a> — coordinated, PE-stamped engineering documentation prepared from the records you provide, with scope and price confirmed in writing before design starts.</p></div></div></section>`;
  }
  return "";
}

/** ADD-row anchors for a state hub, concatenated; "" when the hub has no
 * ADD rows (zero bytes on a miss). */
export function anchorHubAdds(sourceRoute: string): string {
  const adds = ANCHOR_HUB_ADDS[sourceRoute];
  if (!adds) return "";
  return adds.map((add) => `<a href="${add.target}">${add.phrase}</a>`).join("");
}
