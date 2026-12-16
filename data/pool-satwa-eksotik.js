/* ============================================================
   POOL SATWA EKSOTIK — soal asli UAS Satwa Liar 2025, Penyu 2022,
   dan UAS 2024 (satwa liar)
   ============================================================ */
window.IMUP = window.IMUP || {};
IMUP.pool = IMUP.pool || {};
Object.assign(IMUP.pool, {

sat25_gajah_informasi_kecuali:{
  t:'Satwa Eksotik',
  q:'Seekor gajah liar mati di sebuah taman nasional. Informasi apa saja yang harus dikumpulkan sebelum melakukan nekropsi, kecuali:',
  o:['Kejadian serupa yang pernah terjadi sebelumnya','Anatomi gajah','Jenis kelamin','Kondisi lingkungan di sekitar tempat kejadian','Status kesehatan sebelumnya'],
  a:1,
  e:'Sebelum nekropsi satwa liar, kumpulkan **riwayat kejadian, jenis kelamin, kondisi lingkungan, dan status kesehatan sebelumnya**. Pengetahuan anatomi normal memang penting bagi pemeriksa, tetapi bukan "informasi kasus" yang dikumpulkan di lapangan; materi menegaskan ketidaktahuan anatomi normal satwa liar justru menjadi salah satu penyebab sulitnya menentukan kematian.',
  w:['Kejadian serupa memberi petunjuk pola kematian (mis. perburuan atau wabah).','Benar — anatomi adalah bekal pemeriksa, bukan informasi kasus yang dikumpulkan sebelum nekropsi.','Jenis kelamin termasuk data dasar yang harus dicatat.','Kondisi lingkungan membantu menilai paparan (air, pakan, cemaran).','Status kesehatan sebelumnya mengarahkan dugaan penyebab kematian.'] 
},
sat25_spikula_esofagus_true:{
  t:'Satwa Eksotik',
  q:'Adanya spikula pada esofagus penyu merupakan suatu abnormalitas. Benar atau salah?',
  o:['Benar','Salah'],
  a:0,
  e:'Spikula (benda asing tajam seperti duri, tulang ikan, atau pecahan plastik) di esofagus penyu merupakan **abnormalitas** yang sering ditemukan pada penyu terdampar. Benda tajam dapat melukai mukosa, menyebabkan peradangan, obstruksi, atau infeksi sekunder. (Sesuai kunci sumber.)',
  w:['Benar — spikula di esofagus penyu adalah temuan abnormal yang harus dicatat.','Kurang tepat — dalam konteks soal, spikula pada esofagus penyu dianggap abnormalitas.'] 
},
sat25_setelah_plastron_abdomen:{
  t:'Satwa Eksotik',
  q:'Saat nekropsi penyu, setelah berhasil memotong plastron, hal selanjutnya yang dilakukan supaya memudahkan observasi organ adalah...',
  o:['Memotong costae untuk mengekspos cavum thorax','Mengambil karapas','Mengambil muskulus pektoralis dan kaki depan','Mengambil muskulus abdomen','Mengambil lambung'],
  a:3,
  e:'Setelah plastron diangkat, **muskulus abdomen** dilepas/diambil untuk membuka rongga koelom dan mengekspos organ visceral. Muskulus pektoralis dan kaki depan diambil kemudian untuk melihat organ toraks bila diperlukan.',
  w:['Costae dipotong pada tahap lebih lanjut untuk mengekspos rongga toraks.','Karapas (cangkang punggung) dipertahankan sebagai pelindung organ dorsal.','Muskulus pektoralis dan kaki depan diambil setelah abdomen terbuka untuk eksplorasi lanjutan.','Benar — muskulus abdomen diambil lebih dulu agar organ koelom mudah diamati.','Lambung tidak perlu diambil pada tahap pembukaan awal.'] 
},
sat22_anamnesa_penyu:{
  t:'Satwa Eksotik',
  q:'Sebelum melakukan nekropsi penyu liar, perlu melakukan...',
  o:['Euthanasia','Morfometrik','Histomorfometrik','Anamnesa'],
  a:3,
  e:'Pada penyu liar yang ditemukan mati/terdampar, langkah pertama adalah **anamnesa** (riwayat penemuan, lokasi, kondisi bangkai, kemungkinan paparan) untuk mengarahkan dugaan penyebab kematian. Euthanasia hanya berlaku untuk hewan hidup; morfometrik/histomorfometrik adalah pengukuran lanjutan.',
  w:['Euthanasia hanya dilakukan pada hewan yang masih hidup.','Morfometrik adalah pengukuran tubuh, dilakukan saat pemeriksaan eksternal.','Histomorfometrik adalah pengukuran jaringan mikroskopis pascaproses.','Benar — anamnesa adalah langkah awal sebelum nekropsi.'] 
},
sat22_code3_kembung:{
  t:'Satwa Eksotik',
  q:'Kondisi bangkai penyu yang membengkak berisi gas menunjukkan bangkai tersebut masuk pada kondisi...',
  o:['Code 1','Code 3','Code 2','Code 4'],
  a:1,
  e:'Kode kondisi bangkai penyu mengikuti derajat dekomposisi: **Code 1** = segar (mati baru), **Code 2** = mulai membusuk (kembung awal, bau), **Code 3** = lanjut (kembung berisi gas, jaringan lunak rusak), **Code 4** = tinggal sisa tulang. Bangkai membengkak berisi gas = **Code 3**.',
  w:['Code 1 adalah bangkai segar, belum membengkak.','Benar — Code 3 menggambarkan dekomposisi lanjut dengan gas.','Code 2 masih tahap awal pembusukan.','Code 4 adalah sisa tulang/rangka.'] 
},
sat22_code4_nutrisi:{
  t:'Satwa Eksotik',
  q:'Bangkai penyu yang masuk Code 4, sampel untuk analisis nutrisi selama hidupnya berupa...',
  o:['Isi lambung','Isi usus','Sisa makanan','Carapace'],
  a:3,
  e:'Pada **Code 4** organ lunak dan isi saluran cerna sudah hilang, sehingga analisis nutrisi dilakukan dari **carapace** (cangkang) yang tersisa — misalnya melalui analisis isotop stabil atau profil mineral/lemak yang terdeposit di tulang/keratin cangkang.',
  w:['Isi lambung sudah tidak ada pada bangkai Code 4.','Isi usus sudah terdekomposisi pada Code 4.','Sisa makanan tidak bertahan pada Code 4.','Benar — carapace adalah sampel yang tersisa untuk analisis nutrisi pada Code 4.'] 
},
sat22_code4_tulang:{
  t:'Satwa Eksotik',
  q:'Kondisi bangkai penyu yang tinggal sisa tulang menunjukkan bangkai tersebut masuk pada kondisi...',
  o:['Code 1','Code 3','Code 2','Code 4'],
  a:3,
  e:'**Code 4** adalah tahap akhir dekomposisi ketika jaringan lunak sudah hilang dan hanya tersisa **tulang/rangka** (termasuk carapace dan plastron).',
  w:['Code 1 adalah bangkai segar.','Code 3 masih memiliki jaringan lunak yang membusuk.','Code 2 adalah pembusukan awal.','Benar — sisa tulang adalah ciri Code 4.'] 
},
sat22_plastron_transversal:{
  t:'Satwa Eksotik',
  q:'Membuka plastron penyu dilakukan dengan cara...',
  o:['Membuka dari carapace','Menggergaji plastron secara longitudinal','Menggergaji plastron secara transversal','Menyayat kulit sekeliling plastron'],
  a:2,
  e:'Plastron dibuka dengan **menggergaji plastron secara transversal** (melintang) pada daerah sambungan tulang, lalu plastron diangkat. Cara ini membuka koelom luas tanpa merusak organ di dalamnya.',
  w:['Pembukaan dimulai dari plastron (sisi ventral), bukan karapas.','Gergaji longitudinal tidak mengikuti sambungan plastron dan berisiko merusak organ.','Benar — plastron digergaji transversal untuk mengangkatnya.','Menyayat kulit saja tidak cukup karena plastron adalah tulang.'] 
},
sat22_darah_tidak_saphena:{
  t:'Satwa Eksotik',
  q:'Pengambilan sampel darah penyu tidak dapat dilakukan melalui...',
  o:['Vena subcarapace','Vena saphena','Vena jugularis','Vena dorso cervicalis'],
  a:1,
  e:'Pada penyu, darah diambil dari **vena subcarapace, vena jugularis, dan vena dorso cervicalis**. **Vena saphena** letaknya di ekstremitas belakang yang tersembunyi/terbungkus dalam cangkang dan tidak praktis diakses untuk venipunktur penyu.',
  w:['Vena subcarapace adalah lokasi umum pengambilan darah penyu.','Benar — vena saphena tidak dipakai untuk pengambilan darah penyu.','Vena jugularis dapat diakses untuk pengambilan darah.','Vena dorso cervicalis adalah lokasi pengambilan darah yang dikenal pada penyu.'] 
},
sat22_carapace_spesies:{
  t:'Satwa Eksotik',
  q:'Bentuk carapace, plastron, dan kepala bangkai penyu penting untuk menentukan...',
  o:['Status nutrisi','Umur','Jenis kelamin','Spesies'],
  a:3,
  e:'**Bentuk dan susunan sisik (scute) carapace, plastron, serta bentuk kepala** adalah karakter morfologi utama untuk **identifikasi spesies** penyu. Umur ditaksir dari tulang (mis. humerus), jenis kelamin dari ekor/kliteralis, dan status nutrisi dari timbunan lemak/otot.',
  w:['Status nutrisi dinilai dari lemak tubuh dan massa otot, bukan bentuk cangkang.','Umur diperkirakan dari tulang seperti humerus atau pertumbuhan scute.','Jenis kelamin ditentukan dari ekor/kliteralis atau gonad.','Benar — carapace, plastron, dan kepala adalah kunci identifikasi spesies.'] 
},
sat22_umur_humerus:{
  t:'Satwa Eksotik',
  q:'Penentuan umur penyu dapat dilakukan dengan mengambil sampel...',
  o:['Kepala','Plastron','Carapace','Humerus'],
  a:3,
  e:'Umur penyu dapat ditaksir dari **humerus** (tulang lengan atas) melalui gambaran garis pertumbuhan/lamina tulang pada potongan melintang. Struktur ini mencerminkan pertumbuhan musiman seperti lingkaran tahun pada pohon.',
  w:['Kepala lebih dipakai untuk identifikasi spesies.','Plastron dipakai untuk identifikasi spesies dan akses rongga tubuh.','Carapace dipakai untuk identifikasi spesies.','Benar — humerus dipakai untuk penentuan umur penyu.'] 
},
sat24_badak_sapi:{
  t:'Satwa Eksotik',
  q:'Nekropsi badak pada prinsipnya sama dengan nekropsi...',
  o:['Sapi','Kambing','Kuda','Unta','Babi'],
  a:0,
  e:'Materi nekropsi satwa liar menyamakan prinsip nekropsi badak dengan **sapi**: hewan besar dengan rongga tubuh luas, posisi rebah lateral sinister, lalu insisi dan pemeriksaan organ mengikuti pola ruminansia besar. (Sesuai kunci sumber.)',
  w:['Benar — prosedur nekropsi badak mengikuti pola sapi.','Kambing berukuran terlalu kecil untuk dijadikan acuan.','Kuda bukan acuan yang dipakai pada materi.','Unta bukan acuan yang dipakai pada materi.','Babi memiliki pola yang berbeda.'] 
},
sat24_jantung_ular:{
  t:'Satwa Eksotik',
  q:'Letak jantung ular berada di...',
  o:['Sepertiga kranial, ventral','Sepertiga kaudal, dorsal','Sepertiga tengah, dorsal','Sepertiga kaudal, ventral'],
  a:0,
  e:'Jantung ular terletak di **sepertiga kranial tubuh, di sisi ventral** — di bawah ribu, dekat persimpangan esofagus dan trakea. Organ ular tersusun memanjang dan bergeser untuk mengikuti bentuk tubuh yang ramping.',
  w:['Benar — jantung ular ada di sepertiga kranial ventral.','Kurang tepat — kaudal adalah region organ reproduksi/ekor.','Kurang tepat — dorsal terlalu dekat tulang punggung.','Kurang tepat — kaudal ventral bukan lokasi jantung ular.'] 
},
sat24_bearded_dragon: {
  t:'Satwa Eksotik',
  q:'Nekropsi bearded dragon dapat dilakukan dengan cara...',
  o:[
    'Posisi rebah lateral kemudian potong ekstremitas kaudal dan dilanjutkan dari incisi kloaka melalui ventral midline menuju ekstremitas kranial dan dilanjutkan ke arah dorsal hingga kembali ke kloaka',
    'Dilakukan mirip dengan nekropsi bunglon',
    'Posisi rebah lateral kemudian potong ekstremitas kaudal dan dilanjutkan incisi dari kloaka menuju dorsal hingga ekstremitas kranial dan dilanjutkan ke arah ventral hingga kembali ke kloaka melalui ventral midline',
    'Dilakukan mirip dengan nekropsi biawak',
    'Posisi rebah dorsal kemudian potong ekstremitas kaudal dan dilanjutkan incisi dari kloaka melalui dorsal midline menuju ekstremitas kranial dan dilanjutkan ke arah dorsal hingga kembali ke kloaka'
  ],
  a:2,
  e:'Bearded dragon (kadal berbadan lebar) dinekropsi dalam **posisi rebah lateral**: ekstremitas kaudal dipotong, incisi dimulai dari kloaka menuju dorsal hingga ekstremitas kranial, lalu dilanjutkan ke ventral dan kembali ke kloaka melalui ventral midline. Pola ini membuka koelom secara luas pada hewan yang bertubuh pipih melebar.',
  w:[
    'Kurang tepat — arah insisi dorsal dan ventral tertukar.',
    'Bunglon adalah hewan berbadan lateral terkompresi; tekniknya berbeda (dibaringkan miring dengan dislokasi tungkai).',
    'Benar — rebah lateral, mulai dari kloaka ke dorsal, ke kranial, lalu ventral midline kembali ke kloaka.',
    'Biawak tidak dijadikan acuan teknik pada soal ini.',
    'Kurang tepat — posisi rebah dorsal dan dorsal midline tidak dipakai untuk bearded dragon.'
  ]
},
sat24_brain_hemorrhage:{
  t:'Satwa Eksotik',
  q:'Temuan post mortem berupa hemoragi, hematoma, dan oedema otak terdapat pada metode eutanasia yaitu...',
  o:['Fire gun, stunning diikuti eksanguinasi','Fire gun, dekapitasi diikuti eksanguinasi','Dislokasi servikal, dekapitasi','Fire gun, stunning','Stunning'],
  a:0,
  e:'Hemoragi, hematoma, dan oedema otak adalah lesi traumatik akibat **penetrasi proyektil/benda tumpul ke jaringan otak** (fire gun atau stunning). Kombinasi **fire gun + stunning diikuti eksanguinasi** adalah metode yang paling lengkap menggambarkan temuan tersebut: trauma mekanis menimbulkan perdarahan lokal, lalu eksanguinasi menuntaskan kematian. (Sesuai kunci sumber.)',
  w:['Benar — fire gun/stunning menimbulkan trauma otak, dilanjutkan eksanguinasi untuk memastikan kematian.','Dekapitasi tidak lazim dikombinasikan dengan fire gun.','Dislokasi servikal dan dekapitasi tidak menyebabkan perdarahan otak traumatik seperti tembakan.','Kurang lengkap — tanpa eksanguinasi bukan rangkaian yang dimaksud.','Stunning saja tidak menjelaskan temuan perdarahan dan edema otak secara lengkap.'] 
},
sat24_biawak_tekanan_negatif:{
  t:'Satwa Eksotik',
  q:'Untuk memeriksa tekanan negatif pada biawak bisa dilakukan dengan menusuk intercostae sehingga udara dapat masuk ke rongga thorak. Benar atau salah?',
  o:['Benar','Salah'],
  a:0,
  e:'Prinsipnya sama dengan mamalia: rongga thorak normal bertekanan **negatif** sehingga paru mengembang. Menusuk **intercostae** membuat udara masuk, paru mengempis, dan gerakan diafragma/paru dapat diamati sebagai bukti tekanan negatif.',
  w:['Benar — menusuk intercostae membuat udara masuk dan membuktikan tekanan negatif rongga thorak.','Kurang tepat — pernyataan ini benar.'] 
},
sat24_primata_prosedur:{
  t:'Satwa Eksotik',
  q:'Prosedur nekropsi primata yang benar adalah...',
  o:[
    'Rebah lateral sinister, insisi dari kloaka ke mandibula, organ diperiksa ex situ saja',
    'Rebah dorsal dengan kepala menjauhi operator, insisi sepanjang midline tubuh hingga mandibula, organ diperiksa in situ dan ex situ',
    'Rebah ventral, insisi dari kepala ke ekor, organ langsung diambil tanpa pemeriksaan in situ',
    'Rebah lateral dexter, insisi dari bahu ke pelvis, organ tidak perlu difiksasi',
    'Rebah dorsal dengan kepala mendekati operator, insisi hanya pada dada'
  ],
  a:1,
  e:'Primata dinekropsi dengan posisi **rebah dorsal, kepala menjauhi operator**, lalu insisi sepanjang **midline tubuh hingga mandibula**. Organ diperiksa **in situ** (letak, warna, cairan, autolisis) kemudian **ex situ** setelah diangkat. Anamnesa dan pemeriksaan eksternal dilakukan lebih dahulu; pada hewan hidup euthanasia dilakukan sebelum nekropsi.',
  w:['Kurang tepat — primata diposisikan rebah dorsal, bukan lateral sinister.','Benar — rebah dorsal, kepala menjauhi operator, insisi midline hingga mandibula, periksa in situ dan ex situ.','Kurang tepat — rebah ventral tidak memberi akses midline yang baik.','Kurang tepat — insisi tidak dari bahu ke pelvis dan fiksasi tetap perlu.','Kurang tepat — kepala menjauhi operator dan insisi mencakup midline tubuh.'] 
}

});
