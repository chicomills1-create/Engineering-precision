ALTER TABLE "leads" ADD COLUMN IF NOT EXISTS "source_landing_url" text;
ALTER TABLE "leads" ADD COLUMN IF NOT EXISTS "source_referrer" text;
ALTER TABLE "leads" ADD COLUMN IF NOT EXISTS "source_utm" jsonb;
ALTER TABLE "leads" ADD COLUMN IF NOT EXISTS "submit_page_url" text;
ALTER TABLE "leads" ADD COLUMN IF NOT EXISTS "source_channel" text;
