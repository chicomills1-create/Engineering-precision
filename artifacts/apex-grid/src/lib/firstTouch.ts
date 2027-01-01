// First-touch attribution.
//
// An inline capture script in index.html and seo/shell.ts stores the first
// landing page of the session (landing URL, referrer, gclid + UTMs) in
// sessionStorage, mirrored to a first-party session cookie, so it survives
// in-app navigation to a form page. Form submit handlers read through these
// helpers: the current page URL wins, then the stored first touch.

const STORAGE_KEY = "apex:firstTouch";

export type AttributionParam =
  | "gclid"
  | "utm_source"
  | "utm_medium"
  | "utm_campaign"
  | "utm_term"
  | "utm_content";

interface StoredFirstTouch extends Partial<Record<AttributionParam, string>> {
  landing_url?: string;
  referrer?: string;
}

function readStoredFirstTouch(): StoredFirstTouch {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (parsed && typeof parsed === "object") {
      return parsed as StoredFirstTouch;
    }
  } catch {
    // sessionStorage unavailable (private mode, storage disabled) — fall through.
  }
  return {};
}

export function getFirstTouchValue(param: AttributionParam): string | undefined {
  const fromUrl = new URLSearchParams(window.location.search).get(param);
  if (fromUrl) return fromUrl;
  return readStoredFirstTouch()[param] || undefined;
}

// ---------------------------------------------------------------------------
// R6 source attribution (Wave 6 packet R6) — the five-field schema, identical
// across Apex, Engides and Torch:
//   source_landing_url — first page of the session (first touch)
//   source_referrer    — document.referrer at landing
//   source_utm         — utm_* / gclid values present at landing, as an object
//   submit_page_url    — the page the form is submitted from
//   source_channel     — derived by ONE rule (same text in all three brands):
//     gclid present, or utm_medium in a paid class (cpc, ppc, paid,
//       paid-search, paid_search, paidsearch, sem, display, banner,
//       retargeting, paid-social, paidsocial, paid_social)  -> "paid"
//     utm_medium "email"                                    -> "email"
//     utm_medium "organic"                                  -> "organic"
//     otherwise the landing referrer's host class:
//       search-engine host                                  -> "organic"
//       any other external host                             -> "referral"
//       (a same-host referrer is not an external source and falls through)
//     utm data present but nothing above classifies it      -> "unknown"
//     no utm data and no external referrer                  -> "direct"
//   Unknown is a recorded value, never filled in by guesswork (gate W6.12).
//   No personal or sensitive data is captured — page URLs, referrer and
//   campaign parameters only.
// ---------------------------------------------------------------------------

const PAID_MEDIUMS = new Set([
  "cpc", "ppc", "paid", "paid-search", "paid_search", "paidsearch", "sem",
  "display", "banner", "retargeting", "paid-social", "paidsocial",
  "paid_social",
]);

const SEARCH_HOST_MARKERS = [
  "google.", "bing.com", "duckduckgo.com", "search.yahoo.", "ecosia.org",
  "search.brave.com", "startpage.com", "yandex.", "baidu.com", "ask.com",
  "search.aol.",
];

export function deriveSourceChannel(
  utm: Record<string, string>,
  referrer: string,
): string {
  const medium = (utm.utm_medium || "").toLowerCase();
  if (utm.gclid || PAID_MEDIUMS.has(medium)) return "paid";
  if (medium === "email") return "email";
  if (medium === "organic") return "organic";
  if (referrer) {
    try {
      const host = new URL(referrer).hostname.toLowerCase();
      if (host && host !== window.location.hostname.toLowerCase()) {
        if (SEARCH_HOST_MARKERS.some((m) => host.includes(m))) return "organic";
        return "referral";
      }
    } catch {
      // Unparseable referrer — fall through to the utm/direct rules.
    }
  }
  if (Object.keys(utm).length > 0) return "unknown";
  return "direct";
}

export interface SourceAttribution {
  sourceLandingUrl: string;
  sourceReferrer?: string;
  sourceUtm?: Record<string, string>;
  submitPageUrl: string;
  sourceChannel: string;
}

const UTM_KEYS: AttributionParam[] = [
  "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content",
  "gclid",
];

export function getSourceAttribution(): SourceAttribution {
  const stored = readStoredFirstTouch();
  const utm: Record<string, string> = {};
  for (const key of UTM_KEYS) {
    const value = getFirstTouchValue(key);
    if (value) utm[key] = value;
  }
  const referrer = typeof stored.referrer === "string" ? stored.referrer : "";
  const attribution: SourceAttribution = {
    sourceLandingUrl: (stored.landing_url || window.location.href).slice(0, 1000),
    submitPageUrl: window.location.href.slice(0, 1000),
    sourceChannel: deriveSourceChannel(utm, referrer),
  };
  if (referrer) attribution.sourceReferrer = referrer.slice(0, 1000);
  if (Object.keys(utm).length > 0) attribution.sourceUtm = utm;
  return attribution;
}
