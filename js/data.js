window.FALLBACK_HERO_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#14532D"/><stop offset="100%" stop-color="#0D3B1E"/></linearGradient></defs><rect width="1200" height="675" fill="url(#g)"/><circle cx="300" cy="460" r="160" fill="#166534"/><circle cx="900" cy="480" r="190" fill="#15803D"/><rect x="580" y="210" width="40" height="320" fill="#E2E8F0" opacity="0.25"/></svg>'
  );
window.FALLBACK_PARK_SVG = window.FALLBACK_HERO_SVG;
window.FALLBACK_TREE_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><rect width="800" height="600" fill="#F0F7F2"/><circle cx="400" cy="240" r="130" fill="#166534" opacity="0.85"/><rect x="382" y="340" width="36" height="160" rx="6" fill="#78350F" opacity="0.75"/></svg>'
  );
window.FALLBACK_STREET_SVG = window.FALLBACK_HERO_SVG;

const SPECIES_DATA = [
  {
    id: 'mahoni',
    name: 'Mahoni',
    latin: 'Swietenia mahagoni',
    type: 'Peneduh Utama',
    traits: 'Peneduh Utama · Daya Serap CO2 Tinggi',
    total: 796,
    spread: 'Jl. Ijen & Jl. Veteran',
    healthRate: '92% Sehat',
    conservation: 'Aman (LC)',
    image: '/src/assets/images/pohon_mahoni_kanopi_1797180977386.jpg',
    shortDesc: 'Pohon besar peneduh koridor jalan utama dengan daya serap CO2 tinggi dan kanopi rindang.',
    physical: [
      '<strong>Tinggi:</strong> Mahoni merupakan pohon besar yang dapat mencapai ketinggian 20–30 meter.',
      '<strong>Tajuk:</strong> Memiliki tajuk yang lebar dan rindang (<em>spreading</em>), membentuk payung yang sangat baik untuk peneduh jalan.',
      '<strong>Akar:</strong> Sistem perakaran tunggang yang kuat, mampu menembus tanah dalam, sehingga tahan terhadap angin kencang.'
    ],
    ecology: [
      'Mahoni memiliki kemampuan tinggi dalam menyerap polusi udara dan mengikat partikel debu jalan raya, menjadikannya pilihan ideal untuk koridor jalan utama di perkotaan.',
      'Daunnya yang rimbun memberikan keteduhan signifikan, menurunkan suhu mikro di sekitarnya, serta meningkatkan kenyamanan pejalan kaki dan pengguna jalan.'
    ]
  },
  {
    id: 'trembesi',
    name: 'Trembesi',
    latin: 'Samanea saman',
    type: 'Penyerap CO2',
    traits: 'Penyerap CO2 · Tajuk Payung Lebar',
    total: 553,
    spread: 'Alun-Alun & Jl. Bandung',
    healthRate: '94% Sehat',
    conservation: 'Aman (LC)',
    image: '/src/assets/images/pohon_trembesi_payung_1797180979197.jpg',
    shortDesc: 'Pohon raksasa dengan tajuk lebar menyerupai payung yang sangat efektif menyerap polusi.',
    physical: [
      '<strong>Tinggi:</strong> Dapat tumbuh setinggi 20–25 meter dengan bentangan tajuk mencapai 30 meter.',
      '<strong>Tajuk:</strong> Berbentuk kubah atau payung simetris yang menaungi area taman kota dan boulevard luas.',
      '<strong>Akar:</strong> Akar menyebar luas sehingga direkomendasikan pada median lebar dan taman terbuka.'
    ],
    ecology: [
      'Satu pohon trembesi dewasa mampu menyerap hingga ratusan kilogram CO2 per tahun, membantu mitigasi efek pulau bahang perkotaan (<em>urban heat island</em>).',
      'Menjadi habitat mikro bagi burung perkotaan dan menstabilkan kelembapan tanah.'
    ]
  },
  {
    id: 'palem-raja',
    name: 'Palem Raja',
    latin: 'Roystonea regia',
    type: 'Estetika Kota',
    traits: 'Estetika Kota · Koridor Bersejarah',
    total: 532,
    spread: 'Jl. Besar Ijen & Tugu',
    healthRate: '96% Sehat',
    conservation: 'Aman (LC)',
    image: '/src/assets/images/streetview_ijen_boulevard_1797180976984.jpg',
    shortDesc: 'Pohon palem hias tinggi berbatang kokoh yang mempercantik lanskap median jalan dan taman kota.',
    physical: [
      '<strong>Tinggi:</strong> Batang lurus silindris menjulang 15–25 meter dengan pelepah hijau mengilap.',
      '<strong>Tajuk:</strong> Daun menyirip melengkung elegan yang tahan terhadap tiupan angin di koridor terbuka.',
      '<strong>Akar:</strong> Akar serabut rapat yang tidak merusak struktur trotoar maupun saluran drainase.'
    ],
    ecology: [
      'Membentuk koridor visual ikonik khas kawasan cagar budaya Jalan Ijen dan Alun-Alun Tugu Malang.',
      'Efektif memecah hembusan angin dan mempertegas batas median jalan tanpa menghalangi jarak pandang lalu lintas.'
    ]
  },
  {
    id: 'tanjung',
    name: 'Tanjung',
    latin: 'Mimusops elengi',
    type: 'Peneduh & Wangi',
    traits: 'Peneduh & Wangi · Tahan Pangkas',
    total: 291,
    spread: 'Jl. Basuki Rahmat & Klojen',
    healthRate: '89% Sehat',
    conservation: 'Aman (LC)',
    image: '/src/assets/images/galeri_alun_alun_malang_1797180977913.jpg',
    shortDesc: 'Pohon peneduh sedang dengan tajuk rapat bulat dan bunga kecil berwarna krem beraroma harum.',
    physical: [
      '<strong>Tinggi:</strong> Pohon sedang setinggi 10–15 meter yang proporsional untuk trotoar perkotaan.',
      '<strong>Tajuk:</strong> Rapat, rimbun, berbentuk membulat teratur dengan daun hijau tua mengilap.',
      '<strong>Akar:</strong> Perakaran kompak yang relatif aman terhadap utilitas kabel bawah tanah.'
    ],
    ecology: [
      'Bunga tanjung melepaskan aroma harum alami pada pagi dan sore hari serta mengundang serangga penyerbuk.',
      'Daunnya efektif meredam kebisingan lalu lintas di kawasan pusat komersial Kayutangan Heritage.'
    ]
  },
  {
    id: 'ki-acret',
    name: 'Ki Acret',
    latin: 'Spathodea campanulata',
    type: 'Bunga Hias',
    traits: 'Bunga Hias · Pertumbuhan Cepat',
    total: 246,
    spread: 'Jl. Soekarno Hatta & Sulfat',
    healthRate: '87% Sehat',
    conservation: 'Terpantau',
    image: '/src/assets/images/pohon_bunga_kuning_1797180976757.jpg',
    shortDesc: 'Pohon hias berbunga jingga-keemasan cerah yang tumbuh cepat untuk penghijauan koridor kota.',
    physical: [
      '<strong>Tinggi:</strong> Tumbuh cepat hingga 12–18 meter dengan percabangan terbuka.',
      '<strong>Tajuk:</strong> Daun majemuk hijau cerah dengan gugusan bunga mencolok di ujung ranting.',
      '<strong>Akar:</strong> Memerlukan pemangkasan tajuk berkala menjelang musim angin kencang.'
    ],
    ecology: [
      'Menambah keragaman warna lanskap kota dan menyediakan nektar bagi burung pemakan madu.',
      'Masuk kategori Terpantau oleh tim DLH untuk pemeliharaan cabang guna menjaga keandalan jaringan jalan.'
    ]
  }
];

const TREES_DATA = [
  {
    id: 'MLG-TR-1042',
    speciesId: 'mahoni',
    name: 'Pohon Mahoni',
    latin: 'Swietenia mahagoni',
    height: 12,
    diameter: 45,
    location: 'Jl. Ijen Boulevard No. 45, Klojen',
    svAddress: '2JHC+2PW, Jl. Besar Ijen, Oro-oro Dowo, Kec. Klojen, Kota Malang, Jawa Timur 65115',
    status: 'Sehat',
    lat: -7.9742,
    lng: 112.6238,
    image: '/src/assets/images/pohon_mahoni_kanopi_1797180977386.jpg'
  },
  {
    id: 'MLG-TR-1018',
    speciesId: 'palem-raja',
    name: 'Palem Raja',
    latin: 'Roystonea regia',
    height: 16,
    diameter: 38,
    location: 'Bundaran Tugu Malang, Kiduldalem, Klojen',
    svAddress: 'Jl. Tugu No. 1, Kiduldalem, Kec. Klojen, Kota Malang, Jawa Timur 65119',
    status: 'Sangat Sehat',
    lat: -7.9773,
    lng: 112.6338,
    image: '/src/assets/images/streetview_ijen_boulevard_1797180976984.jpg'
  },
  {
    id: 'MLG-TR-1089',
    speciesId: 'trembesi',
    name: 'Pohon Trembesi',
    latin: 'Samanea saman',
    height: 19,
    diameter: 92,
    location: 'Alun-Alun Merdeka Kota Malang, Klojen',
    svAddress: 'Jl. Merdeka Selatan, Kiduldalem, Kec. Klojen, Kota Malang, Jawa Timur 65119',
    status: 'Sangat Sehat',
    lat: -7.9826,
    lng: 112.6308,
    image: '/src/assets/images/pohon_trembesi_payung_1797180979197.jpg'
  },
  {
    id: 'MLG-TR-1104',
    speciesId: 'mahoni',
    name: 'Pohon Mahoni',
    latin: 'Swietenia mahagoni',
    height: 14,
    diameter: 52,
    location: 'Jl. Veteran (Area Universitas Brawijaya)',
    svAddress: 'Jl. Veteran No. 10, Ketawanggede, Kec. Lowokwaru, Kota Malang 65145',
    status: 'Sangat Sehat',
    lat: -7.9548,
    lng: 112.6152,
    image: '/src/assets/images/pohon_mahoni_kanopi_1797180977386.jpg'
  },
  {
    id: 'MLG-TR-1127',
    speciesId: 'ki-acret',
    name: 'Pohon Ki Acret',
    latin: 'Spathodea campanulata',
    height: 10,
    diameter: 34,
    location: 'Jl. Soekarno Hatta, Lowokwaru',
    svAddress: 'Jl. Soekarno Hatta No. 78, Mojolangu, Kec. Lowokwaru, Kota Malang 65142',
    status: 'Sakit Parah',
    lat: -7.9462,
    lng: 112.6168,
    image: '/src/assets/images/pohon_bunga_kuning_1797180976757.jpg'
  },
  {
    id: 'MLG-TR-1150',
    speciesId: 'tanjung',
    name: 'Pohon Tanjung',
    latin: 'Mimusops elengi',
    height: 11,
    diameter: 36,
    location: 'Jl. Basuki Rahmat (Kayutangan Heritage)',
    svAddress: 'Jl. Jenderal Basuki Rahmat No. 32, Kauman, Kec. Klojen, Kota Malang 65119',
    status: 'Sehat',
    lat: -7.9794,
    lng: 112.6302,
    image: '/src/assets/images/galeri_alun_alun_malang_1797180977913.jpg'
  },
  {
    id: 'MLG-TR-1195',
    speciesId: 'mahoni',
    name: 'Pohon Mahoni',
    latin: 'Swietenia mahagoni',
    height: 15,
    diameter: 58,
    location: 'Jl. Bandung No. 12, Klojen',
    svAddress: 'Jl. Bandung No. 12, Penanggungan, Kec. Klojen, Kota Malang 65113',
    status: 'Sakit Ringan',
    lat: -7.9675,
    lng: 112.6209,
    image: '/src/assets/images/pohon_mahoni_kanopi_1797180977386.jpg'
  },
  {
    id: 'MLG-TR-1211',
    speciesId: 'trembesi',
    name: 'Pohon Trembesi',
    latin: 'Samanea saman',
    height: 18,
    diameter: 84,
    location: 'Jl. Sulfat, Purwantoro, Blimbing',
    svAddress: 'Jl. Sulfat No. 55, Purwantoro, Kec. Blimbing, Kota Malang 65126',
    status: 'Sehat',
    lat: -7.9592,
    lng: 112.6524,
    image: '/src/assets/images/pohon_trembesi_payung_1797180979197.jpg'
  },
  {
    id: 'MLG-TR-1234',
    speciesId: 'palem-raja',
    name: 'Palem Raja',
    latin: 'Roystonea regia',
    height: 14,
    diameter: 35,
    location: 'Taman Singha Merjosari, Lowokwaru',
    svAddress: 'Jl. Mertojoyo Selatan, Merjosari, Kec. Lowokwaru, Kota Malang 65144',
    status: 'Sangat Sehat',
    lat: -7.9438,
    lng: 112.6008,
    image: '/src/assets/images/streetview_ijen_boulevard_1797180976984.jpg'
  },
  {
    id: 'MLG-TR-1260',
    speciesId: 'ki-acret',
    name: 'Pohon Ki Acret',
    latin: 'Spathodea campanulata',
    height: 11,
    diameter: 31,
    location: 'Jl. Mayjen Sungkono, Kedungkandang (GOR Ken Arok)',
    svAddress: 'Jl. Mayjen Sungkono, Buring, Kec. Kedungkandang, Kota Malang 65136',
    status: 'Sakit Ringan',
    lat: -8.0068,
    lng: 112.6462,
    image: '/src/assets/images/pohon_bunga_kuning_1797180976757.jpg'
  },
  {
    id: 'MLG-TR-1288',
    speciesId: 'trembesi',
    name: 'Pohon Trembesi',
    latin: 'Samanea saman',
    height: 20,
    diameter: 96,
    location: 'Jl. Raya Langsep, Sukun',
    svAddress: 'Jl. Raya Langsep No. 22, Bareng, Kec. Klojen, Kota Malang 65116',
    status: 'Sakit Ringan',
    lat: -7.9818,
    lng: 112.6152,
    image: '/src/assets/images/pohon_trembesi_payung_1797180979197.jpg'
  },
  {
    id: 'MLG-TR-1305',
    speciesId: 'tanjung',
    name: 'Pohon Tanjung',
    latin: 'Mimusops elengi',
    height: 9,
    diameter: 28,
    location: 'Jl. Ahmad Yani, Blimbing',
    svAddress: 'Jl. Jenderal Ahmad Yani No. 89, Blimbing, Kota Malang 65126',
    status: 'Sakit Parah',
    lat: -7.9408,
    lng: 112.6425,
    image: '/src/assets/images/galeri_alun_alun_malang_1797180977913.jpg'
  },
  {
    id: 'MLG-TR-1340',
    speciesId: 'mahoni',
    name: 'Pohon Mahoni',
    latin: 'Swietenia mahagoni',
    height: 13,
    diameter: 48,
    location: 'Kawasan Velodrome Sawojajar, Kedungkandang',
    svAddress: 'Jl. Danau Jonge, Madyopuro, Kec. Kedungkandang, Kota Malang 65139',
    status: 'Sehat',
    lat: -7.9738,
    lng: 112.6632,
    image: '/src/assets/images/pohon_mahoni_kanopi_1797180977386.jpg'
  },
  {
    id: 'MLG-TR-1362',
    speciesId: 'mahoni',
    name: 'Pohon Mahoni',
    latin: 'Swietenia mahagoni',
    height: 14,
    diameter: 50,
    location: 'Jl. Letjen Sutoyo, Lowokwaru',
    svAddress: 'Jl. Letjen Sutoyo No. 40, Lowokwaru, Kota Malang 65141',
    status: 'Sehat',
    lat: -7.9598,
    lng: 112.6345,
    image: '/src/assets/images/pohon_mahoni_kanopi_1797180977386.jpg'
  }
];

const GALLERY_SLIDES = [
  {
    zone: 'Ruang Terbuka Hijau Publik · Kecamatan Klojen',
    title: 'Alun-Alun Malang (Jalan Merdeka)',
    desc: 'Taman kota bersejarah dengan vegetasi pohon palem raja, trembesi, dan beringin peneduh yang terpantau berkala.',
    image: '/src/assets/images/galeri_alun_alun_malang_1797180977913.jpg',
    lat: -7.9826,
    lng: 112.6308,
    treeId: 'MLG-TR-1089'
  },
  {
    zone: 'Kawasan Cagar Budaya · Kecamatan Klojen',
    title: 'Jl. Besar Ijen Boulevard',
    desc: 'Koridor boulevard ikonik berhiaskan deretan Palem Raja dan Mahoni peneduh di sepanjang jalur hijau tengah.',
    image: '/src/assets/images/streetview_ijen_boulevard_1797180976984.jpg',
    lat: -7.9742,
    lng: 112.6238,
    treeId: 'MLG-TR-1042'
  },
  {
    zone: 'Pusat Pemerintahan · Kecamatan Klojen',
    title: 'Alun-Alun Tugu & Balai Kota Malang',
    desc: 'Taman bundaran ikonik Kota Malang yang menjadi paru-paru hijau di pusat aktivitas pemerintahan dan warga.',
    image: '/src/assets/images/hero_tugu_malang_1797180976215.jpg',
    lat: -7.9773,
    lng: 112.6338,
    treeId: 'MLG-TR-1018'
  }
];

const STATUS_COLORS = {
  'Sangat Sehat': '#14532D',
  'Sehat': '#16A34A',
  'Sakit Ringan': '#EAB308',
  'Sakit Parah': '#DC2626'
};
