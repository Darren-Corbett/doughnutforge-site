---
title: Doughnut Forge güvenlik beyaz kitabı
description: Doughnut Forge dosyaları, anahtarları ve kimlikleri nasıl korur; önce sade bir dille, sonra tüm teknik ayrıntılarla ve her parçanın nasıl kontrol edildiğiyle.
lead: Doughnut Forge dosyaları, anahtarları ve kimlikleri nasıl korur. Her bölüm sade bir dille başlar, ardından tüm ayrıntıları verir.
pdf: Beyaz kitabı indirin (PDF)
lang: tr
reference: Bu bir çeviridir. Referans olan sürüm İngilizce sürümdür.
---

## Genel bakış

**Doughnut Forge neyi korur.** Doughnut Forge dosyaları, klasörleri ve notları, onları yalnızca amaçlandıkları kişiler açabilsin diye şifreler. Android, iPhone ve iPad, Mac ve Windows'ta çalışır. Sunucusu, hesabı ve bulut depolaması yoktur. Anahtarlar cihazda oluşturulur, dosyalar cihazda şifrelenir ve kullanıcı paylaşmadıkça hiçbir şey cihazdan çıkmaz.

**Nasıl.** Her kullanıcının tek bir kimliği vardır: 32 rastgele bayttan oluşan ve 24 kurtarma kelimesi olarak yazılan bir sır. O kullanıcının bütün anahtarları bu sırdan üretilir. Bir dosya şifrelendiğinde, dosyaya ait yeni bir anahtarla kilitlenir; sonra bu anahtar, dosyayı açabilecek her kişi için ayrı ayrı kilitlenir. Bu kilitlerin her biri aynı anda iki yöntem kullanır: uzun süredir güvenilen klasik bir yöntem ve gelecekteki kuantum bilgisayarların saldırılarına dayanacak şekilde tasarlanmış kuantum sonrası bir yöntem. Kuantum sonrası yöntemler NIST standartlarıdır (NIST, ABD Ulusal Standartlar ve Teknoloji Enstitüsü'dür). Bir saldırganın ikisini birden kırması gerekir, tek bir sınırla: v3'ten önceki genel adı (DID'si) paylaşılmış bir kimlik için gelecekteki bir kuantum bilgisayar yine de her anahtarı yeniden oluşturabilir (bölüm 8, “Yayından önce bulunan ve düzeltilen bir zayıflık”). Her yeni dosya ayrıca onu oluşturan kullanıcı tarafından, yine bir klasik ve bir kuantum sonrası yöntemle, iki kez imzalanır ve imzalar dosyanın tamamını kapsar. Cihazda kimlik, kullanıcının parolasıyla kilitli tutulur; parola, bilerek yavaş tutulan ve çok bellek isteyen bir işlevle esnetilir, böylece parola tahmin etmek pahalıya mal olur.

**Kullanıcının gördüğü.** Yeni biçimdeki bir dosya değiştirilmişse, kısaltılmışsa, parçalarının sırası değiştirilmişse veya başka bir dosyayla karıştırılmışsa açılmaz ve ondan hiçbir şey tutulmaz; ancak kullanıcı bir klasörü açmayı yarıda durdurursa, o ana kadar tamamlanmış dosyalar tutulur (bölüm 7.4).

Bir Mac veya Windows bilgisayarda, bir dosya açılırken uygulamanın kendisi durdurulursa (bir çökmeyle veya zorla kapatmayla), o ana kadar açılmış kısmın geçici bir kopyası, uygulama bir sonraki başlatılışına kadar dosyanın açıldığı klasörde kalabilir. Uygulama bu tür her kopyayı oluşturmadan önce kaydını tutar ve bir sonraki başlatılışında kopyayı kaldırır; klasöre erişemediği durumda, kopya silinene kadar her başlatılışta, kilit açıldıktan sonra, kopyanın nerede olduğunu kullanıcıya söyler (bölüm 4.8 ve 8.2). iPhone, iPad ve Android'de uygulama dosyaları kendi özel klasörüne açar ve bu klasörü her başlatılışında boşaltır.

Uygulama bir kişiyi yalnızca dosya o kişinin yeni kartındaki anahtarlarla imzalanmışsa gönderen olarak adlandırır. Aksi hâlde gönderenin bilinmediğini gösterir. Ad ancak kart kadar güvenilirdir: kişi kodunu karşılaştırın.

**Neye karşı korumaz.**

- Zaten ele geçirilmiş bir cihaz (kötü amaçlı yazılım veya uygulamanın kilidi açıkken cihazı denetiminde tutan biri).
- 24 kurtarma kelimesine sahip olan ya da parolaya cihazla birlikte sahip olan herkes; Face ID veya Touch ID açık olan iPhone ve iPad'de ayrıca cihaza ve cihaz parolasına sahip olan herkes.
- Alıcıların bir dosyayı açtıktan sonra onunla ne yaptığı. Alıcılar ayrıca bir dosyayı kimin imzaladığını başkalarına gösterebilir.
- Bir dosyanın dışarıdan görülebilenleri: boyutu, diskteki adı, tarihleri, nerede tutulduğu ve nasıl gönderildiği.
- Kurtarma kelimeleri de kaybolmuşsa kaybolan bir parola. Sunucu yoktur ve geri dönmenin başka bir yolu yoktur.
- Gelecekteki bir kuantum bilgisayar: v3'ten önceki DID'si veya kişi kartı paylaşılmış bir kimlik için, başlığı o DID'yi adlandıran eski biçimdeki her dosya (engine 1) için ve yalnızca eski bir kartla bilinen bir kişiye gönderilen bir dosya için, çünkü o dosyanın anahtarı o kişinin eski DID'sine kilitlenmiştir (bölüm 3.2). Açığa çıkmış bir kimliğin tek çaresi yeni kurtarma kelimeleridir (yeni bir kimlik). Bir kişiyi yeni kartıyla güncellemek işe yaramaz: o kişinin eski DID'si eski kartta yer alıyordu, bu yüzden tohumu ve onunla birlikte yeni anahtarları açıkta kalır. Sonraki dosyaları ancak o kişinin yeni bir kimlik oluşturup kartını paylaşması korur (bölüm 8).
- Bir kimliğin kurtarma kelimelerini veya tohumunu sonradan ele geçiren herkes. İleri gizlilik (forward secrecy) ve iptal yoktur: dosyalar, her alıcının tohumdan üretilen uzun ömürlü anahtarlarına mühürlenir (her yuvanın yalnızca gönderen tarafı yenidir); bu yüzden 24 kurtarma kelimesini veya tohumu sonradan ele geçiren herkes, o kimliğe gönderilmiş ve kayda alınmış her dosyayı açabilir. Sızmış bir kimlik, yeni bir kimlik oluşturmak dışında iptal edilemez veya yenilenemez ve eski dosyalar eski kimlikle okunabilir kalır.
- Algoritmalarda henüz kimsenin bulmadığı zayıflıklar. İki yöntemi aynı anda kullanmak, biri kırılırsa zararı sınırlar (yukarıdaki sınıra takılmayan kimlikler için); ikisinde birden kusur bulunma olasılığını dışlayamaz.

**Kripto biçimi v3'teki yenilikler.** v3; yeni bir dosya biçimi, yeni bir kişi kartı, yeni bir kişi kodu ve kimliği parolayla saklamanın yeni bir yoludur. Her kimliğe ML-KEM-1024 ve ML-DSA-87'yi (NIST'in ML-KEM ve ML-DSA standartlarının en güçlü ayarları) ekler, dosyanın tamamını hem klasik hem kuantum sonrası bir imzayla imzalar, bir dosyanın her parçasını diğer her parçasına bağlar, bir dosyanın kaç kişi için olduğunu ve adının ne kadar uzun olduğunu yalnızca kaba bir aralık olarak gösterir (yalnızca eski bir kartla bilinen alıcıların sayısı yine tam olarak görünür) ve kimliği çok daha güçlü parola ayarlarıyla saklar. Ayrıca her kimliğin X25519 ve Ed25519 anahtarlarını tohumdan, kendilerine ait etiketlerle üretir; bu yüzden her kimliğin DID'si ve kişi kodu bir kez değişir (bölüm 2.3). Önceki bir sürümün oluşturduğu her `.vlt2` dosyası açılmaya devam eder.

**Bu beyaz kitap hakkında.** Bu beyaz kitap, kripto biçimi v3'ü getiren sürüm olan Doughnut Forge 3.0.0'ı anlatır. Doughnut Forge dışarıdan bir güvenlik denetiminden geçmedi: insan kriptograflar tarafından henüz hiçbir denetim yapılmadı. Bölüm 11.7'de anlatılan incelemeleri yapay zekâ inceleyicileri yaptı. Her bölüm sade bir dille kısa bir özetle başlar, ardından tüm teknik ayrıntıları verir ve “Bunun nasıl kontrol edildiği” ile biter: neyin, nasıl test edildiği. Sonda bir terimler sözlüğü vardır. Bu belgede bir dosyayı açmak, uygulamanın Şifreyi çöz işlevinin yaptığı şey demektir.

---

## 1. Tasarım ilkeleri

**Kısaca.** Doughnut Forge tamamen cihazda çalışır, her anahtarı tek bir sırdan üretir ve her yeni dosya ve kişi kartı için uzun süredir kullanılan (“klasik”) bir yöntemle kuantum sonrası bir yöntemi birlikte kullanır. Yayımlanmış, yaygın olarak kullanılan standartlardan kurulmuştur ve düzeni kendi biçimine tam olarak uymayan her dosyayı, kartı veya kimliği reddeder.

1. **Her zaman çevrimdışı.** Uygulama kendi başına hiçbir ağ bağlantısı kurmaz: hesap yok, oturum açma yok, analiz yok, çökme raporu yok, güncelleme kontrolü yok. (Apple, Google ve Microsoft, kullanıcı sistemin kendi ayarlarında izin verdiğinde işletim sistemi aracılığıyla çökme raporları toplayabilir; uygulamanın kendisi hiçbir şey göndermez. Bu raporların okunabilmesi için her iPhone ve iPad derlemesi, uygulamanın kendi işlevlerinin adlarıyla birlikte gelir; bu adlar yalnızca Apple'a, yüklemeyle birlikte gider. 3.0.0 Mac derlemesi bunları içermez.) Anahtarları tutabilecek, kimin kiminle konuştuğunu görebilecek veya bir şeyi teslim etmeye zorlanabilecek bir sunucu yoktur. iPhone, iPad ve Android cihazlarda Doughnut Forge, metin şifreleme ve size gönderilen her şeyi açma dahil, ücretsiz indirilip kullanılabilir. Dosya, fotoğraf ve videoları şifrelemek tek seferlik bir satın alımdır. Satın alımı tamamen App Store veya Google Play yürütür: mağazayla, mağazanın kendi uygulaması ve işletim sistemi konuşur. Uygulama sistemden fiyatı, mağazanın satın alma sayfasını ve satın alımın sahip olunup olunmadığını ister; Android'de satın alımı ayrıca onaylar. iPhone ve iPad'de uygulama yalnızca App Store'un imzaladığı ve StoreKit'in cihazda kontrol ettiği satın alımları sayar. Android'de uygulama, Google Play'den gelen uygulama ortak anahtarını kullanarak cihazdaki her satın alımı Google Play'in imzasına göre kontrol eder. Bunu, dosya şifreleme açılmadan veya satın alım Google Play'e onaylanmadan önce yapar. Bu kontrolden geçemeyen bir satın alım hiç sayılmaz. iPhone, iPad ve Android'de kaydedilen satın alım, cihazın güvenli depolamasında tutulan bir anahtarla mühürlenir. Mühür eşleşmezse dosya şifreleme, mağaza satın alımı onaylayana kadar bekler. Metin şifreleme ve kullanıcıya gönderilen her şeyi açma çalışmaya devam eder. Apple veya Google, her satın alımda olduğu gibi, mağaza hesabının bunu satın aldığını görür; ikisi de dosyaları, anahtarları, kişileri veya kimlikleri görmez ve uygulama ikisine de hiçbir şey göndermez. iPhone ve iPad'de, App Store'un 3.0.0'dan önceki ilk indirmeye ait kontrol edilmiş kaydı da satın alım sayılır. Dosya şifreleme, yalnızca mağazanın kendisi satın alımın iade edildiğini veya artık sahip olunmadığını bildirdiğinde yeniden kilitlenir; mağazaya ulaşılamadığında hiçbir şey değişmez. Metin şifreleme ve kullanıcıya gönderilen her şeyi açma asla kilitlenmez. Mac ve Windows sürümleri ücretli uygulamalardır ve kendi mağazalarından bir kez satın alınır; uygulama içi satın alım yoktur. Bunu gösteren şey platforma göre değişir. Her platformda uygulamanın kendi kodu hiçbir ağ çağrısı içermez ve hiçbir ağ eklentisi kullanmaz; içerik politikası da ekranlarının yalnızca uygulamanın kendi çekirdeğine bağlanmasına izin verir. Android'de yayın derlemeleri ayrıca internet kullanma ve ağ bağlantılarını görüntüleme izinlerini içermez. Bu yüzden uygulamanın her bağlantısını, satın alım kütüphanesininki dahil, Android'in kendisi engeller. Mac, iPhone, iPad ve Windows'ta sistem bağlantıları engellemez (Mac uygulamasının sandbox ayarları giden bağlantılara izin verir); bu yüzden orada bu yalnızca uygulamanın koduna dayanır.
2. **Tek sırdan tek kimlik.** Bir kullanıcının kimliği, tohum adı verilen 256 bitlik tek bir rastgele sırdır. Her özel anahtar ondan üretilir; bu yüzden 24 kurtarma kelimesi her anahtarı, her cihazda geri getirir.
3. **Varsayılan olarak hibrit.** “Hibrit”, iki yöntemin birlikte kullanılması demektir. Her anahtar değişimi (bir alıcının, yalnızca o alıcının, bir dosyanın anahtarını geri almasını sağlayan adım) klasik bir algoritmayla kuantum sonrası bir algoritmayı birlikte kullanır ve her v3 imzası, her türden biriyle olmak üzere iki kez atılır. Bir saldırganın ikisini birden kırması gerekir; v3'ten önceki DID'si paylaşılmış bir kimlik bunun dışındadır: bu sınırı bölüm 8 verir.
4. **Standart parçalar, yeni ilkel yok.** İlkel (primitive), şifreleme algoritması gibi temel bir kriptografik yapı taşıdır. Doughnut Forge; AES-256-GCM, X25519, Ed25519, ML-KEM (FIPS 203), ML-DSA (FIPS 204), SHA-2, HKDF ve Argon2id'yi bakımı süren açık kaynaklı Rust kütüphanelerinden kullanır. Bunları birleştirir; şifreleme algoritması icat etmez.
5. **Her işe bir anahtar.** Her anahtar tek bir amaç için kullanılır ve HKDF'deki kendi etiketiyle diğer bütün anahtarlardan ayrı tutulur (HKDF, tek bir sırrı birkaç bağımsız anahtara dönüştüren standart bir işlevdir).
6. **Tahmin etme, reddet.** Düzeni kendi biçimine tam olarak uymayan bir v3 paketi, v2 kartı veya kimlik reddedilir. (Mühürlü üst veri ve saklanan kimlik JSON'dur: okuyucuları kendi alanlarını zorunlu tutar ve diğer alanları yok sayar; bölüm 4.2 ve 5.2.) Bütün kontrollerden geçilene kadar bir dosyadan hiçbir şey ekranda gösterilmez, adlandırılmaz veya tutulmaz (istisnaları bölüm 4.8 verir).
7. **Önceki sürümlerle oluşturulan dosyalar sonsuza dek açılır.** Uygulamanın bir `.vlt2` dosyasına yazdığı her biçim, v3 dahil, okunabilir kalır. Hiçbir kurtarma kelimesi asla değişmez. v3, anahtarlar için tek bir istisna yapar: X25519 ve Ed25519 anahtarları ve onlarla birlikte DID ile kişi kodu, bir zayıflığı düzeltmek için bir kez değişir (bölüm 8); eski anahtarlara mühürlenmiş dosyalar yine açılır.
8. **Çekirdek her şeyi kendisi kontrol eder.** Uygulamanın Rust ile yazılmış çekirdeği, uygulamanın ekranlarından gelenlere güvenmez. Kilit açılırken saklanan kimliği kendisi okur. Ayrıca her yolu, her anahtarı ve her imzayı kendisi kontrol eder. Kendi oluşturduğu bir kimliği dört anda kaydeder: kimlik oluşturulduğunda (kurtarma kelimesi kontrolünden sonra veya kullanıcı bu kontrolü atladığında), geri yüklendiğinde, kimliğe yeni bir parola verildiğinde veya kimlik kilit açılırken yeniden yazıldığında (bölüm 5.3). Kullanıcı kimliği sildiğinde onu silmek dışında (Kimliği sil; çekirdek buna yalnızca o kimliğin kilidi açıkken izin verir), kaydettiği tek diğer değişiklik saklanan kimlik için yeni bir addır. Ad, saklanan bir kimliğin ekranlardan gelen tek parçasıdır; çekirdek, bir kimlik oluşturulduğunda, geri yüklendiğinde veya yeniden adlandırıldığında adı ad kurallarına göre kontrol eder. Ekranlardan gelen bir kimliği asla kaydetmez ve farklı bir saklanan kimliğin üzerine asla kayıt yapmaz.

<details class="checked">
<summary>Bunun nasıl kontrol edildiği</summary>

Otomatik testler, yayın derlemelerinin internet kullanma ve ağ bağlantılarını görüntüleme izinlerini içermediğini kontrol etmek için Android uygulamasının ayarlarını okur. Satın alım kütüphanesi bu iki izni de eklerdi. Uygulamanın yapılandırmasında belirlenen içerik politikası, ekranlarının yalnızca uygulamanın kendi çekirdeğine bağlanmasına izin verir; hiçbir otomatik test onu okumaz. Otomatik testler, kilit açma komutlarının ekranlardan hiçbir kimlik almadığını ve bunun yerine saklanan kimliği okuduğunu kontrol eder. Başka testler; hiçbir komutun ekranlardan gelen bir kimliği kaydetmediğini, oluşturma adımının tam olarak çekirdeğin oluşturduğu kimliği ve bunu yalnızca kurtarma kelimesi kontrolünden sonra veya kullanıcı bu kontrolü atlamayı seçtikten sonra kaydettiğini, farklı bir saklanan kimliğin üzerine geri yüklemenin reddedildiğini ve hiçbir şey açmadığını, ayrıca oluşturma ve geri yüklemenin, uygulamanın ad kurallarının reddettiği bir adı (iki uçtaki boşluklar, sekmeler ve satır sonları sayılmadan: 64 karakterden uzun, görünür hiçbir şey içermeyen veya bir denetim ya da yön karakteri içeren) herhangi bir anahtar oluşturulmadan veya herhangi bir kurtarma kelimesi kullanılmadan önce reddettiğini kontrol eder. Otomatik testler, dosya şifrelemenin kilitliyken ekranlar ne gönderirse göndersin uygulamanın çekirdeğinde reddedildiğini, metnin asla kilitlenmediğini ve Mac ile Windows'un asla kilitlenmediğini kontrol eder. iPhone ve iPad'de testler, App Store'un 3.0.0'dan önceki ilk indirmeye ait kontrol edilmiş bir kaydının satın alım sayıldığını kontrol eder. Testler ayrıca dosya şifrelemenin yalnızca mağazanın kendi açık yanıtıyla yeniden kilitlendiğini (Android'de yalnızca Google Play yanıt verdiğinde ve satın alım listede olmadığında; asla bir hatada, çevrimdışıyken veya belirsiz bir yanıtta değil) ve bir satın alımın ancak Google Play onu ödenmiş olarak bildirdiğinde onaylandığını kontrol eder. Başka testler, kaydedilen satın alımın ve onun mühürlü kopyasının her zaman birlikte yazıldığını kontrol eder. Bir an için okunamayan bir anahtar hiçbir şeyi asla kilitlemez. Anahtar yoksa veya kaydedilen satın alım uygulamanın dışında değiştirilmişse dosya şifreleme mağazanın yanıtını bekler. Başka testler, her Android satın alımının sayılmadan veya onaylanmadan önce Google Play'in imzasına göre kontrol edildiğini kontrol eder. Bu kontrolden geçemeyen bir satın alım dosya şifrelemeyi asla açmaz ve onu asla yeniden kapatmaz. iPhone ve iPad'de kontrol StoreKit'in kendi kontrolüdür; testler, uygulamanın çekirdeğinin StoreKit'in yanıtını nasıl uyguladığını kapsar, yanıtı okuyan Swift kodunu değil. Diğer ilkelerin her biri, onu anlatan bölümde kontrol edilir.

</details>

---

## 2. Kurtarma kelimelerinden anahtarlar

**Kısaca.** Bir kullanıcının kimliği, 32 rastgele bayttan oluşan tek bir sırdır. 24 kurtarma kelimesi, kelimelerle yazılmış bu aynı sırdır; bu yüzden her anahtarı geri getirir. v3, aynı sırdan üretilen iki yeni anahtar ekler ve artık iki klasik anahtarı, sırrın kendisini anahtar olarak kullanmak yerine, kendilerine ait etiketlerle bu sırdan üretir. Kimsenin yeni bir yedeğe ihtiyacı yoktur. Kimliğin genel adı (DID'si) ve kişi kodu v3'te bir kez değişir.

### 2.1 Tohum

Bir kimlik, kimlik oluşturulurken işletim sisteminin güvenli rastgelelik kaynağından alınan 32 baytlık tek bir tohumdur. 24 kurtarma kelimesi, bu tohumun İngilizce BIP-39 kelime listesiyle (2.048 kelimelik, yayımlanmış standart bir liste) yazılmış hâlidir: kelimeler, BIP-39'un sağlama toplamıyla (checksum) birlikte tohumun kendisini kodlar; bu yüzden kelimelerden geri yükleme tam olarak aynı 32 baytı geri verir.

Tohum asla açık hâlde saklanmaz. Cihazda yalnızca, kullanıcının parolasıyla mühürlenmiş kimlik blob'unun içinde tutulur (bölüm 5). Uygulamanın kilidi açıkken kilitli ve korunan bellekte (libsodium kütüphanesinin sağladığı) tutulur ve uygulama kilitlendiğinde silinir.

### 2.2 Tohumdan neler üretilir

<figure class="diagram">
<svg viewBox="0 0 810 515" role="img" aria-labelledby="keys-title">
<title id="keys-title">Her anahtar tohumdan üretilir ve tohum, 24 kurtarma kelimesinin kendisidir</title>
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
<text x="110" y="35" text-anchor="middle">24 kurtarma kelimesi</text>
<text x="122" y="80" font-size="12" fill="#64748b">BIP-39: aynı 32 bayt</text>
<text x="110" y="125" text-anchor="middle">Tohum (32 bayt)</text>
<text x="122" y="170" font-size="12" fill="#64748b">HKDF, etiket: doughnut-forge v3 x25519 secret</text>
<text x="480" y="181">X25519 anahtar çifti (v3&#39;te değişti)</text>
<text x="122" y="214" font-size="12" fill="#64748b">HKDF, etiket: doughnut-forge v3 ed25519 seed</text>
<text x="480" y="225">Ed25519 imzalama anahtarı (v3&#39;te değişti)</text>
<text x="122" y="258" font-size="12" fill="#64748b">HKDF, etiket: doughnut-forge ml-kem-768 seed</text>
<text x="480" y="269">ML-KEM-768 anahtar çifti</text>
<text x="122" y="302" font-size="12" fill="#64748b">HKDF, etiket: doughnut-forge v3 ml-kem-1024 seed</text>
<text x="480" y="313">ML-KEM-1024 anahtar çifti (v3&#39;te yeni)</text>
<text x="122" y="346" font-size="12" fill="#64748b">HKDF, etiket: doughnut-forge v3 ml-dsa-87 seed</text>
<text x="480" y="357">ML-DSA-87 anahtar çifti (v3&#39;te yeni)</text>
<text x="122" y="390" font-size="12" fill="#64748b">HKDF, etiket: doughnut-forge contact-store v1</text>
<text x="480" y="401">Kişi deposu anahtarı</text>
<text x="122" y="434" font-size="12" fill="#64748b">HKDF, etiket: doughnut-forge contact-store id v1</text>
<text x="480" y="445">Kişi deposu dosya adı</text>
<text x="480" y="491">DID (kimliğin genel adı)</text>
</g></svg>
</figure>

| Anahtar | Nasıl üretilir | Şu sürümden beri | v3'te değişiyor mu? |
|---|---|---|---|
| **X25519 anahtar çifti** | HKDF-SHA256 (tuz yok, tohum, etiket `doughnut-forge v3 x25519 secret`) ile 32 bayt; X25519 sırrı olarak kullanılır (X25519 kütüphanesi, RFC 7748'in dediği gibi onu kırpar (clamp)). v3'ten önce: X25519 sırrı tohumun kendisiydi | **v3** | Değişti |
| **Ed25519 imzalama anahtarı** | HKDF-SHA256 (tuz yok, tohum, etiket `doughnut-forge v3 ed25519 seed`) ile 32 bayt; Ed25519 gizli anahtarı olarak kullanılır (RFC 8032). v3'ten önce: Ed25519 gizli anahtarı tohumun kendisiydi | **v3** | Değişti |
| ML-KEM-768 anahtar çifti | HKDF-SHA256 (tuz yok, tohum, etiket `doughnut-forge ml-kem-768 seed`) ile 64 bayt; FIPS 203 tohumu olarak kullanılır (önce d, sonra z) | ilk sürüm | Hayır |
| DID | `did:forge:z` + 1.218 baytın (0x12 0x01, X25519 açık anahtarı, ML-KEM-768 açık anahtarı) base58 (Bitcoin alfabesi) kodlaması | ilk sürüm | Düzen aynı; v3'te bir kez değişti, çünkü içindeki X25519 açık anahtarı yenisidir |
| Kişi deposu anahtarı | HKDF-SHA256 (tuz yok, tohum, etiket `doughnut-forge contact-store v1`) ile 32 bayt | 0.4.x | Hayır |
| Kişi deposu dosya adı | HKDF-SHA256 çıktısının (tuz yok, tohum, etiket `doughnut-forge contact-store id v1`) 8 baytı | 0.4.x | Hayır |
| **ML-KEM-1024 anahtar çifti** | HKDF-SHA256 (tuz yok, tohum, etiket `doughnut-forge v3 ml-kem-1024 seed`) ile 64 bayt; FIPS 203 tohumu olarak kullanılır (önce d, sonra z) | **v3** | Yeni |
| **ML-DSA-87 anahtar çifti** | HKDF-SHA256 (tuz yok, tohum, etiket `doughnut-forge v3 ml-dsa-87 seed`) ile 32 bayt; FIPS 204 tohumu (ξ) olarak kullanılır | **v3** | Yeni |

DID (decentralised identifier, merkeziyetsiz tanımlayıcı), kimliğin genel adıdır: herkesin tutabileceği ve kullanıcının iki açık anahtarını (X25519 ve ML-KEM-768) adlandıran bir dizedir. Anahtar çifti, gizli tutulan bir özel anahtar ile paylaşılabilen açık anahtarından oluşur.

### 2.3 Bunun anlamı

- **Ne aynı kalır.** ML-KEM-768 anahtarı, kişi deposu anahtarı ve kişi deposu dosya adı, bunlara sahip olan yayımlanmış her sürümün ürettiğiyle bayt bayt aynıdır.
- **v3'ün yayımladığı veya yeni dosyalar için kullandığı hiçbir anahtar tohumun kendisi değildir.** v3'ten önce X25519 sırrı ve Ed25519 gizli anahtarı tohumun kendisiydi. v3'te her anahtar, tohumdan HKDF aracılığıyla kendine ait bir etiketle üretilir. Nedenini bölüm 8 açıklar (“Yayından önce bulunan ve düzeltilen bir zayıflık”).
- **Kimse yeni bir yedek almaz.** Yeni X25519, Ed25519, ML-KEM-1024 ve ML-DSA-87 anahtarları aynı tohumdan, kendilerine ait etiketlerle gelir; bu yüzden insanların zaten sahip olduğu kurtarma kelimeleri bu anahtarları geri yükler.
- **Yeni etiketler bir kez kullanılır.** Her yeni etiket uygulamada tam olarak bir kez geçer ve diğer bütün etiketlerden farklıdır.
- **Sonsuza dek sabit.** Dört yeni etiket, 64 baytlık ML-KEM tohum biçimi ve 32 baytlık ML-DSA tohum biçimi v3 yayımlandıktan sonra değişemez, çünkü bunları değiştirmek her kimliğin anahtarlarını değiştirir.
- **DID'ler ve kişi kodları bir kez değişir.** Bir DID hâlâ yalnızca bir X25519 açık anahtarını ve ML-KEM-768 açık anahtarını, aynı düzende adlandırır. v3'te içindeki X25519 açık anahtarı HKDF ile üretilen yenisidir ve ML-KEM-768 anahtarı değişmemiştir; bu yüzden her kimliğin DID'si ve onunla birlikte kişi kodu v3'te bir kez değişir. v3'teki ilk kilit açmada saklanan kimlik, yeni DID'yi adlandıracak şekilde yeniden yazılır (bölüm 5.3). ML-KEM-1024 ve ML-DSA-87 anahtarları DID'de değil, v2 kişi kartında taşınır (bölüm 6).
- **Eski dosyalar yine açılır.** v3'ten önce oluşturulan dosyalar eski X25519 anahtarına mühürlendi. Uygulama eski anahtarı hâlâ tohumdan (X25519 sırrı olarak kullanılan tohumun kendisi) ve yalnızca bellekte üretir; bunu, o anahtara mühürlenmiş dosyaları (v3'ten önce oluşturulan dosyalar ve hâlâ eski karta sahip kişilerden gelen yeni dosyalar) açmak ve eski DID'yi tanımak için yapar, ardından anahtarı bırakır. Eski anahtar asla yayımlanmaz: asla bir DID'ye, kişi kartına, kişi koduna veya dosyaya konmaz ve uygulama eski DID için kart veya kişi kodu oluşturmayı reddeder.
- **Sınır.** v3'ten önce paylaşılmış bir DID veya kart geri çağrılamaz. Eski DID'si paylaşılmış bir kimlik için düzeltme zayıflığı ortadan kaldırmaz; bunu yalnızca yeni kurtarma kelimeleri (yeni bir kimlik) yapar (bölüm 8).

<details class="checked">
<summary>Bunun nasıl kontrol edildiği</summary>

Önceki sürümlerin oluşturduğu test kimlikleri dondurulmuş dosyalar olarak saklanır ve otomatik testler, değişmeyen her anahtarın hâlâ tam olarak aynı olduğunu ve eski DID'nin hâlâ kimliğin kendi DID'si olarak tanındığını kontrol eder. Yeni X25519 ve Ed25519 açık anahtarları ve yeni DID, ayrı olarak hesaplanmış değerlerle karşılaştırılır; bu değerleri HKDF'yi uygulamanın kodu üzerinden değil, kendisi çalıştıran bir üreteç hesaplar. Başka testler; yayımlanan hiçbir değerin (DID, v2 kartı, kişi kodunun kapsadığı anahtarlar, bir paket) tohumla, yeni sırlarla veya eski açık anahtarlarla 8 baytlık herhangi bir diziyi paylaşmadığını ve uygulamanın kodunun tohumu doğrudan anahtar olarak yalnızca tek bir modülde, v3'ten önce oluşturulanları açan ve tanıyan modülde kullandığını kontrol eder; ayrıca bölüm 8'de anlatılan saldırıyı canlandırır: eski bir DID'den yola çıkan aday tohumlar gerçek tohumu bulur, yeni bir DID'den yola çıkanların ise hiçbiri bulamaz. İki yeni kuantum sonrası anahtar, sabit beklenen değerlere bağlanmıştır. ML-KEM ve ML-DSA'nın ikinci, bağımsız bir gerçeklemesi (yalnızca testlerde kullanılır, uygulamada asla kullanılmaz) yeni anahtarları aynı tohumlardan kendi başına üretir ve aynı anahtarları elde etmek zorundadır. Bir test ayrıca uygulamanın kodunu okuyarak her yeni etiketin tam olarak bir kez kullanıldığını ve diğer bütün etiketlerden farklı olduğunu kontrol eder.

</details>

---

## 3. Algoritmalar ve her birinin neden seçildiği

**Kısaca.** Dosyalar, en yaygın kullanılan modern şifreleme algoritması olan AES-256 ile kilitlenir. Her dosyanın anahtarı iki kez korunur: bir kez uzun süredir güvenilen bir yöntemle, bir kez de gelecekteki kuantum bilgisayarlara dayanacak şekilde tasarlanmış daha yeni bir yöntemle; her dosya da aynı iki şekilde imzalanır. Parolalar, her tahmini zaman ve bellek açısından pahalı kılan bir işlevle esnetilir. Tam adlar aşağıdaki tablodadır.

| İş | Algoritma | Parametreler |
|---|---|---|
| İçeriği, üst veriyi, anahtar yuvalarını, kapanış bloğunu ve kimliği şifreleme | AES-256-GCM | 256 bitlik anahtar, 96 bitlik nonce, 128 bitlik etiket |
| Bir alıcıya anahtar değişimi | X25519 + ML-KEM-1024 (eski bir kartla bilinen kişiler için ML-KEM-768) | ML-KEM-1024: NIST kategori 5 (ML-KEM-768: kategori 3); X25519 klasik olarak yaklaşık 128 bit |
| Dosya ve kart imzaları | Ed25519 + ML-DSA-87, ikisi de zorunlu | ML-DSA-87 için NIST kategori 5 |
| Paroladan anahtara | Argon2id | 256 MiB, 3 geçiş, 1 şerit (yeni kimlikler ve 3.0.0'daki ilk kilit açmadan sonra her kimlik) |
| Anahtar türetme ve etiketleme | HKDF-SHA256 | RFC 5869 |
| Özetler (hash) | SHA-512 (başlık özeti, içerik transkripti), SHA-256 (HKDF içinde, yuva bağlaması, kişi kodları) | |

NIST'in güvenlik kategorileri 1'den 5'e kadar uzanır; kategori 5 en yüksek olanıdır ve güç bakımından AES-256 ile karşılaştırılabilir.

### 3.1 AES-256-GCM

AES-GCM, türünün en yaygın gerçeklenen şifreleme algoritmasıdır, uygulamanın çalıştığı her platformda hızlıdır ve kendi çıktısını kontrol eder: şifrelenmiş her ileti 16 baytlık bir etiket taşır ve şifrelenmiş baytlarda veya onlara bağlanan ek verilerde (ilişkili veri) yapılan herhangi bir değişiklik, şifre çözmenin başarısız olmasına yol açar. 256 bitlik anahtar, AES gibi şifreleme algoritmalarına karşı bilinen en iyi kuantum saldırısı olan Grover aramasını çalıştıran bir kuantum bilgisayara karşı da dahil olmak üzere geniş bir pay bırakır.

AES-GCM'nin bilinen iki zayıf noktası vardır ve v3 ikisini de tasarım gereği kapatır:

- **Tekrarlanan bir nonce ölümcüldür.** Nonce, “bir kez kullanılan sayı”dır: aynı anahtar altında asla tekrarlanmaması gereken bir değer. v3'te sabit bir nonce kullanan her anahtar tam olarak tek bir ileti şifreler (her anahtar yuvası, üst veri ve kapanış bloğu); kimlik blob'u her sarmalamada yeni bir rastgele nonce ve yeni bir tuz kullanır; kişi deposu, tek bir uzun ömürlü anahtar altında her kayıtta yeni bir rastgele 96 bitlik nonce kullanır ve bir kullanıcının yaptığı kayıt sayısında tekrar olasılığı ihmal edilebilir düzeydedir; parça anahtarı ise başa dönmeyi reddeden 64 bitlik bir sayaç kullanır (bölüm 4.6).
- **AES-GCM kendi anahtarına bağlanmaz (commit etmez).** Tek bir şifreli metin, iki farklı anahtarla çözülecek şekilde kurulabilir. v3, dosyanın anahtarına ait bir taahhüdü (commitment) başlıkta, imzalı kısmın içinde saklar ve okuyucu, şifresi çözülen herhangi bir şeye güvenmeden önce bunu kontrol eder (bölüm 4.5).

### 3.2 X25519 + ML-KEM-1024 (ve ML-KEM-768)

Her alıcının dosya anahtarı kopyası aynı anda iki anahtar değişimiyle korunur: X25519 (eliptik eğri Diffie-Hellman; iyi incelenmiş ve yaygın olarak kullanılan) ve ML-KEM (NIST'in FIPS 203'te standartlaştırdığı kafes tabanlı anahtar kapsülleme mekanizması). İki paylaşılan sır, ikisinden biri güvenli kaldığı sürece sonucun gizli kalması için tasarlanmış bir yolla birleştirilir (bölüm 4.4). X25519, genç bir kuantum sonrası algoritmada sonradan bulunacak bir kusura karşı korur; ML-KEM ise X25519'u kırabilecek gelecekteki bir kuantum bilgisayara karşı korur. v3'ten beri bu geçerlidir, çünkü bir kimliğin X25519 anahtarını kırmak yalnızca o anahtarı verir; o anahtar da tohumun kendisi değil, tohumdan HKDF ile üretilmiş bir anahtardır. v3'ten önceki DID'si paylaşılmış bir kimlik için veya başlığı o eski DID'yi adlandıran engine 1 dosyaları için bu geçerli değildir: orada bir kuantum bilgisayar tohumu ve onunla birlikte ML-KEM anahtarlarını geri elde edebilir (bölüm 8, “Yayından önce bulunan ve düzeltilen bir zayıflık”).

v3, her kimlik için **ML-KEM-1024** kullanır (NIST güvenlik kategorisi 5; ABD NSA'nın CNSA 2.0 paketinde adı geçen küme). **ML-KEM-768** (kategori 3) yalnızca tek bir durumda kullanılmaya devam eder: uygulamanın yalnızca eski (v1) bir karttan tanıdığı ve ML-KEM-1024 anahtarına sahip olmadığı bir kişiye gönderim. O kişinin ML-KEM-768 anahtarı DID'sinden gelir. Kişi bir v2 kartı paylaştığında, “Kişi kartını güncelle” eski kişiyi, kişinin adını koruyarak bu kartla değiştirir ve o kişiye gönderilen dosyalar bundan sonra ML-KEM-1024 kullanır. Kart bunun yerine “Kişi ekle” ile ayrı bir kişi olarak eklenirse eski kişi kalır, “Eski kart: yenisini isteyin” olarak işaretlenir ve ona gönderilen dosyalar, eski kişi kaldırılana kadar bu tür yuvayı kullanmaya devam eder. Bu tür bir yuvanın kendine ait bir sınırı vardır: kişinin eski DID'sindeki X25519 anahtarına mühürlenir ve bu anahtar, o kişinin doğrudan kullanılan tohumudur (bölüm 8, “Yayından önce bulunan ve düzeltilen bir zayıflık”). Yeterince büyük bir kuantum bilgisayar veya Curve25519'un klasik yoldan kırılması, eski DID'den o kişinin tohumunu geri elde edip yuvayı açabilir; bu yüzden o yuva için hibrit yapı, gönderen v3 kullansa bile, böyle bir saldırgana karşı hiçbir koruma sağlamaz. Kişiyi yeni kartıyla güncellemek bunu ortadan kaldırmaz: o kişinin eski DID'si eski kartta yer alıyordu, bu yüzden tohumu ve onunla birlikte yeni anahtarları açıkta kalır. Bunu sonraki dosyalar için yalnızca o kişinin yeni bir kimlik oluşturması (yeni kurtarma kelimeleri) ve kartını paylaşması ortadan kaldırır.

### 3.3 Ed25519 + ML-DSA-87

Her v3 dosyası ve her v2 kişi kartı aynı ileti üzerinde iki imza taşır: Ed25519 (RFC 8032) ve ML-DSA-87 (FIPS 204, NIST kategori 5, CNSA 2.0 kümesi). ML-DSA-87, HashML-DSA olarak değil, saf ML-DSA olarak (bağlam dizesiyle birlikte FIPS 204 dış arayüzü) kullanılır. İkisinin de geçmesi gerekir; biri başarısız olursa dosya veya kart reddedilir. Bu yüzden bir sahtecinin hem klasik hem de kuantum sonrası bir şemayı kırması gerekir, aynı sınırla: v3'ten önceki DID'si paylaşılmış bir kimlik için, tohumu geri elde eden bir kuantum bilgisayar iki imzalama anahtarını da elde etmiş olur (bölüm 8).

- Ed25519 imzaları katı modda kontrol edilir; bu mod, standart dışı biçimde yazılmış imzaları ve küçük mertebeli açık anahtarları (bir imzanın birden fazla ileti için geçmesine yol açabilen zayıf anahtarlar) reddeder.
- ML-DSA-87, her kullanım için kendine ait bir bağlam dizesiyle imzalar ve kontrol eder (`doughnut-forge v3 package`, `doughnut-forge card v2`); böylece bir amaç için atılmış bir imza başka bir amaç için yeniden kullanılamaz.

### 3.4 Korumalı (hedged) ML-DSA imzalama

ML-DSA belirlenimci olarak ya da her imzaya 32 yeni rastgele bayt katarak “hedged” (korumalı) biçimde imzalayabilir. v3 her zaman korumalı imzalar; rastgele baytlar asla bir kütüphanenin kendi üretecinden değil, uygulamanın tek rastgelelik kaynağından alınır (bölüm 10). Korumalı imzalama FIPS 204'ün varsayılanıdır ve imzalamaya yönelik hata ve yan kanal saldırılarını zorlaştırır. Ed25519 imzalama, RFC 8032'nin tanımladığı gibi belirlenimcidir.

### 3.5 Argon2id

Kimliği koruyan parola, Parola Özetleme Yarışması'nı (Password Hashing Competition) kazanan, bellek açısından zorlu (memory-hard) işlev Argon2'nin önerilen türü Argon2id (RFC 9106) ile esnetilir. Bellek açısından zorlu, her parola tahmininin büyük bir bellek bloğu gerektirmesi demektir; bu da özel donanımın ne kadar daha hızlı tahmin yapabileceğini sınırlar. Yeni kimlikler ve 3.0.0'daki ilk kilit açmadan sonra her kimlik, yeni bir 16 baytlık tuzla (aynı parola için bile saklanan her kimliğin anahtarını farklı kılan rastgele bir değer) ve 32 baytlık bir çıktıyla **256 MiB bellek, 3 geçiş ve 1 şerit** kullanır (bölüm 5). Ayar, hız yerine güç gözetilerek seçildi ve Mac'te, Android öykünücüsünde, bir Pixel 6a'da ve iOS Simulator'da ölçüldü (bölüm 9.6).

### 3.6 SHA-256, SHA-512 ve HKDF

Özet (hash) işlevi herhangi bir girdiyi kısa, sabit uzunlukta bir parmak izine dönüştürür; girdinin herhangi bir baytını değiştirmek parmak izini tamamen değiştirir.

- **HKDF-SHA256** tek bir sırrı, her biri kendi etiketine bağlı birkaç bağımsız anahtara dönüştürür. v3 bunu yeni kimlik anahtarları, dosyanın alt anahtarları, taahhüt ve her yuvanın sarmalama anahtarı için kullanır.
- **SHA-512**, başlığın tamamının (`H_hdr`) ve şifrelenmiş parçalar akışının (transkript `T`) özetini alır; imzalar bu özetleri kapsar. 64 baytlık çıktısı geniş bir çakışma payı verir.
- **SHA-256**, yuva bağlaması içinde alıcının ML-KEM açık anahtarının ve şifreli metninin özetini alır ve kişi kodlarını üretir.

### 3.7 Kütüphaneler üzerine bir not

Kuantum sonrası kod, RustCrypto `ml-kem` ve `ml-dsa` kütüphanelerinden gelir. İkisi de gençtir: hiçbiri 1.0 sürümüne ulaşmadı (`ml-kem` 0.3.x, `ml-dsa` 0.1.x). Bu nedenle ikisi de her test platformunda NIST'in kendi test verilerine ve ikinci, bağımsız bir gerçeklemeye (libcrux) karşı kontrol edilir (bölüm 11). libcrux yalnızca testlerde kullanılır ve uygulamayla birlikte asla dağıtılmaz.

<details class="checked">
<summary>Bunun nasıl kontrol edildiği</summary>

ML-KEM-768, ML-KEM-1024 ve ML-DSA-87, NIST'in yayımladığı test verilerine karşı kontrol edilir: anahtar üretimi, kapsülleme ve kapsül açma, imzalama ve imza kontrolü NIST'in tam yanıtlarını vermek zorundadır. Ayrıca ikinci, bağımsız bir gerçekleme olan libcrux ile çapraz kontrol edilirler: 3 sabit ve 200 yeni rastgele tohum için ikisi de aynı anahtarları, şifreli metinleri, paylaşılan sırları ve imzaları vermek zorundadır ve her biri diğerinin çıktısını kabul etmelidir. Otomatik testler; sıradan bir kontrolün her ileti için kabul edeceği zayıf (küçük mertebeli) bir açık anahtarla atılmış bir Ed25519 imzasının reddedildiğini, bağlam dizesi olmadan atılmış bir ML-DSA-87 imzasının reddedildiğini ve aynı iletinin iki imzasının farklı olduğunu (çünkü imzalama korumalıdır), ama ikisinin de geçtiğini kontrol eder.

</details>

---

## 4. v3 dosya biçimi

**Kısaca.** Bir v3 dosyası dört kısımdan oluşur: kısa bir açılış, dosya anahtarının kilitli kopyalarını tutan bir başlık, parçalar hâlinde şifrelenmiş içerik ve imzaları taşıyan bir kapanış bloğu. Her kısım diğer her kısma bağlıdır; bu yüzden dosyanın hiçbir parçası, dosya reddedilmeden değiştirilemez, taşınamaz, çıkarılamaz veya başka bir dosyadan ödünç alınamaz. Başlık dolgulanır; böylece dosyanın kaç kişi için olduğunu ve adının ne kadar uzun olduğunu yalnızca kaba bir aralık olarak gösterir. Bir istisna: yalnızca eski bir kartla bilinen alıcıların sayısı tam olarak görünür (bölüm 4.3).

Bir v3 dosyası (aşağıda paket olarak anılır) tek bir dosyadır ya da bir not için aynı baytların metin hâlidir: kendi satırında, `-----BEGIN FORGE ENCLAVE-----` ile `-----END FORGE ENCLAVE-----` arasında, dolgulu standart Base64 (RFC 4648). İçindeki yük; dosyanın ham baytları, tar arşivi olarak paketlenmiş bir klasör veya bir notun UTF-8 metnidir (bölüm 4.6). Paket, `VLT2` sihirli değerini (dosya türünü belirten dört bayt) ve `.vlt2` uzantısını korur; böylece her platformdaki dosya kayıtları olduğu gibi kalır. Giriş bölümünde ise “engine 3” yazar.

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

Tamsayılar, BE (big-endian) olarak işaretlenmedikçe little-endian'dır. `||` birleştirme anlamına gelir.

### 4.1 Kısım A: giriş bölümü (12 bayt)

| Konum | Boyut | Alan | Değer |
|---|---|---|---|
| 0 | 4 | magic | `VLT2` |
| 4 | 2 | engine | 3 |
| 6 | 2 | suite | 1 |
| 8 | 4 | header_len | Kısım B'nin uzunluğu, en fazla 10 MiB |

**Suite 1** şunlardan oluşur: X25519 + ML-KEM-1024 (kind 2) veya X25519 + ML-KEM-768 (kind 1) anahtar yuvaları, AES-256-GCM, HKDF-SHA256, SHA-512 başlık özeti ve transkripti ve Ed25519 + ML-DSA-87 imzaları. Okuyucu yalnızca bildiği suite'leri kabul eder (bugün suite 1) ve diğer her suite'i, herhangi bir anahtarı denemeden önce, “Daha yeni bir sürümle oluşturulmuş” olarak bildirir. Daha sonraki bir suite (örneğin yedek bir anahtar değişimi), yeni bir engine sürümü gerekmeden eklenebilir.

### 4.2 Kısım B: başlık

| Boyut | Alan | Notlar |
|---|---|---|
| 32 | file_salt | yeni ve rastgele; aşağıdaki her HKDF için tuz |
| 2 | slot_count | dolgulu bir sayı (bölüm 4.3), 4 ile 1.024 arası |
| slot_count × 1.169 veya 1.649 | slots | karıştırılmış; bkz. 4.4 |
| 32 | commitment | HKDF(paket anahtarı, file_salt, `doughnut-forge v3 commit`) |
| 4 | meta_len | meta_ct'nin uzunluğu (dolgulu üst veri + 16 baytlık etiket) |
| meta_len | meta_ct | AES-256-GCM(K_meta, 12 sıfır bayttan oluşan nonce, dolgulu üst veri): şifreli metin \|\| 16 baytlık etiket |

Üst veri; ilişkili veri olarak Kısım A'nın tamamı ve Kısım B'nin taahhüt dahil o noktaya kadarki bölümüyle mühürlenir; bu yüzden değiştirilmiş bir tuz, yuva, sayı veya taahhüt, üst verinin açılamamasına yol açar.

Üst verinin kendisi, şu alanlara sahip küçük bir UTF-8 JSON nesnesidir:

| Alan | Değer |
|---|---|
| `real_name` | özgün ad (dize) |
| `original_extension` | uzantısı (dize) veya `null` |
| `mime_type` | sabit bir medya türü (dize): dosya için `application/octet-stream`, klasör için `application/x-tar`, not için `text/plain` |
| `lucide_icon` | bir simge adı (dize) |
| `payload_type` | `"text"` (not), `"file"` veya `"directory"` (klasör) |

Okuyucu bu alanları zorunlu tutar (`original_extension` `null` olabilir veya hiç yer almayabilir) ve diğerlerini yok sayar; anahtarların sırası ve boşluklar önemli değildir. Saklanan bir ID yoktur: uygulamanın çalışırken kullandığı ilerleme ID'si, yalnızca bellekte tutulan ayrı bir rastgele değerdir.

### 4.3 Dolgu: yuva sayısı ve üst veri

Dolgu olmasaydı başlık, bir paketi kaç kişinin açabileceğini ve dosya adının kabaca ne kadar uzun olduğunu gösterirdi. v3 ikisini de sabit basamakların arkasına gizler.

**Yuva sayısı.** Yuva sayısı 4, 8, 16, 32 veya 64'e, ardından 64'ün bir sonraki katına yukarı yuvarlanır; en fazla 1.024'tür. Fazladan yuvalar sahte yuvalardır (dummy): aynı kodla, yeni rastgelelikten üretilmiş ve kullanılıp atılan bir ML-KEM-1024 ve X25519 anahtar çiftine mühürlenmiş, her biri 32 rastgele baytı sarmalayan kind 2 yuvaları. Gerçek kind 2 yuvalarıyla aynı boyuttadırlar ve onlara benzeyecek şekilde tasarlanmışlardır. Yazıcı ardından gerçek ve sahte yuvaları, sonucu yanlı kılacak çekilişleri reddeden bir Fisher-Yates karıştırmasıyla karıştırır; böylece her sıralama eşit olasılıklıdır ve bir yuvanın konumu hiçbir şey söylemez. Okuyucu yuvaları, biri açılana kadar sırayla dener; sahte bir yuva asla açılmaz. Okuyucu, dolgulu sayılardan biri olmayan bir yuva sayısını reddeder.

**Üst veri.** Üst veri JSON'unun ardından bir 0x80 baytı ve sıfır baytları gelir; bu dolgu, 512, 1.024, 2.048, ... bayttan sığan en küçüğüne kadar sürer (en fazla 8 MiB). Okuyucu başka her dolguyu reddeder.

Dolgunun gizlemedikleri: yuva türü baytı açıktadır ve sahte yuvalar her zaman kind 2'dir; bu yüzden kind 1 yuvalarının sayısı, yalnızca eski bir kartla bilinen alıcıların sayısını tam olarak gösterir (kim olduklarını değil). Bkz. bölüm 8.3.

### 4.4 Anahtar yuvaları

Her alıcı ve gönderen, kendisi için sarmalanmış paket anahtarını (DEK, data encryption key, yani veri şifreleme anahtarı olarak da anılır: 32 rastgele bayt) tutan bir yuva alır. İki kez listelenen bir kişi tek bir yuva alır.

| Boyut | Alan |
|---|---|
| 1 | kind: 1 = X25519 + ML-KEM-768; 2 = X25519 + ML-KEM-1024 |
| 32 | geçici X25519 açık anahtarı (her yuva için yeni) |
| 1.088 (kind 1) veya 1.568 (kind 2) | ML-KEM şifreli metni |
| 48 | sarmalanmış paket anahtarı: 32 bayt + 16 baytlık etiket |

Bir yuva 1.169 bayt (kind 1) veya 1.649 bayttır (kind 2). Gönderenin kendi yuvası her zaman kind 2'dir. Kind 1 yalnızca uygulamanın eski (v1) bir karttan tanıdığı bir kişi için kullanılır ve o kişinin eski DID'sindeki X25519 ve ML-KEM-768 anahtarlarına mühürlenir; o eski DID'ye sahip birinin bir kuantum bilgisayarla veya Curve25519'u klasik yoldan kırarak yapacağı saldırıya karşı hiçbir koruma sağlamaz (bölüm 3.2). “Geçici” (ephemeral), bu tek kullanım için yeni üretilip ardından atılan demektir.

**Birleştirici.** Her yuva için:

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

`kind`, hem info'da hem AAD'de tek bir bayttır. AAD'deki `"VLT2" || engine || suite`, giriş bölümünü açan 8 baytın aynısıdır (bölüm 4.1).

- Tasarım, X-Wing'i ve IETF'nin genel hibrit birleştiricisini örnek alır, ama ikisinden biri değildir (kendi birleştiricisi HKDF-SHA256 olduğundan onların ispatları doğrudan geçerli olmaz): sarmalama anahtarı iki paylaşılan sırra da bağlıdır ve iki X25519 açık anahtarına, ML-KEM açık anahtarına ve onun şifreli metnine bağlanmıştır; bu yüzden X25519 veya ML-KEM'den biri güvenli kaldığı sürece gizli kalacak şekilde tasarlanmıştır.
- Tamamı sıfır olan (düşük mertebeli) bir X25519 sonucu, hem mühürlerken hem açarken reddedilir.
- Alıcının ML-KEM açık anahtarı, ona herhangi bir şey mühürlenmeden önce FIPS 203'ün girdi kontrolünden geçmek zorundadır.
- Sabit sıfır nonce burada güvenlidir, çünkü her sarmalama anahtarı tam olarak tek bir ileti şifreler.
- HKDF'deki ve ilişkili verideki dosya tuzu, yuvayı bu pakete bağlar: başka bir pakete kopyalanan bir yuva açılmaz.

### 4.5 Paket anahtarları ve anahtar taahhüdü

Paket anahtarının kendisi hiçbir şeyi şifrelemez. Ondan, her biri HKDF-SHA256 (tuz = file_salt, girdi = paket anahtarı) ve kendi etiketiyle dört değer üretilir:

| Etiket | Boyut | Kullanım |
|---|---|---|
| `doughnut-forge v3 commit` | 32 | anahtar taahhüdü, başlıkta saklanır |
| `doughnut-forge v3 meta` | 32 | K_meta: üst veriyi mühürler (tek ileti, sıfır nonce) |
| `doughnut-forge v3 chunk` | 32 | K_chunk: her parçayı mühürler (sayaç nonce'ları) |
| `doughnut-forge v3 trailer` | 32 | K_trailer: imzalayan bloğunu mühürler (tek ileti, sıfır nonce) |

**Neden bir taahhüt.** Aksi hâlde bir gönderen, yuvaları farklı alıcılara farklı paket anahtarları veren tek bir paket kurabilir; böylece her alıcı aynı imzalar altında farklı içerik görür. Okuyucu, saklanan taahhüdü açtığı anahtardan kendisinin hesapladığı taahhütle, başka herhangi bir şeyi açmadan önce, sabit zamanda karşılaştırır (baytlar ne olursa olsun aynı süreyi alır, böylece zamanlama hiçbir şey ele vermez); uyuşmazlık paketin reddedilmesine yol açar. Taahhüt, özeti alınan ve imzalanan başlığın içindedir.

Anahtar yuvalarındaki paket anahtarının kilitli kopyaları dışında, taahhüt başlıkta doğrudan paket anahtarından hesaplanan tek değerdir. Saklanması güvenlidir: HKDF tek yönlüdür, etiketi onu aynı paket anahtarından üretilen her anahtardan ayrı tutar ve paket anahtarı her paket için yenidir. Bir test, saklanan baytların paket anahtarıyla veya ondan üretilen üç alt anahtardan herhangi biriyle 8 baytlık hiçbir diziyi paylaşmadığını kontrol eder (bölüm 11.6).

### 4.6 Kısım C: parçalar

Yük şunlardan biridir: bir dosyanın ham baytları; her dosyanın göreli yolu, boyutu, son değiştirilme zamanı ve izinleriyle, Mac, iPhone, iPad ve Android'de ayrıca sayısal kullanıcı ve grup ID'leriyle (Windows'ta sıfır) birlikte tar arşivi (GNU biçimi) olarak paketlenmiş bir klasör; ya da bir notun UTF-8 metni. Yük Zstandard ile sıkıştırılır (okuyucu geçerli her Zstandard akışını kabul eder; yazıcı −3 düzeyini çok iş parçacıklı olarak kullanır), sonra en fazla 1 MiB'lik parçalara bölünür. Sıkıştırma şifrelemeden önce gelir, çünkü şifrelenmiş veri rastgele görünür ve sonradan sıkıştırılamaz; bunun bir gözlemcinin gördüğü boyut için ne anlama geldiği, bölüm 8.2'deki üst veri uyarısında yer alır.

| Boyut | Alan |
|---|---|
| 1 | flag: 0x01 = devamı var, 0x02 = son |
| 4 | len: şifreli metin uzunluğu, en fazla 1 MiB |
| len | şifreli metin |
| 16 | GCM etiketi |

```
H_hdr   = SHA-512(Part A || Part B)
nonce_i = 4 zero bytes || i (u64 BE)
AAD_i   = H_hdr || i (u64 BE) || flag || len (u32, as on the wire)
T       = SHA-512 over every chunk's bytes (flag || len || ciphertext || tag), in order
```

`i` 0'dan başlayarak sayar. `chunk_count` (bölüm 4.7), son parça dahil parça sayısıdır. Yazıcı, sonuncusu dışındaki her parçayı tam olarak 1 MiB sıkıştırılmış veriyle doldurur; sonuncusu kalanı tutar ve boş olabilir (sıkıştırılmış veri 1 MiB'nin tam katı olduğunda). Okuyucu 1 MiB'ye kadar her uzunluğu kabul eder.

- Parçanın sıra numarası, son işareti (flag) ve uzunluğu, her parçanın kontrolünün içindedir ve her parça tam olarak bu başlığa bağlıdır. Sırası değiştirilmiş bir parça, son olarak yeniden işaretlenmiş bir parça, değiştirilmiş bir uzunluk veya başka bir paketten taşınmış bir parça açılmaz.
- Sıra numarası, kontrollü artırılan 64 bitlik bir sayaçtır: bir nonce'u yeniden kullanmak yerine başa dönmeyi reddeder.
- Son parça her zaman son işaretini taşır (boş olabilir). Okuyucu; başka her işaret değerini, son parçadan sonra gelen bir parçayı, 1 MiB'yi aşan bir uzunluğu (onu okumadan önce) ve son parçasından önce biten bir paketi reddeder. Bu yüzden herhangi bir parça sınırında kesilmiş bir paket reddedilir.

### 4.7 Kısım D: kapanış bloğu ve imzalar (7.331 bayt)

```
M        = "doughnut-forge v3 package" || 0x00 || H_hdr || T || chunk_count (u64 BE)
ed_sig   = Ed25519.Sign(sender's Ed25519 key, M)
dsa_sig  = ML-DSA-87.Sign(sender's ML-DSA-87 key, M, context "doughnut-forge v3 package", hedged)
block    = Ed25519 public key (32) || ML-DSA-87 public key (2,592)
           || ed_sig (64) || dsa_sig (4,627)                                  = 7,315 bytes
trailer  = AES-256-GCM(K_trailer, 12 zero bytes, block,
                       AAD = H_hdr || T || chunk_count (u64 BE))              = 7,331 bytes
```

- **İmzalar içeriği kapsar.** M; başlık özetini (dolayısıyla her yuvayı, taahhüdü ve mühürlü üst veriyi), her parçanın transkriptini ve parça sayısını içerir. Her alıcı paket anahtarını bilir, bu yüzden bir alıcı parçaları yeniden oluşturabilir; ama gönderenin özel anahtarları olmadan geçen imzalar üretemez. (Engine 2'de imza yalnızca başlığı kapsıyordu.)
- **İki imzanın da geçmesi gerekir.** Ed25519 katı modda, ML-DSA-87 kendi bağlamıyla kontrol edilir.
- **Kimin imzaladığını yalnızca alıcılar görür.** İmzalayan bloğu, paket anahtarından üretilen bir anahtarla mühürlenir; bu yüzden gönderenin açık anahtarları, paketi açamayan herkesten gizlidir.
- **Kapanış bloğundan sonra hiçbir şey gelemez.** Ondan sonraki herhangi bir bayt, paketin reddedilmesine yol açar.

### 4.8 Okuyucunun kontrol sırası

<figure class="diagram">
<svg viewBox="0 0 900 586" role="img" aria-labelledby="reader-title">
<title id="reader-title">Uygulamanın bir v3 dosyasından bir şey tutmadan önce dosyayı kontrol ettiği sıra</title>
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
<text x="200" y="37">1. Sihirli değer ve engine okunur</text>
<text x="200" y="95">2. Suite biliniyor mu? Başlık en çok 10 MiB mi?</text>
<text x="200" y="145">3. Başlık tam bölünür: dolgulu yuva sayısı, tam yuva uzunlukları,</text>
<text x="200" y="161">üst veri header_len&#39;de biter</text>
<text x="200" y="211">4. Yuvalar, biri açılana kadar kullanıcının kimliğiyle denenir</text>
<text x="200" y="269">5. Anahtar taahhüdü sabit zamanda kontrol edilir</text>
<text x="200" y="327">6. Alt anahtarlar üretilir; üst veri açılır; dolgu kontrol edilir</text>
<text x="200" y="385">7. Her parça, henüz son adı verilmemiş geçici bir çıktıya açılır</text>
<text x="200" y="435">8. Şart: son parça, 7.331 baytlık kapanış bloğu,</text>
<text x="200" y="451">ardından dosyanın sonu</text>
<text x="200" y="501">9. Kapanış bloğu açılır; iki imza da geçmelidir</text>
<text x="200" y="559">10. Çıktıya ancak şimdi ad verilir, sonra gönderen gösterimi seçilir</text>
<text x="10" y="62" font-size="12" fill="#64748b">bilinmeyen suite</text>
<text x="20" y="87">Daha yeni bir</text>
<text x="20" y="103">sürümle oluşturulmuş</text>
<text x="10" y="178" font-size="12" fill="#64748b">hiçbir yuva açılmadı</text>
<text x="20" y="203">Bu dosya</text>
<text x="20" y="219">açılamadı</text>
<text x="720" y="270" font-size="12" fill="#64748b">herhangi bir hata</text>
<text x="730" y="302">Reddedildi: geçici</text>
<text x="730" y="320">çıktı kaldırıldı,</text>
<text x="730" y="338">hiçbir şey tutulmadı</text>
</g></svg>
</figure>

1. Sihirli değer ve engine okunur; engine 3, v3 okuyucusuna verilir.
2. Suite'in bilindiği (aksi hâlde “Daha yeni bir sürümle oluşturulmuş”) ve header_len'in en fazla 10 MiB olduğu kontrol edilir.
3. Başlığın tamamı okunur ve tam olarak bölünür: yuva sayısı dolgulu bir sayı olmalıdır; her yuvanın türü 1 veya 2, uzunluğu tam olmalıdır; mühürlü üst veri tam olarak header_len'de bitmelidir.
4. Yuvalar sırayla kullanıcının kimliğiyle denenir: önce kimliğin v3 X25519 anahtarıyla, sonra v3 öncesindeki anahtarıyla (yalnızca bellekte) ve açılan ilk yuvada durulur. O yuva paket anahtarını verir; hiçbiri açılmazsa paket reddedilir (“Bu dosya açılamadı”).
5. Anahtar taahhüdü sabit zamanda kontrol edilir. Uyuşmazlık, paketin reddedilmesine yol açar.
6. Alt anahtarlar üretilir. Üst veri ilişkili verisiyle açılır; dolgusu tam olarak kontrol edilir.
7. Parçalar, her birinin işareti, uzunluğu ve etiketi kontrol edilerek **geçici** bir çıktıya akıtılır: Mac ve Windows'ta hedef klasörde `.forge-partial-…` adlı bir dosya veya klasör (Mac'te baştaki nokta nedeniyle gizli; Windows Gezgini'nde açma sürerken görünür), iPhone, iPad ve Android'de ise uygulamanın kendi özel klasöründeki geçici bir dosya veya klasör; uygulama bu klasörü göstermez ve adlandırmaz. Bir not ise bunun yerine bellekte açılır.
8. Yükten sonra kalan parçalar okunur ve kontrol edilir; son parça şart koşulur; 7.331 baytlık kapanış bloğu okunur; dosyanın sonu şart koşulur.
9. Kapanış bloğu açılır ve iki imza da kontrol edilir.
10. Çıktıya ancak şimdi adı verilir (veya notun metni döndürülür), ardından gönderenin nasıl gösterileceğine karar verilir (bölüm 7).

Herhangi bir adımdaki herhangi bir hata geçici çıktıyı kaldırır; hiçbir şey tutulmaz. Bilerek seçilmiş tek istisna, kullanıcının açılmasını yarıda durdurduğu bir klasördür (bölüm 7.4). Mac veya Windows'ta bir dosya açılırken uygulamadan normal şekilde çıkmak da geçici çıktıyı kaldırır. iPhone, iPad ve Android'de uygulamayı uygulama değiştiriciden kapatmak veya sistemin onu arka planda sonlandırması, uygulamayı hemen sonlandırır; geçici çıktı bu durumda, uygulama bir sonraki başlatılışına kadar uygulamanın kendi özel klasöründe kalır ve o başlatılışta klasör boşaltılır.

Mac ve Windows'ta, açma sırasında uygulamanın kendisi durdurulursa (bir çökme veya zorla kapatma), hedef klasörde `.forge-partial-…` adlı geçici bir dosya veya klasör (Mac'te gizli, Windows'ta görünür) kalabilir; bu öğe, imzalar kontrol edilmeden önce şifresi zaten çözülmüş kısmı tutar. Uygulama, geçici çıktıyı oluşturmadan önce, kendi veri klasörüne onun küçük bir kaydını yazar: hedef klasör, geçici ad, bunun bir dosya mı yoksa klasör mü olduğu ve Mac'te sistemin o klasöre verdiği erişim. Kayıt hiçbir sır tutmaz, açılan şeyin adını da tutmaz; kayıt yazılamazsa hiçbir şey açılmaz. İş herhangi bir şekilde bittiğinde veya uygulamadan normal şekilde çıkıldığında, kayıt da geçici çıktıyla birlikte gider. Bir sonraki başlatılışta uygulama, arka planda ve kimliğin kilidinin açılmasını beklemeden, sona ermiş önceki bir çalışmanın kaydettiği her geçici çıktıyı, ardından onun kaydını kaldırır; yeni işler yalnızca kendi çalışmalarının klasörüne kayıt yazar, bu yüzden bu temizlik onlara asla dokunmaz. Uygulama yalnızca bir kaydın adlandırdığı öğeyi, kaydedilmiş klasörün içinde ve asla bir bağlantı üzerinden olmamak üzere kaldırır; kaydı olmayan bir `.forge-partial-…` öğesine (örneğin eski bir sürümden kalmış olana) dokunulmaz. Klasöre erişilemezse (çıkarılmış bir sürücü, reddedilen erişim) veya öğe kaldırılamazsa kayıt tutulur ve her başlatılışta yeniden denenir; Mac ve Windows'ta da öğe gidene kadar her başlatılışta, başlangıç temizliği bittikten sonraki bir kilit açmanın ardından, öğenin hangi klasörde olduğu kullanıcıya söylenir; bu ileti kapatılamaz. Şifreleme de geçici çıktısını aynı şekilde kaydeder; bu çıktı yalnızca şifrelenmiş baytlar tutar, bu yüzden iletisiz olarak kaldırılır veya bir sonraki başlatılışta yeniden denenir ve asla gösterilmez. iPhone, iPad ve Android'de geçici çıktı, uygulamanın her başlatılışında boşalttığı kendi özel klasöründedir.

Bir paketin sıkıştırması açıldığında kendi boyutundan çok daha büyük olabilir; bu yüzden açma işlemi paketi değil, cihazın kendisini izler. Uygulama bir dosyayı yazarken ve bir klasörün içindeki her dosyadan önce (tam boyutuyla, en az bir disk bloğu olarak sayılır) yazdığı yerdeki boş alanı kontrol eder; boş alan 500 MiB'nin veya birimin %5'inin (hangisi küçükse) altına inmeden önce “Yeterli alan yok” ile durur ve o paket için yazdığı her şeyi kaldırır. Bir not bellekte açılır: yeni biçimde, notun herhangi bir kısmının sıkıştırması açılmadan önce kapanış bloğu ve iki imza kontrol edilir; her biçimde ise uygulama, sıkıştırması açılan not büyüdükçe boş belleği kontrol eder ve not ile ekranda gösterilen kopyası 256 MiB'den az bellek bırakmadan önce (iPhone ve iPad'de, iOS'un uygulamaya izin verdiği bellekten) “Yeterli bellek yok” ile durur; notun içinde büyüdüğü bellek silinir. Boş alan en fazla 64 MiB yazıldıktan sonra yeniden okunur; bu yüzden pay yaklaşık bu kadarlık bir sapmayla korunur ve aynı anda diski dolduran başka bir uygulamayı kapsamaz; boş alanını veya belleğini bildiremeyen bir cihazda hiçbir şey reddedilmez. Bu paylar her paket için aynıdır ve yalnızca cihaza bağlıdır: bir dosyanın, klasörün veya notun boyutunda bir sınır yoktur ve her boyuttan biri, ona yetecek yeri olan bir cihazda açılır.

<details class="checked">
<summary>Bunun nasıl kontrol edildiği</summary>

Otomatik testler, bir paketin düzenini bu anlatıma karşı bayt bayt kontrol eder; dolgu kurallarını, sahte yuvaları ve karıştırmayı da kontrol eder (üç öğenin 60.000 karıştırmasında olası altı sıralamanın her biri, dar bir pay içinde eşit sıklıkta çıkmalıdır). Aynı dosyadan mühürlenen iki paket, düzenleri dışında hiçbir şeyi paylaşmamalıdır.

Başka otomatik testler paketlere bilerek zarar verir ve zarar görmüş her paketin hiçbir şey tutulmadan reddedilmesini şart koşar: paketleri her parça sınırında, bir parçanın içinde, kapanış bloğunda ve bir bayt eksik olacak şekilde keser; sona bir bayt ekler; her parçanın işaretinin diğer her değerini dener; tuzda, her yuvada, taahhütte, üst veride, her parçanın uzunluğunda, içeriğinde ve etiketinde ve kapanış bloğunda tek tek baytları değiştirir; parçaların sırasını değiştirir; başka bir paketten bir parça veya yuva taşır; bilinmeyen bir suite ve özel olarak hazırlanmış uzunluklar verir ve dolgulu bir sayı olmayan bir yuva sayısı kullanır. Bu testler ayrıca ikinci bir anahtar katar (farklı yuvaların farklı anahtarlar verdiği şekilde kurulmuş bir paket), bir alıcının içeriği gönderenin imzaları altında yeniden oluşturmasına izin verir ve zayıf bir X25519 anahtarı uydurur. Bu tür her paket reddedilir. Başa dönmeyi reddeden sayaç ve aşırı uzun bir parçanın okunmadan önce reddedilmesi için ayrı testler vardır; bir test de uygulamanın kodunu okuyarak taahhüdün sıradan bir karşılaştırmayla asla değil, sabit zamanlı bir kütüphane işleviyle karşılaştırıldığını kontrol eder.

</details>

---

## 5. Kimlik koruması: kimlik blob'u v2

**Kısaca.** Cihazda kimliğin sırrı yalnızca şifrelenmiş hâlde, kullanıcının parolasından üretilen bir anahtarla kilitli olarak saklanır. v3, her parola tahminini çok daha pahalı hâle getirir ve bu ayarları kimlikle birlikte saklar; böylece ayarlar daha sonra yeniden yükseltilebilir. Mevcut kimlikler, bir sonraki kilit açmada, yeni bir adım olmadan yükseltilir.

Kimlik, uygulamanın ayar dosyasında (`.forge-settings.dat`) bir blob olarak saklanır: kullanıcının parolasından üretilen bir anahtarla AES-256-GCM kullanılarak mühürlenmiş tohum. DID ve görünen ad, açık hâlde blob'un yanında durur. Hiçbir özel anahtar veya parola açık hâlde saklanmaz.

### 5.1 Sürüm 1 (önceki her yayın)

Argon2id, 19 MiB (19.456 KiB), 2 geçiş, 1 şerit; rastgele 16 baytlık bir tuz; rastgele 12 baytlık bir nonce; ilişkili veri yok. Ayarlar kodda sabittir ve blob'da saklanmaz; bu yüzden asla yükseltilemezdi.

### 5.2 Sürüm 2 (v3)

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

- Kimlik, `.forge-settings.dat` dosyasının `master_identity` anahtarı altında; `did`, görünen ad (`alias`) ve `vault` (yukarıdaki blob) yan yana olacak şekilde bir JSON nesnesi olarak saklanır. AAD'de bağlanan DID, saklanan bu `did` dizesidir (UTF-8 olarak).
- `salt`, dolgusuz standart Base64 ile yazılmış 16 bayttır (PHC “B64” biçimi); Argon2, çözülmüş 16 baytı alır. `nonce` ve `ciphertext`, her bayt için bir sayı içeren JSON dizileridir. Sürüm 1, `v` ve `kdf` olmadan aynı alan biçimlerini kullanır.

| Ayar | Sürüm 1 | Sürüm 2 (yeni varsayılan) |
|---|---|---|
| Bellek | 19 MiB | 256 MiB |
| Geçiş | 2 | 3 |
| Şerit | 1 | 1 |
| Tuz | 16 bayt, rastgele | 16 bayt, rastgele, her sarmalamada yeni |
| Neye bağlı | hiçbir şeye | sürüm, Argon2 ayarları, DID |

- **Ayarlar blob'la birlikte taşınır.** Okuyucu her zaman blob'un kendi ayarlarını kullanır; böylece varsayılan değer, yeni blob'lar için daha sonra başka bir sürüm gerekmeden yükseltilebilir.
- **Sınırlar.** Okuyucu yalnızca 64 ile 512 MiB arası bellek, 3 ile 10 arası geçiş ve 1 ile 8 arası şerit kullanan Argon2id sürüm 0x13'ü (`ver` içinde saklandığı biçimiyle 19) kabul eder ve bunu herhangi bir iş yapmadan önce kontrol eder. Özel olarak hazırlanmış bir ayar dosyası maliyeti ne 64 MiB ve 3 geçişin altına düşürebilir (RFC 9106'nın önerdiği iki ayardan düşük olanı; RFC bu ayar için 4 şerit de belirtir, uygulama 1 şerit kullanır) ne de 512 MiB ve 10 geçişin üstüne çıkarabilir; bu aralığın üst ucunda yavaş veya belleği az bir telefonda işlem saniyelerce sürebilir ya da bellek yetmeyebilir.
- **Kimliğine bağlıdır.** İlişkili veri blob'u sürümüne, ayarlarına ve DID'sine bağlar; bu yüzden bir blob, açılamaz hâle gelmeden başka bir kimliğe taşınamaz ve ayarları düşürülemez.
- **Daha yeni sürümler adlandırılır.** Sürümü 2'den yeni olan bir blob, daha yeni bir sürümle oluşturulmuş olarak bildirilir; sürümü olmayan bir blob sürüm 1'dir.

### 5.3 Bir sonraki kilit açmada, yeni bir adım olmadan yükseltme

1. Kullanıcı kilidi her zamanki gibi açar: parolayla ya da sunulduğu yerlerde parmak izi, yüz, Face ID veya Touch ID ile (bunlar aynı parolayı platformun korumalı depolamasından getirir; o depolama değiştirilmez).
2. Rust çekirdeği saklanan kimliği ayar dosyasından kendisi okur; ekranların gönderdiği her şeyi yok sayar.
3. Her kilit açmada çekirdek, saklanan DID'yi tohuma göre kontrol eder. Blob sürüm 1 ise veya saklanan DID tohumun v3 DID'si değilse (v3'ten önceki DID'si, bölüm 2.3; ya da düzenlenmiş veya hasar görmüş bir dosyadaki gibi tohumun üretmediği bir DID), çekirdek tohumu, tohumun v3 DID'sine bağlı sürüm 2 olarak yeni bir tuz ve nonce ile yeniden sarmalar, yeni blob'u bellekte açar ve aynı tohumu verdiğini (sabit zamanda) kontrol eder. Saklanan DID aynı kayıtta v3 DID'siyle değiştirilir; bir DID asla dosyadan alınmaz.
4. Yeni blob ancak bundan sonra kaydedilir: ayar dosyasının atomik olarak değiştirilmesiyle (yeni dosya eskisinin tamamen yerini alır ya da hiçbir şey değişmez), ayar kilidi altında ve yalnızca saklanan kimlik hâlâ açılmış olan kimlikse.
5. Herhangi bir adım başarısız olursa saklanan blob olduğu gibi kalır ve kilit açma yine başarılı olur, ekranda v3 DID'si görünür; bir sonraki kilit açma yeniden dener.

Bir kimlik oluşturmak, onu kurtarma kelimelerinden geri yüklemek ve parolayı sıfırlamak, çekirdeğin kendisinin kaydettiği bir sürüm 2 blob'u üretir; ekranlar kaydedilmek üzere asla bir kimlik göndermez.

Tek seferlik maliyet, o ilk kilit açma sırasında fazladan iki tam Argon2 çalıştırmasıdır.

### 5.4 Bunun neyi değiştirdiği ve neyi değiştirmediği

- Sürüm 1 blob'u, kimliğin yeni sürümdeki ilk kilit açılışına kadar cihazda kalır.
- Mac, iPhone ve iPad'de ayar dosyası, cihaz yedeklerinin dışında bırakılacak şekilde işaretlenir ve Android hiçbir uygulama yedeğine izin vermez. Ayar dosyasının yükseltmeden önce başka yollarla alınmış bir kopyası hâlâ sürüm 1 blob'unu tutar.
- Argon2id her tahminin maliyetini artırır; zayıf bir parolayı kurtaramaz. Ayar dosyasına sahip olan herkes parolaları çevrimdışı tahmin edebilir.

<details class="checked">
<summary>Bunun nasıl kontrol edildiği</summary>

Otomatik testler bir sürüm 1 kimliğinin kilidini açar ve kimliğin sürüm 2 olarak kaydedildiğini kontrol eder; yükseltmeyi bilerek başarısız kılar ve sürüm 1 kimliğinin yerinde kaldığını ve kilit açmanın yine başarılı olduğunu kontrol eder; kaydın atomik bir değiştirme olduğunu kontrol eder; saklanan kimliği kilit açma ile kayıt arasında değiştirir ve hiçbir şeyin üzerine yazılmadığını kontrol eder. Argon2 ayarları alt sınırın altında veya üst sınırın üstünde olan ayar dosyaları herhangi bir iş yapılmadan önce reddedilir ve ayarları düşürülmüş bir blob açılmaz. Her sarmalama yeni bir tuz ve nonce alır. Sürüm 1 ayarları sabitlenmiştir ve yayımlanmış bir sürümden alınmış, dondurulmuş bir sürüm 1 kimliğinin kilidi hâlâ açılır. Mac, iPhone ve iPad'de testler, ayar dosyasının ilk kez saklandıktan sonra, bir parola sıfırlamadan sonra ve temizlendikten sonra yedeklerin dışında bırakılacak şekilde işaretlendiğini kontrol eder. Başka testler bir sürüm 1 kimliğini tohumunun üretmediği bir DID altında saklar ve kilit açmanın onu tohumun kendi DID'si altında sürüm 2 olarak yeniden yazdığını, zaten kendi DID'si altında olan bir sürüm 2 kimliğine dokunulmadığını ve başka bir DID altında saklanmış bir sürüm 2 kimliğinin kilidinin açılmadığını kontrol eder.

</details>

---

## 6. Kişi kartları ve kişi kodları

**Kısaca.** Kişi kartı, başkalarının kendisine dosya gönderebilmesi için bir kişinin paylaştığı küçük bir dosyadır. Yeni kart yeni kuantum sonrası anahtarları taşır ve iki kez imzalanmıştır. Yüz yüze veya bir aramada karşılaştırılacak 16 karakterlik kişi kodu artık kişinin kimliğinin yanı sıra imzalama anahtarlarını da kapsar; bu yüzden herkesin kodu bir kez değişir.

Kişi kartı küçük bir dosyadır (`.vltc2`). İmzalıdır ama şifreli değildir: yalnızca bir görünen ad ve açık anahtarlar tutar. v1 kartı, uygulamanın eski kart dediği karttır; v2 kartı ise yeni karttır.

### 6.1 Kart v1 ve kişi kodu v1 (önceki sürümler)

```
"VLTC" || 0x01 || name length (u16 BE) || name || DID length (u16 BE) || DID
       || Ed25519 public key (32) || Ed25519 signature (64)
```

İmza, kendinden önceki her baytı etiketsiz olarak kapsar ve (katı olan değil) düz Ed25519 kontrolüyle kontrol edilir.

Kişi kodu v1, `SHA-256("doughnut-forge contact-code v1" || DID)` değerinin ilk 10 baytıdır (80 bit); dörder karakterlik dört grup hâlinde 16 Crockford base32 karakteriyle yazılır (I, L, O veya U yoktur; böylece hiçbir iki karakter kolayca karıştırılmaz).

**Sınırı.** Kod v1 imzalama anahtarını değil, yalnızca DID'yi kapsar. Biri, başka bir kişinin DID'si ve kendi imzalama anahtarıyla bir kart oluşturabilirdi ve bu kart aynı kodu gösterirdi. v3'te bir v1 kartının imzalama anahtarı hiç kimseyi asla adlandırılan bir gönderen yapmaz (bölüm 7).

### 6.2 Kart v2

| Boyut | Alan |
|---|---|
| 4 | `VLTC` |
| 1 | sürüm 0x02 |
| 2 | suite (BE) = 1 |
| 2 + n | ad uzunluğu (BE) ve UTF-8 ad |
| 2 + n | DID uzunluğu (BE) ve DID |
| 32 | Ed25519 açık anahtarı |
| 2.592 | ML-DSA-87 açık anahtarı |
| 1.568 | ML-KEM-1024 açık anahtarı |
| 64 | Ed25519 imzası |
| 4.627 | ML-DSA-87 imzası |

Bir v2 kartı yaklaşık 10,6 KB'tır.

- İki imza da `"doughnut-forge contact card v2" || 0x00 ||` ile sihirli değerden ML-KEM-1024 anahtarının sonuna kadarki her baytı kapsar. Ed25519 katı modda kontrol edilir; ML-DSA-87, `doughnut-forge card v2` bağlamını ve korumalı imzalamayı kullanır. İkisinin de geçmesi gerekir.
- Bir kart okunurken şunlar reddedilir: sürüm 2, suite 1 dışındaki her şey; kesik bir kart veya kartın ardından gelen baytlar; imzalardan birinin başarısız olması; ayrıştırılamayan bir DID; FIPS 203'ün girdi kontrolünden geçemeyen bir ML-KEM-1024 anahtarı.
- ML-KEM-1024 anahtarı imzaların kapsamındadır: değiştirilmiş bir anahtar, imzaların başarısız olmasına yol açar.
- Uygulama yalnızca kullanıcının kendi kimliği için, kullanıcının kendi iki imzalama anahtarıyla imzalanmış bir v2 kartı oluşturur. Başka birinin DID'si için oluşturduğu kart v1 olarak kalır.

**Geçerli bir v2 kartının gösterdiği.** Kartın bütün olduğu ve içerdiği iki imzalama anahtarıyla imzalandığı. Kartın kime ait olduğunu göstermez: DID imzalama anahtarlarını kapsamaz; bu yüzden bir kişinin DID'sini ve başka bir kişinin anahtarlarını taşıyan bir kart da geçerli olabilir. Kişi kodu bunun içindir.

### 6.3 Kişi kodu v2

```
SHA-256("doughnut-forge contact-code v2" || DID length (u16 BE) || DID
        || Ed25519 public key || ML-DSA-87 public key)
first 10 bytes, as 16 Crockford base32 characters
```

İki kod sürümünde de özetin ilk 80 biti big-endian olarak okunur ve en anlamlısı önce gelmek üzere 5 bitlik 16 gruba bölünür; her grup `0123456789ABCDEFGHJKMNPQRSTVWXYZ` içinden bir karakter seçer. Kod, boşluklarla ayrılmış dörder karakterlik dört grup olarak gösterilir.

Kod v2, DID'yi ve iki imzalama anahtarını kapsar. Birinin DID'sini ama başka bir kişinin anahtarlarını taşıyan bir kart farklı bir kod gösterir. Aynı kodu gösteren farklı bir kart oluşturmak, 80 bite kısaltılmış bir SHA-256 için ikinci bir girdi bulmak demektir; bu, klasik bir bilgisayar için yaklaşık 2^80 işlemdir. Kuantum bir arama bunu yaklaşık 2^40'a düşürürdü; bu yüzden kod şimdilik kartları karşılaştırmak için bir yardımcıdır, böyle bir saldırgana karşı güçlü bir kanıt değildir. ML-KEM-1024 anahtarı kodda yer almaz; karta, anahtarlarını kodun kapsadığı iki imzayla bağlanmıştır.

Kod ancak iki kişi onu güvendikleri bir kanal üzerinden (yüz yüze veya birbirlerinin sesini tanıdıkları bir aramada) karşılaştırdığında işe yarar. Uygulama kodu gösterir; onların yerine karşılaştıramaz.

### 6.4 Uygulamada

- Bir v2 kartını içe aktarmak, kartı yukarıdaki gibi kontrol eder ve yeni anahtarları şifreli kişi deposunda isteğe bağlı alanlar olarak saklar; kişi deposunun dosya biçimi değişmez.
- Kullanıcının kendi Kimlik ekranı yalnızca v2 kodunu gösterir. Yalnızca eski bir kartla bilinen bir kişi, eski kodunu “Eski kart: yenisini isteyin” ile birlikte gösterir.
- Bir kişinin DID'sini taşıyan ve anahtarları o kişi için zaten saklanmış anahtarlardan farklı olan yeni bir kart, önceki sürümlerde olduğu gibi reddedilir. Yeni bir kartla bilinen bir kişi, bir kart hangi yoldan gelirse gelsin, asla eski bir karta geri döndürülmez.
- Bir kişinin 3.0.0 kartında yeni bir DID vardır. Yalnızca eski bir kartla bilinen bir kişideki “Eski kart: yenisini isteyin” etiketinden açılan “Kişi kartını güncelle” penceresi yeni bir kart alır ve kişiyi, kişinin adını ve listedeki yerini koruyarak bu kartla değiştirir. Pencere kartın kime ait olduğunu bilemez; bu yüzden ardından, bir kart eklendiğindeki gibi, yeni kartın kişi kodunu, onu karşılaştırmak için iki satırla birlikte gösterir. Yeni kart kişinin kendi DID'sini taşıyorsa pencere bunun yerine kartın anahtarlarını kişiye ekler ve kişi kodunu aynı iki satırla gösterir. Eski bir kartı “Eski kart: yenisini isteyin” ile reddeder. Yeni kart zaten ayrı bir kişi olarak eklenmişse şunu söyler: “Bu kart, Kişiler listenizde zaten ayrı bir kişi olarak bulunuyor. Yalnızca yenisini tutmak için bu kişiyi kaldırın.” Yeni bir kart, “Kişi ekle” ile ayrı bir kişi olarak da eklenebilir.
- “Kişi kartını paylaş” penceresi şunu söyler: “Doughnut Forge'un eski bir sürümünü kullananların bu kartı ekleyebilmeleri için uygulamayı güncellemeleri gerekir.”
- v1 kartları hâlâ tam olarak eskisi gibi içe aktarılır.
- Yeni bir kart eklendiğinde onay ekranı kişinin adını ve kişi kodunu gösterir, kullanıcıdan kodu kişinin kendi Kimlik ekranındaki kodla karşılaştırarak kontrol etmesini ister ve kodlar farklıysa kişiyi kaldırmasını söyler. Birkaç kart aynı anda eklendiğinde, eklenmeden önce her kartın kodu gösterilir. Eski bir kart kod göstermez. Ekleme asla engellenmez.
- Her kullanıcı kartını bir kez daha paylaşır; böylece kişileri yeni anahtarları alır. O zamana kadar bu kullanıcıların v3 dosyalarında “Gönderen Kişiler listenizde yok veya kişi kartı güncel değil.” görünür. Bunun nedeni, eski kartın v3'ün artık kullanmadığı v3 öncesi imzalama anahtarını tutmasıdır; bu yüzden bu kullanıcılar adlandırılmaz.

**Kişi deposu.** Her kimliğin kişileri tek bir dosyada, `contacts-<16 hex characters>.vlts` içinde tutulur; dosyanın adı kişi deposu dosya adı anahtarından gelir (bölüm 2.2):

```
"VLTS" || version (u16 LE) = 1 || nonce (12 random bytes, fresh on every save)
       || AES-256-GCM(contact-store key, nonce, JSON list of contacts) with its 16-byte tag
AAD = "VLTS" || version (u16 LE)
```

Kişi deposu anahtarı, bölüm 2.2'deki 32 baytlık HKDF anahtarıdır.

<details class="checked">
<summary>Bunun nasıl kontrol edildiği</summary>

Otomatik testler kartlar oluşturur ve ardından her anahtarı ve her imzayı sırayla değiştirir, kartları kısaltır, sona baytlar ekler, yanlış bir sürüm veya suite, ayrıştırılamayan bir DID ve standardın girdi kontrolünden geçemeyen bir ML-KEM anahtarı verir; bu tür her kart reddedilir. Başka testler, iki imzanın da tam olarak burada anlatılan iletiyi kendi bağlamıyla kapsadığını, Ed25519 kontrolünün katı olduğunu ve ML-DSA imzalamanın korumalı olduğunu kontrol eder. Kişi kodu testleri; kodun biçimini (dörder karakterlik dört grup, yalnızca kolay okunan karakterler), aynı kimliğin her zaman aynı kodu verdiğini, farklı kimliklerin farklı kodlar verdiğini ve imzalama anahtarlarından biri değiştiğinde kod v2'nin değiştiğini kontrol eder. Dondurulmuş bir v2 kartı adı, DID'si ve anahtarlarıyla geri okunur ve yayımlanmış bir sürümden alınmış dondurulmuş bir v1 kartı hâlâ içe aktarılır.

</details>

---

## 7. Kimin gönderdiği: gönderen ve sınırları

**Kısaca.** Uygulama bir kişiyi yalnızca dosya o kişinin yeni kartındaki anahtarlarla imzalanmışsa gönderen olarak adlandırır. Aksi hâlde gönderenin bilinmediğini gösterir; eski biçimlerdeki dosyalar ise her zaman bilinmeyen bir gönderen gösterir. Ad ancak kart kadar güvenilirdir: kişi kodunu karşılaştırın.

### 7.1 Kim gönderen olarak adlandırılabilir

Bir v3 paketi, iki imza dahil bölüm 4.8'deki bütün kontrollerden geçtikten sonra uygulama gönderenin nasıl gösterileceğine karar verir:

| Paket | İmzalayan | Nasıl gösterilir | Ekranda yazan |
|---|---|---|---|
| v3 | iki anahtar da kullanıcının kendisinin | kullanıcının kendisi | “Gönderen: siz” |
| v3 | kullanıcının kendi Ed25519 anahtarı, farklı bir ML-DSA-87 anahtarıyla | bilinmeyen gönderen | “Gönderen Kişiler listenizde yok veya kişi kartı güncel değil.” ve “Bunu beklemiyorsanız, açmadan veya kullanmadan önce gönderen kişiyle teyit edin.” |
| v3 | iki anahtar da bir kişinin v2 kartındaki anahtarlarla eşleşiyor | o kişi olarak adlandırılır | “Gönderen:” ve kişinin adı |
| v3 | yalnızca eski bir kartla bilinen bir kişinin Ed25519 anahtarı (pratikte yalnızca, bölüm 8'deki düzeltmeden önce v3'ün bir test derlemesiyle oluşturulmuş bir dosya; o derleme v3 öncesi anahtarla imzalıyordu: 3.0.0'dan gelen dosyalar, hiçbir eski kartta bulunmayan yeni anahtarla imzalanır, bu yüzden “başka herhangi biri” satırına düşer) | bilinmeyen gönderen; asla adlandırılmaz | “Gönderen gösterilmiyor” ve “Gönderenin kişi kartı güncel değil. Dosyalarında adının görünebilmesi için yeni kartını isteyin.” |
| v3 | başka herhangi biri | bilinmeyen gönderen | “Gönderen Kişiler listenizde yok veya kişi kartı güncel değil.” ve “Bunu beklemiyorsanız, açmadan veya kullanmadan önce gönderen kişiyle teyit edin.” |
| engine 1, engine 2 | herhangi biri | bilinmeyen gönderen | “Gönderen gösterilmiyor” ve “Bu dosya eski bir Doughnut Forge sürümüyle oluşturulduğu için kimin gönderdiğini belirtmez.” |

Çekirdek satıra karar verir ve bunu ekrana bildirir; ekran yalnızca çekirdeğin verdiği DID'den kişinin adını bulur ve o kişi artık listede değilse “Gönderen gösterilmiyor” gösterir. iPhone, iPad ve Android'deki kılavuz da aynı şeyi söyler: yalnızca Doughnut Forge 3.0 veya sonrasıyla oluşturulan dosyalar kimin gönderdiğini gösterebilir ve bu da yalnızca gönderenin kişi kartı güncelse olur. File Inspector, gönderenin yalnızca Doughnut Forge 3.0 veya sonrasıyla oluşturulan dosyalar için görülebildiğini söyler.

Göndereni yalnızca v3 adlandırabilir ve bunu da yalnızca bir v2 kartı iki imzalama anahtarını bir kişiye bağladığında yapabilir.

### 7.2 “Kişi olarak adlandırılmış” ne demektir, ne demek değildir

Şu demektir: bu paket, başlığı ve içeriğinin her baytı, kullanıcının o kişi için içe aktardığı kartla gelen iki imzalama anahtarıyla imzalanmıştır ve o zamandan beri hiçbir şey değişmemiştir.

Şu demek değildir:

- **Kartın o kişiye ait olduğu.** Bu, ancak kartın kişi kodunu o kişinin kendi Kimlik ekranındaki kodla karşılaştırmak kadar sağlamdır; uygulama kodu, kart eklendiğinde veya güncellendiğinde ve kişinin satırında gösterir (bölüm 6.4).
- **Gönderenin cihazının ele geçirilmediği.** Gönderenin tohumuna, kurtarma kelimelerine veya kilidi açık cihazına sahip olan herkes onun adına imza atabilir.
- **Ne zaman gönderildiği.** v3 paketleri imzalı bir tarih taşımaz.
- **Gönderenin paketi bu kullanıcı için amaçladığı.** İmza tek bir alıcıyı değil, bütün yuvaları dahil paketin tamamını kapsar.

### 7.3 “Bilinmeyen gönderen” ne demektir

Paket açıldı ve iki imza da geçti, ama imzalama anahtarları kullanıcıya veya v2 kartıyla bilinen herhangi bir kişiye ait değil; ya da paket, göndereni adlandıramayan eski bir biçimde; ya da imzalara hiç ulaşılmadı (bölüm 7.4). Bilinmeyen gönderenli bir paket reddedilmez, bir uyarıyla gösterilir: içerik, paketin kendi kontrollerinin ulaştığı ölçüde bozulmamıştır, ama hiçbir şey paketi kimin oluşturduğunu söylemez.

v3'te uyarı açmanın başında değil, sonunda, imzalar kontrol edildikten sonra gelir.

### 7.4 Yarıda durdurulan bir klasör

Kullanıcı büyük bir klasörü açmayı yarıda durdurduğunda, o ana kadar tamamlanmış dosyalar tutulur, paketin geri kalanı okunmaz ve kapanış bloğu ile imzalar asla kontrol edilmez. Gönderen bu durumda bilinmeyen olarak gösterilir (“Gönderen gösterilmiyor”) ve ekran şunu ekler: “Şifre çözme durdurulduğu için uygulama bu klasörü kimin gönderdiğini denetleyemedi.”

Tutulan dosyalar, parçalarının AES-GCM kontrollerinden geçmiştir; yani paket anahtarına sahip birinin yazdığının tam olarak aynısıdırlar. Bu kişi gönderen olabilir veya aynı paketin başka herhangi bir alıcısı olabilir. İmzalar yalnızca tamamen açılmış bir pakette kontrol edilir.

(Bir klasörü *şifrelerken* durdurmak farklıdır: paket tamamlanmış ve imzalanmıştır ve yalnızca durdurmadan önce işlenmiş dosyaları tutar.)

### 7.5 İnkâr edilemezlik: alıcılar kimin imzaladığını başkalarına gösterebilir

v3 imzaları, paket üzerinde atılmış sıradan dijital imzalardır. Bir alıcı paketi, paket anahtarıyla veya açılmış kapanış bloğuyla birlikte başka birine gösterebilir ve o kişi, imzalayanın anahtarlarının tam olarak o başlığı ve içeriği imzaladığını kontrol edebilir. İmza, paketi veya açılmış imzalayan bloğunu elinde tutan herkes tarafından kontrol edilebilir kalır; hangi anahtarların imzaladığını kanıtlar ve bu anahtarları bir kişiye ancak imzalayanın kişi kartının bağladığı ölçüde bağlar (bölüm 7.2). Bu, içeriği kapsayan bir imzanın bedelidir; v3 bunu, bir alıcı imzalayanın söylediğini değiştiremesin diye seçer. Daha sonra inkâr edebilecekleri iletilere ihtiyaç duyanlar bunun için Doughnut Forge'a güvenmemelidir.

Paketi açamayan dışarıdakiler onu kimin imzaladığını göremez: imzalayan bloğu şifrelidir (bölüm 4.7).

<details class="checked">
<summary>Bunun nasıl kontrol edildiği</summary>

Otomatik testler bölüm 7.1'deki tablonun her satırını kontrol eder: kullanıcının kendi paketi; iki anahtarın da eşleşmesi şartı (tek bir eşleşen anahtar yetmez); yalnızca eski bir kartla bilinen bir kişinin, yeni kart isteğiyle birlikte bilinmeyen olarak gösterilmesi; bir yabancının bilinmeyen olarak gösterilmesi; ve her eski biçimin her zaman bilinmeyen olarak gösterilmesi. Başka bir testte bir alıcı, bir paketin içeriğini özgün imzalar altında yeniden oluşturur ve paket reddedilir. Yarıda durdurulan bir klasör tamamlanmış dosyalarını tutar ve göndereni bilinmeyen olarak gösterir. Kapanış bloğu değiştirilmiş bir paket hiçbir şey tutmaz. Başka testler, çekirdeğin her satır için ekranlara ne bildirdiğini kontrol eder (yalnızca adlandırılmış bir kişinin kimliği aktarılır, açılmayan bir dosya için ise hiçbir şey aktarılmaz); ayrıca her satır için hem masaüstü hem telefon pencerelerini çizer ve yukarıdaki sözcükleri ve hiçbir ekranın gönderenin teyit edildiğini öne sürmediğini kontrol eder.

</details>

---

## 8. Tehdit modeli

**Kısaca.** Tehdit modeli, kimin saldırabileceğini, ne yapabileceğini ve onu neyin durdurduğunu listeler. v3; dosyaları ele geçiren, değiştiren veya daha sonra bir kuantum bilgisayarla saldırmak için şimdiden kaydeden kişilere karşı tasarlanmıştır. Zaten ele geçirilmiş bir cihazı, alıcıların eline geçmiş dosyaları veya hem cihaza hem de parolasına sahip olan birinden herhangi bir şeyi koruyamaz. Bölüm, yayından önce bulunan ve düzeltilen bir zayıflıkla ve bunun daha önce oluşturulmuş kimlikler için hâlâ ne anlama geldiğiyle başlar.

### Yayından önce bulunan ve düzeltilen bir zayıflık

**Sade bir dille kusur.** Doughnut Forge 2.0.0 ve öncesinde, tohumun kendisi (24 kurtarma kelimesinin yazıya döktüğü sır) doğrudan kimliğin X25519 anahtarı olarak kullanılıyordu. Eşleşen açık anahtar kimliğin DID'sinin bir parçasıdır ve DID, kullanıcının paylaştığı her kişi kartında yer alır. Yeterince büyük bir kuantum bilgisayar, bir gün yapılırsa, o tek açık anahtardan geriye doğru giderek olası tohumların kısa bir listesine ulaşabilir ve hangisinin doğru olduğunu anlayabilir. Ardından tohumdan, kuantum sonrası anahtarlar dahil kimliğin her anahtarını yeniden oluşturabilir: o kimliğe mühürlenmiş her dosyayı açabilir ve o kullanıcı adına imza atabilir. Bu yüzden kimlikler için tasarımın kuantum sonrası yarısı, bir kuantum bilgisayara karşı hiçbir koruma eklemiyordu.

**Tam ayrıntı.** v3'ten önce X25519 sırrı 32 baytlık tohumun kendisiydi (X25519 kütüphanesi onu kullanırken kırpar) ve açık anahtarı X25519(tohum), her DID'deki ilk anahtardır (bölüm 2.2). Bir kuantum bilgisayarda Shor algoritması (Shor's algorithm) veya Curve25519 üzerinde ayrık logaritma almanın başka herhangi bir yolu kırpılmış skaleri verir, ama yalnızca grup mertebesine göre modülo olarak. Kırpma, tohumun 5 bitinin üzerine yazar (bit 0, 1, 2, 254 ve 255). Kırpılmış bir skaler 8'in katı olduğundan ve 2^254 ile 2^255 arasında yer aldığından, grup mertebesine göre modülo her değerin en fazla bir olası skaleri vardır. Bir X25519 açık anahtarı işaretini göstermez; bu yüzden tek bir açık anahtar en fazla 64 aday tohum bırakır. Her aday açık değerlere karşı ucuz şekilde kontrol edilebilir: aynı DID'deki, tohumdan HKDF ile üretilen ML-KEM-768 açık anahtarı ve bir v2 kartındaki Ed25519, ML-DSA-87 ve ML-KEM-1024 anahtarları. Doğru tohum kesin olarak bulunur. Ondan, HKDF etiketleri aracılığıyla ML-KEM-768, ML-KEM-1024 ve ML-DSA-87 özel anahtarları ve kişi deposu anahtarı çıkar; tohumu doğrudan RFC 8032 gizli anahtarı olarak kullanan Ed25519 anahtarı da çıkar. (Ed25519 açık anahtarı tek başına tohumu açığa çıkarmıyordu, çünkü Ed25519'un imzalama skaleri tohumun SHA-512 özetinden üretilir.) Aynısı, Curve25519 üzerinde ayrık logaritma almanın klasik bir yolunu bulan herkes için de geçerlidir.

**Nasıl bulundu.** Kusur, tasarım çalışmasını görmemiş yapay zekâ inceleyicilerinin yürüttüğü bağımsız bir iç inceleme sırasında, bu beyaz kitap uygulamanın koduyla karşılaştırılırken bulundu ve ilk bulgu kendisine söylenmemiş ikinci bir yapay zekâ inceleyicisi tarafından teyit edildi. İnsan kriptograflar tarafından dışarıdan bir denetim henüz yapılmadı.

**Düzeltme.** v3'te her anahtar, tohumdan HKDF-SHA256 aracılığıyla kendine ait bir etiketle üretilir ve tohum yeni hiçbir şey için asla doğrudan anahtar olarak kullanılmaz; yalnızca bellekte, eski anahtara mühürlenmiş olanı açmak için kullanılır. Tohumu doğrudan kullanan iki anahtarın artık kendi etiketleri vardır: X25519 sırrı için `doughnut-forge v3 x25519 secret` ve Ed25519 gizli anahtarı için `doughnut-forge v3 ed25519 seed`; her biri tuzsuz HKDF-SHA256'dan alınan 32 bayttır (bölüm 2.2). Uygulamanın yayımladığı her açık anahtar artık tohumdan HKDF ile üretilir; bu yüzden hiçbir açık değer tohumu açığa çıkarmaz. Yeni X25519 veya Ed25519 açık anahtarı üzerinde ayrık logaritma almak yalnızca o anahtarın HKDF çıktısını verir; oradan tohuma ulaşmak HKDF-SHA256'yı tersine çevirmeyi de gerektirir, bu yüzden kontrol edilecek aday tohum yoktur. X25519'u kırmak bu durumda bir anahtar yuvasının yalnızca X25519 yarısını açar ve hibrit tasarımın amaçladığı gibi ML-KEM yarısı yine gerekir. Kurtarma kelimeleri değişmez, bu yüzden kimse yeni bir yedek almaz. Her kimliğin DID'si ve kişi kodu bir kez değişir (bölüm 2.3). Eski anahtara mühürlenmiş dosyaları (v3'ten önce oluşturulan dosyalar ve hâlâ eski karta sahip kişilerden gelen yeni dosyalar) açmak için uygulama eski X25519 anahtarını hâlâ tohumdan, yalnızca bellekte üretir ve onu asla yayımlamaz.

**Kimler etkilenir.** Doughnut Forge 2.0.0 ve önceki sürümlerin ve düzeltmeden önce yapılmış v3 test derlemelerinin yayımladığı anahtarlar. v3, bu anahtarların düzeltildiği ilk sürümdür. Eski anahtarlar altında yayımlanan her şey açıkta kalır. Bir kimliğin eski DID'si nereye yazılmışsa, yeterince büyük bir kuantum bilgisayara sahip biri gelecekte o kimliğin tohumunu ve onunla birlikte eski ve yeni her anahtarı geri elde edebilir. Eski DID şunların içindedir veya şunları korur:

- düzeltmeden önce paylaşılmış her kişi kartı (v1 kartları ve test derlemelerinden v2 kartları) ve gösterilmiş, kopyalanmış veya ekran görüntüsü alınmış her DID;
- her alıcının DID'sini açıkça adlandıran, eski biçimdeki her dosyanın (engine 1) başlığı;
- uygulamanın yalnızca eski (v1) bir karttan tanıdığı bir kişiye gönderilen her dosya, v3 ile gönderilen dosyalar dahil: bu dosyanın anahtar yuvası o kişinin eski DID'sindeki X25519 anahtarına mühürlenir, bu yüzden aynı şekilde açıkta kalır; aynı kimlikten gelen yeni bir kart bunu değiştirmez, yalnızca o kişinin yeni bir kimlik oluşturması değiştirir.

Böyle bir kimlik için bu saldırı, ona mühürlenmiş her dosyayı, hangi biçimde olursa olsun ve v3'ten sonra yeni anahtarlarına mühürlenmiş dosyalar dahil, açar ve saldırganın o kişi adına imza atmasına olanak tanır. Uygulama, dışarı çıkmış bir DID'yi geri çağıramaz. Bu kimlikler için tek çare yeni kurtarma kelimeleridir (yeni kartı yeniden paylaşılan yeni bir kimlik). v3 ile oluşturulan kimlikler ve eski DID'si cihazdan hiç çıkmamış kimlikler etkilenmez.

### 8.1 v3'ün neye karşı korumak için tasarlandığı

| Saldırgan | Koruma |
|---|---|
| Bir paketi ele geçiren biri (kaybolmuş bir USB bellek, kopyalanmış bir e-posta, bir bulut klasörü) | İçeriği veya adı okuyamaz, paketin bir dosya mı klasör mü olduğunu anlayamaz (not metin olarak taşındığı için not olduğu belli olur), kimin için olduğunu veya kimin imzaladığını göremez, kaç kişi için olduğunu da dolgulu basamağın ötesinde anlayamaz; yalnızca eski bir kartla bilinen alıcıların tam sayısı bunun dışındadır (bölüm 8.3) |
| Paketleri daha sonra bir kuantum bilgisayarla kırmak için şimdiden kaydeden biri | Her anahtar değişimi ML-KEM içerir; her v3 imzası ML-DSA-87 içerir; v3'ten beri bir X25519 veya Ed25519 anahtarını kırmak tohumu açığa çıkarmaz. v3'ten önceki DID'si paylaşılmış bir kimlik için, başlığı o eski DID'yi adlandıran engine 1 dosyaları için veya yalnızca eski bir kartla bilinen bir kişiye mühürlenmiş bir yuva için (bölüm 3.2) bu geçerli değildir: bkz. “Yayından önce bulunan ve düzeltilen bir zayıflık” |
| Bir paketi değiştiren, kesen, parçalarının sırasını değiştiren, uzatan veya başka paketlerle birleştiren biri | Reddedilir, hiçbir şey tutulmaz (bölüm 4.8; açma sırasında uygulamanın durdurulması için bkz. bölüm 8.2) |
| İçeriği imzalayanın imzaları altında yeniden yazan bir alıcı | Reddedilir: imzalar içeriği kapsar |
| Farklı alıcılar için farklı açılan tek bir paket kuran biri | Anahtar taahhüdü sayesinde reddedilir |
| Bir arkadaşın adına kişi kartı uyduran biri | Kart farklı bir kişi kodu v2 gösterir ve uygulama bu kodu kart eklenirken gösterir. Sahte kart ancak kullanıcı kodları karşılaştırdığında yakalanır (bölüm 6.3). 3.0.0 çıkışındaki durumlar bu tablonun altında listelenmiştir. |
| Ayar dosyasına sahip olup parola tahmin eden biri | Kimliğin kilidi 3.0.0'da açıldıktan sonra her tahmin, 256 MiB'lik ve 3 geçişli bir Argon2id çalıştırmasına mal olur; bundan önceki bir ayar dosyası veya kopyası hâlâ tahmin başına 19 MiB ve 2 geçişe mal olur (bölüm 5.4) |
| Uygulamayı çökertmek veya belleği tüketmek için hazırlanmış bir dosya | Başlık, parça ve üst veri uzunlukları ve Argon2 ayarları, kullanılmadan önce sabit sınırlara göre kontrol edilir. Açma işlemi, cihazın depolama alanı veya belleği yetmez hâle gelmeden önce durur ve yazdığını kaldırır (bölüm 4.8); bunun hâlâ neye mal olduğu için bkz. bölüm 8.2. |

3.0.0 çıkışında sahte kişi kartları:

1. Her DID bir kez değişir; bu yüzden her arkadaşın ilk yeni kartı ya yeni bir kişi olarak eklenir ya da “Kişi kartını güncelle” ile arkadaşın eski kişi kaydının yerini alır; her iki durumda da kartın kişi kodu gösterilir.
2. Sahte bir yeni kart, yalnızca eski bir kartla bilinen bir kişinin yerini aynı şekilde alabilir ve ancak kodlar karşılaştırıldığında yakalanır.
3. Sahte bir kart bulunup kaldırılana kadar, kartı yapanın imzaladığı dosyalar arkadaşın adını gösterir ve o kişiye gönderilen dosyalar sahte karttaki anahtarlara mühürlenir: kart, kartı yapanın kendi DID'sini taşıyorsa kartı yapan bu dosyaları açabilir, arkadaş açamaz; arkadaşın DID'sini kopyalıyorsa hiçbiri açamaz.
4. Bir kişi için zaten kaydedilmiş bir DID'yi tekrarlayan bir kart, o kişi bir imzalama anahtarıyla kaydedilmişse reddedilir. Bu, 3.0.0 çıkışında işe yaramaz: her arkadaş hâlâ eski DID'si altında kayıtlıdır; bu yüzden arkadaşın yeni DID'sini kopyalayan sahte bir kart, “Kişi ekle” ile yeni bir kişi olarak veya “Kişi kartını güncelle” ile yerine geçen kart olarak kabul edilir. Aynısı, o kişi bir imzalama anahtarı olmadan kaydedilmişse (kendine ait bir imzalama anahtarı taşımayan eski bir kart), arkadaşın kayıtlı DID'sini tekrarlayan bir kart için de geçerlidir. Her durumda uygulama kartın kişi kodunu gösterir; o kişiye gönderilen dosyalar bu durumda ikisinden hiçbiri için açılmaz.

### 8.2 Neye karşı KORUMAZ

- **Ele geçirilmiş bir cihaz.** Kötü amaçlı yazılım veya uygulamanın kilidi açıkken cihaz üzerinde tam denetime sahip herhangi biri; tohumu, parolayı, açılmış dosyaları ve ekrandaki her şeyi okuyabilir. Hiçbir uygulama kendi platformuna karşı koruma sağlayamaz.
- **Parolaya ve cihaza ya da 24 kurtarma kelimesine sahip biri.** Bunların her biri kimliği verir.
- **iPhone ve iPad'de cihaz parolası**, Face ID veya Touch ID ile kilit açma açıksa: iOS, Face ID veya Touch ID yerine cihaz parolasını kabul eder.
- **Alıcılar.** Bir paketi açabilen herkes içindekini kaydedebilir, kopyalayabilir, iletebilir veya yayımlayabilir ve paketi kimin imzaladığını başkalarına gösterebilir (bölüm 7.5).
- **Paketin dışındaki üst veri.** Dosyanın boyutu: toplam boyut görünür ve başlık, her parçanın çerçevesi (21 bayt: işaret, uzunluk ve etiket) ve 7.331 baytlık kapanış bloğu bilinen boyutlarda olduğu için içeriğin sıkıştırılmış boyutu bundan tam olarak hesaplanabilir; diskteki adı (varsayılan olarak uzantısı olmadan özgün ad, artı `.vlt2`, örneğin `report.vlt2`; ad gizliyse dosyayı yeniden adlandırın), dosya sisteminin ona verdiği tarihler, nerede saklandığı ve başka uygulamalar aracılığıyla kime gönderildiği. Sıkıştırma nedeniyle, bir saldırganın içeriğin bir kısmını seçebildiği durumlarda boyut farkları geri kalan içerik hakkında bir şey ele verebilir.
- **Platformun denetimindeki yan kanallar.** Yan kanal, bir cihazın ne ürettiğinden değil, nasıl çalıştığından sızan bilgidir: zamanlama, güç, önbellek ve bellek davranışı, işletim sisteminin takas (swap) ve çökme dökümleri, sistemin aldığı ekran görüntüleri ve diğer uygulamaların görebildikleri. Uygulama, sabit zamanda çalışmayı amaçlayan kütüphaneler kullanır ve tuttuğu sırların çoğunu, bırakıldıklarında siler. Kütüphanelerin içinde ve uygulamanın kendi kodunun bazı bölümlerinde (örneğin bir dosya açılırken veya yeni bir kimlik oluşturulurken) yapılan bazı kısa ömürlü kopyalar silinmez. Uygulamanın çekirdeği, okuduğu kurtarma kelimelerini (geri yüklerken, parolayı sıfırlarken veya kelimeleri kontrol ederken) kullandıktan sonra siler; yeni bir kimliğin gösterilmek üzere üretilen kelimeleri silinmez. Parolayı kullandıktan sonra siler; ancak bir kilit açmadan sonra parolayı uygulama kilitlenene kadar tutar (bölüm 9.1). Kurtarma kelimeleri ve parola, gösterildiklerinde veya yazıldıklarında uygulamanın ekranlarından da geçer; o bellek sistemin web görünümü tarafından yönetilir ve uygulama tarafından kilitlenemez veya silinemez.
- **Kurtarma kelimeleri olmadan kaybolmuş bir parola.** Sunucu yoktur ve kurtarma kelimelerini gerektirmeyen bir sıfırlama yoktur. Kimlik ve yalnızca ona mühürlenmiş her paket bir daha açılamaz.
- **Şifrelenmemiş kopyalar.** Özgün dosya, şifrelemeden sonra olduğu yerde kalır ve açılmış dosyalar normal dosyalardır. Onları silmek kullanıcıya kalmıştır. SSD'lerde silmek veya üzerine yazmak, eski verinin gittiğini garanti etmez.
- **Eski biçimler.** v3'ten önce oluşturulmuş dosyalar eski korumalarını korur: imzaları içeriği kapsamaz ve her zaman bilinmeyen bir gönderenden gelmiş gibi görünürler.
- **Bir dosya açılırken uygulamanın durdurulması.**
  Mac ve Windows'ta, açma sırasında uygulamanın kendisi durdurulursa (bir çökme veya zorla kapatma), `.forge-partial-…` adlı geçici bir dosya veya klasör (Mac'te gizli, Windows'ta görünür), uygulama bir sonraki başlatılışında onu kaldırana kadar hedef klasörde kalır (bölüm 4.8). Bu öğe, imzalar kontrol edilmeden önce şifresi zaten çözülmüş kısmı tutar. O zamana kadar o klasörü okuyabilen herkes onu okuyabilir; o başlatılışta klasöre erişilemezse öğe kalır ve uygulama öğenin nerede olduğunu söyler. Normal bir çıkış onu hemen kaldırır. iPhone, iPad ve Android'de uygulama dosyaları kendi özel klasörüne açar ve bu klasörü her başlatılışında boşaltır; bu yüzden kullanıcının görebileceği bir klasörde hiçbir şey kalmaz.
- **Belleği veya depolamayı tüketen, özel olarak hazırlanmış bir paket.**
    Özel olarak hazırlanmış bir paketin sıkıştırması açıldığında kendi boyutundan çok daha büyük olabilir. Uygulama, cihazın depolama alanı veya belleği yetmez hâle gelmeden önce paketi durdurur (bölüm 4.8) ve yazdığını kaldırır; ama o zamana kadar paket cihazın depolama alanını veya belleğini kaplar ve diğer uygulamalar kısa bir süre daha az alanla veya bellekle kalabilir. Yeni biçimdeki notların imzaları, sıkıştırmaları açılmadan önce kontrol edilir. Yeni biçimdeki dosyalar ve klasörler okundukça yazılır ve sonda kontrol edilir; eski biçimlerdeki paketlerin (engine 1 ve engine 2) imzası içeriklerini değil, yalnızca başlığı kapsar. Herkes, DID'sine veya kişi kartına sahip olduğu herkes için böyle bir paket oluşturabilir.
- **Eski DID'si paylaşılmış kimlikler için gelecekteki bir kuantum bilgisayar.** v3'ten önceki DID'si veya kişi kartı paylaşılmış bir kimlik için ve başlığı o DID'yi adlandıran her engine 1 dosyası için, yeterince büyük bir kuantum bilgisayar tohumu ve her anahtarı geri elde edebilir ve o kimliğe mühürlenmiş olanı açabilir. Tek çare yeni kurtarma kelimeleridir (yeni bir kimlik) (yukarıdaki “Yayından önce bulunan ve düzeltilen bir zayıflık”). Aynısı, gönderen v3 kullansa bile, uygulamanın yalnızca eski bir karttan tanıdığı bir kişiye gönderilen bir dosya için de geçerlidir: o yuva kişinin eski DID'sine mühürlenir (bölüm 3.2). Kişiyi yeni kartıyla güncellemek bunu ortadan kaldırmaz, çünkü o kişinin tohumu ve onunla birlikte yeni anahtarları o eski DID'den geri elde edilebilir; bunu sonraki dosyalar için yalnızca o kişinin yeni bir kimlik oluşturup kartını paylaşması ortadan kaldırır.
- **İleri gizlilik ve iptal yok.** Dosyalar, her alıcının tohumdan üretilen uzun ömürlü anahtarlarına mühürlenir (her yuvanın yalnızca gönderen tarafı yenidir); bu yüzden 24 kurtarma kelimesini veya tohumu sonradan ele geçiren herkes, o kimliğe gönderilmiş ve kayda alınmış her dosyayı açabilir. Sızmış bir kimlik, yeni bir kimlik oluşturmak dışında iptal edilemez veya yenilenemez ve eski dosyalar eski kimlikle okunabilir kalır.
- Kullanılan algoritmalarda veya kütüphanelerde **henüz bilinmeyen zayıflıklar**. Hibrit tasarım, yukarıdaki sınıra takılmayan kimlikler için tek bir algoritmanın kırılmasının zararını sınırlar; ikisinde birden kusur bulunma olasılığını dışlayamaz.

### 8.3 Anahtar olmadan neler görülebilir (bir v3 paketi)

| | Anahtar olmadan |
|---|---|
| Dosya içeriği ve özgün ad | Gizli |
| Dosya mı klasör mü | Gizli (not metin olarak taşındığı için not olduğu belli olur) |
| Kimin için olduğu, kimin imzaladığı | Gizli |
| Kaç kişinin açabileceği | Yalnızca dolgulu basamak: 4, 8, 16, 32, 64, sonra 64'ün katları |
| Kaç alıcının eski bir kartta olduğu | Tam olarak görünür (kim oldukları değil): dolgu asla eski kart yuvası eklemez, bu yüzden bu sayı gizlenmez. İnsanlar yeni kartlarını paylaştıkça azalır |
| Özgün adın uzunluğu | Yalnızca üst verinin dolgulu basamağı (512 bayt, 1 KiB, 2 KiB, ...) |
| Boyut | Görünür: toplam dosya boyutu; içeriğin sıkıştırılmış boyutu bundan tam olarak hesaplanabilir (başlık, her parçanın 21 baytlık çerçevesi ve 7.331 baytlık kapanış bloğu bilinen boyutlardadır) |
| Bir Doughnut Forge dosyası olduğu, engine 3, suite 1 | Görünür |
| Tarihler | İçeride yok; bir klasörün içi hariç (her dosyanın son değiştirilme zamanı, yalnızca alıcılar tarafından okunabilir) |

<details class="checked">
<summary>Bunun nasıl kontrol edildiği</summary>

Bölüm 8.1'deki korumaların her biri, yanında adı geçen bölümde test edilir. Ayrıca otomatik testler; bütün bir v3 paketinin, yuvalarının, taahhüdünün ve kapanış bloğunun, bir v2 kartının ve bir sürüm 2 kimlik blob'unun saklanan baytlarını tarar ve hiçbirinin bir sırla 8 baytlık herhangi bir diziyi paylaşmadığını kontrol eder. Paketin tamamı için bu sırlar şunlardır: paket anahtarı, ondan üretilen üç alt anahtar, gönderenin tohumu ve ondan üretilen Ed25519, ML-DSA-87, ML-KEM-768 ve ML-KEM-1024 sırları ve alıcının tohumu ve ML-KEM sırları; v2 kartı için tohum ve onun Ed25519, ML-DSA-87 ve ML-KEM-1024 sırları; kimlik blob'u için tohum ve paroladan üretilen anahtar. Özel olarak hazırlanmış uzunluklar ve aralık dışı Argon2 ayarları, herhangi bir iş yapılmadan önce ve uygulama çökmeden reddedilir.

</details>

---

## 9. Platform farkları

**Kısaca.** Kriptografi her platformda aynıdır: tek bir ortak çekirdek, aynı biçimler ve aynı baytlar. Farklı olan, her platformun uygulamanın dosyalarını nasıl koruduğu ve parmak izi veya yüzle kilit açmanın nasıl çalıştığıdır. Android uygulamanın dosyalarını iPhone'dan farklı korur ve bu beyaz kitap, iPhone'un dosya korumasını Android için iddia etmez.

### 9.1 Her yerde aynı olanlar

- Her platformda bütün kriptografiyi tek bir Rust çekirdeği yapar: aynı kod, aynı biçimler, aynı baytlar. Bir platformda oluşturulan bir paket, kart veya kimlik diğer her platformda açılır.
- Kimlik blob'u, şifreli kişi deposu ve ayar dosyası her yerde aynı biçimdedir.
- Kilit açıkken tohum, libsodium'un koruduğu bellekte tutulur ve uygulama kilitlendiğinde silinir. Çekirdek ayrıca parolayı sıradan bellekte tutar ve uygulama kilitlendiğinde siler.
- Kurtarma kelimeleri her platformda aynı kimliği geri yükler.

### 9.2 Kimliğin nerede tutulduğu ve kilit açmanın nasıl çalıştığı

| Platform | Kimlik blob'u | Kilit açma | Platformdan ek koruma |
|---|---|---|---|
| **iPhone ve iPad** | Uygulamanın ayar dosyasında | Parola ya da açılmışsa Face ID / Touch ID. Bu durumda parola (tohum değil) iOS Anahtar Zinciri'nde, yalnızca bu cihazda ve yalnızca cihazın kilidi açıkken okunabilir şekilde tutulur; iOS onu Face ID, Touch ID veya cihaz parolasından sonra verir. | Uygulamanın her dosyası iOS “Complete” veri korumasını kullanır: cihaz kilitliyken okunamaz. Ayar dosyası yedeklerin dışında bırakılır. Uygulama değiştiricide gizlilik örtüsü. |
| **Android** | Uygulamanın özel klasöründeki ayar dosyasında | Parola ya da telefonda güçlü bir biyometri kayıtlıysa parmak izi veya yüzle kilit açma. Parola, her kullanımda güçlü biyometri (parmak izi veya yüz) gerektiren ve telefon PIN'ine geri dönüş seçeneği olmayan bir Android Keystore anahtarı altında şifreli tutulur. Yeni bir parmak izi veya yüz eklemek o anahtarı kullanılamaz hâle getirir; uygulama da bu durumda parolayı ister ve nedenini söyler. | Kimlik bilgisiyle şifrelenmiş depolama (credential-encrypted storage): yeniden başlatmadan sonra telefonun ilk kilit açılışına kadar okunamaz, ama ondan sonra telefon kilitliyken de okunabilir. Uygulama yedeği veya cihazdan cihaza aktarım yok. Yayın derlemeleri ekran görüntülerini ve ekran kayıtlarını engeller. |
| **Mac** | Uygulamanın ayar dosyasında | Yalnızca parola | macOS App Sandbox. Ayar dosyası Time Machine yedeklerinin dışında bırakılır. |
| **Windows** | Uygulamanın ayar dosyasında | Yalnızca parola | Uygulamaya özgü bir koruma yok. |
| **Linux** | Linux henüz desteklenen bir platform değildir; onun için hiçbir şey iddia edilmez. | | |

### 9.3 Android, iOS değildir

Android'de, iPhone'un uygulamanın dosyaları için kullandığı iOS veri koruma sınıfının bir karşılığı yoktur. Kilitli olan, ama son yeniden başlatmadan beri kilidi açılmış bir Android telefonda, Android'in kendi uygulama ayrımını aşabilen bir saldırgan (root yapılmış veya bir açığından yararlanılmış bir telefon) uygulamanın dosyalarını okuyabilir. Paketler, kimlik blob'u ve kişi deposu yine de uygulama tarafından şifrelenmiştir ve kullanıcının anahtarlarını veya parolasını gerektirir. Ayar dosyasındaki DID ve görünen ad şifreli değildir ve uygulamanın az önce açtığı bir dosya, uygulama klasörü boşaltana kadar (şifre çözme penceresi kapandığında, dosya paylaşıldıktan veya kaydedildikten sonra ya da bir sonraki başlatılışta) uygulamanın özel klasöründe okunabilir. Uygulamanın metinlerinde hiçbir yer Android için iOS tarzı veri koruması iddia etmez.

Android'de telefonun System WebView'u 111 sürümünden eskiyse uygulama yalnızca kullanıcıdan onu Google Play'den güncellemesini isteyen bir ekran gösterir; ekrandaki düğme Google Play'i açar ve uygulamanın kendisi hiçbir bağlantı kurmaz.

### 9.4 Masaüstünde biyometri

Masaüstünde biyometriyle (parmak izi veya yüz) kilit açma kodu vardır ama kapalıdır: Rust çekirdeği masaüstünde kaydedilmiş bir parolayı vermeyi reddeder ve ekranlar bu seçeneği Mac veya Windows'ta sunmaz.

### 9.5 Her işlemcide aynı baytlar

Bir kütüphane, nadir durumlarda, farklı işlemcilerde farklı sonuçlar hesaplayabilir. Bu yüzden kuantum sonrası testler (bölüm 11), uygulamanın dağıtıldığı her işlemci ailesinde çalıştırılır: Mac arm64 (bütün testler), Mac x86_64 ve iOS Simulator (NIST test verileri, libcrux çapraz kontrolü, anahtar, biçim ve değişiklik testleri; dondurulmuş v3 test dosyaları), Android arm64 ve armv7 (aynı testler, bir Pixel 6a'da çalıştırılır; test verileri çalıştırmadan önce derleme makinesindeki kopyayla dosya dosya karşılaştırılarak kontrol edilir ve kontrol edilen test vektörlerinin ve dosyaların sayıları karşılaştırılır) ve Windows x86_64 (aynı testler, Windows uygulaması oluşturulmadan önce Windows'ta yayın derlemesinde çalıştırılır). iPhone ve iPad donanımı uygulamanın kendisi aracılığıyla kontrol edilir: 3.0.0 ile, bir Mac'te ve bir Android telefonda şifrelenen dosyalar bir iPhone'da ve bir iPad'de açılır, iPhone'da ve iPad'de şifrelenen dosyalar da bir Mac'te ve bir Android telefonda açılır.

### 9.6 Kilit açma süresi

v2 ayarında (256 MiB, 3 geçiş, 1 şerit) tek bir Argon2id çalıştırmasının medyan süresi, her biri için beş çalıştırma: Mac arm64 355 ms; Android öykünücüsü (arm64) 440 ms; iOS Simulator 793 ms; Pixel 6a'da, telefonun çalıştırdığı 64 bitlik derlemeyle 597 ms ve yalnızca 64 bit desteği olmayan telefonların çalıştırdığı 32 bitlik derlemeyle 2.304 ms. Gerçek bir iPhone'daki süre ayrıca ölçülmedi. Daha yavaş telefonlarda süre daha uzundur; ayar blob'da saklanır, bu yüzden hiçbir şey bozulmaz.

<details class="checked">
<summary>Bunun nasıl kontrol edildiği</summary>

Otomatik testler Android uygulamasının ayarlarını ve kodunu okur. Yayın derlemelerinin ekran görüntülerini ve ekran kayıtlarını engellediğini, uygulama yedeğini ve cihazdan cihaza aktarımı kapattığını kontrol eder. Yayın derlemelerinin internet kullanma ve ağ bağlantılarını görüntüleme izinlerini içermediğini de kontrol eder. Parmak izi veya yüzle kilit açmanın her kullanımda güçlü biyometri gerektirdiği de kontrol edilir. Mac, iPhone ve iPad'de testler, ayar dosyasının yedeklerin dışında bırakılacak şekilde işaretlendiğini kontrol eder. Masaüstü biyometri yolunun çekirdekte reddedildiği kontrol edilir. Kilit açma süreleri elle ölçüldü: her platformda beş çalıştırma yapıldı ve medyan bildirildi.

</details>

---

## 10. Rastgelelik

**Kısaca.** Uygulamanın v3 için kullandığı, anahtarlar gibi her rastgele değer, uygulamanın küçük bir bölümü aracılığıyla doğrudan işletim sisteminin güvenli rastgele sayı üretecinden gelir. İşletim sistemi rastgele bayt sağlayamazsa işlem durur; uygulama asla daha zayıf bir şeye geri dönmez.

### 10.1 Tek kaynak

v3 kodunun kullandığı her rastgele değer, `getrandom` kütüphanesi üzerine kurulu küçük bir modül aracılığıyla işletim sisteminin güvenli rastgele sayı üretecinden gelir. Her çekiliş doğrudan işletim sistemine gider; hiçbir şey tohumlanmaz, hiçbir şey önbelleğe alınmaz ve hiçbir çekiliş iki amaç için kullanılmaz. İşletim sisteminin kaynağı başarısız olursa işlem başarısız olur; asla daha zayıf baytlara geri dönülmez. Modül ayrıca bir iş başlamadan önce kaynağın yanıt verdiğini kontrol eder; böylece bir iş yarıda değil, başlamadan önce başarısız olur.

### 10.2 Neler çekilir

| Değer | Bayt | Ne zaman |
|---|---|---|
| Paket anahtarı (DEK) | 32 | her paket |
| file_salt | 32 | her paket |
| İlerleme ID'si (saklanmaz) | 16 | her paket |
| Geçici X25519 sırrı | 32 | gerçek veya sahte her yuva |
| ML-KEM kapsülleme rastgeleliği m | 32 | gerçek veya sahte her yuva |
| Kullanılıp atılan ML-KEM-1024 anahtar tohumu | 64 | her sahte yuva |
| Kullanılıp atılan X25519 sırrı | 32 | her sahte yuva |
| Sahte sarmalanmış değer | 32 | her sahte yuva |
| Karıştırma çekilişleri | her biri 4, reddedilirse daha fazla | her paket |
| ML-DSA korumalı imzalama rastgeleliği | 32 | her paket imzası ve her kart |
| Kimlik blob'u v2 tuzu ve nonce'u | 16 + 12 | her sarmalama |
| Yeni kimlik tohumu | 32 | her yeni kimlik |
| Kişi deposu nonce'u | 12 | kişi deposunun her kaydı |
| Kurtarma kelimesi kontrolünün konumları | konum başına 1, reddedilirse daha fazla | her kurtarma kelimesi kontrolü |
| Geçici çıktı adı (`.forge-partial-…`) | 8 | her geçici dosya veya klasör |
| Uygulamanın her çalışmasının kayıt klasörü | 8 | her başlatılış |
| Uygulamaya paylaşılan bir dosya için gelen kutusu klasörünün adı (Android) | 16 | paylaşılan veya seçilen her dosya |

<details class="checked">
<summary>Bunun nasıl kontrol edildiği</summary>

Otomatik testler çok sayıda anahtar yuvası ve kimlik blob'u mühürler ve her rastgele değerin her seferinde yeni olduğunu ve farklı amaçlar için çekilen değerlerin hiçbir baytı paylaşmadığını kontrol eder. Rastgelelik kaynağının yanıt verdiği ve her seferinde farklı çıktı verdiği kontrol edilir.

</details>

---

## 11. Testler

**Kısaca.** Kriptografideki her değişiklik, önce testi yazılarak yapıldı. Kuantum sonrası algoritmalar NIST'in kendi test verilerine ve ikinci, bağımsız bir gerçeklemeye karşı kontrol edilir. Uygulamanın hâlâ okuduğu önceki her biçimden örnek dosyalar testlerle birlikte saklanır ve her yeni sürüm onları açmak zorundadır.

### 11.1 NIST test verileri

NIST'in ACVP test vektörlerinin bir alt kümesi (yayımlanmış bilinen yanıtlar; 13 Kasım 2026'da alınmış, kaynakları ve tam NIST dosyasının özeti kaydedilmiş) ML-KEM-768 ve ML-KEM-1024 (anahtar üretimi, kapsülleme, kapsül açma) ve ML-DSA-87 (anahtar üretimi, imzalama, imza kontrolü) için çalıştırılır. Test verisi dosyaları özetleriyle sabitlenmiştir.

### 11.2 libcrux çapraz kontrolü

Uygulamanın RustCrypto kodu, yalnızca testlerde kullanılan bağımsız bir gerçekleme olan libcrux ile karşılaştırılır. Her biri için 3 sabit ve 200 yeni rastgele tohumla ikisi de aynı ML-KEM-768 ve ML-KEM-1024 açık anahtarlarını, şifreli metinlerini ve paylaşılan sırlarını vermeli, birbirlerinin şifreli metinlerini açmalı ve değiştirilmiş bir şifreli metin için FIPS 203'ün örtük ret (implicit rejection) sonucunda uyuşmalıdır; aynı tohumdan ve rastgelelikten aynı ML-DSA-87 açık anahtarlarını ve imzalarını vermeli, her biri diğerinin imzalarını kabul etmeli ve RustCrypto bu imzaları başka bir ileti için reddetmelidir. Kimliğin yeni anahtarlarını kendi başına üreten libcrux da aynı anahtarları elde etmek zorundadır.

### 11.3 Özetle sabitlenmiş dondurulmuş test dosyaları

Uygulamanın hâlâ okuduğu önceki her biçimin, bir üreteçle bir kez oluşturulmuş ve asla yeniden üretilmemiş dondurulmuş test dosyaları vardır: engine 1 ve engine 2 paketleri, kimlik blob'ları, kurtarma kelimeleri, kişi depoları, ayar dosyaları ve bir v1 kartı. v3; dondurulmuş paketler (bir not, eski kartla bilinen bir alıcısı olan bir dosya, iki parçaya yayılan bir klasör), bir v2 kartı, bir v2 kimlik blob'u ve ikinci bir kişinin v2 kartına mühürlenmiş bir paket ekler; bölüm 8'deki anahtar düzeltmesi için de yeni anahtarlarla oluşturulmuş bir v2 kartı, yeni anahtarlara mühürlenmiş paketler (engine 2 ve v3) ve test kimliklerinin beklenen yeni anahtarlarını ve DID'lerini ekler. Her dondurulmuş dosyanın SHA-256 özeti sabitlenmiştir ve herhangi bir dosyanın sabitlemesi kaldırılırsa veya dosya değiştirilirse testler başarısız olur. Sonraki her sürüm bunların hepsini açmaya devam etmek zorundadır.

### 11.4 Değişiklik testleri

Şunların her biri reddedilir ve hiçbir şey tutulmaz: her parça sınırında, bir parçanın içinde, kapanış bloğunda ve bir bayt eksik olacak şekilde kesilmiş bir paket; kapanış bloğundan sonra bir bayt; her parçanın işaretinin diğer her değeri; tuzda, bir yuvada, taahhütte, üst veride, bir parçanın uzunluğunda, şifreli metninde ve etiketinde ve kapanış bloğunda değiştirilmiş tek bir bayt; bilinmeyen bir suite; özel olarak hazırlanmış uzunluklar; dolgulu bir sayı olmayan bir yuva sayısı; içeriği imzalayanın imzaları altında yeniden oluşturan bir alıcı; iki anahtar taşıyan bir paket; başka bir dosyaya taşınmış bir yuva; uydurulmuş, düşük mertebeli bir X25519 anahtarı; değiştirilmiş bir alıcı anahtarı.

### 11.5 Biçim ve gidiş-dönüş testleri

Düzen bayt bayt kontrol edilir; ayrıca dolgu kuralları, sahte yuvalar, karıştırmanın adilliği, aynı dosyanın iki ayrı mühürlemesinin düzen dışında hiçbir şeyi paylaşmadığı ve paketlerin yalnızca gönderenleri ve alıcıları için açıldığı kontrol edilir.

### 11.6 Sızıntı testleri

Bir v3 paketinin (başlık, yuvalar, taahhüt, kapanış bloğu), bir v2 kartının ve bir v2 kimlik blob'unun saklanan baytlarının bir sırla 8 baytlık hiçbir diziyi paylaşmadığı kontrol edilir: paketin tamamı için paket anahtarı, ondan üretilen üç alt anahtar, gönderenin tohumu ve ondan üretilen Ed25519, ML-DSA-87, ML-KEM-768 ve ML-KEM-1024 sırları ve alıcının tohumu ve ML-KEM sırları; v2 kartı için tohum ve onun Ed25519, ML-DSA-87 ve ML-KEM-1024 sırları; kimlik blob'u için tohum ve paroladan üretilen anahtar.

### 11.7 İncelemeler

Çalışmanın her bölümü, o çalışmayı görmemiş bir yapay zekâ inceleyicisi tarafından incelendi ve bu incelemelerin bulduğu her sorun, çalışma birleştirilmeden önce düzeltildi veya geliştiriciye iletildi. Yayından önce yeni bir yapay zekâ inceleyicisi yayının tamamını inceledi; ikinci bir tur, v3 dosyalarını okuyan ve yazan kodu baştan sona okudu ve bir yapay zekâ incelemesi daha, yayından önceki son değişikliklerin bozmuş olabileceği her şeyi aradı. Bunlar yapay zekâ inceleyicilerinin yaptığı iç incelemelerdir, dışarıdan bir denetim değildir: insan kriptograflar tarafından henüz hiçbir denetim yapılmadı.

### 11.8 Tam kontroller

Tam kontroller 3.0.0 için Mac'te, Android testleriyle birlikte geçti. Windows'ta aynı testler, Windows uygulaması oluşturulmadan önce yayın derlemesinde çalıştırılır.

<details class="checked">
<summary>Bunun nasıl kontrol edildiği</summary>

Burada anlatılan testler uygulamanın koduyla birlikte saklanır. Bir değişikliği kapsayan testler o değişiklikle birlikte çalışır ve testlerin tamamı, yayından önce bölüm 9.5'te listelenen platformlarda çalışır. Dondurulmuş test dosyaları özetleriyle sabitlenmiştir; bu yüzden değiştirilmiş veya yeniden üretilmiş bir dosya testlerin başarısız olmasına yol açar.

</details>

---

## 12. Eski biçimlerle uyumluluk

**Kısaca.** Önceki bir sürümün oluşturduğu her `.vlt2` dosyası ve her kimlik, kurtarma kelimesi ve kişi, yeni bir adım olmadan çalışmaya devam eder. Görünen tek değişiklik: her kimliğin DID'si ve kişi kodu bir kez değişir (bölüm 2.3); bu yüzden dosyaların gönderenin adını gösterebilmesi için kişilerin yeni karta ihtiyacı vardır. Eski dosyalar asla değiştirilmez. Yeni dosyalar uygulamanın eski sürümlerinde açılmaz; bu sürümler bir hata gösterir (2.0.0'da “Tamamlanamadı”) ve hiçbir şeyi değiştirmez; v3 kullanıcının uygulama mağazasında kullanıma sunulduğunda v3'e güncellemek yeterlidir.

### 12.1 Çalışmaya devam edenler

| Kullanıcının elindeki | v3'ten sonra |
|---|---|
| v3'ten önce oluşturulan paketler (engine 1 ve engine 2; v3 dosyaları gibi `.vlt2` ile biter) | Eskisi gibi, sonsuza dek açılır. Bir kişiden veya kullanıcının kendisinden gelse bile “Gönderen gösterilmiyor” olarak, “Bu dosya eski bir Doughnut Forge sürümüyle oluşturulduğu için kimin gönderdiğini belirtmez.” ile birlikte gösterilir. |
| Kimlik blob'u v1 | Kilidi eskisi gibi açılır; bir sonraki kilit açmada, yeni bir adım olmadan, yeni DID'ye bağlı v2 olarak yeniden sarmalanır |
| 24 kurtarma kelimesi | Değişmez; geri yükleme aynı tohumu, yeni DID'yi ve her anahtarı verir |
| Kullanıcının kendi DID'si, kişi kartı ve kişi kodu | v3'teki ilk kilit açmada bir kez değişir (bölüm 2.3). Eski karta mühürlenmiş dosyalar yine açılır. Eski kartı tutan kişilerin, kullanıcıdan gelen dosyalarda kullanıcının adının görünebilmesi için yeni karta ihtiyacı vardır |
| Kişi deposu | Eskisi gibi açılır; yalnızca yeni isteğe bağlı alanlar eklenir |
| v1 kişi kartları | Eskisi gibi içe aktarılır; bu kişilerden gelen dosyalar, kişiler bir v2 kartı paylaşana kadar bilinmeyen gönderenden gelmiş olarak görünür |
| Kayıtlı kişiler | Tutulur ve onlara hâlâ gönderim yapılabilir (eski DID'ye mühürlenmiş bir ML-KEM-768 yuvası). “Kişi kartını güncelle” içinde yeni DID'li bir v2 kartı seçmek, kişinin adını koruyarak kişinin yerine geçer; kartın kişi kodunu karşılaştırın. |
| Parmak izi, yüz, Face ID ve Touch ID ayarları | Değişmez |

### 12.2 Kayıtta ne olur

Uygulama mevcut bir paketi asla yeniden yazmaz. v3'ten itibaren oluşturduğu her paket bir v3 paketidir; kullanıcı eski bir dosyayı açıp yeniden şifrelediğinde de böyledir. Diskteki eski dosyalar asla değiştirilmez.

### 12.3 Eski uygulamalar ve yeni dosyalar

- Eski bir uygulama v3 paketlerini veya bir v2 kimlik blob'unu açamaz ve bir v2 kartını desteklenmeyen bir sürüm olarak reddeder (üretim sürümünün kodunda kontrol edildi; ileriye dönük kontrol kartları test etmez). Hiçbir şey yazılmaz ve hiçbir şey kaybolmaz.
- Kontrol edilen dört yayımlanmış sürümün, 2.0.0 (üretim sürümü), 0.4.44, 0.4.42 ve 0.4.41'in her biri bir v3 paketini reddeder ve hiçbir şey yazmaz. (Her birinin engine'i Mac'te dondurulmuş her v3 paketine karşı çalıştırılarak kontrol edildi: her biri desteklenmeyen engine'i adlandıran bir hatayla başarısız olur ve ne hedefe ne de dosyanın yanına bir şey yazar.) Bu sürümden itibaren, daha da yeni bir sürümden gelen bir dosya “Daha yeni bir sürümle oluşturulmuş” olarak bildirilir.
- Eski bir uygulamadaki v2 kimlik blob'u (bu yalnızca bir test makinesinde sürüm düşürerek mümkündür) yanlış parola gibi başarısız olur; kurtarma kelimeleri kimliği yine de geri yükler.
- v3 her uygulama mağazasına ayrı ayrı, her mağaza onu kullanıma sundukça ulaşır. v3 bir kullanıcının mağazasına ulaşana kadar o kullanıcının uygulaması, yukarıda açıklandığı gibi v3 dosyalarını açamaz ve hiçbir şey kaybolmaz; güncellemeden sonra aynı dosyalar açılır.

<details class="checked">
<summary>Bunun nasıl kontrol edildiği</summary>

Hâlâ okunan önceki her biçimden dondurulmuş dosyalar (engine 1 ve engine 2 paketleri, sürüm 1 kimlik blob'ları, kurtarma kelimeleri, kişi depoları, ayar dosyaları ve bir v1 kartı) değiştirilmeden saklanır ve her yeni sürümün testleri tarafından açılır. Önceki yayının koduyla oluşturulmuş dosyalar da, klasörler dahil, saklanır ve açılır. Testler; daha yeni bir sürümden gelen bir paketin, kartın veya kimliğin “Daha yeni bir sürümle oluşturulmuş” olarak bildirildiğini ve eski bir uygulamanın bir sürüm 2 kimliğinin adını okuduğunu, sonra da yanlış bir parolada olacağı gibi kilidini açamadığını kontrol eder. Üretim sürümü 2.0.0 ve daha önceki üç sürüm, 0.4.44, 0.4.42 ve 0.4.41, şu açılardan ayrı ayrı kontrol edilir: dondurulmuş her v3 test dosyasını desteklenmeyen engine'i adlandıran bir hatayla reddettikleri, ne hedefe ne de dosyanın yanına bir şey yazmadıkları ve bildikleri biçimlerde güncel kodun oluşturduğu dosyaları hâlâ açtıkları.

</details>

---

## 13. Kütüphaneler

**Kısaca.** Doughnut Forge her algoritma için iyi bilinen açık kaynaklı kütüphaneler kullanır ve kendi şifreleme algoritmalarını yazmaz. Bunların nasıl birleştirildiği (bölüm 4 ile 6 arası) uygulamanın kendi kodudur.

Uygulamanın 3.0.0 yayını için kilitlenmiş kütüphane sürümleri listesinden.

| Amaç | Kütüphane | Sürüm |
|---|---|---|
| AES-256-GCM | aes-gcm (RustCrypto) | 0.10.3 |
| Argon2id | argon2 (RustCrypto) | 0.5.3 |
| ML-KEM-768 ve ML-KEM-1024 | ml-kem (RustCrypto) | 0.3.2 |
| ML-DSA-87 | ml-dsa (RustCrypto) | 0.1.2 |
| X25519 | x25519-dalek | 2.0.1 |
| Ed25519 | ed25519-dalek | 2.2.0 |
| Curve25519 | curve25519-dalek | 4.1.3 |
| HKDF | hkdf (RustCrypto) | 0.12.4 |
| SHA-256 ve SHA-512 | sha2 (RustCrypto) | 0.10.9 |
| Sabit zamanlı karşılaştırma | subtle | 2.6.1 |
| İşletim sistemi rastgelelik kaynağı | getrandom | 0.2.17 (uygulamanın kendi rastgelelik modülü; başka kütüphaneler derlemeye 0.3.4 ve 0.4.3 sürümlerini de getirir) |
| Kurtarma kelimeleri | bip39 | 2.2.2 |
| Bellekteki sırlar | secrets (libsodium) | 1.3.0 |
| Sırları bellekten silme | zeroize | 1.9.0 |
| Sıkıştırma | zstd | 0.13.4 |
| Yalnızca test çapraz kontrolü, uygulamada asla | libcrux-ml-kem, libcrux-ml-dsa | 0.0.11 |

<details class="checked">
<summary>Bunun nasıl kontrol edildiği</summary>

Yukarıdaki sürümler, her derlemedeki her kütüphanenin tam sürümünü sabitleyen, uygulamanın kilitlenmiş kütüphane listesinden okunur. Otomatik bir test, sıkıştırma kütüphanelerinin yayımlanmış güvenlik uyarılarını düzelten sürümlerde veya daha yenilerinde kaldığını kontrol eder. Kuantum sonrası kütüphaneler, bölüm 11'de anlatıldığı gibi NIST'in test verilerine ve libcrux'a karşı kontrol edilir.

</details>

---

## Terimler sözlüğü

- **AES-256-GCM.** Veriyi şifreleyen ve 16 baytlık bir etiket ekleyen, yaygın olarak kullanılan bir şifreleme algoritması; şifreli verideki herhangi bir değişiklik verinin açılamamasına yol açar. “256”, bit cinsinden anahtar uzunluğudur.
- **Anahtar taahhüdü.** Bir dosyada saklanan ve dosyayı tam olarak tek bir anahtara bağlayan değer; böylece bir dosya farklı kişiler için farklı açılacak şekilde yapılamaz.
- **Anahtar yuvası.** Bir dosyanın başlığında, dosyanın anahtarını tek bir kişi için kilitli olarak tutan kısım.
- **Argon2id.** Her parola tahmininin belirli bir zamana ve belleğe mal olmasını sağlayan bir parola esnetme işlevi.
- **BIP-39.** Bir sırrı kelime listesi olarak yazmak için yayımlanmış bir standart.
- **DEK, paket anahtarı.** Tek bir dosyayı koruyan rastgele anahtar. Dosyanın amaçlandığı her kişi için ayrı ayrı kilitlenir.
- **DID.** Merkeziyetsiz tanımlayıcı (decentralised identifier): bir kimliğin genel adı; kimliğin X25519 ve ML-KEM-768 açık anahtarlarını adlandırır.
- **Ed25519.** Yaygın olarak kullanılan klasik bir imza şeması.
- **Geçici anahtar (ephemeral key).** Tek bir kullanım için yeni üretilip sonra atılan anahtar.
- **Hibrit.** Klasik bir yöntemle kuantum sonrası bir yöntemin birlikte kullanılması; böylece bir saldırganın ikisini birden kırması gerekir. Bölüm 8, v3'ten önceki DID'si paylaşılmış kimlikler için bir sınır verir.
- **HKDF.** Tek bir sırrı, her biri kendi etiketine bağlı birkaç bağımsız anahtara dönüştüren standart bir işlev.
- **İlişkili veri (AAD).** Şifrelenmeyen ama şifreli bir iletiye bağlanan ek veri; onu değiştirmek iletinin açılamamasına yol açar.
- **İmza.** Özel bir anahtarla üretilen ve eşleşen açık anahtara sahip herkesin kontrol edebileceği bir değer; imzalanan verinin imzalandığından beri değişmediğini gösterir.
- **Kişi kartı.** Bir kişinin adını ve açık anahtarlarını tutan küçük bir dosya (`.vltc2`); başkaları kendisine dosya gönderebilsin diye kişi bu kartı paylaşır.
- **Kişi kodu.** Bir kimliğin DID'sinden ve, yeni bir kartta, iki imzalama anahtarından üretilen 16 karakter. İki kişi, bir kartın doğru kart olduğundan emin olmak için bu kodu yüz yüze veya bir aramada karşılaştırır.
- **Kuantum sonrası.** Gelecekteki kuantum bilgisayarların saldırılarına dayanacak şekilde tasarlanmış.
- **Kurtarma kelimeleri.** Tohumun yazıya dökülmüş hâli olan 24 kelime.
- **ML-DSA-87.** NIST'in FIPS 204'te standartlaştırdığı kuantum sonrası imza şeması, en yüksek güç ayarında.
- **ML-KEM-768, ML-KEM-1024.** NIST'in FIPS 203'te standartlaştırdığı kuantum sonrası anahtar değişimi. 1024 en yüksek güç ayarıdır.
- **NIST.** Burada kullanılan kuantum sonrası standartları yayımlayan ABD Ulusal Standartlar ve Teknoloji Enstitüsü.
- **Nonce.** “Bir kez kullanılan sayı”: aynı anahtar altında asla tekrarlanmaması gereken bir değer.
- **Özet (hash; SHA-256, SHA-512).** Herhangi bir girdiyi kısa, sabit uzunlukta bir parmak izine dönüştüren işlev; girdinin herhangi bir baytını değiştirmek parmak izini tamamen değiştirir.
- **Tohum.** Bir kimliğin her anahtarının üretildiği 32 baytlık tek sır.
- **Tuz.** Bir anahtar üretilirken katılan rastgele bir değer; böylece aynı parola veya sır her seferinde farklı bir anahtar verir.
- **X25519.** Eliptik eğrilere dayanan, yaygın olarak kullanılan klasik bir anahtar değişimi.
- **Yan kanal.** Bir cihazın ne ürettiğinden değil, nasıl çalıştığından (zamanlama, güç, bellek) sızan bilgi.
- **Zstandard.** Dosyaları küçültmek için şifrelemeden önce kullanılan bir sıkıştırma yöntemi.
