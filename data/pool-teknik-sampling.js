/* ============================================================
   POOL TEKNIK SAMPLING — soal asli 2020, 2022, 2024, 2025
   ============================================================ */
window.IMUP = window.IMUP || {};
IMUP.pool = IMUP.pool || {};
Object.assign(IMUP.pool, {

sam20_anamnesa_tujuan_kecuali:{
  t:'Teknik Sampling',
  q:'Tujuan dilakukan anamnesa sebelum nekropsi adalah ... kecuali:',
  o:['Membantu diagnosa penyakit','Mengetahui riwayat penyakit hewan','Menentukan hewan sakit atau tidak','Membuat kesimpulan diagnosa penyakit','Mengarahkan tindakan nekropsi'],
  a:3,
  e:'Anamnesa **mengumpulkan data dan mengarahkan** tindakan nekropsi, tetapi tidak dapat dipakai untuk **menyimpulkan diagnosis** secara sepihak. Kesimpulan diagnosis ditegakkan setelah nekropsi dan pemeriksaan penunjang.',
  w:['Anamnesa membantu mengarahkan dugaan diagnosis.','Anamnesa mengungkap riwayat penyakit.','Anamnesa memberi gambaran apakah hewan sakit atau tidak.','Benar — kesimpulan diagnosis tidak dibuat hanya dari anamnesa.','Anamnesa mengarahkan tindakan nekropsi.']
},
sam20_autolisis_kecuali:{
  t:'Teknik Sampling',
  q:'Autolisis pada jaringan atau organ dapat terjadi karena hal berikut, kecuali:',
  o:['Larutan fiksatif konsentrasinya kurang','Larutan fiksatif konsentrasi berlebih','Organ terlalu lama tidak difiksasi','Hewan sudah lama mati'],
  a:1,
  e:'Autolisis dipercepat oleh **fiksatif yang kurang/terlalu encer**, keterlambatan fiksasi, dan postmortem interval yang panjang. **Fiksatif berlebih** tidak menyebabkan autolisis; justru mengawetkan, meski dapat mengeraskan atau menyusutkan jaringan.',
  w:['Fiksatif kurang pekat tidak mampu menghentikan enzim autolitik.','Benar — fiksatif berlebih tidak menyebabkan autolisis.','Keterlambatan fiksasi membiarkan enzim merusak jaringan.','Hewan yang sudah lama mati mengalami autolisis lanjut.']
},
sam20_urutan_abdomen:{
  t:'Teknik Sampling',
  q:'Urutan membuka rongga abdomen hewan coba adalah...',
  o:['Hewan rebah dorsal → insisi midline sampai bawah mandibula → buka kulit sampai subkutan dan otot abdomen','Hewan rebah dorsal → insisi midline sampai bawah mandibula → buka kulit sampai subkutan dan fasia → buka otot abdomen','Hewan rebah dorsal → insisi midline sampai bawah sternum → buka kulit sampai subkutan → buka otot abdomen','Hewan rebah dorsal → insisi midline sampai bawah mandibula → buka kulit sampai subkutan → buka otot abdomen'],
  a:1,
  e:'Urutannya: rebah dorsal → insisi midline dari bawah mandibula → buka kulit hingga **subkutan dan fasia** → buka otot abdomen. Memisahkan fasia memungkinkan kulit terlepas tanpa merusak otot; insisi yang berhenti di sternum tidak cukup mengekspos seluruh rongga abdomen.',
  w:['Kurang tepat — otot abdomen dibuka sebelum fasia dipisahkan.','Benar — kulit dibuka sampai subkutan dan fasia, baru otot abdomen dibuka.','Kurang tepat — insisi berhenti di bawah sternum, tidak sampai mandibula.','Kurang tepat — langkah fasia terlewat.']
},
sam20_anamnesa_isi:{
  t:'Teknik Sampling',
  q:'Anamnesa berisi data tentang...',
  o:['Jenis hewan, gejala klinis, riwayat sakit & obat','Pemilik, jenis hewan, mortalitas','Pemilik, hewan, gejala, riwayat sakit & obat','Riwayat penyakit, vaksinasi & obat'],
  a:2,
  e:'Anamnesa lengkap mencakup **pemilik, identitas hewan, gejala klinis, riwayat sakit, vaksinasi, dan obat**. Opsi lain tidak lengkap karena ada komponen penting yang hilang.',
  w:['Tidak mencantumkan pemilik.','Tidak mencantumkan gejala dan riwayat sakit/obat.','Benar — mencakup pemilik, hewan, gejala, serta riwayat sakit dan obat.','Tidak mencantumkan pemilik dan identitas hewan.']
},
sam22_sem_glutaraldehida:{
  t:'Teknik Sampling',
  q:'Pengawet jaringan untuk analisis scanning electron microscope (SEM) adalah...',
  o:['AFA','Formalin 10%','Glutaraldehide','Larutan Bouin'],
  a:2,
  e:'SEM (dan TEM) membutuhkan preservasi ultrastruktur. **Glutaraldehida** adalah fiksatif pilihan (sering dikombinasi osmium tetroxide sebagai fiksatif sekunder). Formalin 10% kurang baik untuk EM, AFA untuk crustacea, dan larutan Bouin untuk testis.',
  w:['AFA dipakai untuk crustacea/eksoskeleton.','Formalin 10% adalah fiksatif rutin histopatologi, bukan untuk EM.','Benar — glutaraldehida menjaga ultrastruktur untuk SEM/TEM.','Larutan Bouin dipakai untuk fiksasi testis.']
},
sam22_afa_parasit:{
  t:'Teknik Sampling',
  q:'Larutan AFA dan etil alkohol 70% digunakan untuk mengawetkan sampel...',
  o:['Parasit (cacing)','Jamur','Bakteri','Virus'],
  a:0,
  e:'**AFA** (alcohol-formalin-acetic acid) dan **etanol 70%** dipakai untuk mengawetkan **cacing/parasit** agar morfologinya utuh untuk identifikasi. Bakteri dan virus membutuhkan media transport/penyimpanan dingin, bukan AFA.',
  w:['Benar — AFA dan etanol 70% dipakai untuk mengawetkan cacing/parasit.','Jamur umumnya diperiksa dengan preparat khusus, bukan AFA.','Bakteri butuh media transport steril dan rantai dingin.','Virus butuh media transport virus dan suhu dingin.']
},
sam24_biopsi_definisi:{
  t:'Teknik Sampling',
  q:'Pengambilan sampel organ pada hewan yang masih hidup disebut...',
  o:['Biopsy','Autopsy','Cytopathology','Grossing','Necropsy'],
  a:0,
  e:'**Biopsi** adalah pengambilan potongan jaringan/organ dari hewan **hidup**. Autopsi/nekropsi dilakukan pada hewan mati, sitopatologi memeriksa sel, dan grossing adalah pengamatan/deskripsi makroskopis.',
  w:['Benar — biopsi diambil dari hewan yang masih hidup.','Autopsi dilakukan pada hewan yang sudah mati.','Sitopatologi memeriksa sel, bukan pengambilan potongan organ.','Grossing adalah pemeriksaan/deskripsi makroskopis.','Nekropsy adalah pembedahan postmortem.']
},
sam24_dehidrasi_alkohol:{
  t:'Teknik Sampling',
  q:'Perlakuan dengan memasukkan sampel organ ke dalam alkohol bertingkat pada tissue processing bertujuan untuk...',
  o:['Mencegah autolisis','Dehidrasi sel/jaringan','Menghindari pembusukan jaringan','Memberikan kekakuan pada organ','Pengawetan organ'],
  a:1,
  e:'Alkohol bertingkat (mis. 70% → 80% → 95% → absolut) menarik air keluar dari jaringan → **dehidrasi**, syarat agar xilen dan parafin dapat masuk. Pengawetan, pencegahan autolisis, dan pengerasan jaringan adalah tugas **fiksasi**.',
  w:['Mencegah autolisis adalah fungsi fiksasi.','Benar — alkohol bertingkat mendehidrasi jaringan sebelum clearing dan embedding.','Pembusukan dicegah oleh fiksasi dan penyimpanan yang benar.','Kekakuan jaringan muncul akibat fiksasi (koagulasi protein).','Pengawetan adalah tujuan fiksasi.']
},
sam25_autolisis_3jam:{
  t:'Teknik Sampling',
  q:'Untuk mencegah proses autolisis, nekropsi harus dilakukan ... setelah kematian.',
  o:['Maksimal 3 jam','Kapan pun dapat dilakukan','Maksimal 12 jam','Harus sesudah 2 jam','Maksimal 6–8 jam'],
  a:0,
  e:'Autolisis dimulai segera setelah kematian, sehingga nekropsi sedapat mungkin dilakukan **maksimal 3 jam** pasca mati. Setelah 3–6 jam, autolisis makin mengaburkan lesi dan diagnosis menjadi tidak akurat.',
  w:['Benar — nekropsi idealnya maksimal 3 jam setelah kematian.','Kurang tepat — menunda nekropsi membuat autolisis mengaburkan lesi.','12 jam terlalu lama; autolisis lanjut sudah terjadi.','Tidak ada syarat harus menunggu 2 jam.','6–8 jam adalah batas atas materi lain; kunci sumber memilih maksimal 3 jam.']
},
sam25_histo_hanya_nekropsi_false:{
  t:'Teknik Sampling',
  q:'Pengambilan sampel organ untuk pemeriksaan histopatologi hanya bisa dilakukan pada saat nekropsi. Benar atau salah?',
  o:['Benar','Salah'],
  a:1,
  e:'Sampel histopatologi dapat berasal dari **biopsi** (hewan hidup), eksisi bedah, atau nekropsi/autopsi. Jadi nekropsi bukan satu-satunya sumber sampel.',
  w:['Kurang tepat — biopsi dan eksisi bedah juga menghasilkan sampel histopatologi.','Benar — sampel histopatologi dapat berasal dari biopsi, pembedahan, maupun nekropsi.']
},
sam25_oxidising_kecuali:{
  t:'Teknik Sampling',
  q:'Yang termasuk crosslinking fixatives golongan oxidising agents adalah, kecuali...',
  o:['Glutaraldehyde','Potassium dichromate','Potassium permanganate','Chromic acid','Osmium tetroxide'],
  a:0,
  e:'**Glutaraldehida** adalah crosslinking fixative golongan **aldehida** (bekerja seperti formaldehida). Golongan oxidising agents meliputi osmium tetroxide (fiksatif sekunder untuk EM), potasium dikromat, asam kromat, dan potasium permanganat. (Koreksi dari tangkapan layar sumber yang menandai chromic acid.)',
  w:['Benar — glutaraldehida adalah crosslinking aldehida, bukan oxidising agent.','Potasium dikromat termasuk oxidising agent.','Potasium permanganat termasuk oxidising agent.','Chromic acid termasuk oxidising agent.','Osmium tetroxide termasuk oxidising agent untuk EM.']
},
sam25_faktor_fiksasi:{
  t:'Teknik Sampling',
  q:'Faktor yang mempengaruhi fiksasi adalah...',
  o:['Buffer yang digunakan','pH','Suhu','Semua benar','Semua salah'],
  a:3,
  e:'Fiksasi dipengaruhi oleh **jenis buffer, pH (6–8), suhu, konsentrasi, osmolalitas, ketebalan jaringan, durasi, dan volume fiksatif**. Buffer menjaga pH; suhu memengaruhi kecepatan; jaringan tebal menghambat penetrasi.',
  w:['Buffer termasuk faktor yang mempengaruhi fiksasi.','pH termasuk faktor yang mempengaruhi fiksasi.','Suhu termasuk faktor yang mempengaruhi fiksasi.','Benar — buffer, pH, dan suhu semuanya mempengaruhi fiksasi.','Kurang tepat — ketiganya benar-benar mempengaruhi fiksasi.']
},
sam25_makroskopik_organ:{
  t:'Teknik Sampling',
  q:'Hal yang perlu diamati saat pengamatan makroskopik organ adalah...',
  o:['Ukuran','Bentuk','Warna','Semua benar','Semua salah'],
  a:3,
  e:'Pengamatan makroskopik mencakup **ukuran, bentuk, warna**, ditambah letak, konsistensi, bidang sayatan, dan batas lesi. Semua itu menjadi dasar deskripsi patologi anatomi sebelum sampel diambil.',
  w:['Ukuran termasuk yang diamati.','Bentuk termasuk yang diamati.','Warna termasuk yang diamati.','Benar — ukuran, bentuk, dan warna semuanya diamati.','Kurang tepat — ketiganya memang diamati.']
},
sam25_label_pensil:{
  t:'Teknik Sampling',
  q:'Untuk menulis label pada tissue cassette, alat tulis yang tepat adalah...',
  o:['Krayon','Spidol boardmarker','Pulpen','Spidol permanen','Pensil'],
  a:4,
  e:'Label cassette harus bertahan terhadap alkohol, xilen, dan parafin panas. **Pensil (grafit)** bertahan terhadap pelarut organik; tinta spidol/pulpen dapat larut atau luntur saat proses clearing dan embedding.',
  w:['Krayon mudah luntur dan tidak tahan pelarut.','Boardmarker berbasis alkohol mudah larut saat dehidrasi.','Tinta pulpen larut dalam alkohol/xilen.','Spidol permanen pun dapat luntur oleh xilen.','Benar — pensil grafit tahan alkohol, xilen, dan parafin panas.']
},
sam25_fiksatif_koagulasi_true:{
  t:'Teknik Sampling',
  q:'Cairan fiksatif dapat mencegah autolisis karena menyebabkan koagulasi protein. Benar atau salah?',
  o:['Benar','Salah'],
  a:0,
  e:'Fiksatif mengkoagulasi/menstabilkan protein (mis. crosslinking formaldehida) dan menonaktifkan enzim hidrolitik, sehingga **autolisis dan pembusukan bakteri terhambat** dan jaringan menjadi lebih keras.',
  w:['Benar — koagulasi protein menginaktivasi enzim dan menghentikan autolisis.','Kurang tepat — koagulasi protein justru merupakan mekanisme utama fiksasi.']
}

});
