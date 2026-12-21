CREATE TABLE `surau_kariah` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`list_no` integer,
	`name` text NOT NULL,
	`phone` text,
	`phone_alt` text,
	`phone_raw` text DEFAULT '' NOT NULL,
	`note` text DEFAULT '' NOT NULL,
	`source` text DEFAULT '' NOT NULL,
	`created_at` text NOT NULL
);
