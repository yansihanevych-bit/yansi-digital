CREATE TABLE "leads" (
	"id" text PRIMARY KEY NOT NULL,
	"type" text NOT NULL,
	"source" text,
	"locale" text,
	"name" text NOT NULL,
	"email" text,
	"phone" text,
	"telegram" text,
	"message" text,
	"budget" text,
	"day" text,
	"time" text,
	"ip" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX "leads_created_at_idx" ON "leads" USING btree ("created_at");