---
title: A Doughnut Forge biztonsági fehér könyve
description: "Hogyan védi a Doughnut Forge a fájlokat, a kulcsokat és az identitásokat: előbb közérthetően, aztán részletesen, az ellenőrzésekkel együtt."
lead: Hogyan védi a Doughnut Forge a fájlokat, a kulcsokat és az identitásokat. Minden szakasz közérthetően kezdődik, aztán megadja a teljes részletet.
pdf: A fehér könyv letöltése (PDF)
lang: hu
reference: Ez egy fordítás. Az angol változat a mérvadó.
---

## Áttekintés

**Mit véd a Doughnut Forge.** A Doughnut Forge úgy titkosítja a fájlokat, mappákat és jegyzeteket, hogy csak azok nyithassák meg őket, akiknek szánták. Androidon, iPhone-on és iPaden, Macen és Windowson fut. Nincsenek szerverei, nincsenek fiókok, és nincs felhőtárhely. A kulcsok az eszközön készülnek, a fájlok titkosítása az eszközön történik, és semmi sem hagyja el az eszközt, hacsak a felhasználó meg nem osztja.

**Hogyan.** Mindenkinek egy identitása van: egy 32 véletlen bájtból álló titok, amelyet 24 helyreállítási szóként lehet leírni. Az illető összes kulcsa ebből készül. Amikor egy fájl titkosítása történik, a fájlt egy saját, friss kulcs zárja le, majd ezt a kulcsot külön lezárja az alkalmazás minden olyan személy számára, aki megnyithatja. Mindegyik ilyen zár egyszerre két módszert használ: egy régóta megbízható klasszikusat és egy posztkvantum-módszert, amelyet úgy terveztek, hogy ellenálljon a jövőbeli kvantumszámítógépek támadásainak. A posztkvantum-módszerek NIST-szabványok (a NIST az Egyesült Államok Nemzeti Szabványügyi és Technológiai Intézete). Egy támadónak mindkettőt fel kellene törnie, egy korláttal: annál az identitásnál, amelynek v3 előtti nyilvános neve (a DID-je) meg lett osztva, egy jövőbeli kvantumszámítógép mégis újra tudná alkotni az összes kulcsot (8. szakasz, „Egy kiadás előtt megtalált és javított gyengeség”). Minden új fájlt a készítője kétszer is aláír, ismét egy klasszikus módszerrel és egy posztkvantum-módszerrel, és az aláírások az egész fájlt lefedik. Az eszközön az identitás a felhasználó jelszava alatt lezárva tárolódik, egy szándékosan lassú és sok memóriát igénylő függvénnyel megnyújtva, hogy a jelszavak találgatása drága legyen.

**Mit lát a felhasználó.** Az új formátumú fájl, amelyet megváltoztattak, megcsonkítottak, átrendeztek vagy egy másik fájllal összekevertek, nem nyílik meg, és semmi sem marad meg belőle, kivéve, ha a felhasználó egy mappa megnyitását menet közben leállítja: ekkor a már elkészült fájlok megmaradnak (7.4. szakasz).

Mac vagy Windows rendszerű számítógépen, ha magát az alkalmazást leállítják egy fájl megnyitása közben (összeomlás vagy kényszerített kilépés miatt), a már megnyitott rész ideiglenes másolata a következő indításig ott maradhat abban a mappában, amelybe a megnyitás történt. Az alkalmazás minden ilyen másolatot feljegyez, mielőtt elkészíti, és a következő indításkor eltávolítja; ha nem éri el a mappát, a feloldás után minden indításkor közli a felhasználóval, hol van a másolat, amíg az el nem tűnik (4.8. és 8.2. szakasz). iPhone-on, iPaden és Androidon az alkalmazás a saját privát mappájába nyitja meg a fájlokat, és ezt a mappát minden indításkor kiüríti.

Az alkalmazás csak akkor nevez meg egy kapcsolatot küldőként, ha a fájlt az adott kapcsolat új kártyáján lévő kulcsokkal írták alá. Egyébként azt mutatja, hogy a küldő ismeretlen. A név csak annyira megbízható, mint a kártya: hasonlítsd össze a névjegykódot.

**Mi ellen nem véd.**

- Egy már feltört eszköz (kártevő, vagy valaki, aki irányítja az eszközt, amíg az alkalmazás fel van oldva).
- Bárki, akinél ott van a 24 helyreállítási szó, vagy a jelszó az eszközzel együtt; iPhone-on és iPaden bekapcsolt Face ID vagy Touch ID esetén bárki, akinél ott van az eszköz és annak jelkódja is.
- Amit a címzettek egy fájllal tesznek, miután megnyitották. A címzettek azt is megmutathatják másoknak, ki írta alá a fájlt.
- Ami egy fájlon kívülről látható: a mérete, a neve a lemezen, a dátumai, a tárolási helye és a küldés módja.
- Az elveszett jelszó, ha a helyreállítási szavak is elvesztek. Nincs szerver, és nincs más visszaút.
- Egy jövőbeli kvantumszámítógép annál az identitásnál, amelynek v3 előtti DID-je vagy névjegykártyája meg lett osztva, minden olyan régebbi formátumú (engine 1) fájlnál, amelynek fejléce ezt a DID-et nevezi meg, és annál a fájlnál, amelyet egy csak régi kártyáról ismert kapcsolatnak küldtek, mert annak a fájlnak a kulcsa a kapcsolat régi DID-jéhez van lezárva (3.2. szakasz). Kitett identitásnál az új helyreállítási szavak (egy új identitás) jelentik az egyetlen megoldást. Az sem segít, ha egy kapcsolatot az új kártyájával frissítesz: a régi DID-je rajta volt a régi kártyán, így a magja, és vele az új kulcsai is, kitéve maradnak. Csak az védi a későbbi fájlokat, ha a kapcsolat új identitást hoz létre, és megosztja annak kártyáját (8. szakasz).
- Bárki, aki később megszerzi egy identitás helyreállítási szavait vagy magját. Nincs előremutató titkosság (forward secrecy), és nincs visszavonás: a fájlok minden címzett hosszú életű, a magból készült kulcsaihoz vannak lezárva (minden kulcshelynek csak a küldő oldali része friss), így bárki, aki később megszerzi a 24 helyreállítási szót vagy a magot, megnyithat minden rögzített fájlt, amelyet ennek az identitásnak küldtek. Egy kiszivárgott identitást nem lehet visszavonni vagy lecserélni, csak új identitás létrehozásával, és a régi fájlok a régi identitással továbbra is olvashatók maradnak.
- Az algoritmusok olyan gyengeségei, amelyeket még senki sem talált meg. Két módszer együttes használata korlátozza a kárt, ha az egyiket feltörik (azoknál az identitásoknál, amelyeket nem érint a fenti korlát); azt nem tudja kizárni, hogy mindkettőben hiba legyen.

**Mi új a v3 titkosítási formátumban.** A v3 egy új fájlformátum, egy új névjegykártya, egy új névjegykód és az identitás jelszó alatti tárolásának új módja. Minden identitáshoz hozzáadja az ML-KEM-1024-et és az ML-DSA-87-et (a NIST ML-KEM és ML-DSA szabványainak legerősebb beállításait), az egész fájlt klasszikus aláírással és posztkvantum-aláírással is aláírja, a fájl minden részét minden más részéhez köti, csak hozzávetőleges tartományt mutat arról, hány személynek szól egy fájl és milyen hosszú a neve (a csak régi kártyáról ismert címzettek száma továbbra is pontosan látszik), és sokkal erősebb jelszóbeállításokkal tárolja az identitást. Emellett minden identitás X25519 és Ed25519 kulcsait saját címkéken keresztül készíti a magból, így minden identitás DID-je és névjegykódja egyszer megváltozik (2.3. szakasz). Minden korábbi verzióval készült `.vlt2` fájl továbbra is megnyílik.

**Erről a dokumentumról.** A Doughnut Forge 3.0.0-t írja le, azt a kiadást, amely bevezeti a v3 titkosítási formátumot. A Doughnut Forge még nem esett át külső biztonsági auditon: emberi kriptográfusok még nem végeztek auditot. A 11.7. szakaszban leírt felülvizsgálatokat MI-felülvizsgálók végezték. Minden szakasz rövid, közérthető összefoglalóval kezdődik, aztán megadja a teljes technikai részletet, és egy „Hogyan történik az ellenőrzés” résszel zárul: mit teszteltek, és hogyan. A végén szójegyzék található. Ebben a dokumentumban egy fájl megnyitása azt jelenti, amit az alkalmazás Visszafejtés funkciója tesz.

---

## 1. Tervezési elvek

**Röviden.** A Doughnut Forge teljes egészében az eszközön működik, minden kulcsot egyetlen titokból készít, és minden új fájlhoz és névjegykártyához egy régóta bevált („klasszikus”) módszert és egy posztkvantum-módszert használ együtt. Közzétett, széles körben használt szabványokra épül, és elutasít minden fájlt, kártyát vagy identitást, amelynek felépítése nem egyezik pontosan a formátumával.

1. **Mindig offline.** Az alkalmazás nem létesít saját hálózati kapcsolatot: nincs fiók, nincs bejelentkezés, nincs analitika, nincs összeomlás-jelentés, nincs frissítéskeresés. (Az Apple, a Google és a Microsoft az operációs rendszeren keresztül gyűjthet összeomlás-jelentéseket, ha a felhasználó ezt a rendszer saját beállításaiban engedi; maga az alkalmazás semmit sem küld. Hogy az ilyen jelentések olvashatók legyenek, minden iPhone- és iPad-build mellé odakerülnek az alkalmazás saját függvényeinek nevei, amelyek a feltöltéssel csak az Apple-hez jutnak el. A 3.0.0-s Mac-build nem tartalmazza őket.) Nincs szerver, amely kulcsokat tárolhatna, láthatná, ki kivel kommunikál, vagy amelyet bármi átadására lehetne kényszeríteni. iPhone-on, iPaden és Androidon a Doughnut Forge ingyenesen letölthető és használható, beleértve a szöveg titkosítását és bármi megnyitását, amit neked küldenek. A fájlok, fotók és videók titkosítása egyszeri vásárlás. A vásárlást teljes egészében az App Store vagy a Google Play intézi: az áruház saját alkalmazása és az operációs rendszer kommunikál az áruházzal. Az alkalmazás a rendszertől kérdezi le az árat, az áruház vásárlási ablakát és azt, hogy a vásárlás a fiók tulajdonában van-e; Androidon a vásárlást vissza is igazolja. iPhone-on és iPaden az alkalmazás csak olyan vásárlást fogad el, amelyet az App Store aláírt, és amely az eszközön átment a StoreKit vizsgálatán. Androidon az alkalmazás az eszközön minden vásárlást a Google Play aláírásával vet össze, az alkalmazásnak a Google Playből kapott nyilvános kulcsával. Ezt azelőtt teszi, hogy a fájltitkosítás bekapcsolna, vagy hogy a vásárlást visszaigazolná a Google Play felé. Az a vásárlás, amely ezen a vizsgálaton nem megy át, semmit sem ér. iPhone-on, iPaden és Androidon az elmentett vásárlást egy olyan kulcs pecsételi le, amelyet az eszköz biztonságos tárhelye őriz. Ha a pecsét nem egyezik, a fájltitkosítás vár, amíg az áruház meg nem erősíti a vásárlást. A szöveg titkosítása és bármi megnyitása, amit a felhasználónak küldenek, továbbra is működik. Az Apple vagy a Google látja, hogy az áruházfiók megvásárolta, mint bármely vásárlásnál; egyikük sem lát fájlokat, kulcsokat, kapcsolatokat vagy identitásokat, és az alkalmazás egyiküknek sem küld semmit. iPhone-on és iPaden vásárlásnak számít az is, ha az App Store vizsgálaton átment bejegyzése szerint az első letöltés a 3.0.0 előtt történt. A fájltitkosítás csak akkor tiltódik le újra, ha maga az áruház jelzi, hogy a vásárlás árát visszatérítették, vagy hogy az már nincs a fiók tulajdonában; ha az áruház nem érhető el, semmi sem változik. A szöveg titkosítása és bármi megnyitása, amit a felhasználónak küldenek, soha nem tiltódik le. A Mac és a Windows fizetős alkalmazás, amelyet egyszer kell megvenni az áruházában, alkalmazáson belüli vásárlás nélkül. Hogy mi mutatja ezt, az platformonként eltér. Minden platformon igaz, hogy az alkalmazás saját kódja nem tartalmaz hálózati hívást, és nem használ hálózati bővítményt, a tartalomszabályzata pedig csak az alkalmazás saját központi részéhez engedi kapcsolódni a képernyőit. Androidon a kiadási buildekből ráadásul kimarad az internethasználati engedély és a hálózati kapcsolatok megtekintésére vonatkozó engedély. Így maga az Android blokkolja az alkalmazás minden kapcsolatát, a vásárlási könyvtárét is. Macen, iPhone-on, iPaden és Windowson a rendszer nem blokkolja a kapcsolatokat (a Mac-alkalmazás sandbox-beállításai engedik a kimenő kapcsolatokat), így ott ez kizárólag az alkalmazás kódján múlik.
2. **Egy identitás, egy titokból.** A felhasználó identitása egyetlen 256 bites véletlen titok, amelynek neve mag (seed). Minden privát kulcs ebből készül, így a 24 helyreállítási szó minden kulcsot visszahoz, bármely eszközön.
3. **Alapértelmezetten hibrid.** A „hibrid” két, együtt használt módszert jelent. Minden kulcscsere (az a lépés, amely lehetővé teszi, hogy egy címzett, és csak ő, visszanyerje egy fájl kulcsát) egy klasszikus algoritmust és egy posztkvantum-algoritmust használ együtt, és minden v3 aláírás kétszer készül, mindkét fajtával egyszer. Egy támadónak mindkettőt fel kell törnie, kivéve annál az identitásnál, amelynek v3 előtti DID-je meg lett osztva: ezt a korlátot a 8. szakasz írja le.
4. **Szabványos elemek, nincsenek új primitívek.** A primitív egy alapvető kriptográfiai építőelem, például egy rejtjel. A Doughnut Forge az AES-256-GCM, X25519, Ed25519, ML-KEM (FIPS 203), ML-DSA (FIPS 204), SHA-2, HKDF és Argon2id algoritmusokat használja, karbantartott, nyílt forráskódú Rust-könyvtárakból. Ezeket kombinálja; nem talál ki rejtjeleket.
5. **Minden feladatra egy kulcs.** Minden kulcs egyetlen célt szolgál, és a saját HKDF-címkéje választja el minden más kulcstól (a HKDF egy szabványos függvény, amely egy titokból több független kulcsot készít).
6. **Elutasítás, nem találgatás.** Az a v3 csomag, v2 kártya vagy identitás, amelynek felépítése nem egyezik pontosan a formátumával, elutasításra kerül. (A lezárt metaadatok és a tárolt identitás JSON formátumú: olvasóik megkövetelik a saját mezőiket, és minden mást figyelmen kívül hagynak; 4.2. és 5.2. szakasz.) Egy fájlból semmi sem jelenik meg a képernyőn, nem kap nevet és nem marad meg, amíg minden ellenőrzésen át nem ment (a kivételeket a 4.8. szakasz adja meg).
7. **A korábbi verziókkal készült fájlok örökre megnyílnak.** Minden formátum, amelyet az alkalmazás valaha `.vlt2` fájlba írt, a v3-at is beleértve, olvasható marad. Egyetlen helyreállítási szó sem változik meg soha. A v3 egy kivételt tesz a kulcsoknál: az X25519 és Ed25519 kulcsok, és velük a DID és a névjegykód, egyszer megváltoznak egy gyengeség javítása érdekében (8. szakasz); a régi kulcsokhoz lezárt fájlok továbbra is megnyílnak.
8. **A központi rész mindent maga ellenőriz.** Az alkalmazás Rust nyelvű központi része nem bízik abban, amit az alkalmazás képernyői küldenek: feloldáskor maga olvassa be a tárolt identitást. Minden elérési utat, kulcsot és aláírást is maga ellenőriz. Egy általa készített identitást négy alkalommal ment el: amikor egy identitás létrejön (a helyreállítási szavak próbája után, vagy amikor a felhasználó kihagyja azt), helyreáll, új jelszót kap, vagy feloldáskor újraíródik (5.3. szakasz). Azon kívül, hogy törli, amikor a felhasználó törli az identitást (Identitás törlése, amelyet a központi rész csak addig enged, amíg az adott identitás fel van oldva), az egyetlen más változás, amelyet elment, a tárolt identitás új neve. A név a tárolt identitás egyetlen része, amely a képernyőktől érkezik; a központi rész a névszabályok alapján vizsgálja meg, amikor egy identitás létrejön, helyreáll vagy új nevet kap. Soha nem ment el olyan identitást, amelyet a képernyők küldenek, és soha nem ír felül egy másik tárolt identitást.

<details class="checked">
<summary>Hogyan történik az ellenőrzés</summary>

Automatizált tesztek átolvassák az Android-alkalmazás beállításait, és ellenőrzik, hogy a kiadási buildekből kimarad az internethasználati engedély és a hálózati kapcsolatok megtekintésére vonatkozó engedély. A vásárlási könyvtár mindkettőt hozzáadná. Az alkalmazás tartalomszabályzata, amely a konfigurációjában van megadva, csak az alkalmazás saját központi részéhez engedi kapcsolódni a képernyőit; ezt egyetlen automatizált teszt sem olvassa. Automatizált tesztek vizsgálják, hogy a feloldási parancsok nem vesznek át identitást a képernyőktől, hanem a tároltat olvassák be. Más tesztek azt vizsgálják, hogy egyetlen parancs sem ment el a képernyőktől kapott identitást, hogy a létrehozás pontosan azt az identitást menti el, amelyet a központi rész készített, és csak a helyreállítási szavak próbája után vagy azután, hogy a felhasználó a kihagyást választja, hogy egy másik tárolt identitás fölé történő helyreállítást a rendszer elutasítja, és semmit sem nyit meg, valamint hogy a létrehozás és a helyreállítás elutasít minden olyan nevet, amelyet az alkalmazás névszabályai elutasítanak (a két végén lévő szóközöket, tabulátorokat és sortöréseket nem számítva: 64 karakternél hosszabbat, semmi láthatót nem tartalmazót, vagy vezérlő- vagy irányjelző karaktert tartalmazót), még mielőtt bármilyen kulcs elkészülne, vagy bármelyik helyreállítási szót felhasználnák. Automatizált tesztek vizsgálják, hogy az alkalmazás központi része elutasítja a fájltitkosítást, amíg az le van tiltva, bármit küldenek is a képernyők, hogy a szöveg titkosítása soha nem tiltódik le, és hogy Macen és Windowson soha semmi nem tiltódik le. iPhone-on és iPaden tesztek vizsgálják, hogy vásárlásnak számít, ha az App Store vizsgálaton átment bejegyzése szerint az első letöltés a 3.0.0 előtt történt. Tesztek azt is vizsgálják, hogy a fájltitkosítás csak az áruház saját, egyértelmű válaszára tiltódik le újra (Androidon csak akkor, ha a Google Play válaszol, és a vásárlás nincs a listában; soha nem hiba, offline állapot vagy nem egyértelmű válasz esetén), és hogy a vásárlás visszaigazolása csak akkor történik meg, amikor a Google Play fizetettként jelzi. Más tesztek azt vizsgálják, hogy az elmentett vásárlás és a lepecsételt másolata mindig együtt íródik ki. Egy kulcs, amely egy pillanatig nem olvasható, soha nem tilt le semmit. Ha a kulcs hiányzik, vagy az elmentett vásárlást az alkalmazáson kívül megváltoztatták, a fájltitkosítás az áruház válaszára vár. Más tesztek azt vizsgálják, hogy minden androidos vásárlást a Google Play aláírásával vetnek össze, mielőtt számítana, vagy mielőtt visszaigazolnák. Az a vásárlás, amely ezen a vizsgálaton nem megy át, soha nem kapcsolja be a fájltitkosítást, és soha nem is kapcsolja ki újra. iPhone-on és iPaden a vizsgálat a StoreKit sajátja; a tesztek azt fedik le, hogyan alkalmazza az alkalmazás központi része a StoreKit válaszát, nem azt a Swift-kódot, amely beolvassa. A többi elv ellenőrzése az adott elvet leíró szakaszban található.

</details>

---

## 2. Kulcsok a helyreállítási szavakból

**Röviden.** A felhasználó identitása egyetlen, 32 véletlen bájtból álló titok. A 24 helyreállítási szó ugyanez a titok szavakként leírva, így minden kulcsot visszahoz. A v3 két új kulcsot ad hozzá, amelyek ugyanebből a titokból készülnek, és a két klasszikus kulcsot mostantól saját címkéken keresztül készíti belőle, ahelyett hogy magát a titkot használná kulcsként. Senkinek sem kell új biztonsági mentést készítenie. Az identitás nyilvános neve (a DID-je) és a névjegykódja egyszer, a v3-ban megváltozik.

### 2.1 A mag

Az identitás egyetlen 32 bájtos mag, amelyet az identitás létrehozásakor az operációs rendszer biztonságos véletlenforrásából vesz az alkalmazás. A 24 helyreállítási szó ez a mag az angol BIP-39 szólistával leírva (ez egy 2048 szóból álló, közzétett szabványos lista): a szavak magát a magot kódolják, a BIP-39 ellenőrzőösszegével, így a szavakból történő helyreállítás pontosan ugyanazt a 32 bájtot adja vissza.

A mag soha nincs titkosítatlanul tárolva. Az eszközön csak az identitásblobban van, a felhasználó jelszava alatt lezárva (5. szakasz). Amíg az alkalmazás fel van oldva, zárolt, védett memóriában van (ezt a libsodium könyvtár biztosítja), és az alkalmazás zárolásakor törlődik.

### 2.2 Mi készül a magból

<figure class="diagram">
<svg viewBox="0 0 810 515" role="img" aria-labelledby="keys-title">
<title id="keys-title">Minden kulcs a magból készül, a mag pedig a 24 helyreállítási szó</title>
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
<text x="110" y="35" text-anchor="middle">24 helyreállítási szó</text>
<text x="122" y="80" font-size="12" fill="#64748b">BIP-39: ugyanaz a 32 bájt</text>
<text x="110" y="125" text-anchor="middle">Mag (32 bájt)</text>
<text x="122" y="170" font-size="12" fill="#64748b">HKDF, címke: doughnut-forge v3 x25519 secret</text>
<text x="480" y="181">X25519-kulcspár (a v3-ban módosult)</text>
<text x="122" y="214" font-size="12" fill="#64748b">HKDF, címke: doughnut-forge v3 ed25519 seed</text>
<text x="480" y="225">Ed25519-aláírókulcs (a v3-ban módosult)</text>
<text x="122" y="258" font-size="12" fill="#64748b">HKDF, címke: doughnut-forge ml-kem-768 seed</text>
<text x="480" y="269">ML-KEM-768-kulcspár</text>
<text x="122" y="302" font-size="12" fill="#64748b">HKDF, címke: doughnut-forge v3 ml-kem-1024 seed</text>
<text x="480" y="313">ML-KEM-1024-kulcspár (új a v3-ban)</text>
<text x="122" y="346" font-size="12" fill="#64748b">HKDF, címke: doughnut-forge v3 ml-dsa-87 seed</text>
<text x="480" y="357">ML-DSA-87-kulcspár (új a v3-ban)</text>
<text x="122" y="390" font-size="12" fill="#64748b">HKDF, címke: doughnut-forge contact-store v1</text>
<text x="480" y="401">Kapcsolattár-kulcs</text>
<text x="122" y="434" font-size="12" fill="#64748b">HKDF, címke: doughnut-forge contact-store id v1</text>
<text x="480" y="445">A kapcsolattár fájlneve</text>
<text x="480" y="491">DID (az identitás nyilvános neve)</text>
</g></svg>
</figure>

| Kulcs | Hogyan készül | Mióta | Változik a v3-ban? |
|---|---|---|---|
| **X25519-kulcspár** | HKDF-SHA256 (só nélkül, a mag, címke: `doughnut-forge v3 x25519 secret`) 32 bájtra, X25519 titokként használva (az X25519 könyvtár elvégzi rajta a clampinget, ahogy az RFC 7748 előírja). A v3 előtt: maga a mag volt az X25519 titok | **v3** | Módosult |
| **Ed25519-aláírókulcs** | HKDF-SHA256 (só nélkül, a mag, címke: `doughnut-forge v3 ed25519 seed`) 32 bájtra, Ed25519 titkos kulcsként használva (RFC 8032). A v3 előtt: maga a mag volt az Ed25519 titkos kulcs | **v3** | Módosult |
| ML-KEM-768-kulcspár | HKDF-SHA256 (só nélkül, a mag, címke: `doughnut-forge ml-kem-768 seed`) 64 bájtra, FIPS 203 magként használva (d, majd z) | első kiadás | Nem |
| DID | `did:forge:z` + az 1218 bájt (0x12 0x01, X25519 nyilvános kulcs, ML-KEM-768 nyilvános kulcs) base58 kódolása (Bitcoin-ábécé) | első kiadás | Ugyanaz a felépítés; a v3-ban egyszer megváltozott, mert az X25519 nyilvános kulcsa az új |
| Kapcsolattár-kulcs | HKDF-SHA256 (só nélkül, a mag, címke: `doughnut-forge contact-store v1`) 32 bájtra | 0.4.x | Nem |
| A kapcsolattár fájlneve | a HKDF-SHA256 kimenetének 8 bájtja (só nélkül, a mag, címke: `doughnut-forge contact-store id v1`) | 0.4.x | Nem |
| **ML-KEM-1024-kulcspár** | HKDF-SHA256 (só nélkül, a mag, címke: `doughnut-forge v3 ml-kem-1024 seed`) 64 bájtra, FIPS 203 magként használva (d, majd z) | **v3** | Új |
| **ML-DSA-87-kulcspár** | HKDF-SHA256 (só nélkül, a mag, címke: `doughnut-forge v3 ml-dsa-87 seed`) 32 bájtra, FIPS 204 magként használva (ξ) | **v3** | Új |

A DID (decentralizált azonosító, decentralised identifier) az identitás nyilvános neve: egy karakterlánc, amelyet bárki birtokolhat, és amely a felhasználó két nyilvános kulcsát nevezi meg (X25519 és ML-KEM-768). A kulcspár egy titokban tartott privát kulcsból és a hozzá tartozó, megosztható nyilvános kulcsból áll.

### 2.3 Mit jelent ez

- **Ami marad.** Az ML-KEM-768 kulcs, a kapcsolattár-kulcs és a kapcsolattár fájlneve bájtról bájtra ugyanaz, mint amit minden olyan kiadott verzió készít, amelyben megvannak.
- **Egyetlen kulcs sem, amelyet a v3 közzétesz vagy új fájlokhoz használ, maga a mag.** A v3 előtt maga a mag volt az X25519 titok és az Ed25519 titkos kulcs. A v3-ban minden kulcs a magból készül, HKDF-en keresztül, saját címkével. Hogy miért, azt a 8. szakasz magyarázza el („Egy kiadás előtt megtalált és javított gyengeség”).
- **Senki sem készít új biztonsági mentést.** Az új X25519, Ed25519, ML-KEM-1024 és ML-DSA-87 kulcsok ugyanabból a magból készülnek, saját címkéken keresztül, így a felhasználók meglévő helyreállítási szavai visszaállítják őket.
- **Az új címkék egyszer szerepelnek.** Minden új címke pontosan egyszer szerepel az alkalmazásban, és eltér minden más címkétől.
- **Örökre rögzítve.** A négy új címke, a 64 bájtos ML-KEM magforma és a 32 bájtos ML-DSA magforma nem változhat meg a v3 megjelenése után, mert a megváltoztatásuk minden identitás kulcsait megváltoztatná.
- **A DID-ek és a névjegykódok egyszer megváltoznak.** A DID továbbra is csak egy X25519 nyilvános kulcsot és az ML-KEM-768 nyilvános kulcsot nevezi meg, ugyanabban a felépítésben. A v3-ban az X25519 nyilvános kulcsa az új, HKDF-en keresztül készült kulcs, az ML-KEM-768 kulcsa pedig változatlan, így minden identitás DID-je, és vele a névjegykódja, egyszer megváltozik, a v3-ban. A v3-ban történő első feloldáskor a tárolt identitás újraíródik, hogy az új DID-et nevezze meg (5.3. szakasz). Az ML-KEM-1024 és ML-DSA-87 kulcsok a v2 névjegykártyán utaznak (6. szakasz), nem a DID-ben.
- **A régi fájlok továbbra is megnyílnak.** A v3 előtt készült fájlokat a régi X25519 kulcshoz zárták le. Az alkalmazás továbbra is elkészíti a régi kulcsot a magból (magát a magot X25519 titokként használva), csak a memóriában, hogy megnyissa a hozzá lezárt fájlokat (a v3 előtt készült fájlokat, és azokat az új fájlokat, amelyeket olyanok küldenek, akiknél még a régi kártya van), és hogy felismerje a régi DID-et, majd utána eldobja. Soha nem teszi közzé: soha nem kerül DID-be, névjegykártyába, névjegykódba vagy fájlba, és az alkalmazás nem hajlandó kártyát vagy névjegykódot készíteni a régi DID-hez.
- **A korlát.** A v3 előtt megosztott DID-et vagy kártyát nem lehet visszahívni. Annál az identitásnál, amelynek régi DID-je meg lett osztva, a javítás nem szünteti meg a gyengeséget; csak új helyreállítási szavak (egy új identitás) szüntetik meg (8. szakasz).

<details class="checked">
<summary>Hogyan történik az ellenőrzés</summary>

A korábbi kiadások által készített tesztidentitásokat befagyasztott fájlokként őrzik, és automatizált tesztek vizsgálják, hogy minden kulcs, amely nem változott, még mindig pontosan ugyanaz, és hogy a régi DID-et az alkalmazás továbbra is az identitás sajátjaként ismeri fel. Az új X25519 és Ed25519 nyilvános kulcsokat és az új DID-et külön kiszámított értékekkel vetik össze, amelyeket egy olyan generátor állít elő, amely maga futtatja a HKDF-et, nem az alkalmazás kódján keresztül. További tesztek azt vizsgálják, hogy egyetlen közzétett érték (a DID, a v2 kártya, a névjegykód által lefedett kulcsok, egy csomag) sem tartalmaz 8 bájtos közös sorozatot a maggal, az új titkokkal vagy a régi nyilvános kulcsokkal; hogy az alkalmazás kódja csak egyetlen modulban használja a magot közvetlenül kulcsként, abban, amely megnyitja és felismeri azt, ami a v3 előtt készült; és szimulálják a 8. szakaszban leírt támadást: egy régi DID-ből kiindulva a jelölt magok között ott van a valódi mag, egy új DID-ből kiindulva egyik sem az. A két új posztkvantum-kulcs rögzített, várt értékekhez van kötve. Az ML-KEM és ML-DSA egy második, független implementációja (csak tesztelésre használják, soha nem az alkalmazásban) önállóan elkészíti az új kulcsokat ugyanazokból a magokból, és azonos kulcsokat kell kapnia. Egy teszt az alkalmazás kódjának átolvasásával azt is ellenőrzi, hogy minden új címke pontosan egyszer szerepel, és eltér minden más címkétől.

</details>

---

## 3. Az algoritmusok, és miért ezekre esett a választás

**Röviden.** A fájlokat AES-256 zárja le, a legszélesebb körben használt modern rejtjel. Minden fájl kulcsát kétszeres védelem óvja: egyszer egy régóta megbízható módszer, egyszer pedig egy újabb, amelyet úgy terveztek, hogy ellenálljon a jövőbeli kvantumszámítógépeknek, és minden fájl ugyanígy, kétféleképpen van aláírva. A jelszavakat egy olyan függvény nyújtja meg, amely minden találgatást idő- és memóriaigényessé tesz. A pontos neveket az alábbi táblázat tartalmazza.

| Feladat | Algoritmus | Paraméterek |
|---|---|---|
| A tartalom, a metaadatok, a kulcshelyek, a zárórész és az identitás titkosítása | AES-256-GCM | 256 bites kulcs, 96 bites nonce, 128 bites tag |
| Kulcscsere egy címzett felé | X25519 + ML-KEM-1024 (régi kártyáról ismert kapcsolatoknál ML-KEM-768) | ML-KEM-1024: NIST 5. kategória (ML-KEM-768: 3. kategória); X25519 kb. 128 bites klasszikus |
| Aláírások fájlokon és kártyákon | Ed25519 + ML-DSA-87, mindkettő kötelező | NIST 5. kategória az ML-DSA-87-nél |
| Jelszóból kulcs | Argon2id | 256 MiB, 3 menet, 1 sáv (új identitások, és minden identitás a 3.0.0-ban történő első feloldása után) |
| Kulcsszármaztatás és címkézés | HKDF-SHA256 | RFC 5869 |
| Hash-ek | SHA-512 (fejléc-hash, tartalomátirat), SHA-256 (a HKDF-en belül, a kulcshely-kötés, névjegykódok) | |

A NIST biztonsági kategóriái 1-től 5-ig terjednek; az 5. kategória a legmagasabb, erősségében az AES-256-hoz mérhető.

### 3.1 AES-256-GCM

Az AES-GCM a legszélesebb körben implementált ilyen típusú rejtjel, gyors minden platformon, amelyen az alkalmazás fut, és maga ellenőrzi a kimenetét: minden titkosított üzenet egy 16 bájtos taget hordoz, és ha a titkosított bájtok vagy a hozzájuk kötött extra adatok (a kapcsolódó adatok) bármilyen módon megváltoznak, a visszafejtés sikertelen. A 256 bites kulcs széles tartalékot hagy, egy Grover-keresést futtató kvantumszámítógéppel szemben is, amely az AES-hez hasonló rejtjelek elleni legjobb ismert kvantumtámadás.

Az AES-GCM-nek két ismert gyenge pontja van, és a v3 a felépítésével mindkettőt lezárja:

- **Az ismétlődő nonce végzetes.** A nonce egy „egyszer használt szám” (number used once): olyan érték, amely ugyanazon kulcs alatt soha nem ismétlődhet. A v3-ban minden kulcs, amely rögzített nonce-ot használ, pontosan egy üzenetet titkosít (minden kulcshely, a metaadatok és a zárórész); az identitásblob minden burkoláskor friss véletlen nonce-ot és friss sót használ; a kapcsolattár minden mentéskor friss, véletlen 96 bites nonce-ot használ egyetlen hosszú életű kulcs alatt, ahol az ismétlődés esélye elhanyagolható annyi mentésnél, amennyit egy felhasználó végez; a darabkulcs pedig egy 64 bites számlálót használ, amely nem hajlandó körbefordulni (4.6. szakasz).
- **Az AES-GCM nem kötelezi el magát a kulcsa mellett.** Egy titkosított szöveget úgy is fel lehet építeni, hogy két különböző kulccsal is visszafejthető legyen. A v3 a fejlécben, az aláírt részen belül eltárol egy elkötelezést a fájl kulcsára, és az olvasó ezt ellenőrzi, mielőtt bármilyen visszafejtett adatban megbízna (4.5. szakasz).

### 3.2 X25519 + ML-KEM-1024 (és ML-KEM-768)

A fájl kulcsának minden címzetthez tartozó példányát egyszerre két kulcscsere védi: az X25519 (elliptikus görbéken alapuló Diffie–Hellman, jól tanulmányozott és széles körben elterjedt) és az ML-KEM (a rácsalapú kulcsbeágyazási mechanizmus, amelyet a NIST a FIPS 203-ban szabványosított). A két közös titkot úgy kombinálja, hogy az eredmény a tervezés szerint titokban maradjon, amíg bármelyikük biztonságos marad (4.4. szakasz). Az X25519 véd egy fiatal posztkvantum-algoritmusban később felfedezett hiba ellen; az ML-KEM véd egy jövőbeli, az X25519 feltörésére képes kvantumszámítógép ellen. A v3 óta ez azért érvényes, mert egy identitás X25519 kulcsának feltörése csak azt a kulcsot adja meg, amely HKDF-en keresztül készül a magból, nem magát a magot. Nem érvényes arra az identitásra, amelynek v3 előtti DID-je meg lett osztva, sem azokra az engine 1 fájlokra, amelyek fejléce ezt a régi DID-et nevezi meg: ott egy kvantumszámítógép visszanyerhetné a magot, és vele az ML-KEM kulcsokat (8. szakasz, „Egy kiadás előtt megtalált és javított gyengeség”).

A v3 minden identitáshoz az **ML-KEM-1024**-et használja (NIST 5. biztonsági kategória, az a paraméterkészlet, amelyet az amerikai NSA CNSA 2.0 csomagja megnevez). Az **ML-KEM-768** (3. kategória) csak egy esetben marad használatban: amikor egy olyan kapcsolatnak küld az alkalmazás, akit csak egy régi (v1) kártyáról ismer, és akinek az ML-KEM-1024 kulcsával az alkalmazás nem rendelkezik. Ennek a kapcsolatnak az ML-KEM-768 kulcsa a DID-jéből származik. Amikor a kapcsolat megosztja a v2 kártyáját, a „Névjegykártya frissítése” lecseréli vele a régi kapcsolatot, megtartva a kapcsolat nevét, és az ennek a kapcsolatnak küldött fájlok ezután ML-KEM-1024-et használnak. Ha a kártyát ehelyett a „Kapcsolat hozzáadása” segítségével külön kapcsolatként adják hozzá, a régi kapcsolat megmarad, „Régi kártya: kérj újat” jelöléssel, és a neki küldött fájlok továbbra is ilyen típusú kulcshelyet használnak, amíg el nem távolítják. Az ilyen típusú kulcshelynek saját korlátja van: a kapcsolat régi DID-jében lévő X25519 kulcshoz van lezárva, ami a kapcsolat közvetlenül használt magja (8. szakasz, „Egy kiadás előtt megtalált és javított gyengeség”). Egy elég nagy kvantumszámítógép, vagy a Curve25519 klasszikus feltörése visszanyerhetné a kapcsolat magját a régi DID-ből, és megnyithatná a kulcshelyet, így ennél a kulcshelynél a hibrid megoldás nem nyújt védelmet egy ilyen támadóval szemben, még akkor sem, ha a küldő a v3-at használja. Ezt az sem szünteti meg, ha a kapcsolatot az új kártyájával frissítik: a régi DID-je rajta volt a régi kártyán, így a magja, és vele az új kulcsai is, kitéve maradnak. Csak az szünteti meg a későbbi fájloknál, ha a kapcsolat új identitást hoz létre (új helyreállítási szavakkal), és megosztja annak kártyáját.

### 3.3 Ed25519 + ML-DSA-87

Minden v3 fájl és minden v2 névjegykártya két aláírást hordoz ugyanarról az üzenetről: Ed25519 (RFC 8032) és ML-DSA-87 (FIPS 204, NIST 5. kategória, a CNSA 2.0 paraméterkészlete). Az ML-DSA-87-et tiszta ML-DSA-ként használja (a FIPS 204 külső interfésze kontextus-karakterlánccal), nem HashML-DSA-ként. Mindkettőnek érvényesnek kell lennie; ha bármelyik nem az, a fájlt vagy a kártyát elutasítja. Aki hamis aláírást akar készíteni, annak tehát egy klasszikus sémát és egy posztkvantum-sémát is fel kell törnie, ugyanazzal a korláttal: annál az identitásnál, amelynek v3 előtti DID-je meg lett osztva, egy kvantumszámítógép, amely visszanyeri a magot, mindkét aláírókulcsot is megszerzi (8. szakasz).

- Az Ed25519 aláírásokat szigorú módban ellenőrzi, amely elutasítja a nem szabványos formában írt aláírásokat és a kis rendű nyilvános kulcsokat (gyenge kulcsokat, amelyekkel egy aláírás több üzenetre is érvényesnek fogadható el).
- Az ML-DSA-87 minden felhasználáshoz saját kontextus-karakterlánccal ír alá és ellenőriz (`doughnut-forge v3 package`, `doughnut-forge card v2`), így az egyik célra készült aláírás nem használható fel egy másikra.

### 3.4 Fedezett ML-DSA-aláírás

Az ML-DSA aláírhat determinisztikusan, vagy „fedezetten” (hedged), minden aláírásba 32 friss véletlen bájtot keverve. A v3 mindig fedezetten ír alá, a véletlen bájtokat az alkalmazás egyetlen véletlenforrásából véve (10. szakasz), soha nem egy könyvtár saját generátorából. A fedezett aláírás a FIPS 204 alapértelmezése, és megnehezíti az aláírás elleni hibainjektálásos és oldalcsatornás támadásokat. Az Ed25519 aláírás determinisztikus, ahogy az RFC 8032 meghatározza.

### 3.5 Argon2id

Az identitást védő jelszót az Argon2id (RFC 9106) nyújtja meg, az Argon2 ajánlott változata; az Argon2 a Password Hashing Competition versenyt megnyert, memóriaigényes (memory-hard) függvény. A memóriaigényes azt jelenti, hogy minden jelszótalálgatáshoz nagy memóriablokk kell, ami korlátozza, mennyivel gyorsabban találgathat a speciális hardver. Az új identitások, és minden identitás a 3.0.0-ban történő első feloldása után, **256 MiB memóriát, 3 menetet és 1 sávot** használnak, friss 16 bájtos sóval (egy véletlen értékkel, amely minden tárolt identitás kulcsát eltérővé teszi, még ugyanazon jelszó esetén is) és 32 bájtos kimenettel (5. szakasz). A beállítást az erősség javára választották a sebességgel szemben, és Macen, az Android-emulátoron, egy Pixel 6a-n és az iOS Simulatoron mérték (9.6. szakasz).

### 3.6 SHA-256, SHA-512 és HKDF

A hash-függvény bármilyen bemenetet rövid, rögzített hosszúságú ujjlenyomattá alakít; bármelyik bemeneti bájt megváltoztatása teljesen megváltoztatja az ujjlenyomatot.

- A **HKDF-SHA256** egy titokból több független kulcsot készít, mindegyiket a saját címkéjéhez kötve. A v3 az új identitáskulcsokhoz, a fájl alkulcsaihoz, az elkötelezéshez és minden kulcshely burkolókulcsához használja.
- Az **SHA-512** az egész fejlécet (`H_hdr`) és a titkosított darabok folyamát (a `T` átiratot) hash-eli, és az aláírások ezeket a hash-eket fedik le. A 64 bájtos kimenete széles tartalékot ad az ütközésekkel szemben.
- Az **SHA-256** a címzett ML-KEM nyilvános kulcsát és titkosított szövegét hash-eli a kulcshely-kötésen belül, és ez készíti a névjegykódokat.

### 3.7 Megjegyzés a könyvtárakról

A posztkvantum-kód a RustCrypto `ml-kem` és `ml-dsa` könyvtáraiból származik. Mindkettő fiatal: egyik sem érte még el az 1.0-s verziót (`ml-kem` 0.3.x, `ml-dsa` 0.1.x). Ezért mindkettőt a NIST saját tesztadataival és egy második, független implementációval (libcrux) is összevetik, minden tesztplatformon (11. szakasz). A libcrux csak a tesztekben szerepel, és soha nem kerül bele az alkalmazásba.

<details class="checked">
<summary>Hogyan történik az ellenőrzés</summary>

Az ML-KEM-768, az ML-KEM-1024 és az ML-DSA-87 ellenőrzése a NIST közzétett tesztadataival történik: a kulcsgenerálásnak, a beágyazásnak és a kibontásnak, az aláírásnak és az aláírás-ellenőrzésnek mind a NIST pontos válaszait kell adnia. Keresztellenőrzésük a libcruxszal, egy második, független implementációval is megtörténik: 3 rögzített és 200 friss véletlen mag esetén mindkettőnek azonos kulcsokat, titkosított szövegeket, közös titkokat és aláírásokat kell adnia, és mindkettőnek el kell fogadnia a másik kimenetét. Automatizált tesztek ellenőrzik, hogy a gyenge (kis rendű) nyilvános kulccsal készült Ed25519 aláírást, amelyet egy egyszerű ellenőrzés bármely üzenetre elfogadna, az alkalmazás elutasítja, hogy a kontextus-karakterlánc nélkül készült ML-DSA-87 aláírást is elutasítja, és hogy ugyanannak az üzenetnek két aláírása különbözik (mert az aláírás fedezett), miközben mindkettő érvényes.

</details>

---

## 4. A v3 fájlformátum

**Röviden.** Egy v3 fájlnak négy része van: egy rövid nyitórész, egy fejléc, amely a fájl kulcsának lezárt példányait tartalmazza, a titkosított tartalom darabokban, és egy záró blokk az aláírásokkal. Minden rész minden más részhez kötve van, így egyetlen darabot sem lehet megváltoztatni, áthelyezni, eltávolítani vagy egy másik fájlból kölcsönvenni anélkül, hogy az alkalmazás elutasítaná a fájlt. A fejléc ki van töltve, így csak hozzávetőleges tartományt mutat arról, hány személynek szól a fájl és milyen hosszú a neve. Egy kivétel: a csak régi kártyáról ismert címzettek száma pontosan látszik (4.3. szakasz).

Egy v3 fájl (alább: csomag) egyetlen fájl, vagy jegyzet esetén ugyanezek a bájtok szövegként: szabványos Base64 kitöltéssel (RFC 4648), külön sorban a `-----BEGIN FORGE ENCLAVE-----` és a `-----END FORGE ENCLAVE-----` között. A benne lévő hasznos adat a fájl nyers bájtjai, egy tar archívumba csomagolt mappa, vagy egy jegyzet UTF-8 szövege (4.6. szakasz). Megtartja a `VLT2` azonosítót (magic: a fájltípust jelölő négy bájt) és a `.vlt2` kiterjesztést, így a fájltársítások minden platformon változatlanok maradnak, és a bevezető részében „engine 3”-at jelez.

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

Az egész számok little-endian sorrendűek, hacsak nincs BE (big-endian) jelölés. A `||` összefűzést jelent.

### 4.1 Az A rész: bevezető (12 bájt)

| Eltolás | Méret | Mező | Érték |
|---|---|---|---|
| 0 | 4 | magic | `VLT2` |
| 4 | 2 | engine | 3 |
| 6 | 2 | suite | 1 |
| 8 | 4 | header_len | a B rész hossza, legfeljebb 10 MiB |

A **suite 1** a következőket jelenti: X25519 + ML-KEM-1024 (kind 2) vagy X25519 + ML-KEM-768 (kind 1) kulcshelyek, AES-256-GCM, HKDF-SHA256, SHA-512 fejléc-hash és átirat, valamint Ed25519 + ML-DSA-87 aláírások. Az olvasó csak az általa ismert suite-okat fogadja el (ma: suite 1), minden mást „Újabb verzióval készült” hibaként jelez, mielőtt bármilyen kulccsal próbálkozna. Egy későbbi suite (például egy tartalék kulcscsere) újabb engine-verzió nélkül is hozzáadható.

### 4.2 A B rész: fejléc

| Méret | Mező | Megjegyzés |
|---|---|---|
| 32 | file_salt | friss véletlen érték; az összes alábbi HKDF sója |
| 2 | slot_count | kitöltött szám (4.3. szakasz), 4-től 1024-ig |
| slot_count × 1169 vagy 1649 | slots | összekeverve; lásd 4.4 |
| 32 | commitment | HKDF(csomagkulcs, file_salt, `doughnut-forge v3 commit`) |
| 4 | meta_len | a meta_ct hossza (kitöltött metaadatok + 16 bájtos tag) |
| meta_len | meta_ct | AES-256-GCM(K_meta, 12 nulla bájtból álló nonce, kitöltött metaadatok): titkosított szöveg \|\| 16 bájtos tag |

A metaadatok lezárásakor kapcsolódó adatként az egész A rész és a B rész szolgál, az elkötelezéssel bezárólag, így ha a só, egy kulcshely, a szám vagy az elkötelezés megváltozik, a metaadatok nem nyílnak meg.

Maguk a metaadatok egy kis UTF-8 JSON objektumot alkotnak, a következő mezőkkel:

| Mező | Érték |
|---|---|
| `real_name` | az eredeti név (karakterlánc) |
| `original_extension` | a kiterjesztése (karakterlánc), vagy `null` |
| `mime_type` | rögzített médiatípus (karakterlánc): `application/octet-stream` fájlnál, `application/x-tar` mappánál, `text/plain` jegyzetnél |
| `lucide_icon` | egy ikon neve (karakterlánc) |
| `payload_type` | `"text"` (jegyzet), `"file"` vagy `"directory"` (mappa) |

Az olvasó megköveteli ezeket a mezőket (az `original_extension` lehet `null`, vagy el is maradhat), és minden mást figyelmen kívül hagy; a kulcsok sorrendje és a szóközök nem számítanak. Nincs tárolt azonosító: a folyamatazonosító, amelyet az alkalmazás munka közben használ, egy külön véletlen érték, amelyet csak a memóriában tart.

### 4.3 Kitöltés: a kulcshelyek száma és a metaadatok

Kitöltés nélkül a fejléc megmutatná, hány személy nyithat meg egy csomagot, és nagyjából milyen hosszú a fájl neve. A v3 mindkettőt rögzített lépcsők mögé rejti.

**A kulcshelyek száma.** A kulcshelyek számát felfelé kerekíti 4-re, 8-ra, 16-ra, 32-re vagy 64-re, azon felül pedig 64 következő többszörösére, legfeljebb 1024-ig. A további kulcshelyek álkulcshelyek: kind 2 kulcshelyek, amelyeket ugyanaz a kód zár le egy friss véletlenből készült, eldobható ML-KEM-1024 és X25519 kulcspárhoz, és amelyek mindegyike 32 véletlen bájtot burkol. Ugyanakkorák, mint a valódi kind 2 kulcshelyek, és úgy tervezték őket, hogy ugyanolyannak tűnjenek. Az író ezután összekeveri a kulcshelyeket, a valódiakat és az álkulcshelyeket, egy Fisher–Yates keveréssel, amely elveti a torzítást okozó húzásokat, így minden sorrend egyformán valószínű, és egy kulcshely helyzete semmit sem árul el. Az olvasó sorban próbálja a kulcshelyeket, amíg az egyik meg nem nyílik; egy álkulcshely soha nem nyílik meg. Az olvasó elutasítja azt a kulcshelyszámot, amely nem a kitöltött számok egyike.

**Metaadatok.** A metaadat-JSON-t egy 0x80 bájt és nulla bájtok követik, az 512, 1024, 2048, ... bájtos méretek közül a legkisebbig, amelybe belefér (legfeljebb 8 MiB). Az olvasó minden más kitöltést elutasít.

Amit a kitöltés nem rejt el: a kulcshely típusbájtja titkosítatlan, és az álkulcshelyek mindig kind 2 típusúak, így a kind 1 kulcshelyek száma pontosan megmutatja, hány címzett ismert csak régi kártyáról (azt nem, hogy kik). Lásd a 8.3. szakaszt.

### 4.4 Kulcshelyek

Minden címzett, és a küldő is, egy-egy kulcshelyet kap, amely a számára burkolt csomagkulcsot tartalmazza (más néven DEK, data encryption key, adattitkosító kulcs: 32 véletlen bájt). Aki kétszer szerepel a listán, egy kulcshelyet kap.

| Méret | Mező |
|---|---|
| 1 | kind: 1 = X25519 + ML-KEM-768; 2 = X25519 + ML-KEM-1024 |
| 32 | efemer X25519 nyilvános kulcs (minden kulcshelyhez friss) |
| 1088 (kind 1) vagy 1568 (kind 2) | ML-KEM titkosított szöveg |
| 48 | burkolt csomagkulcs: 32 bájt + 16 bájtos tag |

Egy kulcshely 1169 bájt (kind 1) vagy 1649 bájt (kind 2). A küldő saját kulcshelye mindig kind 2. A kind 1-et csak olyan kapcsolatnál használja, akit az alkalmazás csak egy régi (v1) kártyáról ismer, és ez a kulcshely a kapcsolat régi DID-jében lévő X25519 és ML-KEM-768 kulcsokhoz van lezárva; egy kvantumszámítógéppel vagy a Curve25519 klasszikus feltörésével szemben nem nyújt védelmet, ha a támadónál megvan ez a régi DID (3.2. szakasz). Az „efemer” azt jelenti, hogy erre az egy felhasználásra frissen készül, majd eldobják.

**A kombináló.** Minden kulcshelynél:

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

A `kind` egyetlen bájt az info-ban és az AAD-ben is. Az AAD-ben lévő `"VLT2" || engine || suite` ugyanaz a 8 bájt, amely a bevezetőt nyitja (4.1. szakasz).

- A felépítés az X-Wing és az IETF általános hibrid kombinálója mintájára készült, anélkül hogy bármelyikkel azonos lenne (a saját kombinálója a HKDF-SHA256, így azok bizonyításai nem vihetők át közvetlenül): a burkolókulcs mindkét közös titoktól függ, és mindkét X25519 nyilvános kulcshoz, az ML-KEM nyilvános kulcshoz és annak titkosított szövegéhez kötve van, így a tervezés szerint titokban marad, ha akár az X25519, akár az ML-KEM biztonságos marad.
- A csupa nulla (kis rendű) X25519 eredményt elutasítja, lezáráskor és megnyitáskor is.
- A címzett ML-KEM nyilvános kulcsának át kell mennie a FIPS 203 bemeneti ellenőrzésén, mielőtt bármit lezárna hozzá.
- A rögzített nulla nonce itt biztonságos, mert minden burkolókulcs pontosan egy üzenetet titkosít.
- A HKDF-ben és a kapcsolódó adatokban szereplő fájlsó ehhez a csomaghoz köti a kulcshelyet: egy másik csomagba másolt kulcshely nem nyílik meg.

### 4.5 Csomagkulcsok és a kulcselkötelezés

Maga a csomagkulcs soha nem titkosít semmit. Négy érték készül belőle, mindegyik HKDF-SHA256-tal (só = file_salt, bemenet = a csomagkulcs) és saját címkével:

| Címke | Méret | Felhasználás |
|---|---|---|
| `doughnut-forge v3 commit` | 32 | a kulcselkötelezés, a fejlécben tárolva |
| `doughnut-forge v3 meta` | 32 | K_meta: a metaadatokat zárja le (egy üzenet, nulla nonce) |
| `doughnut-forge v3 chunk` | 32 | K_chunk: minden darabot lezár (számláló alapú nonce-ok) |
| `doughnut-forge v3 trailer` | 32 | K_trailer: az aláíróblokkot zárja le (egy üzenet, nulla nonce) |

**Miért kell elkötelezés.** Egy küldő különben felépíthetne egy olyan csomagot, amelynek kulcshelyei különböző címzetteknek különböző csomagkulcsokat adnak, így mindegyikük más tartalmat látna ugyanazon aláírások alatt. Az olvasó a tárolt elkötelezést összeveti azzal, amelyet a megnyitott kulcsból számít ki, konstans időben (ami a bájtoktól függetlenül ugyanannyi ideig tart, így az időzítés semmit sem árul el), mielőtt bármi mást megnyitna; eltérés esetén elutasítja a csomagot. Az elkötelezés a hash-elt és aláírt fejlécen belül található.

A kulcshelyekben lévő, lezárt csomagkulcs-példányokon kívül az elkötelezés az egyetlen érték a fejlécben, amely közvetlenül a csomagkulcsból van kiszámítva. Biztonságosan tárolható: a HKDF egyirányú, a címkéje elválasztja minden olyan kulcstól, amely ugyanabból a csomagkulcsból készül, és a csomagkulcs minden csomaghoz friss. Egy teszt ellenőrzi, hogy a tárolt bájtok nem tartalmaznak 8 bájtos közös sorozatot a csomagkulccsal vagy a belőle készült három alkulcs egyikével sem (11.6. szakasz).

### 4.6 A C rész: darabok

A hasznos adat egy fájl nyers bájtjai; egy tar archívumba (GNU formátum) csomagolt mappa, minden fájl relatív elérési útjával, méretével, utolsó módosítási idejével és jogosultságaival, valamint Macen, iPhone-on, iPaden és Androidon a numerikus felhasználó- és csoportazonosítóival (Windowson nulla); vagy egy jegyzet UTF-8 szövege. Zstandarddal tömöríti (az olvasó bármilyen érvényes Zstandard folyamot elfogad; az író −3-as szintet használ, több szálon), majd legfeljebb 1 MiB méretű darabokra vágja. A tömörítés a titkosítás előtt történik, mert a titkosított adat véletlenszerűnek tűnik, és utólag nem tömöríthető; hogy ez mit jelent a megfigyelő által látott méret szempontjából, azt a 8.2. szakasz metaadatokra vonatkozó figyelmeztetése írja le.

| Méret | Mező |
|---|---|
| 1 | flag: 0x01 = további darabok következnek, 0x02 = utolsó |
| 4 | len: a titkosított szöveg hossza, legfeljebb 1 MiB |
| len | titkosított szöveg |
| 16 | GCM-tag |

```
H_hdr   = SHA-512(Part A || Part B)
nonce_i = 4 zero bytes || i (u64 BE)
AAD_i   = H_hdr || i (u64 BE) || flag || len (u32, as on the wire)
T       = SHA-512 over every chunk's bytes (flag || len || ciphertext || tag), in order
```

Az `i` 0-tól számol. A `chunk_count` (4.7. szakasz) a darabok száma, az utolsóval együtt. Az író minden darabot, az utolsó kivételével, pontosan 1 MiB tömörített adattal tölt meg; az utolsó tartalmazza a maradékot, és üres is lehet (ha a tömörített adat pontosan 1 MiB többszöröse). Az olvasó bármilyen, legfeljebb 1 MiB hosszt elfogad.

- A darab sorszáma, az utolsó darab jelzője és a hossz mind benne van az egyes darabok ellenőrzésében, és minden darab pontosan ehhez a fejléchez van kötve. Az átrendezett darab, a tévesen utolsóként megjelölt darab, a megváltoztatott hossz vagy egy másik csomagból áthelyezett darab nem nyílik meg.
- A sorszám egy 64 bites számláló, amelynek növelése túlcsordulás-ellenőrzéssel történik: inkább nem hajlandó körbefordulni, mint hogy újra felhasználjon egy nonce-ot.
- Az utolsó darab mindig hordozza az utolsó darab jelzőjét (és üres is lehet). Az olvasó elutasít minden más jelzőértéket, az utolsó utáni darabot, az 1 MiB-nál hosszabb hosszt (még a beolvasása előtt), és azt a csomagot, amely az utolsó darabja előtt véget ér. A bármely darabhatáron elvágott csomagot ezért elutasítja.

### 4.7 A D rész: zárórész és aláírások (7331 bájt)

```
M        = "doughnut-forge v3 package" || 0x00 || H_hdr || T || chunk_count (u64 BE)
ed_sig   = Ed25519.Sign(sender's Ed25519 key, M)
dsa_sig  = ML-DSA-87.Sign(sender's ML-DSA-87 key, M, context "doughnut-forge v3 package", hedged)
block    = Ed25519 public key (32) || ML-DSA-87 public key (2,592)
           || ed_sig (64) || dsa_sig (4,627)                                  = 7,315 bytes
trailer  = AES-256-GCM(K_trailer, 12 zero bytes, block,
                       AAD = H_hdr || T || chunk_count (u64 BE))              = 7,331 bytes
```

- **Az aláírások lefedik a tartalmat.** Az M tartalmazza a fejléc-hash-t (tehát minden kulcshelyet, az elkötelezést és a lezárt metaadatokat), minden darab átiratát és a darabok számát. Minden címzett ismeri a csomagkulcsot, így egy címzett újra tudná építeni a darabokat; de a küldő privát kulcsai nélkül nem tud olyan aláírásokat készíteni, amelyek érvényesek. (Az engine 2-ben az aláírás csak a fejlécet fedte le.)
- **Mindkét aláírásnak érvényesnek kell lennie.** Az Ed25519-et szigorú módban ellenőrzi; az ML-DSA-87-et a kontextusával.
- **Csak a címzettek látják, ki írta alá.** Az aláíróblokk a csomagkulcsból készült kulccsal van lezárva, így a küldő nyilvános kulcsai rejtve maradnak mindenki elől, aki nem tudja megnyitni a csomagot.
- **A zárórész után semmi sem következhet.** Bármely utána következő bájt miatt elutasítja a csomagot.

### 4.8 Az olvasó ellenőrzési sorrendje

<figure class="diagram">
<svg viewBox="0 0 900 586" role="img" aria-labelledby="reader-title">
<title id="reader-title">Az a sorrend, amelyben az alkalmazás ellenőrzi a v3 fájlt, mielőtt bármit megtartana belőle</title>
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
<text x="200" y="37">1. A magic és az engine beolvasása</text>
<text x="200" y="95">2. Ismert a suite? A fejléc legfeljebb 10 MiB?</text>
<text x="200" y="145">3. A fejléc pontos felbontása: kitöltött kulcshelyszám,</text>
<text x="200" y="161">pontos kulcshelyhosszak, a metaadatok a header_len-nél érnek véget</text>
<text x="200" y="211">4. A kulcshelyek próbálása az identitással, amíg egy megnyílik</text>
<text x="200" y="269">5. A kulcselkötelezés ellenőrzése, konstans időben</text>
<text x="200" y="327">6. Alkulcsok; a metaadatok megnyitása; a kitöltés ellenőrzése</text>
<text x="200" y="385">7. Darabok megnyitása ideiglenes kimenetbe, még végleges név nélkül</text>
<text x="200" y="435">8. Kötelező az utolsó darab, a 7331 bájtos zárórész,</text>
<text x="200" y="451">majd a fájl vége</text>
<text x="200" y="501">9. A zárórész megnyitása; mindkét aláírás legyen érvényes</text>
<text x="200" y="559">10. Csak most kap nevet a kimenet; ezután: hogyan jelenjen meg a küldő</text>
<text x="10" y="62" font-size="12" fill="#64748b">ismeretlen suite</text>
<text x="20" y="87">Újabb verzióval</text>
<text x="20" y="103">készült</text>
<text x="10" y="178" font-size="12" fill="#64748b">nem nyílik kulcshely</text>
<text x="20" y="203">Nem sikerült</text>
<text x="20" y="219">megnyitni ezt a fájlt</text>
<text x="720" y="270" font-size="12" fill="#64748b">bármilyen hiba</text>
<text x="730" y="302">Elutasítás: ideiglenes</text>
<text x="730" y="320">kimenet törölve,</text>
<text x="730" y="338">semmi sem marad</text>
</g></svg>
</figure>

1. Beolvassa az azonosító bájtokat (magic) és az engine-t; az engine 3-at átadja a v3 olvasónak.
2. Ellenőrzi, hogy a suite ismert-e (különben „Újabb verzióval készült”), és hogy a header_len legfeljebb 10 MiB-e.
3. Beolvassa a teljes fejlécet, és pontosan felbontja: a kulcshelyek számának kitöltött számnak kell lennie; minden kulcshely típusának 1-nek vagy 2-nek, a hosszának pedig pontosnak kell lennie; a lezárt metaadatoknak pontosan a header_len-nél kell véget érniük.
4. Sorban próbálja a kulcshelyeket a felhasználó identitásával, először annak v3 X25519 kulcsával, majd a v3 előtti kulcsával (csak a memóriában), és az első megnyíló kulcshelynél megáll. Ez a kulcshely adja a csomagkulcsot; ha egyik sem nyílik meg, a csomagot elutasítja („Nem sikerült megnyitni ezt a fájlt”).
5. Konstans időben ellenőrzi a kulcselkötelezést. Eltérés esetén elutasítja a csomagot.
6. Elkészíti az alkulcsokat. Megnyitja a metaadatokat a kapcsolódó adataikkal; pontosan ellenőrzi a kitöltésüket.
7. Folyamként feldolgozza a darabokat egy **ideiglenes** fájlba vagy mappába, és mindegyiknél ellenőrzi a jelzőt, a hosszt és a taget. Az ideiglenes kimenet neve `.forge-partial-…`; Macen és Windowson a célmappában van (Macen a kezdő pont miatt rejtett; a Windows Intézőben a megnyitás alatt látható), iPhone-on, iPaden és Androidon pedig az alkalmazás saját privát mappájában, amelyet az alkalmazás nem mutat meg és nem nevez meg. A jegyzetet ehelyett a memóriában nyitja meg.
8. A hasznos adat után beolvassa és ellenőrzi a fennmaradó darabokat; megköveteli az utolsó darabot; beolvassa a 7331 bájtos zárórészt; megköveteli a fájl végét.
9. Megnyitja a zárórészt, és ellenőrzi mindkét aláírást.
10. Csak most adja meg a kimenet nevét (vagy adja vissza a jegyzet szövegét), majd eldönti, hogyan jelenítse meg a küldőt (7. szakasz).

Bármely lépésnél fellépő bármilyen hiba eltávolítja az ideiglenes kimenetet; semmi sem marad meg. Egy szándékosan választott kivétel az a mappa, amelynek megnyitását a felhasználó menet közben leállítja (7.4. szakasz). Ha Macen vagy Windowson szabályosan kilépnek az alkalmazásból, miközben egy fájl megnyitása folyik, az is eltávolítja az ideiglenes kimenetet. iPhone-on, iPaden és Androidon, ha az alkalmazást az appváltóból bezárják, vagy a rendszer a háttérben leállítja, az alkalmazás azonnal leáll; az ideiglenes kimenet ekkor az alkalmazás saját privát mappájában marad a következő indításig, amikor a mappa kiürül.

Macen és Windowson, ha magát az alkalmazást leállítják megnyitás közben (összeomlás vagy kényszerített kilépés), egy `.forge-partial-…` nevű ideiglenes fájl vagy mappa (Macen rejtett, Windowson látható) maradhat a célmappában, amely a már visszafejtett részt tartalmazza, még az aláírások ellenőrzése előttről. Mielőtt elkészítené az ideiglenes kimenetet, az alkalmazás egy kis feljegyzést ment róla a saját adatmappájába: a célmappát, az ideiglenes nevet, azt, hogy fájlról vagy mappáról van-e szó, és Macen a rendszer által ahhoz a mappához adott hozzáférést. A feljegyzés nem tartalmaz titkot, és nem tartalmazza a megnyitott elem nevét sem; ha nem menthető el, semmi sem nyílik meg. Amikor a feladat bármilyen módon véget ér, vagy az alkalmazás szabályosan kilép, a feljegyzés az ideiglenes kimenettel együtt törlődik. A következő indításkor az alkalmazás a háttérben, az identitás feloldása nélkül, eltávolít minden ideiglenes kimenetet, amelyet egy korábbi, már véget ért futás jegyzett fel, majd a hozzá tartozó feljegyzést; az új feladatok csak a saját futásuk mappájába jegyeznek fel, így ez soha nem érinti őket. Csak azt távolítja el, amit egy feljegyzés megnevez, a feljegyzett mappán belül, soha nem hivatkozáson (linken) keresztül; egy feljegyzés nélküli `.forge-partial-…` elemet (például egy régebbi verzió által hátrahagyottat) érintetlenül hagy. Ha a mappa nem érhető el (eltávolított meghajtó, megtagadott hozzáférés), vagy az elem nem távolítható el, a feljegyzés megmarad, és az alkalmazás minden indításkor újra próbálkozik, Macen és Windowson pedig közli a felhasználóval, melyik mappában van az elem, egy feloldás után, amint az indításkori takarítás befejeződött, minden indításkor, amíg az elem el nem tűnik; ezt az üzenetet nem lehet kikapcsolni. A titkosítás ugyanígy feljegyzi az ideiglenes kimenetét; ez a kimenet csak titkosított bájtokat tartalmaz, ezért üzenet nélkül eltávolítja, vagy a következő indításkor újra próbálkozik vele, és soha nem jeleníti meg. iPhone-on, iPaden és Androidon az ideiglenes kimenet az alkalmazás saját privát mappájában van, amelyet az alkalmazás minden indításkor kiürít.

Egy csomag kitömörítve sokkal nagyobb lehet a saját méreténél, ezért a megnyitás magát az eszközt figyeli, nem a csomagot. Egy fájl írása közben, és egy mappán belül minden fájl előtt (a teljes méretével számolva, legalább egy lemezblokknyi mérettel), az alkalmazás ellenőrzi a szabad helyet ott, ahová ír; „Nincs elég hely” üzenettel leáll, mielőtt 500 MiB-nál vagy a kötet 5%-ánál (a kettő közül a kisebbiknél) kevesebb maradna, és eltávolít mindent, amit az adott csomagból írt. A jegyzetet a memóriában nyitja meg: az új formátumban a zárórészét és mindkét aláírását még azelőtt ellenőrzi, hogy bármit is kitömörítene belőle, és minden formátumban figyeli a szabad memóriát, ahogy a kitömörített jegyzet nő, és „Nincs elég memória” üzenettel leáll, mielőtt a jegyzet és a képernyőn megjelenített példánya miatt 256 MiB-nál kevesebb maradna (iPhone-on és iPaden az iOS által az alkalmazásnak engedélyezett memóriából); azt a memóriát, amelyből a jegyzet kinőtt, törli. A szabad helyet legfeljebb 64 MiB írás után újra leolvassa, így a tartalék nagyjából ennyin belül érvényes, és nem számol azzal, ha egy másik alkalmazás ugyanabban a pillanatban tölti meg a lemezt; olyan eszközön, amely nem tudja jelenteni a szabad helyét vagy memóriáját, semmit sem utasít el. Ezek a tartalékok minden csomagnál azonosak, és csak az eszköztől függnek: nincs korlát egy fájl, mappa vagy jegyzet méretére, és bármilyen méretű megnyílik egy olyan eszközön, amelyen van hely hozzá.

<details class="checked">
<summary>Hogyan történik az ellenőrzés</summary>

Automatizált tesztek bájtról bájtra összevetik egy csomag felépítését ezzel a leírással, és ellenőrzik a kitöltési szabályokat, az álkulcshelyeket és a keverést (három elem 60 000 keverésénél a hat lehetséges sorrend mindegyikének szűk tartományon belül egyformán gyakran kell előfordulnia). Két, ugyanabból a fájlból lezárt csomagnak a felépítésén kívül semmiben sem szabad egyeznie.

Más automatizált tesztek szándékosan megrongálnak csomagokat, és megkövetelik, hogy az alkalmazás minden megrongált csomagot elutasítson, és semmi se maradjon meg: minden darabhatáron, egy darab belsejében, a zárórésznél és egy bájttal rövidebbre elvágják a csomagokat; egy bájtot fűznek a végükhöz; minden darab jelzőjének minden más értékét kipróbálják; egyes bájtokat megváltoztatnak a sóban, minden kulcshelyben, az elkötelezésben, a metaadatokban, minden darab hosszában, tartalmában és tagjében, valamint a zárórészben; átrendezik a darabokat; egy darabot vagy kulcshelyet áthelyeznek egy másik csomagból; ismeretlen suite-ot és szándékosan összeállított hosszakat adnak meg; és olyan kulcshelyszámot használnak, amely nem kitöltött szám. Egy második kulcsot is belekevernek (egy olyan csomagot építenek, amelyben különböző kulcshelyek különböző kulcsokat adnak), hagyják, hogy egy címzett újraépítse a tartalmat a küldő aláírásai alatt, és gyenge X25519 kulcsot állítanak elő. Minden ilyen csomagot elutasít az alkalmazás. A körbefordulást megtagadó számlálónak és a túl hosszú darab beolvasás előtti elutasításának saját tesztje van, és egy teszt az alkalmazás kódjának átolvasásával ellenőrzi, hogy az elkötelezést egy konstans idejű könyvtári függvénnyel hasonlítja össze, és soha nem közönséges összehasonlítással.

</details>

---

## 5. Az identitás védelme: identitásblob v2

**Röviden.** Az eszközön az identitás titka csak titkosított formában van tárolva, a felhasználó jelszavából készült kulccsal lezárva. A v3 minden jelszótalálgatást sokkal drágábbá tesz, és ezeket a beállításokat az identitással együtt tárolja, hogy később ismét emelni lehessen őket. A meglévő identitások a következő feloldáskor frissülnek, új lépés nélkül.

Az identitás az alkalmazás beállításfájljában (`.forge-settings.dat`) tárolódik blobként: ez a mag, AES-256-GCM-mel lezárva, a felhasználó jelszavából készült kulccsal. A DID és a megjelenített név titkosítatlanul áll mellette. Semmilyen privát kulcs vagy jelszó nincs titkosítatlanul tárolva.

### 5.1 Az 1. verzió (minden korábbi kiadás)

Argon2id, 19 MiB (19 456 KiB), 2 menet, 1 sáv; véletlen 16 bájtos só; véletlen 12 bájtos nonce; nincs kapcsolódó adat. A beállítások rögzítve vannak a kódban, és nincsenek a blobban tárolva, így soha nem lehetett emelni őket.

### 5.2 A 2. verzió (v3)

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

- Az identitás a `.forge-settings.dat` `master_identity` kulcsa alatt tárolódik, JSON objektumként, amelyben a `did`, a megjelenített név (`alias`) és a `vault` (a fenti blob) egymás mellett áll. Az AAD-ben kötött DID ez a tárolt `did` karakterlánc, UTF-8 kódolással.
- A `salt` a 16 bájt szabványos, kitöltés nélküli Base64 formában (a PHC „B64” formája); az Argon2 a dekódolt 16 bájtot kapja. A `nonce` és a `ciphertext` számokból álló JSON tömbök, bájtonként egy számmal. Az 1. verzió ugyanezeket a mezőformákat használja, `v` és `kdf` nélkül.

| Beállítás | 1. verzió | 2. verzió (új alapértelmezés) |
|---|---|---|
| Memória | 19 MiB | 256 MiB |
| Menetek | 2 | 3 |
| Sávok | 1 | 1 |
| Só | 16 bájt, véletlen | 16 bájt, véletlen, minden burkoláskor friss |
| Ehhez kötve | semmihez | verzió, Argon2-beállítások, DID |

- **A beállítások a blobbal utaznak.** Az olvasó mindig a blob saját beállításait használja, így az alapértelmezés később újabb verzió nélkül emelhető az új blobok számára.
- **Határok.** Az olvasó csak az Argon2id 0x13-as verzióját fogadja el (19, ahogy a `ver` mezőben tárolva van), 64 és 512 MiB közötti memóriával, 3–10 menettel és 1–8 sávval, és ezt ellenőrzi, mielőtt bármilyen munkát végezne. Egy szándékosan összeállított beállításfájl sem a költséget nem tudja 64 MiB és 3 menet alá csökkenteni (ez az RFC 9106 két ajánlott beállítása közül az alacsonyabb, amely 4 sávot is megnevez; az alkalmazás 1-et használ), sem 512 MiB és 10 menet fölé emelni; a tartomány tetején egy lassú vagy kevés memóriájú telefonnak sok másodpercig is eltarthat, vagy kifogyhat a memóriából.
- **Az identitásához kötve.** A kapcsolódó adatok a blobot a verziójához, a beállításaihoz és a DID-jéhez kötik, így a blobot nem lehet áthelyezni egy másik identitáshoz, és a beállításait sem lehet csökkenteni anélkül, hogy a megnyitása meghiúsulna.
- **Az újabb verziókat megnevezi.** A 2-nél újabb verziójú blobról azt jelzi, hogy újabb verzióval készült; a verzió nélküli blob az 1. verzió.

### 5.3 Frissítés a következő feloldáskor, új lépés nélkül

1. A felhasználó a szokásos módon old fel, jelszóval, vagy ujjlenyomattal, arccal, Face ID-val vagy Touch ID-val, ahol ez elérhető (ezek ugyanazt a jelszót adják vissza a platform védett tárolójából; ez a tároló nem változik).
2. A Rust nyelvű központi rész maga olvassa be a tárolt identitást a beállításfájlból; figyelmen kívül hagy mindent, amit a képernyők küldenek.
3. A központi rész minden feloldáskor összeveti a tárolt DID-et a maggal. Ha a blob 1. verziójú, vagy a tárolt DID nem a mag v3 DID-je (hanem a v3 előtti DID-je, 2.3. szakasz; vagy egy olyan DID, amelyet a mag nem állít elő, mint egy szerkesztett vagy sérült fájlban), a központi rész újra burkolja 2. verzióként, a mag v3 DID-jéhez kötve, új sóval és nonce-szal, megnyitja az új blobot a memóriában, és ellenőrzi, hogy ugyanazt a magot adja-e (konstans időben). A tárolt DID-et ugyanabban a mentésben a v3 DID váltja fel; DID-et soha nem vesz át a fájlból.
4. Csak ezután menti el az új blobot, a beállításfájl atomi cseréjével (az új fájl teljesen felváltja a régit, vagy semmi sem változik), a beállítások zárolása alatt, és csak akkor, ha a tárolt identitás még mindig az, amelyet megnyitott.
5. Ha bármi meghiúsul, a tárolt blob változatlan marad, és a feloldás mégis sikerül, a v3 DID-del a képernyőn; a következő feloldás újra megpróbálja.

Az identitás létrehozása, a helyreállítási szavakból történő helyreállítása és a jelszó visszaállítása 2. verziójú blobot készít, amelyet a központi rész maga ment el; a képernyők soha nem küldenek elmentendő identitást.

Az egyszeri költség két további Argon2-futtatás az első feloldás során.

### 5.4 Mit változtat ez meg, és mit nem

- Az 1. verziójú blob addig marad az eszközön, amíg az identitást először fel nem oldják az új verzióban.
- Macen, iPhone-on és iPaden a beállításfájl meg van jelölve, hogy kimaradjon az eszköz biztonsági mentéseiből, az Android pedig nem engedélyez alkalmazásmentést. A beállításfájlról a frissítés előtt más módon készült másolat továbbra is az 1. verziójú blobot tartalmazza.
- Az Argon2id megnöveli minden találgatás költségét; egy gyenge jelszót nem tud megmenteni. Akinél megvan a beállításfájl, offline találgathatja a jelszavakat.

<details class="checked">
<summary>Hogyan történik az ellenőrzés</summary>

Automatizált tesztek feloldanak egy 1. verziójú identitást, és vizsgálják, hogy 2. verzióként mentődik-e el; szándékosan meghiúsítják a frissítést, és vizsgálják, hogy az 1. verziójú identitás megmarad-e, és a feloldás mégis sikerül-e; vizsgálják, hogy a mentés atomi csere-e; és a feloldás és a mentés között megváltoztatják a tárolt identitást, és vizsgálják, hogy semmi sem íródik-e felül. A padló alatti vagy a plafon feletti Argon2-beállításokat tartalmazó beállításfájlokat az alkalmazás még a munka megkezdése előtt elutasítja, és az a blob, amelynek beállításait csökkentették, nem nyílik meg. Minden burkolás friss sót és nonce-ot húz. Az 1. verzió beállításai rögzítve vannak, és egy kiadott verzióból származó, befagyasztott 1. verziójú identitás továbbra is feloldható. Macen, iPhone-on és iPaden tesztek ellenőrzik, hogy a beállításfájl meg van jelölve a biztonsági mentésekből való kihagyásra az első tárolás után, jelszó-visszaállítás után és törlése után. További tesztek egy 1. verziójú identitást olyan DID alatt tárolnak, amelyet a magja nem állít elő, és azt vizsgálják, hogy a feloldás 2. verzióként, a mag saját DID-je alatt írja-e újra, hogy egy már a saját DID-je alatt lévő 2. verziójú identitást érintetlenül hagy-e, és hogy egy másik DID alatt tárolt 2. verziójú identitás nem oldható-e fel.

</details>

---

## 6. Névjegykártyák és névjegykódok

**Röviden.** A névjegykártya egy kis fájl, amelyet a felhasználó megoszt, hogy mások fájlokat küldhessenek neki. Az új kártya az új posztkvantum-kulcsokat hordozza, és kétszer van aláírva. A névjegykód, 16 karakter, amelyet személyesen vagy hívásban lehet összehasonlítani, mostantól a felhasználó aláírókulcsait is lefedi, nem csak az identitását, így mindenki kódja egyszer megváltozik.

A névjegykártya egy kis fájl (`.vltc2`). Alá van írva, de nincs titkosítva: csak egy megjelenített nevet és nyilvános kulcsokat tartalmaz. A v1 kártyát az alkalmazás régi kártyának nevezi; a v2 kártya az új kártya.

### 6.1 v1 kártya és v1 névjegykód (korábbi kiadások)

```
"VLTC" || 0x01 || name length (u16 BE) || name || DID length (u16 BE) || DID
       || Ed25519 public key (32) || Ed25519 signature (64)
```

Az aláírás minden előtte lévő bájtot lefed, címke nélkül, és az egyszerű Ed25519 ellenőrzés vizsgálja (nem a szigorú).

A v1 névjegykód: `SHA-256("doughnut-forge contact-code v1" || DID)`, az első 10 bájt (80 bit), 16 Crockford base32 karakterként írva, négy négyes csoportban (I, L, O és U nélkül, hogy ne legyen két könnyen összetéveszthető karakter).

**A korlátja.** A v1 kód csak a DID-et fedi le, az aláírókulcsot nem. Valaki készíthetne egy kártyát egy másik személy DID-jével és a saját aláírókulcsával, és az ugyanazt a kódot mutatná. A v3-ban egy v1 kártya aláírókulcsa soha senkit nem tesz megnevezett küldővé (7. szakasz).

### 6.2 v2 kártya

| Méret | Mező |
|---|---|
| 4 | `VLTC` |
| 1 | verzió 0x02 |
| 2 | suite (BE) = 1 |
| 2 + n | a név hossza (BE) és az UTF-8 név |
| 2 + n | a DID hossza (BE) és a DID |
| 32 | Ed25519 nyilvános kulcs |
| 2592 | ML-DSA-87 nyilvános kulcs |
| 1568 | ML-KEM-1024 nyilvános kulcs |
| 64 | Ed25519 aláírás |
| 4627 | ML-DSA-87 aláírás |

Egy v2 kártya kb. 10,6 KB.

- Mindkét aláírás a `"doughnut-forge contact card v2" || 0x00 ||` előtagot és minden bájtot lefed az azonosító bájtoktól (magic) az ML-KEM-1024 kulcs végéig. Az Ed25519-et szigorú módban ellenőrzi; az ML-DSA-87 a `doughnut-forge card v2` kontextust és fedezett aláírást használ. Mindkettőnek érvényesnek kell lennie.
- A kártya beolvasásakor elutasítja: a 2-es verziótól és az 1-es suite-tól eltérő kártyát; a csonka kártyát vagy az utána következő bájtokat; ha bármelyik aláírás érvénytelen; a nem értelmezhető DID-et; azt az ML-KEM-1024 kulcsot, amely nem megy át a FIPS 203 bemeneti ellenőrzésén.
- Az ML-KEM-1024 kulcsot lefedik az aláírások: ha a kulcs megváltozik, az aláírások érvénytelenek lesznek.
- Az alkalmazás v2 kártyát csak a felhasználó saját identitásához készít, a saját két aláírókulcsával aláírva. Bárki más DID-jéhez készített kártya v1 marad.

**Mit mutat egy érvényes v2 kártya.** Azt, hogy a kártya hiánytalan, és a benne lévő két aláírókulcs írta alá. Azt nem mutatja meg, kinek a kártyája: a DID nem fedi le az aláírókulcsokat, így egy olyan kártya is érvényes lehet, amelyen az egyik személy DID-je és egy másik személy kulcsai vannak. Erre szolgál a névjegykód.

### 6.3 v2 névjegykód

```
SHA-256("doughnut-forge contact-code v2" || DID length (u16 BE) || DID
        || Ed25519 public key || ML-DSA-87 public key)
first 10 bytes, as 16 Crockford base32 characters
```

Mindkét kódverziónál a hash első 80 bitjét big-endian módon olvassa, és 16 darab 5 bites csoportra bontja, a legnagyobb helyi értékűvel kezdve; minden csoport egy karaktert választ a `0123456789ABCDEFGHJKMNPQRSTVWXYZ` közül. A kód négy négykarakteres csoportként jelenik meg, szóközökkel elválasztva.

A v2 kód lefedi a DID-et és mindkét aláírókulcsot. Az a kártya, amelyen valakinek a DID-je, de egy másik személy kulcsai vannak, más kódot mutat. Egy olyan másik kártya elkészítése, amely ugyanazt a kódot mutatja, egy 80 bitesre rövidített SHA-256 egy második bemenetének megtalálását jelenti, ami klasszikus számítógéppel nagyjából 2^80 munka. Egy kvantumkeresés ezt kb. 2^40-re csökkentené, így egyelőre a kód a kártyák összehasonlítását segíti, de egy ilyen támadóval szemben nem erős bizonyíték. Az ML-KEM-1024 kulcs nincs benne a kódban; a két aláírás köti a kártyához, és ezeknek az aláírásoknak a kulcsait a kód lefedi.

A kód csak akkor hasznos, ha két ember egy általuk megbízhatónak tartott csatornán hasonlítja össze (személyesen, vagy olyan hívásban, amelyben ismerik egymás hangját). Az alkalmazás megmutatja; összehasonlítani nem tudja helyettük.

### 6.4 Az alkalmazásban

- Egy v2 kártya importálásakor a fentiek szerint ellenőrzi, és az új kulcsokat opcionális mezőkként tárolja a titkosított kapcsolattárban; a kapcsolattár fájlformátuma nem változik.
- A felhasználó saját Identitás képernyője csak a v2 kódot mutatja. A csak régi kártyáról ismert kapcsolat a régi kódját mutatja a „Régi kártya: kérj újat” jelöléssel.
- Ha egy új kártyán egy kapcsolat DID-je szerepel, de a kulcsai eltérnek az adott kapcsolathoz már tárolt kulcsoktól, az alkalmazás elutasítja, mint a korábbi verziókban. Egy új kártyáról ismert kapcsolat soha nem változik vissza régi kártyásra, akármilyen úton érkezik is egy kártya.
- Egy kapcsolat 3.0.0-s kártyáján új DID van. A „Névjegykártya frissítése” ablak, amely egy csak régi kártyáról ismert kapcsolatnál a „Régi kártya: kérj újat” jelölésről nyílik meg, egy új kártyát fogad el, és lecseréli vele a kapcsolatot, megtartva a kapcsolat nevét és a helyét a listában. Nem tudja megállapítani, kinek a kártyája, ezért az ablak ezután megmutatja az új kártya névjegykódját az összehasonlításhoz szükséges két sorral, ahogy egy kártya hozzáadásakor is. Ha az új kártyán a kapcsolat saját DID-je szerepel, az ablak ehelyett hozzáadja a kártya kulcsait a kapcsolathoz, és ugyanazzal a két sorral mutatja a névjegykódját. Egy régi kártyát a „Régi kártya: kérj újat” szöveggel elutasít. Ha az új kártyát már külön kapcsolatként hozzáadták, ezt írja ki: „Ez a kártya már külön kapcsolatként szerepel a Kapcsolataid között. Távolítsd el ezt a kapcsolatot, hogy csak az új maradjon.” Egy új kártya a „Kapcsolat hozzáadása” segítségével is hozzáadható, külön kapcsolatként.
- A „Névjegykártya megosztása” ablak ezt írja ki: „A Doughnut Forge régebbi verzióját használóknak frissíteniük kell az alkalmazást, mielőtt hozzáadhatnák ezt a kártyát.”
- A v1 kártyák pontosan úgy importálhatók, mint korábban.
- Új kártya hozzáadásakor a jóváhagyó ablak megmutatja a kapcsolat nevét és névjegykódját, arra kéri a felhasználót, hogy vesse össze a kapcsolat saját Identitás képernyőjén lévővel, és közli, hogy ha a kódok eltérnek, távolítsa el a kapcsolatot. Ha egyszerre több kártyát ad hozzá, minden kártya kódja megjelenik, mielőtt hozzáadná őket. Egy régi kártya nem mutat kódot. A hozzáadás soha nincs letiltva.
- Mindenki még egyszer megosztja a kártyáját, hogy a kapcsolatai megkapják az új kulcsokat. Addig a v3 fájljaiknál ez jelenik meg: „A küldő nincs a Kapcsolataid között, vagy a névjegykártyája elavult.” Ennek az az oka, hogy a régi kártya a v3 előtti aláírókulcsot tartalmazza, amelyet a v3 már nem használ, így nem nevezi meg őket.

**Kapcsolattár.** Minden identitás kapcsolatai egyetlen fájlban vannak, amelynek neve `contacts-<16 hex characters>.vlts`, és a kapcsolattár fájlnév-kulcsából származik (2.2. szakasz):

```
"VLTS" || version (u16 LE) = 1 || nonce (12 random bytes, fresh on every save)
       || AES-256-GCM(contact-store key, nonce, JSON list of contacts) with its 16-byte tag
AAD = "VLTS" || version (u16 LE)
```

A kapcsolattár-kulcs a 2.2. szakaszban szereplő 32 bájtos HKDF-kulcs.

<details class="checked">
<summary>Hogyan történik az ellenőrzés</summary>

Automatizált tesztek kártyákat építenek, majd sorra megváltoztatják mindegyik kulcsot és aláírást, megcsonkítják a kártyákat, bájtokat fűznek a végükhöz, hibás verziót vagy suite-ot adnak meg, nem értelmezhető DID-et és olyan ML-KEM kulcsot, amely nem megy át a szabvány bemeneti ellenőrzésén; minden ilyen kártyát elutasít az alkalmazás. Más tesztek ellenőrzik, hogy mindkét aláírás pontosan az itt leírt üzenetet fedi le a kontextusával, hogy az Ed25519 ellenőrzés szigorú, és hogy az ML-DSA aláírás fedezett. A névjegykód tesztjei a formátumát vizsgálják (négy négyes csoport, csak könnyen olvasható karakterek), továbbá azt, hogy ugyanaz az identitás mindig ugyanazt a kódot adja, hogy különböző identitások különböző kódokat adnak, és hogy a v2 kód megváltozik, ha bármelyik aláírókulcs megváltozik. Egy befagyasztott v2 kártya a nevével, DID-jével és kulcsaival együtt olvasható vissza, és egy kiadott verzióból származó befagyasztott v1 kártya továbbra is importálható.

</details>

---

## 7. Ki küldte: a küldő és a korlátai

**Röviden.** Az alkalmazás csak akkor nevez meg egy kapcsolatot küldőként, ha a fájlt az adott kapcsolat új kártyáján lévő kulcsokkal írták alá. Egyébként azt mutatja, hogy a küldő ismeretlen, a régebbi formátumú fájlok pedig mindig ismeretlen küldőt mutatnak. A név csak annyira megbízható, mint a kártya: hasonlítsd össze a névjegykódot.

### 7.1 Ki nevezhető meg küldőként

Miután egy v3 csomag átment a 4.8. szakasz minden ellenőrzésén, a két aláírást is beleértve, az alkalmazás eldönti, hogyan jelenítse meg a küldőt:

| Csomag | Aláíró | Megjelenítés | Amit a képernyő kiír |
|---|---|---|---|
| v3 | mindkét kulcs a felhasználó sajátja | a felhasználó | „Küldő: te” |
| v3 | a felhasználó saját Ed25519 kulcsa egy eltérő ML-DSA-87 kulccsal | ismeretlen küldő | „A küldő nincs a Kapcsolataid között, vagy a névjegykártyája elavult.” és „Ha nem számítottál rá, egyeztess a küldővel, mielőtt megnyitod vagy használod.” |
| v3 | mindkét kulcs egyezik egy kapcsolat v2 kártyáján lévő kulcsokkal | az adott kapcsolatként megnevezve | „Küldő:” és a kapcsolat neve |
| v3 | egy csak régi kártyáról ismert kapcsolat Ed25519 kulcsa (a gyakorlatban csak a v3 egy olyan tesztbuildjével készült fájl, amely a 8. szakaszban leírt javítás előtt készült, és a v3 előtti kulccsal írt alá: a 3.0.0-val készült fájlokat az új kulcs írja alá, amely egyetlen régi kártyán sincs rajta, így ezek a „bárki más” sorba tartoznak) | ismeretlen küldő; soha nincs megnevezve | „A küldő nem látható” és „A küldő névjegykártyája elavult. Kérd el tőle az új kártyáját, hogy a fájljai megmutathassák a nevét.” |
| v3 | bárki más | ismeretlen küldő | „A küldő nincs a Kapcsolataid között, vagy a névjegykártyája elavult.” és „Ha nem számítottál rá, egyeztess a küldővel, mielőtt megnyitod vagy használod.” |
| engine 1, engine 2 | bárki | ismeretlen küldő | „A küldő nem látható” és „Ezt a fájlt a Doughnut Forge egy régebbi verziója készítette, ezért nem derül ki belőle, ki küldte.” |

A központi rész dönti el a sort, és közli a képernyővel; a képernyő csak kikeresi a kapcsolat nevét a központi rész által megadott DID alapján, és „A küldő nem látható” szöveget mutatja, ha az a kapcsolat már nincs a listában. Az iPhone-on, iPaden és Androidon elérhető útmutató ugyanezt mondja: csak a Doughnut Forge 3.0-s vagy újabb verziójával készült fájlok tudják megmutatni, ki küldte őket, és csak akkor, ha a küldő névjegykártyája naprakész. A File Inspector azt írja, hogy a küldő csak a Doughnut Forge 3.0-s vagy újabb verziójával készült fájloknál látható.

Csak a v3 tud küldőt megnevezni, és csak akkor, ha egy v2 kártya mindkét aláírókulcsot egy kapcsolathoz köti.

### 7.2 Mit jelent az, hogy „kapcsolatként megnevezve”, és mit nem

Ez azt jelenti: ezt a csomagot, a fejlécét és a tartalmának minden bájtját az a két aláírókulcs írta alá, amely azon a kártyán érkezett, amelyet a felhasználó az adott kapcsolathoz importált, és azóta semmi sem változott.

Nem jelenti:

- **Azt, hogy a kártya azé a személyé.** Ez csak annyira megbízható, amennyire a kártya névjegykódjának összevetése a személy saját Identitás képernyőjén lévővel; az alkalmazás a kártya hozzáadásakor vagy frissítésekor, valamint a kapcsolat sorában mutatja a kódot (6.4. szakasz).
- **Azt, hogy a küldő eszköze nem volt feltörve.** Bárki, akinél megvan a küldő magja, helyreállítási szavai vagy feloldott eszköze, aláírhat a nevében.
- **Azt, hogy mikor küldték.** A v3 csomagok nem tartalmaznak aláírt dátumot.
- **Azt, hogy a küldő ennek a személynek szánta.** Az aláírás a csomag egészét fedi le, az összes kulcshelyét is beleértve, nem egyetlen címzettet.

### 7.3 Mit jelent az „ismeretlen küldő”

A csomag megnyílt, és mindkét aláírás érvényes volt, de az aláírókulcsok nem a felhasználóéi, és nem is egy v2 kártyáról ismert kapcsolatéi; vagy a csomag régebbi formátumú, amely nem tudja megnevezni a küldőjét; vagy a folyamat nem jutott el az aláírásokig (7.4. szakasz). Az ismeretlen küldőjű csomag figyelmeztetéssel jelenik meg, nem elutasítással: a tartalom sértetlen, amennyire a csomag saját ellenőrzései ezt megállapíthatják, de semmi sem mondja meg, ki készítette.

A v3-ban a figyelmeztetés a megnyitás végén jelenik meg, az aláírások ellenőrzése után, nem az elején.

### 7.4 Menet közben leállított mappa

Ha a felhasználó egy nagy mappa megnyitását menet közben leállítja, a már elkészült fájlok megmaradnak, a csomag többi részét az alkalmazás nem olvassa be, és a zárórészt és az aláírásokat soha nem ellenőrzi. A küldő ekkor ismeretlenként jelenik meg („A küldő nem látható”), és a képernyő hozzáteszi: „Mivel a visszafejtés le lett állítva, az alkalmazás nem tudta ellenőrizni, ki küldte ezt a mappát.”

A megtartott fájlok átmentek a darabjaik AES-GCM ellenőrzésén, így pontosan azt tartalmazzák, amit valaki, akinél megvan a csomagkulcs, írt. Ez lehet a küldő, vagy ugyanannak a csomagnak bármely más címzettje. Csak a teljesen megnyitott csomag aláírásait ellenőrzi az alkalmazás.

(Egy mappa *titkosításának* leállítása más: a csomag elkészül és alá van írva, és csak a leállítás előtt elkészült fájlokat tartalmazza.)

### 7.5 Nem letagadhatóság: a címzettek megmutathatják másoknak, ki írta alá

A v3 aláírások a csomagra vonatkozó közönséges digitális aláírások. Egy címzett megmutathatja a csomagot, a csomagkulccsal vagy a megnyitott zárórésszel együtt, bárki másnak, és az illető ellenőrizheti, hogy az aláíró kulcsai pontosan azt a fejlécet és tartalmat írták alá. Az aláírás bárki számára ellenőrizhető marad, akinél megvan a csomag vagy a megnyitott aláíróblokk; bizonyítja, mely kulcsok írták alá, és csak annyira köti őket egy személyhez, amennyire az aláíró névjegykártyája (7.2. szakasz). Ez az ára a tartalmat lefedő aláírásnak; a v3 ezt választja, hogy egy címzett ne változtathassa meg, amit egy aláíró mondott. Akinek később letagadható üzenetekre van szüksége, ne a Doughnut Forge-ra hagyatkozzon ebben.

A kívülállók, akik nem tudják megnyitni a csomagot, nem láthatják, ki írta alá: az aláíróblokk titkosítva van (4.7. szakasz).

<details class="checked">
<summary>Hogyan történik az ellenőrzés</summary>

Automatizált tesztek ellenőrzik a 7.1. szakasz táblázatának minden sorát: a felhasználó saját csomagját; hogy mindkét kulcsnak egyeznie kell (egy egyező kulcs nem elég); hogy a csak régi kártyáról ismert kapcsolat ismeretlenként jelenik meg, az új kártya kérésével; hogy egy idegen ismeretlenként jelenik meg; és hogy minden régebbi formátum mindig ismeretlenként jelenik meg. Egy másik tesztben egy címzett újraépíti egy csomag tartalmát az eredeti aláírások alatt, és az alkalmazás elutasítja a csomagot. A menet közben leállított mappa megtartja az elkészült fájljait, és a küldőt ismeretlenként mutatja. A megváltoztatott zárórészű csomagból semmi sem marad meg. További tesztek ellenőrzik, mit közöl a központi rész a képernyőkkel az egyes soroknál (csak egy megnevezett kapcsolat identitását adja tovább, és semmit egy meg nem nyílt fájlnál), és minden sorhoz megjelenítik az asztali és a telefonos ablakot is, vizsgálva a fenti szövegeket, és azt, hogy egyetlen képernyő sem állítja, hogy a küldőt megerősítették.

</details>

---

## 8. Fenyegetési modell

**Röviden.** A fenyegetési modell felsorolja, ki támadhat, mit tehet, és mi állítja meg. A v3-at olyanok ellen tervezték, akik fájlokhoz jutnak, megváltoztatják őket, vagy most rögzítik őket, hogy később kvantumszámítógéppel támadják meg. Nem tud megvédeni egy már feltört eszközt, a fájlokat, miután a címzettek megkapták őket, és semmit sem olyasvalakivel szemben, akinél az eszköz és a jelszava is megvan. A szakasz egy olyan gyengeséggel kezdődik, amelyet a kiadás előtt megtaláltak és kijavítottak, és azzal, hogy ez mit jelent még mindig a korábban készült identitásokra nézve.

### Egy kiadás előtt megtalált és javított gyengeség

**A hiba, közérthetően.** A Doughnut Forge 2.0.0-s és korábbi verzióiban az alkalmazás magát a magot (azt a titkot, amelyet a 24 helyreállítási szó leír) közvetlenül az identitás X25519 kulcsaként használta. A hozzá tartozó nyilvános kulcs része az identitás DID-jének, amely rajta van minden névjegykártyán, amelyet a felhasználó megoszt. Egy elég nagy kvantumszámítógép, ha valaha megépül, ebből az egy nyilvános kulcsból visszafelé haladva eljuthatna a lehetséges magok egy rövid listájához, és meg tudná állapítani, melyik a helyes. A magból aztán újra tudná alkotni az identitás minden kulcsát, a posztkvantum-kulcsokat is: megnyithatna minden fájlt, amelyet ehhez az identitáshoz zártak le, és aláírhatna az adott személy nevében. Az identitások esetében a felépítés posztkvantum-fele így semmilyen védelmet nem adott hozzá egy kvantumszámítógéppel szemben.

**A pontos részletek.** A v3 előtt az X25519 titok maga a 32 bájtos mag volt (az X25519 könyvtár a használatkor elvégzi rajta a clampinget), és a nyilvános kulcsa, az X25519(mag), minden DID első kulcsa (2.2. szakasz). A Shor-algoritmus egy kvantumszámítógépen, vagy a diszkrét logaritmus bármely más kiszámítási módja a Curve25519-en, megadja a clampelt skalárt, de csak a csoport rendje szerinti maradékként. A clamping a mag 5 bitjét felülírja (a 0., 1., 2., 254. és 255. bitet). Mivel a clampelt skalár 8 többszöröse, és 2^254 és 2^255 között van, a csoport rendje szerinti minden maradékhoz legfeljebb egy lehetséges skalár tartozik. Egy X25519 nyilvános kulcs nem mutatja az előjelét, így egy nyilvános kulcs legfeljebb 64 jelölt magot hagy. Mindegyik jelölt olcsón összevethető nyilvános értékekkel: az ugyanabban a DID-ben lévő ML-KEM-768 nyilvános kulccsal, amely HKDF-en keresztül készül a magból, valamint egy v2 kártyán lévő Ed25519, ML-DSA-87 és ML-KEM-1024 kulcsokkal. A helyes mag biztosan megtalálható. Belőle a HKDF-címkéiken keresztül következnek az ML-KEM-768, ML-KEM-1024 és ML-DSA-87 privát kulcsok és a kapcsolattár-kulcs, valamint az Ed25519 kulcs, amely szintén közvetlenül a magot használta RFC 8032 szerinti titkos kulcsként. (Az Ed25519 nyilvános kulcs önmagában nem fedte fel a magot, mert az Ed25519 aláíró skalárja a mag SHA-512 hash-éből készül.) Ugyanez érvényes bárkire, aki klasszikus módszert talál a diszkrét logaritmus kiszámítására a Curve25519-en.

**Hogyan találták meg.** A hibát egy független belső felülvizsgálat találta meg, amelyet olyan MI-felülvizsgálók végeztek, amelyek nem látták a tervezési munkát, miközben ezt a dokumentumot vetették össze az alkalmazás kódjával, és egy második MI-felülvizsgáló is megerősítette, amely nem kapta meg az első megállapítást. Emberi kriptográfusok által végzett külső audit még nem történt.

**A javítás.** A v3-ban minden kulcs a magból készül HKDF-SHA256-on keresztül, saját címkével, és a magot az alkalmazás soha nem használja közvetlenül kulcsként semmi új dologhoz; csak a memóriában, hogy megnyissa azt, amit a régi kulcshoz zártak le. A két kulcs, amely közvetlenül használta, most saját címkét kapott: `doughnut-forge v3 x25519 secret` az X25519 titokhoz és `doughnut-forge v3 ed25519 seed` az Ed25519 titkos kulcshoz, mindkettő 32 bájt HKDF-SHA256-ból, só nélkül (2.2. szakasz). Minden nyilvános kulcs, amelyet az alkalmazás közzétesz, most HKDF-en keresztül készül a magból, így egyetlen nyilvános érték sem fedi fel a magot. Az új X25519 vagy Ed25519 nyilvános kulcson vett diszkrét logaritmus csak az adott kulcs HKDF-kimenetét adja meg; onnan a magig eljutni a HKDF-SHA256 visszafordítását is jelentené, így nincsenek összevethető jelölt magok. Az X25519 feltörése ekkor csak a kulcshely X25519 felét nyitja meg, és az ML-KEM fele továbbra is szükséges, ahogy a hibrid felépítés szándéka. A helyreállítási szavak nem változnak, így senki sem készít új biztonsági mentést. Minden identitás DID-je és névjegykódja egyszer megváltozik (2.3. szakasz). A régi kulcshoz lezárt fájlok megnyitásához (a v3 előtt készült fájlok, és azok az új fájlok, amelyeket olyanok küldenek, akiknél még a régi kártya van) az alkalmazás továbbra is elkészíti a régi X25519 kulcsot a magból, csak a memóriában, és soha nem teszi közzé.

**Kiket érint.** A Doughnut Forge 2.0.0-s és korábbi kiadásai, valamint a v3 javítás előtt készült tesztbuildjei által közzétett kulcsokat. A v3 az első kiadás, amelyben ezek a kulcsok javítva vannak. Minden, ami a régi kulcsok alatt lett közzétéve, kitéve marad. Ahol egy identitás régi DID-jét leírták, ott valaki egy elég nagy kvantumszámítógéppel a jövőben visszanyerhetné az identitás magját, és vele minden kulcsát, a régieket és az újakat is. A régi DID benne van a következőkben, vagy ezeket védi:

- minden javítás előtt megosztott névjegykártya (v1 kártyák, és tesztbuildekből származó v2 kártyák), valamint bármely megmutatott, másolt vagy képernyőképen rögzített DID;
- minden régebbi formátumú (engine 1) fájl fejléce, amely minden címzett DID-jét titkosítatlanul megnevezi;
- minden fájl, amelyet egy csak régi (v1) kártyáról ismert kapcsolatnak küldtek, a v3-mal küldötteket is beleértve: a kulcshelye a kapcsolat régi DID-jében lévő X25519 kulcshoz van lezárva, így ugyanúgy kitéve marad; ugyanattól az identitástól származó új kártya ezen nem változtat, csak az, ha a kapcsolat új identitást hoz létre.

Egy ilyen identitásnál ez minden hozzá lezárt fájlt megnyitna, bármilyen formátumban, a v3 után az új kulcsaihoz lezárt fájlokat is beleértve, és lehetővé tenné a támadónak, hogy az adott személy nevében aláírjon. Az alkalmazás nem tudja visszahívni a már kiadott DID-et. Ezeknél az identitásoknál az új helyreállítási szavak (egy új identitás, amelynek új kártyáját ismét megosztják) jelentik az egyetlen megoldást. A v3-mal készült identitásokat, és azokat, amelyeknek régi DID-je soha nem hagyta el az eszközt, ez nem érinti.

### 8.1 Mi ellen véd a v3 a tervezése szerint

| Támadó | Védelem |
|---|---|
| Aki hozzájut egy csomaghoz (egy elveszett pendrive, egy másolt e-mail, egy felhőmappa) | Nem tudja elolvasni a tartalmat vagy a nevet, megállapítani, hogy fájlról vagy mappáról van-e szó (a jegyzet szövegként utazik, így látszik, hogy jegyzet), megtudni, kinek szól vagy ki írta alá, vagy megállapítani, hány személynek szól a kitöltött lépcsőn túl, kivéve a csak régi kártyáról ismert címzettek pontos számát (8.3. szakasz) |
| Aki most rögzít csomagokat, hogy később kvantumszámítógéppel feltörje őket | Minden kulcscsere tartalmaz ML-KEM-et; minden v3 aláírás tartalmaz ML-DSA-87-et; a v3 óta egy X25519 vagy Ed25519 kulcs feltörése nem fedi fel a magot. Nem érvényes arra az identitásra, amelynek v3 előtti DID-je meg lett osztva, azokra az engine 1 fájlokra, amelyek fejléce ezt a régi DID-et nevezi meg, sem egy csak régi kártyáról ismert kapcsolathoz lezárt kulcshelyre (3.2. szakasz): lásd „Egy kiadás előtt megtalált és javított gyengeség” |
| Aki megváltoztat, megcsonkít, átrendez, meghosszabbít vagy összetold egy csomagot | Elutasítva, semmi sem marad meg (4.8. szakasz; az alkalmazás megnyitás közbeni leállításáról lásd a 8.2. szakaszt) |
| Egy címzett, aki átírja a tartalmat az aláíró aláírásai alatt | Elutasítva: az aláírások lefedik a tartalmat |
| Aki olyan csomagot épít, amely különböző címzetteknek különbözőképpen nyílik meg | A kulcselkötelezés miatt elutasítva |
| Aki egy barát nevében hamis névjegykártyát készít | A kártya más v2 névjegykódot mutat, és az alkalmazás a kártya hozzáadásakor megmutatja ezt a kódot. A hamis kártya csak akkor derül ki, ha a felhasználó összehasonlítja a kódokat (6.3. szakasz). A 3.0.0 megjelenésekor fennálló eseteket a táblázat alatti lista sorolja fel. |
| Akinél megvan a beállításfájl, és jelszavakat találgat | Minden találgatás egy 256 MiB-os, 3 menetes Argon2id futtatásba kerül, miután az identitást a 3.0.0-ban feloldották; az ezt megelőző beállításfájl vagy másolat találgatásonként továbbra is 19 MiB-ba és 2 menetbe kerül (5.4. szakasz) |
| Szándékosan összeállított fájl, amely az alkalmazás összeomlását vagy a memória kimerítését célozza | A fejléc-, darab- és metaadat-hosszakat és az Argon2-beállításokat használat előtt rögzített korlátokkal veti össze. A megnyitás leáll, mielőtt az eszköz kifogyna a tárhelyből vagy a memóriából, és eltávolítja, amit írt (4.8. szakasz); hogy ez még így is mibe kerül, azt lásd a 8.2. szakaszban. |

Hamis névjegykártyák a 3.0.0 megjelenésekor:

1. Minden DID egyszer megváltozik, így minden barát első új kártyáját vagy új kapcsolatként adják hozzá, vagy a „Névjegykártya frissítése” segítségével lecseréli a barát régi kapcsolatát; mindkét esetben megjelenik a névjegykódja.
2. Egy hamis új kártya ugyanígy lecserélhet egy csak régi kártyáról ismert kapcsolatot, és csak akkor derül ki, ha összehasonlítják a kódokat.
3. Amíg egy hamis kártyát fel nem fedeznek és el nem távolítanak, a készítője által aláírt fájlok a barát nevét mutatják, és az ennek a kapcsolatnak küldött fájlok a hamis kártyán lévő kulcsokhoz vannak lezárva: ha a kártya a készítő saját DID-jét tartalmazza, a készítő meg tudja nyitni őket, a barát nem; ha a barát DID-jét másolja, egyikük sem.
4. Az a kártya, amely egy kapcsolathoz már elmentett DID-et ismétel meg, elutasításra kerül, ha az a kapcsolat aláírókulccsal lett elmentve. Ez nem segít a 3.0.0 megjelenésekor: minden barát még a régi DID-je alatt van elmentve, így egy olyan hamis kártyát, amely a barát új DID-jét másolja, az alkalmazás elfogad, új kapcsolatként a „Kapcsolat hozzáadása” segítségével, vagy lecserélésként a „Névjegykártya frissítése” segítségével. Ugyanez érvényes egy olyan kártyára, amely a barát elmentett DID-jét ismétli meg, ha az a kapcsolat aláírókulcs nélkül lett elmentve (egy régi kártyáról, amelyen nem volt saját aláírókulcs). Az alkalmazás minden esetben megmutatja a kártya névjegykódját; az ennek a kapcsolatnak küldött fájlok ezután egyiküknél sem nyílnak meg.

### 8.2 Mi ellen NEM véd

- **Feltört eszköz.** Kártevő, vagy bárki, aki teljesen irányítja az eszközt, amíg az alkalmazás fel van oldva, elolvashatja a magot, a jelszót, a megnyitott fájlokat és bármit, ami a képernyőn van. Egyetlen alkalmazás sem tud védekezni a saját platformja ellen.
- **Aki birtokolja a jelszót és az eszközt, vagy a 24 helyreállítási szót.** Ezek bármelyike megadja az identitást.
- **Az eszköz jelkódja iPhone-on és iPaden**, ahol be van kapcsolva a Face ID vagy Touch ID feloldás: az iOS a Face ID vagy Touch ID helyett elfogadja a jelkódot.
- **Címzettek.** Bárki, aki meg tud nyitni egy csomagot, elmentheti, másolhatja, továbbíthatja vagy közzéteheti a tartalmát, és megmutathatja másoknak, ki írta alá (7.5. szakasz).
- **A csomagon kívüli metaadatok.** A fájl mérete: a teljes méret látható, és mivel a fejléc, az egyes darabok keretezése (21 bájt: a jelző, a hossz és a tag) és a 7331 bájtos zárórész ismert méretű, a tartalom tömörített mérete ebből pontosan kiszámítható; a neve a lemezen (alapértelmezés szerint az eredeti név a kiterjesztése nélkül, plusz `.vlt2`, például `report.vlt2`; nevezd át, ha a név bizalmas), a fájlrendszer által hozzá rendelt dátumok, a tárolás helye, és hogy kinek küldik más alkalmazásokon keresztül. A tömörítés miatt, ha egy támadó a tartalom egy részét megválaszthatja, a méretkülönbségek elárulhatnak valamit a többiről.
- **A platform által irányított oldalcsatornák.** Az oldalcsatorna olyan információ, amely abból szivárog ki, ahogyan egy eszköz működik, nem abból, amit kiad: időzítés, áramfelvétel, gyorsítótár- és memóriaviselkedés, az operációs rendszer lapozófájlja és összeomlási memóriaképei, a rendszer által készített képernyőképek, és az, amit más alkalmazások láthatnak. Az alkalmazás olyan könyvtárakat használ, amelyek konstans idejű futásra törekednek, és a legtöbb titkot, amelyet tárol, törli, amikor már nincs rá szüksége. Néhány rövid életű másolat, amely a könyvtárakon belül és az alkalmazás saját kódjának egyes részeiben készül (például egy fájl megnyitása vagy egy új identitás létrehozása közben), nem törlődik. Az alkalmazás központi része törli a beolvasott helyreállítási szavakat (helyreállításkor, jelszó-visszaállításkor vagy a szavak ellenőrzésekor), miután felhasználta őket. Egy új identitás szavai, amelyek megjelenítésre készülnek, nem törlődnek. A jelszót is törli, miután felhasználta, kivéve, hogy feloldás után az alkalmazás zárolásáig megtartja (9.1. szakasz). A helyreállítási szavak és a jelszó az alkalmazás képernyőin is áthaladnak, amikor megjelennek vagy begépelik őket; ezt a memóriát a rendszer webnézete kezeli, és az alkalmazás nem tudja zárolni vagy törölni.
- **Elveszett jelszó helyreállítási szavak nélkül.** Nincs szerver, és nincs olyan visszaállítás, amelyhez ne kellenének a helyreállítási szavak. Az identitás, és minden csomag, amelyet csak hozzá zártak le, többé nem nyitható meg.
- **Titkosítatlan másolatok.** Az eredeti fájl titkosítás után a helyén marad, a megnyitott fájlok pedig közönséges fájlok. Törlésük a felhasználóra tartozik. SSD-ken a törlés vagy a felülírás nem garantálja, hogy a régi adat eltűnik.
- **Régi formátumok.** A v3 előtt készült fájlok megtartják a régebbi védelmüket: az aláírásuk nem fedi le a tartalmat, és mindig ismeretlen küldőtől származóként jelennek meg.
- **Ha az alkalmazást egy fájl megnyitása közben leállítják.**
  Macen és Windowson, ha magát az alkalmazást leállítják megnyitás közben (összeomlás vagy kényszerített kilépés), egy `.forge-partial-…` nevű ideiglenes fájl vagy mappa (Macen rejtett, Windowson látható) marad a célmappában, amíg az alkalmazás a következő indításkor el nem távolítja (4.8. szakasz). A már visszafejtett részt tartalmazza, még az aláírások ellenőrzése előttről. Addig bárki elolvashatja, aki olvashatja azt a mappát; ha a mappa azon az indításon nem érhető el, az elem megmarad, és az alkalmazás közli, hol van. Egy szabályos kilépés azonnal eltávolítja. iPhone-on, iPaden és Androidon az alkalmazás a saját privát mappájába nyitja meg a fájlokat, és minden indításkor kiüríti ezt a mappát, így semmi sem marad olyan mappában, amelyet a felhasználó láthat.
- **Memóriát vagy tárhelyet felemésztő, szándékosan összeállított csomag.**
    Egy szándékosan összeállított csomag kitömörítve sokkal nagyobb lehet a saját méreténél. Az alkalmazás leállítja, mielőtt az eszköz kifogyna a tárhelyből vagy a memóriából (4.8. szakasz), és eltávolítja, amit írt, de addig a csomag elfoglalja az eszköz tárhelyét vagy memóriáját, és más alkalmazásoknak rövid ideig kevesebb juthat. Az új formátumú jegyzetek aláírásait az alkalmazás még a kitömörítésük előtt ellenőrzi. Az új formátumú fájlok és mappák olvasás közben íródnak ki, és ellenőrzésük a végén történik; a régebbi formátumú csomagoknak (engine 1 és engine 2) csak a fejlécen van aláírásuk, a tartalmukon nem. Ilyen csomagot bárki készíthet bárkinek, akinek a DID-jét vagy névjegykártyáját ismeri.
- **Egy jövőbeli kvantumszámítógép azoknál az identitásoknál, amelyeknek régi DID-je meg lett osztva.** Annál az identitásnál, amelynek v3 előtti DID-je vagy névjegykártyája meg lett osztva, és minden engine 1 fájlnál, amelynek fejléce ezt a DID-et nevezi meg, egy elég nagy kvantumszámítógép visszanyerhetné a magot és minden kulcsot, és megnyithatná, amit ehhez az identitáshoz zártak le. Az új helyreállítási szavak (egy új identitás) jelentik az egyetlen megoldást („Egy kiadás előtt megtalált és javított gyengeség”, fent). Ugyanez érvényes egy olyan fájlra, amelyet egy csak régi kártyáról ismert kapcsolatnak küldtek, még akkor is, ha a küldő v3-at használ: az a kulcshely a kapcsolat régi DID-jéhez van lezárva (3.2. szakasz). Ezt az sem szünteti meg, ha a kapcsolatot az új kártyájával frissítik, mert a kapcsolat magja, és vele az új kulcsai, visszanyerhetők abból a régi DID-ből; csak az szünteti meg a későbbi fájloknál, ha a kapcsolat új identitást hoz létre, és megosztja annak kártyáját.
- **Nincs előremutató titkosság és nincs visszavonás.** A fájlok minden címzett hosszú életű, a magból készült kulcsaihoz vannak lezárva (minden kulcshelynek csak a küldő oldali része friss), így bárki, aki később megszerzi a 24 helyreállítási szót vagy a magot, megnyithat minden rögzített fájlt, amelyet ennek az identitásnak küldtek. Egy kiszivárgott identitást nem lehet visszavonni vagy lecserélni, csak új identitás létrehozásával, és a régi fájlok a régi identitással továbbra is olvashatók maradnak.
- **Még ismeretlen gyengeségek** a használt algoritmusokban vagy könyvtárakban. A hibrid felépítés korlátozza egy feltört algoritmus okozta kárt, azoknál az identitásoknál, amelyeket nem érint a fenti korlát; azt nem tudja kizárni, hogy mindkettőben hiba legyen.

### 8.3 Mi látható kulcs nélkül (egy v3 csomagnál)

| | Kulcs nélkül |
|---|---|
| A fájl tartalma és eredeti neve | Rejtett |
| Fájl vagy mappa | Rejtett (a jegyzet szövegként utazik, így látszik, hogy jegyzet) |
| Kinek szól, ki írta alá | Rejtett |
| Hány személy nyithatja meg | Csak a kitöltött lépcső: 4, 8, 16, 32, 64, majd 64 többszörösei |
| Hány címzett van régi kártyán | Látható, pontosan (azt nem, hogy kik): a kitöltés soha nem ad hozzá régi kártyás kulcshelyeket, így ez a szám nincs elrejtve. Csökken, ahogy az emberek megosztják az új kártyájukat |
| Az eredeti név hossza | Csak a metaadatok kitöltött lépcsője (512 bájt, 1 KiB, 2 KiB, ...) |
| Méret | Látható: a teljes fájlméret, amelyből a tartalom tömörített mérete pontosan kiszámítható (a fejléc, az egyes darabok 21 bájtos keretezése és a 7331 bájtos zárórész ismert méretű) |
| Hogy Doughnut Forge fájlról van szó, engine 3, suite 1 | Látható |
| Dátumok | Belül nincsenek, kivéve egy mappán belül (minden fájl utolsó módosítási ideje, amelyet csak a címzettek olvashatnak) |

<details class="checked">
<summary>Hogyan történik az ellenőrzés</summary>

A 8.1. szakasz védelmeinek mindegyikét a mellette megnevezett szakasz teszteli. Ezen felül automatizált tesztek átnézik egy teljes v3 csomag, a kulcshelyei, az elkötelezése és a zárórésze, egy v2 kártya és egy 2. verziójú identitásblob tárolt bájtjait. Azt vizsgálják, hogy egyikük sem tartalmaz 8 bájtos közös sorozatot egy titokkal. A teljes csomagnál ezek a titkok: a csomagkulcs, a belőle készült három alkulcs, a küldő magja és a belőle készült Ed25519, ML-DSA-87, ML-KEM-768 és ML-KEM-1024 titkok, valamint a címzett magja és ML-KEM titkai; a v2 kártyánál a mag és annak Ed25519, ML-DSA-87 és ML-KEM-1024 titkai; az identitásblobnál a mag és a jelszóból készült kulcs. A szándékosan összeállított hosszakat és a tartományon kívüli Argon2-beállításokat az alkalmazás még a munka megkezdése előtt elutasítja, összeomlás nélkül.

</details>

---

## 9. Platformok közötti különbségek

**Röviden.** A kriptográfia minden platformon ugyanaz: egyetlen közös központi rész, ugyanazok a formátumok és ugyanazok a bájtok. Az tér el, hogy az egyes platformok hogyan védik az alkalmazás fájljait, és hogyan működik az ujjlenyomattal vagy arccal történő feloldás. Az Android másképp védi az alkalmazás fájljait, mint az iPhone, és ez a dokumentum nem állítja, hogy az iPhone fájlvédelme Androidon is érvényes.

### 9.1 Mindenhol ugyanaz

- Egyetlen Rust nyelvű központi rész végzi az összes kriptográfiát minden platformon: ugyanaz a kód, ugyanazok a formátumok, ugyanazok a bájtok. Az egyik platformon készült csomag, kártya vagy identitás minden másikon megnyílik.
- Az identitásblob, a titkosított kapcsolattár és a beállításfájl formátuma mindenhol ugyanaz.
- Feloldott állapotban a mag libsodium által védett memóriában van, és az alkalmazás zárolásakor törlődik. A központi rész a jelszót is megtartja, közönséges memóriában, és az alkalmazás zárolásakor törli.
- A helyreállítási szavak bármely platformon ugyanazt az identitást állítják helyre.

### 9.2 Hol tárolódik az identitás, és hogyan működik a feloldás

| Platform | Identitásblob | Feloldás | A platform további védelme |
|---|---|---|---|
| **iPhone és iPad** | Az alkalmazás beállításfájljában | Jelszó, vagy Face ID / Touch ID, ha be van kapcsolva. A jelszót (nem a magot) ekkor az iOS Kulcskarika tárolja, csak ezen az eszközön, és csak akkor olvasható, ha az eszköz fel van oldva; az iOS a Face ID, a Touch ID vagy az eszköz jelkódja után adja ki. | Az alkalmazás minden fájlja az iOS „Complete” adatvédelmét használja: zárolt eszközön olvashatatlan. A beállításfájl kimarad a biztonsági mentésekből. Adatvédelmi takarás az appváltóban. |
| **Android** | Az alkalmazás beállításfájljában, az alkalmazás privát mappájában | Jelszó, vagy ujjlenyomatos vagy arcalapú feloldás, ha a telefonon erős biometrikus azonosító van regisztrálva. A jelszót egy Android Keystore kulcs alatt titkosítva tárolja, amely minden használatkor erős biometrikus (ujjlenyomatos vagy arcalapú) feloldást kér, a telefon PIN-kódjára való visszaesés nélkül. Egy új ujjlenyomat vagy arc hozzáadása használhatatlanná teszi ezt a kulcsot, és az alkalmazás ekkor a jelszót kéri, és megmondja, miért. | A belépési adatokkal titkosított tárhely (credential-encrypted storage): újraindítás után a telefon első feloldásáig olvashatatlan, utána viszont zárolt állapotban is olvasható. Nincs alkalmazásmentés, és nincs eszközről eszközre történő átvitel. A kiadási buildek blokkolják a képernyőképeket és a képernyőfelvételeket. |
| **Mac** | Az alkalmazás beállításfájljában | Csak jelszó | macOS App Sandbox. A beállításfájl kimarad a Time Machine biztonsági mentéseiből. |
| **Windows** | Az alkalmazás beállításfájljában | Csak jelszó | Nincs kifejezetten az alkalmazásra vonatkozó. |
| **Linux** | A Linux egyelőre nem támogatott platform; erre semmilyen állítás nem vonatkozik. | | |

### 9.3 Az Android nem iOS

Az Androidon nincs megfelelője annak az iOS adatvédelmi osztálynak, amelyet az iPhone az alkalmazás fájljaihoz használ. Egy olyan Android telefonon, amely zárolva van, de a legutóbbi újraindítása óta már fel volt oldva, egy támadó, aki át tud jutni az Android saját alkalmazás-elkülönítésén (rootolt vagy sebezhetőségen keresztül feltört telefon), el tudja olvasni az alkalmazás fájljait. A csomagokat, az identitásblobot és a kapcsolattárat az alkalmazás ekkor is titkosítja, és ezekhez a felhasználó kulcsai vagy jelszava kell. A beállításfájlban lévő DID és megjelenített név nincs titkosítva, és egy fájl, amelyet az alkalmazás éppen megnyitott, olvasható a privát mappájában, amíg az alkalmazás ki nem üríti (amikor a visszafejtési ablak bezárul, miután a fájlt megosztották vagy elmentették, vagy a következő indításkor). Az alkalmazás szövegei sehol nem állítanak iOS-szerű adatvédelmet az Androidra.

Androidon, ha a telefon System WebView összetevője a 111-es verziónál régebbi, az alkalmazás csak egy képernyőt mutat, amely arra kéri a felhasználót, hogy frissítse azt a Google Playből; a gombja megnyitja a Google Playt, és maga az alkalmazás nem létesít kapcsolatot.

### 9.4 Biometria asztali gépen

Az asztali gépeken a biometrikus (ujjlenyomatos vagy arcalapú) feloldás kódja létezik, de ki van kapcsolva: a Rust nyelvű központi rész asztali gépen nem hajlandó kiadni egy mentett jelszót, és a képernyők nem kínálják fel Macen vagy Windowson.

### 9.5 Ugyanazok a bájtok minden processzoron

Egy könyvtár ritka esetekben különböző eredményeket számolhat különböző processzorokon. A posztkvantum-tesztek (11. szakasz) ezért minden olyan processzorcsaládon futnak, amelyre az alkalmazás megjelenik: Mac arm64 (minden teszt), Mac x86_64 és az iOS Simulator (a NIST tesztadatai, a libcrux keresztellenőrzés, a kulcs-, formátum- és módosítási tesztek; a befagyasztott v3 tesztfájlok), Android arm64 és armv7 (ugyanezek a tesztek, egy Pixel 6a-n futtatva; a tesztadatokat a futtatás előtt fájlonként összevetik a buildgépen lévő példánnyal, és összehasonlítják a lefuttatott tesztvektorok és a vizsgált fájlok számát), valamint Windows x86_64 (ugyanezek a tesztek, a kiadási buildben futtatva Windowson, mielőtt a Windows-alkalmazás elkészül). Az iPhone és iPad hardveren magán az alkalmazáson keresztül történik az ellenőrzés: a 3.0.0-s verzióval a Macen és Android-telefonon titkosított fájlok megnyílnak iPhone-on és iPaden, az ott titkosított fájlok pedig megnyílnak a többin.

### 9.6 A feloldás ideje

Egy Argon2id futtatás medián ideje a v2 beállítással (256 MiB, 3 menet, 1 sáv), platformonként öt futtatásból: Mac arm64 355 ms; Android-emulátor (arm64) 440 ms; iOS Simulator 793 ms; Pixel 6a 597 ms a telefon által futtatott 64 bites builddel, és 2304 ms a 32 bites builddel, amelyet csak a 64 bites támogatás nélküli telefonok futtatnak. Valódi iPhone-on az időt külön nem mérték. A lassabb telefonoknak tovább tart; a beállítás a blobban van tárolva, így semmi sem romlik el.

<details class="checked">
<summary>Hogyan történik az ellenőrzés</summary>

Automatizált tesztek átolvassák az Android-alkalmazás beállításait és kódját. Ellenőrzik, hogy a kiadási buildek blokkolják a képernyőképeket és a felvételeket, és kikapcsolják az alkalmazásmentést és az eszközről eszközre történő átvitelt. Azt is ellenőrzik, hogy a kiadási buildekből kimarad az internethasználati engedély és a hálózati kapcsolatok megtekintésére vonatkozó engedély. Az ujjlenyomatos vagy arcalapú feloldásról azt ellenőrzik, hogy minden használatkor erős biometrikus azonosítást kér. Macen, iPhone-on és iPaden tesztek ellenőrzik, hogy a beállításfájl meg van jelölve a biztonsági mentésekből való kihagyásra. Az asztali biometrikus útvonalról azt ellenőrzik, hogy a központi rész elutasítja. A feloldási időket kézzel mérték, platformonként öt futtatással, és a mediánt közlik.

</details>

---

## 10. Véletlenszerűség

**Röviden.** Minden véletlen érték, amelyet az alkalmazás a v3-hoz használ, például a kulcsok, közvetlenül az operációs rendszer biztonságos véletlengenerátorából származik, az alkalmazás egyetlen kis részén keresztül. Ha az operációs rendszer nem tud véletlen bájtokat adni, a művelet leáll; az alkalmazás soha nem tér át valami gyengébbre.

### 10.1 Egyetlen forrás

A v3 kód által használt minden véletlen érték az operációs rendszer biztonságos véletlengenerátorából származik, egyetlen kis modulon keresztül, amely a `getrandom` könyvtárra épül. Minden húzás közvetlenül az operációs rendszerhez megy; nincs saját, kezdőértékkel indított generátor, semmi sincs gyorsítótárazva, és egyetlen húzás sincs két célra felhasználva. Ha az operációs rendszer forrása meghibásodik, a művelet meghiúsul; soha nem tér át gyengébb bájtokra. A modul azt is ellenőrzi, hogy a forrás válaszol-e, mielőtt egy feladat elindul, így a feladat már az indulása előtt meghiúsul, nem menet közben.

### 10.2 Mi kerül húzásra

| Érték | Bájt | Mikor |
|---|---|---|
| Csomagkulcs (DEK) | 32 | minden csomagnál |
| file_salt | 32 | minden csomagnál |
| Folyamatazonosító (nincs tárolva) | 16 | minden csomagnál |
| Efemer X25519 titok | 32 | minden kulcshelynél, valódinál és álnál |
| ML-KEM beágyazási véletlen m | 32 | minden kulcshelynél, valódinál és álnál |
| Eldobható ML-KEM-1024 kulcsmag | 64 | minden álkulcshelynél |
| Eldobható X25519 titok | 32 | minden álkulcshelynél |
| Álburkolt érték | 32 | minden álkulcshelynél |
| Keverési húzások | egyenként 4, elvetéskor több | minden csomagnál |
| ML-DSA fedezési véletlen | 32 | minden csomagaláírásnál és minden kártyánál |
| Az identitásblob v2 sója és nonce-a | 16 + 12 | minden burkolásnál |
| Új identitás magja | 32 | minden új identitásnál |
| A kapcsolattár nonce-a | 12 | a kapcsolattár minden mentésénél |
| A helyreállítási szavak próbájának pozíciói | pozíciónként 1, elvetéskor több | a helyreállítási szavak minden próbájánál |
| Az ideiglenes kimenet neve (`.forge-partial-…`) | 8 | minden ideiglenes fájlnál vagy mappánál |
| Az alkalmazás egyes futásainak feljegyzési mappája | 8 | minden indításkor |
| Az alkalmazásba megosztott fájl beérkező mappájának neve (Android) | 16 | minden, az alkalmazásba megosztott vagy kiválasztott fájlnál |

<details class="checked">
<summary>Hogyan történik az ellenőrzés</summary>

Automatizált tesztek sok kulcshelyet és identitásblobot zárnak le. Azt vizsgálják, hogy minden véletlen érték minden alkalommal új, és hogy a különböző célokra húzott értékeknek nincsenek közös bájtjai. A véletlenforrásról azt ellenőrzik, hogy válaszol, és hogy minden alkalommal eltérő kimenetet ad.

</details>

---

## 11. Tesztelés

**Röviden.** A kriptográfia minden változtatása tesztvezérelten készült: előbb a teszt, aztán a kód. A posztkvantum-algoritmusokat a NIST saját tesztadataival és egy második, független implementációval is összevetik. Minden korábbi formátumból, amelyet az alkalmazás még olvas, mintafájlokat őriznek a tesztek mellett, és minden új verziónak meg kell nyitnia őket.

### 11.1 A NIST tesztadatai

A NIST ACVP tesztvektorainak egy részhalmazát (közzétett ismert válaszok, 2026. november 13-án letöltve, a forrásukkal és a teljes NIST-fájl hash-ével együtt feljegyezve) futtatják az ML-KEM-768-ra és az ML-KEM-1024-re (kulcsgenerálás, beágyazás, kibontás) és az ML-DSA-87-re (kulcsgenerálás, aláírás, aláírás-ellenőrzés). A tesztadat-fájlok hash alapján rögzítettek.

### 11.2 A libcrux keresztellenőrzés

Az alkalmazás RustCrypto kódját a libcruxszal, egy csak a tesztekben használt független implementációval vetik össze. Mindkét algoritmusnál 3 rögzített és 200 friss véletlen mag esetén a két implementációnak azonos ML-KEM-768 és ML-KEM-1024 nyilvános kulcsokat, titkosított szövegeket és közös titkokat kell adnia, meg kell nyitnia a másik titkosított szövegeit, és egyeznie kell a FIPS 203 implicit elutasításának eredményében egy megváltoztatott titkosított szövegre; valamint azonos ML-DSA-87 nyilvános kulcsokat és aláírásokat kell adnia ugyanabból a magból és véletlenből, el kell fogadnia a másik aláírásait, és a RustCrypto-nak el kell utasítania őket egy másik üzenetre. A libcruxnak, amely önállóan származtatja az identitás új kulcsait, szintén ugyanazokat a kulcsokat kell kapnia.

### 11.3 Befagyasztott tesztfájlok, hash alapján rögzítve

Minden korábbi formátumhoz, amelyet az alkalmazás még olvas, vannak befagyasztott tesztfájlok, amelyeket egy generátor egyszer elkészített, és soha nem generál újra: engine 1 és engine 2 csomagok, identitásblobok, helyreállítási szavak, kapcsolattárak, beállításfájlok és egy v1 kártya. A v3 befagyasztott csomagokat ad hozzá (egy jegyzetet, egy fájlt egy régi kártyás címzettel, egy két darabra kiterjedő mappát), egy v2 kártyát, egy v2 identitásblobot és egy második személy v2 kártyájához lezárt csomagot, valamint a 8. szakaszban leírt kulcsjavításhoz egy új kulcsokkal készült v2 kártyát, az új kulcsokhoz lezárt csomagokat (engine 2 és v3), és a tesztidentitások várt új kulcsait és DID-jeit. Minden befagyasztott fájl SHA-256 hash-e rögzítve van, és a tesztek meghiúsulnak, ha bármelyik fájl rögzítése hiányzik, vagy a fájl megváltozik. Minden későbbi verziónak meg kell nyitnia mindegyiket.

### 11.4 Módosítási tesztek

Ezek mindegyikét elutasítja az alkalmazás, és semmi sem marad meg: minden darabhatáron, egy darab belsejében, a zárórésznél és egy bájttal rövidebbre elvágott csomag; egy bájt a zárórész után; minden darab jelzőjének minden más értéke; egy megváltoztatott bájt a sóban, egy kulcshelyben, az elkötelezésben, a metaadatokban, egy darab hosszában, titkosított szövegében és tagjében, valamint a zárórészben; ismeretlen suite; szándékosan összeállított hosszak; nem kitöltött kulcshelyszám; egy címzett, aki újraépíti a tartalmat az aláíró aláírásai alatt; két kulcsot tartalmazó csomag; egy másik fájlba áthelyezett kulcshely; egy hamis, kis rendű X25519 kulcs; egy megváltoztatott címzetti kulcs.

### 11.5 Formátum- és oda-vissza tesztek

A felépítést bájtról bájtra ellenőrzik, a kitöltési szabályokkal, az álkulcshelyekkel és a keverés egyenletességével együtt, és azt is, hogy ugyanannak a fájlnak két lezárása a felépítésen kívül semmiben sem egyezik, és hogy a csomagok csak a küldőjüknek és a címzettjeiknek nyílnak meg.

### 11.6 Szivárgási tesztek

Egy v3 csomag (fejléc, kulcshelyek, elkötelezés, zárórész), egy v2 kártya és egy v2 identitásblob tárolt bájtjainál azt vizsgálják, hogy nem tartalmaznak 8 bájtos közös sorozatot egy titokkal: a teljes csomagnál a csomagkulccsal, a belőle készült három alkulccsal, a küldő magjával és a belőle készült Ed25519, ML-DSA-87, ML-KEM-768 és ML-KEM-1024 titkokkal, valamint a címzett magjával és ML-KEM titkaival; a v2 kártyánál a maggal és annak Ed25519, ML-DSA-87 és ML-KEM-1024 titkaival; az identitásblobnál a maggal és a jelszóból készült kulccsal.

### 11.7 Felülvizsgálatok

A munka minden részét felülvizsgálta egy MI-felülvizsgáló, amely nem látta a munkát, és minden problémát, amelyet ezek a felülvizsgálatok találtak, kijavítottak vagy jeleztek a fejlesztőnek, mielőtt a munkát beolvasztották. A kiadás előtt egy friss MI-felülvizsgáló felülvizsgálta a teljes kiadást, egy második körrel, amely teljes egészében elolvasta a v3 fájlokat olvasó és író kódot, egy további MI-felülvizsgálat pedig mindent keresett, amit a kiadás előtti utolsó változtatások elrontottak. Ezek belső felülvizsgálatok, amelyeket MI-felülvizsgálók végeztek, nem külső audit: emberi kriptográfusok által végzett audit még nem történt.

### 11.8 Teljes ellenőrzések

A 3.0.0-s verzió teljes ellenőrzései sikeresek voltak Macen, az Android-tesztekkel együtt. Windowson ugyanezek a tesztek a kiadási buildben futnak, mielőtt a Windows-alkalmazás elkészül.

<details class="checked">
<summary>Hogyan történik az ellenőrzés</summary>

Az itt leírt tesztek az alkalmazás kódjával együtt vannak tárolva. Az egy változtatást lefedő tesztek a változtatással együtt futnak, a teljes készlet pedig a kiadás előtt fut a 9.5. szakaszban felsorolt platformokon. A befagyasztott tesztfájlok a hash-ük alapján rögzítettek, így egy megváltozott vagy újragenerált fájl miatt a tesztek meghiúsulnak.

</details>

---

## 12. Kompatibilitás a régebbi formátumokkal

**Röviden.** Minden `.vlt2` fájl, valamint minden identitás, helyreállítási szó és kapcsolat, amelyet egy korábbi verzió készített, továbbra is működik, új lépés nélkül. Az egyetlen látható változás: minden identitás DID-je és névjegykódja egyszer megváltozik (2.3. szakasz), így a kapcsolatoknak szükségük van az új kártyára, hogy a fájlok a küldő nevét mutathassák. A régi fájlok soha nem változnak meg. Az új fájlok nem nyílnak meg az alkalmazás régebbi verzióiban, amelyek hibát jeleznek (a 2.0.0-ban „Nem sikerült befejezni”), és semmit sem változtatnak meg; elég a v3-ra frissíteni, amint elérhető a felhasználó alkalmazásáruházában.

### 12.1 Ami továbbra is működik

| Ami a felhasználónál van | A v3 után |
|---|---|
| A v3 előtt készült csomagok (engine 1 és engine 2; a nevük `.vlt2` végű, ahogy a v3 fájloké is) | A korábbiak szerint, örökre megnyílnak. „A küldő nem látható” jelzéssel jelennek meg, ezzel a szöveggel: „Ezt a fájlt a Doughnut Forge egy régebbi verziója készítette, ezért nem derül ki belőle, ki küldte.”, akkor is, ha egy kapcsolattól vagy magától a felhasználótól származnak. |
| v1 identitásblob | A korábbiak szerint feloldható; a következő feloldáskor v2-ként újraburkolva, az új DID-hez kötve, új lépés nélkül |
| 24 helyreállítási szó | Változatlan; a helyreállítás ugyanazt a magot, az új DID-et és minden kulcsot adja |
| A felhasználó saját DID-je, névjegykártyája és névjegykódja | Egyszer megváltoznak, a v3-ban történő első feloldáskor (2.3. szakasz). A régi kártyához lezárt fájlok továbbra is megnyílnak. Azoknak a kapcsolatoknak, akiknél a régi kártya van, szükségük van az újra, mielőtt a felhasználótól érkező fájlok a felhasználó nevét mutathatnák |
| Kapcsolattár | A korábbiak szerint megnyílik; csak új, opcionális mezők |
| v1 névjegykártyák | A korábbiak szerint importálhatók; az ezektől a kapcsolatoktól érkező fájlok ismeretlen küldővel jelennek meg, amíg meg nem osztanak egy v2 kártyát |
| Mentett kapcsolatok | Megmaradnak, és továbbra is lehet nekik küldeni (egy régi DID-hez lezárt ML-KEM-768 kulcshely). Ha a „Névjegykártya frissítése” ablakban egy új DID-et tartalmazó v2 kártyát választasz, az lecseréli a kapcsolatot, megtartva a nevét; hasonlítsd össze a névjegykódját. |
| Ujjlenyomat-, arc-, Face ID- és Touch ID-beállítások | Változatlanok |

### 12.2 Mi történik mentéskor

Az alkalmazás soha nem ír újra egy meglévő csomagot. Minden csomag, amelyet a v3-tól kezdve készít, v3 csomag, akkor is, ha a felhasználó megnyit egy régi fájlt, és újra titkosítja. A lemezen lévő régi fájlok soha nem változnak meg.

### 12.3 Régebbi alkalmazások és új fájlok

- Egy régebbi alkalmazás nem tudja megnyitni a v3 csomagokat vagy a v2 identitásblobot, és a v2 kártyát nem támogatott verzióként elutasítja (ezt az éles kiadás kódjában nézték meg; az előre irányuló ellenőrzés nem teszteli a kártyákat). Semmi sem íródik ki, és semmi sem vész el.
- A négy vizsgált kiadott verzió, a 2.0.0 (az éles kiadás), a 0.4.44, a 0.4.42 és a 0.4.41, mindegyike elutasít egy v3 csomagot, és semmit sem ír ki. (Ezt úgy ellenőrizték, hogy mindegyik engine-jét Macen lefuttatták minden befagyasztott v3 csomagon: mindegyik a nem támogatott engine-t megnevező hibával áll le, és semmit sem ír a célhelyre vagy a fájl mellé.) Ettől a kiadástól kezdve egy még újabb verzióból származó fájlnál az alkalmazás azt jelzi: „Újabb verzióval készült”.
- Egy régebbi alkalmazásban a v2 identitásblob (ami csak úgy lehetséges, ha egy tesztgépen visszaállnak egy régebbi verzióra) hibás jelszóként hiúsul meg; a helyreállítási szavak továbbra is helyreállítják az identitást.
- A v3 minden alkalmazásáruházba külön jut el, ahogy az adott áruház elérhetővé teszi. Amíg el nem jut a felhasználó áruházába, a felhasználó alkalmazása nem tudja megnyitni a v3 fájlokat, ahogy fent szerepel, és semmi sem vész el; frissítés után ugyanezek a fájlok megnyílnak.

<details class="checked">
<summary>Hogyan történik az ellenőrzés</summary>

Minden korábbi, még olvasott formátum befagyasztott fájljait (engine 1 és engine 2 csomagok, 1. verziójú identitásblobok, helyreállítási szavak, kapcsolattárak, beállításfájlok és egy v1 kártya) változatlanul őrzik, és minden új verzió tesztjei megnyitják őket. Az előző kiadás kódjával készült fájlokat is megőrzik és megnyitják, a mappákat is beleértve. Tesztek ellenőrzik, hogy egy újabb verzióból származó csomagnál, kártyánál vagy identitásnál az alkalmazás azt jelzi: „Újabb verzióval készült”, és hogy egy régebbi alkalmazás beolvassa egy 2. verziójú identitás nevét, majd nem tudja feloldani, ahogy hibás jelszónál is történne. Az éles kiadásról, a 2.0.0-ról és három korábbiról, a 0.4.44-ről, a 0.4.42-ről és a 0.4.41-ről egyenként ellenőrzik, hogy minden befagyasztott v3 tesztfájlt a nem támogatott engine-t megnevező hibával utasítanak el, semmit sem írva a célhelyre vagy a fájl mellé, miközben az aktuális kóddal, az általuk ismert formátumokban készült fájlokat továbbra is megnyitják.

</details>

---

## 13. Könyvtárak

**Röviden.** A Doughnut Forge minden algoritmushoz jól ismert, nyílt forráskódú könyvtárakat használ, és nem ír saját rejtjeleket. Az, ahogyan ezeket kombinálja (4–6. szakasz), az alkalmazás saját kódja.

Az alkalmazás könyvtárverzióinak zárolt listájából, a 3.0.0 kiadáshoz.

| Cél | Könyvtár | Verzió |
|---|---|---|
| AES-256-GCM | aes-gcm (RustCrypto) | 0.10.3 |
| Argon2id | argon2 (RustCrypto) | 0.5.3 |
| ML-KEM-768 és ML-KEM-1024 | ml-kem (RustCrypto) | 0.3.2 |
| ML-DSA-87 | ml-dsa (RustCrypto) | 0.1.2 |
| X25519 | x25519-dalek | 2.0.1 |
| Ed25519 | ed25519-dalek | 2.2.0 |
| Curve25519 | curve25519-dalek | 4.1.3 |
| HKDF | hkdf (RustCrypto) | 0.12.4 |
| SHA-256 és SHA-512 | sha2 (RustCrypto) | 0.10.9 |
| Konstans idejű összehasonlítás | subtle | 2.6.1 |
| Az operációs rendszer véletlenforrása | getrandom | 0.2.17 (az alkalmazás saját véletlenszám-modulja; más könyvtárak a 0.3.4-es és a 0.4.3-as verziót is behozzák a buildbe) |
| Helyreállítási szavak | bip39 | 2.2.2 |
| Titkok a memóriában | secrets (libsodium) | 1.3.0 |
| Titkok törlése a memóriából | zeroize | 1.9.0 |
| Tömörítés | zstd | 0.13.4 |
| Csak a tesztek keresztellenőrzéséhez, soha nem az alkalmazásban | libcrux-ml-kem, libcrux-ml-dsa | 0.0.11 |

<details class="checked">
<summary>Hogyan történik az ellenőrzés</summary>

A fenti verziók az alkalmazás zárolt könyvtárlistájából származnak, amely minden build minden könyvtárának pontos verzióját rögzíti. Egy automatizált teszt ellenőrzi, hogy a tömörítő könyvtárak legalább azokon a verziókon maradnak, amelyek a közzétett biztonsági figyelmeztetéseikben leírt hibákat javítják. A posztkvantum-könyvtárakat a NIST tesztadataival és a libcruxszal vetik össze, a 11. szakaszban leírtak szerint.

</details>

---

## Szójegyzék

- **AES-256-GCM.** Széles körben használt rejtjel, amely titkosítja az adatokat, és egy 16 bájtos taget ad hozzájuk, így a titkosított adatok bármilyen megváltozása esetén nem nyílnak meg. A „256” a kulcs hossza bitben.
- **Argon2id.** Jelszónyújtó függvény, amely miatt minden jelszótalálgatás meghatározott mennyiségű időt és memóriát igényel.
- **Kapcsolódó adat (AAD).** Kiegészítő adat, amely nincs titkosítva, de egy titkosított üzenethez van kötve, így ha megváltozik, az üzenet nem nyílik meg.
- **BIP-39.** Közzétett szabvány egy titok szólistaként való leírására.
- **Névjegykártya.** Kis fájl (`.vltc2`), amely egy személy nevét és nyilvános kulcsait tartalmazza, és amelyet az illető megoszt, hogy mások fájlokat küldhessenek neki.
- **Névjegykód.** 16 karakter, amely egy identitás DID-jéből és, új kártya esetén, a két aláírókulcsából készül. Két ember személyesen vagy hívásban hasonlítja össze, hogy megbizonyosodjon róla, hogy a kártya a megfelelő.
- **DEK, csomagkulcs.** A véletlen kulcs, amely egy fájlt véd. Külön le van zárva minden személy számára, akinek a fájl szól.
- **DID.** Decentralizált azonosító (decentralised identifier): egy identitás nyilvános neve, amely az X25519 és ML-KEM-768 nyilvános kulcsait nevezi meg.
- **Ed25519.** Széles körben használt klasszikus aláírási séma.
- **Efemer kulcs.** Egyetlen felhasználásra frissen készített, majd eldobott kulcs.
- **Hash (SHA-256, SHA-512).** Függvény, amely bármilyen bemenetet rövid, rögzített hosszúságú ujjlenyomattá alakít; a bemenet bármely bájtjának megváltoztatása teljesen megváltoztatja az ujjlenyomatot.
- **HKDF.** Szabványos függvény, amely egy titokból több független kulcsot készít, mindegyiket a saját címkéjéhez kötve.
- **Hibrid.** Egy klasszikus és egy posztkvantum-módszer együttes használata, így a támadónak mindkettőt fel kell törnie. A 8. szakasz megad egy korlátot azokra az identitásokra, amelyeknek v3 előtti DID-je meg lett osztva.
- **Kulcselkötelezés.** A fájlban tárolt érték, amely pontosan egy kulcshoz köti a fájlt, így egy fájlt nem lehet úgy elkészíteni, hogy különböző személyeknek különbözőképpen nyíljon meg.
- **Kulcshely.** A fájl fejlécének az a része, amely a fájl kulcsát tartalmazza, egy személy számára lezárva.
- **ML-DSA-87.** A NIST által a FIPS 204-ben szabványosított posztkvantum-aláírási séma, a legerősebb beállításán.
- **ML-KEM-768, ML-KEM-1024.** A NIST által a FIPS 203-ban szabványosított posztkvantum-kulcscsere. Az 1024 a legerősebb beállítás.
- **NIST.** Az Egyesült Államok Nemzeti Szabványügyi és Technológiai Intézete, amely az itt használt posztkvantum-szabványokat közzéteszi.
- **Nonce.** „Egyszer használt szám” (number used once): olyan érték, amely ugyanazon kulcs alatt soha nem ismétlődhet.
- **Posztkvantum.** Úgy tervezve, hogy ellenálljon a jövőbeli kvantumszámítógépek támadásainak.
- **Helyreállítási szavak.** A 24 szó, amely leírva maga a mag.
- **Só.** Véletlen érték, amelyet egy kulcs készítésekor kevernek bele, így ugyanaz a jelszó vagy titok minden alkalommal más kulcsot ad.
- **Mag.** Az az egyetlen 32 bájtos titok, amelyből egy identitás minden kulcsa készül.
- **Oldalcsatorna.** Olyan információ, amely abból szivárog ki, ahogyan egy eszköz működik (időzítés, áramfelvétel, memória), nem abból, amit kiad.
- **Aláírás.** Privát kulccsal készített érték, amelyet bárki ellenőrizhet, akinél megvan a hozzá tartozó nyilvános kulcs, és amely megmutatja, hogy az aláírt adat az aláírás óta nem változott.
- **X25519.** Széles körben használt, elliptikus görbéken alapuló klasszikus kulcscsere.
- **Zstandard.** Tömörítési módszer, amelyet az alkalmazás a titkosítás előtt használ, hogy a fájlok kisebbek legyenek.
