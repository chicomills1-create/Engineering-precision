import type { StampingServiceSection } from "./stamping-service-pages";

// Apex Structural Section B passages — one entry per state, appended to that state's
// /structural-stamping/ page sections by stampingServicePage() in generate.ts.
// Hand-maintained; never regenerate. Alaska has no carrier (Apex is licensed
// in 49 states + DC); the family target is 50 carriers.
export const APEX_STRUCTURAL_SECTIONB_PASSAGES: Record<string, StampingServiceSection[]> = {};
