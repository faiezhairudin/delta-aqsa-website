CREATE TABLE `open_classes` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`title` text NOT NULL,
	`details` text DEFAULT '' NOT NULL,
	`slots` text NOT NULL,
	`note` text DEFAULT '' NOT NULL,
	`published` integer DEFAULT 1 NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`created_at` text NOT NULL
);
--> statement-breakpoint
INSERT INTO `open_classes` (`title`, `details`, `slots`, `note`, `published`, `sort_order`, `created_at`) VALUES
('Hafazan Al-Quran',
 'Menghafal surah-surah daripada juzu'' 30 dan surah-surah pilihan' || char(10) || 'Dibimbing oleh guru hafazan berpengalaman' || char(10) || 'Kekerapan pengajian dua minggu sekali' || char(10) || 'Mesra komuniti',
 'Ahad 9.00 - 11.00 pagi · Kumpulan lelaki (guru lelaki)' || char(10) || 'Ahad 11.00 pagi - 1.00 tengah hari · Kanak-kanak (guru lelaki)' || char(10) || 'Ahad 9.00 - 11.00 pagi · Kumpulan wanita (guru perempuan)' || char(10) || 'Ahad 11.00 pagi - 1.00 tengah hari · Kanak-kanak (guru perempuan)',
 'Pengajian PERCUMA', 1, 0, '2026-12-21T00:00:00.000Z'),
('Tashih & Tahsin Al-Quran',
 'Asas mengaji Al-Quran bermula dengan iqra''' || char(10) || 'Memperbaiki bacaan Al-Quran' || char(10) || 'Kekerapan pengajian seminggu sekali',
 'Ahad 9.00 - 11.00 pagi · Kumpulan wanita' || char(10) || 'Isnin 8.00 - 10.00 malam · Kumpulan wanita & kanak-kanak',
 'Pengajian PERCUMA', 1, 1, '2026-12-21T00:00:00.000Z');
