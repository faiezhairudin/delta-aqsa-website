CREATE TABLE `photos` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`caption` text DEFAULT '' NOT NULL,
	`mime` text NOT NULL,
	`image` text NOT NULL,
	`thumb` text NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`created_at` text NOT NULL,
	`parent_consent_confirmed_at` text NOT NULL
);
