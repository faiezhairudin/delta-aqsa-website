/**
 * Bacaan dalam solat mengikut turutan gerakan, dengan maksud Bahasa Melayu.
 *
 * - Al-Fatihah: teks Uthmani, terjemahan Tafsir Pimpinan Ar-Rahman (Abdullah Basmeih).
 * - Bacaan lain: lafaz yang biasa diamalkan di Malaysia (mazhab Syafi'i), disemak dengan teks hadis yang dinyatakan.
 *   Maksudnya ialah terjemahan ringkas, bukan petikan terjemahan rasmi.
 * - Kotak "Tahukah anda" hanya guna Sahih al-Bukhari dan Sahih Muslim (maksud hadis).
 */
export type Pose = 'takbir' | 'qiam' | 'rukuk' | 'iktidal' | 'sujud' | 'duduk' | 'tahiyat' | 'salam';

export type Baris = {
  arab: string;
  rumi: string;
  maksud: string;
  /** Jawapan Allah bagi ayat ini (hadis qudsi, Muslim no. 395). */
  jawapan?: string;
};

export type LangkahSolat = {
  id: string;
  nama: string;
  pose: Pose;
  /** Inti bacaan dalam satu ayat pendek. */
  inti: string;
  ulang?: string;
  /** Frasa pendek: papar Arab dan maksud sebelah-menyebelah. */
  ringkas?: boolean;
  bacaan: Baris[];
  sumber: string;
  tahukah?: { teks: string; sumber: string };
};

export const LANGKAH_SOLAT: LangkahSolat[] = [
  {
    id: 'takbir',
    nama: 'Takbir',
    pose: 'takbir',
    inti: 'Allah lebih besar daripada segala-galanya.',
    bacaan: [{ arab: 'اللَّهُ أَكْبَرُ', rumi: 'Allahu akbar', maksud: 'Allah Maha Besar.' }],
    sumber: 'Hadis riwayat al-Bukhari, no. 789',
    tahukah: {
      teks: 'Takbir bukan di permulaan sahaja. Nabi ﷺ bertakbir ketika mula berdiri solat, ketika hendak rukuk, ketika turun sujud dan ketika bangkit daripadanya.',
      sumber: 'Hadis riwayat al-Bukhari, no. 789',
    },
  },
  {
    id: 'iftitah',
    nama: 'Iftitah',
    pose: 'qiam',
    inti: 'Solatku, hidupku dan matiku hanya untuk Allah.',
    bacaan: [
      {
        arab: 'اللَّهُ أَكْبَرُ كَبِيرًا، وَالْحَمْدُ لِلَّهِ كَثِيرًا، وَسُبْحَانَ اللَّهِ بُكْرَةً وَأَصِيلًا',
        rumi: 'Allahu akbar kabira, walhamdulillahi kathira, wa subhanallahi bukratan wa asila',
        maksud: 'Allah Maha Besar sebesar-besarnya, segala puji yang banyak bagi Allah, dan Maha Suci Allah pada waktu pagi dan petang.',
      },
      {
        arab: 'وَجَّهْتُ وَجْهِيَ لِلَّذِي فَطَرَ السَّمَاوَاتِ وَالْأَرْضَ حَنِيفًا مُسْلِمًا وَمَا أَنَا مِنَ الْمُشْرِكِينَ',
        rumi: 'Wajjahtu wajhiya lillazi fataras samawati wal-ardha hanifan musliman wa ma ana minal musyrikin',
        maksud: 'Aku hadapkan wajahku kepada Tuhan yang menciptakan langit dan bumi, dengan lurus dan berserah diri, dan aku bukan daripada golongan orang musyrik.',
      },
      {
        arab: 'إِنَّ صَلَاتِي وَنُسُكِي وَمَحْيَايَ وَمَمَاتِي لِلَّهِ رَبِّ الْعَالَمِينَ',
        rumi: "Inna solati wa nusuki wa mahyaya wa mamati lillahi rabbil 'alamin",
        maksud: 'Sesungguhnya solatku, ibadahku, hidupku dan matiku hanya untuk Allah, Tuhan sekalian alam.',
      },
      {
        arab: 'لَا شَرِيكَ لَهُ وَبِذَلِكَ أُمِرْتُ وَأَنَا مِنَ الْمُسْلِمِينَ',
        rumi: 'La syarika lahu wa bizalika umirtu wa ana minal muslimin',
        maksud: 'Tiada sekutu bagi-Nya. Dengan itulah aku diperintahkan, dan aku daripada golongan orang Islam.',
      },
    ],
    sumber: 'Gabungan hadis riwayat Muslim, no. 601 dan 771',
    tahukah: {
      teks: 'Seorang sahabat membaca baris pertama doa ini di belakang Nabi ﷺ. Baginda bersabda bahawa pintu-pintu langit dibuka untuk kalimah itu.',
      sumber: 'Hadis riwayat Muslim, no. 601',
    },
  },
  {
    id: 'fatihah',
    nama: 'Al-Fatihah',
    pose: 'qiam',
    inti: 'Kita memuji Allah, lalu meminta jalan yang lurus.',
    bacaan: [
      {
        arab: 'بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ',
        rumi: 'Bismillahir rahmanir rahim',
        maksud: 'Dengan nama Allah, Yang Maha Pemurah, lagi Maha Mengasihani.',
      },
      {
        arab: 'ٱلۡحَمۡدُ لِلَّهِ رَبِّ ٱلۡعَٰلَمِينَ',
        rumi: "Alhamdulillahi rabbil 'alamin",
        maksud: 'Segala puji tertentu bagi Allah, Tuhan yang memelihara dan mentadbirkan sekalian alam.',
        jawapan: 'HambaKu telah memujiKu.',
      },
      {
        arab: 'ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ',
        rumi: 'Ar-rahmanir rahim',
        maksud: 'Yang Maha Pemurah, lagi Maha Mengasihani.',
        jawapan: 'HambaKu telah menyanjungKu.',
      },
      {
        arab: 'مَٰلِكِ يَوۡمِ ٱلدِّينِ',
        rumi: 'Maliki yaumid din',
        maksud: 'Yang Menguasai pemerintahan hari Pembalasan (hari Akhirat).',
        jawapan: 'HambaKu telah memuliakanKu.',
      },
      {
        arab: 'إِيَّاكَ نَعۡبُدُ وَإِيَّاكَ نَسۡتَعِينُ',
        rumi: "Iyyaka na'budu wa iyyaka nasta'in",
        maksud: 'Engkaulah sahaja (Ya Allah) Yang Kami sembah, dan kepada Engkaulah sahaja kami memohon pertolongan.',
        jawapan: 'Ini antara Aku dengan hambaKu, dan bagi hambaKu apa yang dia minta.',
      },
      {
        arab: 'ٱهۡدِنَا ٱلصِّرَٰطَ ٱلۡمُسۡتَقِيمَ',
        rumi: 'Ihdinas siratal mustaqim',
        maksud: 'Tunjukilah kami jalan yang lurus.',
      },
      {
        arab: 'صِرَٰطَ ٱلَّذِينَ أَنۡعَمۡتَ عَلَيۡهِمۡ غَيۡرِ ٱلۡمَغۡضُوبِ عَلَيۡهِمۡ وَلَا ٱلضَّآلِّينَ',
        rumi: "Siratal lazina an'amta 'alaihim, ghairil maghdubi 'alaihim wa lad dhallin",
        maksud:
          'Iaitu jalan orang-orang yang Engkau telah kurniakan nikmat kepada mereka, bukan (jalan) orang-orang yang Engkau telah murkai, dan bukan pula (jalan) orang-orang yang sesat.',
        jawapan: 'Ini untuk hambaKu, dan bagi hambaKu apa yang dia minta.',
      },
    ],
    sumber: 'Surah al-Fatihah, 1:1-7. Terjemahan: Tafsir Pimpinan Ar-Rahman',
    tahukah: {
      teks: 'Dalam hadis qudsi, Allah menjawab bacaan Al-Fatihah hambaNya. Jawapan itu ditulis di bawah ayatnya.',
      sumber: 'Hadis riwayat Muslim, no. 395',
    },
  },
  {
    id: 'rukuk',
    nama: 'Rukuk',
    pose: 'rukuk',
    inti: 'Tunduk mengagungkan Allah Yang Maha Agung.',
    ulang: 'Dibaca 3 kali',
    bacaan: [
      {
        arab: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ وَبِحَمْدِهِ',
        rumi: "Subhana rabbiyal 'azimi wa bihamdih",
        maksud: 'Maha Suci Tuhanku Yang Maha Agung, dan dengan memuji-Nya.',
      },
    ],
    sumber: 'Hadis riwayat Muslim, no. 772; tambahan “wa bihamdih” riwayat Abu Daud, no. 870',
    tahukah: {
      teks: 'Nabi ﷺ berpesan: ketika rukuk, agungkanlah Tuhan. Ketika sujud, bersungguh-sungguhlah berdoa.',
      sumber: 'Hadis riwayat Muslim, no. 479',
    },
  },
  {
    id: 'iktidal',
    nama: 'Iktidal',
    pose: 'iktidal',
    inti: 'Allah mendengar setiap pujian kita.',
    bacaan: [
      {
        arab: 'سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ',
        rumi: "Sami'allahu liman hamidah",
        maksud: 'Allah mendengar sesiapa yang memuji-Nya.',
      },
      {
        arab: 'رَبَّنَا وَلَكَ الْحَمْدُ',
        rumi: 'Rabbana wa lakal hamd',
        maksud: 'Wahai Tuhan kami, bagi-Mu segala pujian.',
      },
    ],
    sumber: 'Hadis riwayat al-Bukhari, no. 789 dan 799',
    tahukah: {
      teks: 'Seorang sahabat menyambung “hamdan kathiran tayyiban mubarakan fih” (pujian yang banyak, baik dan diberkati). Nabi ﷺ melihat lebih tiga puluh malaikat berebut-rebut untuk mencatatnya dahulu.',
      sumber: 'Hadis riwayat al-Bukhari, no. 799',
    },
  },
  {
    id: 'sujud',
    nama: 'Sujud',
    pose: 'sujud',
    inti: 'Saat kita paling hampir dengan Allah.',
    ulang: 'Dibaca 3 kali',
    bacaan: [
      {
        arab: 'سُبْحَانَ رَبِّيَ الْأَعْلَى وَبِحَمْدِهِ',
        rumi: "Subhana rabbiyal a'la wa bihamdih",
        maksud: 'Maha Suci Tuhanku Yang Maha Tinggi, dan dengan memuji-Nya.',
      },
    ],
    sumber: 'Hadis riwayat Muslim, no. 772; tambahan “wa bihamdih” riwayat Abu Daud, no. 870',
    tahukah: {
      teks: 'Saat paling hampir seorang hamba dengan Tuhannya ialah ketika dia sujud, maka perbanyakkanlah doa.',
      sumber: 'Hadis riwayat Muslim, no. 482',
    },
  },
  {
    id: 'duduk',
    nama: 'Duduk antara dua sujud',
    pose: 'duduk',
    inti: 'Lapan permintaan dalam satu doa pendek.',
    ringkas: true,
    bacaan: [
      { arab: 'رَبِّ اغْفِرْ لِي', rumi: 'Rabbighfir li', maksud: 'Wahai Tuhanku, ampunkanlah aku,' },
      { arab: 'وَارْحَمْنِي', rumi: 'warhamni', maksud: 'rahmatilah aku,' },
      { arab: 'وَاجْبُرْنِي', rumi: 'wajburni', maksud: 'cukupkanlah kekuranganku,' },
      { arab: 'وَارْفَعْنِي', rumi: "warfa'ni", maksud: 'angkatlah darjatku,' },
      { arab: 'وَارْزُقْنِي', rumi: 'warzuqni', maksud: 'berilah aku rezeki,' },
      { arab: 'وَاهْدِنِي', rumi: 'wahdini', maksud: 'berilah aku petunjuk,' },
      { arab: 'وَعَافِنِي', rumi: "wa 'afini", maksud: 'sihat dan sejahterakanlah aku,' },
      { arab: 'وَاعْفُ عَنِّي', rumi: "wa'fu 'anni", maksud: 'dan maafkanlah aku.' },
    ],
    sumber: 'Gabungan riwayat Abu Daud, no. 850, al-Tirmizi, no. 284, Ibn Majah, no. 898 dan athar yang disebut Pejabat Mufti Wilayah Persekutuan (Al-Kafi 1102)',
    tahukah: {
      teks: 'Tentang doa memohon ampun, rahmat, kesejahteraan dan rezeki, Nabi ﷺ bersabda bahawa kalimah-kalimah itu menghimpunkan dunia dan akhirat untuk kamu.',
      sumber: 'Hadis riwayat Muslim, no. 2697',
    },
  },
  {
    id: 'tahiyat',
    nama: 'Tahiyat akhir',
    pose: 'tahiyat',
    inti: 'Salam untuk Nabi, untuk kita dan semua hamba yang soleh.',
    bacaan: [
      {
        arab: 'التَّحِيَّاتُ الْمُبَارَكَاتُ الصَّلَوَاتُ الطَّيِّبَاتُ لِلَّهِ',
        rumi: 'Attahiyyatul mubarakatus solawatut tayyibatu lillah',
        maksud: 'Segala penghormatan yang berkat, serta segala solat dan kebaikan, adalah bagi Allah.',
      },
      {
        arab: 'السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ',
        rumi: "Assalamu 'alaika ayyuhan nabiyyu wa rahmatullahi wa barakatuh",
        maksud: 'Salam sejahtera ke atasmu wahai Nabi, serta rahmat Allah dan keberkatan-Nya.',
      },
      {
        arab: 'السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللَّهِ الصَّالِحِينَ',
        rumi: "Assalamu 'alaina wa 'ala 'ibadillahis solihin",
        maksud: 'Salam sejahtera ke atas kami dan ke atas hamba-hamba Allah yang soleh.',
      },
      {
        arab: 'أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا رَسُولُ اللَّهِ',
        rumi: 'Asyhadu alla ilaha illallah wa asyhadu anna Muhammadar rasulullah',
        maksud: 'Aku bersaksi bahawa tiada Tuhan melainkan Allah, dan aku bersaksi bahawa Muhammad itu pesuruh Allah.',
      },
      {
        arab: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ',
        rumi: "Allahumma solli 'ala Muhammad wa 'ala ali Muhammad, kama sollaita 'ala Ibrahim wa 'ala ali Ibrahim",
        maksud: 'Ya Allah, limpahkanlah selawat ke atas Muhammad dan keluarga Muhammad, sebagaimana Engkau melimpahkannya ke atas Ibrahim dan keluarga Ibrahim.',
      },
      {
        arab: 'وَبَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ فِي الْعَالَمِينَ إِنَّكَ حَمِيدٌ مَجِيدٌ',
        rumi: "Wa barik 'ala Muhammad wa 'ala ali Muhammad, kama barakta 'ala Ibrahim wa 'ala ali Ibrahim, fil 'alamina innaka hamidum majid",
        maksud:
          'Berkatilah Muhammad dan keluarga Muhammad, sebagaimana Engkau memberkati Ibrahim dan keluarga Ibrahim. Di seluruh alam, sesungguhnya Engkau Maha Terpuji lagi Maha Mulia.',
      },
    ],
    sumber: 'Hadis riwayat Muslim, no. 403 (tahiyat); gabungan al-Bukhari, no. 3370 dan Muslim, no. 405 (selawat)',
    tahukah: {
      teks: 'Bila kita membaca salam ke atas hamba-hamba Allah yang soleh, salam itu sampai kepada setiap hamba yang soleh di langit dan di bumi.',
      sumber: 'Hadis riwayat al-Bukhari, no. 831',
    },
  },
  {
    id: 'salam',
    nama: 'Salam',
    pose: 'salam',
    inti: 'Solat ditutup dengan doa kesejahteraan.',
    ulang: 'Ke kanan, kemudian ke kiri',
    bacaan: [
      {
        arab: 'السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ',
        rumi: "Assalamu 'alaikum wa rahmatullah",
        maksud: 'Salam sejahtera ke atas kamu serta rahmat Allah.',
      },
    ],
    sumber: 'Hadis riwayat Abu Daud, no. 996',
    tahukah: {
      teks: 'Nabi ﷺ memberi salam ke kanan dan ke kiri sehingga sahabat di belakang dapat melihat putih pipi baginda.',
      sumber: 'Hadis riwayat Muslim, no. 582',
    },
  },
];
