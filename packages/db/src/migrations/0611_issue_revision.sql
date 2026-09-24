-- paperclip:migration-compat online_compatible: Fork deployments applied this as 0375 before this release (recorded under its pre-header hash in client.ts), so the previous release already runs against it; on a fresh database every statement is idempotent and the trigger only bumps the new column.
ALTER TABLE "issues" ADD COLUMN IF NOT EXISTS "revision" bigint DEFAULT 0 NOT NULL;--> statement-breakpoint
CREATE OR REPLACE FUNCTION paperclip_bump_issue_revision()
RETURNS trigger AS $$
BEGIN
	NEW."revision" := OLD."revision" + 1;
	RETURN NEW;
END;
$$ LANGUAGE plpgsql;--> statement-breakpoint
DROP TRIGGER IF EXISTS paperclip_issue_revision_trigger ON "issues";--> statement-breakpoint
CREATE TRIGGER paperclip_issue_revision_trigger
BEFORE UPDATE ON "issues"
FOR EACH ROW EXECUTE FUNCTION paperclip_bump_issue_revision();
