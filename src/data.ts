import { Program, ClassSchedule, Instructor, Testimonial, GalleryItem, VideoLesson } from './types';

export const INITIAL_PROGRAMS: Program[] = [
  {
    id: 'prog-1',
    title: 'Kelas Tahsin Al-Quran',
    description: 'Memperbaiki bacaan, makhraj, tajwid dan kelancaran membaca Al-Quran.',
    ageGroup: 'Remaja (13-17) & Dewasa (18+)',
    schedule: 'Setiap Sabtu atau Ahad (9.00 Pagi - 11.00 Pagi)',
    fee: 80,
    capacity: 15,
    filled: 8,
    image: 'https://images.unsplash.com/photo-1609599006353-e629f1d00f18?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'prog-2',
    title: 'Kelas Asas Al-Quran',
    description: 'Untuk pelajar yang baru bermula mengenal huruf, baris dan bacaan asas menggunakan kaedah pantas & sistematik.',
    ageGroup: 'Kanak-kanak (6-12) & Dewasa',
    schedule: 'Setiap Isnin & Rabu (8.00 Malam - 9.30 Malam)',
    fee: 70,
    capacity: 12,
    filled: 5,
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'prog-3',
    title: 'Kelas Bahasa Arab & Tadabbur',
    description: 'Membantu pelajar memahami perkataan, struktur ayat dan mesej daripada Al-Quran untuk solat yang lebih khusyuk.',
    ageGroup: 'Dewasa (18+)',
    schedule: 'Setiap Selasa (8.00 Malam - 10.00 Malam)',
    fee: 90,
    capacity: 20,
    filled: 14,
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 'prog-4',
    title: 'Kelas Hafazan & Bimbingan Kanak-Kanak',
    description: 'Membina hafazan, disiplin dan kecintaan terhadap Al-Quran sejak kecil melalui teknik visual dan pengulangan ceria.',
    ageGroup: 'Kanak-Kanak (5-12)',
    schedule: 'Setiap Jumaat (5.00 Petang - 7.00 Petang) atau Sabtu (2.00 Petang - 4.00 Petang)',
    fee: 75,
    capacity: 10,
    filled: 7,
    image: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=800&q=80'
  }
];

// Slot pengajian sebenar dari jadual bilik Surau Ar-Rawdhah (Disember 2026).
// Nama kelas, guru, tahap, umur dan kapasiti belum disahkan: capacity 0 = belum ditetapkan,
// programId '' = boleh dipilih untuk mana-mana program.
export const INITIAL_CLASSES: ClassSchedule[] = [
  {
    id: 'slot-1',
    className: 'Slot Pengajian',
    programId: '',
    teacherName: 'Guru akan dimaklumkan',
    day: 'Isnin',
    time: '10:00 - 13:00',
    room: 'Bilik At-Thobari',
    level: 'Akan dimaklumkan',
    ageGroup: 'Semua Umur',
    capacity: 0,
    filled: 0,
    status: 'Dibuka'
  },
  {
    id: 'slot-2',
    className: 'Slot Pengajian',
    programId: '',
    teacherName: 'Guru akan dimaklumkan',
    day: 'Isnin',
    time: '14:00 - 18:00',
    room: 'Bilik At-Thobari',
    level: 'Akan dimaklumkan',
    ageGroup: 'Semua Umur',
    capacity: 0,
    filled: 0,
    status: 'Dibuka'
  },
  {
    id: 'slot-3',
    className: 'Slot Pengajian',
    programId: '',
    teacherName: 'Guru akan dimaklumkan',
    day: 'Isnin',
    time: '20:00 - 23:00',
    room: 'Bilik At-Thobari, An-Nawawi, As-Suyuti',
    level: 'Akan dimaklumkan',
    ageGroup: 'Semua Umur',
    capacity: 0,
    filled: 0,
    status: 'Dibuka'
  },
  {
    id: 'slot-4',
    className: 'Slot Pengajian',
    programId: '',
    teacherName: 'Guru akan dimaklumkan',
    day: 'Isnin',
    time: '21:00 - 00:00',
    room: 'Bilik Al-Qurtubi',
    level: 'Akan dimaklumkan',
    ageGroup: 'Semua Umur',
    capacity: 0,
    filled: 0,
    status: 'Dibuka'
  },
  {
    id: 'slot-5',
    className: 'Slot Pengajian',
    programId: '',
    teacherName: 'Guru akan dimaklumkan',
    day: 'Selasa',
    time: '10:00 - 13:00',
    room: 'Bilik Al-Qurtubi',
    level: 'Akan dimaklumkan',
    ageGroup: 'Semua Umur',
    capacity: 0,
    filled: 0,
    status: 'Dibuka'
  },
  {
    id: 'slot-6',
    className: 'Slot Pengajian',
    programId: '',
    teacherName: 'Guru akan dimaklumkan',
    day: 'Selasa',
    time: '20:00 - 23:00',
    room: 'Bilik At-Thobari, An-Nawawi, As-Suyuti',
    level: 'Akan dimaklumkan',
    ageGroup: 'Semua Umur',
    capacity: 0,
    filled: 0,
    status: 'Dibuka'
  },
  {
    id: 'slot-7',
    className: 'Slot Pengajian',
    programId: '',
    teacherName: 'Guru akan dimaklumkan',
    day: 'Rabu',
    time: '14:00 - 17:00',
    room: 'Bilik At-Thobari',
    level: 'Akan dimaklumkan',
    ageGroup: 'Semua Umur',
    capacity: 0,
    filled: 0,
    status: 'Dibuka'
  },
  {
    id: 'slot-8',
    className: 'Slot Pengajian',
    programId: '',
    teacherName: 'Guru akan dimaklumkan',
    day: 'Rabu',
    time: '14:00 - 18:00',
    room: 'Bilik Al-Qurtubi',
    level: 'Akan dimaklumkan',
    ageGroup: 'Semua Umur',
    capacity: 0,
    filled: 0,
    status: 'Dibuka'
  },
  {
    id: 'slot-9',
    className: 'Slot Pengajian',
    programId: '',
    teacherName: 'Guru akan dimaklumkan',
    day: 'Rabu',
    time: '20:00 - 23:00',
    room: 'Bilik At-Thobari, Al-Qurtubi, As-Suyuti',
    level: 'Akan dimaklumkan',
    ageGroup: 'Semua Umur',
    capacity: 0,
    filled: 0,
    status: 'Dibuka'
  },
  {
    id: 'slot-10',
    className: 'Slot Pengajian',
    programId: '',
    teacherName: 'Guru akan dimaklumkan',
    day: 'Khamis',
    time: '09:00 - 12:00',
    room: 'Bilik At-Thobari, As-Suyuti',
    level: 'Akan dimaklumkan',
    ageGroup: 'Semua Umur',
    capacity: 0,
    filled: 0,
    status: 'Dibuka'
  },
  {
    id: 'slot-11',
    className: 'Slot Pengajian',
    programId: '',
    teacherName: 'Guru akan dimaklumkan',
    day: 'Khamis',
    time: '10:00 - 13:00',
    room: 'Bilik Al-Qurtubi, An-Nawawi',
    level: 'Akan dimaklumkan',
    ageGroup: 'Semua Umur',
    capacity: 0,
    filled: 0,
    status: 'Dibuka'
  },
  {
    id: 'slot-12',
    className: 'Slot Pengajian',
    programId: '',
    teacherName: 'Guru akan dimaklumkan',
    day: 'Khamis',
    time: '20:00 - 23:00',
    room: 'Bilik At-Thobari',
    level: 'Akan dimaklumkan',
    ageGroup: 'Semua Umur',
    capacity: 0,
    filled: 0,
    status: 'Dibuka'
  },
  {
    id: 'slot-13',
    className: 'Slot Pengajian',
    programId: '',
    teacherName: 'Guru akan dimaklumkan',
    day: 'Sabtu',
    time: '09:00 - 12:00',
    room: 'Bilik At-Thobari, Al-Qurtubi',
    level: 'Akan dimaklumkan',
    ageGroup: 'Semua Umur',
    capacity: 0,
    filled: 0,
    status: 'Dibuka'
  },
  {
    id: 'slot-14',
    className: 'Slot Pengajian',
    programId: '',
    teacherName: 'Guru akan dimaklumkan',
    day: 'Ahad',
    time: '09:00 - 12:00',
    room: 'Bilik At-Thobari, Al-Qurtubi',
    level: 'Akan dimaklumkan',
    ageGroup: 'Semua Umur',
    capacity: 0,
    filled: 0,
    status: 'Dibuka'
  },
  {
    id: 'slot-15',
    className: 'Slot Pengajian',
    programId: '',
    teacherName: 'Guru akan dimaklumkan',
    day: 'Ahad',
    time: '09:00 - 14:00',
    room: 'Bilik An-Nawawi, As-Suyuti',
    level: 'Akan dimaklumkan',
    ageGroup: 'Semua Umur',
    capacity: 0,
    filled: 0,
    status: 'Dibuka'
  },
  {
    id: 'slot-16',
    className: 'Slot Pengajian',
    programId: '',
    teacherName: 'Guru akan dimaklumkan',
    day: 'Ahad',
    time: '20:00 - 23:00',
    room: 'Bilik Al-Qurtubi',
    level: 'Akan dimaklumkan',
    ageGroup: 'Semua Umur',
    capacity: 0,
    filled: 0,
    status: 'Dibuka'
  },
];

export const INITIAL_INSTRUCTORS: Instructor[] = [
  {
    id: 'inst-1',
    name: 'Ustaz Ahmad Syakir, Lc',
    role: 'Ketua Pengajian Tahsin & Tajwid',
    experience: 'Pemegang Ijazah Sarjana Muda Usuluddin (Al-Quran & Sunnah) dari Universiti Al-Azhar, Mesir. Berpengalaman mengajar selama 8 tahun.',
    approach: 'Fokus kepada ketepatan sebutan makhraj, pembetulan tajwid secara praktikal dan kaedah hafazan interaktif untuk orang dewasa.',
    programManaged: 'Kelas Tahsin Al-Quran',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'inst-2',
    name: 'Ustazah Nurul Hidayah, B.A.',
    role: 'Penyelaras Kelas Asas & Iqra',
    experience: 'Graduan Pengajian Islam & Bahasa Arab dari Universiti Malaya (UM). Berpengalaman 6 tahun dalam bimbingan pelajar baru belajar.',
    approach: 'Sangat penyabar, menggunakan teknik sebutan berkumpulan, kad imbasan visual, dan sokongan moral untuk membina keberanian pelajar.',
    programManaged: 'Kelas Asas Al-Quran',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'inst-3',
    name: 'Syeikh Abdul Rahman Al-Anshori',
    role: 'Pensyarah Bahasa Arab & Tadabbur',
    experience: 'Pensyarah jemputan dari Madinah Munawwarah, berpengalaman luas dalam mengajar bahasa Arab kepada komuniti non-Arab selama 12 tahun.',
    approach: 'Mengupas perkataan Al-Quran dari sudut sastera, makna tersirat, dan kaitan langsung dengan kehidupan harian untuk kefahaman mendalam.',
    programManaged: 'Kelas Bahasa Arab & Tadabbur Al-Quran',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'inst-4',
    name: 'Ustazah Wardah Humaira',
    role: 'Pendidik Khas Hafazan Kanak-Kanak',
    experience: 'Pemegang Diploma Tahfiz Al-Quran Wal Qiraat. Berpengalaman mendidik kanak-kanak seawal umur 4 tahun membina hafazan surah lazim.',
    approach: 'Sesi santai, diselitkan dengan kisah-kisah teladan para nabi, serta permainan hafazan kreatif bagi memastikan kanak-kanak ceria.',
    programManaged: 'Kelas Hafazan & Bimbingan Kanak-Kanak',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'
  }
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Haji Roslan bin Ahmad',
    category: 'Dewasa',
    role: 'Peserta Kelas Tahsin (Umur 54 Tahun)',
    text: '“Dulu saya sangat malu untuk mengaji kerana sebutan makhraj yang kaku. Tetapi di DELTA AQSA, Ustaz Ahmad mengajar dengan sangat sabar dan mesra. Suasana kelasnya selesa, tidak rasa dihakimi langsung.”',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 'test-2',
    name: 'Puan Siti Aminah',
    category: 'Ibu bapa',
    role: 'Ibu kepada Muaz (Umur 8 Tahun)',
    text: '“Anak saya sebelum ini susah fokus untuk mengaji Iqra. Sejak mendaftar di program Hafazan Cilik, dia sangat bersemangat ke kelas setiap hari Jumaat. Guru di sini pandai mencuri hati budak-budak.”',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 'test-3',
    name: 'Syuhaimi Sidek',
    category: 'Penyumbang',
    role: 'Sahabat DELTA AQSA (Penyumbang Bulanan)',
    text: '“Saya sangat menyokong model ketelusan infak di DELTA AQSA. Laporan bulanan sentiasa dikongsi, dan kita tahu ke mana wang dialirkan — termasuk elaun guru dan kebajikan utiliti. Pelaburan akhirat yang berbaloi.”',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80'
  },
  {
    id: 'test-4',
    name: 'Siti Sarah Khadijah',
    category: 'Dewasa',
    role: 'Pelajar Kelas Bahasa Arab & Tadabbur',
    text: '“Mendalami bahasa Al-Quran membantu saya mengubah kualiti solat saya sepenuhnya. Sekarang saya faham apa yang dibaca oleh imam, terasa sangat syahdu. Terima kasih DELTA AQSA.”',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80'
  }
];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Aktiviti Hafazan Visual Kanak-Kanak',
    category: 'Aktiviti Kelas',
    image: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'gal-2',
    title: 'Ustaz Ahmad Menyemak Tajwid Pelajar',
    category: 'Guru Mengajar',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'gal-3',
    title: 'Buku Rujukan dan Bahan Tajwid Eksklusif',
    category: 'Buku & Bahan',
    image: 'https://images.unsplash.com/photo-1609599006353-e629f1d00f18?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'gal-4',
    title: 'Ruang Pembelajaran Berhawa Dingin & Selesa',
    category: 'Ruang Belajar',
    image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'gal-5',
    title: 'Program Edaran Al-Quran Percuma Komuniti',
    category: 'Program Komuniti',
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'gal-6',
    title: 'Majlis Khatam Quran & Penyampaian Sijil',
    category: 'Majlis Khas',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=600&q=80'
  }
];

export const INITIAL_FAQS = [
  {
    q: 'Saya langsung tidak pandai membaca, boleh daftar?',
    a: 'Sangat boleh! Di DELTA AQSA, kami mempunyai Kelas Asas Al-Quran yang bermula dari mengenal abjad hijaiyah (Iqra 1). Guru kami terlatih untuk mengajar dengan sabar tanpa mengira umur anda.'
  },
  {
    q: 'Adakah kelas dijalankan secara fizikal atau dalam talian?',
    a: 'Kami menawarkan kelas secara fizikal (di pusat pembelajaran kami yang selesa di DELTA AQSA) dan juga pilihan kelas dalam talian (online) secara bertaraf premium bagi pelajar dewasa yang mempunyai kekangan masa.'
  },
  {
    q: 'Berapa yuran bulanan untuk pengajian?',
    a: 'Yuran kami amat berpatutan bermula serendah RM70 hingga RM90 sebulan bergantung kepada jenis program. Yuran ini digunakan untuk membiayai elaun tenaga pengajar serta utiliti pengurusan pusat pembelajaran.'
  },
  {
    q: 'Boleh saya cuba satu sesi percubaan (trial) dahulu?',
    a: 'Boleh! Kami menyediakan sesi percubaan dan sesi taksiran (placement test) secara percuma sebelum pengesahan kelas untuk mengenal pasti tahap bacaan terkini anda.'
  },
  {
    q: 'Berapa ramai bilangan pelajar dalam satu kelas?',
    a: 'Bagi memastikan fokus dan bimbingan berkualiti, kami mengehadkan bilangan kelas kecil di antara 10 hingga 15 orang pelajar sahaja bagi setiap sesi.'
  },
  {
    q: 'Bagaimanakah wang infak disalurkan?',
    a: 'Semua dana infak diuruskan dengan amanah dan telus. Dana tersebut digunakan untuk 6 cabang utama: elaun tambahan tenaga pengajar, utiliti (elektrik, air, internet), penyelenggaraan premis fizikal, tajaan bahan buku rujukan pelajar miskin, serta projek penambahbaikan kemudahan kelas.'
  },
  {
    q: 'Bolehkah saya membuat infak secara bulanan?',
    a: 'Ya, anda boleh mendaftar sebagai Sahabat DELTA AQSA untuk komitmen bulanan (serendah RM10/bulan) melalui kaedah potongan bank automatik (Direct Debit/Simulated FPX) yang kami sediakan di laman web ini.'
  }
];

export const INITIAL_VIDEOS: VideoLesson[] = [
  {
    id: 'vid-1',
    title: 'Tahsin Surah Al-Fatihah: Sebutan Makhraj & Kesilapan Lazim',
    description: 'Panduan terperinci memperbaiki sebutan huruf, tajwid dan makhraj bagi Surah Al-Fatihah untuk memastikan bacaan solat yang sah dan sempurna.',
    category: 'Tahsin Al-Quran',
    youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    duration: '15:20',
    instructor: 'Ustaz Ahmad Syakir, Lc',
    level: 'Semua Tahap',
    surahReference: 'Surah Al-Fatihah (Ayat 1-7)',
    notes: 'Perhatikan tebal nipis huruf Ro, sebutan Dhad (ض) pada "walad-dhoollin" dan panjang Mad Lazim Harfi.'
  },
  {
    id: 'vid-2',
    title: 'Asas Sebutan Huruf Hijaiyah & Baris (Iqra 1-2)',
    description: 'Pelajaran asas mengenal bentuk huruf, sebutan fatha, kasra, dammah dan latihan menyebut abjad hijaiyah dengan lancar.',
    category: 'Iqra & Asas',
    youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    duration: '12:45',
    instructor: 'Ustazah Nurul Hidayah, B.A.',
    level: 'Asas',
    surahReference: 'Asas Abjad Hijaiyah',
    notes: 'Disarankan praktis menyebut sekurang-kurangnya 3 kali sehari bagi mengukuhkan sebutanlidah.'
  },
  {
    id: 'vid-3',
    title: 'Panduan Hukum Izhar Halqi & Idgham Bighunnah',
    description: 'Ketahui perbezaan bacaan jelas tanpa dengung (Izhar) dan bacaan memasukkan bunyi dengan dengung 2 harakat (Idgham Bighunnah).',
    category: 'Tajwid & Makhraj',
    youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    duration: '18:10',
    instructor: 'Ustaz Ahmad Syakir, Lc',
    level: 'Pertengahan',
    surahReference: 'Hukum Nun Sakinah & Tanwin',
    notes: 'Huruf Izhar Halqi ada 6: Hamzah, Ha, Ain, Ha, Ghain, Kha. Huruf Idgham Bighunnah ada 4: Ya, Nun, Mim, Wau.'
  },
  {
    id: 'vid-4',
    title: 'Teknik Hafazan Visual Surah Al-Mulk (Ayat 1 - 10)',
    description: 'Latihan menghafal Surah Al-Mulk menggunakan teknik pemetaan kata kunci visual, pengulangan beritma dan pemahaman tajwid.',
    category: 'Hafazan & Surah',
    youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    duration: '22:15',
    instructor: 'Ustazah Wardah Humaira',
    level: 'Pertengahan',
    surahReference: 'Surah Al-Mulk (Ayat 1-10)',
    notes: 'Fahami makna ringkas setiap ayat untuk memudahkan ingatan dan kelancaran bacaan.'
  },
  {
    id: 'vid-5',
    title: 'Bimbingan Bacaan Dan Rukun Solat Yang Sempurna',
    description: 'Siri pengajian bacaan takbir, doa iftitah, ruku, sujud dan tahiyyat akhir mengikut sunnah Rasulullah SAW.',
    category: 'Bimbingan Solat',
    youtubeUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    duration: '19:40',
    instructor: 'Syeikh Abdul Rahman Al-Anshori',
    level: 'Semua Tahap',
    surahReference: 'Bacaan Dalam Solat',
    notes: 'Sesuai untuk seisi keluarga dan mereka yang mahu memantapkan kualiti khusyuk dalam solat.'
  }
];


// Lokasi sebenar pusat (dari profil Google "DELTA ILMU AQSAR")
export const CENTRE_LOCATION = {
  name: 'DELTA ILMU AQSAR',
  address: '6, Jalan Tanjung Dahan 30/16, Kampung Jalan Kebun, 40460 Shah Alam, Selangor',
  mapsUrl: 'https://share.google/d47aaVcjbX72WWFBj',
  embedUrl:
    'https://www.google.com/maps?q=' +
    encodeURIComponent('DELTA ILMU AQSAR, 6 Jalan Tanjung Dahan 30/16, Kampung Jalan Kebun, 40460 Shah Alam, Selangor') +
    '&output=embed',
  wazeUrl:
    'https://waze.com/ul?q=' +
    encodeURIComponent('6 Jalan Tanjung Dahan 30/16, Kampung Jalan Kebun, 40460 Shah Alam') +
    '&navigate=yes',
};

// Nombor telefon/WhatsApp sebenar pusat (disahkan oleh Faiz, Disember 2026)
export const CENTRE_PHONE = {
  display: '011-4962 7432',
  tel: '+601149627432',
  whatsapp: '601149627432',
};

export const whatsappLink = (text?: string) =>
  `https://wa.me/${CENTRE_PHONE.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
