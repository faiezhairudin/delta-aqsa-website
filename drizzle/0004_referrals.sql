ALTER TABLE `members` ADD `ref_code` text;--> statement-breakpoint
ALTER TABLE `members` ADD `referred_by` integer;--> statement-breakpoint
ALTER TABLE `members` ADD `ref_visits` integer DEFAULT 0 NOT NULL;--> statement-breakpoint
UPDATE `members` SET `ref_code` = upper(hex(randomblob(4))) WHERE `ref_code` IS NULL;--> statement-breakpoint
CREATE UNIQUE INDEX `members_ref_code_unique` ON `members` (`ref_code`);
