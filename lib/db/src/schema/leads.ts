import { pgTable, text, serial, timestamp, integer, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const leadsTable = pgTable("leads", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email"),
  company: text("company"),
  phone: text("phone"),
  projectType: text("project_type"),
  services: text("services"),
  projectLocation: text("project_location"),
  whenNeeded: text("when_needed"),
  message: text("message").notNull(),
  source: text("source"),
  medium: text("medium"),
  campaign: text("campaign"),
  landingPath: text("landing_path"),
  referrer: text("referrer"),
  gclid: text("gclid"),
  sourceLandingUrl: text("source_landing_url"),
  sourceReferrer: text("source_referrer"),
  sourceUtm: jsonb("source_utm").$type<Record<string, string>>(),
  submitPageUrl: text("submit_page_url"),
  sourceChannel: text("source_channel"),
  referralPartnerId: integer("referral_partner_id"),
  status: text("status").notNull().default("new"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertLeadSchema = createInsertSchema(leadsTable).omit({
  id: true,
  createdAt: true,
  status: true,
});
export type InsertLead = z.infer<typeof insertLeadSchema>;
export type Lead = typeof leadsTable.$inferSelect;
