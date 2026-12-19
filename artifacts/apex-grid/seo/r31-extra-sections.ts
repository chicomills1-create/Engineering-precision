// R31 Phase 2 pilot — raw-HTML extra sections for renderers that lack an
// extra-sections mechanism. Values are inserted UNESCAPED into the page body,
// so each value must be complete, valid HTML (prose sections, may contain
// <a href> links). Keys are route keys per renderer (see generate.ts call
// sites). All maps ship EMPTY: output is byte-identical until a pilot arm
// fills an entry.
export const R31_STATE_SECTIONS: Record<string, string> = {};
export const R31_CITY_SECTIONS: Record<string, string> = {};
export const R31_CITY_SERVICE_SECTIONS: Record<string, string> = {};
export const R31_CITYLITE_SECTIONS: Record<string, string> = {};
export const R31_EXPANSION_STATE_SECTIONS: Record<string, string> = {};
export const R31_LOCATION_SERVICE_SECTIONS: Record<string, string> = {};
export const R31_DISCIPLINE_SECTIONS: Record<string, string> = {};
