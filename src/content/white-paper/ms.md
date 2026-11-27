---
title: Kertas putih keselamatan Doughnut Forge
description: Cara Doughnut Forge melindungi fail, kunci dan identiti, dalam kata-kata mudah dahulu, kemudian butiran teknikal penuh, dan cara setiap bahagian diperiksa.
lead: Cara Doughnut Forge melindungi fail, kunci dan identiti. Setiap bahagian bermula dengan kata-kata mudah, kemudian memberikan butiran penuh.
pdf: Muat turun kertas putih (PDF)
lang: ms
reference: Ini ialah terjemahan. Versi bahasa Inggeris ialah rujukannya.
---

## Gambaran keseluruhan

**Apa yang dilindungi oleh Doughnut Forge.** Doughnut Forge menyulitkan fail, folder dan nota supaya hanya orang yang dimaksudkan boleh membukanya. Ia berjalan pada Android, iPhone dan iPad, Mac dan Windows. Ia tidak mempunyai pelayan, akaun atau storan awan. Kunci dibuat pada peranti, fail disulitkan pada peranti, dan tiada apa-apa meninggalkan peranti melainkan pengguna sendiri berkongsinya.

**Caranya.** Setiap orang mempunyai satu identiti: satu rahsia yang terdiri daripada 32 bait rawak, ditulis sebagai 24 perkataan pemulihan. Semua kunci orang itu dibuat daripadanya. Apabila sesuatu fail disulitkan, fail itu dikunci dengan kunci baharunya sendiri, dan kunci itu kemudian dikunci secara berasingan untuk setiap orang yang dibenarkan membukanya. Setiap kuncian itu menggunakan dua kaedah serentak: satu kaedah klasik yang telah lama dipercayai, dan satu kaedah pascakuantum yang direka untuk menahan serangan oleh komputer kuantum pada masa hadapan. Kaedah-kaedah pascakuantum yang digunakan ialah piawaian NIST (NIST ialah National Institute of Standards and Technology Amerika Syarikat). Penyerang perlu memecahkan kedua-duanya, dengan satu had: bagi identiti yang nama awamnya (DID) dari sebelum v3 telah dikongsi, komputer kuantum pada masa hadapan masih boleh membina semula setiap kunci (bahagian 8, “Kelemahan yang ditemui dan dibaiki sebelum keluaran”). Setiap fail baharu juga ditandatangani dua kali oleh orang yang membuatnya, sekali lagi dengan satu kaedah klasik dan satu kaedah pascakuantum, dan tandatangan itu meliputi seluruh fail. Pada peranti, identiti disimpan berkunci di bawah kata laluan pengguna, yang diregangkan dengan fungsi yang sengaja perlahan dan memerlukan banyak memori supaya meneka kata laluan menjadi mahal.

**Apa yang dilihat oleh pengguna.** Fail dalam format baharu yang telah diubah, dipotong pendek, disusun semula atau dicampur dengan fail lain tidak dibuka, dan tiada apa-apa daripadanya disimpan, kecuali jika pengguna menghentikan pembukaan folder di tengah jalan: dalam keadaan itu, fail yang sudah siap dikekalkan (bahagian 7.4).

Pada komputer Mac atau Windows, jika aplikasi itu sendiri dihentikan semasa fail sedang dibuka (kerana ranap atau paksa keluar), salinan sementara bagi bahagian yang sudah dibuka mungkin tertinggal dalam folder tempat fail itu dibuka sehingga aplikasi dimulakan pada kali seterusnya. Aplikasi merekodkan setiap salinan sedemikian sebelum membuatnya dan membuangnya apabila ia dimulakan pada kali seterusnya; jika ia tidak dapat mencapai folder itu, ia memberitahu pengguna di mana salinan itu berada, selepas buka kunci, pada setiap permulaan sehingga salinan itu hilang (bahagian 4.8 dan 8.2). Pada iPhone, iPad dan Android, aplikasi membuka fail ke dalam folder peribadinya sendiri, yang dikosongkannya setiap kali ia dimulakan.

Aplikasi menamakan kenalan sebagai pengirim hanya apabila fail ditandatangani dengan kunci pada kad baharu kenalan itu. Jika tidak, aplikasi menunjukkan bahawa pengirim tidak diketahui. Nama itu hanya boleh dipercayai setakat mana kad itu boleh dipercayai: bandingkan kod kenalan.

**Perkara yang tidak dilindunginya.**

- Peranti yang sudah pun terjejas (perisian hasad, atau seseorang yang mengawal peranti semasa aplikasi tidak dikunci).
- Sesiapa yang mempunyai 24 perkataan pemulihan, atau kata laluan bersama peranti; pada iPhone dan iPad dengan Face ID atau Touch ID dihidupkan, juga sesiapa yang mempunyai peranti dan kod laluannya.
- Apa yang dilakukan oleh penerima dengan fail selepas mereka membukanya. Penerima juga boleh menunjukkan kepada orang lain siapa yang menandatangani sesuatu fail.
- Apa yang boleh dilihat dari luar fail: saiznya, namanya pada cakera, tarikhnya, tempat ia disimpan dan cara ia dihantar.
- Kata laluan yang hilang apabila perkataan pemulihan juga hilang. Tiada pelayan dan tiada cara lain untuk kembali.
- Komputer kuantum pada masa hadapan, bagi identiti yang DID atau kad kenalannya dari sebelum v3 telah dikongsi, bagi setiap fail format lama (engine 1) yang pengepalanya menamakan DID itu, dan bagi fail yang dihantar kepada kenalan yang hanya dikenali melalui kad lama, kerana kunci fail itu dikunci kepada DID lama kenalan itu (bahagian 3.2). Perkataan pemulihan baharu (identiti baharu) ialah satu-satunya pembaikan bagi identiti yang terdedah. Mengemas kini kenalan dengan kad baharu mereka tidak membantu: DID lama mereka ada pada kad lama, jadi benih mereka, dan bersamanya kunci baharu mereka, kekal terdedah. Hanya apabila kenalan itu membuat identiti baharu dan berkongsi kadnya barulah fail kemudian dilindungi (bahagian 8).
- Sesiapa yang kemudian mendapat perkataan pemulihan atau benih sesuatu identiti. Tiada forward secrecy dan tiada pembatalan: fail dimeterai kepada kunci jangka panjang setiap penerima yang dibuat daripada benih (hanya bahagian pengirim dalam setiap slot yang baharu), jadi sesiapa yang kemudian mendapat 24 perkataan pemulihan atau benih itu boleh membuka setiap fail yang telah dirakam yang dihantar kepada identiti itu. Identiti yang bocor tidak boleh dibatalkan atau digantikan kecuali dengan membuat identiti baharu, dan fail lama kekal boleh dibaca di bawah identiti lama.
- Kelemahan dalam algoritma yang belum ditemui oleh sesiapa. Penggunaan dua kaedah serentak mengehadkan kerosakan jika salah satu daripadanya dipecahkan (bagi identiti yang tidak terkena had di atas); ia tidak dapat menolak kemungkinan kelemahan dalam kedua-duanya.

**Apa yang baharu dalam format kripto v3.** v3 ialah format fail baharu, kad kenalan baharu, kod kenalan baharu dan cara baharu untuk menyimpan identiti di bawah kata laluan. Ia menambah ML-KEM-1024 dan ML-DSA-87 (tetapan terkuat bagi piawaian ML-KEM dan ML-DSA NIST) kepada setiap identiti, menandatangani seluruh fail dengan tandatangan klasik dan tandatangan pascakuantum, mengikat setiap bahagian fail kepada setiap bahagian lain, hanya menunjukkan julat kasar bagi bilangan orang yang dituju oleh fail dan panjang namanya (bilangan penerima yang hanya dikenali melalui kad lama masih kelihatan dengan tepat), dan menyimpan identiti di bawah tetapan kata laluan yang jauh lebih kuat. Ia juga membuat kunci X25519 dan Ed25519 setiap identiti daripada benih melalui label tersendiri, jadi DID dan kod kenalan setiap identiti berubah sekali (bahagian 2.3). Setiap fail `.vlt2` yang dibuat oleh versi terdahulu masih boleh dibuka.

**Tentang kertas ini.** Kertas ini menerangkan Doughnut Forge 3.0.0, keluaran yang memperkenalkan format kripto v3. Doughnut Forge belum menjalani audit keselamatan luar: belum ada audit oleh ahli kriptografi manusia. Semakan yang diterangkan dalam bahagian 11.7 dijalankan oleh penyemak AI. Setiap bahagian bermula dengan ringkasan pendek dalam kata-kata mudah, kemudian memberikan butiran teknikal penuh, dan berakhir dengan “Cara perkara ini diperiksa”: apa yang diuji, dan bagaimana. Glosari terdapat di hujung. Dalam kertas ini, membuka fail bermaksud apa yang dilakukan oleh Nyahsulit dalam aplikasi.

---

## 1. Prinsip reka bentuk

**Ringkasnya.** Doughnut Forge berfungsi sepenuhnya pada peranti, membuat setiap kunci daripada satu rahsia, dan menggunakan kaedah yang telah lama mantap (“klasik”) bersama kaedah pascakuantum untuk setiap fail dan kad kenalan baharu. Ia dibina daripada piawaian yang diterbitkan dan digunakan secara meluas, dan menolak mana-mana fail, kad atau identiti yang susun aturnya tidak sepadan tepat dengan formatnya.

1. **Luar talian, sentiasa.** Aplikasi tidak membuat sebarang sambungan rangkaian sendiri: tiada akaun, tiada log masuk, tiada analitik, tiada laporan ranap, tiada pemeriksaan kemas kini. (Apple, Google dan Microsoft boleh mengumpul laporan ranap melalui sistem pengendalian apabila pengguna membenarkannya dalam tetapan sistem itu sendiri; aplikasi sendiri tidak menghantar apa-apa. Supaya laporan sedemikian dapat dibaca, setiap binaan iPhone dan iPad disertakan dengan nama fungsi aplikasi sendiri, yang hanya pergi kepada Apple, bersama muat naik itu. Binaan Mac 3.0.0 tidak menyertakannya.) Tiada pelayan yang boleh menyimpan kunci, melihat siapa berhubung dengan siapa, atau dipaksa menyerahkan apa-apa. Pada iPhone, iPad dan Android, Doughnut Forge percuma untuk dimuat turun dan digunakan, termasuk penyulitan teks dan membuka apa sahaja yang dihantar kepada anda. Menyulitkan fail, foto dan video ialah pembelian sekali sahaja. Pembelian dikendalikan sepenuhnya oleh App Store atau Google Play: aplikasi kedai itu sendiri dan sistem pengendalian yang berhubung dengan kedai. Aplikasi meminta sistem untuk harga, untuk helaian pembelian kedai dan untuk mengetahui sama ada pembelian itu dimiliki; pada Android, ia juga mengesahkan pembelian itu. Pada iPhone dan iPad, aplikasi hanya mengira pembelian yang telah ditandatangani oleh App Store dan telah diperiksa oleh StoreKit pada peranti. Pada Android, aplikasi memeriksa setiap pembelian pada peranti terhadap tandatangan Google Play, menggunakan kunci awam aplikasi daripada Google Play. Ia melakukannya sebelum penyulitan fail dihidupkan atau pembelian itu disahkan kepada Google Play. Pembelian yang gagal dalam pemeriksaan ini tidak dikira sama sekali. Pada iPhone, iPad dan Android, pembelian yang disimpan dimeterai dengan kunci yang disimpan dalam storan selamat peranti. Jika meterai tidak sepadan, penyulitan fail menunggu sehingga kedai mengesahkan pembelian itu. Menyulitkan teks dan membuka apa sahaja yang dihantar kepada pengguna masih berfungsi. Apple atau Google melihat bahawa akaun kedai itu telah membelinya, seperti mana-mana pembelian; kedua-duanya tidak melihat fail, kunci, kenalan atau identiti, dan aplikasi tidak menghantar apa-apa kepada mana-mana pihak. Pada iPhone dan iPad, rekod App Store yang telah diperiksa bagi muat turun pertama sebelum 3.0.0 juga dikira sebagai pembelian. Penyulitan fail dikunci semula hanya apabila kedai itu sendiri melaporkan bahawa pembelian telah dibayar balik atau tidak lagi dimiliki; apabila kedai tidak dapat dihubungi, tiada apa-apa berubah. Menyulitkan teks dan membuka apa sahaja yang dihantar kepada pengguna tidak pernah dikunci. Mac dan Windows ialah aplikasi berbayar, dibeli sekali di kedai masing-masing, tanpa pembelian dalam aplikasi. Perkara yang menunjukkan hal ini berbeza mengikut platform. Pada setiap platform, kod aplikasi sendiri tidak mengandungi panggilan rangkaian dan tidak menggunakan pemalam rangkaian, dan dasar kandungannya hanya membenarkan skrinnya bersambung dengan teras aplikasi sendiri. Pada Android, binaan keluaran juga tidak menyertakan kebenaran untuk menggunakan internet dan untuk melihat sambungan rangkaian. Jadi Android sendiri menyekat sebarang sambungan daripada aplikasi, termasuk pustaka pembelian. Pada Mac, iPhone, iPad dan Windows, sistem tidak menyekat sambungan (tetapan sandbox aplikasi Mac membenarkan sambungan keluar), jadi di sana hal ini bergantung pada kod aplikasi semata-mata.
2. **Satu identiti, daripada satu rahsia.** Identiti seseorang ialah satu rahsia rawak 256-bit, yang dipanggil benih (seed). Setiap kunci peribadi dibuat daripadanya, jadi 24 perkataan pemulihan mengembalikan setiap kunci, pada mana-mana peranti.
3. **Hibrid secara lalai.** “Hibrid” bermaksud dua kaedah digunakan bersama. Setiap pertukaran kunci (langkah yang membolehkan penerima, dan hanya penerima itu, mendapatkan semula kunci fail) menggunakan algoritma klasik dan algoritma pascakuantum bersama, dan setiap tandatangan v3 dibuat dua kali, sekali dengan setiap jenis. Penyerang perlu memecahkan kedua-duanya, kecuali bagi identiti yang DID-nya dari sebelum v3 telah dikongsi: bahagian 8 memberikan had itu.
4. **Komponen standard, tiada primitif baharu.** Primitif ialah blok binaan kriptografi asas, seperti sifer. Doughnut Forge menggunakan AES-256-GCM, X25519, Ed25519, ML-KEM (FIPS 203), ML-DSA (FIPS 204), SHA-2, HKDF dan Argon2id, daripada pustaka Rust sumber terbuka yang diselenggara. Ia menggabungkannya; ia tidak mencipta sifer.
5. **Satu kunci bagi setiap tugas.** Setiap kunci digunakan untuk satu tujuan, diasingkan daripada setiap kunci lain oleh labelnya sendiri dalam HKDF (fungsi standard yang menukar satu rahsia kepada beberapa kunci bebas).
6. **Tolak, jangan teka.** Pakej v3, kad v2 atau identiti yang susun aturnya tidak sepadan tepat dengan formatnya ditolak. (Metadata yang dimeterai dan identiti yang disimpan ialah JSON: pembacanya memerlukan medan masing-masing dan mengabaikan medan lain; bahagian 4.2 dan 5.2.) Tiada apa-apa daripada fail dipaparkan pada skrin, dinamakan atau disimpan sehingga setiap pemeriksaan lulus (bahagian 4.8 memberikan pengecualiannya).
7. **Fail yang dibuat dengan versi terdahulu boleh dibuka selama-lamanya.** Setiap format yang pernah ditulis oleh aplikasi dalam fail `.vlt2`, termasuk v3, kekal boleh dibaca. Perkataan pemulihan tidak pernah berubah. v3 membuat satu pengecualian bagi kunci: kunci X25519 dan Ed25519, dan bersamanya DID dan kod kenalan, berubah sekali untuk membaiki satu kelemahan (bahagian 8); fail yang dimeterai kepada kunci lama masih boleh dibuka.
8. **Teras memeriksa segala-galanya sendiri.** Teras aplikasi, yang ditulis dalam Rust, tidak mempercayai apa yang dihantar oleh skrin aplikasi: ia sendiri membaca identiti yang disimpan semasa buka kunci, dan memeriksa setiap laluan, kunci dan tandatangan. Ia menyimpan identiti yang dibuatnya sendiri pada empat ketika: apabila identiti dicipta (selepas pemeriksaan perkataan pemulihan, atau apabila pengguna melangkaunya), dipulihkan, diberi kata laluan baharu, atau ditulis semula semasa buka kunci (bahagian 5.3). Selain memadamnya apabila pengguna memadam identiti (Padam identiti, yang dibenarkan oleh teras hanya semasa identiti itu tidak dikunci), satu-satunya perubahan lain yang disimpannya ialah nama baharu bagi identiti yang disimpan. Nama ialah satu-satunya bahagian identiti tersimpan yang datang daripada skrin; teras memeriksanya berdasarkan peraturan nama apabila identiti dicipta, dipulihkan atau dinamakan semula. Ia tidak pernah menyimpan identiti yang dihantar oleh skrin, dan tidak pernah menyimpan di atas identiti tersimpan yang berbeza.

<details class="checked">
<summary>Cara perkara ini diperiksa</summary>

Ujian automatik membaca tetapan aplikasi Android untuk memeriksa bahawa binaan keluaran tidak menyertakan kebenaran untuk menggunakan internet dan untuk melihat sambungan rangkaian. Pustaka pembelian akan menambah kedua-duanya. Dasar kandungan aplikasi, yang ditetapkan dalam konfigurasinya, hanya membenarkan skrinnya bersambung dengan teras aplikasi sendiri; tiada ujian automatik yang membacanya. Ujian automatik memeriksa bahawa arahan buka kunci tidak mengambil identiti daripada skrin dan sebaliknya membaca identiti yang disimpan. Ujian lain memeriksa bahawa tiada arahan menyimpan identiti yang dihantar oleh skrin, bahawa penciptaan menyimpan tepat identiti yang dibuat oleh teras, dan hanya selepas pemeriksaan perkataan pemulihan atau selepas pengguna memilih untuk melangkaunya, bahawa pemulihan di atas identiti tersimpan yang berbeza ditolak dan tidak membuka apa-apa, dan bahawa penciptaan dan pemulihan menolak nama yang ditolak oleh peraturan nama aplikasi (dengan mengabaikan ruang, tab dan pemisah baris di kedua-dua hujung: lebih daripada 64 aksara, tiada apa-apa yang kelihatan, atau aksara kawalan atau arah) sebelum sebarang kunci dibuat atau sebarang perkataan pemulihan digunakan. Ujian automatik memeriksa bahawa penyulitan fail ditolak dalam teras aplikasi selagi ia dikunci, walau apa pun yang dihantar oleh skrin, bahawa teks tidak pernah dikunci, dan bahawa Mac dan Windows tidak pernah dikunci. Pada iPhone dan iPad, ujian memeriksa bahawa rekod App Store yang telah diperiksa bagi muat turun pertama sebelum 3.0.0 dikira sebagai pembelian. Ujian juga memeriksa bahawa penyulitan fail dikunci semula hanya atas jawapan jelas kedai itu sendiri (pada Android hanya apabila Google Play menjawab dan pembelian itu tidak tersenarai; tidak pernah atas ralat, semasa luar talian atau atas jawapan yang tidak jelas), dan bahawa pembelian diakui hanya setelah Google Play melaporkannya sebagai telah dibayar. Ujian lain memeriksa bahawa pembelian yang disimpan dan salinannya yang dimeterai sentiasa ditulis bersama. Kunci yang tidak dapat dibaca buat seketika tidak pernah mengunci apa-apa. Jika kunci itu hilang atau pembelian yang disimpan telah diubah di luar aplikasi, penyulitan fail menunggu jawapan kedai. Ujian lain memeriksa bahawa setiap pembelian Android diperiksa terhadap tandatangan Google Play sebelum ia dikira atau diakui. Pembelian yang gagal dalam pemeriksaan ini tidak pernah menghidupkan penyulitan fail, dan tidak pernah mematikannya semula. Pada iPhone dan iPad, pemeriksaan itu ialah pemeriksaan StoreKit sendiri; ujian merangkumi cara teras aplikasi menggunakan jawapannya, bukan kod Swift yang membacanya. Setiap prinsip lain diperiksa dalam bahagian yang menerangkannya.

</details>

---

## 2. Kunci daripada perkataan pemulihan

**Ringkasnya.** Identiti seseorang ialah satu rahsia yang terdiri daripada 32 bait rawak. 24 perkataan pemulihan ialah rahsia yang sama itu ditulis sebagai perkataan, jadi ia mengembalikan setiap kunci. v3 menambah dua kunci baharu yang dibuat daripada rahsia yang sama, dan kini membuat dua kunci klasik daripadanya melalui label tersendiri dan bukan lagi menggunakan rahsia itu sendiri sebagai kunci. Tiada sesiapa perlu membuat sandaran baharu. Nama awam identiti (DID-nya) dan kod kenalannya berubah sekali, dalam v3.

### 2.1 Benih

Identiti ialah satu benih 32 bait yang diambil daripada sumber rawak selamat sistem pengendalian semasa identiti dicipta. 24 perkataan pemulihan ialah benih itu yang ditulis dalam senarai perkataan BIP-39 bahasa Inggeris (senarai standard 2,048 perkataan yang diterbitkan): perkataan itu mengekod benih itu sendiri, dengan hasil tambah semak (checksum) BIP-39, jadi pemulihan daripada perkataan itu mengembalikan 32 bait yang sama persis.

Benih tidak pernah disimpan tanpa disulitkan. Pada peranti, ia hanya disimpan di dalam blob identiti, dimeterai di bawah kata laluan pengguna (bahagian 5). Semasa aplikasi tidak dikunci, ia dipegang dalam memori yang dikunci dan dikawal (disediakan oleh pustaka libsodium) dan dipadam apabila aplikasi dikunci.

### 2.2 Apa yang dibuat daripada benih

<figure class="diagram">
<svg viewBox="0 0 810 515" role="img" aria-labelledby="keys-title">
<title id="keys-title">Setiap kunci dibuat daripada benih, dan benih ialah 24 perkataan pemulihan</title>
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
<text x="110" y="35" text-anchor="middle">24 perkataan pemulihan</text>
<text x="122" y="80" font-size="12" fill="#64748b">BIP-39: 32 bait yang sama</text>
<text x="110" y="125" text-anchor="middle">Benih (32 bait)</text>
<text x="122" y="170" font-size="12" fill="#64748b">HKDF, label: doughnut-forge v3 x25519 secret</text>
<text x="480" y="181">Pasangan kunci X25519 (v3: diubah)</text>
<text x="122" y="214" font-size="12" fill="#64748b">HKDF, label: doughnut-forge v3 ed25519 seed</text>
<text x="480" y="225">Kunci tandatangan Ed25519 (v3: diubah)</text>
<text x="122" y="258" font-size="12" fill="#64748b">HKDF, label: doughnut-forge ml-kem-768 seed</text>
<text x="480" y="269">Pasangan kunci ML-KEM-768</text>
<text x="122" y="302" font-size="12" fill="#64748b">HKDF, label: doughnut-forge v3 ml-kem-1024 seed</text>
<text x="480" y="313">Pasangan kunci ML-KEM-1024 (v3: baharu)</text>
<text x="122" y="346" font-size="12" fill="#64748b">HKDF, label: doughnut-forge v3 ml-dsa-87 seed</text>
<text x="480" y="357">Pasangan kunci ML-DSA-87 (v3: baharu)</text>
<text x="122" y="390" font-size="12" fill="#64748b">HKDF, label: doughnut-forge contact-store v1</text>
<text x="480" y="401">Kunci stor kenalan</text>
<text x="122" y="434" font-size="12" fill="#64748b">HKDF, label: doughnut-forge contact-store id v1</text>
<text x="480" y="445">Nama fail stor kenalan</text>
<text x="480" y="491">DID (nama awam identiti)</text>
</g></svg>
</figure>

| Kunci | Cara ia dibuat | Sejak | Berubah dalam v3? |
|---|---|---|---|
| **Pasangan kunci X25519** | HKDF-SHA256 (tanpa garam, benih, label `doughnut-forge v3 x25519 secret`) kepada 32 bait, digunakan sebagai rahsia X25519 (pustaka X25519 mengapitnya (clamp), seperti yang dinyatakan oleh RFC 7748). Sebelum v3: benih itu sendiri ialah rahsia X25519 | **v3** | Berubah |
| **Kunci tandatangan Ed25519** | HKDF-SHA256 (tanpa garam, benih, label `doughnut-forge v3 ed25519 seed`) kepada 32 bait, digunakan sebagai kunci rahsia Ed25519 (RFC 8032). Sebelum v3: benih itu sendiri ialah kunci rahsia Ed25519 | **v3** | Berubah |
| Pasangan kunci ML-KEM-768 | HKDF-SHA256 (tanpa garam, benih, label `doughnut-forge ml-kem-768 seed`) kepada 64 bait, digunakan sebagai benih FIPS 203 (d, kemudian z) | keluaran pertama | Tidak |
| DID | `did:forge:z` + base58 (abjad Bitcoin) bagi 1,218 bait (0x12 0x01, kunci awam X25519, kunci awam ML-KEM-768) | keluaran pertama | Susun atur sama; berubah sekali dalam v3, kerana kunci awam X25519-nya ialah yang baharu |
| Kunci stor kenalan | HKDF-SHA256 (tanpa garam, benih, label `doughnut-forge contact-store v1`) kepada 32 bait | 0.4.x | Tidak |
| Nama fail stor kenalan | 8 bait HKDF-SHA256 (tanpa garam, benih, label `doughnut-forge contact-store id v1`) | 0.4.x | Tidak |
| **Pasangan kunci ML-KEM-1024** | HKDF-SHA256 (tanpa garam, benih, label `doughnut-forge v3 ml-kem-1024 seed`) kepada 64 bait, digunakan sebagai benih FIPS 203 (d, kemudian z) | **v3** | Baharu |
| **Pasangan kunci ML-DSA-87** | HKDF-SHA256 (tanpa garam, benih, label `doughnut-forge v3 ml-dsa-87 seed`) kepada 32 bait, digunakan sebagai benih FIPS 204 (ξ) | **v3** | Baharu |

DID (pengecam terdesentralisasi, decentralised identifier) ialah nama awam identiti: rentetan yang boleh dipegang oleh sesiapa sahaja dan menamakan dua kunci awam orang itu (X25519 dan ML-KEM-768). Pasangan kunci ialah kunci peribadi, yang dirahsiakan, dan kunci awamnya, yang boleh dikongsi.

### 2.3 Apa maksudnya

- **Apa yang kekal.** Kunci ML-KEM-768, kunci stor kenalan dan nama fail stor kenalan adalah sama, bait demi bait, dengan yang dibuat oleh setiap versi keluaran yang mempunyainya.
- **Tiada kunci yang diterbitkan atau digunakan oleh v3 untuk fail baharu ialah benih itu sendiri.** Sebelum v3, benih itu sendiri ialah rahsia X25519 dan kunci rahsia Ed25519. Dalam v3, setiap kunci dibuat daripada benih melalui HKDF dengan labelnya sendiri. Bahagian 8 menerangkan sebabnya (“Kelemahan yang ditemui dan dibaiki sebelum keluaran”).
- **Tiada sesiapa membuat sandaran baharu.** Kunci X25519, Ed25519, ML-KEM-1024 dan ML-DSA-87 yang baharu datang daripada benih yang sama melalui label tersendiri, jadi perkataan pemulihan yang sudah dimiliki orang memulihkannya.
- **Label baharu digunakan sekali.** Setiap label baharu muncul tepat sekali dalam aplikasi dan berbeza daripada setiap label lain.
- **Tetap selama-lamanya.** Empat label baharu itu, bentuk benih ML-KEM 64 bait dan bentuk benih ML-DSA 32 bait tidak boleh berubah sebaik sahaja v3 dikeluarkan, kerana mengubahnya akan mengubah kunci setiap identiti.
- **DID dan kod kenalan berubah sekali.** DID masih menamakan kunci awam X25519 dan kunci awam ML-KEM-768 sahaja, dalam susun atur yang sama. Dalam v3, kunci awam X25519-nya ialah yang baharu, dibuat melalui HKDF, dan kunci ML-KEM-768-nya tidak berubah, jadi DID setiap identiti, dan bersamanya kod kenalannya, berubah sekali, dalam v3. Pada buka kunci pertama dalam v3, identiti yang disimpan ditulis semula untuk menamakan DID baharu (bahagian 5.3). Kunci ML-KEM-1024 dan ML-DSA-87 dibawa pada kad kenalan v2 (bahagian 6), bukan dalam DID.
- **Fail lama masih boleh dibuka.** Fail yang dibuat sebelum v3 dimeterai kepada kunci X25519 lama. Aplikasi masih membuat kunci lama itu daripada benih (benih itu sendiri, digunakan sebagai rahsia X25519), hanya dalam memori, untuk membuka fail yang dimeterai kepadanya (fail yang dibuat sebelum v3, dan fail baharu daripada orang yang masih mempunyai kad lama) dan untuk mengenal DID lama, kemudian membuangnya. Kunci lama itu tidak pernah diterbitkan: ia tidak pernah dimasukkan ke dalam DID, kad kenalan, kod kenalan atau fail, dan aplikasi enggan membuat kad atau kod kenalan bagi DID lama.
- **Hadnya.** DID atau kad yang dikongsi sebelum v3 tidak boleh ditarik balik. Bagi identiti yang DID lamanya telah dikongsi, pembaikan ini tidak menghapuskan kelemahan itu; hanya perkataan pemulihan baharu (identiti baharu) yang dapat menghapuskannya (bahagian 8).

<details class="checked">
<summary>Cara perkara ini diperiksa</summary>

Identiti ujian yang dibuat oleh keluaran terdahulu disimpan sebagai fail beku, dan ujian automatik memeriksa bahawa setiap kunci yang tidak berubah masih sama persis dan bahawa DID lama masih dikenali sebagai DID milik identiti itu sendiri. Kunci awam X25519 dan Ed25519 yang baharu serta DID baharu dibandingkan dengan nilai yang dikira secara berasingan, oleh penjana yang menjalankan HKDF sendiri dan bukan melalui kod aplikasi. Ujian lanjut memeriksa bahawa tiada nilai yang diterbitkan (DID, kad v2, kunci yang diliputi oleh kod kenalan, pakej) berkongsi sebarang jujukan 8 bait dengan benih, rahsia baharu atau kunci awam lama; bahawa kod aplikasi menggunakan benih secara langsung sebagai kunci dalam satu modul sahaja, iaitu modul yang membuka dan mengenal apa yang dibuat sebelum v3; dan ujian itu mensimulasikan serangan yang diterangkan dalam bahagian 8: daripada DID lama, benih calon menemui benih sebenar, dan daripada DID baharu, tiada satu pun yang menemuinya. Dua kunci pascakuantum baharu disematkan pada nilai jangkaan yang tetap. Pelaksanaan ML-KEM dan ML-DSA kedua yang bebas (digunakan hanya untuk ujian, tidak pernah dalam aplikasi) membuat kunci baharu daripada benih yang sama secara bersendirian, dan mesti mendapat kunci yang sama persis. Satu ujian juga membaca kod aplikasi untuk memeriksa bahawa setiap label baharu digunakan tepat sekali dan berbeza daripada setiap label lain.

</details>

---

## 3. Algoritma, dan sebab setiap satu dipilih

**Ringkasnya.** Fail dikunci dengan AES-256, sifer moden yang paling meluas digunakan. Kunci setiap fail dilindungi dua kali, sekali dengan kaedah yang telah lama dipercayai dan sekali dengan kaedah lebih baharu yang direka untuk menahan komputer kuantum pada masa hadapan, dan setiap fail ditandatangani dengan dua cara yang sama. Kata laluan diregangkan dengan fungsi yang menjadikan setiap tekaan memakan masa dan memori. Nama tepatnya ada dalam jadual di bawah.

| Tugas | Algoritma | Parameter |
|---|---|---|
| Menyulitkan kandungan, metadata, slot kunci, pengekor dan identiti | AES-256-GCM | kunci 256-bit, nonce 96-bit, tag 128-bit |
| Pertukaran kunci kepada penerima | X25519 + ML-KEM-1024 (ML-KEM-768 bagi kenalan yang dikenali melalui kad lama) | ML-KEM-1024: kategori NIST 5 (ML-KEM-768: kategori 3); X25519 kira-kira 128-bit klasik |
| Tandatangan pada fail dan kad | Ed25519 + ML-DSA-87, kedua-duanya wajib | kategori NIST 5 bagi ML-DSA-87 |
| Kata laluan kepada kunci | Argon2id | 256 MiB, 3 pusingan, 1 lorong (identiti baharu, dan setiap identiti selepas buka kunci pertamanya dalam 3.0.0) |
| Terbitan dan pelabelan kunci | HKDF-SHA256 | RFC 5869 |
| Cincangan | SHA-512 (cincangan pengepala, transkrip kandungan), SHA-256 (di dalam HKDF, pengikatan slot, kod kenalan) | |

Kategori keselamatan NIST adalah dari 1 hingga 5; kategori 5 ialah yang tertinggi, setanding kekuatannya dengan AES-256.

### 3.1 AES-256-GCM

AES-GCM ialah sifer jenisnya yang paling meluas dilaksanakan, pantas pada setiap platform tempat aplikasi berjalan, dan ia memeriksa outputnya sendiri: setiap mesej yang disulitkan membawa tag 16 bait, dan sebarang perubahan pada bait yang disulitkan atau pada data tambahan yang diikat kepadanya (data berkaitan, associated data) menyebabkan penyahsulitan gagal. Kunci 256-bit memberikan margin yang luas, termasuk terhadap komputer kuantum yang menjalankan carian Grover, serangan kuantum terbaik yang diketahui terhadap sifer seperti AES.

AES-GCM mempunyai dua titik lemah yang diketahui, dan v3 menutup kedua-duanya melalui reka bentuk:

- **Nonce yang berulang membawa padah.** Nonce ialah “nombor yang digunakan sekali”: nilai yang tidak boleh berulang di bawah kunci yang sama. Dalam v3, setiap kunci yang menggunakan nonce tetap menyulitkan tepat satu mesej (setiap slot kunci, metadata dan pengekor); blob identiti menggunakan nonce rawak baharu dan garam baharu pada setiap balutan; stor kenalan menggunakan nonce rawak 96-bit baharu pada setiap simpanan di bawah satu kunci jangka panjang, dan peluang berlakunya ulangan boleh diabaikan pada bilangan simpanan yang dibuat oleh seseorang; dan kunci cebisan menggunakan pembilang 64-bit yang enggan berpusing semula ke sifar (bahagian 4.6).
- **AES-GCM tidak memberikan komitmen kepada kuncinya.** Satu teks sifer boleh dibina supaya dapat dinyahsulit di bawah dua kunci yang berbeza. v3 menyimpan komitmen kepada kunci fail dalam pengepala, di dalam bahagian yang ditandatangani, dan pembaca memeriksanya sebelum mempercayai apa-apa yang dinyahsulit (bahagian 4.5).

### 3.2 X25519 + ML-KEM-1024 (dan ML-KEM-768)

Salinan kunci fail bagi setiap penerima dilindungi oleh dua pertukaran kunci serentak: X25519 (Diffie-Hellman lengkung eliptik, yang dikaji dengan baik dan digunakan secara meluas) dan ML-KEM (mekanisme pengkapsulan kunci berasaskan kekisi yang dipiawaikan oleh NIST dalam FIPS 203). Kedua-dua rahsia kongsi itu digabungkan supaya hasilnya direka untuk kekal rahsia selagi salah satu daripadanya kekal selamat (bahagian 4.4). X25519 melindungi daripada kelemahan yang mungkin ditemui kemudian dalam algoritma pascakuantum yang masih muda; ML-KEM melindungi daripada komputer kuantum pada masa hadapan yang mampu memecahkan X25519. Sejak v3, hal ini benar kerana memecahkan kunci X25519 sesuatu identiti hanya memberikan kunci itu, yang dibuat daripada benih melalui HKDF, bukan benih itu sendiri. Hal ini tidak benar bagi identiti yang DID-nya dari sebelum v3 telah dikongsi, atau bagi fail engine 1 yang pengepalanya menamakan DID lama itu: dalam kes itu, komputer kuantum boleh mendapatkan semula benih, dan bersamanya kunci ML-KEM (bahagian 8, “Kelemahan yang ditemui dan dibaiki sebelum keluaran”).

v3 menggunakan **ML-KEM-1024** (kategori keselamatan NIST 5, set yang dinamakan oleh suite CNSA 2.0 NSA Amerika Syarikat) bagi setiap identiti. **ML-KEM-768** (kategori 3) kekal digunakan untuk satu kes sahaja: menghantar kepada kenalan yang hanya dikenali oleh aplikasi melalui kad lama (v1), yang kunci ML-KEM-1024-nya tidak dimiliki oleh aplikasi. Kunci ML-KEM-768 kenalan itu datang daripada DID mereka. Apabila mereka berkongsi kad v2, “Kemas kini kad kenalan” menggantikan kenalan lama dengan kad itu, sambil mengekalkan nama kenalan itu, dan fail yang dihantar kepada kenalan itu kemudian menggunakan ML-KEM-1024. Jika kad itu sebaliknya ditambah dengan “Tambah kenalan” sebagai kenalan berasingan, kenalan lama kekal, ditandakan “Kad lama: minta kad baharu”, dan fail yang dihantar kepadanya masih menggunakan jenis slot ini sehingga kenalan lama itu dialih keluar. Slot jenis ini mempunyai hadnya sendiri: ia dimeterai kepada kunci X25519 dalam DID lama kenalan itu, iaitu benih kenalan itu yang digunakan secara langsung (bahagian 8, “Kelemahan yang ditemui dan dibaiki sebelum keluaran”). Komputer kuantum yang cukup besar, atau pemecahan klasik terhadap Curve25519, boleh mendapatkan semula benih kenalan itu daripada DID lama dan membuka slot itu, jadi bagi slot itu hibrid tidak memberikan perlindungan terhadap penyerang sedemikian, walaupun pengirim menggunakan v3. Mengemas kini kenalan itu dengan kad baharu mereka tidak menghapuskan hal ini: DID lama mereka ada pada kad lama, jadi benih mereka, dan bersamanya kunci baharu mereka, kekal terdedah. Hanya apabila kenalan itu membuat identiti baharu (perkataan pemulihan baharu) dan berkongsi kadnya barulah hal ini dihapuskan bagi fail kemudian.

### 3.3 Ed25519 + ML-DSA-87

Setiap fail v3 dan setiap kad kenalan v2 membawa dua tandatangan atas mesej yang sama: Ed25519 (RFC 8032) dan ML-DSA-87 (FIPS 204, kategori NIST 5, set CNSA 2.0). ML-DSA-87 digunakan sebagai ML-DSA tulen (antara muka luaran FIPS 204 dengan rentetan konteks), bukan HashML-DSA. Kedua-duanya mesti lulus; jika salah satu gagal, fail atau kad itu ditolak. Oleh itu, pemalsu perlu memecahkan kedua-dua skim klasik dan skim pascakuantum, dengan had yang sama: bagi identiti yang DID-nya dari sebelum v3 telah dikongsi, komputer kuantum yang mendapatkan semula benih juga memiliki kedua-dua kunci tandatangan (bahagian 8).

- Tandatangan Ed25519 diperiksa dalam mod ketat, yang menolak tandatangan yang ditulis dalam bentuk tidak standard dan kunci awam berperingkat kecil (small-order: kunci lemah yang boleh menjadikan satu tandatangan lulus bagi lebih daripada satu mesej).
- ML-DSA-87 menandatangani dan memeriksa dengan rentetan konteksnya sendiri bagi setiap kegunaan (`doughnut-forge v3 package`, `doughnut-forge card v2`), jadi tandatangan yang dibuat untuk satu tujuan tidak boleh digunakan semula untuk tujuan lain.

### 3.4 Penandatanganan ML-DSA secara “hedged”

ML-DSA boleh menandatangani secara deterministik, atau secara “hedged”, dengan mencampurkan 32 bait rawak baharu ke dalam setiap tandatangan. v3 sentiasa menandatangani secara hedged, dengan bait rawak diambil daripada satu-satunya sumber kerawakan aplikasi (bahagian 10), tidak pernah daripada penjana pustaka itu sendiri. Penandatanganan hedged ialah lalai FIPS 204 dan menjadikan serangan kerosakan (fault) dan saluran sisi terhadap penandatanganan lebih sukar. Penandatanganan Ed25519 adalah deterministik, seperti yang ditakrifkan oleh RFC 8032.

### 3.5 Argon2id

Kata laluan yang melindungi identiti diregangkan dengan Argon2id (RFC 9106), varian Argon2 yang disyorkan, iaitu fungsi keras-memori yang memenangi Password Hashing Competition. Keras-memori bermaksud setiap tekaan kata laluan memerlukan blok memori yang besar, yang mengehadkan sejauh mana perkakasan khusus boleh meneka dengan lebih pantas. Identiti baharu, dan setiap identiti selepas buka kunci pertamanya dalam 3.0.0, menggunakan **memori 256 MiB, 3 pusingan dan 1 lorong**, dengan garam 16 bait yang baharu (nilai rawak yang menjadikan kunci setiap identiti tersimpan berbeza, walaupun bagi kata laluan yang sama) dan output 32 bait (bahagian 5). Tetapan ini dipilih untuk kekuatan berbanding kelajuan, dan diukur pada Mac, emulator Android, Pixel 6a dan iOS Simulator (bahagian 9.6).

### 3.6 SHA-256, SHA-512 dan HKDF

Fungsi cincang menukar sebarang input kepada cap jari pendek yang panjangnya tetap; mengubah mana-mana bait input mengubah cap jari itu sepenuhnya.

- **HKDF-SHA256** menukar satu rahsia kepada beberapa kunci bebas, setiap satu terikat kepada labelnya sendiri. v3 menggunakannya untuk kunci identiti baharu, subkunci fail, komitmen dan kunci pembalut setiap slot.
- **SHA-512** mencincang seluruh pengepala (`H_hdr`) dan aliran cebisan yang disulitkan (transkrip `T`), dan kedua-dua cincangan ini diliputi oleh tandatangan. Output 64 baitnya memberikan margin perlanggaran yang luas.
- **SHA-256** mencincang kunci awam ML-KEM penerima dan teks sifernya di dalam pengikatan slot, dan membuat kod kenalan.

### 3.7 Sepatah kata tentang pustaka

Kod pascakuantum datang daripada pustaka RustCrypto `ml-kem` dan `ml-dsa`. Kedua-duanya masih muda: belum ada yang mencapai versi 1.0 (`ml-kem` 0.3.x, `ml-dsa` 0.1.x). Atas sebab itu, kedua-duanya diperiksa terhadap data ujian NIST sendiri dan terhadap pelaksanaan kedua yang bebas (libcrux) pada setiap platform ujian (bahagian 11). libcrux digunakan hanya dalam ujian dan tidak pernah disertakan dalam aplikasi.

<details class="checked">
<summary>Cara perkara ini diperiksa</summary>

ML-KEM-768, ML-KEM-1024 dan ML-DSA-87 diperiksa terhadap data ujian NIST yang diterbitkan: penjanaan kunci, pengkapsulan dan penyahkapsulan, penandatanganan dan pemeriksaan tandatangan mesti memberikan jawapan tepat NIST. Ketiga-tiganya juga diperiksa silang dengan libcrux, pelaksanaan kedua yang bebas: bagi 3 benih tetap dan 200 benih rawak baharu, kedua-dua pelaksanaan mesti memberikan kunci, teks sifer, rahsia kongsi dan tandatangan yang sama persis, dan setiap satu mesti menerima output yang lain. Ujian automatik memeriksa bahawa tandatangan Ed25519 yang dibuat dengan kunci awam yang lemah (berperingkat kecil), yang akan diterima oleh pemeriksaan biasa bagi sebarang mesej, ditolak, bahawa tandatangan ML-DSA-87 yang dibuat tanpa rentetan konteksnya ditolak, dan bahawa dua tandatangan bagi mesej yang sama berbeza (kerana penandatanganan adalah hedged) sedangkan kedua-duanya lulus.

</details>

---

## 4. Format fail v3

**Ringkasnya.** Fail v3 mempunyai empat bahagian: pembukaan yang pendek, pengepala yang memegang salinan berkunci bagi kunci fail, kandungan yang disulitkan dalam kepingan, dan blok penutup dengan tandatangan. Setiap bahagian diikat kepada setiap bahagian lain, jadi sesuatu kepingan tidak boleh diubah, dipindahkan, dibuang atau dipinjam daripada fail lain tanpa fail itu ditolak. Pengepala dilapik supaya ia hanya menunjukkan julat kasar bagi bilangan orang yang dituju oleh fail dan panjang namanya. Satu pengecualian: bilangan penerima yang hanya dikenali melalui kad lama kelihatan dengan tepat (bahagian 4.3).

Fail v3 (selepas ini dipanggil pakej) ialah satu fail atau, bagi nota, bait yang sama sebagai teks: Base64 standard dengan pelapik (RFC 4648), pada barisnya sendiri di antara `-----BEGIN FORGE ENCLAVE-----` dan `-----END FORGE ENCLAVE-----`. Muatan di dalamnya ialah bait mentah fail, folder yang dibungkus sebagai arkib tar, atau teks UTF-8 nota (bahagian 4.6). Ia mengekalkan magic `VLT2` (empat bait yang menandakan jenis fail) dan sambungan `.vlt2`, jadi pendaftaran jenis fail pada setiap platform kekal seperti sedia ada, dan menyatakan “engine 3” dalam mukadimahnya (preamble).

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

Integer adalah little-endian melainkan ditandakan BE (big-endian). `||` bermaksud dicantumkan.

### 4.1 Bahagian A: mukadimah (12 bait)

| Ofset | Saiz | Medan | Nilai |
|---|---|---|---|
| 0 | 4 | magic | `VLT2` |
| 4 | 2 | engine | 3 |
| 6 | 2 | suite | 1 |
| 8 | 4 | header_len | panjang Bahagian B, paling banyak 10 MiB |

**Suite 1** ialah: slot kunci X25519 + ML-KEM-1024 (kind 2) atau X25519 + ML-KEM-768 (kind 1), AES-256-GCM, HKDF-SHA256, cincangan pengepala dan transkrip SHA-512, dan tandatangan Ed25519 + ML-DSA-87. Pembaca hanya menerima suite yang dikenalinya (hari ini, suite 1) dan melaporkan suite lain sebagai “Dibuat oleh versi yang lebih baharu”, sebelum ia mencuba sebarang kunci. Suite kemudian (contohnya pertukaran kunci sandaran) boleh ditambah tanpa versi engine yang lain.

### 4.2 Bahagian B: pengepala

| Saiz | Medan | Catatan |
|---|---|---|
| 32 | file_salt | rawak baharu; garam bagi setiap HKDF di bawah |
| 2 | slot_count | bilangan berpelapik (bahagian 4.3), 4 hingga 1,024 |
| slot_count × 1,169 atau 1,649 | slots | dikocok; lihat 4.4 |
| 32 | commitment | HKDF(kunci pakej, file_salt, `doughnut-forge v3 commit`) |
| 4 | meta_len | panjang meta_ct (metadata berpelapik + tag 16 bait) |
| meta_len | meta_ct | AES-256-GCM(K_meta, nonce 12 bait sifar, metadata berpelapik): teks sifer \|\| tag 16 bait |

Metadata dimeterai dengan keseluruhan Bahagian A dan Bahagian B sehingga dan termasuk komitmen sebagai data berkaitannya, jadi garam, slot, bilangan atau komitmen yang diubah menyebabkan metadata gagal dibuka.

Metadata itu sendiri ialah objek JSON UTF-8 yang kecil dengan medan berikut:

| Medan | Nilai |
|---|---|
| `real_name` | nama asal (rentetan) |
| `original_extension` | sambungannya (rentetan), atau `null` |
| `mime_type` | jenis media tetap (rentetan): `application/octet-stream` bagi fail, `application/x-tar` bagi folder, `text/plain` bagi nota |
| `lucide_icon` | nama ikon (rentetan) |
| `payload_type` | `"text"` (nota), `"file"` atau `"directory"` (folder) |

Pembaca memerlukan medan ini (`original_extension` boleh `null` atau ditinggalkan) dan mengabaikan medan lain; susunan kunci JSON dan ruang kosong tidak penting. Tiada ID yang disimpan: ID kemajuan yang digunakan oleh aplikasi semasa bekerja ialah nilai rawak berasingan yang disimpan dalam memori sahaja.

### 4.3 Pelapikan: bilangan slot dan metadata

Tanpa pelapikan, pengepala akan menunjukkan berapa ramai orang yang boleh membuka sesuatu pakej dan lebih kurang berapa panjang nama fail. v3 menyembunyikan kedua-duanya di sebalik langkah tetap.

**Bilangan slot.** Bilangan slot dibundarkan ke atas kepada 4, 8, 16, 32 atau 64, kemudian kepada gandaan 64 yang seterusnya, paling banyak 1,024. Slot tambahan ialah slot tiruan: slot kind 2 yang dimeterai oleh kod yang sama kepada pasangan kunci ML-KEM-1024 dan X25519 pakai buang yang dibuat daripada kerawakan baharu, setiap satu membalut 32 bait rawak. Saiznya sama dengan slot kind 2 yang sebenar dan ia direka untuk kelihatan seperti slot sebenar. Penulis kemudian mengocok slot, yang sebenar dan yang tiruan, dengan kocokan Fisher-Yates yang menolak cabutan yang akan menjadikannya berat sebelah, jadi setiap susunan sama berkemungkinan dan kedudukan slot tidak mendedahkan apa-apa. Pembaca mencuba slot mengikut susunan sehingga satu terbuka; slot tiruan tidak pernah terbuka. Pembaca menolak bilangan slot yang bukan salah satu bilangan berpelapik.

**Metadata.** JSON metadata diikuti oleh satu bait 0x80 dan bait sifar, sehingga saiz terkecil antara 512, 1,024, 2,048, ... bait yang muat (paling banyak 8 MiB). Pembaca menolak sebarang pelapikan lain.

Apa yang tidak disembunyikan oleh pelapikan: bait jenis slot tidak disulitkan, dan slot tiruan sentiasa kind 2, jadi bilangan slot kind 1 menunjukkan dengan tepat berapa ramai penerima yang hanya dikenali melalui kad lama (bukan siapa). Lihat bahagian 8.3.

### 4.4 Slot kunci

Setiap penerima, dan pengirim, mendapat satu slot yang memegang kunci pakej (juga dipanggil DEK, data encryption key atau kunci penyulitan data: 32 bait rawak) yang dibalut untuk mereka. Orang yang disenaraikan dua kali mendapat satu slot.

| Saiz | Medan |
|---|---|
| 1 | kind: 1 = X25519 + ML-KEM-768; 2 = X25519 + ML-KEM-1024 |
| 32 | kunci awam X25519 efemeral (baharu bagi setiap slot) |
| 1,088 (kind 1) atau 1,568 (kind 2) | teks sifer ML-KEM |
| 48 | kunci pakej yang dibalut: 32 bait + tag 16 bait |

Satu slot bersaiz 1,169 bait (kind 1) atau 1,649 bait (kind 2). Slot pengirim sendiri sentiasa kind 2. Kind 1 hanya digunakan bagi kenalan yang hanya dikenali oleh aplikasi melalui kad lama (v1), dan dimeterai kepada kunci X25519 dan ML-KEM-768 dalam DID lama kenalan itu; terhadap komputer kuantum, atau pemecahan klasik Curve25519, oleh seseorang yang mempunyai DID lama itu, slot ini tidak memberikan perlindungan (bahagian 3.2). “Efemeral” bermaksud dibuat baharu untuk satu kegunaan ini dan kemudian dibuang.

**Penggabung.** Bagi setiap slot:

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

`kind` ialah satu bait dalam kedua-dua info dan AAD. `"VLT2" || engine || suite` dalam AAD ialah 8 bait yang sama yang memulakan mukadimah (bahagian 4.1).

- Reka bentuk ini dimodelkan pada X-Wing dan penggabung hibrid generik IETF, tanpa menjadi salah satu daripadanya (penggabungnya sendiri ialah HKDF-SHA256, jadi bukti keselamatan kedua-duanya tidak terpakai secara langsung): kunci pembalut bergantung pada kedua-dua rahsia kongsi dan terikat kepada kedua-dua kunci awam X25519, kunci awam ML-KEM dan teks sifernya, jadi ia direka untuk kekal rahsia jika sama ada X25519 atau ML-KEM kekal selamat.
- Hasil X25519 yang semuanya sifar (berperingkat rendah, low-order) ditolak, semasa memeterai dan semasa membuka.
- Kunci awam ML-KEM penerima mesti lulus pemeriksaan input FIPS 203 sebelum apa-apa dimeterai kepadanya.
- Nonce sifar yang tetap selamat di sini kerana setiap kunci pembalut menyulitkan tepat satu mesej.
- Garam fail dalam HKDF dan dalam data berkaitan mengikat slot kepada pakej ini: slot yang disalin ke dalam pakej lain tidak dapat dibuka.

### 4.5 Kunci pakej dan komitmen kunci

Kunci pakej itu sendiri tidak pernah menyulitkan apa-apa. Empat nilai dibuat daripadanya, setiap satu dengan HKDF-SHA256 (salt = file_salt, input = kunci pakej) dan labelnya sendiri:

| Label | Saiz | Kegunaan |
|---|---|---|
| `doughnut-forge v3 commit` | 32 | komitmen kunci, disimpan dalam pengepala |
| `doughnut-forge v3 meta` | 32 | K_meta: memeterai metadata (satu mesej, nonce sifar) |
| `doughnut-forge v3 chunk` | 32 | K_chunk: memeterai setiap cebisan (nonce pembilang) |
| `doughnut-forge v3 trailer` | 32 | K_trailer: memeterai blok penandatangan (satu mesej, nonce sifar) |

**Mengapa komitmen.** Tanpanya, pengirim boleh membina satu pakej yang slotnya memberikan kunci pakej yang berbeza kepada penerima yang berbeza, supaya setiap penerima melihat kandungan yang berbeza di bawah tandatangan yang sama. Pembaca membandingkan komitmen yang disimpan dengan komitmen yang dikiranya daripada kunci yang dibukanya, dalam masa malar (mengambil masa yang sama walau apa pun baitnya, jadi pemasaan tidak mendedahkan apa-apa), sebelum ia membuka apa-apa lagi; ketidakpadanan menyebabkan pakej ditolak. Komitmen terletak di dalam pengepala yang dicincang dan ditandatangani.

Selain salinan kunci pakej yang dikunci dalam slot kunci, komitmen ialah satu-satunya nilai dalam pengepala yang dikira secara langsung daripada kunci pakej. Ia selamat untuk disimpan: HKDF adalah sehala, labelnya memisahkannya daripada setiap kunci yang dibuat daripada kunci pakej yang sama, dan kunci pakej adalah baharu bagi setiap pakej. Satu ujian memeriksa bahawa bait yang disimpan tidak berkongsi jujukan 8 bait dengan kunci pakej atau mana-mana daripada tiga subkunci yang dibuat daripadanya (bahagian 11.6).

### 4.6 Bahagian C: cebisan

Muatan ialah bait mentah fail; folder yang dibungkus sebagai arkib tar (format GNU) dengan laluan relatif, saiz, masa ubah suai terakhir dan kebenaran setiap fail, dan pada Mac, iPhone, iPad dan Android ID pengguna dan ID kumpulan berangkanya (sifar pada Windows); atau teks UTF-8 nota. Ia dimampatkan dengan Zstandard (pembaca menerima sebarang aliran Zstandard yang sah; penulis menggunakan aras −3, berbilang benang), kemudian dipotong menjadi cebisan yang paling besar 1 MiB. Pemampatan dilakukan sebelum penyulitan kerana data yang disulitkan kelihatan rawak dan tidak boleh dimampatkan selepas itu; apa maksudnya bagi saiz yang dilihat oleh pemerhati diterangkan dalam amaran tentang metadata dalam bahagian 8.2.

| Saiz | Medan |
|---|---|
| 1 | flag: 0x01 = ada lagi selepas ini, 0x02 = akhir |
| 4 | len: panjang teks sifer, paling banyak 1 MiB |
| len | teks sifer |
| 16 | tag GCM |

```
H_hdr   = SHA-512(Part A || Part B)
nonce_i = 4 zero bytes || i (u64 BE)
AAD_i   = H_hdr || i (u64 BE) || flag || len (u32, as on the wire)
T       = SHA-512 over every chunk's bytes (flag || len || ciphertext || tag), in order
```

`i` dikira dari 0. `chunk_count` (bahagian 4.7) ialah bilangan cebisan, termasuk cebisan akhir. Penulis mengisi setiap cebisan kecuali yang terakhir dengan tepat 1 MiB data termampat; cebisan terakhir memegang bakinya dan mungkin kosong (apabila data termampat ialah gandaan tepat 1 MiB). Pembaca menerima sebarang panjang sehingga 1 MiB.

- Indeks cebisan, bendera akhir dan panjang semuanya berada di dalam pemeriksaan setiap cebisan, dan setiap cebisan diikat kepada pengepala yang tepat. Cebisan yang disusun semula, cebisan yang ditandakan secara salah sebagai cebisan akhir, panjang yang diubah atau cebisan yang dipindahkan dari pakej lain gagal dibuka.
- Indeks ialah pembilang 64-bit dengan penambahan yang diperiksa: ia enggan berpusing semula ke sifar, dan oleh itu tidak menggunakan semula nonce.
- Cebisan terakhir sentiasa membawa bendera akhir (ia mungkin kosong). Pembaca menolak sebarang nilai bendera lain, cebisan selepas cebisan akhir, panjang melebihi 1 MiB (sebelum membacanya), dan pakej yang berakhir sebelum cebisan akhirnya. Oleh itu, pakej yang dipotong pada mana-mana sempadan cebisan ditolak.

### 4.7 Bahagian D: pengekor dan tandatangan (7,331 bait)

```
M        = "doughnut-forge v3 package" || 0x00 || H_hdr || T || chunk_count (u64 BE)
ed_sig   = Ed25519.Sign(sender's Ed25519 key, M)
dsa_sig  = ML-DSA-87.Sign(sender's ML-DSA-87 key, M, context "doughnut-forge v3 package", hedged)
block    = Ed25519 public key (32) || ML-DSA-87 public key (2,592)
           || ed_sig (64) || dsa_sig (4,627)                                  = 7,315 bytes
trailer  = AES-256-GCM(K_trailer, 12 zero bytes, block,
                       AAD = H_hdr || T || chunk_count (u64 BE))              = 7,331 bytes
```

- **Tandatangan meliputi kandungan.** M merangkumi cincangan pengepala (jadi setiap slot, komitmen dan metadata yang dimeterai), transkrip setiap cebisan, dan bilangan cebisan. Setiap penerima mengetahui kunci pakej, jadi seorang penerima boleh membina semula cebisan; tetapi tanpa kunci peribadi pengirim, penerima itu tidak dapat membuat tandatangan yang lulus. (Dalam engine 2, tandatangan hanya meliputi pengepala.)
- **Kedua-dua tandatangan mesti lulus.** Ed25519 diperiksa dalam mod ketat; ML-DSA-87 dengan konteksnya.
- **Hanya penerima melihat siapa yang menandatangani.** Blok penandatangan dimeterai dengan kunci yang dibuat daripada kunci pakej, jadi kunci awam pengirim tersembunyi daripada sesiapa yang tidak dapat membuka pakej itu.
- **Tiada apa-apa boleh mengikuti pengekor.** Sebarang bait selepasnya menyebabkan pakej ditolak.

### 4.8 Urutan pemeriksaan oleh pembaca

<figure class="diagram">
<svg viewBox="0 0 900 586" role="img" aria-labelledby="reader-title">
<title id="reader-title">Urutan aplikasi memeriksa fail v3 sebelum menyimpan apa-apa daripadanya</title>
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
<text x="200" y="95">2. Suite dikenali? Pengepala paling besar 10 MiB?</text>
<text x="200" y="145">3. Pisah pengepala tepat: bilangan slot berpelapik, panjang slot tepat,</text>
<text x="200" y="161">metadata berakhir pada header_len</text>
<text x="200" y="211">4. Cuba slot dengan identiti pengguna sehingga satu terbuka</text>
<text x="200" y="269">5. Periksa komitmen kunci, dalam masa malar</text>
<text x="200" y="327">6. Buat subkunci; buka metadata; periksa pelapikannya</text>
<text x="200" y="385">7. Buka setiap cebisan ke output sementara, belum diberi nama akhir</text>
<text x="200" y="435">8. Wajibkan cebisan akhir, pengekor 7,331 bait,</text>
<text x="200" y="451">kemudian hujung fail</text>
<text x="200" y="501">9. Buka pengekor; kedua-dua tandatangan mesti lulus</text>
<text x="200" y="559">10. Hanya kini namakan output, lalu tentukan cara memaparkan pengirim</text>
<text x="10" y="62" font-size="12" fill="#64748b">suite tidak dikenali</text>
<text x="20" y="87">Dibuat oleh versi</text>
<text x="20" y="103">yang lebih baharu</text>
<text x="10" y="178" font-size="12" fill="#64748b">tiada slot terbuka</text>
<text x="20" y="203">Tidak dapat membuka</text>
<text x="20" y="219">fail ini</text>
<text x="720" y="270" font-size="12" fill="#64748b">sebarang kegagalan</text>
<text x="730" y="302">Ditolak: output</text>
<text x="730" y="320">sementara dibuang,</text>
<text x="730" y="338">tiada yang disimpan</text>
</g></svg>
</figure>

1. Baca magic dan engine; serahkan engine 3 kepada pembaca v3.
2. Periksa bahawa suite dikenali (jika tidak, “Dibuat oleh versi yang lebih baharu”), dan bahawa header_len paling banyak 10 MiB.
3. Baca seluruh pengepala dan pisahkannya dengan tepat: bilangan slot mesti bilangan berpelapik; kind setiap slot mesti 1 atau 2 dan panjangnya tepat; metadata yang dimeterai mesti berakhir tepat pada header_len.
4. Cuba slot mengikut susunan dengan identiti pengguna, mula-mula dengan kunci X25519 v3-nya, kemudian dengan kuncinya dari sebelum v3 (dalam memori sahaja), dan berhenti pada slot pertama yang terbuka. Slot itu memberikan kunci pakej; jika tiada yang terbuka, pakej ditolak (“Tidak dapat membuka fail ini”).
5. Periksa komitmen kunci, dalam masa malar. Ketidakpadanan menyebabkan pakej ditolak.
6. Buat subkunci. Buka metadata dengan data berkaitannya; periksa pelapikannya dengan tepat.
7. Strim cebisan, sambil memeriksa bendera, panjang dan tag setiap satu, ke dalam fail atau folder **sementara** bernama `.forge-partial-…` dalam folder destinasi pada Mac dan Windows (tersembunyi pada Mac kerana titik di hadapannya; kelihatan dalam Windows Explorer semasa pembukaan), atau di dalam folder peribadi aplikasi sendiri pada iPhone, iPad dan Android, yang tidak ditunjukkan atau dinamakan oleh aplikasi. Nota pula dibuka dalam memori.
8. Selepas muatan, baca dan periksa mana-mana cebisan yang tinggal; wajibkan cebisan akhir; baca pengekor 7,331 bait; wajibkan hujung fail.
9. Buka pengekor dan periksa kedua-dua tandatangan.
10. Hanya kini berikan nama kepada output (atau kembalikan teks nota), kemudian tentukan cara memaparkan pengirim (bahagian 7).

Sebarang kegagalan pada mana-mana langkah membuang output sementara; tiada apa-apa disimpan. Satu pengecualian, yang dipilih dengan sengaja, ialah folder yang pembukaannya dihentikan oleh pengguna di tengah jalan (bahagian 7.4). Keluar daripada aplikasi secara biasa pada Mac atau Windows semasa fail sedang dibuka juga membuang output sementara. Pada iPhone, iPad dan Android, menutup aplikasi daripada penukar aplikasi, atau sistem menamatkannya di latar belakang, menamatkan aplikasi serta-merta; output sementara kemudian kekal dalam folder peribadi aplikasi sendiri sehingga aplikasi dimulakan pada kali seterusnya, apabila folder itu dikosongkan.

Pada Mac dan Windows, jika aplikasi itu sendiri dihentikan semasa pembukaan (ranap atau paksa keluar), fail atau folder sementara bernama `.forge-partial-…` (tersembunyi pada Mac, kelihatan pada Windows) mungkin tertinggal dalam folder destinasi, memegang bahagian yang sudah dinyahsulit, sebelum tandatangan diperiksa. Sebelum membuat output sementara, aplikasi menyimpan rekod kecil tentangnya dalam folder data aplikasi sendiri: folder destinasi, nama sementara, sama ada ia fail atau folder dan, pada Mac, akses yang diberikan oleh sistem kepada folder itu. Rekod itu tidak memegang sebarang rahsia dan tidak memegang nama apa yang sedang dibuka; jika rekod itu tidak dapat disimpan, tiada apa-apa dibuka. Apabila tugas tamat dengan apa cara sekalipun, atau aplikasi keluar secara biasa, rekod itu dibuang bersama output sementara. Pada permulaan seterusnya, aplikasi, di latar belakang dan tanpa memerlukan identiti dibuka kuncinya, membuang setiap output sementara yang direkodkan oleh larian terdahulu yang telah tamat, kemudian rekodnya; tugas baharu hanya merekod ke dalam folder larian mereka sendiri, jadi pembersihan ini tidak pernah menyentuh tugas itu. Aplikasi hanya membuang apa yang dinamakan oleh rekod, di dalam folder yang direkodkan, tidak pernah melalui pautan; item `.forge-partial-…` tanpa rekod (contohnya item yang ditinggalkan oleh versi lama) dibiarkan. Jika folder itu tidak dapat dicapai (pemacu yang telah dikeluarkan, akses ditolak) atau item itu tidak dapat dibuang, rekod itu dikekalkan dan dicuba lagi pada setiap permulaan, dan pada Mac dan Windows pengguna diberitahu di folder mana item itu berada, selepas buka kunci sebaik sahaja pembersihan permulaan selesai, pada setiap permulaan sehingga item itu hilang; mesej ini tidak boleh dimatikan. Penyulitan merekodkan output sementaranya dengan cara yang sama; output itu hanya memegang bait yang disulitkan, jadi ia dibuang, atau dicuba lagi pada permulaan seterusnya, tanpa mesej, dan tidak pernah ditunjukkan. Pada iPhone, iPad dan Android, output sementara berada di dalam folder peribadi aplikasi sendiri, yang dikosongkan oleh aplikasi setiap kali ia dimulakan.

Pakej boleh dinyahmampat kepada saiz yang jauh lebih besar daripada saiznya sendiri, jadi pembukaan memantau peranti itu sendiri, bukan pakej. Semasa menulis fail, dan sebelum setiap fail di dalam folder (dikira pada saiz penuhnya, sekurang-kurangnya satu blok cakera), aplikasi memeriksa ruang kosong di tempat ia menulis; ia berhenti dengan “Ruang tidak mencukupi” sebelum kurang daripada 500 MiB atau 5% daripada volum, yang mana lebih kecil, akan tinggal, dan membuang semua yang ditulisnya untuk pakej itu. Nota dibuka dalam memori: dalam format baharu, pengekor dan kedua-dua tandatangannya diperiksa sebelum mana-mana bahagian nota itu dinyahmampat, dan dalam setiap format aplikasi memeriksa memori kosong semasa nota yang dinyahmampat itu membesar dan berhenti dengan “Memori tidak mencukupi” sebelum nota itu, dan salinan yang dipaparkan pada skrin, akan meninggalkan kurang daripada 256 MiB (pada iPhone dan iPad, memori yang dibenarkan oleh iOS kepada aplikasi); memori lama yang ditinggalkan oleh nota itu semasa ia membesar dipadam. Ruang kosong dibaca semula selepas paling banyak 64 MiB ditulis, jadi margin itu dipegang dalam lingkungan lebih kurang jumlah itu, dan ia tidak meliputi aplikasi lain yang mengisi cakera pada masa yang sama; pada peranti yang tidak dapat melaporkan ruang kosong atau memorinya, tiada apa-apa ditolak. Margin ini sama bagi setiap pakej dan hanya bergantung pada peranti: tiada had pada saiz fail, folder atau nota, dan fail, folder atau nota dengan apa jua saiz boleh dibuka pada peranti yang mempunyai ruang untuknya.

<details class="checked">
<summary>Cara perkara ini diperiksa</summary>

Ujian automatik memeriksa susun atur pakej bait demi bait berbanding penerangan ini, dan memeriksa peraturan pelapikan, slot tiruan dan kocokan (dalam 60,000 kocokan tiga item, setiap satu daripada enam susunan yang mungkin mesti muncul hampir sama kerap, dalam margin yang sempit). Dua pakej yang dimeterai daripada fail yang sama mesti tidak berkongsi apa-apa kecuali susun aturnya.

Ujian automatik lain sengaja merosakkan pakej dan mewajibkan setiap pakej yang rosak ditolak tanpa apa-apa disimpan: ujian itu memotong pakej pada setiap sempadan cebisan, di dalam cebisan, pada pengekor dan kurang satu bait; menambah satu bait selepas hujung; mencuba setiap nilai lain bagi bendera setiap cebisan; mengubah satu bait dalam garam, setiap slot, komitmen, metadata, panjang, kandungan dan tag setiap cebisan, dan pengekor; menyusun semula cebisan; memindahkan cebisan atau slot dari pakej lain; memberikan suite yang tidak dikenali dan panjang yang direka khas; dan menggunakan bilangan slot yang bukan bilangan berpelapik. Ujian itu juga mencampurkan kunci kedua (pakej yang dibina supaya slot yang berbeza memberikan kunci yang berbeza), membiarkan seorang penerima membina semula kandungan di bawah tandatangan pengirim, dan memalsukan kunci X25519 yang lemah. Setiap pakej sedemikian ditolak. Pembilang yang enggan berpusing semula ke sifar dan penolakan cebisan yang terlalu panjang sebelum ia dibaca masing-masing mempunyai ujian sendiri, dan satu ujian membaca kod aplikasi untuk memeriksa bahawa komitmen dibandingkan dengan fungsi pustaka masa malar dan tidak pernah dengan perbandingan biasa.

</details>

---

## 5. Perlindungan identiti: blob identiti v2

**Ringkasnya.** Pada peranti, rahsia identiti hanya disimpan dalam bentuk tersulit, dikunci di bawah kunci yang dibuat daripada kata laluan pengguna. v3 menjadikan setiap tekaan kata laluan jauh lebih mahal, dan menyimpan tetapan itu bersama identiti supaya tetapan itu boleh dinaikkan lagi kemudian. Identiti sedia ada dinaik taraf pada buka kunci seterusnya, tanpa langkah baharu.

Identiti disimpan dalam fail tetapan aplikasi (`.forge-settings.dat`) sebagai blob: benih yang dimeterai dengan AES-256-GCM di bawah kunci yang dibuat daripada kata laluan pengguna. DID dan nama paparan terletak di sebelahnya tanpa disulitkan. Tiada kunci peribadi atau kata laluan disimpan tanpa disulitkan.

### 5.1 Versi 1 (setiap keluaran terdahulu)

Argon2id, 19 MiB (19,456 KiB), 2 pusingan, 1 lorong; garam rawak 16 bait; nonce rawak 12 bait; tiada data berkaitan. Tetapan itu ditetapkan dalam kod dan tidak disimpan dalam blob, jadi ia tidak pernah dapat dinaikkan.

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

- Identiti disimpan di bawah kunci JSON `master_identity` dalam `.forge-settings.dat`, sebagai objek JSON dengan `did`, nama paparan (`alias`) dan `vault` (blob di atas) bersebelahan. DID yang diikat dalam AAD ialah rentetan `did` yang disimpan itu, sebagai UTF-8.
- `salt` ialah 16 bait itu dalam Base64 standard tanpa pelapik (bentuk “B64” PHC); Argon2 mengambil 16 bait yang telah dinyahkod. `nonce` dan `ciphertext` ialah tatasusunan nombor JSON, satu bagi setiap bait. Versi 1 menggunakan bentuk medan yang sama, tanpa `v` dan `kdf`.

| Tetapan | Versi 1 | Versi 2 (lalai baharu) |
|---|---|---|
| Memori | 19 MiB | 256 MiB |
| Pusingan | 2 | 3 |
| Lorong | 1 | 1 |
| Garam | 16 bait, rawak | 16 bait, rawak, baharu pada setiap balutan |
| Diikat kepada | tiada | versi, tetapan Argon2, DID |

- **Tetapan dibawa bersama blob.** Pembaca sentiasa menggunakan tetapan blob itu sendiri, jadi nilai lalai boleh dinaikkan kemudian bagi blob baharu tanpa versi lain.
- **Had.** Pembaca hanya menerima Argon2id versi 0x13 (19, seperti yang disimpan dalam `ver`) dengan memori 64 hingga 512 MiB, 3 hingga 10 pusingan dan 1 hingga 8 lorong, dan memeriksa perkara ini sebelum melakukan sebarang kerja. Fail tetapan yang direka khas tidak dapat menurunkan kos di bawah 64 MiB dan 3 pusingan (yang lebih rendah antara dua tetapan yang disyorkan oleh RFC 9106, yang juga menyatakan 4 lorong; aplikasi menggunakan 1) dan tidak dapat menaikkannya melebihi 512 MiB dan 10 pusingan; di hujung atas julat itu, telefon yang perlahan atau bermemori rendah mungkin mengambil masa berbilang saat, atau mungkin kehabisan memori.
- **Diikat kepada identitinya.** Data berkaitan mengikat blob kepada versinya, tetapannya dan DID-nya, jadi blob tidak boleh dipindahkan ke identiti lain atau diturunkan tetapannya tanpa gagal dibuka.
- **Versi lebih baharu dinamakan.** Blob dengan versi lebih baharu daripada 2 dilaporkan sebagai dibuat oleh versi yang lebih baharu; blob tanpa versi ialah versi 1.

### 5.3 Naik taraf pada buka kunci seterusnya, tanpa langkah baharu

1. Pengguna membuka kunci seperti biasa, dengan kata laluan atau dengan cap jari, wajah, Face ID atau Touch ID jika ditawarkan (kaedah ini mengembalikan kata laluan yang sama daripada storan terlindung platform; storan itu tidak diubah).
2. Teras Rust sendiri membaca identiti yang disimpan daripada fail tetapan; ia mengabaikan apa-apa yang dihantar oleh skrin.
3. Pada setiap buka kunci, teras memeriksa DID yang disimpan berbanding benih. Jika blob ialah versi 1, atau DID yang disimpan bukan DID v3 benih itu (DID-nya dari sebelum v3, bahagian 2.3; atau DID yang tidak dibuat oleh benih itu, seperti dalam fail yang disunting atau rosak), teras membalutnya semula sebagai versi 2 yang diikat kepada DID v3 benih itu dengan garam dan nonce baharu, membuka blob baharu itu dalam memori, dan memeriksa bahawa blob itu memberikan benih yang sama (dalam masa malar). DID yang disimpan digantikan dengan DID v3 dalam simpanan yang sama; DID tidak pernah diambil daripada fail.
4. Hanya selepas itu blob baharu disimpan, melalui penggantian atomik fail tetapan (fail baharu menggantikan sepenuhnya fail lama, atau tiada apa-apa berubah), di bawah selak tetapan, dan hanya jika identiti yang disimpan masih identiti yang telah dibuka.
5. Jika apa-apa gagal, blob yang disimpan kekal seperti asal dan buka kunci masih berjaya, dengan DID v3 pada skrin; buka kunci seterusnya mencuba lagi.

Penciptaan identiti, pemulihannya daripada perkataan pemulihan dan penetapan semula kata laluan membuat blob versi 2, yang disimpan oleh teras sendiri; skrin tidak pernah menghantar identiti untuk disimpan.

Kos sekali sahaja ialah dua larian Argon2 tambahan semasa buka kunci pertama itu.

### 5.4 Apa yang diubah dan tidak diubah oleh perkara ini

- Blob versi 1 kekal pada peranti sehingga identiti itu dibuka kunci buat kali pertama dalam versi baharu.
- Pada Mac, iPhone dan iPad, fail tetapan ditandakan supaya tidak disertakan dalam sandaran peranti, dan Android tidak membenarkan sandaran aplikasi. Salinan fail tetapan yang dibuat dengan cara lain sebelum naik taraf masih memegang blob versi 1.
- Argon2id menaikkan kos setiap tekaan; ia tidak dapat menyelamatkan kata laluan yang lemah. Sesiapa yang mempunyai fail tetapan boleh meneka kata laluan di luar talian.

<details class="checked">
<summary>Cara perkara ini diperiksa</summary>

Ujian automatik membuka kunci identiti versi 1 dan memeriksa bahawa identiti itu disimpan sebagai versi 2; sengaja menyebabkan naik taraf gagal dan memeriksa bahawa identiti versi 1 kekal dan buka kunci masih berjaya; memeriksa bahawa simpanan ialah penggantian atomik; dan mengubah identiti yang disimpan di antara buka kunci dan simpanan, dan memeriksa bahawa tiada apa-apa ditulis ganti. Fail tetapan dengan tetapan Argon2 di bawah paras minimum atau di atas paras maksimum ditolak sebelum sebarang kerja dilakukan, dan blob yang tetapannya diturunkan tidak dapat dibuka. Setiap balutan mengambil garam dan nonce baharu. Tetapan versi 1 disematkan, dan identiti versi 1 beku daripada versi yang dikeluarkan masih boleh dibuka kunci. Pada Mac, iPhone dan iPad, ujian memeriksa bahawa fail tetapan ditandakan supaya tidak disertakan dalam sandaran selepas ia mula-mula disimpan, selepas penetapan semula kata laluan dan selepas ia dikosongkan. Ujian lanjut menyimpan identiti versi 1 di bawah DID yang tidak dibuat oleh benihnya dan memeriksa bahawa buka kunci menulisnya semula sebagai versi 2 di bawah DID benih itu sendiri, bahawa identiti versi 2 yang sudah berada di bawah DID-nya sendiri dibiarkan, dan bahawa identiti versi 2 yang disimpan di bawah DID lain tidak dapat dibuka kunci.

</details>

---

## 6. Kad kenalan dan kod kenalan

**Ringkasnya.** Kad kenalan ialah fail kecil yang dikongsi oleh seseorang supaya orang lain boleh menghantar fail kepadanya. Kad baharu membawa kunci pascakuantum baharu dan ditandatangani dua kali. Kod kenalan, 16 aksara untuk dibandingkan secara bersemuka atau melalui panggilan, kini meliputi kunci tandatangan orang itu serta identitinya, jadi kod setiap orang berubah sekali.

Kad kenalan ialah fail kecil (`.vltc2`). Ia ditandatangani tetapi tidak disulitkan: ia hanya memegang nama paparan dan kunci awam. Kad v1 ialah apa yang dipanggil oleh aplikasi sebagai kad lama; kad v2 ialah kad baharu.

### 6.1 Kad v1 dan kod kenalan v1 (keluaran terdahulu)

```
"VLTC" || 0x01 || name length (u16 BE) || name || DID length (u16 BE) || DID
       || Ed25519 public key (32) || Ed25519 signature (64)
```

Tandatangan meliputi setiap bait sebelumnya, tanpa label, dan diperiksa dengan pemeriksaan Ed25519 biasa (bukan yang ketat).

Kod kenalan v1 ialah `SHA-256("doughnut-forge contact-code v1" || DID)`, 10 bait pertama (80 bit), ditulis sebagai 16 aksara Crockford base32 dalam empat kumpulan empat (tanpa I, L, O atau U, supaya tiada dua aksara yang mudah tertukar).

**Hadnya.** Kod v1 hanya meliputi DID, bukan kunci tandatangan. Seseorang boleh membuat kad dengan DID orang lain dan kunci tandatangan pembuat kad itu sendiri, dan kad itu akan menunjukkan kod yang sama. Dalam v3, kunci tandatangan kad v1 tidak pernah menjadikan sesiapa sebagai pengirim yang dinamakan (bahagian 7).

### 6.2 Kad v2

| Saiz | Medan |
|---|---|
| 4 | `VLTC` |
| 1 | versi 0x02 |
| 2 | suite (BE) = 1 |
| 2 + n | panjang nama (BE) dan nama UTF-8 |
| 2 + n | panjang DID (BE) dan DID |
| 32 | kunci awam Ed25519 |
| 2,592 | kunci awam ML-DSA-87 |
| 1,568 | kunci awam ML-KEM-1024 |
| 64 | tandatangan Ed25519 |
| 4,627 | tandatangan ML-DSA-87 |

Kad v2 bersaiz lebih kurang 10.6 KB.

- Kedua-dua tandatangan meliputi `"doughnut-forge contact card v2" || 0x00 ||` setiap bait dari magic hingga hujung kunci ML-KEM-1024. Ed25519 diperiksa dalam mod ketat; ML-DSA-87 menggunakan konteks `doughnut-forge card v2` dan penandatanganan hedged. Kedua-duanya mesti lulus.
- Pembacaan kad menolak: apa-apa selain versi 2, suite 1; kad yang terpotong atau bait selepasnya; mana-mana tandatangan yang gagal; DID yang tidak dapat dihuraikan; kunci ML-KEM-1024 yang gagal dalam pemeriksaan input FIPS 203.
- Kunci ML-KEM-1024 diliputi oleh tandatangan: kunci yang diubah menyebabkan tandatangan gagal.
- Aplikasi hanya membuat kad v2 bagi identiti pengguna sendiri, yang ditandatangani dengan dua kunci tandatangan pengguna itu sendiri. Kad yang dibuat oleh aplikasi bagi DID orang lain kekal v1.

**Apa yang ditunjukkan oleh kad v2 yang sah.** Bahawa kad itu lengkap dan telah ditandatangani oleh dua kunci tandatangan yang terkandung di dalamnya. Ia tidak menunjukkan kad siapa itu: DID tidak meliputi kunci tandatangan, jadi kad dengan DID seseorang dan kunci orang lain juga boleh sah. Itulah kegunaan kod kenalan.

### 6.3 Kod kenalan v2

```
SHA-256("doughnut-forge contact-code v2" || DID length (u16 BE) || DID
        || Ed25519 public key || ML-DSA-87 public key)
first 10 bytes, as 16 Crockford base32 characters
```

Bagi kedua-dua versi kod, 80 bit pertama cernaan dibaca secara big-endian dan dipecahkan kepada 16 kumpulan 5 bit, yang paling signifikan dahulu; setiap kumpulan memilih satu aksara daripada `0123456789ABCDEFGHJKMNPQRSTVWXYZ`. Kod ditunjukkan sebagai empat kumpulan empat aksara, dipisahkan oleh ruang.

Kod v2 meliputi DID dan kedua-dua kunci tandatangan. Kad dengan DID seseorang tetapi kunci orang lain menunjukkan kod yang berbeza. Membuat kad lain yang menunjukkan kod yang sama bermaksud mencari input kedua bagi SHA-256 yang dipendekkan kepada 80 bit, lebih kurang 2^80 kerja bagi komputer klasik. Carian kuantum akan menurunkannya kepada lebih kurang 2^40, jadi buat masa ini kod itu ialah alat bantu untuk membandingkan kad, bukan bukti yang kuat terhadap penyerang sedemikian. Kunci ML-KEM-1024 tiada dalam kod; kunci itu diikat kepada kad oleh dua tandatangan, yang kuncinya diliputi oleh kod.

Kod itu hanya berguna apabila dua orang membandingkannya melalui saluran yang mereka percayai (secara bersemuka, atau melalui panggilan di mana mereka mengenali suara satu sama lain). Aplikasi menunjukkannya; aplikasi tidak dapat membandingkannya bagi pihak mereka.

### 6.4 Dalam aplikasi

- Mengimport kad v2 memeriksanya seperti di atas dan menyimpan kunci baharu sebagai medan pilihan dalam stor kenalan yang disulitkan; format fail stor kenalan tidak berubah.
- Skrin Identiti pengguna sendiri hanya menunjukkan kod v2. Kenalan yang hanya dikenali melalui kad lama menunjukkan kod lamanya dengan “Kad lama: minta kad baharu”.
- Kad baharu dengan DID seorang kenalan yang kuncinya berbeza daripada kunci yang sudah disimpan bagi kenalan itu ditolak, seperti dalam versi terdahulu. Kenalan yang dikenali melalui kad baharu tidak pernah ditukar kembali kepada kad lama, melalui apa jua laluan kad itu tiba.
- Kad 3.0.0 seseorang kenalan mempunyai DID baharu. Tetingkap “Kemas kini kad kenalan”, yang dibuka daripada label “Kad lama: minta kad baharu” pada kenalan yang hanya dikenali melalui kad lama, menerima kad baharu dan menggantikan kenalan itu dengannya, sambil mengekalkan nama kenalan itu dan tempatnya dalam senarai. Tetingkap itu tidak dapat mengetahui kad siapa itu, jadi ia kemudian menunjukkan kod kenalan kad baharu itu dengan dua baris untuk membandingkannya, seperti apabila kad ditambah. Jika kad baharu itu mempunyai DID kenalan itu sendiri, tetingkap itu sebaliknya menambah kunci kad itu kepada kenalan tersebut, dan menunjukkan kod kenalannya dengan dua baris yang sama. Tetingkap itu menolak kad lama dengan “Kad lama: minta kad baharu”. Jika kad baharu itu sudah ditambah sebagai kenalan berasingan, ia menyatakan: “Kad ini sudah ada dalam Kenalan anda sebagai kenalan berasingan. Alih keluar kenalan ini untuk menyimpan yang baharu sahaja.” Kad baharu juga boleh ditambah dengan “Tambah kenalan”, sebagai kenalan berasingan.
- Tetingkap “Kongsi kad kenalan” menyatakan: “Mereka yang menggunakan versi lama Doughnut Forge perlu mengemas kini aplikasi sebelum boleh menambah kad ini.”
- Kad v1 masih diimport sama seperti sebelum ini.
- Apabila kad baharu ditambah, mesej yang muncul menunjukkan nama dan kod kenalan itu, meminta pengguna memeriksanya berbanding kod pada skrin Identiti kenalan itu sendiri, dan menyatakan supaya kenalan itu dialih keluar jika kod-kod itu berbeza. Apabila beberapa kad ditambah sekali gus, kod setiap kad ditunjukkan sebelum kad-kad itu ditambah. Kad lama tidak menunjukkan kod. Penambahan tidak pernah disekat.
- Setiap orang berkongsi kad mereka sekali lagi, supaya kenalan mereka mendapat kunci baharu. Sehingga itu, fail v3 mereka menunjukkan “Pengirim tiada dalam Kenalan anda, atau kad kenalan mereka sudah lapuk.” Ini kerana kad lama memegang kunci tandatangan dari sebelum v3, yang tidak lagi digunakan oleh v3, jadi mereka tidak dinamakan.

**Stor kenalan.** Kenalan setiap identiti disimpan dalam satu fail, `contacts-<16 hex characters>.vlts`, yang namanya datang daripada kunci nama fail stor kenalan (bahagian 2.2):

```
"VLTS" || version (u16 LE) = 1 || nonce (12 random bytes, fresh on every save)
       || AES-256-GCM(contact-store key, nonce, JSON list of contacts) with its 16-byte tag
AAD = "VLTS" || version (u16 LE)
```

Kunci stor kenalan ialah kunci HKDF 32 bait dalam bahagian 2.2.

<details class="checked">
<summary>Cara perkara ini diperiksa</summary>

Ujian automatik membina kad dan kemudian mengubah setiap kunci dan setiap tandatangan secara bergilir, memotong kad, menambah bait selepas hujung, memberikan versi atau suite yang salah, DID yang tidak dapat dihuraikan dan kunci ML-KEM yang gagal dalam pemeriksaan input piawaian itu; setiap kad sedemikian ditolak. Ujian lain memeriksa bahawa kedua-dua tandatangan meliputi tepat mesej yang diterangkan di sini dengan konteksnya, bahawa pemeriksaan Ed25519 adalah ketat, dan bahawa penandatanganan ML-DSA adalah hedged. Ujian kod kenalan memeriksa formatnya (empat kumpulan empat, aksara yang mudah dibaca sahaja), bahawa identiti yang sama sentiasa memberikan kod yang sama, bahawa identiti yang berbeza memberikan kod yang berbeza, dan bahawa kod v2 berubah apabila mana-mana kunci tandatangan berubah. Kad v2 beku dibaca semula dengan nama, DID dan kuncinya, dan kad v1 beku daripada versi yang dikeluarkan masih boleh diimport.

</details>

---

## 7. Siapa yang menghantarnya: pengirim, dan hadnya

**Ringkasnya.** Aplikasi menamakan kenalan sebagai pengirim hanya apabila fail ditandatangani dengan kunci pada kad baharu kenalan itu. Jika tidak, aplikasi menunjukkan bahawa pengirim tidak diketahui, dan fail dalam format lama sentiasa menunjukkan pengirim yang tidak diketahui. Nama itu hanya boleh dipercayai setakat mana kad itu boleh dipercayai: bandingkan kod kenalan.

### 7.1 Siapa yang boleh dinamakan sebagai pengirim

Selepas pakej v3 lulus setiap pemeriksaan dalam bahagian 4.8, termasuk kedua-dua tandatangan, aplikasi menentukan cara memaparkan pengirim:

| Pakej | Penandatangan | Ditunjukkan sebagai | Apa yang dinyatakan oleh skrin |
|---|---|---|---|
| v3 | kedua-dua kunci milik pengguna sendiri | pengguna itu | “Daripada anda” |
| v3 | kunci Ed25519 pengguna sendiri dengan kunci ML-DSA-87 yang berbeza | pengirim tidak diketahui | “Pengirim tiada dalam Kenalan anda, atau kad kenalan mereka sudah lapuk.” dan “Jika anda tidak menjangkakannya, semak dengan orang yang menghantarnya sebelum anda membuka atau menggunakannya.” |
| v3 | kedua-dua kunci sepadan dengan kunci kad v2 seorang kenalan | dinamakan sebagai kenalan itu | “Daripada” dan nama kenalan itu |
| v3 | kunci Ed25519 kenalan yang hanya dikenali melalui kad lama (secara praktik hanya fail yang dibuat oleh binaan ujian v3 sebelum pembaikan dalam bahagian 8, yang menandatangani dengan kunci dari sebelum v3: fail daripada 3.0.0 ditandatangani dengan kunci baharu, yang tiada pada mana-mana kad lama, jadi fail itu tergolong dalam baris “sesiapa yang lain”) | pengirim tidak diketahui; tidak pernah dinamakan | “Pengirim tidak ditunjukkan” dan “Kad kenalan pengirim sudah lapuk. Minta kad baharu mereka supaya fail mereka dapat menunjukkan nama mereka.” |
| v3 | sesiapa yang lain | pengirim tidak diketahui | “Pengirim tiada dalam Kenalan anda, atau kad kenalan mereka sudah lapuk.” dan “Jika anda tidak menjangkakannya, semak dengan orang yang menghantarnya sebelum anda membuka atau menggunakannya.” |
| engine 1, engine 2 | sesiapa sahaja | pengirim tidak diketahui | “Pengirim tidak ditunjukkan” dan “Fail ini dibuat oleh versi lama Doughnut Forge, jadi ia tidak menyatakan siapa yang menghantarnya.” |

Teras menentukan baris dan memberitahu skrin; skrin hanya mencari nama kenalan daripada DID yang diberikan oleh teras, dan menunjukkan “Pengirim tidak ditunjukkan” jika kenalan itu tiada lagi dalam senarai. Panduan pada iPhone, iPad dan Android menyatakan perkara yang sama: hanya fail yang dibuat dengan Doughnut Forge 3.0 atau lebih baharu boleh menunjukkan siapa yang menghantarnya, dan hanya apabila kad kenalan pengirim terkini. File Inspector menyatakan bahawa pengirim hanya boleh dilihat bagi fail yang dibuat dengan Doughnut Forge 3.0 atau lebih baharu.

Hanya v3 boleh menamakan pengirim, dan hanya apabila kad v2 mengikat kedua-dua kunci tandatangan kepada seorang kenalan.

### 7.2 Maksud “dinamakan sebagai kenalan”, dan apa yang bukan maksudnya

Maksudnya: pakej ini, pengepalanya dan setiap bait kandungannya telah ditandatangani oleh dua kunci tandatangan yang datang pada kad yang diimport oleh pengguna bagi kenalan itu, dan tiada apa-apa telah berubah sejak itu.

Ia tidak bermaksud:

- **Bahawa kad itu milik orang itu.** Perkara itu hanya sebaik perbandingan kod kenalan kad itu dengan kod pada skrin Identiti orang itu sendiri; aplikasi menunjukkan kod itu apabila kad ditambah atau dikemas kini, dan pada baris kenalan itu (bahagian 6.4).
- **Bahawa peranti pengirim tidak terjejas.** Sesiapa yang mempunyai benih, perkataan pemulihan atau peranti tidak berkunci pengirim boleh menandatangani sebagai pengirim itu.
- **Bila ia dihantar.** Pakej v3 tidak membawa tarikh yang ditandatangani.
- **Bahawa pengirim memaksudkannya untuk orang ini.** Tandatangan meliputi pakej secara keseluruhan, termasuk semua slotnya, bukan seorang penerima.

### 7.3 Maksud “pengirim tidak diketahui”

Pakej itu dibuka dan kedua-dua tandatangan lulus, tetapi kunci tandatangan bukan milik pengguna atau mana-mana kenalan yang dikenali melalui kad v2; atau pakej itu dalam format lama, yang tidak dapat menamakan pengirimnya; atau tandatangan tidak sampai diperiksa (bahagian 7.4). Pakej dengan pengirim tidak diketahui ditunjukkan dengan amaran, bukan ditolak: kandungannya utuh setakat yang diperiksa oleh pemeriksaan pakej itu sendiri, tetapi tiada apa-apa yang menyatakan siapa yang membuatnya.

Dalam v3, amaran itu muncul pada akhir pembukaan, setelah tandatangan diperiksa, bukan pada permulaan.

### 7.4 Folder yang dihentikan di tengah jalan

Apabila pengguna menghentikan pembukaan folder besar di tengah jalan, fail yang sudah siap dikekalkan, baki pakej tidak dibaca, dan pengekor serta tandatangan tidak pernah diperiksa. Pengirim kemudian ditunjukkan sebagai tidak diketahui (“Pengirim tidak ditunjukkan”), dan skrin menambah: “Oleh sebab penyahsulitan dihentikan, aplikasi tidak dapat memeriksa siapa yang menghantar folder ini.”

Fail yang dikekalkan telah lulus pemeriksaan AES-GCM cebisannya, jadi fail itu adalah tepat apa yang ditulis oleh seseorang yang memegang kunci pakej. Orang itu mungkin pengirim, atau mana-mana penerima lain bagi pakej yang sama. Hanya pakej yang dibuka sepenuhnya yang diperiksa tandatangannya.

(Menghentikan semasa *menyulitkan* folder adalah berbeza: pakej itu disiapkan dan ditandatangani, dan hanya memegang fail yang selesai sebelum penghentian.)

### 7.5 Ketidakbolehnafian: penerima boleh menunjukkan kepada orang lain siapa yang menandatangani

Tandatangan v3 ialah tandatangan digital biasa atas pakej. Seorang penerima boleh menunjukkan pakej itu, bersama kunci pakejnya atau pengekor yang telah dibuka, kepada sesiapa sahaja yang lain, dan orang itu boleh memeriksa bahawa kunci penandatangan telah menandatangani tepat pengepala dan kandungan itu. Tandatangan itu kekal boleh diperiksa oleh sesiapa yang memegang pakej atau blok penandatangan yang telah dibuka; tandatangan itu membuktikan kunci mana yang menandatangani, dan mengaitkan kunci itu dengan seseorang hanya setakat yang dilakukan oleh kad kenalan penandatangan itu (bahagian 7.2). Inilah kos tandatangan yang meliputi kandungan; v3 memilihnya supaya penerima tidak dapat mengubah apa yang dinyatakan oleh penandatangan. Mereka yang memerlukan mesej yang boleh dinafikan kemudian tidak seharusnya bergantung pada Doughnut Forge untuk itu.

Orang luar yang tidak dapat membuka pakej tidak dapat melihat siapa yang menandatanganinya: blok penandatangan disulitkan (bahagian 4.7).

<details class="checked">
<summary>Cara perkara ini diperiksa</summary>

Ujian automatik memeriksa setiap baris jadual dalam bahagian 7.1: pakej pengguna sendiri; kedua-dua kunci wajib sepadan (satu kunci yang sepadan tidak mencukupi); kenalan yang hanya dikenali melalui kad lama ditunjukkan sebagai tidak diketahui dengan permintaan untuk kad baharu; orang asing ditunjukkan sebagai tidak diketahui; dan setiap format lama sentiasa ditunjukkan sebagai tidak diketahui. Satu ujian lain meminta seorang penerima membina semula kandungan pakej di bawah tandatangan asal, dan pakej itu ditolak. Folder yang dihentikan di tengah jalan mengekalkan fail yang sudah siap dan menunjukkan pengirim sebagai tidak diketahui. Pakej dengan pengekor yang diubah tidak menyimpan apa-apa. Ujian lanjut memeriksa apa yang diberitahu oleh teras kepada skrin bagi setiap baris (hanya identiti kenalan yang dinamakan diteruskan, dan tiada apa-apa langsung bagi fail yang tidak dibuka), dan memaparkan kedua-dua tetingkap desktop dan telefon bagi setiap baris, sambil memeriksa perkataan di atas dan bahawa tiada skrin yang mendakwa bahawa identiti pengirim telah dipastikan.

</details>

---

## 8. Model ancaman

**Ringkasnya.** Model ancaman menyenaraikan siapa yang mungkin menyerang, apa yang boleh mereka lakukan, dan apa yang menghalang mereka. v3 direka untuk menghadapi orang yang mendapatkan fail, mengubahnya, atau merakamnya sekarang untuk diserang kemudian dengan komputer kuantum. Ia tidak dapat melindungi peranti yang sudah pun terjejas, fail setelah berada di tangan penerima, atau apa-apa sahaja daripada seseorang yang mempunyai kedua-dua peranti dan kata laluannya. Bahagian ini bermula dengan kelemahan yang ditemui dan dibaiki sebelum keluaran, dan apa maksudnya masih bagi identiti yang dibuat lebih awal.

### Kelemahan yang ditemui dan dibaiki sebelum keluaran

**Kelemahan itu, dalam kata-kata mudah.** Dalam Doughnut Forge 2.0.0 dan sebelumnya, benih itu sendiri (rahsia yang ditulis oleh 24 perkataan pemulihan) digunakan secara langsung sebagai kunci X25519 identiti. Kunci awam yang sepadan ialah sebahagian daripada DID identiti, yang terdapat pada setiap kad kenalan yang dikongsi oleh orang itu. Komputer kuantum yang cukup besar, jika komputer sedemikian dibina pada masa hadapan, boleh bekerja ke belakang daripada kunci awam yang satu itu kepada senarai pendek benih yang mungkin dan mengetahui yang mana betul. Daripada benih itu, ia kemudian boleh membina semula setiap kunci identiti itu, termasuk kunci pascakuantum: ia boleh membuka setiap fail yang dimeterai kepada identiti itu dan menandatangani sebagai orang itu. Oleh itu, bagi identiti, separuh pascakuantum reka bentuk ini tidak menambah perlindungan terhadap komputer kuantum.

**Butiran tepat.** Sebelum v3, rahsia X25519 ialah benih 32 bait itu sendiri (pustaka X25519 mengapitnya apabila ia digunakan), dan kunci awamnya, X25519(seed), ialah kunci pertama dalam setiap DID (bahagian 2.2). Algoritma Shor pada komputer kuantum, atau mana-mana cara lain untuk mengira logaritma diskret pada Curve25519, memberikan skalar yang telah diapit, tetapi hanya modulo peringkat kumpulan. Pengapitan menulis ganti 5 bit benih (bit 0, 1, 2, 254 dan 255). Oleh sebab skalar yang diapit ialah gandaan 8 dan terletak di antara 2^254 dan 2^255, setiap nilai modulo peringkat kumpulan mempunyai paling banyak satu skalar yang mungkin. Kunci awam X25519 tidak menunjukkan tandanya, jadi satu kunci awam meninggalkan paling banyak 64 benih calon. Setiap calon boleh diperiksa dengan murah berbanding nilai awam: kunci awam ML-KEM-768 dalam DID yang sama, yang dibuat daripada benih melalui HKDF, dan kunci Ed25519, ML-DSA-87 dan ML-KEM-1024 pada kad v2. Benih yang betul ditemui dengan pasti. Daripadanya terhasil, melalui label HKDF masing-masing, kunci peribadi ML-KEM-768, ML-KEM-1024 dan ML-DSA-87 serta kunci stor kenalan, dan juga kunci Ed25519, yang turut menggunakan benih secara langsung sebagai kunci rahsia RFC 8032-nya. (Kunci awam Ed25519 sahaja tidak mendedahkan benih, kerana skalar penandatanganan Ed25519 dibuat daripada SHA-512 benih.) Perkara yang sama berlaku bagi sesiapa yang menemui cara klasik untuk mengira logaritma diskret pada Curve25519.

**Cara ia ditemui.** Kelemahan ini ditemui oleh semakan dalaman bebas yang dijalankan oleh penyemak AI yang tidak pernah melihat kerja reka bentuk, semasa memeriksa kertas ini berbanding kod aplikasi, dan kelemahan itu disahkan oleh penyemak AI kedua yang tidak diberitahu tentang penemuan pertama. Belum ada audit luar oleh ahli kriptografi manusia.

**Pembaikannya.** Dalam v3, setiap kunci dibuat daripada benih melalui HKDF-SHA256 dengan labelnya sendiri, dan benih tidak pernah digunakan secara langsung sebagai kunci bagi apa-apa yang baharu; benih hanya digunakan secara langsung sebagai kunci dalam memori, untuk membuka apa yang dimeterai kepada kunci lama. Dua kunci yang menggunakannya secara langsung kini mempunyai label sendiri: `doughnut-forge v3 x25519 secret` bagi rahsia X25519 dan `doughnut-forge v3 ed25519 seed` bagi kunci rahsia Ed25519, masing-masing 32 bait daripada HKDF-SHA256 tanpa garam (bahagian 2.2). Setiap kunci awam yang diterbitkan oleh aplikasi kini dibuat daripada benih melalui HKDF, jadi tiada nilai awam yang mendedahkan benih. Logaritma diskret pada kunci awam X25519 atau Ed25519 yang baharu hanya memberikan output HKDF kunci itu; untuk sampai kepada benih daripada situ juga memerlukan pembalikan HKDF-SHA256, jadi tiada benih calon untuk diperiksa. Memecahkan X25519 kemudian hanya membuka separuh X25519 bagi slot kunci, dan separuh ML-KEM masih diperlukan, seperti yang dimaksudkan oleh reka bentuk hibrid. Perkataan pemulihan tidak berubah, jadi tiada sesiapa membuat sandaran baharu. DID dan kod kenalan setiap identiti berubah sekali (bahagian 2.3). Untuk membuka fail yang dimeterai kepada kunci lama (fail yang dibuat sebelum v3, dan fail baharu daripada orang yang masih mempunyai kad lama), aplikasi masih membuat kunci X25519 lama daripada benih, hanya dalam memori, dan tidak pernah menerbitkannya.

**Siapa yang terjejas.** Kunci yang diterbitkan oleh Doughnut Forge 2.0.0 dan keluaran sebelumnya, dan oleh binaan ujian v3 yang dibuat sebelum pembaikan. v3 ialah keluaran pertama dengan kunci ini dibaiki. Apa-apa yang diterbitkan di bawah kunci lama kekal terdedah. Di mana-mana sahaja DID lama sesuatu identiti telah ditulis, seseorang yang mempunyai komputer kuantum yang cukup besar boleh, pada masa hadapan, mendapatkan semula benih identiti itu, dan bersamanya setiap kunci, lama dan baharu. DID lama terdapat dalam, atau melindungi:

- setiap kad kenalan yang dikongsi sebelum pembaikan (kad v1, dan kad v2 daripada binaan ujian), dan mana-mana DID yang ditunjukkan, disalin atau dirakam dalam tangkapan skrin;
- pengepala setiap fail format lama (engine 1), yang menamakan DID setiap penerima tanpa disulitkan;
- setiap fail yang dihantar kepada kenalan yang hanya dikenali oleh aplikasi melalui kad lama (v1), termasuk fail yang dihantar dengan v3: slot kuncinya dimeterai kepada kunci X25519 dalam DID lama kenalan itu, jadi slot itu kekal terdedah dengan cara yang sama; kad baharu daripada identiti yang sama tidak mengubah hal itu, hanya identiti baharu yang dibuat oleh kenalan itu yang mengubahnya.

Bagi identiti sedemikian, hal ini akan membuka setiap fail yang dimeterai kepadanya, dalam apa jua format, termasuk fail yang dimeterai kepada kunci baharunya selepas v3, dan akan membolehkan penyerang menandatangani sebagai orang itu. Aplikasi tidak dapat menarik balik DID yang telah tersebar. Bagi identiti ini, perkataan pemulihan baharu (identiti baharu, dengan kad baharunya dikongsi semula) ialah satu-satunya pembaikan. Identiti yang dibuat dengan v3, dan identiti yang DID lamanya tidak pernah meninggalkan peranti, tidak terjejas.

### 8.1 Apa yang direka untuk dilindungi oleh v3

| Penyerang | Perlindungan |
|---|---|
| Seseorang yang mendapat pakej (pemacu USB yang hilang, e-mel yang disalin, folder awan) | Tidak dapat membaca kandungan atau nama, mengetahui sama ada ia fail atau folder (nota dihantar sebagai teks, jadi ia menunjukkan bahawa ia nota), melihat untuk siapa ia atau siapa yang menandatanganinya, atau mengetahui untuk berapa ramai orang ia melebihi langkah berpelapik, kecuali bilangan tepat penerima yang hanya dikenali melalui kad lama (bahagian 8.3) |
| Seseorang yang merakam pakej sekarang untuk dipecahkan kemudian dengan komputer kuantum | Setiap pertukaran kunci merangkumi ML-KEM; setiap tandatangan v3 merangkumi ML-DSA-87; sejak v3, memecahkan kunci X25519 atau Ed25519 tidak mendedahkan benih. Tidak terpakai bagi identiti yang DID-nya dari sebelum v3 telah dikongsi, bagi fail engine 1 yang pengepalanya menamakan DID lama itu, atau bagi slot yang dimeterai kepada kenalan yang hanya dikenali melalui kad lama (bahagian 3.2): lihat “Kelemahan yang ditemui dan dibaiki sebelum keluaran” |
| Seseorang yang mengubah, memotong, menyusun semula, memanjangkan atau menyambung cantum pakej | Ditolak, tanpa apa-apa disimpan (bahagian 4.8; lihat bahagian 8.2 bagi aplikasi yang dihentikan semasa pembukaan) |
| Penerima yang menulis semula kandungan di bawah tandatangan penandatangan | Ditolak: tandatangan meliputi kandungan |
| Seseorang yang membina satu pakej yang dibuka secara berbeza bagi penerima yang berbeza | Ditolak oleh komitmen kunci |
| Seseorang yang memalsukan kad kenalan atas nama rakan | Kad itu menunjukkan kod kenalan v2 yang berbeza, dan aplikasi menunjukkan kod itu apabila kad ditambah. Kad palsu itu hanya dikesan apabila pengguna membandingkan kod (bahagian 6.3). Kes-kes semasa pelancaran 3.0.0 disenaraikan di bawah jadual ini. |
| Seseorang yang mempunyai fail tetapan dan meneka kata laluan | Setiap tekaan memerlukan satu larian Argon2id 256 MiB, 3 pusingan sebaik sahaja identiti telah dibuka kunci dalam 3.0.0; fail tetapan atau salinan dari sebelum itu masih memerlukan 19 MiB dan 2 pusingan bagi setiap tekaan (bahagian 5.4) |
| Fail yang direka khas untuk meranapkan aplikasi atau menghabiskan memori | Panjang pengepala, cebisan dan metadata serta tetapan Argon2 diperiksa berbanding had tetap sebelum digunakan. Pembukaan berhenti sebelum peranti kehabisan storan atau memori, dan membuang apa yang telah ditulisnya (bahagian 4.8); lihat bahagian 8.2 tentang kos yang masih ada. |

Kad kenalan palsu semasa pelancaran 3.0.0:

1. Setiap DID berubah sekali, jadi kad baharu pertama setiap rakan sama ada ditambah sebagai kenalan baharu atau menggantikan kenalan lamanya melalui “Kemas kini kad kenalan”; dalam kedua-dua cara, kod kenalannya ditunjukkan.
2. Kad baharu palsu boleh menggantikan kenalan yang hanya dikenali melalui kad lama dengan cara yang sama, dan hanya dikesan apabila kod dibandingkan.
3. Sehingga kad palsu ditemui dan dialih keluar, fail yang ditandatangani oleh pembuatnya menunjukkan nama rakan itu, dan fail yang dihantar kepada kenalan itu dimeterai kepada kunci pada kad palsu itu: jika kad itu membawa DID pembuat itu sendiri, pembuat itu boleh membuka fail tersebut dan rakan itu tidak boleh; jika kad itu menyalin DID rakan itu, kedua-duanya tidak boleh.
4. Kad yang mengulangi DID yang sudah disimpan bagi seorang kenalan ditolak jika kenalan itu disimpan dengan kunci tandatangan. Ini tidak membantu semasa pelancaran 3.0.0: setiap rakan masih disimpan di bawah DID lama mereka, jadi kad palsu yang menyalin DID baharu rakan itu diterima, sebagai kenalan baharu melalui “Tambah kenalan” atau sebagai pengganti melalui “Kemas kini kad kenalan”. Perkara yang sama berlaku bagi kad yang mengulangi DID rakan yang disimpan apabila kenalan itu disimpan tanpa kunci tandatangan (kad lama yang tidak membawa kunci tandatangannya sendiri). Dalam setiap kes, aplikasi menunjukkan kod kenalan kad itu; fail yang dihantar kepada kenalan itu kemudian tidak dapat dibuka oleh kedua-dua mereka.

### 8.2 Apa yang TIDAK dilindunginya

- **Peranti yang terjejas.** Perisian hasad atau sesiapa yang mempunyai kawalan penuh ke atas peranti semasa aplikasi tidak dikunci boleh membaca benih, kata laluan, fail yang dibuka dan apa-apa sahaja pada skrin. Tiada aplikasi yang dapat melindungi daripada platformnya sendiri.
- **Seseorang yang mempunyai kata laluan dan peranti, atau 24 perkataan pemulihan.** Setiap satu daripada ini memberikan identiti itu.
- **Kod laluan peranti pada iPhone dan iPad**, jika buka kunci dengan Face ID atau Touch ID dihidupkan: iOS menerima kod laluan sebagai ganti Face ID atau Touch ID.
- **Penerima.** Sesiapa yang boleh membuka pakej boleh menyimpan, menyalin, memajukan atau menerbitkan apa yang ada di dalamnya, dan boleh menunjukkan kepada orang lain siapa yang menandatanganinya (bahagian 7.5).
- **Metadata di luar pakej.** Saiz fail: jumlah saiz kelihatan, dan oleh sebab pengepala, pembingkaian setiap cebisan (21 bait: bendera, panjang dan tag) dan pengekor 7,331 bait mempunyai saiz yang diketahui, saiz termampat kandungan boleh dikira dengan tepat daripadanya; namanya pada cakera (secara lalai nama asal tanpa sambungannya, ditambah `.vlt2`, contohnya `report.vlt2`; namakan semula jika nama itu peribadi), tarikh yang diberikan oleh sistem fail kepadanya, tempat ia disimpan dan kepada siapa ia dihantar melalui aplikasi lain. Pemampatan bermaksud, jika penyerang dapat memilih sebahagian kandungan, perbezaan saiz mungkin mendedahkan sesuatu tentang bakinya.
- **Saluran sisi yang dikawal oleh platform.** Saluran sisi ialah maklumat yang bocor daripada cara peranti berfungsi dan bukan daripada apa yang dikeluarkannya: pemasaan, kuasa, tingkah laku cache dan memori, swap dan longgokan ranap (crash dump) sistem pengendalian, tangkapan skrin oleh sistem, dan apa yang boleh dilihat oleh aplikasi lain. Aplikasi menggunakan pustaka yang bertujuan untuk berjalan dalam masa malar, dan memadam kebanyakan rahsia yang dipegangnya apabila rahsia itu dilepaskan. Sesetengah salinan jangka pendek, yang dibuat di dalam pustaka dan di sesetengah bahagian kod aplikasi sendiri (contohnya semasa fail dibuka, atau semasa identiti baharu dibuat), tidak dipadam. Teras aplikasi memadam perkataan pemulihan yang dibacanya (semasa memulihkan, menetapkan semula kata laluan atau memeriksa perkataan itu) sebaik sahaja ia telah menggunakannya; perkataan identiti baharu, yang dibuat untuk ditunjukkan, tidak dipadam. Teras memadam kata laluan sebaik sahaja ia telah menggunakannya, kecuali selepas buka kunci ia menyimpan kata laluan itu sehingga aplikasi dikunci (bahagian 9.1). Perkataan pemulihan dan kata laluan juga melalui skrin aplikasi apabila ia ditunjukkan atau ditaip; memori itu diuruskan oleh paparan web sistem dan tidak dapat dikunci atau dipadam oleh aplikasi.
- **Kata laluan yang hilang tanpa perkataan pemulihan.** Tiada pelayan dan tiada penetapan semula yang tidak memerlukan perkataan pemulihan. Identiti itu, dan setiap pakej yang dimeterai hanya kepadanya, tidak dapat dibuka lagi.
- **Salinan yang tidak disulitkan.** Fail asal kekal di tempatnya selepas penyulitan, dan fail yang dibuka ialah fail biasa. Memadamkannya terpulang kepada pengguna. Pada SSD, memadam atau menulis ganti tidak menjamin data lama telah hilang.
- **Format lama.** Fail yang dibuat sebelum v3 mengekalkan perlindungan lamanya: tandatangannya tidak meliputi kandungan, dan fail itu sentiasa ditunjukkan sebagai daripada pengirim yang tidak diketahui.
- **Aplikasi dihentikan semasa membuka fail.**
  Pada Mac dan Windows, jika aplikasi itu sendiri dihentikan semasa pembukaan (ranap atau paksa keluar), fail atau folder sementara bernama `.forge-partial-…` (tersembunyi pada Mac, kelihatan pada Windows) kekal dalam folder destinasi sehingga aplikasi dimulakan pada kali seterusnya dan membuangnya (bahagian 4.8). Item itu memegang bahagian yang sudah dinyahsulit, sebelum tandatangan diperiksa. Sehingga itu, sesiapa yang boleh membaca folder itu boleh membacanya; jika folder itu tidak dapat dicapai pada permulaan itu, item itu kekal dan aplikasi memberitahu di mana ia berada. Keluar secara biasa membuangnya serta-merta. Pada iPhone, iPad dan Android, aplikasi membuka fail ke dalam folder peribadinya sendiri dan mengosongkannya setiap kali ia dimulakan, jadi tiada apa-apa yang tertinggal dalam folder yang boleh dilihat oleh pengguna.
- **Pakej yang direka khas yang menghabiskan memori atau storan.**
    Pakej yang direka khas boleh dinyahmampat kepada saiz yang jauh lebih besar daripada saiznya sendiri. Aplikasi menghentikannya sebelum peranti kehabisan storan atau memori (bahagian 4.8) dan membuang apa yang telah ditulisnya, tetapi sehingga itu pakej itu menggunakan storan atau memori peranti, dan aplikasi lain mungkin mempunyai kurang storan atau memori buat seketika. Nota format baharu diperiksa berbanding tandatangannya sebelum dinyahmampat. Fail dan folder format baharu ditulis semasa dibaca dan diperiksa pada akhirnya; pakej dalam format lama (engine 1 dan engine 2) mempunyai tandatangan atas pengepala sahaja, bukan atas kandungannya. Sesiapa sahaja boleh membuat pakej sedemikian untuk sesiapa yang DID atau kad kenalannya ada pada mereka.
- **Komputer kuantum pada masa hadapan, bagi identiti yang DID lamanya telah dikongsi.** Bagi identiti yang DID atau kad kenalannya dari sebelum v3 telah dikongsi, dan bagi setiap fail engine 1 yang pengepalanya menamakan DID itu, komputer kuantum yang cukup besar boleh mendapatkan semula benih dan setiap kunci, dan membuka apa yang dimeterai kepada identiti itu. Perkataan pemulihan baharu (identiti baharu) ialah satu-satunya pembaikan (“Kelemahan yang ditemui dan dibaiki sebelum keluaran”, di atas). Perkara yang sama berlaku bagi fail yang dihantar kepada kenalan yang hanya dikenali oleh aplikasi melalui kad lama, walaupun oleh pengirim v3: slot itu dimeterai kepada DID lama kenalan itu (bahagian 3.2). Mengemas kini kenalan itu dengan kad baharu mereka tidak menghapuskan hal ini, kerana benih mereka, dan bersamanya kunci baharu mereka, boleh didapatkan semula daripada DID lama itu; hanya apabila kenalan itu membuat identiti baharu dan berkongsi kadnya barulah hal ini dihapuskan bagi fail kemudian.
- **Tiada forward secrecy dan tiada pembatalan.** Fail dimeterai kepada kunci jangka panjang setiap penerima yang dibuat daripada benih (hanya bahagian pengirim dalam setiap slot yang baharu), jadi sesiapa yang kemudian mendapat 24 perkataan pemulihan atau benih itu boleh membuka setiap fail yang telah dirakam yang dihantar kepada identiti itu. Identiti yang bocor tidak boleh dibatalkan atau digantikan kecuali dengan membuat identiti baharu, dan fail lama kekal boleh dibaca di bawah identiti lama.
- **Kelemahan yang belum diketahui** dalam algoritma atau pustaka yang digunakan. Reka bentuk hibrid mengehadkan kerosakan akibat satu algoritma yang dipecahkan, bagi identiti yang tidak terkena had di atas; ia tidak dapat menolak kemungkinan kelemahan dalam kedua-duanya.

### 8.3 Apa yang boleh dilihat tanpa kunci (pakej v3)

| | Tanpa kunci |
|---|---|
| Kandungan fail dan nama asal | Tersembunyi |
| Fail atau folder | Tersembunyi (nota dihantar sebagai teks, jadi ia menunjukkan bahawa ia nota) |
| Untuk siapa ia, siapa yang menandatanganinya | Tersembunyi |
| Berapa ramai orang boleh membukanya | Hanya langkah berpelapik: 4, 8, 16, 32, 64, kemudian gandaan 64 |
| Berapa ramai penerima menggunakan kad lama | Kelihatan, dengan tepat (bukan siapa): pelapikan tidak pernah menambah slot kad lama, jadi bilangan ini tidak tersembunyi. Bilangan ini berkurangan apabila orang berkongsi kad baharu mereka |
| Panjang nama asal | Hanya langkah berpelapik metadata (512 bait, 1 KiB, 2 KiB, ...) |
| Saiz | Kelihatan: jumlah saiz fail, yang daripadanya saiz termampat kandungan boleh dikira dengan tepat (pengepala, 21 bait pembingkaian setiap cebisan dan pengekor 7,331 bait mempunyai saiz yang diketahui) |
| Bahawa ia fail Doughnut Forge, engine 3, suite 1 | Kelihatan |
| Tarikh | Tiada di dalamnya, kecuali di dalam folder (masa ubah suai terakhir setiap fail, yang hanya boleh dibaca oleh penerima) |

<details class="checked">
<summary>Cara perkara ini diperiksa</summary>

Setiap perlindungan dalam bahagian 8.1 diuji dalam bahagian yang dinamakan di sebelahnya. Selain itu, ujian automatik meneliti bait yang disimpan bagi keseluruhan pakej v3, slotnya, komitmen dan pengekornya, kad v2 dan blob identiti versi 2, dan memeriksa bahawa tiada satu pun daripadanya berkongsi sebarang jujukan 8 bait dengan sesuatu rahsia. Bagi keseluruhan pakej, rahsia ini ialah kunci pakej, tiga subkunci yang dibuat daripadanya, benih pengirim dan rahsia Ed25519, ML-DSA-87, ML-KEM-768 dan ML-KEM-1024 yang dibuat daripadanya, serta benih dan rahsia ML-KEM penerima; bagi kad v2, benih dan rahsia Ed25519, ML-DSA-87 dan ML-KEM-1024 benih itu; bagi blob identiti, benih dan kunci yang dibuat daripada kata laluan. Panjang yang direka khas dan tetapan Argon2 di luar julat ditolak sebelum sebarang kerja dilakukan, tanpa aplikasi ranap.

</details>

---

## 9. Perbezaan platform

**Ringkasnya.** Kriptografinya sama pada setiap platform: satu teras dikongsi, format yang sama dan bait yang sama. Yang berbeza ialah cara setiap platform mengawal fail aplikasi dan cara buka kunci dengan cap jari atau wajah berfungsi. Android melindungi fail aplikasi secara berbeza daripada iPhone, dan kertas ini tidak mendakwa perlindungan fail iPhone bagi Android.

### 9.1 Sama di mana-mana

- Satu teras Rust melakukan semua kriptografi pada setiap platform: kod yang sama, format yang sama, bait yang sama. Pakej, kad atau identiti yang dibuat pada satu platform boleh dibuka pada setiap platform lain.
- Blob identiti, stor kenalan yang disulitkan dan fail tetapan mempunyai format yang sama di mana-mana.
- Semasa tidak dikunci, benih dipegang dalam memori yang dikawal oleh libsodium dan dipadam apabila aplikasi dikunci. Teras juga menyimpan kata laluan, dalam memori biasa, dan memadamnya apabila aplikasi dikunci.
- Perkataan pemulihan memulihkan identiti yang sama pada mana-mana platform.

### 9.2 Tempat identiti disimpan, dan cara buka kunci berfungsi

| Platform | Blob identiti | Buka kunci | Perlindungan tambahan daripada platform |
|---|---|---|---|
| **iPhone dan iPad** | Dalam fail tetapan aplikasi | Kata laluan, atau Face ID / Touch ID jika dihidupkan. Kata laluan (bukan benih) kemudian disimpan dalam Rantai Kunci iOS, pada peranti ini sahaja, dan hanya boleh dibaca semasa peranti tidak dikunci; iOS melepaskannya selepas Face ID, Touch ID atau kod laluan peranti. | Setiap fail aplikasi menggunakan perlindungan data “Complete” iOS: tidak boleh dibaca semasa peranti dikunci. Fail tetapan tidak disertakan dalam sandaran. Penutup privasi dalam penukar aplikasi. |
| **Android** | Dalam fail tetapan aplikasi, dalam folder peribadi aplikasi | Kata laluan, atau buka kunci dengan cap jari atau wajah jika telefon mempunyai biometrik kuat yang didaftarkan. Kata laluan disimpan secara tersulit di bawah kunci Android Keystore yang memerlukan biometrik kuat (cap jari atau wajah) bagi setiap penggunaan, tanpa PIN telefon sebagai alternatif. Menambah cap jari atau wajah baharu menjadikan kunci Keystore itu tidak boleh digunakan, dan aplikasi kemudian meminta kata laluan dan menerangkan sebabnya. | Storan yang disulitkan dengan kelayakan (credential-encrypted): tidak boleh dibaca selepas telefon dimulakan semula sehingga telefon dibuka kunci buat kali pertama, tetapi boleh dibaca semasa telefon dikunci selepas itu. Tiada sandaran aplikasi atau pemindahan peranti ke peranti. Binaan keluaran menyekat tangkapan skrin dan rakaman skrin. |
| **Mac** | Dalam fail tetapan aplikasi | Kata laluan sahaja | macOS App Sandbox. Fail tetapan tidak disertakan dalam sandaran Time Machine. |
| **Windows** | Dalam fail tetapan aplikasi | Kata laluan sahaja | Tiada yang khusus untuk aplikasi. |
| **Linux** | Linux belum menjadi platform yang disokong; tiada apa-apa didakwa baginya. | | |

### 9.3 Android bukan iOS

Android tidak mempunyai padanan bagi kelas perlindungan data iOS yang digunakan oleh iPhone untuk fail aplikasi. Pada telefon Android yang dikunci tetapi telah dibuka kunci sejak dimulakan semula kali terakhir, penyerang yang dapat melepasi pemisahan aplikasi Android sendiri (telefon yang di-root atau dieksploitasi) boleh membaca fail aplikasi. Pakej, blob identiti dan stor kenalan masih disulitkan oleh aplikasi dan memerlukan kunci atau kata laluan pengguna. DID dan nama paparan dalam fail tetapan tidak disulitkan, dan fail yang baru dibuka oleh aplikasi boleh dibaca dalam folder peribadinya sehingga aplikasi mengosongkannya (apabila tetingkap nyahsulit ditutup, selepas fail itu dikongsi atau disimpan, atau pada permulaan seterusnya). Tiada apa-apa dalam teks aplikasi yang mendakwa perlindungan data gaya iOS bagi Android.

Pada Android, jika System WebView telefon lebih lama daripada versi 111, aplikasi hanya menunjukkan skrin yang meminta pengguna mengemas kininya daripada Google Play; butangnya membuka Google Play, dan aplikasi itu sendiri tidak membuat sebarang sambungan.

### 9.4 Biometrik desktop

Kod untuk membuka kunci dengan biometrik (cap jari atau wajah) pada desktop wujud tetapi dimatikan: teras Rust enggan melepaskan kata laluan yang disimpan pada desktop, dan skrin tidak menawarkannya pada Mac atau Windows.

### 9.5 Bait yang sama pada setiap pemproses

Sesuatu pustaka boleh, dalam kes yang jarang berlaku, mengira hasil yang berbeza pada pemproses yang berbeza. Oleh itu, ujian pascakuantum (bahagian 11) dijalankan pada setiap keluarga pemproses tempat aplikasi dikeluarkan: Mac arm64 (semua ujian), Mac x86_64 dan iOS Simulator (data ujian NIST, pemeriksaan silang libcrux, ujian kunci, format dan pengubahan; fail ujian v3 beku), Android arm64 dan armv7 (ujian yang sama, dijalankan pada Pixel 6a, dengan data ujian diperiksa fail demi fail berbanding salinan mesin binaan sebelum larian, dan bilangan vektor ujian dan fail yang diperiksa dibandingkan), dan Windows x86_64 (ujian yang sama, dijalankan dalam binaan keluaran pada Windows sebelum aplikasi Windows dibuat). Perkakasan iPhone dan iPad diperiksa melalui aplikasi itu sendiri: dengan 3.0.0, fail yang disulitkan pada Mac dan pada telefon Android boleh dibuka pada iPhone dan iPad, dan fail yang disulitkan pada iPhone dan iPad boleh dibuka pada Mac dan pada telefon Android.

### 9.6 Masa buka kunci

Masa median bagi satu larian Argon2id pada tetapan v2 (256 MiB, 3 pusingan, 1 lorong), lima larian setiap satu: Mac arm64 355 ms; emulator Android (arm64) 440 ms; iOS Simulator 793 ms; Pixel 6a 597 ms dengan binaan 64-bit yang dijalankan oleh telefon itu, dan 2,304 ms dengan binaan 32-bit, yang hanya dijalankan oleh telefon tanpa sokongan 64-bit. Pemasaan pada iPhone sebenar tidak diukur secara berasingan. Telefon yang lebih perlahan mengambil masa lebih lama; tetapan itu disimpan dalam blob, jadi tiada apa-apa yang rosak.

<details class="checked">
<summary>Cara perkara ini diperiksa</summary>

Ujian automatik membaca tetapan dan kod aplikasi Android. Ujian itu memeriksa bahawa binaan keluaran menyekat tangkapan skrin dan rakaman skrin serta mematikan sandaran aplikasi dan pemindahan peranti ke peranti. Ujian itu juga memeriksa bahawa binaan keluaran tidak menyertakan kebenaran untuk menggunakan internet dan untuk melihat sambungan rangkaian. Buka kunci dengan cap jari atau wajah diperiksa untuk memastikan ia memerlukan biometrik kuat bagi setiap penggunaan. Pada Mac, iPhone dan iPad, ujian memeriksa bahawa fail tetapan ditandakan supaya tidak disertakan dalam sandaran. Laluan biometrik desktop diperiksa untuk memastikan ia ditolak dalam teras. Masa buka kunci diukur secara manual, lima larian pada setiap platform, dengan median dilaporkan.

</details>

---

## 10. Kerawakan

**Ringkasnya.** Setiap nilai rawak yang digunakan oleh aplikasi untuk v3, seperti kunci, datang terus daripada penjana rawak selamat sistem pengendalian, melalui satu bahagian kecil aplikasi. Jika sistem pengendalian tidak dapat membekalkan bait rawak, operasi itu berhenti; aplikasi tidak pernah beralih kepada apa-apa yang lebih lemah.

### 10.1 Satu sumber

Setiap nilai rawak yang digunakan oleh kod v3 datang daripada penjana rawak selamat sistem pengendalian, melalui satu modul kecil yang dibina atas pustaka `getrandom`. Setiap cabutan terus ke sistem pengendalian; tiada apa-apa yang dibenihkan, tiada apa-apa yang dicache, dan tiada cabutan digunakan semula untuk dua tujuan. Jika sumber sistem pengendalian gagal, operasi itu gagal; ia tidak pernah beralih kepada bait yang lebih lemah. Modul itu juga memeriksa bahawa sumber itu memberi respons sebelum sesuatu tugas bermula, jadi tugas gagal sebelum ia bermula dan bukan di tengah jalan.

### 10.2 Apa yang dicabut

| Nilai | Bait | Bila |
|---|---|---|
| Kunci pakej (DEK) | 32 | setiap pakej |
| file_salt | 32 | setiap pakej |
| ID kemajuan (tidak disimpan) | 16 | setiap pakej |
| Rahsia X25519 efemeral | 32 | setiap slot, sebenar atau tiruan |
| Kerawakan pengkapsulan ML-KEM m | 32 | setiap slot, sebenar atau tiruan |
| Benih kunci ML-KEM-1024 pakai buang | 64 | setiap slot tiruan |
| Rahsia X25519 pakai buang | 32 | setiap slot tiruan |
| Nilai balutan tiruan | 32 | setiap slot tiruan |
| Cabutan kocokan | 4 setiap satu, lebih jika ditolak | setiap pakej |
| Kerawakan hedging ML-DSA | 32 | setiap tandatangan pakej dan setiap kad |
| Garam dan nonce blob identiti v2 | 16 + 12 | setiap balutan |
| Benih identiti baharu | 32 | setiap identiti baharu |
| Nonce stor kenalan | 12 | setiap simpanan stor kenalan |
| Kedudukan pemeriksaan perkataan pemulihan | 1 bagi setiap kedudukan, lebih jika ditolak | setiap pemeriksaan perkataan pemulihan |
| Nama output sementara (`.forge-partial-…`) | 8 | setiap fail atau folder sementara |
| Folder rekod bagi setiap larian aplikasi | 8 | setiap permulaan |
| Nama folder peti masuk bagi fail yang dikongsi ke dalam aplikasi (Android) | 16 | setiap fail yang dikongsi masuk atau dipilih |

<details class="checked">
<summary>Cara perkara ini diperiksa</summary>

Ujian automatik memeterai banyak slot kunci dan blob identiti dan memeriksa bahawa setiap nilai rawak adalah baharu setiap kali dan bahawa nilai yang dicabut untuk tujuan berbeza tidak berkongsi sebarang bait. Sumber kerawakan diperiksa untuk memastikan ia memberi respons, dan memberikan output yang berbeza setiap kali.

</details>

---

## 11. Pengujian

**Ringkasnya.** Setiap perubahan pada kriptografi ditulis dengan ujiannya terlebih dahulu. Algoritma pascakuantum diperiksa terhadap data ujian NIST sendiri dan terhadap pelaksanaan kedua yang bebas. Fail sampel dalam setiap format terdahulu yang masih dibaca oleh aplikasi disimpan bersama ujian, dan setiap versi baharu mesti dapat membukanya.

### 11.1 Data ujian NIST

Subset vektor ujian ACVP NIST (jawapan diketahui yang diterbitkan, diambil pada 13 November 2026, dengan sumbernya dan cincangan fail penuh NIST direkodkan) dijalankan bagi ML-KEM-768 dan ML-KEM-1024 (penjanaan kunci, pengkapsulan, penyahkapsulan) dan ML-DSA-87 (penjanaan kunci, penandatanganan, pemeriksaan tandatangan). Fail data ujian disematkan oleh cincangan.

### 11.2 Pemeriksaan silang libcrux

Kod RustCrypto aplikasi dibandingkan dengan libcrux, pelaksanaan bebas yang digunakan hanya dalam ujian. Bagi 3 benih tetap dan 200 benih rawak baharu setiap satu, kedua-duanya mesti memberikan kunci awam, teks sifer dan rahsia kongsi ML-KEM-768 dan ML-KEM-1024 yang sama persis, membuka teks sifer satu sama lain, dan bersetuju tentang hasil penolakan tersirat (implicit rejection) FIPS 203 bagi teks sifer yang diubah; dan memberikan kunci awam dan tandatangan ML-DSA-87 yang sama persis daripada benih dan kerawakan yang sama, dengan setiap satu menerima tandatangan yang lain, dan RustCrypto menolak tandatangan itu bagi mesej lain. libcrux, yang menerbitkan kunci baharu identiti secara bersendirian, juga mesti mendapat kunci yang sama.

### 11.3 Fail ujian beku, disematkan oleh cincangan

Setiap format terdahulu yang masih dibaca oleh aplikasi mempunyai fail ujian beku yang dibuat sekali oleh penjana dan tidak pernah dijana semula: pakej engine 1 dan engine 2, blob identiti, perkataan pemulihan, stor kenalan, fail tetapan dan kad v1. v3 menambah pakej beku (nota, fail dengan satu penerima kad lama, folder yang merangkumi dua cebisan), kad v2, blob identiti v2 dan pakej yang dimeterai kepada kad v2 orang kedua, dan, bagi pembaikan kunci dalam bahagian 8, kad v2 yang dibuat dengan kunci baharu, pakej (engine 2 dan v3) yang dimeterai kepada kunci baharu, dan kunci serta DID baharu yang dijangka bagi identiti ujian. SHA-256 setiap fail beku disematkan, dan ujian gagal jika mana-mana fail tidak lagi disematkan atau diubah. Setiap versi kemudian mesti terus dapat membuka kesemuanya.

### 11.4 Ujian pengubahan

Setiap yang berikut ditolak, dan tiada apa-apa disimpan: pakej yang dipotong pada setiap sempadan cebisan, di dalam cebisan, pada pengekor dan kurang satu bait; satu bait selepas pengekor; setiap nilai lain bagi bendera setiap cebisan; satu bait yang diubah dalam garam, slot, komitmen, metadata, panjang, teks sifer dan tag cebisan, dan pengekor; suite yang tidak dikenali; panjang yang direka khas; bilangan slot yang bukan bilangan berpelapik; penerima yang membina semula kandungan di bawah tandatangan penandatangan; pakej yang memegang dua kunci; slot yang dipindahkan ke fail lain; kunci X25519 palsu berperingkat rendah; kunci penerima yang diubah.

### 11.5 Ujian format dan pergi-balik

Susun atur diperiksa bait demi bait, bersama peraturan pelapikan, slot tiruan, keadilan kocokan, bahawa dua meterai bagi fail yang sama tidak berkongsi apa-apa kecuali susun atur, dan bahawa pakej hanya dibuka bagi pengirim dan penerimanya.

### 11.6 Ujian kebocoran

Bait yang disimpan bagi pakej v3 (pengepala, slot, komitmen, pengekor), kad v2 dan blob identiti v2 diperiksa untuk memastikan ia tidak berkongsi jujukan 8 bait dengan sesuatu rahsia: bagi keseluruhan pakej, kunci pakej, tiga subkunci yang dibuat daripadanya, benih pengirim dan rahsia Ed25519, ML-DSA-87, ML-KEM-768 dan ML-KEM-1024 yang dibuat daripadanya, serta benih dan rahsia ML-KEM penerima; bagi kad v2, benih dan rahsia Ed25519, ML-DSA-87 dan ML-KEM-1024 benih itu; bagi blob identiti, benih dan kunci yang dibuat daripada kata laluan.

### 11.7 Semakan

Setiap bahagian kerja disemak oleh penyemak AI yang tidak pernah melihat kerja itu, dan setiap masalah yang ditemui oleh semakan itu dibaiki atau dibangkitkan kepada pembangun sebelum kerja itu digabungkan. Sebelum keluaran, penyemak AI baharu menyemak keseluruhan keluaran, dengan semakan kedua yang membaca keseluruhan pembaca dan penulis fail v3, dan satu lagi semakan AI mencari apa-apa yang telah dirosakkan oleh perubahan terakhir sebelum keluaran. Ini ialah semakan dalaman, yang dijalankan oleh penyemak AI, bukan audit luar: belum ada audit oleh ahli kriptografi manusia.

### 11.8 Pemeriksaan penuh

Pemeriksaan penuh lulus untuk 3.0.0 pada Mac, bersama ujian Android. Pada Windows, ujian yang sama dijalankan dalam binaan keluaran sebelum aplikasi Windows dibuat.

<details class="checked">
<summary>Cara perkara ini diperiksa</summary>

Ujian yang diterangkan di sini disimpan bersama kod aplikasi. Ujian yang meliputi sesuatu perubahan dijalankan bersama perubahan itu, dan set penuh dijalankan pada platform yang disenaraikan dalam bahagian 9.5 sebelum keluaran. Fail ujian beku disematkan oleh cincangannya, jadi fail yang diubah atau dijana semula menyebabkan ujian gagal.

</details>

---

## 12. Keserasian dengan format lama

**Ringkasnya.** Setiap fail `.vlt2`, dan setiap identiti, perkataan pemulihan dan kenalan yang dibuat oleh versi terdahulu, terus berfungsi, tanpa langkah baharu. Satu-satunya perubahan yang kelihatan: DID dan kod kenalan setiap identiti berubah sekali (bahagian 2.3), jadi kenalan memerlukan kad baharu supaya fail dapat menunjukkan nama pengirim. Fail lama tidak pernah diubah. Fail baharu tidak dapat dibuka dalam versi lama aplikasi, yang menunjukkan ralat (dalam 2.0.0, “Tidak dapat diselesaikan”) dan tidak mengubah apa-apa; mengemas kini kepada v3 sudah memadai, sebaik sahaja v3 tersedia di kedai aplikasi pengguna itu.

### 12.1 Apa yang terus berfungsi

| Apa yang dimiliki pengguna | Selepas v3 |
|---|---|
| Pakej yang dibuat sebelum v3 (engine 1 dan engine 2; namanya berakhir dengan `.vlt2`, sama seperti fail v3) | Dibuka seperti sebelum ini, selama-lamanya. Ditunjukkan sebagai “Pengirim tidak ditunjukkan”, dengan “Fail ini dibuat oleh versi lama Doughnut Forge, jadi ia tidak menyatakan siapa yang menghantarnya.”, walaupun daripada kenalan atau daripada pengguna sendiri. |
| Blob identiti v1 | Dibuka kunci seperti sebelum ini; dibalut semula sebagai v2, diikat kepada DID baharu, pada buka kunci seterusnya, tanpa langkah baharu |
| 24 perkataan pemulihan | Tidak berubah; pemulihan memberikan benih yang sama, DID baharu dan setiap kunci |
| DID, kad kenalan dan kod kenalan pengguna sendiri | Berubah sekali, pada buka kunci pertama dalam v3 (bahagian 2.3). Fail yang dimeterai kepada kad lama masih boleh dibuka. Kenalan yang memegang kad lama memerlukan kad baharu sebelum fail daripada pengguna itu dapat menunjukkan nama pengguna itu |
| Stor kenalan | Dibuka seperti sebelum ini; hanya medan pilihan baharu |
| Kad kenalan v1 | Diimport seperti sebelum ini; fail daripada kenalan itu ditunjukkan sebagai pengirim tidak diketahui sehingga mereka berkongsi kad v2 |
| Kenalan yang disimpan | Dikekalkan, dan masih boleh dihantar fail (slot ML-KEM-768 yang dimeterai kepada DID lama). Memilih kad v2 dengan DID baharu dalam “Kemas kini kad kenalan” menggantikan kenalan itu, sambil mengekalkan namanya; bandingkan kod kenalannya. |
| Tetapan cap jari, wajah, Face ID dan Touch ID | Tidak berubah |

### 12.2 Apa yang berlaku semasa menyimpan

Aplikasi tidak pernah menulis semula pakej yang sedia ada. Setiap pakej yang dibuatnya mulai v3 ialah pakej v3, termasuk apabila pengguna membuka fail lama dan menyulitkannya semula. Fail lama pada cakera tidak pernah diubah.

### 12.3 Aplikasi lama dan fail baharu

- Aplikasi lama tidak dapat membuka pakej v3 atau blob identiti v2, dan menolak kad v2 sebagai versi yang tidak disokong (diperiksa dalam kod keluaran produksi; pemeriksaan ke hadapan tidak menguji kad). Tiada apa-apa ditulis dan tiada apa-apa hilang.
- Empat versi keluaran yang diperiksa, 2.0.0 (keluaran produksi), 0.4.44, 0.4.42 dan 0.4.41, masing-masing menolak pakej v3 dan tidak menulis apa-apa. (Diperiksa dengan menjalankan engine setiap versi pada Mac terhadap setiap pakej v3 beku: setiap satu gagal dengan ralat yang menamakan engine yang tidak disokong dan tidak menulis apa-apa di destinasi atau di sebelah fail.) Mulai keluaran ini, fail daripada versi yang lebih baharu lagi dilaporkan sebagai “Dibuat oleh versi yang lebih baharu”.
- Blob identiti v2 dalam aplikasi lama (hanya mungkin dengan menurunkan versi pada mesin ujian) gagal seperti kata laluan yang salah; perkataan pemulihan masih memulihkan identiti itu.
- v3 sampai ke setiap kedai aplikasi secara berasingan, apabila setiap kedai menjadikannya tersedia. Sehingga v3 sampai ke kedai seseorang, aplikasi orang itu tidak dapat membuka fail v3, seperti yang diterangkan di atas, dan tiada apa-apa hilang; selepas mengemas kini, fail yang sama boleh dibuka.

<details class="checked">
<summary>Cara perkara ini diperiksa</summary>

Fail beku daripada setiap format terdahulu yang masih dibaca (pakej engine 1 dan engine 2, blob identiti versi 1, perkataan pemulihan, stor kenalan, fail tetapan dan kad v1) disimpan tanpa diubah dan dibuka oleh ujian setiap versi baharu. Fail yang dibuat oleh kod keluaran sebelumnya juga disimpan dan dibuka, termasuk folder. Ujian memeriksa bahawa pakej, kad atau identiti daripada versi yang lebih baharu dilaporkan sebagai “Dibuat oleh versi yang lebih baharu”, dan bahawa aplikasi lama membaca nama identiti versi 2 dan kemudian gagal membuka kuncinya, seperti yang berlaku dengan kata laluan yang salah. Keluaran produksi, 2.0.0, dan tiga keluaran lebih awal, 0.4.44, 0.4.42 dan 0.4.41, masing-masing diperiksa untuk memastikan ia menolak setiap fail ujian v3 beku dengan ralat yang menamakan engine yang tidak disokong, tanpa menulis apa-apa di destinasi atau di sebelah fail, sambil masih membuka fail yang dibuat oleh kod semasa dalam format yang dikenalinya.

</details>

---

## 13. Pustaka

**Ringkasnya.** Doughnut Forge menggunakan pustaka sumber terbuka yang terkenal bagi setiap algoritma dan tidak menulis sifernya sendiri. Cara pustaka itu digabungkan (bahagian 4 hingga 6) ialah kod aplikasi sendiri.

Daripada senarai tetap versi pustaka aplikasi untuk keluaran 3.0.0.

| Tujuan | Pustaka | Versi |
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
| Perbandingan masa malar | subtle | 2.6.1 |
| Sumber rawak sistem pengendalian | getrandom | 0.2.17 (modul kerawakan aplikasi sendiri; pustaka lain juga membawa 0.3.4 dan 0.4.3 ke dalam binaan) |
| Perkataan pemulihan | bip39 | 2.2.2 |
| Rahsia dalam memori | secrets (libsodium) | 1.3.0 |
| Memadam rahsia daripada memori | zeroize | 1.9.0 |
| Pemampatan | zstd | 0.13.4 |
| Pemeriksaan silang ujian sahaja, tidak pernah dalam aplikasi | libcrux-ml-kem, libcrux-ml-dsa | 0.0.11 |

<details class="checked">
<summary>Cara perkara ini diperiksa</summary>

Versi di atas dibaca daripada senarai tetap pustaka aplikasi, yang menetapkan versi tepat setiap pustaka dalam setiap binaan. Satu ujian automatik memeriksa bahawa pustaka pemampatan kekal pada atau melebihi versi yang membaiki nasihat keselamatan (advisory) yang telah diterbitkan. Pustaka pascakuantum diperiksa terhadap data ujian NIST dan libcrux seperti yang diterangkan dalam bahagian 11.

</details>

---

## Glosari

- **AES-256-GCM.** Sifer yang digunakan secara meluas yang menyulitkan data dan menambah tag 16 bait, jadi sebarang perubahan pada data yang disulitkan menyebabkannya gagal dibuka. “256” ialah panjang kunci dalam bit.
- **Argon2id.** Fungsi peregangan kata laluan yang menjadikan setiap tekaan kata laluan memerlukan jumlah masa dan memori yang tetap.
- **Data berkaitan (AAD).** Data tambahan yang tidak disulitkan tetapi diikat kepada mesej yang disulitkan, jadi mengubahnya menyebabkan mesej itu gagal dibuka.
- **BIP-39.** Piawaian yang diterbitkan untuk menulis rahsia sebagai senarai perkataan.
- **Kad kenalan.** Fail kecil (`.vltc2`) yang memegang nama dan kunci awam seseorang, yang dikongsinya supaya orang lain boleh menghantar fail kepadanya.
- **Kod kenalan.** 16 aksara yang dibuat daripada DID identiti dan, bagi kad baharu, dua kunci tandatangannya. Dua orang membandingkannya secara bersemuka atau melalui panggilan untuk memastikan kad itu kad yang betul.
- **DEK, kunci pakej.** Kunci rawak yang melindungi satu fail. Kunci ini dikunci secara berasingan untuk setiap orang yang dituju oleh fail itu.
- **DID.** Pengecam terdesentralisasi (decentralised identifier): nama awam identiti, yang menamakan kunci awam X25519 dan ML-KEM-768 identiti itu.
- **Ed25519.** Skim tandatangan klasik yang digunakan secara meluas.
- **Kunci efemeral.** Kunci yang dibuat baharu untuk satu kegunaan dan kemudian dibuang.
- **Cincangan (SHA-256, SHA-512).** Fungsi yang menukar sebarang input kepada cap jari pendek yang panjangnya tetap; mengubah mana-mana bait input mengubah cap jari itu sepenuhnya.
- **HKDF.** Fungsi standard yang menukar satu rahsia kepada beberapa kunci bebas, setiap satu terikat kepada labelnya sendiri.
- **Hibrid.** Kaedah klasik dan kaedah pascakuantum yang digunakan bersama, jadi penyerang perlu memecahkan kedua-duanya. Bahagian 8 memberikan satu had, bagi identiti yang DID-nya dari sebelum v3 telah dikongsi.
- **Komitmen kunci.** Nilai yang disimpan dalam fail yang mengikat fail itu kepada tepat satu kunci, jadi satu fail tidak boleh dibuat supaya dibuka secara berbeza bagi orang yang berbeza.
- **Slot kunci.** Bahagian pengepala fail yang memegang kunci fail, dikunci untuk seorang.
- **ML-DSA-87.** Skim tandatangan pascakuantum yang dipiawaikan oleh NIST dalam FIPS 204, pada tetapan kekuatan tertingginya.
- **ML-KEM-768, ML-KEM-1024.** Pertukaran kunci pascakuantum yang dipiawaikan oleh NIST dalam FIPS 203. 1024 ialah tetapan kekuatan tertinggi.
- **NIST.** National Institute of Standards and Technology Amerika Syarikat, yang menerbitkan piawaian pascakuantum yang digunakan di sini.
- **Nonce.** “Nombor yang digunakan sekali”: nilai yang tidak boleh berulang di bawah kunci yang sama.
- **Pascakuantum.** Direka untuk menahan serangan oleh komputer kuantum pada masa hadapan.
- **Perkataan pemulihan.** 24 perkataan yang merupakan benih, dalam bentuk bertulis.
- **Garam.** Nilai rawak yang dicampurkan apabila kunci dibuat, jadi kata laluan atau rahsia yang sama memberikan kunci yang berbeza setiap kali.
- **Benih.** Satu-satunya rahsia 32 bait yang daripadanya setiap kunci identiti dibuat.
- **Saluran sisi.** Maklumat yang bocor daripada cara peranti berfungsi (pemasaan, kuasa, memori) dan bukan daripada apa yang dikeluarkannya.
- **Tandatangan.** Nilai yang dibuat dengan kunci peribadi yang boleh diperiksa oleh sesiapa yang mempunyai kunci awam yang sepadan, menunjukkan bahawa data yang ditandatangani tidak berubah sejak ia ditandatangani.
- **X25519.** Pertukaran kunci klasik yang digunakan secara meluas berdasarkan lengkung eliptik.
- **Zstandard.** Kaedah pemampatan, digunakan sebelum penyulitan untuk menjadikan fail lebih kecil.
