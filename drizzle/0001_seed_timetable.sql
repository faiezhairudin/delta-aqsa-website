-- Isi awal: jadual kelas sebenar (10 Dis 2026).
INSERT INTO `subjects` (`id`, `name`, `color`, `sort_order`) VALUES ('talaqqi', 'Talaqqi Bersanad', 'emerald', 0);
--> statement-breakpoint
INSERT INTO `subjects` (`id`, `name`, `color`, `sort_order`) VALUES ('tahsin', 'Tashih & Tahsin Al-Quran', 'amber', 1);
--> statement-breakpoint
INSERT INTO `subjects` (`id`, `name`, `color`, `sort_order`) VALUES ('hafazan', 'Hafazan Al-Quran', 'sky', 2);
--> statement-breakpoint
INSERT INTO `subjects` (`id`, `name`, `color`, `sort_order`) VALUES ('arabPraAsas', 'Kursus Pra-Asas Bahasa Arab', 'rose', 3);
--> statement-breakpoint
INSERT INTO `subjects` (`id`, `name`, `color`, `sort_order`) VALUES ('arabLanjutan', 'Kursus Lanjutan Bahasa Arab', 'rose', 4);
--> statement-breakpoint
INSERT INTO `subjects` (`id`, `name`, `color`, `sort_order`) VALUES ('maknaSurah', 'Memahami & Menghayati Makna Surah Hafazan', 'violet', 5);
--> statement-breakpoint
INSERT INTO `classes` (`subject_id`, `teacher`, `day`, `start`, `end`) VALUES ('talaqqi', 'Ust Aqram', 'Isnin', '10:00', '12:00');
--> statement-breakpoint
INSERT INTO `classes` (`subject_id`, `teacher`, `day`, `start`, `end`) VALUES ('tahsin', 'Cg Norizan', 'Isnin', '14:30', '16:30');
--> statement-breakpoint
INSERT INTO `classes` (`subject_id`, `teacher`, `day`, `start`, `end`) VALUES ('talaqqi', 'Cg Hafiz', 'Isnin', '20:00', '22:30');
--> statement-breakpoint
INSERT INTO `classes` (`subject_id`, `teacher`, `day`, `start`, `end`) VALUES ('talaqqi', 'Ust Fathi', 'Isnin', '20:00', '22:30');
--> statement-breakpoint
INSERT INTO `classes` (`subject_id`, `teacher`, `day`, `start`, `end`) VALUES ('tahsin', 'Ust Atiqah', 'Isnin', '20:00', '22:30');
--> statement-breakpoint
INSERT INTO `classes` (`subject_id`, `teacher`, `day`, `start`, `end`) VALUES ('tahsin', 'Ust Wirda', 'Isnin', '20:00', '22:30');
--> statement-breakpoint
INSERT INTO `classes` (`subject_id`, `teacher`, `day`, `start`, `end`) VALUES ('talaqqi', 'Ust Fathi', 'Selasa', '10:00', '12:00');
--> statement-breakpoint
INSERT INTO `classes` (`subject_id`, `teacher`, `day`, `start`, `end`) VALUES ('arabLanjutan', 'Ust Fidak', 'Selasa', '20:00', '22:30');
--> statement-breakpoint
INSERT INTO `classes` (`subject_id`, `teacher`, `day`, `start`, `end`) VALUES ('maknaSurah', 'Ust Zainab', 'Selasa', '20:00', '22:30');
--> statement-breakpoint
INSERT INTO `classes` (`subject_id`, `teacher`, `day`, `start`, `end`) VALUES ('tahsin', 'Cg Zubir', 'Rabu', '14:00', '16:30');
--> statement-breakpoint
INSERT INTO `classes` (`subject_id`, `teacher`, `day`, `start`, `end`) VALUES ('tahsin', 'Cg Norsham', 'Rabu', '14:00', '16:30');
--> statement-breakpoint
INSERT INTO `classes` (`subject_id`, `teacher`, `day`, `start`, `end`) VALUES ('tahsin', 'Cg Hasyim', 'Rabu', '20:00', '22:30');
--> statement-breakpoint
INSERT INTO `classes` (`subject_id`, `teacher`, `day`, `start`, `end`) VALUES ('tahsin', 'Cg Abdullah', 'Rabu', '20:00', '22:30');
--> statement-breakpoint
INSERT INTO `classes` (`subject_id`, `teacher`, `day`, `start`, `end`) VALUES ('tahsin', 'Cg Radzib', 'Rabu', '20:00', '22:30');
--> statement-breakpoint
INSERT INTO `classes` (`subject_id`, `teacher`, `day`, `start`, `end`) VALUES ('tahsin', 'Cg Norizan', 'Khamis', '09:00', '12:00');
--> statement-breakpoint
INSERT INTO `classes` (`subject_id`, `teacher`, `day`, `start`, `end`) VALUES ('talaqqi', 'Ust Aqram', 'Khamis', '09:00', '12:00');
--> statement-breakpoint
INSERT INTO `classes` (`subject_id`, `teacher`, `day`, `start`, `end`) VALUES ('talaqqi', 'Ust Fathi', 'Khamis', '09:00', '12:00');
--> statement-breakpoint
INSERT INTO `classes` (`subject_id`, `teacher`, `day`, `start`, `end`) VALUES ('hafazan', 'Ust Aaisyah', 'Khamis', '09:00', '12:00');
--> statement-breakpoint
INSERT INTO `classes` (`subject_id`, `teacher`, `day`, `start`, `end`) VALUES ('hafazan', 'Ust Zulfadhli', 'Khamis', '20:00', '22:30');
--> statement-breakpoint
INSERT INTO `classes` (`subject_id`, `teacher`, `day`, `start`, `end`) VALUES ('arabPraAsas', 'Ust Rasydan', 'Sabtu', '09:00', '11:00');
--> statement-breakpoint
INSERT INTO `classes` (`subject_id`, `teacher`, `day`, `start`, `end`) VALUES ('tahsin', 'Cg Norsham', 'Ahad', '09:00', '11:00');
--> statement-breakpoint
INSERT INTO `classes` (`subject_id`, `teacher`, `day`, `start`, `end`) VALUES ('tahsin', 'Cg Puziah', 'Ahad', '09:00', '11:00');
--> statement-breakpoint
INSERT INTO `classes` (`subject_id`, `teacher`, `day`, `start`, `end`) VALUES ('talaqqi', 'Ust Aqram', 'Ahad', '09:00', '11:00');
--> statement-breakpoint
INSERT INTO `classes` (`subject_id`, `teacher`, `day`, `start`, `end`) VALUES ('hafazan', 'Ust Mun''im', 'Ahad', '09:00', '11:00');
--> statement-breakpoint
INSERT INTO `classes` (`subject_id`, `teacher`, `day`, `start`, `end`) VALUES ('hafazan', 'Ust Nadhiroh', 'Ahad', '09:00', '11:00');
--> statement-breakpoint
INSERT INTO `classes` (`subject_id`, `teacher`, `day`, `start`, `end`) VALUES ('hafazan', 'Ust Mun''im', 'Ahad', '11:00', '13:00');
--> statement-breakpoint
INSERT INTO `classes` (`subject_id`, `teacher`, `day`, `start`, `end`) VALUES ('hafazan', 'Ust Nadhiroh', 'Ahad', '11:00', '13:00');
--> statement-breakpoint
INSERT INTO `classes` (`subject_id`, `teacher`, `day`, `start`, `end`) VALUES ('tahsin', 'Cg Hasyim', 'Ahad', '20:00', '22:30');
