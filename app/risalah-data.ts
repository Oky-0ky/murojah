export type RisalahSection = { nomor: number; teks: string; kosakata: [string,string,string][]; makna_arab: string; makna_indo: string };

export const risalahSections: RisalahSection[] = [
  {
    "nomor": 1,
    "teks": "أَمَّا بَعْدُ، أَيُّهَا المُصَابُ بِعَقْلِهِ، المُوَرَّطُ بِجَهْلِهِ، البَيِّنُ سَقَطُهُ، الفَاحِشُ غَلَطُهُ",
    "kosakata": [
      [
        "أَيُّهَا المُصَابُ بِعَقْلِهِ",
        "الَّذِي أُصِيبَ عَقْلُهُ بِخَلَلٍ، أَيِ الأَحْمَقُ وَفَاقِدُ الرَّشَادِ.",
        "Orang yang akalnya tertimpa kerusakan/gangguan, yaitu orang yang dungu dan hilang akal sehatnya."
      ],
      [
        "المُوَرَّطُ بِجَهْلِهِ",
        "الَّذِي أَوْقَعَهُ جَهْلُهُ فِي المَهَالِكِ وَالمَوَاقِفِ المِحْرِجَةِ.",
        "Orang yang kebodohannya menjerumuskannya ke dalam kebinasaan dan situasi yang menyulitkan."
      ],
      [
        "البَيِّنُ سَقَطُهُ",
        "«البَيِّنُ»: الظَّاهِرُ. «سَقَطُهُ»: خَطَؤُهُ وَزَلَّتُهُ. أَيْ الَّذِي وَضَحَتْ زَلَّاتُهُ لِلنَّاسِ أَجْمَعِينَ.",
        "Al-Bayyin artinya yang nyata/jelas. Saqathuhu artinya kesalahan dan ketergelincirannya. Maknanya: orang yang kesalahan-kesalahannya sangat nyata bagi seluruh manusia."
      ],
      [
        "الفَاحِشُ غَلَطُهُ",
        "«الفَاحِشُ»: الشَّدِيدُ القَبِيحُ. «غَلَطُهُ»: خَطَؤُهُ. أَيْ خَطَؤُهُ كَبِيرٌ وَقَبِيحٌ جِدًّا.",
        "Al-Fāḥisy artinya sangat buruk/keji. Ghalathuhu artinya kesalahannya. Maknanya: kesalahannya sangat besar dan sangat buruk."
      ]
    ],
    "makna_arab": "يَبْدَأُ ابْنُ زَيْدُونٍ رِسَالَتَهُ بِنِدَاءٍ سَاخِرٍ (إنشاء طلبي غرضه التوبيخ والتحقير) يَتَضَمَّنُ ذَمًّا شَدِيدًا لِخَصْمِهِ، فَيَصِفُهُ بِأَنَّهُ فاقِدٌ لِلْعَقْلِ، وَأَنَّ جَهْلَهُ أَوْقَعَهُ فِي الـمَشَاكِلِ، وَأَنَّ أَخْطَاءَهُ وَاضِحَةٌ لِكُلِّ النَّاسِ وَلَا تَحْتَاجُ إِلَى دَلِيلٍ، مَعَ اسْتِخْدَامِ السَّجْعِ لإِعْطَاءِ إِيقَاعٍ سَاخِرٍ.",
    "makna_indo": "Ibnu Zaidun membuka risalahnya dengan seruan ejekan (insya' thalabi bermakna celaan dan penghinaan) yang memuat kecaman tajam terhadap musuhnya, menyifatinya sebagai orang yang tidak berakal, kebodohannya menjerumuskannya ke dalam masalah, dan kesalahan-kesalahannya sangat jelas bagi semua orang tanpa membutuhkan bukti, disertai penggunaan saja' untuk menghasilkan irama sindiran."
  },
  {
    "nomor": 2,
    "teks": "العَاثِرُ فِي ذَيْلِ إِغْتِرَارِهِ، الأَعْمَى عَنْ شَمْسِ نَهَارِهِ",
    "kosakata": [
      [
        "العَاثِرُ",
        "المُتَعَثِّرُ الَّذِي يَسْقُطُ أَثْنَاءَ المَشْيِ.",
        "Orang yang tersandung atau terjatuh saat berjalan."
      ],
      [
        "فِي ذَيْلِ إِغْتِرَارِهِ",
        "«ذَيْلُ إِغْتِرَارِهِ»: نِهَايَةُ كِبْرِيَائِهِ وَغُرُورِهِ؛ وَالمُرَادُ أَنَّهُ يَتَعَثَّرُ بِسَبَبِ غُرُورِهِ.",
        "Ujung kain dari kesombongan dan keangkuhannya; maksudnya ia tersandung akibat kesombongannya sendiri."
      ],
      [
        "الأَعْمَى عَنْ شَمْسِ نَهَارِهِ",
        "الَّذِي لا يَرَى الحَقِيقَةَ الوَاضِحَةَ لِشِدَّةِ عَمَاهُ وَغَفْلَتِهِ.",
        "Orang yang tidak mampu melihat kebenaran yang nyata karena buta dan kelalaiannya."
      ]
    ],
    "makna_arab": "يُشَبِّهُ ابْنُ زَيْدُونٍ خَصْمَهُ بِمَنْ يَمْشِي مَغْرُورًا فَيَتَعَثَّرُ بِذَيْلِ ثَوْبِهِ (غُرُورِهِ)، فَيَقَعُ، كَمَا يُشَبِّهُهُ بِالأَعْمَى الَّذِي لا يَرَى نُورَ الشَّمْسِ فِي وَضَحِ النَّهَارِ؛ لِيُبَيِّنَ أَنَّ غُرُورَهُ سَبَبُ فَشَلِهِ وَعَمَاهُ عَنِ الحَقِيقَةِ. وَفِيهِ «اسْتِعَارَةٌ مَكْنِيَّةٌ» فِي «ذَيْلِ إِغْتِرَارِهِ» حَيْثُ شَبَّهَ الغُرُورَ بِثَوْبٍ لَهُ ذَيْلٌ، و«تَشْبِيهٌ بَلِيغٌ» فِي «الأَعْمَى عَنْ شَمْسِ نَهَارِهِ».",
    "makna_indo": "Ibnu Zaidun menyerupakan musuhnya dengan orang yang berjalan angkuh lalu tersandung ujung pakaiannya sendiri (kesombongannya) hingga jatuh, serta menyamakannya dengan orang buta yang tidak melihat cahaya matahari di siang bolong; untuk menjelaskan bahwa kesombongannya adalah penyebab kegagalan dan kebutaannya dari kebenaran. Terdapat isti'arah makniyyah pada dzailu ightirārihi (menyerupakan kesombongan dengan pakaian berekor) dan tasybih baligh pada al-a'mā 'an syamsi nahārihi."
  },
  {
    "nomor": 3,
    "teks": "السَّاقِطُ سُقُوطَ الذُّبَابِ عَلَى الشَّرَابِ، المَتَهَافِتُ تَهَافُتَ الفَرَاشِ فِي الشِّهَابِ",
    "kosakata": [
      [
        "السَّاقِطُ سُقُوطَ الذُّبَابِ عَلَى الشَّرَابِ",
        "الَّذِي يَهْوِي بِسُرْعَةٍ وَذِلَّةٍ كَمَا يَقَعُ الذُّبَابُ فِِي الشَّرَابِ بِلا تَفْكِيرٍ فَيَهْلِكُ.",
        "Orang yang jatuh dengan cepat dan terhina bagaikan lalat yang jatuh ke dalam minuman tanpa berpikir lalu binasa."
      ],
      [
        "المَتَهَافِتُ",
        "الـمُتَسَاقِطُ بِشِدَّةٍ وَانْدِفَاعٍ دُونَ رَوِيَّةٍ.",
        "Yang berjatuhan dan menyerbu dengan keras tanpa pertimbangan."
      ],
      [
        "تَهَافُتَ الفَرَاشِ فِي الشِّهَابِ",
        "انْدِفَاعُ الفَرَاشِ إِلَى النَّارِ (الشِّهَابِ) حَتَّى يَهْلِكُ.",
        "Terhempasnya ngengat ke dalam kobaran api (syihāb) hingga binasa."
      ]
    ],
    "makna_arab": "يَضْرِبُ لَهُ مَثَلَيْنِ: الذُّبَابُ يَقَعُ فِي الشَّرَابِ بِلا تَفْكِيرٍ فَيَغْرَقُ، وَالفَرَاشُ يَنْدَفِعُ إِلَى النَّارِ فَيَهْلِكُ؛ أَيْ أَنْتَ تَنْدَفِعُ إِلَى مَا يَضُرُّكَ دُونَ عَقْلٍ أَوْ رَوِيَّةٍ. وَفِيهِ «تَشْبِيهٌ تَمْثِيلِيٌّ» بَلِيغٌ يُصَوِّرُ هَيْئَةَ انْدِفَاعِهِ نَحْوَ الهَلَاكِ.",
    "makna_indo": "Ia membuat dua perumpamaan baginya: lalat yang jatuh ke dalam minuman tanpa berpikir lalu tenggelam, dan ngengat yang menyerbu ke dalam api lalu binasa; artinya engkau meluncur menuju hal yang membahayakanmu tanpa akal dan pertimbangan. Di dalamnya terdapat tasybih tamtsili yang indah untuk melukiskan gambaran tindakannya yang menyerbu ke dalam kebinasaan."
  },
  {
    "nomor": 4,
    "teks": "فَإِنَّ العُجْبَ أَكْبَرُ، وَمَعْرِفَةَ المَرْءِ نَفْسَهُ أَصْوَبُ",
    "kosakata": [
      [
        "العُجْبَ",
        "الكِبْرُ وَالإِعْجَابُ بِالنَّفْسِ.",
        "Rasa sombong dan bangga diri berlebihan."
      ],
      [
        "أَصْوَبُ",
        "أَقْرَبُ إِلَى الصَّوَابِ.",
        "Lebih dekat kepada kebenaran / lebih tepat."
      ]
    ],
    "makna_arab": "يَقُولُ: إِنَّ أَكْبَرَ عُيُوبِكَ إِعْجَابُكَ بِنَفْسِكَ، بَيْنَمَا الصَّوَابُ أَنْ يَعْرِفَ الإِنْسَانُ قَدْرَ نَفْسِهِ وَلَا يَغْتَرَّ بِهَا. وَهَذَا «أُسْلُوبٌ خَبَرِيٌّ طَلَبِيٌّ» مُؤَكَّدٌ بِـ «إِنَّ» لِتَقْرِيرِ الحِكْمَةِ وَالتَّعْرِيضِ بِغُرُورِ الخَصْمِ.",
    "makna_indo": "Ia berkata: Sesungguhnya cacat terbesarmu adalah rasa bangga dirimu, sedangkan hal yang benar adalah seseorang mengetahui kadar dirinya dan tidak tertipu olehnya. Kalimat ini merupakan uslub khabari thalabi yang dikuatkan dengan huruf inna untuk menegaskan hikmah sekaligus menyindir keangkuhan musuhnya."
  },
  {
    "nomor": 5,
    "teks": "وَأَنَّكَ رَاسَلْتَنِي مُسْتَهْدِيًا مِنْ صِلَتِي مَا صَفِرَتْ مِنْهُ أَيْدِي أَمْثَالِكَ",
    "kosakata": [
      [
        "رَاسَلْتَنِي",
        "بَعَثْتَ إِلَيَّ رِسَالَةً.",
        "Engkau mengirim surat kepadaku."
      ],
      [
        "مُسْتَهْدِيًا",
        "طَالِبًا الهِدَايَةَ أَوْ طَالِبًا الإِحْسَانَ.",
        "Meminta petunjuk atau mengharapkan kebaikan/pemberian."
      ],
      [
        "صِلَتِي",
        "عَطَائِي وَإِحْسَانِي.",
        "Pemberian dan kebaikanku."
      ],
      [
        "صَفِرَتْ مِنْهُ أَيْدِي أَمْثَالِكَ",
        "خَلَتْ أَيْدِي أَمْثَالِكَ مِنْهُ، أَيْ لَمْ يَنَالُوهُ.",
        "Tangan orang-orang sepertimu kosong darinya, artinya mereka tidak pernah mendapatkannya."
      ]
    ],
    "makna_arab": "يُعَيِّرُهُ بِأَنَّهُ كَتَبَ إِلَيْهِ يَطْلُبُ إِحْسَانَهُ وَعَطَاءَهُ، وَهُوَ أَمْرٌ لَمْ يَسْتَطِعْ أَمْثَالُهُ الحُصُولَ عَلَيْهِ. وَفِي «صَفِرَتْ مِنْهُ أَيْدِي أَمْثَالِكَ» «كِنَايَةٌ عَنْ صِفَةٍ» وَهِيَ الخُسْرَانُ وَالحِرْمَانُ وَعَدَمُ نَيْلِ الـمَطْلُوبِ.",
    "makna_indo": "Ia mencelanya karena musuhnya menulis surat kepadanya meminta kebaikan dan pemberiannya, padahal itu adalah hal yang tidak pernah mampu diraih oleh orang-orang sepertinya. Pada frasa ṣafirat minhu aidī amtsālik terdapat kinayah 'an shifah, yaitu sifat merugi, terhalang, dan gagal meraih keinginan."
  },
  {
    "nomor": 6,
    "teks": "مُتَصَدِّيًا مِنْ خِلَّتِي مَا قُرِعَتْ دُونَهُ أُنُوفُ أَشْكَالِكِ",
    "kosakata": [
      [
        "مُتَصَدِّيًا",
        "طَالِبًا وَمُتَوَجِّهًا.",
        "Meminta dan mengincar."
      ],
      [
        "خِلَّتِي",
        "مَوَدَّتِي وَصَدَاقَتِي.",
        "Kasih sayang dan persahabatanku."
      ],
      [
        "قُرِعَتْ دُونَهُ أُنُوفُ أَشْكَالِكِ",
        "ذُلَّ أَمْثَالُكَ فِي طَلَبِهَا وَلَمْ يَنَالُوهَا.",
        "Terhina hidung orang-orang sejenismu dalam memintanya dan mereka tidak pernah mendapatkannya."
      ]
    ],
    "makna_arab": "يَقُولُ: أَيْ أَنَّكَ تَطْلُبُ صَدَاقَتِي وَمَوَدَّتِي، مَعَ أَنَّ كَثِيرِينَ مِنْ أَمْثَالِكَ ذُلُّوا فِي طَلَبِهَا وَلَمْ يَنَالُوهَا. وَفِي «قُرِعَتْ دُونَهُ أُنُوفُ أَشْكَالِكِ» «كِنَايَةٌ عَنْ صِفَةٍ» وَهِيَ الذُّلُّ وَالإِهَانَةُ وَالرَّدُّ الخَائِبُ.",
    "makna_indo": "Ia berkata: Artinya engkau meminta persahabatan dan cintaku, padahal banyak orang sepertimu telah terhina dalam memintanya dan tidak pernah memenanginya. Pada ungkapan quri'at dūnahu anūfu asykālik terdapat kinayah 'an shifah, yaitu sifat kehinaan, kerendahan, dan penolakan yang memalukan."
  },
  {
    "nomor": 7,
    "teks": "مُرْسِلاً خَلِيلَتَكَ مُرْتَادَةً، مُسْتَعْمِلاً عَشِيقَتَكَ قَوَّادَةً",
    "kosakata": [
      [
        "مُرْتَادَةً",
        "طَالِبَةً وَبَاحِثَةً.",
        "Wanita pencari dan penyelidik (informasi)."
      ],
      [
        "قَوَّادَةً",
        "وَسِيطَةً بَيْنَ العُشَّاقِ.",
        "Perantara di antara para pecinta (muncikari)."
      ]
    ],
    "makna_arab": "يَسْخَرُ مِنْهُ لِأَنَّهُ أَرْسَلَ حَبِيبَتَهُ وَسِيطَةً لِتَطْلُبَ لَهُ رِضَا ابْنِ زَيْدُونَ أَوْ تُقَرِّبَهُ إِلَيْهِ، وَفِي هَذَا التَّعْبِيرِ تَهَكُّمٌ شَدِيدٌ؛ إِذْ يُصَوِّرُ الحَبِيبَةَ وَكَأَنَّهَا تَقُومُ بِدَوْرِ الوَسِيطِ، مَعَ وُجُودِ السَّجْعِ وَالِازْدِوَاجِ البَدِيعِيِّ بَيْنَ الجُمْلَتَيْنِ.",
    "makna_indo": "Ia mengejeknya karena mengutus kekasihnya sendiri sebagai perantara untuk memintakan rida Ibnu Zaidun atau mendekatkannya kepadanya. Dalam ungkapan ini terkandung sindiran yang sangat pedas karena menggambarkan sang kekasih seolah-olah berperan sebagai muncikari/perantara, disertai keindahan saja' dan keseimbangan kalimat (izdiwaj)."
  },
  {
    "nomor": 8,
    "teks": "كَاذِبًا نَفْسَكَ أَنَّكَ سَتَنْزِلُ عَنْهَا إِلَيَّ، وَتَخْلُفُ بَعْدَهَا عَلَيَّ",
    "kosakata": [
      [
        "كَاذِبًا نَفْسَكَ",
        "مُخَادِعًا نَفْسَكَ.",
        "Menipu/membohongi dirimu sendiri."
      ],
      [
        "سَتَنْزِلُ عَنْهَا إِلَيَّ",
        "سَتَتْرُكُهَا وَتَتَّجِهُ إِلَيَّ.",
        "Engkau akan meninggalkannya dan berpaling kepadaku."
      ],
      [
        "تَخْلُفُ بَعْدَهَا عَلَيَّ",
        "تَجْعَلُنِي بَدِيلًا عَنْهَا.",
        "Menjadikanku sebagai pengganti dirinya."
      ]
    ],
    "makna_arab": "يَقُولُ: أَيْ أَنَّكَ تُوهِمُ نَفْسَكَ بِأَنَّنِي سَأَقْبَلُ بِكَ بَدِيلًا عَنْهَا، وَهَذَا مُجَرَّدُ خِدَاعٍ لِلنَّفْسِ وَأَمَلٍ بَاطِلٍ. وَفِي «كَاذِبًا نَفْسَكَ» «اسْتِعَارَةٌ مَكْنِيَّةٌ» حَيْثُ شَبَّهَ النَّفْسَ بِإِنْسَانٍ يُخَاطَبُ وَيُكْذَبُ عَلَيْهِ.",
    "makna_indo": "Ia berkata: Artinya engkau mengkhayalkan dirimu sendiri bahwa aku akan menerimamu sebagai penggantinya, padahal ini hanyalah tipu daya terhadap diri sendiri dan harapan kosong. Pada ungkapan kādziban nafsak terdapat isti'arah makniyyah yang menyerupakan jiwa dengan manusia yang diajak bicara dan dibohongi."
  },
  {
    "nomor": 9,
    "teks": "وَلَسْتَ بِأَوَّلِ ذِي هِمَّةٍ دَعَتْهُ لِمَا لَيْسَ بِالنَّائِلِ",
    "kosakata": [
      [
        "ذِي هِمَّةٍ",
        "صَاحِبِ طُمُوحٍ وَرَغْبَةٍ.",
        "Pemilik ambisi dan keinginan."
      ],
      [
        "لِمَا لَيْسَ بِالنَّائِلِ",
        "إِلَى شَيْءٍ لا يَسْتَطِيعُ الوُصُولَ إِلَيْهِ.",
        "Kepada sesuatu yang tidak mampu ia capai atau raih."
      ]
    ],
    "makna_arab": "يَقُولُ: إِنَّكَ لَسْتَ أَوَّلَ إِنْسَانٍ طَمَحَ إِلَى شَيْءٍ لا يَسْتَطِيعُ الوُصُولَ إِلَيْهِ. وَفِي «دَعَتْهُ» «اسْتِعَارَةٌ مَكْنِيَّةٌ»؛ حَيْثُ شَبَّهَ «الهِمَّةَ» بِإِنْسَانٍ يَدْعُو وَيُنَادِي، فَحَذَفَ الـمُشَبَّهَ بِهِ وَأَبْقَى صِفَةً مِنْ صِفَاتِهِ.",
    "makna_indo": "Ia berkata: Sesungguhnya engkau bukanlah manusia pertama yang berambisi pada sesuatu yang tidak mungkin bisa dicapainya. Pada kata da'athu terdapat isti'arah makniyyah; ia menyerupakan 'ambisi' dengan manusia yang memanggil dan mengajak, lalu membuang musyabbah bih-nya dan menyisakan salah satu sifatnya."
  },
  {
    "nomor": 10,
    "teks": "وَلاَ شَكَّ أَنَّهَا قَالَتْ لَكَ إِذْ لَمْ تَضَنَّ بِكَ، وَمَلَّتْكَ إِذْ لَمْ تَغَرْ عَلَيْكِ",
    "kosakata": [
      [
        "لَمْ تَضَنَّ بِكَ",
        "لَمْ تَبْخَلْ عَلَيْكَ لِأَنَّهَا أَرَادَتِ التَّخَلُّصَ مِنْكَ.",
        "Tidak merasa sayang/pelit melepaskanmu karena ia memang ingin terbebas darimu."
      ],
      [
        "مَلَّتْكَ إِذْ لَمْ تَغَرْ عَلَيْكِ",
        "كَرِهَتْكَ فَلَمْ تَعُدْ تَغَارُ عَلَيْكَ.",
        "Ia bosan dan membencimu sehingga tidak lagi cemburu padamu."
      ]
    ],
    "makna_arab": "يُبَيِّنُ أَنَّ الحَبِيبَةَ لَمْ تَبْخَلْ عَلَيْهِ بَلْ سَهَّلَتْ لَهُ طَرِيقَ الابْتِعَادِ لِأَنَّهَا كَرِهَتْهُ وَفَقَدَتِ الغَيْرَةَ عَلَيْهِ، وَهَذَا مِنْ أَشَدِّ أَسَالِيبِ السُّخْرِيَةِ، وَفِيهِ «كِنَايَةٌ عَنْ صِفَةٍ» وَهِيَ البُغْضُ وَزَوَالُ المَحَبَّةِ.",
    "makna_indo": "Ia menjelaskan bahwa kekasih itu tidak merasa sayang melepaskannya, melainkan justru memudahkan jalan baginya untuk menjauh karena ia telah bosan dan kehilangan rasa cemburu kepadanya. Ini merupakan salah satu gaya ejekan yang paling tajam, dan mengandung kinayah 'an shifah berupa kebencian serta hilangnya rasa cinta."
  },
  {
    "nomor": 11,
    "teks": "فَإِنَّهَا أَعْذَرَتْ فِي السِّفَارَةِ لَكَ، وَمَا قَصَّرَتْ فِي النِّيَابَةِ عَنْكَ",
    "kosakata": [
      [
        "أَعْذَرَتْ",
        "أَدَّتْ مَا عَلَيْهَا كَامِلًا فَلَمْ تَتْرُكْ عُذْرًا.",
        "Menjalankan tugasnya dengan sempurna tanpa meninggalkan cela."
      ],
      [
        "السِّفَارَةِ",
        "الوِسَاطَةِ وَنَقْلِ الرَّسَائِلِ.",
        "Perantara dan penyampaian pesan."
      ],
      [
        "النِّيَابَةِ",
        "التَّمْثِيلِ وَالقِيَامِ بِالدَّوْرِ عَنْكَ.",
        "Perwakilan dan pembelaan atas namamu."
      ]
    ],
    "makna_arab": "يَقُولُ: لَقَدْ أَدَّتْ دَوْرَهَا كَوَسِيطَةٍ وَمُمَثِّلَةٍ لَكَ عَلَى أَكْمَلِ وَجْهٍ، فَنَقَلَتْ طَلَبَكَ، وَلَكِنَّ هَذَا القَوْلَ ظَاهِرُهُ الـمَدْحُ وَبَاطِنُهُ السُّخْرِيَةُ (التَّهَكُّمُ / Irony).",
    "makna_indo": "Ia berkata: Wanita itu telah menjalankan perannya sebagai perantara dan wakilmu dengan sangat sempurna dalam menyampaikan pesanmu, namun kalimat yang lahiriahnya seperti pujian ini sejatinya bermakna ejekan (tahakkum / irony)."
  },
  {
    "nomor": 12,
    "teks": "زَاعِمَةً أَنَّ المُرُوءَةَ لَفْظٌ أَنْتَ مَعْنَاهُ، وَالإِنْسَانِيَّةَ اسْمٌ أَنْتَ جِسْمُهُ وَهَيُولَاهُ",
    "kosakata": [
      [
        "زَاعِمَةً",
        "مُدَّعِيَةً ادِّعَاءً بَاطِلًا غَيْرَ حَقِيقِيٍّ.",
        "Mengklaim secara palsu dan tidak nyata."
      ],
      [
        "المُرُوءَةَ لَفْظٌ أَنْتَ مَعْنَاهُ",
        "تَدَّعِي أَنَّكَ تُجَسِّدُ كَمَالَ الرُّجُولَةِ وَالأَخْلَاقِ الحَمِيدَةِ.",
        "Mengklaim bahwa engkaulah perwujudan sempurna dari sifat kesatriaan dan akhlak mulia."
      ],
      [
        "الإِنْسَانِيَّةَ اسْمٌ أَنْتَ جِسْمُهُ وَهَيُولَاهُ",
        "«الهَيُولَى»: المَادَّةُ الأُولَى وَالأَصْلُ. أَيْ تَزْعُمُ أَنَّكَ الجَوْهَرُ وَالمِثَالُ الكَامِلُ لِلْإِنْسَانِيَّةِ.",
        "Al-Hayūlā artinya materi dasar dan asal mula. Artinya ia mengklaim bahwa engkaulah substansi inti dan teladan sempurna bagi kemanusiaan."
      ]
    ],
    "makna_arab": "يُوَاصِلُ السُّخْرِيَةَ، فَيَقُولُ إِنَّ حَبِيبَتَكَ بَالَغَتْ فِي مَدْحِكَ، فَزَعَمَتْ أَنَّكَ تُجَسِّدُ الـمُرُوءَةَ كُلَّهَا وَأَنَّكَ المِثَالُ الكَامِلُ لِلْإِنْسَانِيَّةِ، وَهُوَ يَنْقُلُ كَلَامَهَا عَلَى سَبِيلِ الاسْتِهْزَاءِ لَا التَّصْدِيقِ. وَفِيهِ «تَشْبِيهٌ بَلِيغٌ»، و«أُسْلُوبُ قَصْرٍ» بِتَعْرِيفِ طَرَفَيِ الجُمْلَةِ الاسْمِيَّةِ، و«طِبَاقٌ» بَيْنَ «لَفْظٌ» وَ«مَعْنَاهُ».",
    "makna_indo": "Ia melanjutkan ejekannya dengan mengatakan bahwa kekasihmu telah berlebih-lebihan dalam memujimu, sehingga ia mengklaim bahwa engkau mewujud dalam seluruh sifat kesatriaan dan menjadi teladan sempurna kemanusiaan; Ibnu Zaidun mengutip perkataan wanita itu semata-mata untuk mengolok-olok bukan mempercayainya. Di dalamnya terdapat tasybih baligh, uslub qashr dengan mema'rifatkan kedua sisi kalimat nominal, serta thibaq antara kata lafzhun dan ma'nāhu."
  },
  {
    "nomor": 13,
    "teks": "قَاطِعَةً أَنَّكَ انْفَرَدْتَ بِالجَمَالِ، وَاسْتَأْثَرْتَ بِالكَمَالِ، وَاسْتَعْلَيْتَ فِي مَرَاتِبِ الجَلَالِ، وَاسْتَوْلَيْتَ عَلَى مَحَاسِنِ الخِلاَلِ",
    "kosakata": [
      [
        "قَاطِعَةً",
        "جَازِمَةً وَمُؤَكِّدَةً بِلا شَكٍّ.",
        "Menegaskan dan memastikan tanpa keraguan."
      ],
      [
        "انْفَرَدْتَ بِالجَمَالِ",
        "تَمَيَّزْتَ وَحْدَكَ بِالحُسْنِ دُونَ غَيْرِكَ.",
        "Engkau menyendiri/unggul sendirian dalam ketampanan tanpa ada tandingan."
      ],
      [
        "اسْتَأْثَرْتَ بِالكَمَالِ",
        "اخْتَصَصْتَ نَفْسَكَ بِالكَمَالِ كُلِّهِ.",
        "Engkau memonopoli seluruh kesempurnaan hanya untuk dirimu."
      ],
      [
        "اسْتَعْلَيْتَ فِي مَرَاتِبِ الجَلَالِ",
        "ارْتَفَعْتَ إِلَى أَعْلَى دَرَجَاتِ العَظَمَةِ.",
        "Engkau naik tinggi ke derajat keagungan tertinggi."
      ],
      [
        "اسْتَوْلَيْتَ عَلَى مَحَاسِنِ الخِلاَلِ",
        "جَمَعْتَ وَحُزْتَ كُلَّ الفَضَائِلِ وَالأَخْلَاقِ الحَسَنَةِ.",
        "Engkau menguasai dan mengumpulkan seluruh keutamaan serta akhlak terpuji."
      ]
    ],
    "makna_arab": "أَيْ إِنَّهَا ادَّعَتْ أَنَّكَ أَجْمَلُ النَّاسِ، وَأَكْمَلُهُمْ، وَأَرْفَعُهُمْ مَنْزِلَةً، وَأَجْمَعُهُمْ لِلْفَضَائِلِ. وَقُوَّةُ هَذَا المَقْطَعِ تَقُومُ عَلَى المُفَارَقَةِ وَ«التَّهَكُّمِ»؛ إِذْ يَنْتَقِلُ مِنَ الذَّمِّ الصَّرِيحِ إِلَى نَقْلِ مَدِيحٍ مُبَالَغٍ فِيهِ لَا يُرَادُ بِهِ المَدْحُ، وَإِنَّمَا يُرَادُ بِهِ زِيَادَةُ السُّخْرِيَةِ وَالاسْتِهْزَاءِ، مَعَ السَّجْعِ المَتَوَازِنِ بَيْنَ الفَوَاصِلِ (الجَمَالِ، الكَمَالِ، الجَلَالِ، الخِلاَلِ).",
    "makna_indo": "Artinya wanita itu mengklaim bahwa engkau adalah manusia paling tampan, paling sempurna, paling tinggi kedudukannya, dan paling banyak mengumpulkan keutamaan. Kekuatan bagian penutup ini bertumpu pada paradoks dan tahakkum (ironi); ia berpindah dari celaan terang-terangan menuju pengutipan pujian berlebihan yang tidak dimaksudkan untuk memuji, melainkan untuk melipatgandakan ejekan dan hinaan, disertai saja' yang selaras pada setiap akhir jeda kalimat (al-jamāl, al-kamāl, al-jalāl, al-khilāl)."
  }
];
