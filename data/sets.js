/* ============================================================
   SET SOAL PER TAHUN + PAKET MATERI + KONTEN ANALISIS
   Bank Soal Nekropsi Veteriner
   ============================================================ */
window.IMUP = window.IMUP || {};

IMUP.sets = [
  {
    id:'2020-sampling', year:2020, label:'UAS 2020', src:'utama',
    title:'UAS Nekropsi 2020 — Teknik Sampling',
    desc:'4 soal pilihan ganda seputar anamnesa, autolisis, urutan membuka rongga abdomen, dan isi anamnesa.',
    note:'Sumber hanya memuat 5 butir soal, 1 butir tidak lengkap.',
    ids:['sam20_anamnesa_tujuan_kecuali','sam20_autolisis_kecuali','sam20_urutan_abdomen','sam20_anamnesa_isi']
  },
  {
    id:'2021-ak', year:2021, label:'UAS 2021', src:'utama',
    title:'UAS Nekropsi 2021 — Anjing & Kucing',
    desc:'10 soal pilihan ganda: sampling steril, cholestasis, rabies, ligasi saluran cerna, tulang panjang, formalin 10%, dan tekanan negatif.',
    ids:['ak21_distemper_otak_false','ak21_sampel_steril_disseksi','ak21_cholestasis_vesica','ak21_rabies_hipokampus','ak21_ligasi_saluran_cerna','ak21_tulang_panjang_kecuali','ak21_formalin_10_true','ak21_tahap_inspeksi','ak21_tekanan_negatif','ak21_dokumentasi_boleh_tidak']
  },
  {
    id:'2022', year:2022, label:'UAS 2022', src:'utama',
    title:'UAS Nekropsi 2022 — Anjing & Kucing + Penyu',
    desc:'18 soal pilihan ganda: euthanasia, distemper, urolith, cholestasis, livor mortis, nekropsi penyu (Code 1–4, plastron, spesies, umur), dan fiksatif EM/parasit.',
    note:'Digabung dari dua berkas UAS 2022: Anjing & Kucing (kelas A/B) dan Satwa Liar (Penyu).',
    ids:[
      'ak22_mgso4_80','ak22_distemper_kecuali','ak22_urolith_kecuali','ak22_coklat_otak','ak22_rabies_otak','ak22_cholestasis_kecuali','ak22_livor_pucat','ak22_autolisis_cepat',
      'sat22_anamnesa_penyu','sat22_code3_kembung','sat22_code4_nutrisi','sat22_code4_tulang','sat22_plastron_transversal','sat22_darah_tidak_saphena','sat22_carapace_spesies','sat22_umur_humerus',
      'sam22_sem_glutaraldehida','sam22_afa_parasit'
    ]
  },
  {
    id:'2024-uts-rum', year:2024, label:'UTS 2024', src:'utama',
    title:'UTS Nekropsi 2024 — Ruminansia',
    desc:'9 soal pilihan ganda: syarat lokasi, posisi sapi, fiksatif histopatologi, keracunan Lantana, Fasciola, waktu sampling isolasi, tekanan negatif, dan antrak.',
    ids:['rum24_lokasi_kecuali','rum24_posisi_sapi','rum24_fiksatif_histopat','rum24_lantana_kecuali','rum24_fasciola_empedu','rum24_isolasi_waktu','rum24_domba_kecuali','rum24_tekanan_negatif','rum24_antrak']
  },
  {
    id:'2024-uas', year:2024, label:'UAS 2024', src:'utama',
    title:'UAS Nekropsi 2024 — Anjing & Kucing, Satwa Liar, Sampling',
    desc:'13 soal pilihan ganda: euthanasia (MgSO4, KCl), posisi lateral sinister, otak & lyssavirus, badak, jantung ular, bearded dragon, primata, dehidrasi alkohol, dan biopsi.',
    note:'Digabung dari UAS 2024 Anjing & Kucing serta UAS 2024 Satwa Liar & Teknik Sampling (soal esai tidak dimasukkan).',
    ids:[
      'ak24_hcl_eutanasia','ak24_brain_lyssavirus_true','ak24_posisi_lateral_sinister','ak24_mgso4_im','ak24_garam_inggris_mekanisme',
      'sat24_badak_sapi','sat24_jantung_ular','sat24_bearded_dragon','sat24_brain_hemorrhage','sat24_biawak_tekanan_negatif','sat24_primata_prosedur',
      'sam24_biopsi_definisi','sam24_dehidrasi_alkohol'
    ]
  },
  {
    id:'2025-uts-rum', year:2025, label:'UTS 2025', src:'utama',
    title:'UTS Nekropsi 2025 — Ruminansia',
    desc:'7 soal pilihan ganda: sumber anamnesa, goiter, APD, posisi kancil, autolisis ginjal-intestinum, urutan sampling, dan keracunan pakan akut.',
    ids:['rum25_anamnesa_kecuali','rum25_goiter_sampel','rum25_apd_false','rum25_kancil_lateral','rum25_ginjal_autolisis','rum25_urutan_sampling','rum25_keracunan_pakan_kecuali']
  },
  {
    id:'2025-uas-satwa', year:2025, label:'UAS 2025', src:'utama',
    title:'UAS Nekropsi 2025 — Satwa Liar & Sampling',
    desc:'11 soal pilihan ganda: autolisis 3 jam, informasi nekropsi gajah, spikula esofagus penyu, abdomen setelah plastron, alkohol bertingkat, fiksatif, dan label cassette.',
    ids:[
      'sam25_autolisis_3jam','sat25_gajah_informasi_kecuali','sat25_spikula_esofagus_true','sat25_setelah_plastron_abdomen','sam25_histo_hanya_nekropsi_false',
      'sam24_dehidrasi_alkohol','sam25_oxidising_kecuali','sam25_faktor_fiksasi','sam25_makroskopik_organ','sam25_label_pensil','sam25_fiksatif_koagulasi_true'
    ]
  },
  {
    id:'materi-ruminansia', year:2025, label:'Paket Materi', src:'tambahan',
    title:'Paket Materi Ruminansia',
    desc:'Kumpulan soal asli ruminansia (UTS 2024 & 2025) untuk latihan fokus satu topik.',
    ids:['rum25_anamnesa_kecuali','rum25_goiter_sampel','rum25_apd_false','rum25_kancil_lateral','rum25_ginjal_autolisis','rum25_urutan_sampling','rum25_keracunan_pakan_kecuali','rum24_lokasi_kecuali','rum24_posisi_sapi','rum24_fiksatif_histopat','rum24_lantana_kecuali','rum24_fasciola_empedu','rum24_isolasi_waktu','rum24_domba_kecuali','rum24_tekanan_negatif','rum24_antrak']
  },
  {
    id:'materi-anjing-kucing', year:2025, label:'Paket Materi', src:'tambahan',
    title:'Paket Materi Anjing & Kucing',
    desc:'Kumpulan soal asli anjing & kucing (UAS 2021, 2022, 2024) untuk latihan fokus satu topik.',
    ids:[
      'ak21_distemper_otak_false','ak21_sampel_steril_disseksi','ak21_cholestasis_vesica','ak21_rabies_hipokampus','ak21_ligasi_saluran_cerna','ak21_tulang_panjang_kecuali','ak21_formalin_10_true','ak21_tahap_inspeksi','ak21_tekanan_negatif','ak21_dokumentasi_boleh_tidak',
      'ak22_mgso4_80','ak22_distemper_kecuali','ak22_urolith_kecuali','ak22_coklat_otak','ak22_rabies_otak','ak22_cholestasis_kecuali','ak22_livor_pucat','ak22_autolisis_cepat',
      'ak24_hcl_eutanasia','ak24_brain_lyssavirus_true','ak24_posisi_lateral_sinister','ak24_mgso4_im','ak24_garam_inggris_mekanisme'
    ]
  },
  {
    id:'materi-satwa-eksotik', year:2025, label:'Paket Materi', src:'tambahan',
    title:'Paket Materi Satwa Eksotik',
    desc:'Kumpulan soal asli satwa liar & eksotik (UAS 2022 Penyu, 2024, 2025) untuk latihan fokus satu topik.',
    ids:[
      'sat25_gajah_informasi_kecuali','sat25_spikula_esofagus_true','sat25_setelah_plastron_abdomen',
      'sat22_anamnesa_penyu','sat22_code3_kembung','sat22_code4_nutrisi','sat22_code4_tulang','sat22_plastron_transversal','sat22_darah_tidak_saphena','sat22_carapace_spesies','sat22_umur_humerus',
      'sat24_badak_sapi','sat24_jantung_ular','sat24_bearded_dragon','sat24_brain_hemorrhage','sat24_biawak_tekanan_negatif','sat24_primata_prosedur'
    ]
  },
  {
    id:'materi-teknik-sampling', year:2025, label:'Paket Materi', src:'tambahan',
    title:'Paket Materi Teknik Sampling',
    desc:'Kumpulan soal asli teknik sampling (UAS 2020, 2022, 2024, 2025) untuk latihan fokus satu topik.',
    ids:[
      'sam20_anamnesa_tujuan_kecuali','sam20_autolisis_kecuali','sam20_urutan_abdomen','sam20_anamnesa_isi',
      'sam22_sem_glutaraldehida','sam22_afa_parasit',
      'sam24_biopsi_definisi','sam24_dehidrasi_alkohol',
      'sam25_autolisis_3jam','sam25_histo_hanya_nekropsi_false','sam25_oxidising_kecuali','sam25_faktor_fiksasi','sam25_makroskopik_organ','sam25_label_pensil','sam25_fiksatif_koagulasi_true'
    ]
  },
  {
    id:'prediksi-2026', year:2026, label:'Prediksi 2026', src:'prediksi',
    title:'80 Soal Prediksi UAS 2026',
    desc:'80 soal orisinal (20 per topik) disusun dari pola UAS 2020–2025 dan materi gabungan: prosedur, alasan di balik langkah, fiksatif, dan pembahasan tiap opsi.',
    defaultCount:20,
    ids:[
      'pr_rum_01','pr_rum_02','pr_rum_03','pr_rum_04','pr_rum_05','pr_rum_06','pr_rum_07','pr_rum_08','pr_rum_09','pr_rum_10',
      'pr_rum_11','pr_rum_12','pr_rum_13','pr_rum_14','pr_rum_15','pr_rum_16','pr_rum_17','pr_rum_18','pr_rum_19','pr_rum_20',
      'pr_sat_01','pr_sat_02','pr_sat_03','pr_sat_04','pr_sat_05','pr_sat_06','pr_sat_07','pr_sat_08','pr_sat_09','pr_sat_10',
      'pr_sat_11','pr_sat_12','pr_sat_13','pr_sat_14','pr_sat_15','pr_sat_16','pr_sat_17','pr_sat_18','pr_sat_19','pr_sat_20',
      'pr_tek_01','pr_tek_02','pr_tek_03','pr_tek_04','pr_tek_05','pr_tek_06','pr_tek_07','pr_tek_08','pr_tek_09','pr_tek_10',
      'pr_tek_11','pr_tek_12','pr_tek_13','pr_tek_14','pr_tek_15','pr_tek_16','pr_tek_17','pr_tek_18','pr_tek_19','pr_tek_20',
      'pr_ak_01','pr_ak_02','pr_ak_03','pr_ak_04','pr_ak_05','pr_ak_06','pr_ak_07','pr_ak_08','pr_ak_09','pr_ak_10',
      'pr_ak_11','pr_ak_12','pr_ak_13','pr_ak_14','pr_ak_15','pr_ak_16','pr_ak_17','pr_ak_18','pr_ak_19','pr_ak_20'
    ]
  },
  {
    id:'kasus-2026', year:2026, label:'Kasus 2026', src:'prediksi',
    title:'24 Soal Kasus Prediksi 2026',
    desc:'24 vignette kasus (6 per topik): sebagian diadaptasi dari contoh kasus materi (grain overload, hardware disease, distemper, urolith, livor mortis, penyu Code 3/4, piton, bunglon, pinniped TB, fiksasi & pengiriman sampel), sisanya kasus baru bergaya UAS.',
    defaultCount:24,
    ids:[
      'ks01','ks02','ks03','ks04','ks05','ks06','ks07','ks08','ks09','ks10','ks11','ks12',
      'ks13','ks14','ks15','ks16','ks17','ks18','ks19','ks20','ks21','ks22','ks23','ks24'
    ]
  },
  {
    id:'kuis-alat', year:2026, label:'Kuis Kilat', src:'kuis',
    title:'Kuis 30 Alat, Prosedur & Istilah',
    desc:'30 soal kilat menghafal alat nekropsi, istilah (biopsi, autopsi, in situ, the pluck), organ khas ruminansia, dan langkah prosedur.',
    note:'Cocok untuk pemanasan 5–10 menit sebelum mengerjakan set tahunan',
    defaultCount:30,
    ids:[
      'ka01','ka02','ka03','ka04','ka05','ka06','ka07','ka08','ka09','ka10',
      'ka11','ka12','ka13','ka14','ka15','ka16','ka17','ka18','ka19','ka20',
      'ka21','ka22','ka23','ka24','ka25','ka26','ka27','ka28','ka29','ka30'
    ]
  }
];

/* ---------------- analisis tipe soal ---------------- */
IMUP.analysis = {
  insights:[
    {icon:'i-chart', title:'Dari prosedur ke penalaran', text:'Soal UAS 2024–2025 bergeser dari sekadar hafalan menjadi alasan di balik langkah: mengapa lateral sinister, mengapa sampel mikroba diambil lebih awal, mengapa formalin bukan untuk EM.'},
    {icon:'i-flask', title:'4 topik, 4 pola berbeda', text:'Ruminansia menekankan posisi & organ khas; Anjing & Kucing menekankan urutan 10 langkah nekropsi; Teknik Sampling menekankan fiksatif & tissue processing; Satwa Eksotik menekankan reptil, penyu, primata, dan pinniped.'},
    {icon:'i-spark', title:'Soal warisan berulang', text:'Tekanan negatif intrathorak, inspeksi vs disseksi, formalin 10%, autolisis, organ pertama adrenal, dan label pensil muncul berulang lintas tahun.'},
    {icon:'i-brain', title:'Titik beda 2026', text:'Prediksi 2026 menambahkan 80 soal Penalaran + 24 kasus vignette supaya terbiasa membaca temuan makroskopis lalu menghubungkannya dengan prosedur dan sampel yang tepat.'}
  ],
  legacy:[
    {q:'Uji tekanan negatif intrathorak', a:'Tusuk diafragma / intercostae', n:'4 tahun'},
    {q:'Tahap pengamatan eksternal + insisi awal', a:'Inspeksi', n:'3 tahun'},
    {q:'Euthanasia dengan MgSO4', a:'IV, minimal 80% (blokade NMJ)', n:'3 tahun'},
    {q:'Sampel steril diambil saat', a:'Disseksi', n:'3 tahun'},
    {q:'Fiksatif histopatologi rutin', a:'BNF / formalin 10%', n:'4 tahun'},
    {q:'Alkohol bertingkat pada tissue processing', a:'Dehidrasi sel/jaringan', n:'2 tahun'},
    {q:'Label pada tissue cassette', a:'Pensil', n:'2 tahun'},
    {q:'Kecuali sampel keracunan pakan akut', a:'Tulang dan gigi', n:'2 tahun'},
    {q:'Keracunan Lantana camara (kecuali)', a:'Tulang dan gigi', n:'2 tahun'},
    {q:'Nekropsi secepatnya mencegah', a:'Autolisis', n:'2 tahun'},
    {q:'Rabies: organ utama', a:'Otak (hipokampus)', n:'2 tahun'},
    {q:'Telur cacing / parasit diawetkan dengan', a:'AFA & etanol 70%', n:'1 tahun'}
  ],
  plan:[
    {d:'Hari 1', t:'Ruminansia', s:'Posisi rebah lateral sinister, urutan insisi, ciri rumen–reticulum–omasum–abomasum, potongan otak A/B/C, tekanan negatif, antrak, dan keracunan pakan/Lantana. Kerjakan UTS 2024 + 2025.'},
    {d:'Hari 2', t:'Anjing & Kucing', s:'Hafalkan 10 langkah prosedur (timbang → eksternal → kulit → abdomen → thorax → in situ → adrenal → the pluck → GI → kepala/otak), ligasi rektum, dan euthanasia MgSO4/KCl. Kerjakan UAS 2021, 2022, 2024.'},
    {d:'Hari 3', t:'Teknik Sampling', s:'Tujuan & jenis fiksatif (aldehida, oksidator, koagulan), faktor fiksasi (pH 6–8, tebal 4 mm, volume 10–20x, penetrasi 1 mm/jam, ideal 8 jam), tissue processing, label & pengiriman sampel.'},
    {d:'Hari 4', t:'Satwa Eksotik', s:'Reptil (kadal/ular/bunglon), penyu (plastron, Code 1–4, humerus, carapace untuk Code 4), primata, pinniped (blubber, TB lymph node, lambung 3 kompartemen), definisi wildlife OIE & euthanasia.'},
    {d:'Hari 5', t:'Simulasi', s:'UAS 2025 mode Ujian, lanjut 80 soal prediksi 2026 dan 24 soal kasus. Review yang salah saja, lalu bookmark soal yang masih rawan.'}
  ],
  traps:[
    {t:'"Histopatologi di akhir, mikroba di awal?"', d:'Isolasi mikroba diambil paling awal/aseptis sebelum organ dimanipulasi; sampel histopatologi diambil begitu lesi ditemukan lalu langsung difiksasi.'},
    {t:'"Alkohol bertingkat = fiksasi"', d:'Keliru. Alkohol bertingkat adalah dehidrasi. Fiksasi oleh formalin, glutaraldehida, atau fiksatif lain — lihat kata kunci "dehidrasi".'},
    {t:'"Formalin untuk EM"', d:'Tidak. Metanol pada formalin komersial mendenaturasi komponen jaringan. EM memakai glutaraldehida + osmium tetroksida.'},
    {t:'"Biopsi = nekropsi"', d:'Biopsi diambil dari hewan hidup; nekropsi/autopsi dilakukan pada hewan mati. Sitopatologi memeriksa sel dari cairan/aspirasi.'},
    {t:'"Alkohol bikin autolisis?"', d:'Autolisis dicegah dengan fiksasi segera, potongan ≤1 cm, dan volume fiksatif 10:1. Fiksatif berlebih tidak menyebabkan autolisis.'},
    {t:'"Semua benar / kecuali"', d:'Pada soal "kecuali", opsi yang benar adalah pengecualiannya. Baca ulang kata kunci sebelum menjawab.'}
  ]
};
