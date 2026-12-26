/**
 * Amalan bagi setiap waktu: satu ayat Al-Quran atau hadis sahih untuk notifikasi azan dan tahajud.
 * Dikongsi oleh pelayan (isi notifikasi push) dan pelayar (kad di halaman waktu solat).
 *
 * - Setiap waktu ada 7 amalan, bertukar setiap hari dan berulang selepas 7 hari.
 * - Terjemahan ayat: Tafsir Pimpinan Ar-Rahman (Abdullah Basmeih), dipetik tanpa diubah.
 * - Hadis: hanya Sahih al-Bukhari dan Sahih Muslim. Terjemahan ringkas (maksud hadis), bukan teks penuh.
 */
import type { PrayerKey } from './solat';

export type WaktuAmalan = Exclude<PrayerKey, 'syuruk'> | 'tahajud';
export type Amalan = { teks: string; arab?: string; sumber: string };

const AMALAN: Record<WaktuAmalan, Amalan[]> = {
  subuh: [
    {
      teks: 'Dua rakaat (sunat) fajar lebih baik daripada dunia dan segala isinya.',
      sumber: 'Hadis riwayat Muslim, no. 725',
    },
    {
      teks: 'Sesiapa menunaikan solat pada dua waktu yang sejuk (Subuh dan Asar), dia akan masuk syurga.',
      sumber: 'Hadis riwayat al-Bukhari, no. 574',
    },
    {
      teks: '(Setelah kamu mengetahui yang demikian) maka bertasbihlah kepada Allah semasa kamu berada pada waktu malam dan semasa kamu berada pada waktu subuh.',
      arab: 'فَسُبۡحَٰنَ ٱللَّهِ حِينَ تُمۡسُونَ وَحِينَ تُصۡبِحُونَ',
      sumber: 'Surah ar-Rum, 30:17',
    },
    {
      teks: 'Sesiapa menunaikan solat Subuh, dia berada dalam jaminan (perlindungan) Allah.',
      sumber: 'Hadis riwayat Muslim, no. 657',
    },
    {
      teks: 'Sesiapa membaca “Subhanallahi wa bihamdih” seratus kali sehari, dihapuskan dosa-dosanya walaupun sebanyak buih di lautan.',
      sumber: 'Hadis riwayat al-Bukhari, no. 6405',
    },
    {
      teks: 'Wahai orang-orang yang beriman, (untuk bersyukur kepada Allah) ingatlah serta sebutlah nama Allah dengan ingatan serta sebutan yang sebanyak-banyaknya.',
      arab: 'يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُواْ ٱذۡكُرُواْ ٱللَّهَ ذِكۡرٗا كَثِيرٗا',
      sumber: 'Surah al-Ahzab, 33:41',
    },
    {
      teks: 'Oleh itu ingatlah kamu kepadaKu (dengan mematuhi hukum dan undang-undangKu), supaya Aku membalas kamu dengan kebaikan; dan bersyukurlah kamu kepadaKu dan janganlah kamu kufur (akan nikmatKu).',
      arab: 'فَٱذۡكُرُونِيٓ أَذۡكُرۡكُمۡ وَٱشۡكُرُواْ لِي وَلَا تَكۡفُرُونِ',
      sumber: 'Surah al-Baqarah, 2:152',
    },
  ],
  zohor: [
    {
      teks: 'Solat lima waktu ibarat sungai di depan pintu rumah: sesiapa mandi di dalamnya lima kali sehari, tiada lagi kotoran yang tinggal. Begitulah Allah menghapuskan dosa dengan solat.',
      sumber: 'Hadis riwayat al-Bukhari, no. 528',
    },
    {
      teks: 'Wahai sekalian orang-orang yang beriman! Mintalah pertolongan (untuk menghadapi susah payah dalam menyempurnakan sesuatu perintah Tuhan) dengan bersabar dan dengan (mengerjakan) sembahyang; kerana sesungguhnya Allah menyertai (menolong) orang-orang yang sabar.',
      arab: 'يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُواْ ٱسۡتَعِينُواْ بِٱلصَّبۡرِ وَٱلصَّلَوٰةِۚ إِنَّ ٱللَّهَ مَعَ ٱلصَّـٰبِرِينَ',
      sumber: 'Surah al-Baqarah, 2:153',
    },
    {
      teks: 'Selepas setiap solat, bertasbih 33 kali, bertahmid 33 kali dan bertakbir 33 kali, lalu cukupkan seratus dengan “La ilaha illallahu wahdahu la syarika lah…”: diampunkan dosanya walaupun sebanyak buih di lautan.',
      sumber: 'Hadis riwayat Muslim, no. 597',
    },
    {
      teks: 'Serta pujilah Allah yang berhak menerima segala puji (dari sekalian makhlukNya) di langit dan di bumi, dan juga (bertasbihlah kepadaNya serta pujilah Dia) pada waktu petang dan semasa kamu berada pada waktu zuhur.',
      arab: 'وَلَهُ ٱلۡحَمۡدُ فِي ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضِ وَعَشِيّٗا وَحِينَ تُظۡهِرُونَ',
      sumber: 'Surah ar-Rum, 30:18',
    },
    {
      teks: 'Saat paling hampir seorang hamba dengan Tuhannya ialah ketika dia sujud, maka perbanyakkanlah doa.',
      sumber: 'Hadis riwayat Muslim, no. 482',
    },
    {
      teks: 'Ingatlah akan Allah banyak-banyak (dalam segala keadaan), supaya kamu berjaya (di dunia dan di akhirat).',
      arab: 'وَٱذۡكُرُواْ ٱللَّهَ كَثِيرٗا لَّعَلَّكُمۡ تُفۡلِحُونَ',
      sumber: 'Surah al-Jumu\'ah, 62:10',
    },
    {
      teks: 'Sebaik-baik kamu ialah orang yang mempelajari Al-Quran dan mengajarkannya.',
      sumber: 'Hadis riwayat al-Bukhari, no. 5027',
    },
  ],
  asar: [
    {
      teks: 'Peliharalah kamu (kerjakanlah dengan tetap dan sempurna pada waktunya) segala sembahyang fardu, khasnya sembahyang Wusta (sembahyang Asar), dan berdirilah kerana Allah (dalam sembahyang kamu) dengan taat dan khusyuk.',
      arab: 'حَٰفِظُواْ عَلَى ٱلصَّلَوَٰتِ وَٱلصَّلَوٰةِ ٱلۡوُسۡطَىٰ وَقُومُواْ لِلَّهِ قَٰنِتِينَ',
      sumber: 'Surah al-Baqarah, 2:238',
    },
    {
      teks: 'Sesiapa terlepas solat Asar, seolah-olah dia kehilangan keluarga dan hartanya.',
      sumber: 'Hadis riwayat al-Bukhari, no. 552',
    },
    {
      teks: 'Malaikat malam dan malaikat siang silih berganti bersama kamu, dan mereka berkumpul pada waktu solat Subuh dan solat Asar.',
      sumber: 'Hadis riwayat al-Bukhari, no. 555',
    },
    {
      teks: 'Oleh itu bersabarlah (wahai Muhammad) akan apa yang dikatakan oleh mereka (yang menentangmu itu), dan bertasbihlah sambil memuji Tuhanmu (terutama) sebelum terbit matahari dan sebelum matahari terbenam.',
      arab: 'فَٱصۡبِرۡ عَلَىٰ مَا يَقُولُونَ وَسَبِّحۡ بِحَمۡدِ رَبِّكَ قَبۡلَ طُلُوعِ ٱلشَّمۡسِ وَقَبۡلَ ٱلۡغُرُوبِ',
      sumber: 'Surah Qaf, 50:39',
    },
    {
      teks: 'Amalan yang paling disukai Allah ialah yang paling berterusan, walaupun sedikit.',
      sumber: 'Hadis riwayat al-Bukhari, no. 6464',
    },
    {
      teks: 'Apabila seseorang meninggal dunia, terputuslah amalannya kecuali tiga: sedekah jariah, ilmu yang dimanfaatkan, atau anak soleh yang mendoakannya.',
      sumber: 'Hadis riwayat Muslim, no. 1631',
    },
    {
      teks: 'Oleh itu, maka (tetapkanlah kepercayaanmu) bahawa sesungguhnya tiap-tiap kesukaran disertai kemudahan.',
      arab: 'فَإِنَّ مَعَ ٱلۡعُسۡرِ يُسۡرًا',
      sumber: 'Surah asy-Syarh, 94:5',
    },
  ],
  maghrib: [
    {
      teks: 'Sesungguhnya Allah dan malaikatNya berselawat (memberi segala penghormatan dan kebaikan) kepada Nabi (Muhammad s.a.w); wahai orang-orang yang beriman berselawatlah kamu kepadanya serta ucapkanlah salam sejahtera dengan penghormatan yang sepenuhnya.',
      arab: 'إِنَّ ٱللَّهَ وَمَلَـٰٓئِكَتَهُۥ يُصَلُّونَ عَلَى ٱلنَّبِيِّۚ يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُواْ صَلُّواْ عَلَيۡهِ وَسَلِّمُواْ تَسۡلِيمًا',
      sumber: 'Surah al-Ahzab, 33:56',
    },
    {
      teks: 'Sesiapa berselawat kepadaku sekali, Allah berselawat kepadanya sepuluh kali.',
      sumber: 'Hadis riwayat Muslim, no. 408',
    },
    {
      teks: 'Dua kalimah yang ringan di lidah, berat di timbangan dan disukai Allah Yang Maha Pengasih: “Subhanallahi wa bihamdih, Subhanallahil ‘azim”.',
      sumber: 'Hadis riwayat al-Bukhari, no. 6406',
    },
    {
      teks: 'Dan sebutlah dengan lidah atau dengan hati akan nama Tuhanmu (di dalam dan di luar sembahyang), pada waktu pagi dan petang.',
      arab: 'وَٱذۡكُرِ ٱسۡمَ رَبِّكَ بُكۡرَةٗ وَأَصِيلٗا',
      sumber: 'Surah al-Insan, 76:25',
    },
    {
      teks: 'Apabila kamu mendengar muazin, ucapkanlah seperti yang dia ucapkan, kemudian berselawatlah kepadaku.',
      sumber: 'Hadis riwayat Muslim, no. 384',
    },
    {
      teks: 'Jika kamu bersyukur nescaya Aku akan tambahi nikmatKu kepada kamu.',
      arab: 'لَئِن شَكَرۡتُمۡ لَأَزِيدَنَّكُمۡۖ',
      sumber: 'Surah Ibrahim, 14:7',
    },
    {
      teks: 'Sesungguhnya setiap amalan itu bergantung pada niat, dan setiap orang mendapat apa yang dia niatkan.',
      sumber: 'Hadis riwayat al-Bukhari, no. 1',
    },
  ],
  isyak: [
    {
      teks: 'Sesiapa solat Isyak berjemaah, seolah-olah dia bangun separuh malam. Sesiapa solat Subuh berjemaah, seolah-olah dia solat sepanjang malam.',
      sumber: 'Hadis riwayat Muslim, no. 656',
    },
    {
      teks: 'Dan mereka (yang diredhai Allah itu ialah) yang tekun mengerjakan ibadat kepada Tuhan mereka pada malam hari dengan sujud dan berdiri.',
      arab: 'وَٱلَّذِينَ يَبِيتُونَ لِرَبِّهِمۡ سُجَّدٗا وَقِيَٰمٗا',
      sumber: 'Surah al-Furqan, 25:64',
    },
    {
      teks: 'Sesiapa membaca dua ayat terakhir surah al-Baqarah pada waktu malam, itu sudah mencukupi baginya.',
      sumber: 'Hadis riwayat al-Bukhari, no. 5009',
    },
    {
      teks: 'Ketahuilah dengan "zikrullah" itu, tenang tenteramlah hati manusia.',
      arab: 'أَلَا بِذِكۡرِ ٱللَّهِ تَطۡمَئِنُّ ٱلۡقُلُوبُ',
      sumber: 'Surah ar-Ra\'d, 13:28',
    },
    {
      teks: 'Solat berjemaah lebih utama daripada solat bersendirian dengan dua puluh tujuh darjat.',
      sumber: 'Hadis riwayat al-Bukhari, no. 645',
    },
    {
      teks: 'Janganlah kamu berputus asa dari rahmat Allah, kerana sesungguhnya Allah mengampunkan segala dosa.',
      arab: 'لَا تَقۡنَطُواْ مِن رَّحۡمَةِ ٱللَّهِۚ إِنَّ ٱللَّهَ يَغۡفِرُ ٱلذُّنُوبَ جَمِيعًاۚ',
      sumber: 'Surah az-Zumar, 39:53',
    },
    {
      teks: 'Kalimah yang paling disukai Allah ada empat: Subhanallah, Alhamdulillah, La ilaha illallah dan Allahu Akbar. Tidak mengapa dengan mana satu kamu mulakan.',
      sumber: 'Hadis riwayat Muslim, no. 2137',
    },
  ],
  tahajud: [
    {
      teks: 'Dan bangunlah pada sebahagian dari waktu malam serta kerjakanlah "sembahyang tahajjud" padanya, sebagai sembahyang tambahan bagimu; semoga Tuhanmu membangkit dan menempatkanmu pada hari akhirat di tempat yang terpuji.',
      arab: 'وَمِنَ ٱلَّيۡلِ فَتَهَجَّدۡ بِهِۦ نَافِلَةٗ لَّكَ عَسَىٰٓ أَن يَبۡعَثَكَ رَبُّكَ مَقَامٗا مَّحۡمُودٗا',
      sumber: 'Surah al-Isra\', 17:79',
    },
    {
      teks: 'Tuhan kita turun ke langit dunia setiap malam ketika tinggal sepertiga malam terakhir dan berfirman: “Siapa yang berdoa kepada-Ku, Aku perkenankan. Siapa yang meminta, Aku beri. Siapa yang memohon ampun, Aku ampunkan.”',
      sumber: 'Hadis riwayat al-Bukhari, no. 1145',
    },
    {
      teks: 'Sebenarnya sembahyang dan ibadat malam lebih kuat kesannya (kepada jiwa), dan lebih tetap betul bacaannya.',
      arab: 'إِنَّ نَاشِئَةَ ٱلَّيۡلِ هِيَ أَشَدُّ وَطۡـٔٗا وَأَقۡوَمُ قِيلًا',
      sumber: 'Surah al-Muzzammil, 73:6',
    },
    {
      teks: 'Solat yang paling utama selepas solat fardu ialah solat malam.',
      sumber: 'Hadis riwayat Muslim, no. 1163',
    },
    {
      teks: 'Dan pada waktu akhir malam (sebelum fajar) pula, mereka selalu beristighfar kepada Allah (memohon ampun).',
      arab: 'وَبِٱلۡأَسۡحَارِ هُمۡ يَسۡتَغۡفِرُونَ',
      sumber: 'Surah adz-Dzariyat, 51:18',
    },
    {
      teks: 'Pada waktu malam ada satu saat: tidaklah seorang Muslim meminta kebaikan dunia dan akhirat kepada Allah pada saat itu melainkan Allah memberikannya, dan itu pada setiap malam.',
      sumber: 'Hadis riwayat Muslim, no. 757',
    },
    {
      teks: 'Dan (dengan apa keadaan pun maka) pada sebahagian dari waktu malam sujudlah kepada Tuhan (dengan mengerjakan sembahyang), dan (seboleh-bolehnya) bertasbihlah memujiNya (dengan mengerjakan sembahyang Tahajjud), pada sebahagian yang panjang dari waktu malam.',
      arab: 'وَمِنَ ٱلَّيۡلِ فَٱسۡجُدۡ لَهُۥ وَسَبِّحۡهُ لَيۡلٗا طَوِيلًا',
      sumber: 'Surah al-Insan, 76:26',
    },
  ],
};

/** Amalan untuk satu waktu pada satu tarikh Malaysia (YYYY-MM-DD). */
export function amalanFor(waktu: WaktuAmalan, dateKey: string): Amalan {
  const list = AMALAN[waktu];
  const hari = Math.floor(Date.parse(`${dateKey}T00:00:00Z`) / 86_400_000);
  return list[((hari % list.length) + list.length) % list.length];
}

// ---------- Tahajud ----------

export const TAHAJUD_MASA = ['04:30', '05:00'] as const;
export type TahajudMasa = (typeof TAHAJUD_MASA)[number];
export const TAHAJUD_ISI = ['zikir', 'selawat', 'azan'] as const;
export type TahajudIsi = (typeof TAHAJUD_ISI)[number];

/** Pilihan tahajud pengguna. masa kosong = tidak mahu peringatan tahajud. */
export type TahajudPilihan = { masa: TahajudMasa | ''; isi: TahajudIsi };
export const TAHAJUD_ASAL: TahajudPilihan = { masa: '', isi: 'zikir' };

export function parseTahajud(value: unknown): TahajudPilihan | null {
  const v = value as Partial<TahajudPilihan> | null | undefined;
  if (!v || typeof v !== 'object') return null;
  if (v.masa !== '' && !TAHAJUD_MASA.includes(v.masa as TahajudMasa)) return null;
  if (!TAHAJUD_ISI.includes(v.isi as TahajudIsi)) return null;
  return { masa: v.masa as TahajudPilihan['masa'], isi: v.isi as TahajudIsi };
}

/** Bacaan yang dipaparkan bila pengguna pilih zikir atau selawat. */
export const BACAAN: Record<'zikir' | 'selawat', { rumi: string; arab: string }> = {
  zikir: {
    rumi: 'Subhanallah, walhamdulillah, wala ilaha illallah, wallahu akbar',
    arab: 'سُبْحَانَ اللهِ، وَالْحَمْدُ لِلهِ، وَلَا إِلٰهَ إِلَّا اللهُ، وَاللهُ أَكْبَرُ',
  },
  selawat: {
    rumi: 'Allahumma Solli ‘Ala Sayyidina Muhammadin ‘Abdika Wa Rasulikan-Nabiyyil Ummiyyi Wa ‘Ala Alihi Wa Sahbihi Wa Sallim Allah',
    arab: 'اللّٰهُمَّ صَلِّ عَلَى سَيِّدِنَا مُحَمَّدٍ عَبْدِكَ وَرَسُولِكَ النَّبِيِّ الْأُمِّيِّ وَعَلَى آلِهِ وَصَحْبِهِ وَسَلِّمْ، الله',
  },
};

// ---------- Isi notifikasi ----------

export type Notis = { title: string; body: string; url: string; tag: string };

const petik = (a: Amalan) => `${a.teks} (${a.sumber})`;

export const notisSolat = (waktu: Exclude<WaktuAmalan, 'tahajud'>, label: string, masa: string, dateKey: string): Notis => ({
  title: `Dah masuk waktu ${label}, ${masa}`,
  body: `Tekan untuk dengar azan.\n${petik(amalanFor(waktu, dateKey))}`,
  url: `/waktu-solat?main=${waktu}`,
  tag: 'waktu-solat',
});

export const notisTahajud = (isi: TahajudIsi, masa: string, dateKey: string): Notis => ({
  title: `Jom bangun tahajud, ${masa}`,
  body: `${isi === 'zikir' ? '' : `Tekan untuk dengar ${isi}.\n`}${isi === 'azan' ? '' : `${BACAAN[isi].rumi}.\n`}${petik(amalanFor('tahajud', dateKey))}`,
  url: `/waktu-solat?main=tahajud&isi=${isi}`,
  tag: 'tahajud',
});
