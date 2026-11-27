---
title: White paper keamanan Doughnut Forge
description: Cara Doughnut Forge melindungi file, kunci, dan identitas, dengan bahasa sederhana lalu dengan detail teknis lengkap, beserta cara setiap bagian diperiksa.
lead: Cara Doughnut Forge melindungi file, kunci, dan identitas. Setiap bagian dimulai dengan bahasa sederhana, lalu memberikan detail lengkapnya.
pdf: Unduh white paper (PDF)
lang: id
reference: Ini adalah terjemahan. Versi bahasa Inggris adalah acuannya.
---

## Ringkasan

**Apa yang dilindungi Doughnut Forge.** Doughnut Forge mengenkripsi file, folder, dan catatan sehingga hanya orang yang dituju yang dapat membukanya. Aplikasi ini berjalan di Android, iPhone dan iPad, Mac, dan Windows. Aplikasi ini tidak memiliki server, akun, atau penyimpanan cloud. Kunci dibuat di perangkat, file dienkripsi di perangkat, dan tidak ada apa pun yang keluar dari perangkat kecuali jika orang itu membagikannya.

**Caranya.** Setiap orang memiliki satu identitas: sebuah rahasia berupa 32 byte acak, yang dituliskan sebagai 24 kata pemulihan. Semua kunci milik orang itu dibuat dari rahasia tersebut. Saat sebuah file dienkripsi, file itu dikunci dengan kunci baru miliknya sendiri, lalu kunci itu dikunci secara terpisah untuk setiap orang yang boleh membukanya. Setiap penguncian itu menggunakan dua metode sekaligus: metode klasik yang sudah lama dipercaya, dan metode pascakuantum yang dirancang untuk tahan terhadap serangan komputer kuantum di masa depan. Metode pascakuantum itu adalah standar NIST (NIST adalah National Institute of Standards and Technology milik Amerika Serikat). Penyerang harus membobol keduanya, dengan satu batasan: untuk identitas yang nama publiknya (DID-nya) dari sebelum v3 pernah dibagikan, komputer kuantum di masa depan tetap dapat membangun ulang setiap kunci (bagian 8, “Kelemahan yang ditemukan dan diperbaiki sebelum rilis”). Setiap file baru juga ditandatangani dua kali oleh orang yang membuatnya, sekali lagi dengan satu metode klasik dan satu metode pascakuantum, dan tanda tangan itu mencakup seluruh file. Di perangkat, identitas disimpan dalam keadaan terkunci di bawah kata sandi orang itu, yang diregangkan dengan fungsi yang sengaja dibuat lambat dan boros memori sehingga menebak kata sandi menjadi mahal.

**Apa yang dilihat seseorang.** File dalam format baru yang telah diubah, dipotong, diubah urutannya, atau dicampur dengan file lain tidak terbuka, dan tidak ada apa pun darinya yang disimpan, kecuali jika orang itu menghentikan pembukaan sebuah folder di tengah jalan: dalam hal itu, file yang sudah selesai tetap disimpan (bagian 7.4).

Di komputer Mac atau Windows, jika aplikasi itu sendiri terhenti saat sebuah file sedang dibuka (karena crash atau keluar paksa), salinan sementara dari bagian yang sudah terbuka dapat tertinggal di folder tujuan pembukaannya sampai aplikasi dimulai lagi. Aplikasi mencatat setiap salinan semacam itu sebelum membuatnya dan menghapusnya saat aplikasi dimulai berikutnya; jika aplikasi tidak dapat menjangkau folder itu, aplikasi memberi tahu orang itu di mana salinan itu berada, setelah buka kunci, setiap kali aplikasi dimulai sampai salinan itu hilang (bagian 4.8 dan 8.2). Di iPhone, iPad, dan Android, aplikasi membuka file ke dalam folder pribadinya sendiri, yang dikosongkannya setiap kali aplikasi dimulai.

Aplikasi menyebut kontak sebagai pengirim hanya jika file ditandatangani dengan kunci pada kartu baru kontak tersebut. Jika tidak, aplikasi menunjukkan bahwa pengirimnya tidak dikenal. Nama itu hanya dapat diandalkan sejauh kartunya dapat diandalkan: bandingkan kode kontak.

**Apa yang tidak dilindunginya.**

- Perangkat yang sudah disusupi (malware, atau seseorang yang menguasai perangkat selagi aplikasi tidak terkunci).
- Siapa pun yang memiliki 24 kata pemulihan, atau kata sandi bersama perangkatnya; di iPhone dan iPad dengan Face ID atau Touch ID aktif, juga siapa pun yang memiliki perangkat beserta kode sandinya.
- Apa yang dilakukan penerima dengan sebuah file setelah mereka membukanya. Penerima juga dapat menunjukkan kepada orang lain siapa yang menandatangani sebuah file.
- Apa yang dapat dilihat dari luar sebuah file: ukurannya, namanya di disk, tanggal-tanggalnya, tempat file itu disimpan, dan cara file itu dikirim.
- Kata sandi yang hilang jika kata pemulihan juga hilang. Tidak ada server dan tidak ada jalan lain untuk kembali.
- Komputer kuantum di masa depan, untuk identitas yang DID atau kartu kontaknya dari sebelum v3 pernah dibagikan, untuk setiap file berformat lama (engine 1) yang header-nya menyebut DID itu, dan untuk file yang dikirim ke kontak yang hanya dikenal melalui kartu lama, karena kunci file itu dikunci ke DID lama kontak tersebut (bagian 3.2). Kata pemulihan baru (identitas baru) adalah satu-satunya perbaikan bagi identitas yang terekspos. Memperbarui kontak dengan kartu barunya tidak membantu: DID lama kontak itu ada di kartu lamanya, sehingga seed-nya, dan bersama seed itu kunci barunya, tetap terekspos. Hanya jika kontak itu membuat identitas baru dan membagikan kartunya, file berikutnya terlindungi (bagian 8).
- Siapa pun yang kelak mendapatkan kata pemulihan atau seed suatu identitas. Tidak ada forward secrecy dan tidak ada pencabutan: file disegel untuk kunci jangka panjang setiap penerima yang dibuat dari seed (hanya sisi pengirim di setiap slot yang baru), sehingga siapa pun yang kelak mendapatkan 24 kata pemulihan atau seed itu dapat membuka setiap file yang dikirim ke identitas itu dan yang salinannya telah direkam. Identitas yang bocor tidak dapat dicabut atau diganti kecuali dengan membuat identitas baru, dan file lama tetap dapat dibaca dengan identitas lama.
- Kelemahan pada algoritma yang belum ditemukan siapa pun. Menggunakan dua metode sekaligus membatasi kerugian jika salah satunya dibobol (untuk identitas yang tidak terkena batasan di atas); cara ini tidak dapat menyingkirkan kemungkinan adanya cacat pada keduanya.

**Apa yang baru di format kripto v3.** v3 adalah format file baru, kartu kontak baru, kode kontak baru, dan cara baru untuk menyimpan identitas di bawah kata sandi. v3 menambahkan ML-KEM-1024 dan ML-DSA-87 (pengaturan terkuat dari standar ML-KEM dan ML-DSA milik NIST) ke setiap identitas, menandatangani seluruh file dengan tanda tangan klasik sekaligus tanda tangan pascakuantum, mengikat setiap bagian file ke setiap bagian lainnya, hanya menampilkan kisaran kasar untuk jumlah orang yang dituju sebuah file dan untuk panjang namanya (jumlah penerima yang hanya dikenal melalui kartu lama tetap terlihat persis), dan menyimpan identitas dengan pengaturan kata sandi yang jauh lebih kuat. v3 juga membuat kunci X25519 dan Ed25519 setiap identitas dari seed melalui label tersendiri, sehingga DID dan kode kontak setiap identitas berubah satu kali (bagian 2.3). Setiap file `.vlt2` yang dibuat oleh versi sebelumnya tetap dapat dibuka.

**Tentang dokumen ini.** Dokumen ini menjelaskan Doughnut Forge 3.0.0, rilis yang memperkenalkan format kripto v3. Doughnut Forge belum pernah menjalani audit keamanan dari pihak luar: belum ada audit oleh kriptografer manusia. Tinjauan yang dijelaskan di bagian 11.7 dilakukan oleh peninjau AI. Setiap bagian dibuka dengan ringkasan singkat dalam bahasa sederhana, lalu memberikan detail teknis lengkap, dan diakhiri dengan “Cara hal ini diperiksa”: apa yang diuji, dan bagaimana caranya. Glosarium ada di bagian akhir. Dalam dokumen ini, membuka file berarti apa yang dilakukan Dekripsi di aplikasi.

---

## 1. Prinsip desain

**Singkatnya.** Doughnut Forge bekerja sepenuhnya di perangkat, membuat setiap kunci dari satu rahasia, dan menggunakan metode yang sudah lama mapan (“klasik”) bersama metode pascakuantum untuk setiap file baru dan setiap kartu kontak baru. Aplikasi ini dibangun dari standar yang dipublikasikan dan banyak digunakan, dan menolak file, kartu, atau identitas apa pun yang tata letaknya tidak persis sesuai dengan formatnya.

1. **Selalu offline.** Aplikasi tidak membuat koneksi jaringannya sendiri: tidak ada akun, tidak ada proses masuk, tidak ada analitik, tidak ada laporan crash, tidak ada pemeriksaan pembaruan. (Apple, Google, dan Microsoft dapat mengumpulkan laporan crash melalui sistem operasi jika orang itu mengizinkannya di pengaturan sistem itu sendiri; aplikasi sendiri tidak mengirim apa pun. Agar laporan seperti itu dapat dibaca, setiap build iPhone dan iPad disertai nama-nama fungsi milik aplikasi itu sendiri, yang hanya dikirim ke Apple, bersama unggahan build. Build Mac 3.0.0 tidak menyertakannya.) Tidak ada server yang dapat menyimpan kunci, melihat siapa berkomunikasi dengan siapa, atau dipaksa menyerahkan apa pun. Di iPhone, iPad, dan Android, Doughnut Forge gratis untuk diunduh dan digunakan, termasuk enkripsi teks dan membuka apa pun yang dikirim kepada Anda. Mengenkripsi file, foto, dan video adalah pembelian satu kali. Pembelian sepenuhnya ditangani oleh App Store atau Google Play: aplikasi toko itu sendiri dan sistem operasi yang berkomunikasi dengan toko. Aplikasi meminta kepada sistem harga, lembar pembelian toko, dan apakah pembelian itu dimiliki; di Android, aplikasi juga mengonfirmasi pembelian. Di iPhone dan iPad, aplikasi hanya menghitung pembelian yang telah ditandatangani App Store dan telah diperiksa StoreKit di perangkat. Di Android, aplikasi memeriksa setiap pembelian di perangkat terhadap tanda tangan Google Play, dengan kunci publik aplikasi dari Google Play. Pemeriksaan ini dilakukan sebelum enkripsi file diaktifkan atau pembelian dikonfirmasi ke Google Play. Pembelian yang gagal dalam pemeriksaan ini tidak dihitung sama sekali. Di iPhone, iPad, dan Android, pembelian yang tersimpan disegel dengan kunci yang disimpan di penyimpanan aman perangkat. Jika segelnya tidak cocok, enkripsi file menunggu sampai toko mengonfirmasi pembelian. Mengenkripsi teks dan membuka apa pun yang dikirim kepada orang itu tetap berfungsi. Apple atau Google melihat bahwa akun toko telah membelinya, seperti pada pembelian apa pun; keduanya tidak melihat file, kunci, kontak, atau identitas, dan aplikasi tidak mengirim apa pun kepada keduanya. Di iPhone dan iPad, catatan App Store yang telah diperiksa tentang unduhan pertama sebelum 3.0.0 juga dihitung sebagai pembelian. Enkripsi file diblokir lagi hanya jika toko itu sendiri melaporkan bahwa pembelian telah dikembalikan dananya atau tidak lagi dimiliki; jika toko tidak dapat dihubungi, tidak ada yang berubah. Mengenkripsi teks dan membuka apa pun yang dikirim kepada orang itu tidak pernah diblokir. Mac dan Windows adalah aplikasi berbayar, dibeli satu kali di tokonya masing-masing, tanpa pembelian dalam aplikasi. Apa yang menunjukkan hal ini berbeda menurut platform. Di setiap platform, kode aplikasi sendiri tidak berisi panggilan jaringan dan tidak memakai plugin jaringan, dan kebijakan kontennya hanya mengizinkan layar aplikasi terhubung ke inti aplikasi itu sendiri. Di Android, build rilis juga tidak menyertakan izin untuk menggunakan internet dan izin untuk melihat koneksi jaringan. Jadi Android sendiri memblokir setiap koneksi dari aplikasi, termasuk dari pustaka pembelian. Di Mac, iPhone, iPad, dan Windows, sistem tidak memblokir koneksi (pengaturan sandbox aplikasi Mac mengizinkan koneksi keluar), jadi di sana hal ini hanya bergantung pada kode aplikasi.
2. **Satu identitas, dari satu rahasia.** Identitas seseorang adalah satu rahasia acak 256-bit, yang disebut seed. Setiap kunci privat dibuat darinya, sehingga 24 kata pemulihan mengembalikan setiap kunci, di perangkat apa pun.
3. **Hibrida secara default.** “Hibrida” berarti dua metode digunakan bersama. Setiap pertukaran kunci (langkah yang memungkinkan seorang penerima, dan hanya penerima itu, memulihkan kunci sebuah file) menggunakan algoritma klasik dan algoritma pascakuantum bersama-sama, dan setiap tanda tangan v3 dibuat dua kali, sekali dengan masing-masing jenis. Penyerang harus membobol keduanya, kecuali untuk identitas yang DID-nya dari sebelum v3 pernah dibagikan: bagian 8 menjelaskan batasan itu.
4. **Komponen standar, tanpa primitif baru.** Primitif adalah blok bangunan kriptografi dasar, seperti algoritma sandi. Doughnut Forge menggunakan AES-256-GCM, X25519, Ed25519, ML-KEM (FIPS 203), ML-DSA (FIPS 204), SHA-2, HKDF, dan Argon2id, dari pustaka Rust open source yang terpelihara. Aplikasi ini menggabungkannya; aplikasi ini tidak menciptakan algoritma sandi.
5. **Satu kunci untuk satu tugas.** Setiap kunci digunakan untuk satu tujuan, dipisahkan dari setiap kunci lain oleh labelnya sendiri di HKDF (fungsi standar yang mengubah satu rahasia menjadi beberapa kunci yang independen).
6. **Tolak, jangan menebak.** Paket v3, kartu v2, atau identitas yang tata letaknya tidak persis sesuai dengan formatnya akan ditolak. (Metadata yang disegel dan identitas yang tersimpan berbentuk JSON: pembacanya mewajibkan kolom-kolomnya dan mengabaikan kolom lain; bagian 4.2 dan 5.2.) Tidak ada apa pun dari sebuah file yang ditampilkan di layar, diberi nama, atau disimpan sampai setiap pemeriksaan lolos (bagian 4.8 menjelaskan pengecualiannya).
7. **File yang dibuat dengan versi sebelumnya dapat dibuka selamanya.** Setiap format yang pernah ditulis aplikasi dalam file `.vlt2`, termasuk v3, tetap dapat dibaca. Tidak ada kata pemulihan yang pernah berubah. v3 membuat satu pengecualian untuk kunci: kunci X25519 dan Ed25519, dan bersama keduanya DID dan kode kontak, berubah satu kali untuk memperbaiki sebuah kelemahan (bagian 8); file yang disegel untuk kunci lama tetap dapat dibuka.
8. **Inti aplikasi memeriksa semuanya sendiri.** Inti aplikasi, yang ditulis dengan Rust, tidak memercayai apa yang dikirim oleh layar aplikasi: inti itu membaca sendiri identitas yang tersimpan saat membuka kunci, dan memeriksa setiap path, kunci, dan tanda tangan. Inti itu menyimpan identitas yang dibuatnya sendiri pada empat saat: ketika identitas dibuat (setelah pemeriksaan kata pemulihan, atau ketika orang itu melewatinya), dipulihkan, diberi kata sandi baru, atau ditulis ulang saat buka kunci (bagian 5.3). Selain menghapusnya ketika orang itu menghapus identitas (Hapus identitas, yang hanya diizinkan inti selagi identitas itu tidak terkunci), satu-satunya perubahan lain yang disimpannya adalah nama baru untuk identitas yang tersimpan. Nama adalah satu-satunya bagian identitas tersimpan yang berasal dari layar; inti memeriksanya terhadap aturan nama ketika identitas dibuat, dipulihkan, atau diganti namanya. Inti itu tidak pernah menyimpan identitas yang dikirim oleh layar, dan tidak pernah menimpa identitas lain yang tersimpan.

<details class="checked">
<summary>Cara hal ini diperiksa</summary>

Pengujian otomatis membaca pengaturan aplikasi Android untuk memeriksa bahwa build rilis tidak menyertakan izin untuk menggunakan internet dan izin untuk melihat koneksi jaringan. Pustaka pembelian akan menambahkan keduanya. Kebijakan konten aplikasi, yang ditetapkan dalam konfigurasinya, hanya mengizinkan layar aplikasi terhubung ke inti aplikasi itu sendiri; tidak ada pengujian otomatis yang membacanya. Pengujian otomatis memeriksa bahwa perintah buka kunci tidak mengambil identitas dari layar dan justru membaca identitas yang tersimpan. Pengujian lain memeriksa bahwa tidak ada perintah yang menyimpan identitas yang dikirim oleh layar, bahwa pembuatan identitas menyimpan tepat identitas yang dibuat inti, dan hanya setelah pemeriksaan kata pemulihan atau setelah orang itu memilih untuk melewatinya, bahwa pemulihan yang menimpa identitas lain yang tersimpan ditolak dan tidak membuka apa pun, dan bahwa pembuatan dan pemulihan menolak nama yang ditolak oleh aturan nama aplikasi (tanpa menghitung spasi, tab, dan jeda baris di kedua ujung: lebih dari 64 karakter, tidak ada yang terlihat, atau karakter kontrol atau karakter arah) sebelum kunci apa pun dibuat atau kata pemulihan apa pun digunakan. Pengujian otomatis memeriksa bahwa enkripsi file ditolak di inti aplikasi selama enkripsi file diblokir, apa pun yang dikirim layar, bahwa teks tidak pernah diblokir, dan bahwa di Mac dan Windows tidak ada yang pernah diblokir. Di iPhone dan iPad, pengujian memeriksa bahwa catatan App Store yang telah diperiksa tentang unduhan pertama sebelum 3.0.0 dihitung sebagai pembelian. Pengujian juga memeriksa bahwa enkripsi file diblokir lagi hanya berdasarkan jawaban jelas dari toko itu sendiri (di Android hanya jika Google Play menjawab dan pembelian tidak tercantum; tidak pernah karena galat, saat offline, atau karena jawaban yang tidak jelas), dan bahwa pembelian baru dikonfirmasi setelah Google Play melaporkannya sebagai sudah dibayar. Pengujian lain memeriksa bahwa pembelian yang tersimpan dan salinannya yang disegel selalu ditulis bersama. Kunci yang sesaat tidak dapat dibaca tidak pernah memblokir apa pun. Jika kunci tidak ada atau pembelian yang tersimpan diubah di luar aplikasi, enkripsi file menunggu jawaban toko. Pengujian lain memeriksa bahwa setiap pembelian Android diperiksa terhadap tanda tangan Google Play sebelum dihitung atau dikonfirmasi. Pembelian yang gagal dalam pemeriksaan ini tidak pernah mengaktifkan enkripsi file, dan tidak pernah menonaktifkannya lagi. Di iPhone dan iPad, pemeriksaannya adalah milik StoreKit sendiri; pengujian mencakup cara inti aplikasi menerapkan jawabannya, bukan kode Swift yang membacanya. Setiap prinsip lainnya diperiksa di bagian yang menjelaskannya.

</details>

---

## 2. Kunci dari kata pemulihan

**Singkatnya.** Identitas seseorang adalah satu rahasia berupa 32 byte acak. 24 kata pemulihan adalah rahasia yang sama itu yang dituliskan sebagai kata-kata, sehingga kata-kata itu mengembalikan setiap kunci. v3 menambahkan dua kunci baru yang dibuat dari rahasia yang sama, dan kini membuat kedua kunci klasik dari rahasia itu melalui label tersendiri, alih-alih menggunakan rahasia itu sendiri sebagai kunci. Tidak ada yang perlu membuat cadangan baru. Nama publik identitas (DID-nya) dan kode kontaknya berubah satu kali, di v3.

### 2.1 Seed

Identitas adalah satu seed 32 byte yang diambil dari sumber acak aman milik sistem operasi saat identitas dibuat. 24 kata pemulihan adalah seed itu yang dituliskan dengan daftar kata BIP-39 bahasa Inggris (daftar standar berisi 2.048 kata yang dipublikasikan): kata-kata itu mengodekan seed itu sendiri, dengan checksum BIP-39, sehingga pemulihan dari kata-kata itu mengembalikan 32 byte yang persis sama.

Seed tidak pernah disimpan dalam bentuk terbuka. Di perangkat, seed hanya disimpan di dalam blob identitas, disegel di bawah kata sandi orang itu (bagian 5). Selama aplikasi tidak terkunci, seed disimpan di memori yang dikunci dan dijaga (disediakan oleh pustaka libsodium) dan dihapus saat aplikasi terkunci.

### 2.2 Apa yang dibuat dari seed

<figure class="diagram">
<svg viewBox="0 0 810 515" role="img" aria-labelledby="keys-title">
<title id="keys-title">Setiap kunci dibuat dari seed, dan seed adalah 24 kata pemulihan</title>
<defs><marker id="k-arrow" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#94a3b8"/></marker></defs>
<g fill="none" stroke="#94a3b8" stroke-width="2">
<rect x="10" y="10" width="200" height="40" rx="10"/>
<path d="M110 50V98" marker-end="url(#k-arrow)"/>
<rect x="10" y="100" width="200" height="40" rx="10"/>
<path d="M110 140V440"/>
<path d="M110 176H468" marker-end="url(#k-arrow)"/>
<rect x="470" y="160" width="300" height="32" rx="8"/>
<path d="M110 220H468" marker-end="url(#k-arrow)"/>
<rect x="470" y="204" width="300" height="32" rx="8"/>
<path d="M110 264H468" marker-end="url(#k-arrow)"/>
<rect x="470" y="248" width="300" height="32" rx="8"/>
<path d="M110 308H468" marker-end="url(#k-arrow)"/>
<rect x="470" y="292" width="300" height="32" rx="8"/>
<path d="M110 352H468" marker-end="url(#k-arrow)"/>
<rect x="470" y="336" width="300" height="32" rx="8"/>
<path d="M110 396H468" marker-end="url(#k-arrow)"/>
<rect x="470" y="380" width="300" height="32" rx="8"/>
<path d="M110 440H468" marker-end="url(#k-arrow)"/>
<rect x="470" y="424" width="300" height="32" rx="8"/>
<path d="M770 176H790V486H772" marker-end="url(#k-arrow)"/>
<path d="M770 264H790"/>
<rect x="470" y="470" width="300" height="32" rx="8"/>
</g><g font-size="14" fill="#334155">
<text x="110" y="35" text-anchor="middle">24 kata pemulihan</text>
<text x="122" y="80" font-size="12" fill="#64748b">BIP-39: 32 byte yang sama</text>
<text x="110" y="125" text-anchor="middle">Seed (32 byte)</text>
<text x="122" y="170" font-size="12" fill="#64748b">HKDF, label: doughnut-forge v3 x25519 secret</text>
<text x="480" y="181">Pasangan kunci X25519 (diubah di v3)</text>
<text x="122" y="214" font-size="12" fill="#64748b">HKDF, label: doughnut-forge v3 ed25519 seed</text>
<text x="480" y="225">Kunci tanda tangan Ed25519 (diubah di v3)</text>
<text x="122" y="258" font-size="12" fill="#64748b">HKDF, label: doughnut-forge ml-kem-768 seed</text>
<text x="480" y="269">Pasangan kunci ML-KEM-768</text>
<text x="122" y="302" font-size="12" fill="#64748b">HKDF, label: doughnut-forge v3 ml-kem-1024 seed</text>
<text x="480" y="313">Pasangan kunci ML-KEM-1024 (baru di v3)</text>
<text x="122" y="346" font-size="12" fill="#64748b">HKDF, label: doughnut-forge v3 ml-dsa-87 seed</text>
<text x="480" y="357">Pasangan kunci ML-DSA-87 (baru di v3)</text>
<text x="122" y="390" font-size="12" fill="#64748b">HKDF, label: doughnut-forge contact-store v1</text>
<text x="480" y="401">Kunci penyimpanan kontak</text>
<text x="122" y="434" font-size="12" fill="#64748b">HKDF, label: doughnut-forge contact-store id v1</text>
<text x="480" y="445">Nama file penyimpanan kontak</text>
<text x="480" y="491">DID (nama publik identitas)</text>
</g></svg>
</figure>

| Kunci | Cara dibuat | Sejak | Berubah di v3? |
|---|---|---|---|
| **Pasangan kunci X25519** | HKDF-SHA256 (tanpa salt, seed, label `doughnut-forge v3 x25519 secret`) menjadi 32 byte, digunakan sebagai rahasia X25519 (pustaka X25519 melakukan clamping padanya, seperti yang ditetapkan RFC 7748). Sebelum v3: seed itu sendiri adalah rahasia X25519 | **v3** | Berubah |
| **Kunci tanda tangan Ed25519** | HKDF-SHA256 (tanpa salt, seed, label `doughnut-forge v3 ed25519 seed`) menjadi 32 byte, digunakan sebagai kunci rahasia Ed25519 (RFC 8032). Sebelum v3: seed itu sendiri adalah kunci rahasia Ed25519 | **v3** | Berubah |
| Pasangan kunci ML-KEM-768 | HKDF-SHA256 (tanpa salt, seed, label `doughnut-forge ml-kem-768 seed`) menjadi 64 byte, digunakan sebagai seed FIPS 203 (d, lalu z) | rilis pertama | Tidak |
| DID | `did:forge:z` + base58 (alfabet Bitcoin) dari 1.218 byte (0x12 0x01, kunci publik X25519, kunci publik ML-KEM-768) | rilis pertama | Tata letak sama; berubah satu kali di v3, karena kunci publik X25519-nya adalah kunci yang baru |
| Kunci penyimpanan kontak | HKDF-SHA256 (tanpa salt, seed, label `doughnut-forge contact-store v1`) menjadi 32 byte | 0.4.x | Tidak |
| Nama file penyimpanan kontak | 8 byte dari HKDF-SHA256 (tanpa salt, seed, label `doughnut-forge contact-store id v1`) | 0.4.x | Tidak |
| **Pasangan kunci ML-KEM-1024** | HKDF-SHA256 (tanpa salt, seed, label `doughnut-forge v3 ml-kem-1024 seed`) menjadi 64 byte, digunakan sebagai seed FIPS 203 (d, lalu z) | **v3** | Baru |
| **Pasangan kunci ML-DSA-87** | HKDF-SHA256 (tanpa salt, seed, label `doughnut-forge v3 ml-dsa-87 seed`) menjadi 32 byte, digunakan sebagai seed FIPS 204 (ξ) | **v3** | Baru |

DID (decentralised identifier, pengenal terdesentralisasi) adalah nama publik identitas: sebuah string yang boleh dimiliki siapa pun dan yang menyebut dua kunci publik orang itu (X25519 dan ML-KEM-768). Pasangan kunci adalah sebuah kunci privat, yang dirahasiakan, beserta kunci publiknya, yang boleh dibagikan.

### 2.3 Apa artinya

- **Apa yang tetap.** Kunci ML-KEM-768, kunci penyimpanan kontak, dan nama file penyimpanan kontak sama persis, byte demi byte, dengan yang dibuat oleh setiap versi rilis yang memilikinya.
- **Tidak ada kunci yang dipublikasikan atau digunakan v3 untuk file baru yang berupa seed itu sendiri.** Sebelum v3, seed itu sendiri adalah rahasia X25519 dan kunci rahasia Ed25519. Di v3, setiap kunci dibuat dari seed melalui HKDF dengan label tersendiri. Bagian 8 menjelaskan alasannya (“Kelemahan yang ditemukan dan diperbaiki sebelum rilis”).
- **Tidak ada yang membuat cadangan baru.** Kunci X25519, Ed25519, ML-KEM-1024, dan ML-DSA-87 yang baru berasal dari seed yang sama melalui label tersendiri, sehingga kata pemulihan yang sudah dimiliki orang memulihkan kunci-kunci itu.
- **Label baru digunakan sekali.** Setiap label baru muncul tepat satu kali di aplikasi dan berbeda dari setiap label lain.
- **Tetap untuk selamanya.** Keempat label baru, bentuk seed ML-KEM 64 byte, dan bentuk seed ML-DSA 32 byte tidak dapat berubah setelah v3 dirilis, karena mengubahnya akan mengubah kunci setiap identitas.
- **DID dan kode kontak berubah satu kali.** DID tetap hanya menyebut sebuah kunci publik X25519 dan kunci publik ML-KEM-768, dengan tata letak yang sama. Di v3, kunci publik X25519-nya adalah kunci baru, yang dibuat melalui HKDF, dan kunci ML-KEM-768-nya tidak berubah, sehingga DID setiap identitas, dan bersamanya kode kontaknya, berubah satu kali, di v3. Pada buka kunci pertama di v3, identitas yang tersimpan ditulis ulang agar menyebut DID baru (bagian 5.3). Kunci ML-KEM-1024 dan ML-DSA-87 dibawa oleh kartu kontak v2 (bagian 6), bukan oleh DID.
- **File lama tetap dapat dibuka.** File yang dibuat sebelum v3 disegel untuk kunci X25519 lama. Aplikasi masih membuat kunci lama itu dari seed (seed itu sendiri, digunakan sebagai rahasia X25519), hanya di memori, untuk membuka file yang disegel untuk kunci itu (file yang dibuat sebelum v3, dan file baru dari orang yang masih memiliki kartu lama) dan untuk mengenali DID lama, lalu membuangnya setelahnya. Kunci lama itu tidak pernah dipublikasikan: kunci itu tidak pernah dimasukkan ke DID, kartu kontak, kode kontak, atau file, dan aplikasi menolak membuat kartu atau kode kontak untuk DID lama.
- **Batasannya.** DID atau kartu yang dibagikan sebelum v3 tidak dapat ditarik kembali. Untuk identitas yang DID lamanya pernah dibagikan, perbaikan ini tidak menghilangkan kelemahan itu; hanya kata pemulihan baru (identitas baru) yang menghilangkannya (bagian 8).

<details class="checked">
<summary>Cara hal ini diperiksa</summary>

Identitas uji yang dibuat oleh rilis sebelumnya disimpan sebagai file beku, dan pengujian otomatis memeriksa bahwa setiap kunci yang tidak berubah masih persis sama dan bahwa DID lama masih dikenali sebagai milik identitas itu sendiri. Kunci publik X25519 dan Ed25519 yang baru serta DID yang baru dibandingkan dengan nilai yang dihitung secara terpisah, oleh sebuah generator yang menjalankan HKDF sendiri, bukan melalui kode aplikasi. Pengujian lebih lanjut memeriksa bahwa tidak ada nilai yang dipublikasikan (DID, kartu v2, kunci yang dicakup kode kontak, sebuah paket) yang memiliki rangkaian 8 byte yang sama dengan seed, rahasia-rahasia baru, atau kunci publik lama; bahwa kode aplikasi menggunakan seed secara langsung sebagai kunci hanya di satu modul, yaitu modul yang membuka dan mengenali apa yang dibuat sebelum v3; dan pengujian itu menyimulasikan serangan yang dijelaskan di bagian 8: dari DID lama, seed-seed kandidat menemukan seed yang asli, dan dari DID baru, tidak ada satu pun yang menemukannya. Kedua kunci pascakuantum baru dipatok pada nilai yang diharapkan yang tetap. Implementasi ML-KEM dan ML-DSA kedua yang independen (hanya digunakan untuk pengujian, tidak pernah di aplikasi) membuat kunci-kunci baru itu dari seed yang sama secara mandiri, dan harus mendapatkan kunci yang identik. Sebuah pengujian juga membaca kode aplikasi untuk memeriksa bahwa setiap label baru digunakan tepat satu kali dan berbeda dari setiap label lain.

</details>

---

## 3. Algoritma, dan alasan setiap algoritma dipilih

**Singkatnya.** File dikunci dengan AES-256, algoritma sandi modern yang paling banyak digunakan. Kunci setiap file dilindungi dua kali, sekali dengan metode yang sudah lama dipercaya dan sekali dengan metode yang lebih baru yang dirancang untuk tahan terhadap komputer kuantum di masa depan, dan setiap file ditandatangani dengan dua cara yang sama. Kata sandi diregangkan dengan fungsi yang membuat setiap tebakan memakan waktu dan memori. Nama persisnya ada di tabel di bawah.

| Tugas | Algoritma | Parameter |
|---|---|---|
| Mengenkripsi konten, metadata, slot kunci, trailer, dan identitas | AES-256-GCM | kunci 256-bit, nonce 96-bit, tag 128-bit |
| Pertukaran kunci ke seorang penerima | X25519 + ML-KEM-1024 (ML-KEM-768 untuk kontak yang dikenal melalui kartu lama) | ML-KEM-1024: kategori NIST 5 (ML-KEM-768: kategori 3); X25519 sekitar 128-bit klasik |
| Tanda tangan pada file dan kartu | Ed25519 + ML-DSA-87, keduanya wajib | kategori NIST 5 untuk ML-DSA-87 |
| Kata sandi menjadi kunci | Argon2id | 256 MiB, 3 putaran, 1 jalur (identitas baru, dan setiap identitas setelah buka kunci pertamanya di 3.0.0) |
| Derivasi dan pelabelan kunci | HKDF-SHA256 | RFC 5869 |
| Hash | SHA-512 (hash header, transkrip konten), SHA-256 (di dalam HKDF, pengikatan slot, kode kontak) | |

Kategori keamanan NIST berkisar dari 1 sampai 5; kategori 5 adalah yang tertinggi, sebanding kekuatannya dengan AES-256.

### 3.1 AES-256-GCM

AES-GCM adalah algoritma sandi jenisnya yang paling banyak diimplementasikan, cepat di setiap platform tempat aplikasi berjalan, dan algoritma ini memeriksa keluarannya sendiri: setiap pesan terenkripsi membawa tag 16 byte, dan setiap perubahan pada byte terenkripsi atau pada data tambahan yang terikat padanya (associated data) membuat dekripsi gagal. Kunci 256-bit memberikan margin yang lebar, termasuk terhadap komputer kuantum yang menjalankan pencarian Grover, serangan kuantum terbaik yang diketahui terhadap algoritma sandi seperti AES.

AES-GCM memiliki dua titik lemah yang diketahui, dan v3 menutup keduanya melalui desainnya:

- **Nonce yang berulang berakibat fatal.** Nonce adalah “angka yang digunakan sekali”: nilai yang tidak boleh berulang di bawah kunci yang sama. Di v3, setiap kunci yang menggunakan nonce tetap mengenkripsi tepat satu pesan (setiap slot kunci, metadata, dan trailer); blob identitas menggunakan nonce acak baru dan salt baru pada setiap pembungkusan; penyimpanan kontak menggunakan nonce acak 96-bit baru pada setiap penyimpanan di bawah satu kunci jangka panjang, dengan peluang pengulangan yang dapat diabaikan pada jumlah penyimpanan yang dilakukan seseorang; dan kunci potongan menggunakan penghitung 64-bit yang menolak untuk berputar kembali ke awal (bagian 4.6).
- **AES-GCM tidak berkomitmen pada kuncinya.** Satu ciphertext dapat dibuat sedemikian rupa sehingga dapat didekripsi dengan dua kunci yang berbeda. v3 menyimpan komitmen terhadap kunci file di header, di dalam bagian yang ditandatangani, dan pembaca memeriksanya sebelum memercayai apa pun yang didekripsi (bagian 4.5).

### 3.2 X25519 + ML-KEM-1024 (dan ML-KEM-768)

Salinan kunci file milik setiap penerima dilindungi oleh dua pertukaran kunci sekaligus: X25519 (Diffie-Hellman kurva eliptik, telah banyak diteliti dan digunakan secara luas) dan ML-KEM (mekanisme enkapsulasi kunci berbasis lattice yang distandardisasi NIST dalam FIPS 203). Kedua rahasia bersama itu digabungkan sehingga hasilnya dirancang untuk tetap rahasia selama salah satu dari keduanya tetap aman (bagian 4.4). X25519 melindungi dari cacat yang mungkin ditemukan kelak pada algoritma pascakuantum yang masih muda; ML-KEM melindungi dari komputer kuantum di masa depan yang mampu membobol X25519. Sejak v3 hal itu berlaku karena membobol kunci X25519 sebuah identitas hanya memberikan kunci itu, yang dibuat dari seed melalui HKDF, bukan seed itu sendiri. Hal itu tidak berlaku untuk identitas yang DID-nya dari sebelum v3 pernah dibagikan, atau untuk file engine 1 yang header-nya menyebut DID lama itu: di sana komputer kuantum dapat memulihkan seed, dan bersamanya kunci ML-KEM (bagian 8, “Kelemahan yang ditemukan dan diperbaiki sebelum rilis”).

v3 menggunakan **ML-KEM-1024** (kategori keamanan NIST 5, set yang disebut oleh suite CNSA 2.0 milik NSA Amerika Serikat) untuk setiap identitas. **ML-KEM-768** (kategori 3) tetap digunakan hanya untuk satu kasus: mengirim ke kontak yang dikenal aplikasi hanya dari kartu lama (v1), yang kunci ML-KEM-1024-nya tidak dimiliki aplikasi. Kunci ML-KEM-768 kontak itu berasal dari DID-nya. Ketika kontak itu membagikan kartu v2, “Perbarui kartu kontak” mengganti kontak lama dengan kartu itu, dengan tetap mempertahankan nama kontak, dan file yang dikirim ke kontak itu sesudahnya menggunakan ML-KEM-1024. Jika kartu itu justru ditambahkan dengan “Tambah kontak” sebagai kontak terpisah, kontak lama tetap ada, ditandai “Kartu lama: minta yang baru”, dan file yang dikirim ke kontak lama itu tetap menggunakan jenis slot ini sampai kontak itu dihapus. Slot jenis ini memiliki batasannya sendiri: slot ini disegel untuk kunci X25519 di DID lama kontak itu, yang merupakan seed kontak itu yang digunakan secara langsung (bagian 8, “Kelemahan yang ditemukan dan diperbaiki sebelum rilis”). Komputer kuantum yang cukup besar, atau pembobolan klasik terhadap Curve25519, dapat memulihkan seed kontak itu dari DID lama dan membuka slot itu, sehingga untuk slot itu desain hibrida tidak memberikan perlindungan terhadap penyerang semacam itu, bahkan ketika pengirimnya menggunakan v3. Memperbarui kontak itu dengan kartu barunya tidak menghilangkan hal ini: DID lamanya ada di kartu lama, sehingga seed-nya, dan bersama seed itu kunci barunya, tetap terekspos. Hanya jika kontak itu membuat identitas baru (kata pemulihan baru) dan membagikan kartunya, hal ini hilang untuk file berikutnya.

### 3.3 Ed25519 + ML-DSA-87

Setiap file v3 dan setiap kartu kontak v2 membawa dua tanda tangan atas pesan yang sama: Ed25519 (RFC 8032) dan ML-DSA-87 (FIPS 204, kategori NIST 5, set CNSA 2.0). ML-DSA-87 digunakan sebagai ML-DSA murni (antarmuka eksternal FIPS 204 dengan string konteks), bukan HashML-DSA. Keduanya harus lolos; jika salah satunya gagal, file atau kartu itu ditolak. Karena itu pemalsu harus membobol skema klasik sekaligus skema pascakuantum, dengan batasan yang sama: untuk identitas yang DID-nya dari sebelum v3 pernah dibagikan, komputer kuantum yang memulihkan seed juga memiliki kedua kunci tanda tangan (bagian 8).

- Tanda tangan Ed25519 diperiksa dalam mode ketat, yang menolak tanda tangan yang ditulis dalam bentuk tidak standar dan kunci publik berorde kecil (small-order: kunci lemah yang dapat membuat sebuah tanda tangan lolos untuk lebih dari satu pesan).
- ML-DSA-87 menandatangani dan memeriksa dengan string konteks tersendiri untuk setiap penggunaan (`doughnut-forge v3 package`, `doughnut-forge card v2`), sehingga tanda tangan yang dibuat untuk satu tujuan tidak dapat digunakan ulang untuk tujuan lain.

### 3.4 Penandatanganan ML-DSA hedged

ML-DSA dapat menandatangani secara deterministik, atau secara “hedged”, dengan mencampurkan 32 byte acak baru ke setiap tanda tangan. v3 selalu menandatangani secara hedged, dengan byte acak yang diambil dari satu-satunya sumber keacakan aplikasi (bagian 10), tidak pernah dari generator milik sebuah pustaka. Penandatanganan hedged adalah default FIPS 204 dan mempersulit serangan fault dan side-channel terhadap penandatanganan. Penandatanganan Ed25519 bersifat deterministik, sebagaimana didefinisikan oleh RFC 8032.

### 3.5 Argon2id

Kata sandi yang melindungi identitas diregangkan dengan Argon2id (RFC 9106), varian Argon2 yang direkomendasikan, fungsi memory-hard yang memenangkan Password Hashing Competition. Memory-hard berarti setiap tebakan kata sandi membutuhkan blok memori yang besar, yang membatasi seberapa jauh perangkat keras khusus dapat menebak lebih cepat. Identitas baru, dan setiap identitas setelah buka kunci pertamanya di 3.0.0, menggunakan **memori 256 MiB, 3 putaran, dan 1 jalur**, dengan salt baru 16 byte (nilai acak yang membuat kunci setiap identitas tersimpan berbeda, bahkan untuk kata sandi yang sama) dan keluaran 32 byte (bagian 5). Pengaturan ini dipilih demi kekuatan daripada kecepatan, dan diukur di Mac, emulator Android, Pixel 6a, dan iOS Simulator (bagian 9.6).

### 3.6 SHA-256, SHA-512, dan HKDF

Fungsi hash mengubah masukan apa pun menjadi sidik jari pendek dengan panjang tetap; mengubah satu byte masukan saja mengubah sidik jari itu sepenuhnya.

- **HKDF-SHA256** mengubah satu rahasia menjadi beberapa kunci yang independen, masing-masing terikat pada labelnya sendiri. v3 menggunakannya untuk kunci identitas yang baru, subkunci file, komitmen, dan kunci pembungkus setiap slot.
- **SHA-512** membuat hash dari seluruh header (`H_hdr`) dan dari aliran potongan terenkripsi (transkrip `T`); kedua hash itulah yang dicakup oleh tanda tangan. Keluarannya yang 64 byte memberikan margin tabrakan (collision) yang lebar.
- **SHA-256** membuat hash dari kunci publik ML-KEM penerima dan ciphertext-nya di dalam pengikatan slot, dan membuat kode kontak.

### 3.7 Catatan tentang pustaka

Kode pascakuantum berasal dari pustaka RustCrypto `ml-kem` dan `ml-dsa`. Keduanya masih muda: belum ada yang mencapai versi 1.0 (`ml-kem` 0.3.x, `ml-dsa` 0.1.x). Karena itu keduanya diperiksa terhadap data uji NIST sendiri dan terhadap implementasi kedua yang independen (libcrux) di setiap platform uji (bagian 11). libcrux hanya digunakan dalam pengujian dan tidak pernah disertakan di aplikasi.

<details class="checked">
<summary>Cara hal ini diperiksa</summary>

ML-KEM-768, ML-KEM-1024, dan ML-DSA-87 diperiksa terhadap data uji yang dipublikasikan NIST: pembuatan kunci, enkapsulasi dan dekapsulasi, penandatanganan, dan pemeriksaan tanda tangan semuanya harus memberikan jawaban NIST yang persis. Ketiganya juga diperiksa silang terhadap libcrux, implementasi kedua yang independen: untuk 3 seed tetap dan 200 seed acak baru, keduanya harus memberikan kunci, ciphertext, rahasia bersama, dan tanda tangan yang identik, dan masing-masing harus menerima keluaran yang lain. Pengujian otomatis memeriksa bahwa tanda tangan Ed25519 yang dibuat dengan kunci publik lemah (berorde kecil), yang akan diterima pemeriksaan biasa untuk pesan apa pun, ditolak, bahwa tanda tangan ML-DSA-87 yang dibuat tanpa string konteksnya ditolak, dan bahwa dua tanda tangan atas pesan yang sama berbeda (karena penandatanganannya hedged) sementara keduanya tetap lolos.

</details>

---

## 4. Format file v3

**Singkatnya.** File v3 memiliki empat bagian: pembuka singkat, header yang memuat salinan terkunci dari kunci file, konten terenkripsi dalam potongan-potongan, dan blok penutup berisi tanda tangan. Setiap bagian terikat pada setiap bagian lainnya, sehingga sebuah bagian tidak dapat diubah, dipindahkan, dihapus, atau dipinjam dari file lain tanpa file itu ditolak. Header diberi padding sehingga hanya menampilkan kisaran kasar untuk jumlah orang yang dituju file itu dan untuk panjang namanya. Satu pengecualian: jumlah penerima yang hanya dikenal melalui kartu lama terlihat persis (bagian 4.3).

File v3 (di bawah ini disebut paket) adalah satu file atau, untuk sebuah catatan, byte yang sama dalam bentuk teks: Base64 standar dengan padding (RFC 4648), pada barisnya sendiri di antara `-----BEGIN FORGE ENCLAVE-----` dan `-----END FORGE ENCLAVE-----`. Muatan (payload) di dalamnya adalah byte mentah file, folder yang dikemas sebagai arsip tar, atau teks UTF-8 sebuah catatan (bagian 4.6). Paket ini mempertahankan magic `VLT2` (empat byte yang menandai jenis file) dan ekstensi `.vlt2`, sehingga pendaftaran jenis file di setiap platform tetap seperti semula, dan menyatakan “engine 3” di pembukanya.

```
+--------------------------------------------------------------+
| Part A  preamble      12 bytes                               |
|         "VLT2", engine 3, suite 1, header length             |
+--------------------------------------------------------------+
| Part B  header                                               |
|         file salt                                            |
|         slot count (padded)                                  |
|         key slots, one per person, plus dummies, shuffled    |
|         key commitment                                       |
|         sealed metadata (name, type, padded)                 |
+--------------------------------------------------------------+
| Part C  chunks        the content, compressed, encrypted,    |
|                       up to 1 MiB each, the last one final   |
+--------------------------------------------------------------+
| Part D  trailer       7,331 bytes: the sealed signer block   |
|                       (public keys and both signatures)      |
+--------------------------------------------------------------+
  end of file: nothing may follow
```

Bilangan bulat ditulis little-endian kecuali diberi tanda BE (big-endian). `||` berarti digabungkan.

### 4.1 Bagian A: pembuka (preamble, 12 byte)

| Offset | Ukuran | Kolom | Nilai |
|---|---|---|---|
| 0 | 4 | magic | `VLT2` |
| 4 | 2 | engine | 3 |
| 6 | 2 | suite | 1 |
| 8 | 4 | header_len | panjang Bagian B, paling besar 10 MiB |

**Suite 1** terdiri atas: slot kunci X25519 + ML-KEM-1024 (kind 2) atau X25519 + ML-KEM-768 (kind 1), AES-256-GCM, HKDF-SHA256, hash header dan transkrip SHA-512, serta tanda tangan Ed25519 + ML-DSA-87. Pembaca hanya menerima suite yang dikenalnya (saat ini, suite 1) dan melaporkan suite lain sebagai “Dibuat oleh versi yang lebih baru”, sebelum mencoba kunci apa pun. Suite berikutnya (misalnya pertukaran kunci cadangan) dapat ditambahkan tanpa versi engine lain.

### 4.2 Bagian B: header

| Ukuran | Kolom | Catatan |
|---|---|---|
| 32 | file_salt | acak baru; salt untuk setiap HKDF di bawah |
| 2 | slot_count | jumlah yang diberi padding (bagian 4.3), 4 sampai 1.024 |
| slot_count × 1.169 atau 1.649 | slots | diacak; lihat 4.4 |
| 32 | commitment | HKDF(kunci paket, file_salt, `doughnut-forge v3 commit`) |
| 4 | meta_len | panjang meta_ct (metadata ber-padding + tag 16 byte) |
| meta_len | meta_ct | AES-256-GCM(K_meta, nonce berupa 12 byte nol, metadata ber-padding): ciphertext \|\| tag 16 byte |

Metadata disegel dengan seluruh Bagian A dan Bagian B sampai dengan komitmen sebagai associated data-nya, sehingga salt, slot, jumlah, atau komitmen yang diubah membuat metadata gagal dibuka.

Metadata itu sendiri adalah objek JSON UTF-8 kecil dengan kolom-kolom berikut:

| Kolom | Nilai |
|---|---|
| `real_name` | nama asli (string) |
| `original_extension` | ekstensinya (string), atau `null` |
| `mime_type` | jenis media tetap (string): `application/octet-stream` untuk file, `application/x-tar` untuk folder, `text/plain` untuk catatan |
| `lucide_icon` | nama ikon (string) |
| `payload_type` | `"text"` (catatan), `"file"` atau `"directory"` (folder) |

Pembaca mewajibkan kolom-kolom ini (`original_extension` boleh `null` atau dihilangkan) dan mengabaikan kolom lain; urutan kunci JSON dan spasi tidak berpengaruh. Tidak ada ID yang disimpan: ID progres yang digunakan aplikasi selama bekerja adalah nilai acak terpisah yang hanya disimpan di memori.

### 4.3 Padding: jumlah slot dan metadata

Tanpa padding, header akan menunjukkan berapa banyak orang yang dapat membuka sebuah paket dan kira-kira seberapa panjang nama file-nya. v3 menyembunyikan keduanya di balik langkah-langkah tetap.

**Jumlah slot.** Jumlah slot dibulatkan ke atas menjadi 4, 8, 16, 32, atau 64, lalu ke kelipatan 64 berikutnya, paling banyak 1.024. Slot tambahan itu adalah slot tiruan (dummy): slot kind 2 yang disegel oleh kode yang sama untuk pasangan kunci ML-KEM-1024 dan X25519 sekali pakai yang dibuat dari keacakan baru, masing-masing membungkus 32 byte acak. Ukurannya sama dengan slot kind 2 yang asli dan dirancang agar tampak seperti slot asli. Penulis lalu mengacak semua slot, yang asli maupun tiruan, dengan pengacakan Fisher-Yates yang menolak hasil acak yang akan membuatnya bias, sehingga setiap urutan sama mungkinnya dan posisi sebuah slot tidak mengungkapkan apa pun. Pembaca mencoba slot satu per satu secara berurutan sampai salah satunya terbuka; slot tiruan tidak pernah terbuka. Pembaca menolak jumlah slot yang bukan salah satu dari jumlah ber-padding itu.

**Metadata.** JSON metadata diikuti oleh satu byte 0x80 dan byte-byte nol, sampai ukuran terkecil dari 512, 1.024, 2.048, ... byte yang cukup (paling besar 8 MiB). Pembaca menolak padding dalam bentuk lain.

Apa yang tidak disembunyikan padding: byte kind slot tidak dienkripsi (terlihat secara terbuka), dan slot tiruan selalu kind 2, sehingga jumlah slot kind 1 menunjukkan persis berapa banyak penerima yang hanya dikenal melalui kartu lama (bukan siapa mereka). Lihat bagian 8.3.

### 4.4 Slot kunci

Setiap penerima, dan pengirim, mendapat satu slot yang memuat kunci paket (disebut juga DEK, data encryption key atau kunci enkripsi data: 32 byte acak) yang dibungkus untuk mereka. Orang yang tercantum dua kali mendapat satu slot.

| Ukuran | Kolom |
|---|---|
| 1 | kind: 1 = X25519 + ML-KEM-768; 2 = X25519 + ML-KEM-1024 |
| 32 | kunci publik X25519 efemeral (baru untuk setiap slot) |
| 1.088 (kind 1) atau 1.568 (kind 2) | ciphertext ML-KEM |
| 48 | kunci paket yang dibungkus: 32 byte + tag 16 byte |

Satu slot berukuran 1.169 byte (kind 1) atau 1.649 byte (kind 2). Slot milik pengirim sendiri selalu kind 2. Kind 1 hanya digunakan untuk kontak yang dikenal aplikasi hanya dari kartu lama (v1), dan disegel untuk kunci X25519 dan ML-KEM-768 di DID lama kontak itu; terhadap komputer kuantum, atau pembobolan klasik terhadap Curve25519, oleh seseorang yang memiliki DID lama itu, slot ini tidak memberikan perlindungan (bagian 3.2). “Efemeral” berarti dibuat baru untuk satu penggunaan ini lalu dibuang.

**Penggabung (combiner).** Untuk setiap slot:

```
x_ss     = X25519(ephemeral secret, recipient X25519 public key)    refused if all zero
k_ss     = ML-KEM.Encaps(recipient ML-KEM public key, m)            m: 32 fresh random bytes
wrap_key = HKDF-SHA256(
             salt = file_salt,
             ikm  = k_ss || x_ss,
             info = "doughnut-forge v3 slot" || kind
                    || ephemeral X25519 public key || recipient X25519 public key
                    || SHA-256(recipient ML-KEM public key) || SHA-256(ML-KEM ciphertext))
           to 32 bytes
wrapped  = AES-256-GCM(wrap_key, 12 zero bytes, package key,
                       AAD = "VLT2" || engine (u16) || suite (u16) || file_salt || kind (1 byte))
```

`kind` adalah satu byte, baik di info maupun di AAD. `"VLT2" || engine || suite` di AAD adalah 8 byte yang sama yang mengawali pembuka (bagian 4.1).

- Desain ini meniru X-Wing dan penggabung hibrida generik IETF, tanpa menjadi salah satu dari keduanya (penggabungnya sendiri adalah HKDF-SHA256, sehingga bukti keamanan keduanya tidak berlaku secara langsung): kunci pembungkus bergantung pada kedua rahasia bersama dan terikat pada kedua kunci publik X25519, kunci publik ML-KEM, dan ciphertext-nya, sehingga kunci itu dirancang untuk tetap rahasia jika X25519 atau ML-KEM tetap aman.
- Hasil X25519 yang seluruhnya nol (berorde rendah, low-order) ditolak, saat penyegelan maupun saat pembukaan.
- Kunci publik ML-KEM penerima harus lolos pemeriksaan masukan FIPS 203 sebelum apa pun disegel untuknya.
- Di sini, nonce nol yang tetap (fixed) aman digunakan karena setiap kunci pembungkus mengenkripsi tepat satu pesan.
- Salt file di HKDF dan di associated data mengikat slot ke paket ini: slot yang disalin ke paket lain tidak terbuka.

### 4.5 Kunci paket dan komitmen kunci

Kunci paket itu sendiri tidak pernah mengenkripsi apa pun. Empat nilai dibuat darinya, masing-masing dengan HKDF-SHA256 (salt = file_salt, masukan = kunci paket) dan labelnya sendiri:

| Label | Ukuran | Kegunaan |
|---|---|---|
| `doughnut-forge v3 commit` | 32 | komitmen kunci, disimpan di header |
| `doughnut-forge v3 meta` | 32 | K_meta: menyegel metadata (satu pesan, nonce nol) |
| `doughnut-forge v3 chunk` | 32 | K_chunk: menyegel setiap potongan (nonce penghitung) |
| `doughnut-forge v3 trailer` | 32 | K_trailer: menyegel blok penanda tangan (satu pesan, nonce nol) |

**Mengapa ada komitmen.** Tanpa komitmen, seorang pengirim dapat membuat satu paket yang slot-slotnya memberikan kunci paket yang berbeda kepada penerima yang berbeda, sehingga setiap penerima melihat konten yang berbeda di bawah tanda tangan yang sama. Pembaca membandingkan komitmen yang tersimpan dengan komitmen yang dihitungnya dari kunci yang dibukanya, dalam waktu konstan (memakan waktu yang sama apa pun byte-nya, sehingga waktunya tidak mengungkapkan apa pun), sebelum membuka apa pun yang lain; ketidakcocokan membuat paket itu ditolak. Komitmen berada di dalam header yang di-hash dan ditandatangani.

Selain salinan terkunci dari kunci paket di slot kunci, komitmen adalah satu-satunya nilai di header yang dihitung langsung dari kunci paket. Komitmen aman untuk disimpan: HKDF bersifat satu arah, labelnya memisahkannya dari setiap kunci yang dibuat dari kunci paket yang sama, dan kunci paket selalu baru untuk setiap paket. Sebuah pengujian memeriksa bahwa byte yang tersimpan tidak memiliki rangkaian 8 byte yang sama dengan kunci paket atau dengan salah satu dari tiga subkunci yang dibuat darinya (bagian 11.6).

### 4.6 Bagian C: potongan

Muatannya adalah byte mentah sebuah file; folder yang dikemas sebagai arsip tar (format GNU) dengan path relatif, ukuran, waktu terakhir diubah, dan izin setiap file, serta di Mac, iPhone, iPad, dan Android ID pengguna dan grup numeriknya (nol di Windows); atau teks UTF-8 sebuah catatan. Muatan itu dikompresi dengan Zstandard (pembaca menerima aliran Zstandard apa pun yang valid; penulis menggunakan level −3, multithread), lalu dipotong menjadi potongan-potongan berukuran paling besar 1 MiB. Kompresi dilakukan sebelum enkripsi karena data terenkripsi tampak acak dan tidak dapat dikompresi setelahnya; apa artinya hal ini bagi ukuran yang dilihat pengamat dijelaskan dalam peringatan tentang metadata di bagian 8.2.

| Ukuran | Kolom |
|---|---|
| 1 | flag: 0x01 = masih ada potongan berikutnya, 0x02 = akhir |
| 4 | len: panjang ciphertext, paling besar 1 MiB |
| len | ciphertext |
| 16 | tag GCM |

```
H_hdr   = SHA-512(Part A || Part B)
nonce_i = 4 zero bytes || i (u64 BE)
AAD_i   = H_hdr || i (u64 BE) || flag || len (u32, as on the wire)
T       = SHA-512 over every chunk's bytes (flag || len || ciphertext || tag), in order
```

`i` dihitung mulai dari 0. `chunk_count` (bagian 4.7) adalah jumlah potongan, termasuk potongan akhir. Penulis mengisi setiap potongan kecuali yang terakhir dengan tepat 1 MiB data terkompresi; potongan terakhir memuat sisanya dan boleh kosong (ketika data terkompresi tepat merupakan kelipatan 1 MiB). Pembaca menerima panjang berapa pun sampai 1 MiB.

- Indeks potongan, flag akhir, dan panjangnya semuanya berada di dalam pemeriksaan setiap potongan, dan setiap potongan terikat pada header yang persis. Potongan yang diubah urutannya, potongan yang secara keliru ditandai sebagai potongan akhir, panjang yang diubah, atau potongan yang dipindahkan dari paket lain gagal dibuka.
- Indeks adalah penghitung 64-bit dengan penambahan yang diperiksa: penghitung itu menolak berputar kembali ke awal alih-alih menggunakan ulang sebuah nonce.
- Potongan terakhir selalu membawa flag akhir (dan boleh kosong). Pembaca menolak nilai flag lain, potongan setelah potongan akhir, panjang di atas 1 MiB (sebelum membacanya), dan paket yang berakhir sebelum potongan akhirnya. Karena itu, paket yang dipotong pada batas potongan mana pun ditolak.

### 4.7 Bagian D: trailer dan tanda tangan (7.331 byte)

```
M        = "doughnut-forge v3 package" || 0x00 || H_hdr || T || chunk_count (u64 BE)
ed_sig   = Ed25519.Sign(sender's Ed25519 key, M)
dsa_sig  = ML-DSA-87.Sign(sender's ML-DSA-87 key, M, context "doughnut-forge v3 package", hedged)
block    = Ed25519 public key (32) || ML-DSA-87 public key (2,592)
           || ed_sig (64) || dsa_sig (4,627)                                  = 7,315 bytes
trailer  = AES-256-GCM(K_trailer, 12 zero bytes, block,
                       AAD = H_hdr || T || chunk_count (u64 BE))              = 7,331 bytes
```

- **Tanda tangan mencakup konten.** M mencakup hash header (jadi setiap slot, komitmen, dan metadata yang disegel), transkrip setiap potongan, dan jumlah potongan. Setiap penerima mengetahui kunci paket, sehingga seorang penerima dapat membangun ulang potongan-potongannya; tetapi tanpa kunci privat pengirim, ia tidak dapat membuat tanda tangan yang lolos. (Di engine 2, tanda tangan hanya mencakup header.)
- **Kedua tanda tangan harus lolos.** Ed25519 diperiksa dalam mode ketat; ML-DSA-87 dengan konteksnya.
- **Hanya penerima yang melihat siapa yang menandatangani.** Blok penanda tangan disegel dengan kunci yang dibuat dari kunci paket, sehingga kunci publik pengirim tersembunyi dari siapa pun yang tidak dapat membuka paket itu.
- **Tidak boleh ada apa pun setelah trailer.** Satu byte saja setelahnya membuat paket itu ditolak.

### 4.8 Urutan pemeriksaan oleh pembaca

<figure class="diagram">
<svg viewBox="0 0 900 586" role="img" aria-labelledby="reader-title">
<title id="reader-title">Urutan aplikasi memeriksa file v3 sebelum menyimpan apa pun darinya</title>
<defs><marker id="r-arrow" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#94a3b8"/></marker></defs>
<g fill="none" stroke="#94a3b8" stroke-width="2">
<rect x="190" y="10" width="480" height="44" rx="8"/>
<path d="M430 54V66" marker-end="url(#r-arrow)"/>
<rect x="190" y="68" width="480" height="44" rx="8"/>
<path d="M430 112V124" marker-end="url(#r-arrow)"/>
<rect x="190" y="126" width="480" height="44" rx="8"/>
<path d="M430 170V182" marker-end="url(#r-arrow)"/>
<rect x="190" y="184" width="480" height="44" rx="8"/>
<path d="M430 228V240" marker-end="url(#r-arrow)"/>
<rect x="190" y="242" width="480" height="44" rx="8"/>
<path d="M430 286V298" marker-end="url(#r-arrow)"/>
<rect x="190" y="300" width="480" height="44" rx="8"/>
<path d="M430 344V356" marker-end="url(#r-arrow)"/>
<rect x="190" y="358" width="480" height="44" rx="8"/>
<path d="M430 402V414" marker-end="url(#r-arrow)"/>
<rect x="190" y="416" width="480" height="44" rx="8"/>
<path d="M430 460V472" marker-end="url(#r-arrow)"/>
<rect x="190" y="474" width="480" height="44" rx="8"/>
<path d="M430 518V530" marker-end="url(#r-arrow)"/>
<rect x="190" y="532" width="480" height="44" rx="8"/>
<path d="M190 90H172" marker-end="url(#r-arrow)"/>
<rect x="10" y="68" width="160" height="44" rx="8"/>
<path d="M190 206H172" marker-end="url(#r-arrow)"/>
<rect x="10" y="184" width="160" height="44" rx="8"/>
<path d="M670 148H700"/>
<path d="M670 264H700"/>
<path d="M670 322H700"/>
<path d="M670 380H700"/>
<path d="M670 438H700"/>
<path d="M670 496H700"/>
<path d="M700 148V496"/>
<path d="M700 322H718" marker-end="url(#r-arrow)"/>
<rect x="720" y="278" width="170" height="88" rx="8"/>
</g><g font-size="13" fill="#334155">
<text x="200" y="37">1. Baca magic dan engine</text>
<text x="200" y="95">2. Suite dikenal? Header paling besar 10 MiB?</text>
<text x="200" y="145">3. Urai header dengan tepat: jumlah slot ber-padding, panjang slot pas,</text>
<text x="200" y="161">metadata berakhir di header_len</text>
<text x="200" y="211">4. Coba slot dengan identitas orang itu sampai satu terbuka</text>
<text x="200" y="269">5. Periksa komitmen kunci, dalam waktu konstan</text>
<text x="200" y="327">6. Buat subkunci; buka metadata; periksa padding-nya</text>
<text x="200" y="385">7. Buka tiap potongan ke keluaran sementara, belum diberi nama akhir</text>
<text x="200" y="435">8. Wajibkan potongan akhir, trailer 7.331 byte,</text>
<text x="200" y="451">lalu akhir file</text>
<text x="200" y="501">9. Buka trailer; kedua tanda tangan harus lolos</text>
<text x="200" y="559">10. Baru kini namai keluaran, lalu putuskan cara menampilkan pengirim</text>
<text x="10" y="62" font-size="12" fill="#64748b">suite tak dikenal</text>
<text x="20" y="87">Dibuat oleh versi</text>
<text x="20" y="103">yang lebih baru</text>
<text x="10" y="178" font-size="12" fill="#64748b">tak ada slot terbuka</text>
<text x="20" y="203">Tidak dapat membuka</text>
<text x="20" y="219">file ini</text>
<text x="720" y="270" font-size="12" fill="#64748b">kegagalan apa pun</text>
<text x="730" y="302">Ditolak: keluaran</text>
<text x="730" y="320">sementara dihapus,</text>
<text x="730" y="338">tak ada yang disimpan</text>
</g></svg>
</figure>

1. Baca magic dan engine; serahkan engine 3 ke pembaca v3.
2. Periksa bahwa suite dikenal (jika tidak, “Dibuat oleh versi yang lebih baru”), dan bahwa header_len paling besar 10 MiB.
3. Baca seluruh header dan uraikan dengan tepat: jumlah slot harus berupa jumlah ber-padding; kind setiap slot harus 1 atau 2 dan panjangnya tepat; metadata yang disegel harus berakhir tepat di header_len.
4. Coba slot satu per satu secara berurutan dengan identitas orang itu, pertama dengan kunci X25519 v3-nya, lalu dengan kuncinya dari sebelum v3 (hanya di memori), dan berhenti pada slot pertama yang terbuka. Slot itu memberikan kunci paket; jika tidak ada yang terbuka, paket itu ditolak (“Tidak dapat membuka file ini”).
5. Periksa komitmen kunci, dalam waktu konstan. Ketidakcocokan membuat paket itu ditolak.
6. Buat subkunci. Buka metadata dengan associated data-nya; periksa padding-nya dengan tepat.
7. Alirkan potongan-potongan, sambil memeriksa flag, panjang, dan tag masing-masing, ke dalam file atau folder **sementara** bernama `.forge-partial-…` di folder tujuan di Mac dan Windows (tersembunyi di Mac karena titik di awal namanya; terlihat di Windows Explorer selama pembukaan), atau di dalam folder pribadi aplikasi sendiri di iPhone, iPad, dan Android, yang tidak ditampilkan dan tidak diberi nama oleh aplikasi. Catatan justru dibuka di memori.
8. Setelah muatan, baca dan periksa sisa potongan yang ada; wajibkan potongan akhir; baca trailer 7.331 byte; wajibkan akhir file.
9. Buka trailer dan periksa kedua tanda tangan.
10. Baru kini beri nama pada keluaran (atau kembalikan teks catatan), lalu putuskan cara menampilkan pengirim (bagian 7).

Kegagalan apa pun pada langkah mana pun menghapus keluaran sementara; tidak ada yang disimpan. Satu pengecualian, yang dipilih dengan sengaja, adalah folder yang pembukaannya dihentikan orang itu di tengah jalan (bagian 7.4). Keluar dari aplikasi secara normal di Mac atau Windows saat sebuah file sedang dibuka juga menghapus keluaran sementara. Di iPhone, iPad, dan Android, menutup aplikasi dari pengalih aplikasi, atau sistem yang menghentikannya di latar belakang, langsung mengakhiri aplikasi; keluaran sementara lalu tetap berada di folder pribadi aplikasi sampai aplikasi dimulai lagi, saat folder itu dikosongkan.

Di Mac dan Windows, jika aplikasi itu sendiri terhenti saat membuka (karena crash atau keluar paksa), file atau folder sementara bernama `.forge-partial-…` (tersembunyi di Mac, terlihat di Windows) dapat tertinggal di folder tujuan, berisi bagian yang sudah didekripsi, sebelum tanda tangan diperiksa. Sebelum membuat keluaran sementara, aplikasi menyimpan rekaman kecil tentangnya di folder data aplikasi sendiri: folder tujuan, nama sementara, apakah itu file atau folder, dan, di Mac, akses yang diberikan sistem ke folder itu. Rekaman itu tidak memuat rahasia apa pun dan tidak memuat nama dari apa yang sedang dibuka; jika rekaman itu tidak dapat disimpan, tidak ada yang dibuka. Ketika pekerjaan berakhir dengan cara apa pun, atau aplikasi keluar secara normal, rekaman itu ikut terhapus bersama keluaran sementara. Saat dimulai berikutnya, aplikasi, di latar belakang dan tanpa perlu identitas dalam keadaan tidak terkunci, menghapus setiap keluaran sementara yang dicatat oleh sesi sebelumnya yang sudah berakhir, lalu rekamannya; pekerjaan baru hanya mencatat ke folder milik sesinya sendiri, sehingga proses ini tidak pernah menyentuhnya. Aplikasi hanya menghapus apa yang disebut oleh sebuah rekaman, di dalam folder yang dicatat, tidak pernah melalui tautan; item `.forge-partial-…` yang tidak memiliki rekaman (misalnya yang ditinggalkan oleh versi lama) dibiarkan. Jika folder itu tidak dapat dijangkau (drive yang dilepas, akses ditolak) atau item itu tidak dapat dihapus, rekamannya tetap disimpan dan dicoba lagi setiap kali aplikasi dimulai, dan di Mac dan Windows orang itu diberi tahu di folder mana item itu berada, setelah buka kunci begitu pembersihan saat mulai selesai, setiap kali aplikasi dimulai sampai item itu hilang; pesan ini tidak dapat dimatikan. Enkripsi mencatat keluaran sementaranya dengan cara yang sama; keluaran itu hanya berisi byte terenkripsi, sehingga keluaran itu dihapus, atau dicoba lagi saat aplikasi dimulai berikutnya, tanpa pesan, dan tidak pernah ditampilkan. Di iPhone, iPad, dan Android, keluaran sementara berada di dalam folder pribadi aplikasi sendiri, yang dikosongkan aplikasi setiap kali dimulai.

Sebuah paket dapat terdekompresi menjadi jauh lebih besar daripada ukurannya sendiri, sehingga pembukaan memantau perangkat itu sendiri, bukan paketnya. Saat menulis sebuah file, dan sebelum setiap file di dalam folder (dihitung dengan ukuran penuhnya, paling sedikit satu blok disk), aplikasi memeriksa ruang kosong di tempat penulisannya; aplikasi berhenti dengan “Ruang tidak cukup” sebelum ruang yang tersisa kurang dari 500 MiB atau 5% dari volume, mana pun yang lebih kecil, dan menghapus semua yang ditulisnya untuk paket itu. Catatan dibuka di memori: dalam format baru, trailer dan kedua tanda tangannya diperiksa sebelum bagian mana pun darinya didekompresi, dan dalam setiap format aplikasi memeriksa memori yang tersedia seiring catatan yang didekompresi bertambah besar, dan berhenti dengan “Memori tidak cukup” sebelum catatan itu, beserta salinan yang ditampilkan di layar, akan menyisakan kurang dari 256 MiB (di iPhone dan iPad, memori yang diizinkan iOS untuk aplikasi); memori tempat catatan itu tumbuh dihapus. Ruang kosong dibaca lagi setelah paling banyak 64 MiB ditulis, sehingga margin itu berlaku sampai dalam kisaran sekitar sebesar itu, dan margin itu tidak mencakup aplikasi lain yang mengisi disk pada saat yang sama; di perangkat yang tidak dapat melaporkan ruang kosong atau memorinya, tidak ada yang ditolak. Margin-margin ini sama untuk setiap paket dan hanya bergantung pada perangkat: tidak ada batas ukuran file, folder, atau catatan, dan file, folder, atau catatan sebesar apa pun dapat dibuka di perangkat yang memiliki ruang untuknya.

<details class="checked">
<summary>Cara hal ini diperiksa</summary>

Pengujian otomatis memeriksa tata letak sebuah paket byte demi byte terhadap uraian ini, dan memeriksa aturan padding, slot tiruan, dan pengacakan (dalam 60.000 kali pengacakan tiga item, setiap urutan dari enam urutan yang mungkin harus muncul dengan frekuensi yang hampir sama, dalam margin yang sempit). Dua paket yang disegel dari file yang sama tidak boleh memiliki kesamaan apa pun selain tata letaknya.

Pengujian otomatis lainnya sengaja merusak paket dan mewajibkan setiap paket yang rusak ditolak tanpa ada yang disimpan: pengujian itu memotong paket pada setiap batas potongan, di dalam sebuah potongan, di trailer, dan satu byte kurang dari panjang penuhnya; menambahkan satu byte setelah akhir; mencoba setiap nilai lain dari flag setiap potongan; mengubah satu byte di salt, setiap slot, komitmen, metadata, panjang, konten, dan tag setiap potongan, serta trailer; mengubah urutan potongan; memindahkan sebuah potongan atau slot dari paket lain; memberikan suite yang tidak dikenal dan panjang yang direkayasa; dan menggunakan jumlah slot yang bukan jumlah ber-padding. Pengujian itu juga mencampurkan kunci kedua (paket yang dibuat sedemikian rupa sehingga slot yang berbeda memberikan kunci yang berbeda), membiarkan seorang penerima membangun ulang konten di bawah tanda tangan pengirim, dan memalsukan kunci X25519 yang lemah. Setiap paket semacam itu ditolak. Penghitung yang menolak berputar kembali ke awal dan penolakan terhadap potongan yang terlalu panjang sebelum dibaca masing-masing memiliki pengujiannya sendiri, dan sebuah pengujian membaca kode aplikasi untuk memeriksa bahwa komitmen dibandingkan dengan fungsi pustaka berwaktu konstan dan tidak pernah dengan perbandingan biasa.

</details>

---

## 5. Perlindungan identitas: blob identitas v2

**Singkatnya.** Di perangkat, rahasia identitas hanya disimpan dalam bentuk terenkripsi, dikunci di bawah kunci yang dibuat dari kata sandi orang itu. v3 membuat setiap tebakan kata sandi jauh lebih mahal, dan menyimpan pengaturan itu bersama identitas sehingga pengaturan itu dapat dinaikkan lagi kelak. Identitas yang sudah ada ditingkatkan pada buka kunci berikutnya, tanpa langkah baru.

Identitas disimpan di file pengaturan aplikasi (`.forge-settings.dat`) sebagai blob: seed yang disegel dengan AES-256-GCM di bawah kunci yang dibuat dari kata sandi orang itu. DID dan nama tampilan berada di sebelahnya dalam bentuk terbuka. Tidak ada kunci privat atau kata sandi yang disimpan dalam bentuk terbuka.

### 5.1 Versi 1 (setiap rilis sebelumnya)

Argon2id, 19 MiB (19.456 KiB), 2 putaran, 1 jalur; salt acak 16 byte; nonce acak 12 byte; tanpa associated data. Pengaturannya tetap di dalam kode dan tidak disimpan di blob, sehingga pengaturan itu tidak pernah dapat dinaikkan.

### 5.2 Versi 2 (v3)

```
"vault": {
  "v": 2,
  "kdf": { "alg": "argon2id", "ver": 19, "m_kib": 262144, "t": 3, "p": 1 },
  "salt": "<16 random bytes, standard Base64 without padding>",
  "nonce": [12 random bytes],
  "ciphertext": [the 32-byte seed sealed with AES-256-GCM, plus the 16-byte tag]
}
key = Argon2id(password, salt, m_kib, t, p)                     32 bytes
AAD = "doughnut-forge identity blob v2" || 0x00 || 0x02
      || m_kib (u32 LE) || t (u32 LE) || p (u32 LE) || DID length (u16 LE) || DID
```

- Identitas disimpan di bawah kunci JSON `master_identity` di `.forge-settings.dat`, sebagai objek JSON dengan `did`, nama tampilan (`alias`), dan `vault` (blob di atas) berdampingan. DID yang diikat di AAD adalah string `did` yang tersimpan itu, sebagai UTF-8.
- `salt` adalah 16 byte dalam Base64 standar tanpa padding (bentuk “B64” PHC); Argon2 menerima 16 byte hasil dekodenya. `nonce` dan `ciphertext` adalah array JSON berisi angka, satu angka per byte. Versi 1 menggunakan bentuk kolom yang sama, tanpa `v` dan `kdf`.

| Pengaturan | Versi 1 | Versi 2 (default baru) |
|---|---|---|
| Memori | 19 MiB | 256 MiB |
| Putaran | 2 | 3 |
| Jalur | 1 | 1 |
| Salt | 16 byte, acak | 16 byte, acak, baru pada setiap pembungkusan |
| Terikat pada | tidak ada | versi, pengaturan Argon2, DID |

- **Pengaturan ikut bersama blob.** Pembaca selalu menggunakan pengaturan milik blob itu sendiri, sehingga default-nya dapat dinaikkan kelak untuk blob baru tanpa versi lain.
- **Batas.** Pembaca hanya menerima Argon2id versi 0x13 (19, seperti yang disimpan di `ver`) dengan memori 64 sampai 512 MiB, 3 sampai 10 putaran, dan 1 sampai 8 jalur, dan memeriksa hal ini sebelum melakukan pekerjaan apa pun. File pengaturan yang direkayasa tidak dapat menurunkan biaya di bawah 64 MiB dan 3 putaran (pengaturan yang lebih rendah di antara dua pengaturan yang direkomendasikan RFC 9106, yang juga menyebut 4 jalur; aplikasi menggunakan 1), dan juga tidak dapat menaikkannya di atas 512 MiB dan 10 putaran; di batas atas rentang itu, ponsel yang lambat atau bermemori kecil dapat memerlukan waktu berdetik-detik lamanya, atau dapat kehabisan memori.
- **Terikat pada identitasnya.** Associated data mengikat blob ke versinya, pengaturannya, dan DID-nya, sehingga blob tidak dapat dipindahkan ke identitas lain atau diturunkan pengaturannya tanpa gagal dibuka.
- **Versi yang lebih baru disebutkan.** Blob dengan versi yang lebih baru dari 2 dilaporkan sebagai dibuat oleh versi yang lebih baru; blob tanpa versi adalah versi 1.

### 5.3 Peningkatan pada buka kunci berikutnya, tanpa langkah baru

1. Orang itu membuka kunci seperti biasa, dengan kata sandi atau dengan sidik jari, wajah, Face ID, atau Touch ID jika tersedia (cara-cara ini mengembalikan kata sandi yang sama dari penyimpanan terlindung milik platform; penyimpanan itu tidak diubah).
2. Inti Rust membaca sendiri identitas yang tersimpan dari file pengaturan; inti itu mengabaikan apa pun yang dikirim oleh layar.
3. Pada setiap buka kunci, inti memeriksa DID yang tersimpan terhadap seed. Jika blob itu versi 1, atau DID yang tersimpan bukan DID v3 milik seed itu (DID-nya dari sebelum v3, bagian 2.3; atau DID yang tidak dihasilkan oleh seed itu, seperti pada file yang telah disunting atau rusak), inti membungkusnya lagi sebagai versi 2 yang terikat pada DID v3 milik seed itu dengan salt dan nonce baru, membuka blob baru itu di memori, dan memeriksa bahwa blob itu memberikan seed yang sama (dalam waktu konstan). DID yang tersimpan diganti dengan DID v3 dalam penyimpanan yang sama; DID tidak pernah diambil dari file.
4. Baru kemudian blob baru itu disimpan, dengan penggantian atomik atas file pengaturan (file baru sepenuhnya menggantikan file lama, atau tidak ada yang berubah), dengan penguncian file pengaturan (settings lock), dan hanya jika identitas yang tersimpan masih identitas yang tadi dibuka.
5. Jika ada yang gagal, blob yang tersimpan tetap seperti semula dan buka kunci tetap berhasil, dengan DID v3 di layar; buka kunci berikutnya mencoba lagi.

Membuat identitas, memulihkannya dari kata pemulihan, dan mengatur ulang kata sandi menghasilkan blob versi 2, yang disimpan sendiri oleh inti; layar tidak pernah mengirim identitas untuk disimpan.

Biaya satu kali ini adalah dua kali menjalankan Argon2 secara utuh sebagai tambahan selama buka kunci pertama itu.

### 5.4 Apa yang diubah dan tidak diubah oleh hal ini

- Blob versi 1 tetap ada di perangkat sampai buka kunci pertama identitas itu di versi baru.
- Di Mac, iPhone, dan iPad, file pengaturan ditandai agar tidak disertakan dalam cadangan perangkat, dan Android tidak mengizinkan cadangan aplikasi. Salinan file pengaturan yang dibuat dengan cara lain sebelum peningkatan masih memuat blob versi 1.
- Argon2id menaikkan biaya setiap tebakan; Argon2id tidak dapat menyelamatkan kata sandi yang lemah. Siapa pun yang memiliki file pengaturan dapat menebak kata sandi secara offline.

<details class="checked">
<summary>Cara hal ini diperiksa</summary>

Pengujian otomatis membuka kunci identitas versi 1 dan memeriksa bahwa identitas itu disimpan sebagai versi 2; sengaja membuat peningkatan gagal dan memeriksa bahwa identitas versi 1 tetap ada dan buka kunci tetap berhasil; memeriksa bahwa penyimpanannya berupa penggantian atomik; dan mengubah identitas yang tersimpan di antara buka kunci dan penyimpanan, lalu memeriksa bahwa tidak ada yang ditimpa. File pengaturan dengan pengaturan Argon2 di bawah batas bawah atau di atas batas atas ditolak sebelum pekerjaan apa pun dilakukan, dan blob yang pengaturannya diturunkan tidak terbuka. Setiap pembungkusan mengambil salt dan nonce baru. Pengaturan versi 1 dipatok, dan identitas versi 1 beku dari sebuah versi rilis masih dapat dibuka kuncinya. Di Mac, iPhone, dan iPad, pengujian memeriksa bahwa file pengaturan ditandai agar tidak disertakan dalam cadangan setelah pertama kali disimpan, setelah pengaturan ulang kata sandi, dan setelah dikosongkan. Pengujian lebih lanjut menyimpan identitas versi 1 di bawah DID yang tidak dihasilkan oleh seed-nya dan memeriksa bahwa buka kunci menulis ulang identitas itu sebagai versi 2 di bawah DID milik seed itu sendiri, bahwa identitas versi 2 yang sudah berada di bawah DID-nya sendiri dibiarkan, dan bahwa identitas versi 2 yang disimpan di bawah DID lain tidak dapat dibuka kuncinya.

</details>

---

## 6. Kartu kontak dan kode kontak

**Singkatnya.** Kartu kontak adalah file kecil yang dibagikan seseorang agar orang lain dapat mengirim file kepadanya. Kartu baru membawa kunci pascakuantum yang baru dan ditandatangani dua kali. Kode kontak, 16 karakter yang dibandingkan secara langsung atau melalui panggilan, kini mencakup kunci tanda tangan orang itu selain identitasnya, sehingga kode setiap orang berubah satu kali.

Kartu kontak adalah file kecil (`.vltc2`). Kartu ini ditandatangani tetapi tidak dienkripsi: kartu ini hanya memuat nama tampilan dan kunci publik. Kartu v1 adalah apa yang disebut aplikasi sebagai kartu lama; kartu v2 adalah kartu baru.

### 6.1 Kartu v1 dan kode kontak v1 (rilis sebelumnya)

```
"VLTC" || 0x01 || name length (u16 BE) || name || DID length (u16 BE) || DID
       || Ed25519 public key (32) || Ed25519 signature (64)
```

Tanda tangan itu mencakup setiap byte sebelumnya, tanpa label, dan diperiksa dengan pemeriksaan Ed25519 biasa (bukan yang ketat).

Kode kontak v1 adalah `SHA-256("doughnut-forge contact-code v1" || DID)`, 10 byte pertama (80 bit), ditulis sebagai 16 karakter base32 Crockford dalam empat kelompok berisi empat (tanpa I, L, O, atau U, sehingga tidak ada dua karakter yang mudah tertukar).

**Batasannya.** Kode v1 hanya mencakup DID, bukan kunci tanda tangan. Seseorang dapat membuat kartu dengan DID orang lain dan kunci tanda tangannya sendiri, dan kartu itu akan menampilkan kode yang sama. Di v3, kunci tanda tangan kartu v1 tidak pernah membuat siapa pun disebut sebagai pengirim (bagian 7).

### 6.2 Kartu v2

| Ukuran | Kolom |
|---|---|
| 4 | `VLTC` |
| 1 | versi 0x02 |
| 2 | suite (BE) = 1 |
| 2 + n | panjang nama (BE) dan nama UTF-8 |
| 2 + n | panjang DID (BE) dan DID |
| 32 | kunci publik Ed25519 |
| 2.592 | kunci publik ML-DSA-87 |
| 1.568 | kunci publik ML-KEM-1024 |
| 64 | tanda tangan Ed25519 |
| 4.627 | tanda tangan ML-DSA-87 |

Kartu v2 berukuran sekitar 10,6 KB.

- Kedua tanda tangan mencakup `"doughnut-forge contact card v2" || 0x00 ||` setiap byte dari magic sampai akhir kunci ML-KEM-1024. Ed25519 diperiksa dalam mode ketat; ML-DSA-87 menggunakan konteks `doughnut-forge card v2` dan penandatanganan hedged. Keduanya harus lolos.
- Pembacaan kartu menolak: apa pun selain versi 2, suite 1; kartu yang terpotong atau byte setelahnya; salah satu tanda tangan yang gagal; DID yang tidak dapat diurai; kunci ML-KEM-1024 yang gagal dalam pemeriksaan masukan FIPS 203.
- Kunci ML-KEM-1024 dicakup oleh tanda tangan: kunci yang diubah membuat tanda tangan itu gagal.
- Aplikasi membuat kartu v2 hanya untuk identitas milik orang itu sendiri, ditandatangani dengan kedua kunci tanda tangannya sendiri. Kartu yang dibuatnya untuk DID milik orang lain tetap v1.

**Apa yang ditunjukkan oleh kartu v2 yang valid.** Bahwa kartu itu utuh dan ditandatangani oleh kedua kunci tanda tangan yang dimuatnya. Kartu itu tidak menunjukkan milik siapa kartu tersebut: DID tidak mencakup kunci tanda tangan, sehingga kartu dengan DID satu orang dan kunci orang lain juga dapat valid. Untuk itulah kode kontak ada.

### 6.3 Kode kontak v2

```
SHA-256("doughnut-forge contact-code v2" || DID length (u16 BE) || DID
        || Ed25519 public key || ML-DSA-87 public key)
first 10 bytes, as 16 Crockford base32 characters
```

Untuk kedua versi kode, 80 bit pertama dari digest dibaca sebagai big-endian dan dibagi menjadi 16 kelompok berisi 5 bit, dimulai dari yang paling signifikan; setiap kelompok memilih satu karakter dari `0123456789ABCDEFGHJKMNPQRSTVWXYZ`. Kode ditampilkan sebagai empat kelompok berisi empat karakter, dipisahkan oleh spasi.

Kode v2 mencakup DID dan kedua kunci tanda tangan. Kartu dengan DID seseorang tetapi dengan kunci orang lain menampilkan kode yang berbeda. Membuat kartu lain yang menampilkan kode yang sama berarti menemukan masukan kedua untuk SHA-256 yang dipendekkan menjadi 80 bit, sekitar 2^80 pekerjaan bagi komputer klasik. Pencarian kuantum akan menurunkannya menjadi sekitar 2^40, sehingga untuk saat ini kode itu adalah alat bantu untuk membandingkan kartu, bukan bukti yang kuat terhadap penyerang semacam itu. Kunci ML-KEM-1024 tidak ada di dalam kode; kunci itu diikat ke kartu oleh kedua tanda tangan, yang kuncinya dicakup oleh kode.

Kode itu hanya berguna jika dua orang membandingkannya melalui saluran yang mereka percayai (secara langsung, atau melalui panggilan tempat mereka mengenali suara satu sama lain). Aplikasi menampilkannya; aplikasi tidak dapat membandingkannya untuk mereka.

### 6.4 Di aplikasi

- Mengimpor kartu v2 akan memeriksanya seperti di atas dan menyimpan kunci baru sebagai kolom opsional di penyimpanan kontak yang terenkripsi; format file penyimpanan kontak tidak berubah.
- Layar Identitas milik orang itu sendiri hanya menampilkan kode v2. Kontak yang hanya dikenal melalui kartu lama menampilkan kode lamanya dengan “Kartu lama: minta yang baru”.
- Kartu baru dengan DID sebuah kontak yang kuncinya berbeda dari kunci yang sudah disimpan untuk kontak itu ditolak, seperti di versi sebelumnya. Kontak yang dikenal melalui kartu baru tidak pernah dikembalikan menjadi kartu lama, melalui jalur apa pun kartu itu datang.
- Kartu 3.0.0 sebuah kontak memiliki DID baru. Jendela “Perbarui kartu kontak”, yang dibuka dari label “Kartu lama: minta yang baru” pada kontak yang hanya dikenal melalui kartu lama, menerima kartu baru dan mengganti kontak itu dengan kartu tersebut, dengan tetap mempertahankan nama kontak dan tempatnya di daftar. Jendela itu tidak dapat mengetahui milik siapa kartu tersebut, sehingga jendela itu lalu menampilkan kode kontak kartu baru beserta dua baris untuk membandingkannya, seperti saat kartu ditambahkan. Jika kartu baru itu memiliki DID milik kontak itu sendiri, jendela itu justru menambahkan kunci kartu tersebut ke kontak itu, dan menampilkan kode kontaknya dengan dua baris yang sama. Jendela itu menolak kartu lama dengan “Kartu lama: minta yang baru”. Jika kartu baru itu sudah ditambahkan sebagai kontak terpisah, jendela itu menyatakan: “Kartu ini sudah ada di Kontak Anda sebagai kontak terpisah. Hapus kontak ini agar hanya yang baru yang tersisa.” Kartu baru juga dapat ditambahkan dengan “Tambah kontak”, sebagai kontak terpisah.
- Jendela “Bagikan kartu kontak” menyatakan: “Orang yang memakai versi lama Doughnut Forge perlu memperbarui aplikasi sebelum dapat menambahkan kartu ini.”
- Kartu v1 tetap diimpor persis seperti sebelumnya.
- Saat kartu baru ditambahkan, konfirmasinya menampilkan nama dan kode kontak dari kontak itu, meminta orang itu mencocokkannya dengan kode di layar Identitas milik kontak itu sendiri, dan menyatakan bahwa kontak itu harus dihapus jika kodenya berbeda. Saat beberapa kartu ditambahkan sekaligus, kode setiap kartu ditampilkan sebelum kartu-kartu itu ditambahkan. Kartu lama tidak menampilkan kode. Penambahan tidak pernah diblokir.
- Setiap orang membagikan kartunya sekali lagi, sehingga kontak-kontaknya mendapatkan kunci baru. Sampai saat itu, file v3 dari mereka menampilkan “Pengirim tidak ada di Kontak Anda, atau kartu kontaknya sudah usang.” Hal ini karena kartu lama memuat kunci tanda tangan dari sebelum v3, yang tidak lagi digunakan oleh v3, sehingga mereka tidak disebut namanya.

**Penyimpanan kontak.** Kontak setiap identitas disimpan dalam satu file, `contacts-<16 hex characters>.vlts`, yang namanya berasal dari kunci nama file penyimpanan kontak (bagian 2.2):

```
"VLTS" || version (u16 LE) = 1 || nonce (12 random bytes, fresh on every save)
       || AES-256-GCM(contact-store key, nonce, JSON list of contacts) with its 16-byte tag
AAD = "VLTS" || version (u16 LE)
```

Kunci penyimpanan kontak adalah kunci HKDF 32 byte di bagian 2.2.

<details class="checked">
<summary>Cara hal ini diperiksa</summary>

Pengujian otomatis membuat kartu lalu mengubah setiap kunci dan setiap tanda tangan secara bergantian, memotong kartu, menambahkan byte setelah akhirnya, memberikan versi atau suite yang salah, DID yang tidak dapat diurai, dan kunci ML-KEM yang gagal dalam pemeriksaan masukan standar itu; setiap kartu semacam itu ditolak. Pengujian lain memeriksa bahwa kedua tanda tangan mencakup tepat pesan yang dijelaskan di sini beserta konteksnya, bahwa pemeriksaan Ed25519 bersifat ketat, dan bahwa penandatanganan ML-DSA bersifat hedged. Pengujian kode kontak memeriksa formatnya (empat kelompok berisi empat, hanya karakter yang mudah dibaca), bahwa identitas yang sama selalu memberikan kode yang sama, bahwa identitas yang berbeda memberikan kode yang berbeda, dan bahwa kode v2 berubah ketika salah satu kunci tanda tangan berubah. Kartu v2 beku dibaca kembali dengan nama, DID, dan kuncinya, dan kartu v1 beku dari sebuah versi rilis masih dapat diimpor.

</details>

---

## 7. Siapa pengirimnya: pengirim, dan batasannya

**Singkatnya.** Aplikasi menyebut kontak sebagai pengirim hanya jika file ditandatangani dengan kunci pada kartu baru kontak tersebut. Jika tidak, aplikasi menunjukkan bahwa pengirimnya tidak dikenal, dan file dalam format yang lebih lama selalu menampilkan pengirim yang tidak dikenal. Nama itu hanya dapat diandalkan sejauh kartunya dapat diandalkan: bandingkan kode kontak.

### 7.1 Siapa yang dapat disebut sebagai pengirim

Setelah paket v3 lolos setiap pemeriksaan di bagian 4.8, termasuk kedua tanda tangan, aplikasi memutuskan cara menampilkan pengirim:

| Paket | Penanda tangan | Ditampilkan sebagai | Apa yang tertulis di layar |
|---|---|---|---|
| v3 | kedua kunci adalah milik orang itu sendiri | orang itu sendiri | “Dari Anda” |
| v3 | kunci Ed25519 milik orang itu sendiri dengan kunci ML-DSA-87 yang berbeda | pengirim tidak dikenal | “Pengirim tidak ada di Kontak Anda, atau kartu kontaknya sudah usang.” dan “Jika Anda tidak menduganya, tanyakan kepada orang yang mengirimnya sebelum Anda membuka atau menggunakannya.” |
| v3 | kedua kunci cocok dengan kunci kartu v2 sebuah kontak | disebut sebagai kontak itu | “Dari” dan nama kontak itu |
| v3 | kunci Ed25519 dari kontak yang hanya dikenal melalui kartu lama (dalam praktiknya hanya file yang dibuat oleh build uji v3 sebelum perbaikan di bagian 8, yang menandatangani dengan kunci dari sebelum v3: file dari 3.0.0 ditandatangani dengan kunci baru, yang tidak dimiliki kartu lama mana pun, sehingga file itu termasuk baris “siapa pun yang lain”) | pengirim tidak dikenal; tidak pernah disebut namanya | “Pengirim tidak ditampilkan” dan “Kartu kontak pengirim sudah usang. Minta kartu barunya agar file darinya dapat menampilkan namanya.” |
| v3 | siapa pun yang lain | pengirim tidak dikenal | “Pengirim tidak ada di Kontak Anda, atau kartu kontaknya sudah usang.” dan “Jika Anda tidak menduganya, tanyakan kepada orang yang mengirimnya sebelum Anda membuka atau menggunakannya.” |
| engine 1, engine 2 | siapa pun | pengirim tidak dikenal | “Pengirim tidak ditampilkan” dan “File ini dibuat dengan versi lama Doughnut Forge, jadi file ini tidak menyebutkan siapa pengirimnya.” |

Inti aplikasi memutuskan barisnya dan memberi tahu layar; layar hanya mencari nama kontak dari DID yang diberikan inti, dan menampilkan “Pengirim tidak ditampilkan” jika kontak itu sudah tidak ada di daftar. Panduan di iPhone, iPad, dan Android menyatakan hal yang sama: hanya file yang dibuat dengan Doughnut Forge 3.0 atau yang lebih baru yang dapat menunjukkan siapa pengirimnya, dan hanya jika kartu kontak pengirim sudah mutakhir. File Inspector menyatakan bahwa pengirim hanya dapat dilihat untuk file yang dibuat dengan Doughnut Forge 3.0 atau yang lebih baru.

Hanya v3 yang dapat menyebut nama pengirim, dan hanya jika kartu v2 mengikat kedua kunci tanda tangan ke sebuah kontak.

### 7.2 Apa arti “disebut sebagai kontak”, dan apa yang bukan artinya

Artinya: paket ini, header-nya, dan setiap byte kontennya ditandatangani oleh kedua kunci tanda tangan yang datang bersama kartu yang diimpor orang itu untuk kontak tersebut, dan tidak ada yang berubah sejak saat itu.

Artinya bukan:

- **Bahwa kartu itu milik orang tersebut.** Hal itu hanya dapat diandalkan sejauh kode kontak kartu itu dibandingkan dengan kode di layar Identitas milik orang tersebut; aplikasi menampilkan kode itu saat kartu ditambahkan atau diperbarui, dan di baris kontak itu (bagian 6.4).
- **Bahwa perangkat pengirim tidak disusupi.** Siapa pun yang memiliki seed, kata pemulihan, atau perangkat pengirim dalam keadaan tidak terkunci dapat menandatangani atas nama pengirim itu.
- **Kapan paket itu dikirim.** Paket v3 tidak membawa tanggal yang ditandatangani.
- **Bahwa pengirim memaksudkannya untuk orang ini.** Tanda tangan mencakup paket secara keseluruhan, termasuk semua slotnya, bukan satu penerima.

### 7.3 Apa arti “pengirim tidak dikenal”

Paket itu terbuka dan kedua tanda tangan lolos, tetapi kunci tanda tangannya bukan milik orang itu atau milik kontak mana pun yang dikenal melalui kartu v2; atau paket itu dalam format yang lebih lama, yang tidak dapat menyebut nama pengirimnya; atau pemeriksaan tidak sampai ke tanda tangan (bagian 7.4). Paket dengan pengirim yang tidak dikenal ditampilkan dengan peringatan, bukan ditolak: kontennya utuh sejauh pemeriksaan paket itu sendiri, tetapi tidak ada yang menyatakan siapa yang membuatnya.

Di v3, peringatan itu muncul di akhir pembukaan, setelah tanda tangan diperiksa, bukan di awal.

### 7.4 Folder yang dihentikan di tengah jalan

Ketika orang itu menghentikan pembukaan sebuah folder besar di tengah jalan, file yang sudah selesai tetap disimpan, sisa paket tidak dibaca, dan trailer serta tanda tangan tidak pernah diperiksa. Pengirim lalu ditampilkan sebagai tidak dikenal (“Pengirim tidak ditampilkan”), dan layar menambahkan: “Karena dekripsi dihentikan, aplikasi tidak dapat memeriksa siapa pengirim folder ini.”

File yang disimpan itu memang lolos pemeriksaan AES-GCM pada potongan-potongannya, sehingga file itu persis seperti yang ditulis oleh seseorang yang memegang kunci paket. Orang itu bisa saja pengirimnya, atau penerima lain mana pun dari paket yang sama. Hanya paket yang dibuka sepenuhnya yang tanda tangannya diperiksa.

(Menghentikan proses saat *mengenkripsi* sebuah folder berbeda halnya: paket itu selesai dan ditandatangani, dan hanya memuat file yang sudah selesai sebelum proses dihentikan.)

### 7.5 Tidak dapat disangkal: penerima dapat menunjukkan kepada orang lain siapa yang menandatangani

Tanda tangan v3 adalah tanda tangan digital biasa atas paket. Seorang penerima dapat menunjukkan paket itu, beserta kunci paketnya atau trailer yang sudah dibuka, kepada siapa pun, dan orang tersebut dapat memeriksa bahwa kunci penanda tangan menandatangani tepat header dan konten itu. Tanda tangan itu tetap dapat diperiksa oleh siapa pun yang memegang paket itu atau blok penanda tangan yang sudah dibuka; tanda tangan itu membuktikan kunci mana yang menandatangani, dan mengaitkan kunci-kunci itu dengan seseorang hanya sejauh yang dilakukan oleh kartu kontak penanda tangan (bagian 7.2). Inilah harga dari tanda tangan yang mencakup konten; v3 memilihnya agar penerima tidak dapat mengubah apa yang dinyatakan oleh penanda tangan. Orang yang membutuhkan pesan yang kelak dapat mereka sangkal sebaiknya tidak mengandalkan Doughnut Forge untuk hal itu.

Orang luar yang tidak dapat membuka paket itu tidak dapat melihat siapa yang menandatanganinya: blok penanda tangan dienkripsi (bagian 4.7).

<details class="checked">
<summary>Cara hal ini diperiksa</summary>

Pengujian otomatis memeriksa setiap baris tabel di bagian 7.1: paket milik orang itu sendiri; kedua kunci wajib cocok (satu kunci yang cocok tidak cukup); kontak yang hanya dikenal melalui kartu lama ditampilkan sebagai tidak dikenal dengan permintaan kartu baru; orang asing ditampilkan sebagai tidak dikenal; dan setiap format yang lebih lama selalu ditampilkan sebagai tidak dikenal. Pengujian lain membuat seorang penerima membangun ulang konten sebuah paket di bawah tanda tangan aslinya, dan paket itu ditolak. Folder yang dihentikan di tengah jalan menyimpan file yang sudah selesai dan menampilkan pengirim sebagai tidak dikenal. Paket dengan trailer yang diubah tidak menyimpan apa pun. Pengujian lebih lanjut memeriksa apa yang diberitahukan inti kepada layar untuk setiap baris (hanya identitas kontak yang disebut namanya yang diteruskan, dan tidak ada apa pun untuk file yang tidak terbuka), dan menampilkan jendela desktop maupun jendela ponsel untuk setiap baris, sambil memeriksa kata-kata di atas dan bahwa tidak ada layar yang menyatakan pengirimnya sudah dipastikan.

</details>

---

## 8. Model ancaman

**Singkatnya.** Model ancaman mencantumkan siapa yang mungkin menyerang, apa yang dapat mereka lakukan, dan apa yang menghentikan mereka. v3 dirancang untuk menghadapi orang yang mendapatkan file, mengubahnya, atau merekamnya sekarang untuk diserang kelak dengan komputer kuantum. v3 tidak dapat melindungi perangkat yang sudah disusupi, file setelah penerima memilikinya, atau apa pun dari seseorang yang memiliki perangkat sekaligus kata sandinya. Bagian ini dimulai dengan sebuah kelemahan yang ditemukan dan diperbaiki sebelum rilis, dan apa artinya kelemahan itu bagi identitas yang dibuat sebelumnya.

### Kelemahan yang ditemukan dan diperbaiki sebelum rilis

**Cacatnya, dengan bahasa sederhana.** Di Doughnut Forge 2.0.0 dan versi sebelumnya, seed itu sendiri (rahasia yang dituliskan oleh 24 kata pemulihan) digunakan secara langsung sebagai kunci X25519 identitas. Kunci publik pasangannya merupakan bagian dari DID identitas itu, yang ada di setiap kartu kontak yang dibagikan orang itu. Komputer kuantum yang cukup besar, jika suatu saat dibuat, dapat menelusuri balik dari satu kunci publik itu ke daftar pendek seed yang mungkin dan mengetahui mana yang benar. Dari seed itu, komputer tersebut lalu dapat membangun ulang setiap kunci identitas itu, termasuk kunci pascakuantum: komputer itu dapat membuka setiap file yang disegel untuk identitas itu dan menandatangani atas nama orang itu. Karena itu, untuk identitas, separuh pascakuantum dari desain ini tidak menambahkan perlindungan apa pun terhadap komputer kuantum.

**Detail persisnya.** Sebelum v3, rahasia X25519 adalah seed 32 byte itu sendiri (pustaka X25519 melakukan clamping padanya saat digunakan), dan kunci publiknya, X25519(seed), adalah kunci pertama di setiap DID (bagian 2.2). Algoritma Shor pada komputer kuantum, atau cara lain apa pun untuk menghitung logaritma diskret pada Curve25519, memberikan skalar yang sudah di-clamp, tetapi hanya modulo orde grup. Clamping menimpa 5 bit dari seed (bit 0, 1, 2, 254, dan 255). Karena skalar yang sudah di-clamp merupakan kelipatan 8 dan terletak di antara 2^254 dan 2^255, setiap nilai modulo orde grup memiliki paling banyak satu skalar yang mungkin. Kunci publik X25519 tidak menunjukkan tandanya, sehingga satu kunci publik menyisakan paling banyak 64 seed kandidat. Setiap kandidat dapat diperiksa dengan murah terhadap nilai-nilai publik: kunci publik ML-KEM-768 di DID yang sama, yang dibuat dari seed melalui HKDF, serta kunci Ed25519, ML-DSA-87, dan ML-KEM-1024 pada kartu v2. Seed yang benar ditemukan dengan pasti. Darinya, melalui label HKDF masing-masing, diperoleh kunci privat ML-KEM-768, ML-KEM-1024, dan ML-DSA-87 serta kunci penyimpanan kontak, dan juga kunci Ed25519, yang juga menggunakan seed secara langsung sebagai kunci rahasia RFC 8032-nya. (Kunci publik Ed25519 saja tidak mengungkapkan seed, karena skalar penandatanganan Ed25519 dibuat dari SHA-512 seed itu.) Hal yang sama berlaku bagi siapa pun yang menemukan cara klasik untuk menghitung logaritma diskret pada Curve25519.

**Bagaimana cacat ini ditemukan.** Cacat ini ditemukan oleh tinjauan internal yang independen, yang dilakukan oleh peninjau AI yang belum melihat pekerjaan desainnya, saat memeriksa dokumen ini terhadap kode aplikasi, dan temuan itu dikonfirmasi oleh peninjau AI kedua yang tidak diberi tahu tentang temuan pertama. Belum ada audit dari pihak luar oleh kriptografer manusia.

**Perbaikannya.** Di v3, setiap kunci dibuat dari seed melalui HKDF-SHA256 dengan label tersendiri, dan seed tidak pernah digunakan secara langsung sebagai kunci untuk apa pun yang baru; seed hanya digunakan di memori, untuk membuka apa yang disegel untuk kunci lama. Kedua kunci yang dulu menggunakan seed secara langsung kini memiliki label sendiri: `doughnut-forge v3 x25519 secret` untuk rahasia X25519 dan `doughnut-forge v3 ed25519 seed` untuk kunci rahasia Ed25519, masing-masing 32 byte dari HKDF-SHA256 tanpa salt (bagian 2.2). Setiap kunci publik yang dipublikasikan aplikasi kini dibuat dari seed melalui HKDF, sehingga tidak ada nilai publik yang mengungkapkan seed. Logaritma diskret pada kunci publik X25519 atau Ed25519 yang baru hanya memberikan keluaran HKDF kunci itu; untuk sampai ke seed dari sana, HKDF-SHA256 juga harus dibalik, sehingga tidak ada seed kandidat yang dapat diperiksa. Membobol X25519 lalu hanya membuka separuh X25519 dari sebuah slot kunci, dan separuh ML-KEM tetap diperlukan, sesuai maksud desain hibrida. Kata pemulihan tidak berubah, sehingga tidak ada yang membuat cadangan baru. DID dan kode kontak setiap identitas berubah satu kali (bagian 2.3). Untuk membuka file yang disegel untuk kunci lama (file yang dibuat sebelum v3, dan file baru dari orang yang masih memiliki kartu lama), aplikasi masih membuat kunci X25519 lama dari seed, hanya di memori, dan tidak pernah memublikasikannya.

**Siapa yang terdampak.** Kunci yang dipublikasikan oleh Doughnut Forge 2.0.0 dan rilis-rilis sebelumnya, dan oleh build uji v3 yang dibuat sebelum perbaikan. v3 adalah rilis pertama dengan kunci-kunci ini sudah diperbaiki. Apa pun yang dipublikasikan di bawah kunci lama tetap terekspos. Di mana pun DID lama sebuah identitas pernah dituliskan, seseorang dengan komputer kuantum yang cukup besar kelak dapat memulihkan seed identitas itu, dan bersamanya setiap kunci, lama maupun baru. DID lama itu terdapat di, atau melindungi:

- setiap kartu kontak yang dibagikan sebelum perbaikan (kartu v1, dan kartu v2 dari build uji), serta DID apa pun yang ditampilkan, disalin, atau diambil tangkapan layarnya;
- header setiap file berformat lama (engine 1), yang menyebut DID setiap penerima secara terbuka;
- setiap file yang dikirim ke kontak yang dikenal aplikasi hanya dari kartu lama (v1), termasuk file yang dikirim dengan v3: slot kunci file itu disegel untuk kunci X25519 di DID lama kontak tersebut, sehingga slot itu tetap terekspos dengan cara yang sama; kartu baru dari identitas yang sama tidak mengubah hal itu, hanya kontak itu yang membuat identitas baru yang dapat mengubahnya.

Bagi identitas semacam itu, hal ini akan membuka setiap file yang disegel untuknya, dalam format apa pun, termasuk file yang disegel untuk kunci barunya setelah v3, dan akan memungkinkan penyerang menandatangani atas nama orang itu. Aplikasi tidak dapat menarik kembali DID yang sudah tersebar. Bagi identitas-identitas ini, kata pemulihan baru (identitas baru, dengan kartu barunya dibagikan lagi) adalah satu-satunya perbaikan. Identitas yang dibuat dengan v3, dan identitas yang DID lamanya tidak pernah keluar dari perangkat, tidak terdampak.

### 8.1 Apa yang dirancang untuk dilindungi oleh v3

| Penyerang | Perlindungan |
|---|---|
| Seseorang yang mendapatkan sebuah paket (flashdisk USB yang hilang, email yang disalin, folder cloud) | Tidak dapat membaca konten atau namanya, mengetahui apakah paket itu file atau folder (catatan dikirim sebagai teks, sehingga terlihat bahwa itu catatan), melihat untuk siapa paket itu atau siapa yang menandatanganinya, atau mengetahui untuk berapa orang paket itu lebih dari langkah padding-nya, kecuali jumlah persis penerima yang hanya dikenal melalui kartu lama (bagian 8.3) |
| Seseorang yang merekam paket sekarang untuk dibobol kelak dengan komputer kuantum | Setiap pertukaran kunci menyertakan ML-KEM; setiap tanda tangan v3 menyertakan ML-DSA-87; sejak v3, membobol kunci X25519 atau Ed25519 tidak mengungkapkan seed. Tidak berlaku untuk identitas yang DID-nya dari sebelum v3 pernah dibagikan, untuk file engine 1 yang header-nya menyebut DID lama itu, atau untuk slot yang disegel untuk kontak yang hanya dikenal melalui kartu lama (bagian 3.2): lihat “Kelemahan yang ditemukan dan diperbaiki sebelum rilis” |
| Seseorang yang mengubah, memotong, mengubah urutan, memperpanjang, atau menyambung sebuah paket | Ditolak, tanpa ada yang disimpan (bagian 4.8; lihat bagian 8.2 tentang aplikasi yang terhenti saat membuka) |
| Penerima yang menulis ulang konten di bawah tanda tangan penanda tangan | Ditolak: tanda tangan mencakup konten |
| Seseorang yang membuat satu paket yang terbuka secara berbeda untuk penerima yang berbeda | Ditolak oleh komitmen kunci |
| Seseorang yang memalsukan kartu kontak atas nama seorang teman | Kartu itu menampilkan kode kontak v2 yang berbeda, dan aplikasi menampilkan kode itu saat kartu ditambahkan. Kartu palsu itu hanya ketahuan jika orang itu membandingkan kodenya (bagian 6.3). Kasus-kasus saat peluncuran 3.0.0 tercantum di bawah tabel ini. |
| Seseorang yang memiliki file pengaturan dan menebak kata sandi | Setiap tebakan memerlukan satu kali eksekusi Argon2id 256 MiB, 3 putaran, setelah identitas itu dibuka kuncinya di 3.0.0; file pengaturan atau salinan dari sebelum itu masih memerlukan 19 MiB dan 2 putaran per tebakan (bagian 5.4) |
| File yang direkayasa untuk membuat aplikasi crash atau menghabiskan memori | Panjang header, potongan, dan metadata serta pengaturan Argon2 diperiksa terhadap batas tetap sebelum digunakan. Pembukaan berhenti sebelum ruang penyimpanan atau memori perangkat habis, dan menghapus apa yang telah ditulisnya (bagian 4.8); lihat bagian 8.2 tentang apa yang tetap menjadi biayanya. |

Kartu kontak palsu saat peluncuran 3.0.0:

1. Setiap DID berubah satu kali, sehingga kartu baru pertama dari setiap teman ditambahkan sebagai kontak baru atau menggantikan kontak lamanya melalui “Perbarui kartu kontak”; dengan cara mana pun, kode kontaknya ditampilkan.
2. Kartu baru yang palsu dapat menggantikan kontak yang hanya dikenal melalui kartu lama dengan cara yang sama, dan hanya ketahuan ketika kodenya dibandingkan.
3. Sampai kartu palsu ditemukan dan dihapus, file yang ditandatangani oleh pembuatnya menampilkan nama teman itu, dan file yang dikirim ke kontak itu disegel untuk kunci pada kartu palsu: jika kartu itu membawa DID milik pembuatnya sendiri, pembuatnya dapat membuka file itu dan teman itu tidak dapat; jika kartu itu menyalin DID teman itu, tidak ada satu pun dari keduanya yang dapat membukanya.
4. Kartu yang mengulang DID yang sudah disimpan untuk sebuah kontak ditolak jika kontak itu disimpan dengan kunci tanda tangan. Hal ini tidak membantu saat peluncuran 3.0.0: setiap teman masih tersimpan di bawah DID lamanya, sehingga kartu palsu yang menyalin DID baru teman itu diterima, sebagai kontak baru melalui “Tambah kontak” atau sebagai pengganti melalui “Perbarui kartu kontak”. Hal yang sama berlaku untuk kartu yang mengulang DID tersimpan milik teman itu jika kontak itu disimpan tanpa kunci tanda tangan (kartu lama yang tidak membawa kunci tanda tangannya sendiri). Dalam setiap kasus, aplikasi menampilkan kode kontak kartu itu; file yang dikirim ke kontak itu lalu tidak dapat dibuka oleh siapa pun dari keduanya.

### 8.2 Apa yang TIDAK dilindunginya

- **Perangkat yang disusupi.** Malware atau siapa pun yang menguasai perangkat sepenuhnya selagi aplikasi tidak terkunci dapat membaca seed, kata sandi, file yang telah dibuka, dan apa pun di layar. Tidak ada aplikasi yang dapat melindungi diri dari platformnya sendiri.
- **Seseorang yang memiliki kata sandi dan perangkatnya, atau 24 kata pemulihan.** Masing-masing dari hal ini memberikan identitasnya.
- **Kode sandi perangkat di iPhone dan iPad**, jika buka kunci dengan Face ID atau Touch ID aktif: iOS menerima kode sandi sebagai pengganti Face ID atau Touch ID.
- **Penerima.** Siapa pun yang dapat membuka sebuah paket dapat menyimpan, menyalin, meneruskan, atau memublikasikan isinya, dan dapat menunjukkan kepada orang lain siapa yang menandatanganinya (bagian 7.5).
- **Metadata di luar paket.** Ukuran file: ukuran totalnya terlihat, dan karena header, bingkai setiap potongan (21 byte: flag, panjang, dan tag), serta trailer 7.331 byte memiliki ukuran yang diketahui, ukuran konten yang terkompresi dapat dihitung darinya secara persis; namanya di disk (secara default nama aslinya tanpa ekstensi, ditambah `.vlt2`, misalnya `report.vlt2`; ganti namanya jika nama itu bersifat pribadi), tanggal yang diberikan sistem file kepadanya, tempat file itu disimpan, dan kepada siapa file itu dikirim melalui aplikasi lain. Karena ada kompresi, jika penyerang dapat memilih sebagian konten, perbedaan ukuran dapat mengungkapkan sesuatu tentang sisanya.
- **Side channel yang dikendalikan platform.** Side channel adalah informasi yang bocor dari cara kerja sebuah perangkat, bukan dari apa yang dikeluarkannya: waktu, daya, perilaku cache dan memori, swap dan crash dump sistem operasi, tangkapan layar oleh sistem, dan apa yang dapat dilihat aplikasi lain. Aplikasi menggunakan pustaka yang bertujuan berjalan dalam waktu konstan, dan menghapus sebagian besar rahasia yang dipegangnya saat rahasia itu dilepas. Beberapa salinan berumur pendek, yang dibuat di dalam pustaka dan di bagian-bagian kode aplikasi sendiri (misalnya saat sebuah file dibuka, atau saat identitas baru dibuat), tidak dihapus. Inti aplikasi menghapus kata pemulihan yang dibacanya (saat pemulihan, pengaturan ulang kata sandi, atau pemeriksaan kata-kata itu) setelah menggunakannya; kata-kata identitas baru, yang dibuat untuk ditampilkan, tidak dihapus. Inti itu menghapus kata sandi setelah menggunakannya, kecuali bahwa setelah buka kunci, inti itu menyimpan kata sandi sampai aplikasi terkunci (bagian 9.1). Kata pemulihan dan kata sandi juga melewati layar aplikasi saat ditampilkan atau diketik; memori itu dikelola oleh web view sistem dan tidak dapat dikunci atau dihapus oleh aplikasi.
- **Kata sandi yang hilang tanpa kata pemulihan.** Tidak ada server dan tidak ada pengaturan ulang yang tidak memerlukan kata pemulihan. Identitas itu, dan setiap paket yang hanya disegel untuk identitas itu, tidak dapat dibuka lagi.
- **Salinan yang tidak terenkripsi.** File asli tetap berada di tempatnya setelah dienkripsi, dan file yang telah dibuka adalah file biasa. Menghapusnya terserah orang itu. Pada SSD, menghapus atau menimpa file tidak menjamin data lama sudah hilang.
- **Format lama.** File yang dibuat sebelum v3 mempertahankan perlindungan lamanya: tanda tangannya tidak mencakup konten, dan file itu selalu tampil sebagai dari pengirim yang tidak dikenal.
- **Aplikasi yang terhenti saat membuka sebuah file.**
  Di Mac dan Windows, jika aplikasi itu sendiri terhenti saat membuka (karena crash atau keluar paksa), file atau folder sementara bernama `.forge-partial-…` (tersembunyi di Mac, terlihat di Windows) tetap berada di folder tujuan sampai aplikasi dimulai lagi dan menghapusnya (bagian 4.8). Item itu berisi bagian yang sudah didekripsi, sebelum tanda tangan diperiksa. Sampai saat itu, siapa pun yang dapat membaca folder itu dapat membaca item tersebut; jika folder itu tidak dapat dijangkau pada saat aplikasi dimulai, item itu tetap ada dan aplikasi memberi tahu di mana item itu berada. Keluar secara normal langsung menghapusnya. Di iPhone, iPad, dan Android, aplikasi membuka file ke dalam folder pribadinya sendiri dan mengosongkannya setiap kali dimulai, sehingga tidak ada yang tertinggal di folder yang dapat dilihat orang itu.
- **Paket yang direkayasa untuk menghabiskan memori atau ruang penyimpanan.**
    Paket yang direkayasa dapat terdekompresi menjadi jauh lebih besar daripada ukurannya sendiri. Aplikasi menghentikannya sebelum ruang penyimpanan atau memori perangkat habis (bagian 4.8) dan menghapus apa yang telah ditulisnya, tetapi sampai saat itu paket tersebut memakai ruang penyimpanan atau memori perangkat, dan aplikasi lain mungkin sesaat mendapat lebih sedikit. Catatan berformat baru diperiksa terhadap tanda tangannya sebelum didekompresi. File dan folder berformat baru ditulis selagi dibaca dan diperiksa di akhir; paket dalam format yang lebih lama (engine 1 dan engine 2) memiliki tanda tangan hanya atas header, bukan atas kontennya. Siapa pun dapat membuat paket semacam itu untuk siapa saja yang DID atau kartu kontaknya ia miliki.
- **Komputer kuantum di masa depan, untuk identitas yang DID lamanya pernah dibagikan.** Untuk identitas yang DID atau kartu kontaknya dari sebelum v3 pernah dibagikan, dan untuk setiap file engine 1 yang header-nya menyebut DID itu, komputer kuantum yang cukup besar dapat memulihkan seed dan setiap kunci, lalu membuka apa yang disegel untuk identitas itu. Kata pemulihan baru (identitas baru) adalah satu-satunya perbaikan (“Kelemahan yang ditemukan dan diperbaiki sebelum rilis”, di atas). Hal yang sama berlaku untuk file yang dikirim ke kontak yang dikenal aplikasi hanya dari kartu lama, bahkan oleh pengirim v3: slot itu disegel untuk DID lama kontak tersebut (bagian 3.2). Memperbarui kontak itu dengan kartu barunya tidak menghilangkan hal ini, karena seed kontak itu, dan bersama seed itu kunci barunya, dapat dipulihkan dari DID lama tersebut; hanya jika kontak itu membuat identitas baru dan membagikan kartunya, hal ini hilang untuk file berikutnya.
- **Tidak ada forward secrecy dan tidak ada pencabutan.** File disegel untuk kunci jangka panjang setiap penerima yang dibuat dari seed (hanya sisi pengirim di setiap slot yang baru), sehingga siapa pun yang kelak mendapatkan 24 kata pemulihan atau seed itu dapat membuka setiap file yang dikirim ke identitas itu dan yang salinannya telah direkam. Identitas yang bocor tidak dapat dicabut atau diganti kecuali dengan membuat identitas baru, dan file lama tetap dapat dibaca dengan identitas lama.
- **Kelemahan yang belum diketahui** pada algoritma atau pustaka yang digunakan. Desain hibrida membatasi kerugian dari satu algoritma yang dibobol, untuk identitas yang tidak terkena batasan di atas; desain itu tidak dapat menyingkirkan kemungkinan adanya cacat pada keduanya.

### 8.3 Apa yang dapat dilihat tanpa kunci (paket v3)

| | Tanpa kunci |
|---|---|
| Isi file dan nama asli | Tersembunyi |
| File atau folder | Tersembunyi (catatan dikirim sebagai teks, sehingga terlihat bahwa itu catatan) |
| Untuk siapa paket itu, siapa yang menandatanganinya | Tersembunyi |
| Berapa orang yang dapat membukanya | Hanya langkah padding-nya: 4, 8, 16, 32, 64, lalu kelipatan 64 |
| Berapa penerima yang memakai kartu lama | Terlihat, persis (bukan siapa mereka): padding tidak pernah menambahkan slot kartu lama, sehingga angka ini tidak tersembunyi. Angka ini berkurang seiring orang membagikan kartu barunya |
| Panjang nama asli | Hanya langkah padding metadata (512 byte, 1 KiB, 2 KiB, ...) |
| Ukuran | Terlihat: ukuran total file, yang darinya ukuran konten terkompresi dapat dihitung secara persis (header, 21 byte bingkai setiap potongan, dan trailer 7.331 byte memiliki ukuran yang diketahui) |
| Bahwa ini file Doughnut Forge, engine 3, suite 1 | Terlihat |
| Tanggal | Tidak ada di dalamnya, kecuali di dalam folder (waktu terakhir diubah setiap file, yang hanya dapat dibaca oleh penerima) |

<details class="checked">
<summary>Cara hal ini diperiksa</summary>

Perlindungan di bagian 8.1 masing-masing diuji di bagian yang disebut di sampingnya. Selain itu, pengujian otomatis menelusuri byte yang tersimpan dari sebuah paket v3 utuh, slot-slotnya, komitmen, dan trailer-nya, sebuah kartu v2, dan sebuah blob identitas versi 2, lalu memeriksa bahwa tidak satu pun dari semua itu memiliki rangkaian 8 byte yang sama dengan sebuah rahasia. Untuk paket utuh, rahasia-rahasia itu adalah kunci paket, tiga subkunci yang dibuat darinya, seed pengirim beserta rahasia Ed25519, ML-DSA-87, ML-KEM-768, dan ML-KEM-1024 yang dibuat dari seed itu, serta seed penerima dan rahasia ML-KEM-nya; untuk kartu v2, seed beserta rahasia Ed25519, ML-DSA-87, dan ML-KEM-1024-nya; untuk blob identitas, seed dan kunci yang dibuat dari kata sandi. Panjang yang direkayasa dan pengaturan Argon2 di luar rentang ditolak sebelum pekerjaan apa pun dilakukan, tanpa membuat aplikasi crash.

</details>

---

## 9. Perbedaan antarplatform

**Singkatnya.** Kriptografinya sama di setiap platform: satu inti bersama, format yang sama, dan byte yang sama. Yang berbeda adalah cara setiap platform menjaga file aplikasi dan cara kerja buka kunci dengan sidik jari atau wajah. Android melindungi file aplikasi secara berbeda dari iPhone, dan dokumen ini tidak mengklaim perlindungan file iPhone untuk Android.

### 9.1 Sama di mana-mana

- Satu inti Rust melakukan semua kriptografi di setiap platform: kode yang sama, format yang sama, byte yang sama. Paket, kartu, atau identitas yang dibuat di satu platform dapat dibuka di setiap platform lain.
- Blob identitas, penyimpanan kontak yang terenkripsi, dan file pengaturan memiliki format yang sama di mana-mana.
- Selama aplikasi tidak terkunci, seed disimpan di memori yang dijaga libsodium dan dihapus saat aplikasi terkunci. Inti juga menyimpan kata sandi, di memori biasa, dan menghapusnya saat aplikasi terkunci.
- Kata pemulihan memulihkan identitas yang sama di platform apa pun.

### 9.2 Tempat identitas disimpan, dan cara kerja buka kunci

| Platform | Blob identitas | Buka kunci | Perlindungan tambahan dari platform |
|---|---|---|---|
| **iPhone dan iPad** | Di file pengaturan aplikasi | Kata sandi, atau Face ID / Touch ID jika diaktifkan. Kata sandi (bukan seed) lalu disimpan di Rantai Kunci iOS, hanya di perangkat ini, dan hanya dapat dibaca selama perangkat tidak terkunci; iOS melepaskannya setelah Face ID, Touch ID, atau kode sandi perangkat. | Setiap file aplikasi menggunakan perlindungan data “Complete” dari iOS: tidak dapat dibaca selama perangkat terkunci. File pengaturan tidak disertakan dalam cadangan. Penutup privasi di pengalih aplikasi. |
| **Android** | Di file pengaturan aplikasi, di folder pribadi aplikasi | Kata sandi, atau buka kunci dengan sidik jari atau wajah jika ponsel memiliki biometrik kuat yang terdaftar. Kata sandi disimpan dalam keadaan terenkripsi di bawah kunci Android Keystore yang memerlukan biometrik kuat (sidik jari atau wajah) pada setiap penggunaan, tanpa alternatif berupa PIN ponsel. Menambahkan sidik jari atau wajah baru membuat kunci itu tidak dapat digunakan, dan aplikasi lalu meminta kata sandi dan menjelaskan alasannya. | Penyimpanan yang dienkripsi dengan kredensial: tidak dapat dibaca setelah ponsel dimulai ulang sampai buka kunci pertama ponsel, tetapi dapat dibaca selagi ponsel terkunci setelah itu. Tanpa cadangan aplikasi atau transfer antarperangkat. Build rilis memblokir tangkapan layar dan rekaman layar. |
| **Mac** | Di file pengaturan aplikasi | Hanya kata sandi | macOS App Sandbox. File pengaturan tidak disertakan dalam cadangan Time Machine. |
| **Windows** | Di file pengaturan aplikasi | Hanya kata sandi | Tidak ada yang khusus untuk aplikasi ini. |
| **Linux** | Linux belum menjadi platform yang didukung; tidak ada klaim apa pun untuknya. | | |

### 9.3 Android bukan iOS

Android tidak memiliki padanan kelas perlindungan data iOS yang digunakan iPhone untuk file aplikasi. Pada ponsel Android yang terkunci tetapi sudah pernah dibuka kuncinya sejak terakhir dimulai ulang, penyerang yang dapat menembus pemisahan aplikasi milik Android sendiri (ponsel yang di-root atau dieksploitasi) dapat membaca file aplikasi. Paket, blob identitas, dan penyimpanan kontak tetap dienkripsi oleh aplikasi dan memerlukan kunci atau kata sandi orang itu. DID dan nama tampilan di file pengaturan tidak dienkripsi, dan file yang baru saja dibuka aplikasi dapat dibaca di folder pribadinya sampai aplikasi mengosongkannya (saat jendela dekripsi ditutup, setelah file itu dibagikan atau disimpan, atau saat aplikasi dimulai berikutnya). Tidak ada teks di aplikasi yang mengklaim perlindungan data ala iOS untuk Android.

Di Android, jika System WebView ponsel lebih lama dari versi 111, aplikasi hanya menampilkan layar yang meminta orang itu memperbaruinya dari Google Play; tombolnya membuka Google Play, dan aplikasi itu sendiri tidak membuat koneksi apa pun.

### 9.4 Biometrik di desktop

Kode untuk buka kunci dengan biometrik (sidik jari atau wajah) di desktop sudah ada tetapi dinonaktifkan: inti Rust menolak melepaskan kata sandi yang tersimpan di desktop, dan layar tidak menawarkannya di Mac atau Windows.

### 9.5 Byte yang sama di setiap prosesor

Sebuah pustaka, dalam kasus yang jarang, dapat menghitung hasil yang berbeda di prosesor yang berbeda. Karena itu, pengujian pascakuantum (bagian 11) dijalankan di setiap keluarga prosesor tempat aplikasi dirilis: Mac arm64 (semua pengujian), Mac x86_64 dan iOS Simulator (data uji NIST, pemeriksaan silang libcrux, pengujian kunci, format, dan pengubahan; file uji v3 yang beku), Android arm64 dan armv7 (pengujian yang sama, dijalankan di Pixel 6a, dengan data uji diperiksa file demi file terhadap salinan di mesin build sebelum dijalankan, dan jumlah vektor uji serta file yang diperiksa dibandingkan), dan Windows x86_64 (pengujian yang sama, dijalankan di build rilis di Windows sebelum aplikasi Windows dibuat). Perangkat keras iPhone dan iPad diperiksa melalui aplikasi itu sendiri: dengan 3.0.0, file yang dienkripsi di Mac dan di ponsel Android terbuka di iPhone dan iPad, dan file yang dienkripsi di sana terbuka di Mac dan di ponsel Android.

### 9.6 Waktu buka kunci

Waktu median untuk satu kali eksekusi Argon2id pada pengaturan v2 (256 MiB, 3 putaran, 1 jalur), masing-masing lima kali eksekusi: Mac arm64 355 ms; emulator Android (arm64) 440 ms; iOS Simulator 793 ms; Pixel 6a 597 ms dengan build 64-bit yang dijalankan ponsel itu, dan 2.304 ms dengan build 32-bit, yang hanya dijalankan oleh ponsel tanpa dukungan 64-bit. Waktu pada iPhone sungguhan tidak diukur secara terpisah. Ponsel yang lebih lambat memerlukan waktu lebih lama; pengaturannya disimpan di blob, sehingga tidak ada yang rusak.

<details class="checked">
<summary>Cara hal ini diperiksa</summary>

Pengujian otomatis membaca pengaturan dan kode aplikasi Android. Pengujian itu memeriksa bahwa build rilis memblokir tangkapan layar dan rekaman layar serta menonaktifkan cadangan aplikasi dan transfer antarperangkat. Pengujian itu juga memeriksa bahwa build rilis tidak menyertakan izin untuk menggunakan internet dan izin untuk melihat koneksi jaringan. Buka kunci dengan sidik jari atau wajah diperiksa untuk memastikan bahwa setiap penggunaan memerlukan biometrik kuat. Di Mac, iPhone, dan iPad, pengujian memeriksa bahwa file pengaturan ditandai agar tidak disertakan dalam cadangan. Jalur biometrik desktop diperiksa untuk memastikan jalur itu ditolak di inti. Waktu buka kunci diukur secara manual, lima kali eksekusi di setiap platform, dengan median yang dilaporkan.

</details>

---

## 10. Keacakan

**Singkatnya.** Setiap nilai acak yang digunakan aplikasi untuk v3, seperti kunci, berasal langsung dari generator acak aman milik sistem operasi, melalui satu bagian kecil aplikasi. Jika sistem operasi tidak dapat menyediakan byte acak, operasi itu berhenti; aplikasi tidak pernah beralih ke sumber yang lebih lemah.

### 10.1 Satu sumber

Setiap nilai acak yang digunakan kode v3 berasal dari generator acak aman milik sistem operasi, melalui satu modul kecil yang dibangun di atas pustaka `getrandom`. Setiap pengambilan langsung ke sistem operasi; tidak ada yang diberi seed, tidak ada yang disimpan dalam cache, dan tidak ada pengambilan yang digunakan ulang untuk dua tujuan. Jika sumber milik sistem operasi gagal, operasi itu gagal; operasi itu tidak pernah beralih ke byte yang lebih lemah. Modul itu juga memeriksa bahwa sumber itu merespons sebelum sebuah pekerjaan dimulai, sehingga pekerjaan gagal sebelum dimulai, bukan di tengah jalan.

### 10.2 Apa yang diambil

| Nilai | Byte | Kapan |
|---|---|---|
| Kunci paket (DEK) | 32 | setiap paket |
| file_salt | 32 | setiap paket |
| ID progres (tidak disimpan) | 16 | setiap paket |
| Rahasia X25519 efemeral | 32 | setiap slot, asli atau tiruan |
| Keacakan enkapsulasi ML-KEM m | 32 | setiap slot, asli atau tiruan |
| Seed kunci ML-KEM-1024 sekali pakai | 64 | setiap slot tiruan |
| Rahasia X25519 sekali pakai | 32 | setiap slot tiruan |
| Nilai terbungkus tiruan | 32 | setiap slot tiruan |
| Pengambilan untuk pengacakan | masing-masing 4, lebih banyak jika ditolak | setiap paket |
| Keacakan hedging ML-DSA | 32 | setiap tanda tangan paket dan setiap kartu |
| Salt dan nonce blob identitas v2 | 16 + 12 | setiap pembungkusan |
| Seed identitas baru | 32 | setiap identitas baru |
| Nonce penyimpanan kontak | 12 | setiap penyimpanan kontak |
| Posisi pemeriksaan kata pemulihan | 1 per posisi, lebih banyak jika ditolak | setiap pemeriksaan kata pemulihan |
| Nama keluaran sementara (`.forge-partial-…`) | 8 | setiap file atau folder sementara |
| Folder rekaman untuk setiap sesi aplikasi | 8 | setiap kali aplikasi dimulai |
| Nama folder kotak masuk untuk file yang dibagikan ke aplikasi (Android) | 16 | setiap file yang dibagikan masuk atau dipilih |

<details class="checked">
<summary>Cara hal ini diperiksa</summary>

Pengujian otomatis menyegel banyak slot kunci dan blob identitas, lalu memeriksa bahwa setiap nilai acak selalu baru dan bahwa nilai yang diambil untuk tujuan yang berbeda tidak memiliki byte yang sama. Sumber keacakan diperiksa untuk memastikan sumber itu merespons, dan memberikan keluaran yang berbeda setiap kali.

</details>

---

## 11. Pengujian

**Singkatnya.** Setiap perubahan pada kriptografi ditulis dengan pengujian terlebih dahulu. Algoritma pascakuantum diperiksa terhadap data uji NIST sendiri dan terhadap implementasi kedua yang independen. Contoh file dalam setiap format lama yang masih dibaca aplikasi disimpan bersama pengujian, dan setiap versi baru harus dapat membukanya.

### 11.1 Data uji NIST

Sebagian dari vektor uji ACVP milik NIST (jawaban yang diketahui dan dipublikasikan, diambil pada 13 November 2026, dengan sumbernya dan hash file NIST lengkapnya dicatat) dijalankan untuk ML-KEM-768 dan ML-KEM-1024 (pembuatan kunci, enkapsulasi, dekapsulasi) dan ML-DSA-87 (pembuatan kunci, penandatanganan, pemeriksaan tanda tangan). File data uji dipatok dengan hash.

### 11.2 Pemeriksaan silang libcrux

Kode RustCrypto aplikasi dibandingkan dengan libcrux, implementasi independen yang hanya digunakan dalam pengujian. Untuk masing-masing 3 seed tetap dan 200 seed acak baru, keduanya harus memberikan kunci publik, ciphertext, dan rahasia bersama ML-KEM-768 dan ML-KEM-1024 yang identik, membuka ciphertext satu sama lain, dan sepakat tentang hasil implicit rejection FIPS 203 untuk ciphertext yang diubah; serta kunci publik dan tanda tangan ML-DSA-87 yang identik dari seed dan keacakan yang sama, dengan masing-masing menerima tanda tangan yang lain, dan RustCrypto menolak tanda tangan itu untuk pesan lain. libcrux, yang menurunkan kunci baru identitas secara mandiri, juga harus mendapatkan kunci yang sama.

### 11.3 File uji beku, dipatok dengan hash

Setiap format lama yang masih dibaca aplikasi memiliki file uji beku yang dibuat sekali oleh generator dan tidak pernah dibuat ulang: paket engine 1 dan engine 2, blob identitas, kata pemulihan, penyimpanan kontak, file pengaturan, dan sebuah kartu v1. v3 menambahkan paket beku (sebuah catatan, sebuah file dengan satu penerima berkartu lama, sebuah folder yang mencakup dua potongan), sebuah kartu v2, sebuah blob identitas v2, dan sebuah paket yang disegel untuk kartu v2 milik orang kedua, serta, untuk perbaikan kunci di bagian 8, sebuah kartu v2 yang dibuat dengan kunci baru, paket-paket (engine 2 dan v3) yang disegel untuk kunci baru, dan kunci serta DID baru yang diharapkan dari identitas-identitas uji. SHA-256 setiap file beku dipatok, dan pengujian gagal jika patokan hash suatu file dihapus atau file itu diubah. Setiap versi berikutnya harus tetap dapat membuka semuanya.

### 11.4 Pengujian pengubahan

Masing-masing hal berikut ditolak, dan tidak ada yang disimpan: paket yang dipotong pada setiap batas potongan, di dalam sebuah potongan, di trailer, dan satu byte kurang dari panjang penuhnya; satu byte setelah trailer; setiap nilai lain dari flag setiap potongan; satu byte yang diubah di salt, sebuah slot, komitmen, metadata, panjang, ciphertext, dan tag sebuah potongan, serta trailer; suite yang tidak dikenal; panjang yang direkayasa; jumlah slot yang bukan jumlah ber-padding; penerima yang membangun ulang konten di bawah tanda tangan penanda tangan; paket yang memuat dua kunci; slot yang dipindahkan ke file lain; kunci X25519 palsu berorde rendah; kunci penerima yang diubah.

### 11.5 Pengujian format dan bolak-balik (round-trip)

Tata letak diperiksa byte demi byte, beserta aturan padding, slot tiruan, keadilan pengacakan, bahwa dua penyegelan file yang sama tidak memiliki kesamaan apa pun selain tata letaknya, dan bahwa paket hanya terbuka untuk pengirim dan penerimanya.

### 11.6 Pengujian kebocoran

Byte yang tersimpan dari sebuah paket v3 (header, slot, komitmen, trailer), sebuah kartu v2, dan sebuah blob identitas v2 diperiksa untuk memastikan tidak ada rangkaian 8 byte yang sama dengan sebuah rahasia: untuk paket utuh, kunci paket, tiga subkunci yang dibuat darinya, seed pengirim beserta rahasia Ed25519, ML-DSA-87, ML-KEM-768, dan ML-KEM-1024 yang dibuat dari seed itu, serta seed penerima dan rahasia ML-KEM-nya; untuk kartu v2, seed beserta rahasia Ed25519, ML-DSA-87, dan ML-KEM-1024-nya; untuk blob identitas, seed dan kunci yang dibuat dari kata sandi.

### 11.7 Tinjauan

Setiap bagian pekerjaan ditinjau oleh peninjau AI yang belum melihat pekerjaan itu, dan setiap masalah yang ditemukan dalam tinjauan itu diperbaiki atau diajukan kepada pengembang sebelum pekerjaan itu digabungkan. Sebelum rilis, peninjau AI yang baru meninjau seluruh rilis, dengan tahap kedua yang membaca seluruh kode yang membaca dan menulis file v3, dan tinjauan AI berikutnya mencari apa pun yang telah dirusak oleh perubahan terakhir sebelum rilis. Ini adalah tinjauan internal, yang dilakukan oleh peninjau AI, bukan audit dari pihak luar: belum ada audit oleh kriptografer manusia.

### 11.8 Pemeriksaan lengkap

Pemeriksaan lengkap untuk 3.0.0 lulus di Mac, bersama pengujian Android. Di Windows, pengujian yang sama dijalankan di build rilis sebelum aplikasi Windows dibuat.

<details class="checked">
<summary>Cara hal ini diperiksa</summary>

Pengujian yang dijelaskan di sini disimpan bersama kode aplikasi. Pengujian yang mencakup sebuah perubahan dijalankan bersama perubahan itu, dan rangkaian lengkapnya dijalankan di platform yang tercantum di bagian 9.5 sebelum rilis. File uji beku dipatok dengan hash-nya, sehingga file yang diubah atau dibuat ulang membuat pengujian gagal.

</details>

---

## 12. Kompatibilitas dengan format yang lebih lama

**Singkatnya.** Setiap file `.vlt2`, dan setiap identitas, kata pemulihan, dan kontak yang dibuat oleh versi sebelumnya, tetap berfungsi, tanpa langkah baru. Satu-satunya perubahan yang terlihat: DID dan kode kontak setiap identitas berubah satu kali (bagian 2.3), sehingga kontak memerlukan kartu baru agar file dapat menampilkan nama pengirim. File lama tidak pernah diubah. File baru tidak dapat dibuka di versi aplikasi yang lebih lama, yang menampilkan pesan galat (di 2.0.0, “Tidak dapat diselesaikan”) dan tidak mengubah apa pun; memperbarui ke v3 sudah cukup, begitu v3 tersedia di toko aplikasi orang itu.

### 12.1 Apa yang tetap berfungsi

| Apa yang dimiliki seseorang | Setelah v3 |
|---|---|
| Paket yang dibuat sebelum v3 (engine 1 dan engine 2; namanya berakhiran `.vlt2`, sama seperti file v3) | Terbuka seperti sebelumnya, selamanya. Ditampilkan sebagai “Pengirim tidak ditampilkan”, dengan “File ini dibuat dengan versi lama Doughnut Forge, jadi file ini tidak menyebutkan siapa pengirimnya.”, bahkan jika berasal dari sebuah kontak atau dari orang itu sendiri. |
| Blob identitas v1 | Dapat dibuka kuncinya seperti sebelumnya; dibungkus ulang sebagai v2, terikat pada DID baru, pada buka kunci berikutnya, tanpa langkah baru |
| 24 kata pemulihan | Tidak berubah; pemulihan memberikan seed yang sama, DID baru, dan setiap kunci |
| DID, kartu kontak, dan kode kontak milik orang itu sendiri | Berubah satu kali, pada buka kunci pertama di v3 (bagian 2.3). File yang disegel untuk kartu lama tetap dapat dibuka. Kontak yang memegang kartu lama memerlukan kartu baru sebelum file dari orang itu dapat menampilkan nama orang itu |
| Penyimpanan kontak | Terbuka seperti sebelumnya; hanya kolom opsional baru |
| Kartu kontak v1 | Diimpor seperti sebelumnya; file dari kontak-kontak itu tampil sebagai dari pengirim yang tidak dikenal sampai mereka membagikan kartu v2 |
| Kontak tersimpan | Tetap disimpan, dan tetap dapat dikirimi file (slot ML-KEM-768 yang disegel untuk DID lama). Memilih kartu v2 dengan DID baru di “Perbarui kartu kontak” mengganti kontak itu, dengan tetap mempertahankan namanya; bandingkan kode kontaknya. |
| Pengaturan sidik jari, wajah, Face ID, dan Touch ID | Tidak berubah |

### 12.2 Apa yang terjadi saat menyimpan

Aplikasi tidak pernah menulis ulang paket yang sudah ada. Setiap paket yang dibuatnya mulai dari v3 adalah paket v3, termasuk ketika seseorang membuka file lama lalu mengenkripsinya lagi. File lama di disk tidak pernah diubah.

### 12.3 Aplikasi lama dan file baru

- Aplikasi lama tidak dapat membuka paket v3 atau blob identitas v2, dan menolak kartu v2 sebagai versi yang tidak didukung (diperiksa di kode rilis produksi; pemeriksaan ke depan, yaitu versi lama terhadap file baru, tidak menguji kartu). Tidak ada yang ditulis dan tidak ada yang hilang.
- Keempat versi rilis yang diperiksa, 2.0.0 (rilis produksi), 0.4.44, 0.4.42, dan 0.4.41, masing-masing menolak paket v3 dan tidak menulis apa pun. (Diperiksa dengan menjalankan engine masing-masing versi di Mac terhadap setiap paket v3 beku: masing-masing gagal dengan pesan galat yang menyebut engine yang tidak didukung dan tidak menulis apa pun di tujuan atau di samping file.) Mulai rilis ini, file dari versi yang lebih baru lagi dilaporkan sebagai “Dibuat oleh versi yang lebih baru”.
- Blob identitas v2 di aplikasi lama (hanya mungkin dengan menurunkan versi di mesin uji) gagal seperti kata sandi yang salah; kata pemulihan tetap memulihkan identitas itu.
- v3 tiba di setiap toko aplikasi secara terpisah, sesuai waktu setiap toko menyediakannya. Sampai v3 tiba di toko seseorang, aplikasi orang itu tidak dapat membuka file v3, seperti dijelaskan di atas, dan tidak ada yang hilang; setelah memperbarui, file yang sama dapat dibuka.

<details class="checked">
<summary>Cara hal ini diperiksa</summary>

File beku dari setiap format lama yang masih dibaca (paket engine 1 dan engine 2, blob identitas versi 1, kata pemulihan, penyimpanan kontak, file pengaturan, dan sebuah kartu v1) disimpan tanpa perubahan dan dibuka oleh pengujian setiap versi baru. File yang dibuat oleh kode rilis sebelumnya juga disimpan dan dibuka, termasuk folder. Pengujian memeriksa bahwa paket, kartu, atau identitas dari versi yang lebih baru dilaporkan sebagai “Dibuat oleh versi yang lebih baru”, dan bahwa aplikasi lama membaca nama identitas versi 2 lalu gagal membuka kuncinya, seperti yang terjadi pada kata sandi yang salah. Rilis produksi, 2.0.0, dan tiga rilis sebelumnya, 0.4.44, 0.4.42, dan 0.4.41, masing-masing diperiksa untuk memastikan semuanya menolak setiap file uji v3 beku dengan pesan galat yang menyebut engine yang tidak didukung, tanpa menulis apa pun di tujuan atau di samping file, sambil tetap membuka file yang dibuat oleh kode saat ini dalam format yang dikenalnya.

</details>

---

## 13. Pustaka

**Singkatnya.** Doughnut Forge menggunakan pustaka open source yang terkenal untuk setiap algoritma dan tidak menulis algoritma sandinya sendiri. Cara pustaka-pustaka itu digabungkan (bagian 4 sampai 6) adalah kode milik aplikasi sendiri.

Dari daftar terkunci versi pustaka aplikasi untuk rilis 3.0.0.

| Fungsi | Pustaka | Versi |
|---|---|---|
| AES-256-GCM | aes-gcm (RustCrypto) | 0.10.3 |
| Argon2id | argon2 (RustCrypto) | 0.5.3 |
| ML-KEM-768 dan ML-KEM-1024 | ml-kem (RustCrypto) | 0.3.2 |
| ML-DSA-87 | ml-dsa (RustCrypto) | 0.1.2 |
| X25519 | x25519-dalek | 2.0.1 |
| Ed25519 | ed25519-dalek | 2.2.0 |
| Curve25519 | curve25519-dalek | 4.1.3 |
| HKDF | hkdf (RustCrypto) | 0.12.4 |
| SHA-256 dan SHA-512 | sha2 (RustCrypto) | 0.10.9 |
| Perbandingan berwaktu konstan | subtle | 2.6.1 |
| Sumber acak sistem operasi | getrandom | 0.2.17 (modul keacakan milik aplikasi sendiri; pustaka lain juga membawa 0.3.4 dan 0.4.3 ke dalam build) |
| Kata pemulihan | bip39 | 2.2.2 |
| Rahasia di memori | secrets (libsodium) | 1.3.0 |
| Menghapus rahasia dari memori | zeroize | 1.9.0 |
| Kompresi | zstd | 0.13.4 |
| Hanya untuk pemeriksaan silang pengujian, tidak pernah di aplikasi | libcrux-ml-kem, libcrux-ml-dsa | 0.0.11 |

<details class="checked">
<summary>Cara hal ini diperiksa</summary>

Versi di atas dibaca dari daftar terkunci pustaka aplikasi, yang menetapkan versi persis setiap pustaka di setiap build. Sebuah pengujian otomatis memeriksa bahwa pustaka kompresi tetap berada pada atau di atas versi yang memperbaiki advisori yang telah dipublikasikan. Pustaka pascakuantum diperiksa terhadap data uji NIST dan libcrux seperti yang dijelaskan di bagian 11.

</details>

---

## Glosarium

- **AES-256-GCM.** Algoritma sandi yang banyak digunakan, yang mengenkripsi data dan menambahkan tag 16 byte, sehingga setiap perubahan pada data terenkripsi membuatnya gagal dibuka. “256” adalah panjang kunci dalam bit.
- **Argon2id.** Fungsi peregangan kata sandi yang membuat setiap tebakan kata sandi memakan waktu dan memori dalam jumlah tetap.
- **Associated data (AAD).** Data tambahan yang tidak dienkripsi tetapi terikat pada pesan terenkripsi, sehingga mengubahnya membuat pesan itu gagal dibuka.
- **BIP-39.** Standar yang dipublikasikan untuk menuliskan sebuah rahasia sebagai daftar kata.
- **Kartu kontak.** File kecil (`.vltc2`) yang memuat nama dan kunci publik seseorang, yang dibagikannya agar orang lain dapat mengirim file kepadanya.
- **Kode kontak.** 16 karakter yang dibuat dari DID sebuah identitas dan, untuk kartu baru, dari kedua kunci tanda tangannya. Dua orang membandingkannya secara langsung atau melalui panggilan untuk memastikan sebuah kartu adalah kartu yang benar.
- **DEK, kunci paket.** Kunci acak yang melindungi satu file. Kunci ini dikunci secara terpisah untuk setiap orang yang dituju file itu.
- **DID.** Decentralised identifier (pengenal terdesentralisasi): nama publik sebuah identitas, yang menyebut kunci publik X25519 dan ML-KEM-768-nya.
- **Ed25519.** Skema tanda tangan klasik yang banyak digunakan.
- **Kunci efemeral.** Kunci yang dibuat baru untuk satu penggunaan lalu dibuang.
- **Hash (SHA-256, SHA-512).** Fungsi yang mengubah masukan apa pun menjadi sidik jari pendek dengan panjang tetap; mengubah satu byte masukan saja mengubah sidik jari itu sepenuhnya.
- **HKDF.** Fungsi standar yang mengubah satu rahasia menjadi beberapa kunci yang independen, masing-masing terikat pada labelnya sendiri.
- **Hibrida.** Metode klasik dan metode pascakuantum yang digunakan bersama, sehingga penyerang harus membobol keduanya. Bagian 8 menjelaskan satu batasan, untuk identitas yang DID-nya dari sebelum v3 pernah dibagikan.
- **Komitmen kunci.** Nilai yang disimpan di sebuah file yang mengikat file itu ke tepat satu kunci, sehingga satu file tidak dapat dibuat agar terbuka secara berbeda untuk orang yang berbeda.
- **Slot kunci.** Bagian header sebuah file yang memuat kunci file itu, terkunci untuk satu orang.
- **ML-DSA-87.** Skema tanda tangan pascakuantum yang distandardisasi NIST dalam FIPS 204, pada pengaturan kekuatan tertingginya.
- **ML-KEM-768, ML-KEM-1024.** Pertukaran kunci pascakuantum yang distandardisasi NIST dalam FIPS 203. 1024 adalah pengaturan kekuatan tertinggi.
- **NIST.** National Institute of Standards and Technology milik Amerika Serikat, yang menerbitkan standar pascakuantum yang digunakan di sini.
- **Nonce.** “Angka yang digunakan sekali”: nilai yang tidak boleh berulang di bawah kunci yang sama.
- **Pascakuantum.** Dirancang untuk tahan terhadap serangan komputer kuantum di masa depan.
- **Kata pemulihan.** 24 kata yang merupakan seed, dalam bentuk tertulis.
- **Salt.** Nilai acak yang dicampurkan saat sebuah kunci dibuat, sehingga kata sandi atau rahasia yang sama menghasilkan kunci yang berbeda setiap kali.
- **Seed.** Satu rahasia 32 byte yang menjadi asal setiap kunci sebuah identitas.
- **Side channel.** Informasi yang bocor dari cara kerja sebuah perangkat (waktu, daya, memori), bukan dari apa yang dikeluarkannya.
- **Tanda tangan.** Nilai yang dibuat dengan kunci privat dan dapat diperiksa oleh siapa pun yang memiliki kunci publik pasangannya, yang menunjukkan bahwa data yang ditandatangani tidak berubah sejak ditandatangani.
- **X25519.** Pertukaran kunci klasik yang banyak digunakan, berbasis kurva eliptik.
- **Zstandard.** Metode kompresi, yang digunakan sebelum enkripsi untuk membuat file lebih kecil.
