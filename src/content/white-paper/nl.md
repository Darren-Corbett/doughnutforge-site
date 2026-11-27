---
title: Whitepaper over de beveiliging van Doughnut Forge
description: Hoe Doughnut Forge bestanden, sleutels en identiteiten beschermt, eerst in gewone woorden en daarna in technisch detail, met hoe elk deel wordt getest.
lead: Hoe Doughnut Forge bestanden, sleutels en identiteiten beschermt. Elk deel begint in gewone woorden en geeft daarna alle details.
pdf: De whitepaper downloaden (pdf)
lang: nl
reference: Dit is een vertaling. De Engelse versie is leidend.
---

## Overzicht

**Wat Doughnut Forge beschermt.** Doughnut Forge versleutelt bestanden, mappen en notities, zodat alleen de mensen voor wie ze bedoeld zijn ze kunnen openen. De app werkt op Android, iPhone en iPad, Mac en Windows. Er zijn geen servers, geen accounts en geen cloudopslag. Sleutels worden op het apparaat gemaakt, bestanden worden op het apparaat versleuteld, en niets verlaat het apparaat tenzij de persoon het deelt.

**Hoe.** Elke persoon heeft één identiteit: een geheim van 32 willekeurige bytes, opgeschreven als 24 herstelwoorden. Alle sleutels van die persoon worden daaruit gemaakt. Wanneer een bestand wordt versleuteld, wordt het vergrendeld met een eigen, nieuwe sleutel, en die sleutel wordt daarna apart vergrendeld voor elke persoon die het bestand mag openen. Elk van die sloten gebruikt twee methoden tegelijk: een klassieke methode die al lang wordt vertrouwd, en een post-kwantummethode die is ontworpen om bestand te zijn tegen aanvallen van toekomstige kwantumcomputers. De post-kwantummethoden zijn NIST-standaarden (NIST is het Amerikaanse National Institute of Standards and Technology). Een aanvaller zou beide moeten kraken, met één grens: voor een identiteit waarvan de publieke naam (de DID) van vóór v3 is gedeeld, zou een toekomstige kwantumcomputer toch elke sleutel kunnen terugrekenen (hoofdstuk 8, ‘Een zwakke plek, gevonden en verholpen vóór de release’). Elk nieuw bestand wordt ook twee keer ondertekend door de persoon die het heeft gemaakt, opnieuw met één klassieke en één post-kwantummethode, en de handtekeningen dekken het hele bestand. Op het apparaat blijft de identiteit vergrendeld onder het wachtwoord van de persoon, uitgerekt met een opzettelijk trage functie die veel geheugen vraagt, zodat het raden van wachtwoorden duur is.

**Wat een persoon ziet.** Een bestand in het nieuwe formaat dat is gewijzigd, ingekort, in een andere volgorde gezet of met een ander bestand vermengd, gaat niet open, en er wordt niets van bewaard, tenzij de persoon het openen van een map halverwege stopt: dan blijven de bestanden die al klaar zijn bewaard (paragraaf 7.4).

Als op een Mac of Windows-computer de app zelf wordt gestopt terwijl een bestand wordt geopend (door een crash of geforceerd stoppen), kan een tijdelijke kopie van het deel dat al is geopend achterblijven in de map waarin werd geopend, tot de app de volgende keer start. De app legt elke zulke kopie vast voordat die wordt gemaakt en verwijdert haar bij de volgende start; waar de app de map niet kan bereiken, meldt zij de persoon waar de kopie staat, na het ontgrendelen, bij elke start tot de kopie weg is (paragrafen 4.8 en 8.2). Op iPhone, iPad en Android opent de app bestanden in haar eigen privémap, die zij bij elke start leegmaakt.

De app noemt een contact alleen als afzender wanneer het bestand is ondertekend met de sleutels op de nieuwe kaart van dat contact. Anders laat zij zien dat de afzender onbekend is. De naam is maar zo betrouwbaar als de kaart: vergelijk de contactcode.

**Waartegen het niet beschermt.**

- Een apparaat dat al is gecompromitteerd (malware, of iemand die het apparaat in handen heeft terwijl de app ontgrendeld is).
- Iedereen die de 24 herstelwoorden heeft, of het wachtwoord samen met het apparaat; op iPhone en iPad met Face ID of Touch ID aan ook iedereen met het apparaat en de toegangscode ervan.
- Wat ontvangers met een bestand doen zodra ze het hebben geopend. Ontvangers kunnen ook aan anderen laten zien wie een bestand heeft ondertekend.
- Wat van buiten een bestand te zien is: de grootte, de naam op de schijf, de datums, waar het wordt bewaard en hoe het wordt verstuurd.
- Een vergeten wachtwoord als ook de herstelwoorden kwijt zijn. Er is geen server en geen andere weg terug.
- Een toekomstige kwantumcomputer, voor een identiteit waarvan de DID of contactkaart van vóór v3 is gedeeld, voor elk bestand in het oudere formaat (engine 1) waarvan de header die DID noemt, en voor een bestand dat is gestuurd naar een contact dat alleen van een oude kaart bekend is, omdat de sleutel van dat bestand is vergrendeld voor de oude DID van dat contact (paragraaf 3.2). Nieuwe herstelwoorden (een nieuwe identiteit) zijn de enige oplossing voor een blootgestelde identiteit. Een contact bijwerken met de nieuwe kaart helpt niet: de oude DID stond op de oude kaart, dus de seed van dat contact, en daarmee de nieuwe sleutels, blijft blootgesteld. Alleen als het contact een nieuwe identiteit maakt en de kaart daarvan deelt, zijn latere bestanden beschermd (hoofdstuk 8).
- Iedereen die later de herstelwoorden of de seed van een identiteit in handen krijgt. Er is geen forward secrecy en geen intrekking: bestanden worden verzegeld voor de langlevende sleutels van elke ontvanger, gemaakt uit de seed (alleen de kant van de afzender in elk sleutelvak is nieuw), dus iedereen die later de 24 herstelwoorden of de seed krijgt, kan elk vastgelegd bestand openen dat naar die identiteit is gestuurd. Een uitgelekte identiteit kan niet worden ingetrokken of vervangen, behalve door een nieuwe identiteit te maken, en oude bestanden blijven leesbaar onder de oude.
- Zwakke plekken in de algoritmen die nog niemand heeft gevonden. Twee methoden tegelijk gebruiken beperkt de schade als er één wordt gekraakt (voor identiteiten die niet onder de grens hierboven vallen); het kan fouten in allebei niet uitsluiten.

**Wat er nieuw is in cryptoformaat v3.** v3 is een nieuw bestandsformaat, een nieuwe contactkaart, een nieuwe contactcode en een nieuwe manier om de identiteit onder een wachtwoord te bewaren. Het voegt ML-KEM-1024 en ML-DSA-87 (de sterkste instellingen van de NIST-standaarden ML-KEM en ML-DSA) toe aan elke identiteit, ondertekent het hele bestand met zowel een klassieke als een post-kwantumhandtekening, verbindt elk deel van een bestand met elk ander deel, toont alleen een ruw bereik voor het aantal mensen voor wie een bestand bedoeld is en voor de lengte van de naam (het aantal ontvangers dat alleen van een oude kaart bekend is, blijft precies zichtbaar), en bewaart de identiteit onder veel sterkere wachtwoordinstellingen. Het maakt ook de X25519- en Ed25519-sleutels van elke identiteit uit de seed via eigen labels, zodat de DID en de contactcode van elke identiteit één keer veranderen (paragraaf 2.3). Elk `.vlt2`-bestand dat met een eerdere versie is gemaakt, blijft opengaan.

**Over dit document.** Het beschrijft Doughnut Forge 3.0.0, de release die cryptoformaat v3 invoert. Doughnut Forge heeft geen externe beveiligingsaudit gehad: er heeft nog geen audit door menselijke cryptografen plaatsgevonden. De reviews in paragraaf 11.7 zijn uitgevoerd door AI-reviewers. Elk hoofdstuk begint met een korte samenvatting in gewone woorden, geeft daarna alle technische details en eindigt met ‘Hoe dit wordt getest’: wat er is getest, en hoe. Achteraan staat een woordenlijst. In dit document betekent een bestand openen wat Ontsleutelen in de app doet.

---

## 1. Ontwerpprincipes

**Kort gezegd.** Doughnut Forge werkt volledig op het apparaat, maakt elke sleutel uit één geheim, en gebruikt voor elk nieuw bestand en elke nieuwe contactkaart een al lang gevestigde (‘klassieke’) methode en een post-kwantummethode samen. De app is gebouwd uit gepubliceerde, veelgebruikte standaarden, en weigert elk bestand, elke kaart en elke identiteit waarvan de opbouw niet precies klopt met het formaat.

1. **Offline, altijd.** De app maakt zelf geen netwerkverbindingen: geen account, geen aanmelding, geen analytics, geen crashrapporten, geen controle op updates. (Apple, Google en Microsoft kunnen via het besturingssysteem crashrapporten verzamelen als de persoon dat toestaat in de eigen instellingen van het systeem; de app stuurt zelf niets. Om zulke rapporten leesbaar te maken, worden bij elke iPhone- en iPad-build de namen van de eigen functies van de app meegeleverd; die gaan alleen naar Apple, met de upload. De Mac-build van 3.0.0 bevat ze niet.) Er is geen server die sleutels zou kunnen bewaren, zou kunnen zien wie met wie communiceert, of gedwongen zou kunnen worden iets af te geven. Op iPhone, iPad en Android is Doughnut Forge gratis te downloaden en te gebruiken, inclusief tekstversleuteling en het openen van alles wat naar u is gestuurd. Het versleutelen van bestanden, foto’s en video’s is een eenmalige aankoop. De aankoop wordt volledig afgehandeld door de App Store of Google Play: de eigen app van de store en het besturingssysteem communiceren met de store. De app vraagt het systeem om de prijs en om het aankoopvenster van de store, en vraagt of de aankoop in bezit is; op Android bevestigt de app de aankoop ook. Op iPhone en iPad telt de app alleen aankopen mee die de App Store heeft ondertekend en die StoreKit op het apparaat heeft gecontroleerd. Op Android controleert de app elke aankoop op het apparaat aan de hand van de handtekening van Google Play, met de publieke sleutel van de app uit Google Play. Dat gebeurt voordat bestandsversleuteling wordt ingeschakeld of de aankoop aan Google Play wordt bevestigd. Een aankoop die niet door deze controle komt, telt niet mee. Op iPhone, iPad en Android wordt de opgeslagen aankoop verzegeld met een sleutel die in de beveiligde opslag van het apparaat wordt bewaard. Als het zegel niet klopt, wacht bestandsversleuteling tot de store de aankoop bevestigt. Tekst versleutelen en het openen van alles wat naar de persoon is gestuurd, blijven werken. Apple of Google ziet dat het store-account de aankoop heeft gedaan, zoals bij elke aankoop; geen van beide ziet bestanden, sleutels, contacten of identiteiten, en de app stuurt naar geen van beide iets. Op iPhone en iPad telt ook het gecontroleerde App Store-gegeven van een eerste download vóór 3.0.0 als de aankoop. Bestandsversleuteling wordt alleen opnieuw vergrendeld wanneer de store zelf meldt dat de aankoop is terugbetaald of niet meer in bezit is; wanneer de store niet bereikbaar is, verandert er niets. Tekst versleutelen en het openen van alles wat naar de persoon is gestuurd, worden nooit vergrendeld. Mac en Windows zijn betaalde apps, één keer gekocht in hun eigen store, zonder in-app-aankoop. Waaruit dit blijkt, verschilt per platform. Op elk platform bevat de eigen code van de app geen netwerkaanroepen en gebruikt zij geen netwerkplug-in, en het contentbeleid van de app laat haar schermen alleen verbinding maken met de eigen kern van de app. Op Android laten releasebuilds bovendien de toestemmingen weg om internet te gebruiken en om netwerkverbindingen te bekijken. Android zelf blokkeert dus elke verbinding van de app, ook die van de aankoopbibliotheek. Op Mac, iPhone, iPad en Windows blokkeert het systeem geen verbindingen (de sandboxinstellingen van de Mac-app staan uitgaande verbindingen toe), dus daar rust dit alleen op de code van de app.
2. **Eén identiteit, uit één geheim.** De identiteit van een persoon is één willekeurig geheim van 256 bits, de seed genoemd. Elke privésleutel wordt daaruit gemaakt, dus de 24 herstelwoorden brengen elke sleutel terug, op elk apparaat.
3. **Standaard hybride.** ‘Hybride’ betekent twee methoden samen. Elke sleuteluitwisseling (de stap waarmee een ontvanger, en alleen die ontvanger, de sleutel van een bestand terugkrijgt) gebruikt een klassiek algoritme en een post-kwantumalgoritme samen, en elke v3-handtekening wordt twee keer gemaakt, één keer met elk soort. Een aanvaller moet beide kraken, behalve bij een identiteit waarvan de DID van vóór v3 is gedeeld: hoofdstuk 8 geeft die grens.
4. **Standaardonderdelen, geen nieuwe primitieven.** Een primitief is een cryptografische basisbouwsteen, zoals een cijfer. Doughnut Forge gebruikt AES-256-GCM, X25519, Ed25519, ML-KEM (FIPS 203), ML-DSA (FIPS 204), SHA-2, HKDF en Argon2id, uit onderhouden opensource-Rust-bibliotheken. De app combineert ze; zij bedenkt geen eigen cijfers.
5. **Eén sleutel per taak.** Elke sleutel wordt voor één doel gebruikt en is van elke andere gescheiden door een eigen label in HKDF (een standaardfunctie die van één geheim meerdere onafhankelijke sleutels maakt).
6. **Weigeren, niet gokken.** Een v3-pakket, v2-kaart of identiteit waarvan de opbouw niet precies klopt met het formaat, wordt geweigerd. (De verzegelde metadata en de opgeslagen identiteit zijn JSON: hun lezers eisen hun velden en negeren alle andere; paragrafen 4.2 en 5.2.) Niets uit een bestand wordt op het scherm getoond, een naam gegeven of bewaard voordat elke controle is geslaagd (paragraaf 4.8 geeft de uitzonderingen).
7. **Bestanden die met eerdere versies zijn gemaakt, gaan altijd open.** Elk formaat dat de app in een `.vlt2`-bestand heeft geschreven, v3 inbegrepen, blijft leesbaar. Geen enkel herstelwoord verandert ooit. v3 maakt één uitzondering voor sleutels: de X25519- en Ed25519-sleutels, en daarmee de DID en de contactcode, veranderen één keer om een zwakke plek te verhelpen (hoofdstuk 8); bestanden die voor de oude sleutels zijn verzegeld, gaan nog steeds open.
8. **De kern controleert alles zelf.** De kern van de app, geschreven in Rust, vertrouwt niet wat de schermen van de app sturen: bij het ontgrendelen leest de kern de opgeslagen identiteit zelf, en hij controleert elk pad, elke sleutel en elke handtekening. Een identiteit die hij zelf heeft gemaakt, slaat hij op vier momenten op: wanneer een identiteit wordt aangemaakt (na de controle van de herstelwoorden, of wanneer de persoon die overslaat), hersteld, een nieuw wachtwoord krijgt, of bij het ontgrendelen opnieuw wordt geschreven (paragraaf 5.3). Behalve het wissen ervan wanneer de persoon de identiteit verwijdert (Identiteit verwijderen, wat de kern alleen toestaat terwijl die identiteit ontgrendeld is), is de enige andere wijziging die hij opslaat een nieuwe naam voor de opgeslagen identiteit. De naam is het enige deel van een opgeslagen identiteit dat van de schermen komt; de kern toetst hem aan de naamregels wanneer een identiteit wordt aangemaakt, hersteld of hernoemd. Hij slaat nooit een identiteit op die de schermen sturen, en schrijft nooit over een andere opgeslagen identiteit heen.

<details class="checked">
<summary>Hoe dit wordt getest</summary>

Geautomatiseerde tests lezen de instellingen van de Android-app om te controleren dat releasebuilds de toestemmingen weglaten om internet te gebruiken en om netwerkverbindingen te bekijken. De aankoopbibliotheek zou ze allebei toevoegen. Het contentbeleid van de app, vastgelegd in haar configuratie, laat haar schermen alleen verbinding maken met de eigen kern van de app; geen geautomatiseerde test leest het. Geautomatiseerde tests controleren dat de ontgrendelopdrachten geen identiteit van de schermen aannemen en in plaats daarvan de opgeslagen identiteit lezen. Andere tests controleren dat geen enkele opdracht een identiteit opslaat die door de schermen is gestuurd, dat aanmaken precies de identiteit opslaat die de kern heeft gemaakt, en alleen na de controle van de herstelwoorden of nadat de persoon ervoor kiest die over te slaan, dat herstellen over een andere opgeslagen identiteit heen wordt geweigerd en niets opent, en dat aanmaken en herstellen een naam weigeren die de naamregels van de app weigeren (spaties, tabs en regeleinden aan het begin of eind niet meegerekend: meer dan 64 tekens, niets zichtbaars, of een stuur- of richtingsteken) voordat er een sleutel wordt gemaakt of een herstelwoord wordt gebruikt. Geautomatiseerde tests controleren dat bestandsversleuteling in de kern van de app wordt geweigerd zolang die vergrendeld is, wat de schermen ook sturen, dat tekst nooit wordt vergrendeld, en dat Mac en Windows nooit vergrendelen. Op iPhone en iPad controleren tests dat een gecontroleerd App Store-gegeven van een eerste download vóór 3.0.0 als de aankoop telt. Tests controleren ook dat bestandsversleuteling alleen opnieuw wordt vergrendeld op een eigen, duidelijk antwoord van de store (op Android alleen wanneer Google Play antwoordt en de aankoop niet in de lijst staat; nooit bij een fout, offline of bij een onduidelijk antwoord), en dat een aankoop pas wordt bevestigd zodra Google Play hem als betaald meldt. Andere tests controleren dat de opgeslagen aankoop en de verzegelde kopie ervan altijd samen worden geschreven. Een sleutel die even niet te lezen is, vergrendelt nooit iets. Als de sleutel ontbreekt of de opgeslagen aankoop buiten de app is gewijzigd, wacht bestandsversleuteling op het antwoord van de store. Andere tests controleren dat elke Android-aankoop aan de hand van de handtekening van Google Play wordt gecontroleerd voordat hij meetelt of wordt bevestigd. Een aankoop die niet door deze controle komt, schakelt bestandsversleuteling nooit in, en schakelt haar ook nooit weer uit. Op iPhone en iPad is de controle die van StoreKit zelf; tests dekken hoe de kern van de app het antwoord ervan toepast, niet de Swift-code die het leest. Elk van de andere principes wordt getest in het hoofdstuk dat het beschrijft.

</details>

---

## 2. Sleutels uit de herstelwoorden

**Kort gezegd.** De identiteit van een persoon is één geheim van 32 willekeurige bytes. De 24 herstelwoorden zijn datzelfde geheim, geschreven als woorden, dus ze brengen elke sleutel terug. v3 voegt twee nieuwe sleutels toe, gemaakt uit hetzelfde geheim, en maakt de twee klassieke sleutels er nu via eigen labels uit, in plaats van het geheim zelf als sleutel te gebruiken. Niemand hoeft een nieuwe back-up te maken. De publieke naam van de identiteit (de DID) en de contactcode veranderen één keer, in v3.

### 2.1 De seed

Een identiteit is één seed van 32 bytes, getrokken uit de veilige willekeurbron van het besturingssysteem wanneer de identiteit wordt aangemaakt. De 24 herstelwoorden zijn die seed, geschreven in de Engelse BIP-39-woordenlijst (een gepubliceerde standaardlijst van 2.048 woorden): de woorden coderen de seed zelf, met de controlesom van BIP-39, dus herstellen uit de woorden geeft precies dezelfde 32 bytes terug.

De seed wordt nooit onversleuteld bewaard. Op het apparaat staat hij alleen in de identiteitsblob, verzegeld onder het wachtwoord van de persoon (hoofdstuk 5). Zolang de app ontgrendeld is, wordt hij bewaard in vergrendeld, bewaakt geheugen (geleverd door de bibliotheek libsodium) en gewist wanneer de app vergrendelt.

### 2.2 Wat er uit de seed wordt gemaakt

<figure class="diagram">
<svg viewBox="0 0 810 515" role="img" aria-labelledby="keys-title">
<title id="keys-title">Elke sleutel wordt uit de seed gemaakt, en de seed zijn de 24 herstelwoorden</title>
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
<text x="110" y="35" text-anchor="middle">24 herstelwoorden</text>
<text x="122" y="80" font-size="12" fill="#64748b">BIP-39: dezelfde 32 bytes</text>
<text x="110" y="125" text-anchor="middle">Seed (32 bytes)</text>
<text x="122" y="170" font-size="12" fill="#64748b">HKDF, label: doughnut-forge v3 x25519 secret</text>
<text x="480" y="181">X25519-sleutelpaar (gewijzigd in v3)</text>
<text x="122" y="214" font-size="12" fill="#64748b">HKDF, label: doughnut-forge v3 ed25519 seed</text>
<text x="480" y="225">Ed25519-signeersleutel (gewijzigd in v3)</text>
<text x="122" y="258" font-size="12" fill="#64748b">HKDF, label: doughnut-forge ml-kem-768 seed</text>
<text x="480" y="269">ML-KEM-768-sleutelpaar</text>
<text x="122" y="302" font-size="12" fill="#64748b">HKDF, label: doughnut-forge v3 ml-kem-1024 seed</text>
<text x="480" y="313">ML-KEM-1024-sleutelpaar (nieuw in v3)</text>
<text x="122" y="346" font-size="12" fill="#64748b">HKDF, label: doughnut-forge v3 ml-dsa-87 seed</text>
<text x="480" y="357">ML-DSA-87-sleutelpaar (nieuw in v3)</text>
<text x="122" y="390" font-size="12" fill="#64748b">HKDF, label: doughnut-forge contact-store v1</text>
<text x="480" y="401">Sleutel van de contactenopslag</text>
<text x="122" y="434" font-size="12" fill="#64748b">HKDF, label: doughnut-forge contact-store id v1</text>
<text x="480" y="445">Bestandsnaam van de contactenopslag</text>
<text x="480" y="491">DID (publieke naam van de identiteit)</text>
</g></svg>
</figure>

| Sleutel | Hoe hij wordt gemaakt | Sinds | Verandert in v3? |
|---|---|---|---|
| **X25519-sleutelpaar** | HKDF-SHA256 (geen salt, de seed, label `doughnut-forge v3 x25519 secret`) naar 32 bytes, gebruikt als X25519-geheim (de X25519-bibliotheek clampt het, zoals RFC 7748 voorschrijft). Vóór v3: de seed zelf was het X25519-geheim | **v3** | Gewijzigd |
| **Ed25519-signeersleutel** | HKDF-SHA256 (geen salt, de seed, label `doughnut-forge v3 ed25519 seed`) naar 32 bytes, gebruikt als geheime Ed25519-sleutel (RFC 8032). Vóór v3: de seed zelf was de geheime Ed25519-sleutel | **v3** | Gewijzigd |
| ML-KEM-768-sleutelpaar | HKDF-SHA256 (geen salt, de seed, label `doughnut-forge ml-kem-768 seed`) naar 64 bytes, gebruikt als FIPS 203-seed (d, daarna z) | eerste release | Nee |
| DID | `did:forge:z` + base58 (Bitcoin-alfabet) van de 1.218 bytes (0x12 0x01, publieke X25519-sleutel, publieke ML-KEM-768-sleutel) | eerste release | Zelfde opbouw; één keer gewijzigd in v3, omdat de publieke X25519-sleutel erin de nieuwe is |
| Sleutel van de contactenopslag | HKDF-SHA256 (geen salt, de seed, label `doughnut-forge contact-store v1`) naar 32 bytes | 0.4.x | Nee |
| Bestandsnaam van de contactenopslag | 8 bytes van HKDF-SHA256 (geen salt, de seed, label `doughnut-forge contact-store id v1`) | 0.4.x | Nee |
| **ML-KEM-1024-sleutelpaar** | HKDF-SHA256 (geen salt, de seed, label `doughnut-forge v3 ml-kem-1024 seed`) naar 64 bytes, gebruikt als FIPS 203-seed (d, daarna z) | **v3** | Nieuw |
| **ML-DSA-87-sleutelpaar** | HKDF-SHA256 (geen salt, de seed, label `doughnut-forge v3 ml-dsa-87 seed`) naar 32 bytes, gebruikt als FIPS 204-seed (ξ) | **v3** | Nieuw |

Een DID (decentralised identifier, gedecentraliseerde identificatie) is de publieke naam van de identiteit: een tekenreeks die iedereen mag hebben en die twee van de publieke sleutels van de persoon noemt (X25519 en ML-KEM-768). Een sleutelpaar is een privésleutel, die geheim blijft, en de bijbehorende publieke sleutel, die gedeeld kan worden.

### 2.3 Wat dit betekent

- **Wat blijft.** De ML-KEM-768-sleutel, de sleutel van de contactenopslag en de bestandsnaam van de contactenopslag zijn byte voor byte wat elke uitgebrachte versie die ze heeft, maakt.
- **Geen enkele sleutel die v3 publiceert of voor nieuwe bestanden gebruikt, is de seed zelf.** Vóór v3 was de seed zelf het X25519-geheim en de geheime Ed25519-sleutel. In v3 wordt elke sleutel uit de seed gemaakt via HKDF met een eigen label. Hoofdstuk 8 legt uit waarom (‘Een zwakke plek, gevonden en verholpen vóór de release’).
- **Niemand maakt een nieuwe back-up.** De nieuwe X25519-, Ed25519-, ML-KEM-1024- en ML-DSA-87-sleutels komen uit dezelfde seed via eigen labels, dus de herstelwoorden die mensen al hebben, brengen ze terug.
- **De nieuwe labels worden één keer gebruikt.** Elk nieuw label komt precies één keer voor in de app en verschilt van elk ander label.
- **Voorgoed vast.** De vier nieuwe labels, de ML-KEM-seedvorm van 64 bytes en de ML-DSA-seedvorm van 32 bytes kunnen niet meer veranderen zodra v3 uitkomt, omdat een wijziging ervan de sleutels van elke identiteit zou veranderen.
- **DID’s en contactcodes veranderen één keer.** Een DID noemt nog steeds alleen een publieke X25519-sleutel en de publieke ML-KEM-768-sleutel, in dezelfde opbouw. In v3 is de publieke X25519-sleutel erin de nieuwe, gemaakt via HKDF, en is de ML-KEM-768-sleutel ongewijzigd, dus de DID van elke identiteit, en daarmee de contactcode, verandert één keer, in v3. Bij de eerste ontgrendeling in v3 wordt de opgeslagen identiteit opnieuw geschreven met de nieuwe DID (paragraaf 5.3). De ML-KEM-1024- en ML-DSA-87-sleutels reizen mee op de v2-contactkaart (hoofdstuk 6), niet in de DID.
- **Oude bestanden gaan nog steeds open.** Bestanden die vóór v3 zijn gemaakt, werden verzegeld voor de oude X25519-sleutel. De app maakt de oude sleutel nog steeds uit de seed (de seed zelf, gebruikt als X25519-geheim), alleen in het geheugen, om bestanden te openen die ervoor zijn verzegeld (bestanden van vóór v3, en nieuwe bestanden van mensen die nog de oude kaart hebben) en om de oude DID te herkennen, en gooit hem daarna weg. Hij wordt nooit gepubliceerd: hij komt nooit in een DID, een contactkaart, een contactcode of een bestand, en de app weigert een kaart of contactcode te maken voor de oude DID.
- **De grens.** Een DID of kaart die vóór v3 is gedeeld, kan niet worden teruggehaald. Voor een identiteit waarvan de oude DID is gedeeld, neemt de oplossing de zwakke plek niet weg; dat doen alleen nieuwe herstelwoorden (een nieuwe identiteit) (hoofdstuk 8).

<details class="checked">
<summary>Hoe dit wordt getest</summary>

Testidentiteiten die door eerdere releases zijn gemaakt, worden bewaard als bevroren bestanden, en geautomatiseerde tests controleren dat elke sleutel die niet is veranderd nog precies dezelfde is en dat de oude DID nog steeds wordt herkend als die van de identiteit zelf. De nieuwe publieke X25519- en Ed25519-sleutels en de nieuwe DID worden vergeleken met waarden die apart zijn berekend, door een generator die HKDF zelf uitvoert in plaats van via de code van de app. Verdere tests controleren dat geen enkele gepubliceerde waarde (de DID, de v2-kaart, de sleutels die de contactcode dekt, een pakket) een reeks van 8 bytes gemeen heeft met de seed, de nieuwe geheimen of de oude publieke sleutels; dat de code van de app de seed in maar één module rechtstreeks als sleutel gebruikt, de module die opent en herkent wat vóór v3 is gemaakt; en ze simuleren de aanval uit hoofdstuk 8: vanuit een oude DID vinden de kandidaat-seeds de echte seed, en vanuit een nieuwe DID vindt geen ervan hem. De twee nieuwe post-kwantumsleutels zijn vastgelegd op vaste verwachte waarden. Een tweede, onafhankelijke implementatie van ML-KEM en ML-DSA (alleen gebruikt voor tests, nooit in de app) maakt de nieuwe sleutels zelfstandig uit dezelfde seeds en moet identieke sleutels krijgen. Een test leest ook de code van de app om te controleren dat elk nieuw label precies één keer wordt gebruikt en van elk ander label verschilt.

</details>

---

## 3. Algoritmen, en waarom elk is gekozen

**Kort gezegd.** Bestanden worden vergrendeld met AES-256, het meest gebruikte moderne cijfer. De sleutel van elk bestand wordt twee keer beschermd, één keer met een methode die al lang wordt vertrouwd en één keer met een nieuwere die is ontworpen om bestand te zijn tegen toekomstige kwantumcomputers, en elk bestand wordt op dezelfde twee manieren ondertekend. Wachtwoorden worden uitgerekt met een functie die elke gok tijd en geheugen laat kosten. De precieze namen staan in de tabel hieronder.

| Taak | Algoritme | Parameters |
|---|---|---|
| Versleutelen van inhoud, metadata, sleutelvakken, de trailer en de identiteit | AES-256-GCM | sleutel van 256 bits, nonce van 96 bits, tag van 128 bits |
| Sleuteluitwisseling met een ontvanger | X25519 + ML-KEM-1024 (ML-KEM-768 voor contacten die van een oude kaart bekend zijn) | ML-KEM-1024: NIST-categorie 5 (ML-KEM-768: categorie 3); X25519 ongeveer 128 bits klassiek |
| Handtekeningen op bestanden en kaarten | Ed25519 + ML-DSA-87, beide vereist | NIST-categorie 5 voor ML-DSA-87 |
| Van wachtwoord naar sleutel | Argon2id | 256 MiB, 3 passes, 1 lane (nieuwe identiteiten, en elke identiteit na de eerste ontgrendeling in 3.0.0) |
| Sleutelafleiding en labels | HKDF-SHA256 | RFC 5869 |
| Hashes | SHA-512 (headerhash, transcript van de inhoud), SHA-256 (binnen HKDF, de vakbinding, contactcodes) | |

De beveiligingscategorieën van NIST lopen van 1 tot 5; categorie 5 is de hoogste, vergelijkbaar in sterkte met AES-256.

### 3.1 AES-256-GCM

AES-GCM is het meest geïmplementeerde cijfer in zijn soort, snel op elk platform waarop de app draait, en het controleert zijn eigen uitvoer: elk versleuteld bericht draagt een tag van 16 bytes, en elke wijziging in de versleutelde bytes of in de extra gegevens die eraan zijn gebonden (de associated data) laat het ontsleutelen mislukken. De sleutel van 256 bits laat een ruime marge, ook tegen een kwantumcomputer die het zoekalgoritme van Grover uitvoert, de best bekende kwantumaanval op cijfers zoals AES.

AES-GCM heeft twee bekende zwakke punten, en v3 dicht ze allebei door zijn ontwerp:

- **Een herhaalde nonce is fataal.** Een nonce is een ‘number used once’: een waarde die onder dezelfde sleutel nooit mag terugkomen. In v3 versleutelt elke sleutel die een vaste nonce gebruikt precies één bericht (elk sleutelvak, de metadata en de trailer); de identiteitsblob gebruikt bij elke verpakking een nieuwe willekeurige nonce en een nieuwe salt; de contactenopslag gebruikt bij elke keer opslaan een nieuwe willekeurige nonce van 96 bits onder één langlevende sleutel, waarbij de kans op een herhaling verwaarloosbaar is bij het aantal keren dat een persoon opslaat; en de chunksleutel gebruikt een teller van 64 bits die weigert rond te lopen (paragraaf 4.6).
- **AES-GCM bindt zich niet aan zijn sleutel.** Eén ciphertext kan zo worden gebouwd dat hij onder twee verschillende sleutels ontsleutelt. v3 bewaart een commitment aan de sleutel van het bestand in de header, binnen het ondertekende deel, en de lezer controleert die voordat hij iets ontsleuteld vertrouwt (paragraaf 4.5).

### 3.2 X25519 + ML-KEM-1024 (en ML-KEM-768)

De kopie van de bestandssleutel voor elke ontvanger wordt beschermd door twee sleuteluitwisselingen tegelijk: X25519 (Diffie-Hellman met elliptische krommen, goed bestudeerd en breed ingezet) en ML-KEM (het op roosters gebaseerde mechanisme voor sleutelinkapseling dat NIST in FIPS 203 heeft gestandaardiseerd). De twee gedeelde geheimen worden zo gecombineerd dat het resultaat is ontworpen om geheim te blijven zolang een van beide veilig blijft (paragraaf 4.4). X25519 beschermt tegen een fout die later wordt gevonden in een jong post-kwantumalgoritme; ML-KEM beschermt tegen een toekomstige kwantumcomputer die X25519 kan kraken. Sinds v3 klopt dat, omdat het kraken van de X25519-sleutel van een identiteit alleen die sleutel oplevert, die via HKDF uit de seed is gemaakt, niet de seed zelf. Het klopt niet voor een identiteit waarvan de DID van vóór v3 is gedeeld, of voor engine 1-bestanden waarvan de header die oude DID noemt: daar zou een kwantumcomputer de seed kunnen terugvinden, en daarmee de ML-KEM-sleutels (hoofdstuk 8, ‘Een zwakke plek, gevonden en verholpen vóór de release’).

v3 gebruikt **ML-KEM-1024** (NIST-beveiligingscategorie 5, de set die de CNSA 2.0-suite van de Amerikaanse NSA noemt) voor elke identiteit. **ML-KEM-768** (categorie 3) blijft voor maar één geval in gebruik: verzenden naar een contact dat de app alleen kent van een oude (v1) kaart, waarvan zij de ML-KEM-1024-sleutel niet heeft. De ML-KEM-768-sleutel van dat contact komt uit de DID. Wanneer het contact een v2-kaart deelt, vervangt ‘Contactkaart bijwerken’ het oude contact daarmee, met behoud van de naam van het contact, en bestanden die naar dat contact worden gestuurd, gebruiken dan ML-KEM-1024. Als de kaart in plaats daarvan met ‘Contact toevoegen’ als apart contact wordt toegevoegd, blijft het oude contact bestaan, gemarkeerd met ‘Oude kaart: vraag om een nieuwe’, en bestanden die ernaar worden gestuurd, gebruiken nog steeds dit soort vak, tot het oude contact wordt verwijderd. Een vak van dit soort heeft een eigen grens: het is verzegeld voor de X25519-sleutel in de oude DID van het contact, en dat is de seed van dat contact, rechtstreeks gebruikt (hoofdstuk 8, ‘Een zwakke plek, gevonden en verholpen vóór de release’). Een kwantumcomputer die groot genoeg is, of een klassieke doorbraak in Curve25519, zou de seed van dat contact uit de oude DID kunnen terugvinden en het vak kunnen openen, dus voor dat vak biedt de hybride opzet geen bescherming tegen zo’n aanvaller, ook niet wanneer de afzender v3 gebruikt. Het contact bijwerken met de nieuwe kaart neemt dit niet weg: de oude DID stond op de oude kaart, dus de seed van dat contact, en daarmee de nieuwe sleutels, blijft blootgesteld. Alleen als het contact een nieuwe identiteit maakt (nieuwe herstelwoorden) en de kaart daarvan deelt, verdwijnt dit voor latere bestanden.

### 3.3 Ed25519 + ML-DSA-87

Elk v3-bestand en elke v2-contactkaart draagt twee handtekeningen over hetzelfde bericht: Ed25519 (RFC 8032) en ML-DSA-87 (FIPS 204, NIST-categorie 5, de CNSA 2.0-set). ML-DSA-87 wordt gebruikt als zuivere ML-DSA (de externe interface van FIPS 204 met een contextstring), niet als HashML-DSA. Beide moeten kloppen; als een van beide faalt, wordt het bestand of de kaart geweigerd. Een vervalser moet dus zowel een klassiek als een post-kwantumschema kraken, met dezelfde grens: voor een identiteit waarvan de DID van vóór v3 is gedeeld, heeft een kwantumcomputer die de seed terugvindt ook beide signeersleutels (hoofdstuk 8).

- Ed25519-handtekeningen worden in strikte modus gecontroleerd, die handtekeningen in een niet-standaardvorm weigert, en ook publieke sleutels van kleine orde (zwakke sleutels die een handtekening voor meer dan één bericht kunnen laten kloppen).
- ML-DSA-87 ondertekent en controleert met een eigen contextstring voor elk gebruik (`doughnut-forge v3 package`, `doughnut-forge card v2`), zodat een handtekening die voor één doel is gemaakt niet voor een ander kan worden hergebruikt.

### 3.4 Hedged ondertekenen met ML-DSA

ML-DSA kan deterministisch ondertekenen, of ‘hedged’, waarbij 32 nieuwe willekeurige bytes in elke handtekening worden gemengd. v3 ondertekent altijd hedged, met de willekeurige bytes uit de ene willekeurbron van de app (hoofdstuk 10), nooit uit de eigen generator van een bibliotheek. Hedged ondertekenen is de standaard van FIPS 204 en maakt fout- en side-channelaanvallen op het ondertekenen moeilijker. Ondertekenen met Ed25519 is deterministisch, zoals RFC 8032 het definieert.

### 3.5 Argon2id

Het wachtwoord dat de identiteit beschermt, wordt uitgerekt met Argon2id (RFC 9106), de aanbevolen variant van Argon2, de geheugenintensieve functie die de Password Hashing Competition won. Geheugenintensief betekent dat elke wachtwoordgok een groot blok geheugen nodig heeft, wat beperkt hoeveel sneller gespecialiseerde hardware kan raden. Nieuwe identiteiten, en elke identiteit na de eerste ontgrendeling in 3.0.0, gebruiken **256 MiB geheugen, 3 passes en 1 lane**, met een nieuwe salt van 16 bytes (een willekeurige waarde die de sleutel van elke opgeslagen identiteit anders maakt, zelfs bij hetzelfde wachtwoord) en een uitvoer van 32 bytes (hoofdstuk 5). De instelling is gekozen voor sterkte boven snelheid, en gemeten op de Mac, de Android-emulator, een Pixel 6a en de iOS Simulator (paragraaf 9.6).

### 3.6 SHA-256, SHA-512 en HKDF

Een hashfunctie maakt van elke invoer een korte vingerafdruk met een vaste lengte; als er één byte van de invoer verandert, verandert de vingerafdruk volledig.

- **HKDF-SHA256** maakt van één geheim meerdere onafhankelijke sleutels, elk gebonden aan een eigen label. v3 gebruikt het voor de nieuwe identiteitssleutels, de subsleutels van het bestand, de commitment en de verpakkingssleutel van elk vak.
- **SHA-512** hasht de hele header (`H_hdr`) en de stroom versleutelde chunks (het transcript `T`), die door de handtekeningen worden gedekt. De uitvoer van 64 bytes geeft een ruime marge tegen botsingen.
- **SHA-256** hasht de publieke ML-KEM-sleutel en de ciphertext van de ontvanger binnen de vakbinding, en maakt contactcodes.

### 3.7 Een opmerking over de bibliotheken

De post-kwantumcode komt uit de RustCrypto-bibliotheken `ml-kem` en `ml-dsa`. Beide zijn jong: geen van beide heeft versie 1.0 bereikt (`ml-kem` 0.3.x, `ml-dsa` 0.1.x). Daarom worden beide op elk testplatform gecontroleerd tegen de eigen testgegevens van NIST en tegen een tweede, onafhankelijke implementatie (libcrux) (hoofdstuk 11). libcrux wordt alleen in tests gebruikt en wordt nooit met de app meegeleverd.

<details class="checked">
<summary>Hoe dit wordt getest</summary>

ML-KEM-768, ML-KEM-1024 en ML-DSA-87 worden gecontroleerd tegen de gepubliceerde testgegevens van NIST: sleutelgeneratie, inkapseling en decapsulatie, ondertekenen en het controleren van handtekeningen moeten allemaal precies de antwoorden van NIST geven. Ze worden ook vergeleken met libcrux, een tweede, onafhankelijke implementatie: voor 3 vaste en 200 nieuwe willekeurige seeds moeten beide identieke sleutels, ciphertexts, gedeelde geheimen en handtekeningen geven, en moet elk de uitvoer van de ander accepteren. Geautomatiseerde tests controleren dat een Ed25519-handtekening die is gemaakt met een zwakke publieke sleutel (van kleine orde), die een gewone controle voor elk bericht zou accepteren, wordt geweigerd, dat een ML-DSA-87-handtekening zonder haar contextstring wordt geweigerd, en dat twee handtekeningen van hetzelfde bericht verschillen (omdat het ondertekenen hedged is) terwijl ze allebei kloppen.

</details>

---

## 4. Het v3-bestandsformaat

**Kort gezegd.** Een v3-bestand heeft vier delen: een korte opening, een header met de vergrendelde kopieën van de sleutel van het bestand, de versleutelde inhoud in stukken, en een afsluitend blok met de handtekeningen. Elk deel is verbonden met elk ander deel, dus een stuk kan niet worden gewijzigd, verplaatst, verwijderd of uit een ander bestand worden geleend zonder dat het bestand wordt geweigerd. De header is opgevuld, zodat hij alleen een ruw bereik toont voor het aantal mensen voor wie het bestand bedoeld is en voor de lengte van de naam. Eén uitzondering: het aantal ontvangers dat alleen van een oude kaart bekend is, is precies zichtbaar (paragraaf 4.3).

Een v3-bestand (hieronder een pakket genoemd) is één bestand of, voor een notitie, dezelfde bytes als tekst: standaard-Base64 met opvulling (RFC 4648), op een eigen regel tussen `-----BEGIN FORGE ENCLAVE-----` en `-----END FORGE ENCLAVE-----`. De inhoud is de ruwe bytes van het bestand, een map verpakt als tar-archief, of de UTF-8-tekst van een notitie (paragraaf 4.6). Het pakket houdt de `VLT2`-magic (de vier bytes die het bestandstype aangeven) en de extensie `.vlt2`, zodat de bestandsregistraties op elk platform blijven zoals ze zijn, en vermeldt ‘engine 3’ in de preambule.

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

Gehele getallen zijn little-endian, tenzij gemarkeerd als BE (big-endian). `||` betekent aaneengevoegd.

### 4.1 Deel A: preambule (12 bytes)

| Offset | Grootte | Veld | Waarde |
|---|---|---|---|
| 0 | 4 | magic | `VLT2` |
| 4 | 2 | engine | 3 |
| 6 | 2 | suite | 1 |
| 8 | 4 | header_len | lengte van deel B, hoogstens 10 MiB |

**Suite 1** is: sleutelvakken X25519 + ML-KEM-1024 (kind 2) of X25519 + ML-KEM-768 (kind 1), AES-256-GCM, HKDF-SHA256, een SHA-512-headerhash en -transcript, en Ed25519 + ML-DSA-87-handtekeningen. De lezer accepteert alleen suites die hij kent (vandaag suite 1) en meldt elke andere als ‘Gemaakt met een nieuwere versie’, voordat hij een sleutel probeert. Een latere suite (bijvoorbeeld een reservesleuteluitwisseling) kan worden toegevoegd zonder een nieuwe engineversie.

### 4.2 Deel B: header

| Grootte | Veld | Opmerkingen |
|---|---|---|
| 32 | file_salt | nieuw en willekeurig; de salt voor elke HKDF hieronder |
| 2 | slot_count | een opgevuld aantal (paragraaf 4.3), 4 tot 1.024 |
| slot_count × 1.169 of 1.649 | slots | geschud; zie 4.4 |
| 32 | commitment | HKDF(pakketsleutel, file_salt, `doughnut-forge v3 commit`) |
| 4 | meta_len | lengte van meta_ct (opgevulde metadata + tag van 16 bytes) |
| meta_len | meta_ct | AES-256-GCM(K_meta, nonce van 12 nulbytes, opgevulde metadata): ciphertext \|\| tag van 16 bytes |

De metadata wordt verzegeld met heel deel A en deel B tot en met de commitment als associated data, dus een gewijzigde salt, een gewijzigd vak, aantal of commitment laat het openen ervan mislukken.

De metadata zelf is een klein UTF-8-JSON-object met deze velden:

| Veld | Waarde |
|---|---|
| `real_name` | de oorspronkelijke naam (string) |
| `original_extension` | de extensie ervan (string), of `null` |
| `mime_type` | een vast mediatype (string): `application/octet-stream` voor een bestand, `application/x-tar` voor een map, `text/plain` voor een notitie |
| `lucide_icon` | de naam van een pictogram (string) |
| `payload_type` | `"text"` (notitie), `"file"` of `"directory"` (map) |

De lezer eist deze velden (`original_extension` mag `null` zijn of ontbreken) en negeert alle andere; de volgorde van de sleutels en witruimte doen er niet toe. Er wordt geen ID opgeslagen: de voortgangs-ID die de app tijdens het werk gebruikt, is een aparte willekeurige waarde die alleen in het geheugen wordt bewaard.

### 4.3 Opvulling: aantal vakken en metadata

Zonder opvulling zou de header laten zien hoeveel mensen een pakket kunnen openen en ongeveer hoe lang de naam van het bestand is. v3 verbergt beide achter vaste stappen.

**Aantal vakken.** Het aantal vakken wordt naar boven afgerond op 4, 8, 16, 32 of 64, daarna op het volgende veelvoud van 64, hoogstens 1.024. De extra vakken zijn dummy’s: vakken van kind 2, door dezelfde code verzegeld voor een wegwerpsleutelpaar voor ML-KEM-1024 en X25519, gemaakt uit nieuwe willekeur, die elk 32 willekeurige bytes verpakken. Ze zijn even groot als echte vakken van kind 2 en zijn ontworpen om er net zo uit te zien. Daarna schudt de schrijver de vakken, echt en dummy, met een Fisher-Yates-schudding die trekkingen weigert die haar scheef zouden trekken, zodat elke volgorde even waarschijnlijk is en de plaats van een vak niets zegt. De lezer probeert de vakken op volgorde tot er een opengaat; een dummy gaat nooit open. De lezer weigert een aantal vakken dat niet een van de opgevulde aantallen is.

**Metadata.** Na de metadata-JSON volgen één byte 0x80 en nulbytes, tot de kleinste van 512, 1.024, 2.048, ... bytes die past (hoogstens 8 MiB). De lezer weigert elke andere opvulling.

Wat opvulling niet verbergt: de byte met het soort vak staat onversleuteld in het bestand, en de dummy’s zijn altijd kind 2, dus het aantal vakken van kind 1 laat precies zien hoeveel ontvangers alleen van een oude kaart bekend zijn (niet wie). Zie paragraaf 8.3.

### 4.4 Sleutelvakken

Elke ontvanger, en de afzender, krijgt één vak met de pakketsleutel (ook DEK genoemd, de data encryption key: 32 willekeurige bytes), voor hem of haar verpakt. Een persoon die twee keer in de lijst staat, krijgt één vak.

| Grootte | Veld |
|---|---|
| 1 | kind: 1 = X25519 + ML-KEM-768; 2 = X25519 + ML-KEM-1024 |
| 32 | efemere publieke X25519-sleutel (nieuw voor elk vak) |
| 1.088 (kind 1) of 1.568 (kind 2) | ML-KEM-ciphertext |
| 48 | verpakte pakketsleutel: 32 bytes + tag van 16 bytes |

Een vak is 1.169 bytes (kind 1) of 1.649 bytes (kind 2). Het eigen vak van de afzender is altijd kind 2. Kind 1 wordt alleen gebruikt voor een contact dat de app alleen kent van een oude (v1) kaart, en is verzegeld voor de X25519- en ML-KEM-768-sleutels in de oude DID van dat contact; tegen een kwantumcomputer, of een klassieke doorbraak in Curve25519, door iemand die die oude DID heeft, biedt het geen bescherming (paragraaf 3.2). ‘Efemeer’ betekent nieuw gemaakt voor dit ene gebruik en daarna weggegooid.

**De combiner.** Voor elk vak:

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

`kind` is één byte, zowel in de info als in de AAD. `"VLT2" || engine || suite` in de AAD zijn dezelfde 8 bytes waarmee de preambule begint (paragraaf 4.1).

- Het ontwerp is gemodelleerd naar X-Wing en de generieke hybride combiner van de IETF, zonder een van beide te zijn (de eigen combiner is HKDF-SHA256, dus hun bewijzen gaan niet rechtstreeks over): de verpakkingssleutel hangt af van beide gedeelde geheimen en is gebonden aan beide publieke X25519-sleutels, de publieke ML-KEM-sleutel en de ciphertext ervan, dus hij is ontworpen om geheim te blijven als X25519 of ML-KEM veilig blijft.
- Een X25519-uitkomst die geheel uit nullen bestaat (lage orde) wordt geweigerd, bij het verzegelen en bij het openen.
- De publieke ML-KEM-sleutel van de ontvanger moet door de invoercontrole van FIPS 203 komen voordat er iets voor wordt verzegeld.
- Een vaste nulnonce is hier veilig, omdat elke verpakkingssleutel precies één bericht versleutelt.
- De file salt in de HKDF en in de associated data bindt het vak aan dit pakket: een vak dat naar een ander pakket is gekopieerd, gaat niet open.

### 4.5 Pakketsleutels en de sleutelcommitment

De pakketsleutel zelf versleutelt nooit iets. Er worden vier waarden uit gemaakt, elk met HKDF-SHA256 (salt = file_salt, invoer = de pakketsleutel) en een eigen label:

| Label | Grootte | Gebruik |
|---|---|---|
| `doughnut-forge v3 commit` | 32 | de sleutelcommitment, bewaard in de header |
| `doughnut-forge v3 meta` | 32 | K_meta: verzegelt de metadata (één bericht, nulnonce) |
| `doughnut-forge v3 chunk` | 32 | K_chunk: verzegelt elke chunk (tellernonces) |
| `doughnut-forge v3 trailer` | 32 | K_trailer: verzegelt het ondertekenaarsblok (één bericht, nulnonce) |

**Waarom een commitment.** Anders zou een afzender één pakket kunnen bouwen waarvan de vakken verschillende ontvangers verschillende pakketsleutels geven, zodat elk onder dezelfde handtekeningen een andere inhoud ziet. De lezer vergelijkt de opgeslagen commitment met de commitment die hij berekent uit de sleutel die hij heeft geopend, in constante tijd (dat kost evenveel tijd, wat de bytes ook zijn, zodat de timing niets verraadt), voordat hij iets anders opent; bij een verschil wordt het pakket geweigerd. De commitment staat binnen de gehashte en ondertekende header.

Afgezien van de vergrendelde kopieën van de pakketsleutel in de sleutelvakken, is de commitment de enige waarde in de header die rechtstreeks uit de pakketsleutel wordt berekend. Hij kan veilig worden opgeslagen: HKDF werkt maar één kant op, het label houdt hem gescheiden van elke sleutel die uit dezelfde pakketsleutel wordt gemaakt, en de pakketsleutel is voor elk pakket nieuw. Een test controleert dat de opgeslagen bytes geen reeks van 8 bytes gemeen hebben met de pakketsleutel of een van de drie subsleutels die eruit worden gemaakt (paragraaf 11.6).

### 4.6 Deel C: chunks

De inhoud is de ruwe bytes van een bestand; een map verpakt als tar-archief (GNU-formaat) met van elk bestand het relatieve pad, de grootte, het tijdstip van de laatste wijziging en de rechten, en op Mac, iPhone, iPad en Android de numerieke gebruikers- en groeps-ID’s (nul op Windows); of de UTF-8-tekst van een notitie. Die inhoud wordt gecomprimeerd met Zstandard (de lezer accepteert elke geldige Zstandard-stroom; de schrijver gebruikt niveau −3, multithreaded) en daarna in chunks van hoogstens 1 MiB gesneden. Comprimeren gebeurt vóór het versleutelen, omdat versleutelde gegevens er willekeurig uitzien en daarna niet meer te comprimeren zijn; wat dit betekent voor de grootte die een buitenstaander ziet, staat in de waarschuwing over metadata in paragraaf 8.2.

| Grootte | Veld |
|---|---|
| 1 | flag: 0x01 = er volgen er meer, 0x02 = laatste |
| 4 | len: lengte van de ciphertext, hoogstens 1 MiB |
| len | ciphertext |
| 16 | GCM-tag |

```
H_hdr   = SHA-512(Part A || Part B)
nonce_i = 4 zero bytes || i (u64 BE)
AAD_i   = H_hdr || i (u64 BE) || flag || len (u32, as on the wire)
T       = SHA-512 over every chunk's bytes (flag || len || ciphertext || tag), in order
```

`i` telt vanaf 0. `chunk_count` (paragraaf 4.7) is het aantal chunks, de laatste meegeteld. De schrijver vult elke chunk behalve de laatste met precies 1 MiB gecomprimeerde gegevens; de laatste bevat de rest en mag leeg zijn (wanneer de gecomprimeerde gegevens precies een veelvoud van 1 MiB zijn). De lezer accepteert elke lengte tot 1 MiB.

- De index van de chunk, de flag voor de laatste chunk en de lengte vallen allemaal binnen de controle van elke chunk, en elke chunk is gebonden aan precies deze header. Een chunk in een andere volgorde, een chunk die ten onrechte als laatste is gemarkeerd, een gewijzigde lengte of een chunk die uit een ander pakket is verplaatst, gaat niet open.
- De index is een teller van 64 bits met een gecontroleerde ophoging: hij weigert rond te lopen in plaats van een nonce opnieuw te gebruiken.
- De laatste chunk draagt altijd de flag voor de laatste chunk (hij mag leeg zijn). De lezer weigert elke andere flagwaarde, een chunk na de laatste, een lengte boven 1 MiB (voordat hij die leest), en een pakket dat eindigt vóór de laatste chunk. Een pakket dat op een willekeurige chunkgrens is afgekapt, wordt daarom geweigerd.

### 4.7 Deel D: trailer en handtekeningen (7.331 bytes)

```
M        = "doughnut-forge v3 package" || 0x00 || H_hdr || T || chunk_count (u64 BE)
ed_sig   = Ed25519.Sign(sender's Ed25519 key, M)
dsa_sig  = ML-DSA-87.Sign(sender's ML-DSA-87 key, M, context "doughnut-forge v3 package", hedged)
block    = Ed25519 public key (32) || ML-DSA-87 public key (2,592)
           || ed_sig (64) || dsa_sig (4,627)                                  = 7,315 bytes
trailer  = AES-256-GCM(K_trailer, 12 zero bytes, block,
                       AAD = H_hdr || T || chunk_count (u64 BE))              = 7,331 bytes
```

- **De handtekeningen dekken de inhoud.** M bevat de headerhash (dus elk vak, de commitment en de verzegelde metadata), het transcript van elke chunk en het aantal chunks. Elke ontvanger kent de pakketsleutel, dus een ontvanger zou de chunks opnieuw kunnen opbouwen; maar zonder de privésleutels van de afzender kan hij geen handtekeningen maken die kloppen. (In engine 2 dekte de handtekening alleen de header.)
- **Beide handtekeningen moeten kloppen.** Ed25519 wordt in strikte modus gecontroleerd; ML-DSA-87 met de eigen context.
- **Alleen ontvangers zien wie heeft ondertekend.** Het ondertekenaarsblok is verzegeld met een sleutel die uit de pakketsleutel is gemaakt, dus de publieke sleutels van de afzender blijven verborgen voor iedereen die het pakket niet kan openen.
- **Na de trailer mag niets volgen.** Elke byte erna leidt tot weigering van het pakket.

### 4.8 De volgorde van controles bij de lezer

<figure class="diagram">
<svg viewBox="0 0 900 586" role="img" aria-labelledby="reader-title">
<title id="reader-title">De volgorde waarin de app een v3-bestand controleert voordat zij er iets van bewaart</title>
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
<text x="200" y="37">1. Magic en engine lezen</text>
<text x="200" y="95">2. Suite bekend? Header hoogstens 10 MiB?</text>
<text x="200" y="145">3. Header exact splitsen: opgevuld aantal vakken, exacte vaklengtes,</text>
<text x="200" y="161">metadata eindigt bij header_len</text>
<text x="200" y="211">4. Vakken met de identiteit van de persoon proberen tot één opengaat</text>
<text x="200" y="269">5. Sleutelcommitment controleren, in constante tijd</text>
<text x="200" y="327">6. Subsleutels maken; metadata openen; opvulling controleren</text>
<text x="200" y="385">7. Elke chunk openen in tijdelijke uitvoer, nog zonder definitieve naam</text>
<text x="200" y="435">8. Laatste chunk en de trailer van 7.331 bytes eisen,</text>
<text x="200" y="451">daarna het einde van het bestand</text>
<text x="200" y="501">9. Trailer openen; beide handtekeningen moeten kloppen</text>
<text x="200" y="559">10. Pas nu de uitvoer een naam geven, dan de afzenderweergave kiezen</text>
<text x="10" y="62" font-size="12" fill="#64748b">onbekende suite</text>
<text x="20" y="87">Gemaakt met een</text>
<text x="20" y="103">nieuwere versie</text>
<text x="10" y="178" font-size="12" fill="#64748b">geen vak gaat open</text>
<text x="20" y="203">Kan dit bestand</text>
<text x="20" y="219">niet openen</text>
<text x="720" y="270" font-size="12" fill="#64748b">elke fout</text>
<text x="730" y="302">Geweigerd: tijdelijke</text>
<text x="730" y="320">uitvoer verwijderd,</text>
<text x="730" y="338">niets bewaard</text>
</g></svg>
</figure>

1. Lees de magic en de engine; geef engine 3 door aan de v3-lezer.
2. Controleer of de suite bekend is (anders ‘Gemaakt met een nieuwere versie’), en of header_len hoogstens 10 MiB is.
3. Lees de hele header en splits hem exact: het aantal vakken moet een opgevuld aantal zijn; het soort van elk vak moet 1 of 2 zijn en de lengte exact; de verzegelde metadata moet precies bij header_len eindigen.
4. Probeer de vakken op volgorde met de identiteit van de persoon, eerst met de v3-X25519-sleutel, daarna met de sleutel van vóór v3 (alleen in het geheugen), en stop bij het eerste vak dat opengaat. Dat vak geeft de pakketsleutel; als er geen opengaat, wordt het pakket geweigerd (‘Kan dit bestand niet openen’).
5. Controleer de sleutelcommitment, in constante tijd. Bij een verschil wordt het pakket geweigerd.
6. Maak de subsleutels. Open de metadata met de associated data; controleer de opvulling exact.
7. Verwerk de chunks als stroom, met controle van de flag, de lengte en de tag van elke chunk, naar een **tijdelijk** bestand of een tijdelijke map met de naam `.forge-partial-…` in de doelmap op Mac en Windows (op de Mac verborgen door de punt aan het begin; zichtbaar in Windows Verkenner tijdens het openen), of in de eigen privémap van de app op iPhone, iPad en Android, die de app niet toont en geen naam geeft. Een notitie wordt in plaats daarvan in het geheugen geopend.
8. Lees en controleer na de inhoud alle resterende chunks; eis de laatste chunk; lees de trailer van 7.331 bytes; eis het einde van het bestand.
9. Open de trailer en controleer beide handtekeningen.
10. Geef pas nu de uitvoer zijn naam (of geef de tekst van de notitie terug), en bepaal daarna hoe de afzender wordt getoond (hoofdstuk 7).

Bij elke fout in elke stap wordt de tijdelijke uitvoer verwijderd; er wordt niets bewaard. Eén bewust gekozen uitzondering is een map waarvan de persoon het openen halverwege stopt (paragraaf 7.4). De app normaal afsluiten op Mac of Windows terwijl een bestand wordt geopend, verwijdert de tijdelijke uitvoer ook. Op iPhone, iPad en Android beëindigt het sluiten van de app vanuit de appkiezer, of het systeem dat de app op de achtergrond beëindigt, de app meteen; de tijdelijke uitvoer blijft dan in de eigen privémap van de app tot de volgende start, wanneer die map wordt leeggemaakt.

Als op Mac en Windows de app zelf wordt gestopt tijdens het openen (een crash of geforceerd stoppen), kan een tijdelijk bestand of een tijdelijke map met de naam `.forge-partial-…` (verborgen op de Mac, zichtbaar op Windows) in de doelmap achterblijven, met het deel dat al was ontsleuteld, voordat de handtekeningen waren gecontroleerd. Voordat de app de tijdelijke uitvoer maakt, slaat zij er een klein verslag van op in haar eigen gegevensmap: de doelmap, de tijdelijke naam, of het een bestand of een map is en, op de Mac, de toegang die het systeem voor die map heeft gegeven. Het verslag bevat geen geheim en niet de naam van wat wordt geopend; als het niet kan worden opgeslagen, wordt er niets geopend. Wanneer de taak op welke manier dan ook eindigt, of de app normaal wordt afgesloten, verdwijnt het verslag samen met de tijdelijke uitvoer. Bij de volgende start verwijdert de app, op de achtergrond en zonder dat de identiteit ontgrendeld hoeft te zijn, elke tijdelijke uitvoer die is vastgelegd door een eerdere sessie die is beëindigd, en daarna het verslag ervan; nieuwe taken leggen alleen vast in de map van hun eigen sessie, dus dit raakt ze nooit. De app verwijdert alleen wat een verslag noemt, binnen de vastgelegde map, nooit via een koppeling; een `.forge-partial-…`-item zonder verslag (bijvoorbeeld een dat door een oudere versie is achtergelaten) blijft staan. Als de map niet bereikbaar is (een verwijderde schijf, geweigerde toegang) of het item niet kan worden verwijderd, blijft het verslag bewaard en wordt het bij elke start opnieuw geprobeerd, en op Mac en Windows krijgt de persoon te horen in welke map het item staat, na een ontgrendeling zodra het opruimen bij het starten klaar is, bij elke start tot het weg is; deze melding kan niet worden uitgezet. Versleutelen legt de tijdelijke uitvoer op dezelfde manier vast; die uitvoer bevat alleen versleutelde bytes, dus hij wordt zonder melding verwijderd, of bij de volgende start opnieuw geprobeerd, en wordt nooit getoond. Op iPhone, iPad en Android staat de tijdelijke uitvoer in de eigen privémap van de app, die de app bij elke start leegmaakt.

Een pakket kan worden uitgepakt tot iets dat veel groter is dan het pakket zelf, dus bij het openen wordt het apparaat zelf in de gaten gehouden, niet het pakket. Terwijl de app een bestand schrijft, en vóór elk bestand in een map (geteld op de volle grootte, minstens één schijfblok), controleert zij de vrije ruimte waar zij schrijft; zij stopt met ‘Niet genoeg ruimte’ voordat er minder dan 500 MiB of 5% van het volume over zou blijven, wat het kleinst is, en verwijdert alles wat zij voor dat pakket heeft geschreven. Een notitie wordt in het geheugen geopend: in het nieuwe formaat worden de trailer en beide handtekeningen gecontroleerd voordat er iets van de notitie wordt uitgepakt, en in elk formaat controleert de app het vrije geheugen terwijl de uitgepakte notitie groeit, en stopt zij met ‘Niet genoeg geheugen’ voordat de notitie, en de kopie op het scherm, minder dan 256 MiB zouden overlaten (op iPhone en iPad: het geheugen dat iOS de app toestaat); het geheugen waaruit de notitie is gegroeid, wordt gewist. De vrije ruimte wordt opnieuw gelezen na hoogstens 64 MiB geschreven gegevens, dus de marge klopt tot op ongeveer die hoeveelheid, en hij dekt niet een andere app die op hetzelfde moment de schijf vult; op een apparaat dat de vrije ruimte of het vrije geheugen niet kan melden, wordt niets geweigerd. Deze marges zijn voor elk pakket gelijk en hangen alleen af van het apparaat: er is geen grens aan de grootte van een bestand, map of notitie, en een van elke grootte gaat open op een apparaat met ruimte ervoor.

<details class="checked">
<summary>Hoe dit wordt getest</summary>

Geautomatiseerde tests controleren de opbouw van een pakket byte voor byte tegen deze beschrijving, en controleren de opvulregels, de dummyvakken en het schudden (in 60.000 schuddingen van drie items moet elk van de zes mogelijke volgordes binnen een smalle marge even vaak voorkomen). Twee pakketten die uit hetzelfde bestand zijn verzegeld, mogen niets gemeen hebben behalve hun opbouw.

Andere geautomatiseerde tests beschadigen pakketten opzettelijk en eisen dat elk beschadigd pakket wordt geweigerd zonder dat er iets wordt bewaard: ze kappen pakketten af op elke chunkgrens, binnen een chunk, bij de trailer en één byte te kort; voegen één byte toe na het einde; proberen elke andere waarde van de flag van elke chunk; wijzigen losse bytes in de salt, elk vak, de commitment, de metadata, de lengte, inhoud en tag van elke chunk, en de trailer; zetten chunks in een andere volgorde; verplaatsen een chunk of een vak uit een ander pakket; geven een onbekende suite en speciaal geconstrueerde lengtes; en gebruiken een aantal vakken dat geen opgevuld aantal is. Ze mengen ook een tweede sleutel erin (een pakket dat zo is gebouwd dat verschillende vakken verschillende sleutels geven), laten een ontvanger de inhoud opnieuw opbouwen onder de handtekeningen van de afzender, en vervalsen een zwakke X25519-sleutel. Elk zulk pakket wordt geweigerd. De teller die weigert rond te lopen en het weigeren van een te lange chunk voordat die wordt gelezen, hebben elk eigen tests, en een test leest de code van de app om te controleren dat de commitment wordt vergeleken met een bibliotheekfunctie die in constante tijd werkt, en nooit met een gewone vergelijking.

</details>

---

## 5. Bescherming van de identiteit: identiteitsblob v2

**Kort gezegd.** Op het apparaat wordt het geheim van de identiteit alleen versleuteld bewaard, vergrendeld onder een sleutel die uit het wachtwoord van de persoon wordt gemaakt. v3 maakt elke wachtwoordgok veel duurder, en bewaart die instellingen bij de identiteit, zodat ze later opnieuw kunnen worden verhoogd. Bestaande identiteiten worden bij de volgende ontgrendeling bijgewerkt, zonder nieuwe stap.

De identiteit wordt in het instellingenbestand van de app (`.forge-settings.dat`) bewaard als een blob: de seed, verzegeld met AES-256-GCM onder een sleutel die uit het wachtwoord van de persoon wordt gemaakt. De DID en de weergavenaam staan er onversleuteld naast. Er wordt geen privésleutel of wachtwoord onversleuteld bewaard.

### 5.1 Versie 1 (elke eerdere release)

Argon2id, 19 MiB (19.456 KiB), 2 passes, 1 lane; een willekeurige salt van 16 bytes; een willekeurige nonce van 12 bytes; geen associated data. De instellingen staan vast in de code en worden niet in de blob bewaard, dus ze konden nooit worden verhoogd.

### 5.2 Versie 2 (v3)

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

- De identiteit wordt bewaard onder de sleutel `master_identity` van `.forge-settings.dat`, als JSON-object met `did`, de weergavenaam (`alias`) en `vault` (de blob hierboven) naast elkaar. De DID die in de AAD wordt gebonden, is die opgeslagen `did`-string, als UTF-8.
- `salt` is de 16 bytes in standaard-Base64 zonder opvulling (de PHC-vorm ‘B64’); Argon2 krijgt de gedecodeerde 16 bytes. `nonce` en `ciphertext` zijn JSON-arrays van getallen, één per byte. Versie 1 gebruikt dezelfde vormen voor de velden, zonder `v` en `kdf`.

| Instelling | Versie 1 | Versie 2 (nieuwe standaard) |
|---|---|---|
| Geheugen | 19 MiB | 256 MiB |
| Passes | 2 | 3 |
| Lanes | 1 | 1 |
| Salt | 16 bytes, willekeurig | 16 bytes, willekeurig, nieuw bij elke verpakking |
| Gebonden aan | niets | versie, Argon2-instellingen, DID |

- **De instellingen reizen mee met de blob.** De lezer gebruikt altijd de eigen instellingen van de blob, dus de standaard kan later voor nieuwe blobs worden verhoogd zonder nieuwe versie.
- **Grenzen.** De lezer accepteert alleen Argon2id-versie 0x13 (19, zoals bewaard in `ver`) met 64 tot 512 MiB geheugen, 3 tot 10 passes en 1 tot 8 lanes, en controleert dit voordat hij enig werk doet. Een speciaal geconstrueerd instellingenbestand kan de kosten niet verlagen tot onder 64 MiB en 3 passes (de lichtste van de twee aanbevolen instellingen van RFC 9106, die ook 4 lanes noemt; de app gebruikt er 1) en ook niet verhogen tot boven 512 MiB en 10 passes; aan de bovenkant van dat bereik kan een trage telefoon of een telefoon met weinig geheugen vele seconden nodig hebben, of geheugen tekortkomen.
- **Gebonden aan de eigen identiteit.** De associated data verbindt de blob met zijn versie, zijn instellingen en zijn DID, dus een blob kan niet naar een andere identiteit worden verplaatst of lagere instellingen krijgen zonder dat het openen mislukt.
- **Nieuwere versies worden benoemd.** Een blob met een versie hoger dan 2 wordt gemeld als gemaakt met een nieuwere versie; een blob zonder versie is versie 1.

### 5.3 Bijwerken bij de volgende ontgrendeling, zonder nieuwe stap

1. De persoon ontgrendelt zoals gewoonlijk, met het wachtwoord of met vingerafdruk, gezicht, Face ID of Touch ID waar dat wordt aangeboden (die geven hetzelfde wachtwoord terug uit de beschermde opslag van het platform; die opslag wordt niet gewijzigd).
2. De Rust-kern leest de opgeslagen identiteit zelf uit het instellingenbestand; hij negeert alles wat de schermen sturen.
3. Bij elke ontgrendeling vergelijkt de kern de opgeslagen DID met de seed. Als de blob versie 1 is, of de opgeslagen DID niet de v3-DID van de seed is (de DID van vóór v3, paragraaf 2.3; of een DID die de seed niet maakt, zoals in een bewerkt of beschadigd bestand), verpakt de kern hem opnieuw als versie 2, gebonden aan de v3-DID van de seed, met een nieuwe salt en nonce, opent de nieuwe blob in het geheugen, en controleert dat die dezelfde seed geeft (in constante tijd). De opgeslagen DID wordt in dezelfde opslagbeurt vervangen door de v3-DID; een DID wordt nooit uit het bestand overgenomen.
4. Pas dan wordt de nieuwe blob opgeslagen, door een atomische vervanging van het instellingenbestand (het nieuwe bestand vervangt het oude volledig, of er verandert niets), onder de vergrendeling van de instellingen, en alleen als de opgeslagen identiteit nog dezelfde is als de identiteit die werd geopend.
5. Als er iets misgaat, blijft de opgeslagen blob zoals hij was en slaagt de ontgrendeling toch, met de v3-DID op het scherm; bij de volgende ontgrendeling wordt het opnieuw geprobeerd.

Een identiteit aanmaken, haar herstellen uit de herstelwoorden en het wachtwoord opnieuw instellen maken een blob van versie 2, die de kern zelf opslaat; de schermen sturen nooit een identiteit om op te slaan.

De eenmalige kosten zijn twee extra Argon2-runs tijdens die eerste ontgrendeling.

### 5.4 Wat dit wel en niet verandert

- Een blob van versie 1 blijft op het apparaat staan tot de identiteit voor het eerst wordt ontgrendeld in de nieuwe versie.
- Op Mac, iPhone en iPad is het instellingenbestand gemarkeerd om buiten back-ups van het apparaat te blijven, en Android staat geen app-back-up toe. Een kopie van het instellingenbestand die vóór het bijwerken op een andere manier is gemaakt, bevat nog de blob van versie 1.
- Argon2id verhoogt de kosten van elke gok; het kan een zwak wachtwoord niet redden. Iedereen die het instellingenbestand heeft, kan offline wachtwoorden raden.

<details class="checked">
<summary>Hoe dit wordt getest</summary>

Geautomatiseerde tests ontgrendelen een identiteit van versie 1 en controleren dat zij als versie 2 wordt opgeslagen; laten het bijwerken met opzet mislukken en controleren dat de identiteit van versie 1 blijft en de ontgrendeling toch slaagt; controleren dat het opslaan een atomische vervanging is; en wijzigen de opgeslagen identiteit tussen de ontgrendeling en het opslaan, en controleren dat er niets wordt overschreven. Instellingenbestanden met Argon2-instellingen onder de ondergrens of boven de bovengrens worden geweigerd voordat er enig werk wordt gedaan, en een blob waarvan de instellingen zijn verlaagd, gaat niet open. Elke verpakking trekt een nieuwe salt en nonce. De instellingen van versie 1 zijn vastgelegd, en een bevroren identiteit van versie 1 uit een uitgebrachte versie wordt nog steeds ontgrendeld. Op Mac, iPhone en iPad controleren tests dat het instellingenbestand gemarkeerd is om buiten back-ups te blijven nadat het voor het eerst is opgeslagen, na het opnieuw instellen van het wachtwoord en nadat het is gewist. Verdere tests slaan een identiteit van versie 1 op onder een DID die de seed niet maakt, en controleren dat de ontgrendeling haar als versie 2 opnieuw schrijft onder de eigen DID van de seed, dat een identiteit van versie 2 die al onder haar eigen DID staat met rust wordt gelaten, en dat een identiteit van versie 2 die onder een andere DID is opgeslagen niet wordt ontgrendeld.

</details>

---

## 6. Contactkaarten en contactcodes

**Kort gezegd.** Een contactkaart is een klein bestand dat een persoon deelt, zodat anderen bestanden naar die persoon kunnen sturen. De nieuwe kaart bevat de nieuwe post-kwantumsleutels en wordt twee keer ondertekend. De contactcode, 16 tekens om persoonlijk of tijdens een gesprek te vergelijken, dekt nu naast de identiteit ook de signeersleutels van de persoon, dus ieders code verandert één keer.

Een contactkaart is een klein bestand (`.vltc2`). Het is ondertekend maar niet versleuteld: het bevat alleen een weergavenaam en publieke sleutels. Een v1-kaart noemt de app een oude kaart; een v2-kaart is een nieuwe kaart.

### 6.1 Kaart v1 en contactcode v1 (eerdere releases)

```
"VLTC" || 0x01 || name length (u16 BE) || name || DID length (u16 BE) || DID
       || Ed25519 public key (32) || Ed25519 signature (64)
```

De handtekening dekt elke byte ervoor, zonder label, en wordt gecontroleerd met de gewone Ed25519-controle (niet de strikte).

Contactcode v1 is `SHA-256("doughnut-forge contact-code v1" || DID)`, de eerste 10 bytes (80 bits), geschreven als 16 Crockford-base32-tekens in vier groepen van vier (zonder I, L, O of U, zodat geen twee tekens makkelijk te verwarren zijn).

**De grens ervan.** Code v1 dekt alleen de DID, niet de signeersleutel. Iemand zou een kaart kunnen maken met de DID van een ander en een eigen signeersleutel, en die zou dezelfde code tonen. In v3 maakt de signeersleutel van een v1-kaart nooit iemand tot een genoemde afzender (hoofdstuk 7).

### 6.2 Kaart v2

| Grootte | Veld |
|---|---|
| 4 | `VLTC` |
| 1 | versie 0x02 |
| 2 | suite (BE) = 1 |
| 2 + n | lengte van de naam (BE) en UTF-8-naam |
| 2 + n | lengte van de DID (BE) en DID |
| 32 | publieke Ed25519-sleutel |
| 2.592 | publieke ML-DSA-87-sleutel |
| 1.568 | publieke ML-KEM-1024-sleutel |
| 64 | Ed25519-handtekening |
| 4.627 | ML-DSA-87-handtekening |

Een v2-kaart is ongeveer 10,6 KB.

- Beide handtekeningen dekken `"doughnut-forge contact card v2" || 0x00 ||` elke byte van de magic tot het einde van de ML-KEM-1024-sleutel. Ed25519 wordt in strikte modus gecontroleerd; ML-DSA-87 gebruikt de context `doughnut-forge card v2` en hedged ondertekenen. Beide moeten kloppen.
- Bij het lezen van een kaart wordt geweigerd: alles behalve versie 2, suite 1; een afgekapte kaart of bytes erna; het falen van een van beide handtekeningen; een DID die niet te ontleden is; een ML-KEM-1024-sleutel die niet door de invoercontrole van FIPS 203 komt.
- De ML-KEM-1024-sleutel wordt door de handtekeningen gedekt: bij een gewijzigde sleutel kloppen ze niet meer.
- De app maakt alleen een v2-kaart voor de eigen identiteit van de persoon, ondertekend met de eigen twee signeersleutels. Een kaart die zij maakt voor de DID van iemand anders blijft v1.

**Wat een geldige v2-kaart laat zien.** Dat de kaart compleet is en is ondertekend door de twee signeersleutels die erop staan. Ze laat niet zien van wie de kaart is: de DID dekt de signeersleutels niet, dus een kaart met de DID van de ene persoon en de sleutels van een andere persoon kan ook geldig zijn. Daarvoor is de contactcode.

### 6.3 Contactcode v2

```
SHA-256("doughnut-forge contact-code v2" || DID length (u16 BE) || DID
        || Ed25519 public key || ML-DSA-87 public key)
first 10 bytes, as 16 Crockford base32 characters
```

Voor beide codeversies worden de eerste 80 bits van de digest big-endian gelezen en in 16 groepen van 5 bits verdeeld, de meest significante eerst; elke groep kiest een teken uit `0123456789ABCDEFGHJKMNPQRSTVWXYZ`. De code wordt getoond als vier groepen van vier tekens, gescheiden door spaties.

Code v2 dekt de DID en beide signeersleutels. Een kaart met de DID van iemand maar de sleutels van een ander toont een andere code. Een andere kaart maken die dezelfde code toont, betekent een tweede invoer vinden voor een tot 80 bits ingekorte SHA-256, ongeveer 2^80 werk voor een klassieke computer. Een kwantumzoektocht zou dat verlagen tot ongeveer 2^40, dus voorlopig is de code een hulpmiddel om kaarten te vergelijken, geen sterk bewijs tegen zo’n aanvaller. De ML-KEM-1024-sleutel zit niet in de code; hij is aan de kaart gebonden door de twee handtekeningen, waarvan de code de sleutels dekt.

De code is alleen nuttig wanneer twee mensen hem vergelijken via een kanaal dat ze vertrouwen (persoonlijk, of in een gesprek waarin ze elkaars stem kennen). De app toont de code; zij kan hem niet voor hen vergelijken.

### 6.4 In de app

- Bij het importeren van een v2-kaart wordt die gecontroleerd zoals hierboven, en worden de nieuwe sleutels als optionele velden bewaard in de versleutelde contactenopslag; het bestandsformaat van de contactenopslag verandert niet.
- Het eigen scherm Identiteit van de persoon toont alleen de v2-code. Een contact dat alleen van een oude kaart bekend is, toont de oude code met ‘Oude kaart: vraag om een nieuwe’.
- Een nieuwe kaart met de DID van een contact, waarvan de sleutels verschillen van de sleutels die al voor dat contact zijn bewaard, wordt geweigerd, zoals in eerdere versies. Een contact dat van een nieuwe kaart bekend is, wordt nooit teruggezet naar een oude kaart, langs welke weg een kaart ook binnenkomt.
- De 3.0.0-kaart van een contact heeft een nieuwe DID. Het venster ‘Contactkaart bijwerken’, geopend vanuit het label ‘Oude kaart: vraag om een nieuwe’ bij een contact dat alleen van een oude kaart bekend is, neemt een nieuwe kaart aan en vervangt het contact daarmee, met behoud van de naam van het contact en de plaats in de lijst. Het venster kan niet zien van wie de kaart is, dus daarna toont het de contactcode van de nieuwe kaart met de twee regels om hem te vergelijken, net als wanneer een kaart wordt toegevoegd. Als de nieuwe kaart de eigen DID van het contact heeft, voegt het venster in plaats daarvan de sleutels van de kaart toe aan het contact, en toont het de contactcode met dezelfde twee regels. Het weigert een oude kaart met ‘Oude kaart: vraag om een nieuwe’. Als de nieuwe kaart al als apart contact was toegevoegd, zegt het: ‘Deze kaart staat al als apart contact in uw Contacten. Verwijder dit contact om alleen het nieuwe te houden.’ Een nieuwe kaart kan ook met ‘Contact toevoegen’ worden toegevoegd, als apart contact.
- Het venster ‘Contactkaart delen’ zegt: ‘Mensen met een oudere versie van Doughnut Forge moeten de app bijwerken voordat ze deze kaart kunnen toevoegen.’
- v1-kaarten worden nog precies zo geïmporteerd als voorheen.
- Wanneer een nieuwe kaart wordt toegevoegd, toont de app daarna de naam en de contactcode van het contact, vraagt zij de persoon die te vergelijken met de code op het eigen scherm Identiteit van het contact, en zegt zij dat het contact moet worden verwijderd als de codes verschillen. Wanneer er meerdere kaarten tegelijk worden toegevoegd, wordt de code van elke kaart getoond voordat ze worden toegevoegd. Een oude kaart toont geen code. Toevoegen wordt nooit geblokkeerd.
- Elke persoon deelt de eigen kaart nog één keer, zodat de contacten de nieuwe sleutels krijgen. Tot dan tonen de v3-bestanden van die persoon ‘De afzender staat niet in uw Contacten, of de contactkaart van de afzender is verouderd.’ Dat komt doordat de oude kaart de signeersleutel van vóór v3 bevat, die v3 niet meer gebruikt, dus wordt die persoon niet genoemd.

**Contactenopslag.** De contacten van elke identiteit worden bewaard in één bestand, `contacts-<16 hex characters>.vlts`, waarvan de naam komt uit de sleutel voor de bestandsnaam van de contactenopslag (paragraaf 2.2):

```
"VLTS" || version (u16 LE) = 1 || nonce (12 random bytes, fresh on every save)
       || AES-256-GCM(contact-store key, nonce, JSON list of contacts) with its 16-byte tag
AAD = "VLTS" || version (u16 LE)
```

De sleutel van de contactenopslag is de HKDF-sleutel van 32 bytes uit paragraaf 2.2.

<details class="checked">
<summary>Hoe dit wordt getest</summary>

Geautomatiseerde tests bouwen kaarten en wijzigen daarna om de beurt elke sleutel en elke handtekening, kappen kaarten af, voegen bytes toe na het einde, geven een verkeerde versie of suite, een DID die niet te ontleden is en een ML-KEM-sleutel die niet door de invoercontrole van de standaard komt; elke zulke kaart wordt geweigerd. Andere tests controleren dat beide handtekeningen precies het hier beschreven bericht met de context dekken, dat de Ed25519-controle strikt is, en dat het ondertekenen met ML-DSA hedged is. De tests van de contactcode controleren het formaat (vier groepen van vier, alleen goed leesbare tekens), dat dezelfde identiteit altijd dezelfde code geeft, dat verschillende identiteiten verschillende codes geven, en dat code v2 verandert wanneer een van beide signeersleutels verandert. Een bevroren v2-kaart wordt teruggelezen met naam, DID en sleutels, en een bevroren v1-kaart uit een uitgebrachte versie wordt nog steeds geïmporteerd.

</details>

---

## 7. Wie het heeft gestuurd: de afzender, en de grenzen daarvan

**Kort gezegd.** De app noemt een contact alleen als afzender wanneer het bestand is ondertekend met de sleutels op de nieuwe kaart van dat contact. Anders laat zij zien dat de afzender onbekend is, en bestanden in oudere formaten tonen altijd een onbekende afzender. De naam is maar zo betrouwbaar als de kaart: vergelijk de contactcode.

### 7.1 Wie als afzender kan worden genoemd

Nadat een v3-pakket door elke controle uit paragraaf 4.8 is gekomen, beide handtekeningen inbegrepen, bepaalt de app hoe de afzender wordt getoond:

| Pakket | Ondertekenaar | Getoond als | Wat het scherm zegt |
|---|---|---|---|
| v3 | beide sleutels zijn van de persoon zelf | de persoon | ‘Van u’ |
| v3 | de eigen Ed25519-sleutel van de persoon met een andere ML-DSA-87-sleutel | onbekende afzender | ‘De afzender staat niet in uw Contacten, of de contactkaart van de afzender is verouderd.’ en ‘Als u dit niet verwachtte, vraag het dan na bij de afzender voordat u het opent of gebruikt.’ |
| v3 | beide sleutels komen overeen met de sleutels op de v2-kaart van een contact | genoemd als dat contact | ‘Van’ en de naam van het contact |
| v3 | de Ed25519-sleutel van een contact dat alleen van een oude kaart bekend is (in de praktijk alleen een bestand dat is gemaakt door een testbuild van v3 van vóór de oplossing in hoofdstuk 8, die ondertekende met de sleutel van vóór v3: bestanden van 3.0.0 worden ondertekend met de nieuwe sleutel, die op geen enkele oude kaart staat, dus die vallen in de rij ‘iemand anders’) | onbekende afzender; nooit genoemd | ‘Afzender niet getoond’ en ‘De contactkaart van de afzender is verouderd. Vraag om de nieuwe kaart, zodat bestanden van deze persoon de naam kunnen tonen.’ |
| v3 | iemand anders | onbekende afzender | ‘De afzender staat niet in uw Contacten, of de contactkaart van de afzender is verouderd.’ en ‘Als u dit niet verwachtte, vraag het dan na bij de afzender voordat u het opent of gebruikt.’ |
| engine 1, engine 2 | iedereen | onbekende afzender | ‘Afzender niet getoond’ en ‘Dit bestand is gemaakt met een oudere versie van Doughnut Forge en vermeldt daarom niet wie het heeft verzonden.’ |

De kern bepaalt de rij en geeft die door aan het scherm; het scherm zoekt alleen de naam van het contact op bij de DID die de kern geeft, en toont ‘Afzender niet getoond’ als dat contact niet meer in de lijst staat. De handleiding op iPhone, iPad en Android zegt hetzelfde: alleen bestanden die met Doughnut Forge 3.0 of later zijn gemaakt, kunnen tonen wie ze heeft verzonden, en alleen wanneer de contactkaart van de afzender actueel is. De File Inspector zegt dat de afzender alleen te zien is bij bestanden die met Doughnut Forge 3.0 of later zijn gemaakt.

Alleen v3 kan een afzender noemen, en alleen wanneer een v2-kaart beide signeersleutels aan een contact bindt.

### 7.2 Wat ‘genoemd als contact’ betekent, en wat niet

Het betekent: dit pakket, de header ervan en elke byte van de inhoud zijn ondertekend door de twee signeersleutels die op de kaart stonden die de persoon voor dat contact heeft geïmporteerd, en er is sindsdien niets veranderd.

Het betekent niet:

- **Dat de kaart van die persoon is.** Dat is maar zo goed als het vergelijken van de contactcode van de kaart met de code op het eigen scherm Identiteit van die persoon; de app toont de code wanneer de kaart wordt toegevoegd of bijgewerkt, en in de rij van het contact (paragraaf 6.4).
- **Dat het apparaat van de afzender niet was gecompromitteerd.** Iedereen met de seed, de herstelwoorden of het ontgrendelde apparaat van de afzender kan namens die persoon ondertekenen.
- **Wanneer het is verzonden.** v3-pakketten hebben geen ondertekende datum.
- **Dat de afzender het voor deze persoon bedoelde.** De handtekening dekt het pakket als geheel, met al zijn vakken, niet één ontvanger.

### 7.3 Wat ‘onbekende afzender’ betekent

Het pakket ging open en beide handtekeningen klopten, maar de signeersleutels horen niet bij de persoon of bij een contact dat van een v2-kaart bekend is; of het pakket heeft een ouder formaat, dat de afzender niet kan noemen; of de handtekeningen werden niet bereikt (paragraaf 7.4). Een pakket met een onbekende afzender wordt getoond met een waarschuwing, niet geweigerd: de inhoud is intact voor zover de eigen controles van het pakket reiken, maar niets zegt wie het heeft gemaakt.

In v3 komt de waarschuwing aan het einde van het openen, zodra de handtekeningen zijn gecontroleerd, niet aan het begin.

### 7.4 Een map die halverwege is gestopt

Wanneer de persoon het openen van een grote map halverwege stopt, worden de bestanden die al klaar zijn bewaard, wordt de rest van het pakket niet gelezen, en worden de trailer en de handtekeningen nooit gecontroleerd. De afzender wordt dan getoond als onbekend (‘Afzender niet getoond’), en het scherm voegt toe: ‘Omdat het ontsleutelen is gestopt, kon de app niet controleren wie deze map heeft gestuurd.’

De bewaarde bestanden zijn wel door de AES-GCM-controles van hun chunks gekomen, dus ze zijn precies wat iemand met de pakketsleutel heeft geschreven. Dat kan de afzender zijn, of elke andere ontvanger van hetzelfde pakket. Alleen bij een volledig geopend pakket worden de handtekeningen gecontroleerd.

(Stoppen tijdens het *versleutelen* van een map is anders: het pakket is af en ondertekend, en bevat alleen de bestanden die vóór het stoppen klaar waren.)

### 7.5 Onweerlegbaarheid: ontvangers kunnen anderen laten zien wie heeft ondertekend

v3-handtekeningen zijn gewone digitale handtekeningen over het pakket. Een ontvanger kan het pakket, samen met de pakketsleutel of de geopende trailer, aan iemand anders laten zien, en die persoon kan controleren dat de sleutels van de ondertekenaar precies die header en inhoud hebben ondertekend. De handtekening blijft controleerbaar voor iedereen die het pakket of het geopende ondertekenaarsblok heeft; ze bewijst welke sleutels hebben ondertekend, en koppelt die alleen aan een persoon voor zover de contactkaart van die persoon dat doet (paragraaf 7.2). Dit is de prijs van een handtekening die de inhoud dekt; v3 kiest hiervoor, zodat een ontvanger niet kan veranderen wat een ondertekenaar heeft gezegd. Mensen die berichten nodig hebben die ze later kunnen ontkennen, moeten daarvoor niet op Doughnut Forge vertrouwen.

Buitenstaanders die het pakket niet kunnen openen, kunnen niet zien wie het heeft ondertekend: het ondertekenaarsblok is versleuteld (paragraaf 4.7).

<details class="checked">
<summary>Hoe dit wordt getest</summary>

Geautomatiseerde tests controleren elke rij van de tabel in paragraaf 7.1: het eigen pakket van de persoon; dat beide sleutels moeten overeenkomen (één overeenkomende sleutel is niet genoeg); een contact dat alleen van een oude kaart bekend is, getoond als onbekend met een verzoek om de nieuwe kaart; een vreemde, getoond als onbekend; en elk ouder formaat, altijd getoond als onbekend. Een andere test laat een ontvanger de inhoud van een pakket opnieuw opbouwen onder de oorspronkelijke handtekeningen, en het pakket wordt geweigerd. Een map die halverwege is gestopt, houdt de bestanden die klaar zijn en toont de afzender als onbekend. Van een pakket met een gewijzigde trailer wordt niets bewaard. Verdere tests controleren wat de kern voor elke rij aan de schermen doorgeeft (alleen de identiteit van een genoemd contact wordt doorgegeven, en helemaal niets voor een bestand dat niet openging), en tonen zowel de vensters op de computer als op de telefoon voor elke rij, waarbij gecontroleerd wordt op de woorden hierboven en dat geen enkel scherm beweert dat de afzender vaststaat.

</details>

---

## 8. Dreigingsmodel

**Kort gezegd.** Een dreigingsmodel somt op wie zou kunnen aanvallen, wat die zou kunnen doen, en wat dat tegenhoudt. v3 is ontworpen tegen mensen die bestanden in handen krijgen, ze wijzigen, of ze nu vastleggen om ze later met een kwantumcomputer aan te vallen. Het kan geen apparaat beschermen dat al is gecompromitteerd, geen bestanden zodra ontvangers ze hebben, en niets tegen iemand die zowel het apparaat als het wachtwoord ervan heeft. Het hoofdstuk begint met een zwakke plek die vóór de release is gevonden en verholpen, en wat die nog betekent voor identiteiten die eerder zijn gemaakt.

### Een zwakke plek, gevonden en verholpen vóór de release

**De fout, in gewone woorden.** In Doughnut Forge 2.0.0 en eerder werd de seed zelf (het geheim dat de 24 herstelwoorden opschrijven) rechtstreeks gebruikt als de X25519-sleutel van de identiteit. De bijbehorende publieke sleutel maakt deel uit van de DID van de identiteit, en die staat op elke contactkaart die de persoon deelt. Een kwantumcomputer die groot genoeg is, als die ooit wordt gebouwd, zou vanuit die ene publieke sleutel kunnen terugrekenen naar een korte lijst mogelijke seeds en zien welke de juiste is. Uit de seed zou hij dan elke sleutel van de identiteit kunnen terugmaken, de post-kwantumsleutels inbegrepen: hij zou elk bestand kunnen openen dat voor die identiteit is verzegeld, en namens die persoon kunnen ondertekenen. Voor identiteiten voegde de post-kwantumhelft van het ontwerp daarom geen bescherming toe tegen een kwantumcomputer.

**Het precieze detail.** Vóór v3 was het X25519-geheim de seed van 32 bytes zelf (de X25519-bibliotheek clampt hem wanneer hij wordt gebruikt), en de publieke sleutel daarvan, X25519(seed), is de eerste sleutel in elke DID (paragraaf 2.2). Het algoritme van Shor op een kwantumcomputer, of elke andere manier om discrete logaritmen op Curve25519 te berekenen, geeft de geclampte scalair, maar alleen modulo de orde van de groep. Clampen overschrijft 5 bits van de seed (bits 0, 1, 2, 254 en 255). Omdat een geclampte scalair een veelvoud van 8 is en tussen 2^254 en 2^255 ligt, hoort bij elke waarde modulo de orde van de groep hoogstens één mogelijke scalair. Een publieke X25519-sleutel laat zijn teken niet zien, dus één publieke sleutel laat hoogstens 64 kandidaat-seeds over. Elke kandidaat kan goedkoop worden getest tegen publieke waarden: de publieke ML-KEM-768-sleutel in dezelfde DID, die via HKDF uit de seed is gemaakt, en de Ed25519-, ML-DSA-87- en ML-KEM-1024-sleutels op een v2-kaart. De juiste seed wordt met zekerheid gevonden. Daaruit volgen, via hun HKDF-labels, de privésleutels voor ML-KEM-768, ML-KEM-1024 en ML-DSA-87 en de sleutel van de contactenopslag, en de Ed25519-sleutel, die de seed ook rechtstreeks gebruikte als geheime sleutel volgens RFC 8032. (De publieke Ed25519-sleutel alleen verraadde de seed niet, omdat de signeerscalair van Ed25519 wordt gemaakt uit SHA-512 van de seed.) Hetzelfde geldt voor iedereen die een klassieke manier vindt om discrete logaritmen op Curve25519 te berekenen.

**Hoe de fout is gevonden.** De fout is gevonden door een onafhankelijke interne review, uitgevoerd door AI-reviewers die het ontwerpwerk niet hadden gezien, tijdens het vergelijken van dit document met de code van de app, en een tweede AI-reviewer, die de eerste bevinding niet te horen had gekregen, kwam tot dezelfde bevinding. Er heeft nog geen externe audit door menselijke cryptografen plaatsgevonden.

**De oplossing.** In v3 wordt elke sleutel uit de seed gemaakt via HKDF-SHA256 met een eigen label, en wordt de seed nooit rechtstreeks gebruikt als sleutel voor iets nieuws; alleen in het geheugen, om te openen wat voor de oude sleutel is verzegeld. De twee sleutels die de seed rechtstreeks gebruikten, hebben nu eigen labels: `doughnut-forge v3 x25519 secret` voor het X25519-geheim en `doughnut-forge v3 ed25519 seed` voor de geheime Ed25519-sleutel, elk 32 bytes uit HKDF-SHA256 zonder salt (paragraaf 2.2). Elke publieke sleutel die de app publiceert, wordt nu via HKDF uit de seed gemaakt, dus geen enkele publieke waarde verraadt de seed. Een discrete logaritme op de nieuwe publieke X25519- of Ed25519-sleutel geeft alleen de HKDF-uitvoer van die sleutel; om van daar naar de seed te komen, zou ook HKDF-SHA256 moeten worden omgekeerd, dus er zijn geen kandidaat-seeds om te testen. Het kraken van X25519 opent dan alleen de X25519-helft van een sleutelvak, en de ML-KEM-helft is nog steeds nodig, zoals het hybride ontwerp bedoelt. De herstelwoorden veranderen niet, dus niemand maakt een nieuwe back-up. De DID en de contactcode van elke identiteit veranderen één keer (paragraaf 2.3). Om bestanden te openen die voor de oude sleutel zijn verzegeld (bestanden van vóór v3, en nieuwe bestanden van mensen die nog de oude kaart hebben), maakt de app de oude X25519-sleutel nog steeds uit de seed, alleen in het geheugen, en publiceert zij die nooit.

**Wie het treft.** Sleutels die zijn gepubliceerd door Doughnut Forge 2.0.0 en eerdere releases, en door testbuilds van v3 die vóór de oplossing zijn gemaakt. v3 is de eerste release waarin deze sleutels zijn verholpen. Alles wat onder de oude sleutels is gepubliceerd, blijft blootgesteld. Overal waar de oude DID van een identiteit is opgeschreven, zou iemand met een kwantumcomputer die groot genoeg is, in de toekomst de seed van die identiteit kunnen terugvinden, en daarmee elke sleutel, oud en nieuw. De oude DID staat in, of beschermt:

- elke contactkaart die vóór de oplossing is gedeeld (v1-kaarten, en v2-kaarten uit testbuilds), en elke DID die is getoond, gekopieerd of in een schermafbeelding is vastgelegd;
- de header van elk bestand in het oudere formaat (engine 1), die de DID van elke ontvanger onversleuteld noemt;
- elk bestand dat is gestuurd naar een contact dat de app alleen van een oude (v1) kaart kent, ook bestanden die met v3 zijn gestuurd: het sleutelvak ervan is verzegeld voor de X25519-sleutel in de oude DID van dat contact, dus het blijft op dezelfde manier blootgesteld; een nieuwe kaart van dezelfde identiteit verandert dat niet, alleen een nieuwe identiteit van het contact doet dat.

Voor zo’n identiteit zou dit elk bestand openen dat ervoor is verzegeld, in elk formaat, ook bestanden die na v3 voor de nieuwe sleutels zijn verzegeld, en zou de aanvaller namens die persoon kunnen ondertekenen. De app kan een DID die naar buiten is gegaan niet terughalen. Voor deze identiteiten zijn nieuwe herstelwoorden (een nieuwe identiteit, waarvan de nieuwe kaart opnieuw wordt gedeeld) de enige oplossing. Identiteiten die met v3 zijn gemaakt, en identiteiten waarvan de oude DID het apparaat nooit heeft verlaten, worden niet getroffen.

### 8.1 Waartegen v3 is ontworpen

| Aanvaller | Bescherming |
|---|---|
| Iemand die een pakket in handen krijgt (een verloren usb-stick, een gekopieerde e-mail, een cloudmap) | Kan de inhoud of de naam niet lezen, niet zien of het een bestand of een map is (een notitie reist als tekst, dus daaraan is te zien dat het een notitie is), niet zien voor wie het is of wie het heeft ondertekend, en niet zien voor hoeveel mensen het is buiten de opgevulde stap, behalve het precieze aantal ontvangers dat alleen van een oude kaart bekend is (paragraaf 8.3) |
| Iemand die pakketten nu vastlegt om ze later met een kwantumcomputer te kraken | Elke sleuteluitwisseling bevat ML-KEM; elke v3-handtekening bevat ML-DSA-87; sinds v3 verraadt het kraken van een X25519- of Ed25519-sleutel de seed niet. Niet voor een identiteit waarvan de DID van vóór v3 is gedeeld, voor engine 1-bestanden waarvan de header die oude DID noemt, of voor een vak dat is verzegeld voor een contact dat alleen van een oude kaart bekend is (paragraaf 3.2): zie ‘Een zwakke plek, gevonden en verholpen vóór de release’ |
| Iemand die een pakket wijzigt, afkapt, de volgorde verandert, uitbreidt of met een ander samenvoegt | Geweigerd, zonder dat er iets wordt bewaard (paragraaf 4.8; zie paragraaf 8.2 voor het stoppen van de app tijdens het openen) |
| Een ontvanger die inhoud herschrijft onder de handtekeningen van de ondertekenaar | Geweigerd: de handtekeningen dekken de inhoud |
| Iemand die één pakket bouwt dat voor verschillende ontvangers anders opengaat | Geweigerd door de sleutelcommitment |
| Iemand die een contactkaart vervalst op naam van een vriend | De kaart toont een andere contactcode v2, en de app toont die wanneer de kaart wordt toegevoegd. De vervalste kaart valt pas op wanneer de persoon de codes vergelijkt (paragraaf 6.3). De gevallen bij de lancering van 3.0.0 staan onder deze tabel. |
| Iemand met het instellingenbestand die wachtwoorden raadt | Elke gok kost een Argon2id-run van 256 MiB en 3 passes zodra de identiteit in 3.0.0 is ontgrendeld; een instellingenbestand of kopie van daarvoor kost nog 19 MiB en 2 passes per gok (paragraaf 5.4) |
| Een speciaal geconstrueerd bestand dat de app moet laten crashen of het geheugen moet uitputten | Lengtes van header, chunks en metadata en de Argon2-instellingen worden vóór gebruik getoetst aan vaste grenzen. Het openen stopt voordat het apparaat te weinig opslag of geheugen heeft, en verwijdert wat er is geschreven (paragraaf 4.8); zie paragraaf 8.2 voor wat het nog kost. |

Vervalste contactkaarten bij de lancering van 3.0.0:

1. Elke DID verandert één keer, dus de eerste nieuwe kaart van elke vriend wordt ofwel als nieuw contact toegevoegd, ofwel vervangt het oude contact via ‘Contactkaart bijwerken’; in beide gevallen wordt de contactcode getoond.
2. Een vervalste nieuwe kaart kan op dezelfde manier een contact vervangen dat alleen van een oude kaart bekend is, en valt pas op wanneer de codes worden vergeleken.
3. Tot een vervalste kaart is ontdekt en verwijderd, tonen bestanden die door de maker ervan zijn ondertekend de naam van de vriend, en worden bestanden die naar dat contact worden gestuurd, verzegeld voor de sleutels op de vervalste kaart: als die de eigen DID van de maker draagt, kan de maker ze openen en de vriend niet; als die de DID van de vriend kopieert, kan geen van beiden ze openen.
4. Een kaart die een DID herhaalt die al voor een contact is opgeslagen, wordt geweigerd als dat contact met een signeersleutel is opgeslagen. Dat helpt niet bij de lancering van 3.0.0: elke vriend staat nog opgeslagen onder de oude DID, dus een vervalste kaart die de nieuwe DID van de vriend kopieert, wordt geaccepteerd, als nieuw contact via ‘Contact toevoegen’ of als vervanging via ‘Contactkaart bijwerken’. Hetzelfde geldt voor een kaart die de opgeslagen DID van de vriend herhaalt wanneer dat contact zonder signeersleutel is opgeslagen (een oude kaart zonder eigen signeersleutel). In elk geval toont de app de contactcode van de kaart; bestanden die naar dat contact worden gestuurd, gaan dan voor geen van beiden open.

### 8.2 Waartegen het NIET beschermt

- **Een gecompromitteerd apparaat.** Malware of iemand met volledige controle over het apparaat terwijl de app ontgrendeld is, kan de seed, het wachtwoord, geopende bestanden en alles op het scherm lezen. Geen enkele app kan zich beschermen tegen haar eigen platform.
- **Iemand met het wachtwoord en het apparaat, of met de 24 herstelwoorden.** Elk daarvan geeft de identiteit.
- **De toegangscode van het apparaat op iPhone en iPad**, waar ontgrendelen met Face ID of Touch ID aan staat: iOS accepteert de toegangscode in plaats van Face ID of Touch ID.
- **Ontvangers.** Iedereen die een pakket kan openen, kan de inhoud bewaren, kopiëren, doorsturen of publiceren, en kan anderen laten zien wie het heeft ondertekend (paragraaf 7.5).
- **Metadata buiten het pakket.** De grootte van het bestand: de totale grootte is zichtbaar, en omdat de header, de omlijsting van elke chunk (21 bytes: de flag, de lengte en de tag) en de trailer van 7.331 bytes een bekende grootte hebben, kan de gecomprimeerde grootte van de inhoud er precies uit worden afgeleid; de naam op de schijf (standaard de oorspronkelijke naam zonder extensie, plus `.vlt2`, bijvoorbeeld `report.vlt2`; geef het bestand een andere naam als de naam privé is), de datums die het bestandssysteem eraan geeft, waar het wordt bewaard en naar wie het via andere apps wordt gestuurd. Door compressie kunnen groottes, waar een aanvaller een deel van de inhoud kan kiezen, iets over de rest verraden.
- **Side channels waarover het platform gaat.** Een side channel is informatie die weglekt uit de manier waarop een apparaat werkt, in plaats van uit wat het als uitvoer geeft: timing, stroomverbruik, het gedrag van cache en geheugen, de swap en crashdumps van het besturingssysteem, schermafbeeldingen door het systeem, en wat andere apps kunnen zien. De app gebruikt bibliotheken die proberen in constante tijd te werken, en wist de meeste geheimen die zij bewaart wanneer ze worden losgelaten. Sommige kortlevende kopieën, gemaakt binnen bibliotheken en in delen van de eigen code van de app (bijvoorbeeld terwijl een bestand wordt geopend, of terwijl een nieuwe identiteit wordt gemaakt), worden niet gewist. De kern van de app wist herstelwoorden die hij leest (bij herstellen, bij het opnieuw instellen van het wachtwoord of bij de controle van de woorden) zodra hij ze heeft gebruikt; de woorden van een nieuwe identiteit, gemaakt om te worden getoond, worden niet gewist. Hij wist het wachtwoord zodra hij het heeft gebruikt, behalve dat hij het na een ontgrendeling bewaart tot de app vergrendelt (paragraaf 9.1). De herstelwoorden en het wachtwoord gaan ook door de schermen van de app wanneer ze worden getoond of getypt; dat geheugen wordt beheerd door de webweergave van het systeem en kan door de app niet worden vergrendeld of gewist.
- **Een vergeten wachtwoord zonder herstelwoorden.** Er is geen server en geen reset zonder de herstelwoorden. De identiteit, en elk pakket dat alleen ervoor is verzegeld, kan niet meer worden geopend.
- **Onversleutelde kopieën.** Het oorspronkelijke bestand blijft na het versleutelen staan waar het stond, en geopende bestanden zijn gewone bestanden. Ze verwijderen is aan de persoon. Op ssd’s is het niet zeker dat oude gegevens weg zijn na verwijderen of overschrijven.
- **Oude formaten.** Bestanden die vóór v3 zijn gemaakt, houden hun oudere bescherming: hun handtekeningen dekken de inhoud niet, en ze tonen altijd een onbekende afzender.
- **Het stoppen van de app tijdens het openen van een bestand.**
  Als op Mac en Windows de app zelf wordt gestopt tijdens het openen (een crash of geforceerd stoppen), blijft een tijdelijk bestand of een tijdelijke map met de naam `.forge-partial-…` (verborgen op de Mac, zichtbaar op Windows) in de doelmap staan tot de app de volgende keer start en het verwijdert (paragraaf 4.8). Het bevat het deel dat al was ontsleuteld, voordat de handtekeningen waren gecontroleerd. Tot dan kan iedereen die die map kan lezen, het lezen; als de map bij die start niet bereikbaar is, blijft het item staan en zegt de app waar het staat. Normaal afsluiten verwijdert het meteen. Op iPhone, iPad en Android opent de app bestanden in haar eigen privémap en maakt die bij elke start leeg, dus er blijft niets achter in een map die de persoon kan zien.
- **Een speciaal geconstrueerd pakket dat geheugen of opslag opmaakt.**
    Een speciaal geconstrueerd pakket kan worden uitgepakt tot iets dat veel groter is dan het pakket zelf. De app stopt het voordat het apparaat tekortkomt (paragraaf 4.8) en verwijdert wat zij heeft geschreven, maar tot dan neemt het opslag of geheugen van het apparaat in beslag, en kunnen andere apps even minder hebben. Notities in het nieuwe formaat worden tegen hun handtekeningen gecontroleerd voordat ze worden uitgepakt. Bestanden en mappen in het nieuwe formaat worden geschreven terwijl ze worden gelezen, en aan het einde gecontroleerd; pakketten in oudere formaten (engine 1 en engine 2) hebben alleen een handtekening over de header, niet over hun inhoud. Iedereen kan zo’n pakket maken voor iedereen van wie hij de DID of contactkaart heeft.
- **Een toekomstige kwantumcomputer, voor identiteiten waarvan de oude DID is gedeeld.** Voor een identiteit waarvan de DID of contactkaart van vóór v3 is gedeeld, en voor elk engine 1-bestand waarvan de header die DID noemt, zou een kwantumcomputer die groot genoeg is de seed en elke sleutel kunnen terugvinden, en kunnen openen wat voor die identiteit is verzegeld. Nieuwe herstelwoorden (een nieuwe identiteit) zijn de enige oplossing (‘Een zwakke plek, gevonden en verholpen vóór de release’, hierboven). Hetzelfde geldt voor een bestand dat is gestuurd naar een contact dat de app alleen van een oude kaart kent, ook door een afzender met v3: dat vak is verzegeld voor de oude DID van het contact (paragraaf 3.2). Het contact bijwerken met de nieuwe kaart neemt dit niet weg, omdat de seed van het contact, en daarmee de nieuwe sleutels, uit die oude DID kan worden teruggevonden; alleen als het contact een nieuwe identiteit maakt en de kaart daarvan deelt, verdwijnt dit voor latere bestanden.
- **Geen forward secrecy en geen intrekking.** Bestanden worden verzegeld voor de langlevende sleutels van elke ontvanger, gemaakt uit de seed (alleen de kant van de afzender in elk vak is nieuw), dus iedereen die later de 24 herstelwoorden of de seed krijgt, kan elk vastgelegd bestand openen dat naar die identiteit is gestuurd. Een uitgelekte identiteit kan niet worden ingetrokken of vervangen, behalve door een nieuwe identiteit te maken, en oude bestanden blijven leesbaar onder de oude.
- **Zwakke plekken die nog niet bekend zijn** in de gebruikte algoritmen of bibliotheken. Het hybride ontwerp beperkt de schade van één gekraakt algoritme, voor identiteiten die niet onder de grens hierboven vallen; het kan fouten in allebei niet uitsluiten.

### 8.3 Wat er zonder de sleutel te zien is (een v3-pakket)

| | Zonder de sleutel |
|---|---|
| Inhoud van het bestand en oorspronkelijke naam | Verborgen |
| Bestand of map | Verborgen (een notitie reist als tekst, dus daaraan is te zien dat het een notitie is) |
| Voor wie het is, wie het heeft ondertekend | Verborgen |
| Hoeveel mensen het kunnen openen | Alleen de opgevulde stap: 4, 8, 16, 32, 64, daarna veelvouden van 64 |
| Hoeveel ontvangers een oude kaart hebben | Zichtbaar, precies (niet wie): opvulling voegt nooit vakken voor oude kaarten toe, dus dit aantal is niet verborgen. Het daalt naarmate mensen hun nieuwe kaart delen |
| Lengte van de oorspronkelijke naam | Alleen de opgevulde stap van de metadata (512 bytes, 1 KiB, 2 KiB, ...) |
| Grootte | Zichtbaar: de totale bestandsgrootte, waaruit de gecomprimeerde grootte van de inhoud precies kan worden afgeleid (de header, de omlijsting van 21 bytes van elke chunk en de trailer van 7.331 bytes hebben een bekende grootte) |
| Dat het een Doughnut Forge-bestand is, engine 3, suite 1 | Zichtbaar |
| Datums | Geen binnenin, behalve in een map (het tijdstip van de laatste wijziging van elk bestand, alleen leesbaar voor ontvangers) |

<details class="checked">
<summary>Hoe dit wordt getest</summary>

De beschermingen in paragraaf 8.1 worden elk getest in de paragraaf die ernaast wordt genoemd. Daarnaast doorzoeken geautomatiseerde tests de opgeslagen bytes van een volledig v3-pakket, de vakken, de commitment en de trailer ervan, een v2-kaart en een identiteitsblob van versie 2, en controleren dat geen ervan een reeks van 8 bytes gemeen heeft met een geheim. Voor het hele pakket zijn die geheimen de pakketsleutel, de drie subsleutels die eruit worden gemaakt, de seed van de afzender en de Ed25519-, ML-DSA-87-, ML-KEM-768- en ML-KEM-1024-geheimen die eruit worden gemaakt, en de seed en de ML-KEM-geheimen van de ontvanger; voor de v2-kaart de seed en de Ed25519-, ML-DSA-87- en ML-KEM-1024-geheimen ervan; voor de identiteitsblob de seed en de sleutel die uit het wachtwoord wordt gemaakt. Speciaal geconstrueerde lengtes en Argon2-instellingen buiten het bereik worden geweigerd voordat er enig werk wordt gedaan, zonder dat de app crasht.

</details>

---

## 9. Verschillen tussen platforms

**Kort gezegd.** De cryptografie is op elk platform hetzelfde: één gedeelde kern, dezelfde formaten en dezelfde bytes. Wat verschilt, is hoe elk platform de bestanden van de app bewaakt en hoe ontgrendelen met een vingerafdruk of gezicht werkt. Android beschermt de bestanden van de app anders dan iPhone, en dit document claimt de bestandsbescherming van iPhone niet voor Android.

### 9.1 Overal hetzelfde

- Eén Rust-kern doet alle cryptografie op elk platform: dezelfde code, dezelfde formaten, dezelfde bytes. Een pakket, kaart of identiteit die op het ene platform is gemaakt, gaat op elk ander platform open.
- De identiteitsblob, de versleutelde contactenopslag en het instellingenbestand hebben overal hetzelfde formaat.
- Zolang de app ontgrendeld is, wordt de seed bewaard in geheugen dat door libsodium wordt bewaakt, en gewist wanneer de app vergrendelt. De kern bewaart ook het wachtwoord, in gewoon geheugen, en wist het wanneer de app vergrendelt.
- Herstelwoorden brengen op elk platform dezelfde identiteit terug.

### 9.2 Waar de identiteit wordt bewaard, en hoe ontgrendelen werkt

| Platform | Identiteitsblob | Ontgrendelen | Extra bescherming van het platform |
|---|---|---|---|
| **iPhone en iPad** | In het instellingenbestand van de app | Wachtwoord, of Face ID / Touch ID als dat is ingeschakeld. Het wachtwoord (niet de seed) wordt dan bewaard in de iOS-sleutelhanger, alleen op dit apparaat, en alleen leesbaar zolang het apparaat ontgrendeld is; iOS geeft het vrij na Face ID, Touch ID of de toegangscode van het apparaat. | Elk bestand van de app gebruikt de iOS-gegevensbescherming ‘Complete’: onleesbaar zolang het apparaat vergrendeld is. Instellingenbestand buiten back-ups gehouden. Privacyscherm in de appkiezer. |
| **Android** | In het instellingenbestand van de app, in de privémap van de app | Wachtwoord, of ontgrendelen met vingerafdruk of gezicht waar op de telefoon sterke biometrie is ingesteld. Het wachtwoord wordt versleuteld bewaard onder een sleutel in de Android Keystore die bij elk gebruik sterke biometrie vereist, zonder terugval op de pincode van de telefoon. Het toevoegen van een nieuwe vingerafdruk of een nieuw gezicht maakt die sleutel onbruikbaar, en de app vraagt dan om het wachtwoord en zegt waarom. | Opslag versleuteld met de inloggegevens: onleesbaar na een herstart tot de eerste ontgrendeling van de telefoon, maar daarna leesbaar ook terwijl de telefoon vergrendeld is. Geen app-back-up of overzetten van apparaat naar apparaat. Releasebuilds blokkeren schermafbeeldingen en opnamen. |
| **Mac** | In het instellingenbestand van de app | Alleen wachtwoord | macOS App Sandbox. Instellingenbestand buiten Time Machine-back-ups gehouden. |
| **Windows** | In het instellingenbestand van de app | Alleen wachtwoord | Geen die specifiek is voor de app. |
| **Linux** | Linux is nog geen ondersteund platform; er wordt niets voor geclaimd. | | |

### 9.3 Android is geen iOS

Android heeft geen tegenhanger van de iOS-gegevensbeschermingsklasse die iPhone voor de bestanden van de app gebruikt. Op een Android-telefoon die vergrendeld is maar sinds de laatste herstart wel ontgrendeld is geweest, kan een aanvaller die langs de eigen scheiding tussen apps van Android kan komen (een geroote of gehackte telefoon), de bestanden van de app lezen. De pakketten, de identiteitsblob en de contactenopslag zijn nog steeds door de app versleuteld en vereisen de sleutels of het wachtwoord van de persoon. De DID en de weergavenaam in het instellingenbestand zijn dat niet, en een bestand dat de app net heeft geopend, kan in haar privémap worden gelezen tot de app die leegmaakt (wanneer het ontsleutelvenster sluit, nadat het bestand is gedeeld of bewaard, of bij de volgende start). Niets in de teksten van de app claimt gegevensbescherming zoals op iOS voor Android.

Als op Android de System WebView van de telefoon ouder is dan versie 111, toont de app alleen een scherm dat de persoon vraagt die bij te werken via Google Play; de knop daarop opent Google Play, en de app zelf maakt geen verbinding.

### 9.4 Biometrie op de computer

Er bestaat code voor ontgrendelen met biometrie (vingerafdruk of gezicht) op de computer, maar die staat uit: de Rust-kern weigert op de computer een bewaard wachtwoord vrij te geven, en de schermen bieden het niet aan op Mac of Windows.

### 9.5 Dezelfde bytes op elke processor

Een bibliotheek kan in zeldzame gevallen op verschillende processors verschillende resultaten berekenen. De post-kwantumtests (hoofdstuk 11) draaien daarom op elke processorfamilie waarvoor de app wordt uitgebracht: Mac arm64 (alle tests), Mac x86_64 en de iOS Simulator (de testgegevens van NIST, de vergelijking met libcrux, de tests van sleutels, formaat en wijzigingen; de bevroren v3-testbestanden), Android arm64 en armv7 (dezelfde tests, uitgevoerd op een Pixel 6a, waarbij de testgegevens vóór de run bestand voor bestand worden vergeleken met de kopie op de buildmachine, en het aantal gecontroleerde testvectoren en bestanden wordt vergeleken), en Windows x86_64 (dezelfde tests, uitgevoerd in de releasebuild op Windows voordat de Windows-app wordt gemaakt). De hardware van iPhone en iPad wordt via de app zelf gecontroleerd: met 3.0.0 openen bestanden die op een Mac en op een Android-telefoon zijn versleuteld op een iPhone en een iPad, en openen bestanden die op de iPhone en de iPad zijn versleuteld op de andere apparaten.

### 9.6 Ontgrendeltijd

Mediaan van de tijd voor één Argon2id-run met de v2-instelling (256 MiB, 3 passes, 1 lane), telkens vijf runs: Mac arm64 355 ms; Android-emulator (arm64) 440 ms; iOS Simulator 793 ms; Pixel 6a 597 ms met de 64-bitsbuild die de telefoon gebruikt, en 2.304 ms met de 32-bitsbuild, die alleen telefoons zonder 64-bitsondersteuning gebruiken. De tijd op een echte iPhone is niet apart gemeten. Tragere telefoons doen er langer over; de instelling wordt in de blob bewaard, dus er gaat niets stuk.

<details class="checked">
<summary>Hoe dit wordt getest</summary>

Geautomatiseerde tests lezen de instellingen en de code van de Android-app. Ze controleren dat releasebuilds schermafbeeldingen en opnamen blokkeren en app-back-up en overzetten van apparaat naar apparaat uitschakelen. Ze controleren ook dat releasebuilds de toestemmingen weglaten om internet te gebruiken en om netwerkverbindingen te bekijken. Voor ontgrendelen met vingerafdruk of gezicht wordt gecontroleerd dat het bij elk gebruik sterke biometrie vereist. Op Mac, iPhone en iPad controleren tests dat het instellingenbestand gemarkeerd is om buiten back-ups te blijven. Voor de biometrie op de computer wordt gecontroleerd dat de kern die weigert. De ontgrendeltijden zijn met de hand gemeten, vijf runs op elk platform, en de mediaan is vermeld.

</details>

---

## 10. Willekeur

**Kort gezegd.** Elke willekeurige waarde die de app voor v3 gebruikt, zoals sleutels, komt rechtstreeks uit de veilige willekeurgenerator van het besturingssysteem, via één klein onderdeel van de app. Als het besturingssysteem geen willekeurige bytes kan leveren, stopt de bewerking; de app valt nooit terug op iets zwakkers.

### 10.1 Eén bron

Elke willekeurige waarde die de v3-code gebruikt, komt uit de veilige willekeurgenerator van het besturingssysteem, via één kleine module die is gebouwd op de bibliotheek `getrandom`. Elke trekking gaat rechtstreeks naar het besturingssysteem; er wordt niets geseed, niets gecachet, en geen trekking wordt voor twee doelen gebruikt. Als de bron van het besturingssysteem faalt, mislukt de bewerking; zij valt nooit terug op zwakkere bytes. De module controleert ook dat de bron antwoordt voordat een taak begint, zodat een taak mislukt voordat zij begint in plaats van halverwege.

### 10.2 Wat er wordt getrokken

| Waarde | Bytes | Wanneer |
|---|---|---|
| Pakketsleutel (DEK) | 32 | elk pakket |
| file_salt | 32 | elk pakket |
| Voortgangs-ID (niet opgeslagen) | 16 | elk pakket |
| Efemeer X25519-geheim | 32 | elk vak, echt of dummy |
| Inkapselingswillekeur m voor ML-KEM | 32 | elk vak, echt of dummy |
| Seed voor wegwerpsleutel ML-KEM-1024 | 64 | elk dummyvak |
| Wegwerpgeheim X25519 | 32 | elk dummyvak |
| Verpakte dummywaarde | 32 | elk dummyvak |
| Trekkingen voor het schudden | 4 per stuk, meer bij weigering | elk pakket |
| Hedgingwillekeur voor ML-DSA | 32 | elke pakkethandtekening en elke kaart |
| Salt en nonce van identiteitsblob v2 | 16 + 12 | elke verpakking |
| Seed van een nieuwe identiteit | 32 | elke nieuwe identiteit |
| Nonce van de contactenopslag | 12 | elke keer dat de contactenopslag wordt opgeslagen |
| Posities voor de controle van de herstelwoorden | 1 per positie, meer bij weigering | elke controle van de herstelwoorden |
| Naam van de tijdelijke uitvoer (`.forge-partial-…`) | 8 | elk tijdelijk bestand en elke tijdelijke map |
| Verslagmap van elke sessie van de app | 8 | elke start |
| Naam van de inboxmap voor een bestand dat met de app is gedeeld (Android) | 16 | elk bestand dat binnen wordt gedeeld of wordt gekozen |

<details class="checked">
<summary>Hoe dit wordt getest</summary>

Geautomatiseerde tests verzegelen veel sleutelvakken en identiteitsblobs en controleren dat elke willekeurige waarde elke keer nieuw is en dat waarden die voor verschillende doelen zijn getrokken geen bytes gemeen hebben. Van de willekeurbron wordt gecontroleerd dat hij antwoordt en elke keer een andere uitvoer geeft.

</details>

---

## 11. Testen

**Kort gezegd.** Elke wijziging in de cryptografie is test-first geschreven. De post-kwantumalgoritmen worden gecontroleerd tegen de eigen testgegevens van NIST en tegen een tweede, onafhankelijke implementatie. Voorbeeldbestanden in elk eerder formaat dat de app nog leest, worden bij de tests bewaard, en elke nieuwe versie moet ze openen.

### 11.1 Testgegevens van NIST

Een deel van de ACVP-testvectoren van NIST (gepubliceerde bekende antwoorden, opgehaald op 13 november 2026, met hun bron en de hash van het volledige NIST-bestand vastgelegd) wordt uitgevoerd voor ML-KEM-768 en ML-KEM-1024 (sleutelgeneratie, inkapseling, decapsulatie) en ML-DSA-87 (sleutelgeneratie, ondertekenen, controle van handtekeningen). De bestanden met testgegevens zijn vastgelegd met hun hash.

### 11.2 De vergelijking met libcrux

De RustCrypto-code van de app wordt vergeleken met libcrux, een onafhankelijke implementatie die alleen in tests wordt gebruikt. Voor telkens 3 vaste en 200 nieuwe willekeurige seeds moeten beide identieke publieke ML-KEM-768- en ML-KEM-1024-sleutels, ciphertexts en gedeelde geheimen geven, elkaars ciphertexts openen, en het eens zijn over het resultaat van de impliciete weigering van FIPS 203 bij een gewijzigde ciphertext; en identieke publieke ML-DSA-87-sleutels en handtekeningen uit dezelfde seed en willekeur geven, waarbij elk de handtekeningen van de ander accepteert en RustCrypto ze weigert voor een ander bericht. libcrux moet ook, als het de nieuwe sleutels van de identiteit zelfstandig afleidt, dezelfde sleutels krijgen.

### 11.3 Bevroren testbestanden, vastgelegd met hun hash

Elk eerder formaat dat de app nog leest, heeft bevroren testbestanden die één keer door een generator zijn gemaakt en nooit opnieuw worden gegenereerd: pakketten van engine 1 en engine 2, identiteitsblobs, herstelwoorden, contactenopslagen, instellingenbestanden en een v1-kaart. v3 voegt bevroren pakketten toe (een notitie, een bestand met één ontvanger met een oude kaart, een map die twee chunks beslaat), een v2-kaart, een v2-identiteitsblob en een pakket dat is verzegeld voor de v2-kaart van een tweede persoon, en, voor de oplossing van de sleutels uit hoofdstuk 8, een v2-kaart die met de nieuwe sleutels is gemaakt, pakketten (engine 2 en v3) die voor de nieuwe sleutels zijn verzegeld, en de verwachte nieuwe sleutels en DID’s van de testidentiteiten. De SHA-256 van elk bevroren bestand is vastgelegd, en de tests mislukken als een bestand niet is vastgelegd of is gewijzigd. Elke latere versie moet ze allemaal blijven openen.

### 11.4 Wijzigingstests

Elk van deze wordt geweigerd, en er wordt niets bewaard: een pakket dat is afgekapt op elke chunkgrens, binnen een chunk, bij de trailer en één byte te kort; één byte na de trailer; elke andere waarde van de flag van elke chunk; één gewijzigde byte in de salt, een vak, de commitment, de metadata, de lengte, ciphertext en tag van een chunk, en de trailer; een onbekende suite; speciaal geconstrueerde lengtes; een aantal vakken dat geen opgevuld aantal is; een ontvanger die de inhoud opnieuw opbouwt onder de handtekeningen van de ondertekenaar; een pakket met twee sleutels; een vak dat naar een ander bestand is verplaatst; een vervalste X25519-sleutel van lage orde; een gewijzigde sleutel van de ontvanger.

### 11.5 Tests van formaat en heen-en-terug

De opbouw wordt byte voor byte gecontroleerd, met de opvulregels, de dummyvakken, de eerlijkheid van het schudden, dat twee verzegelingen van hetzelfde bestand niets gemeen hebben behalve de opbouw, en dat pakketten alleen voor hun afzender en ontvangers opengaan.

### 11.6 Lektests

Van de opgeslagen bytes van een v3-pakket (header, vakken, commitment, trailer), een v2-kaart en een v2-identiteitsblob wordt gecontroleerd dat ze geen reeks van 8 bytes gemeen hebben met een geheim: voor het hele pakket de pakketsleutel, de drie subsleutels die eruit worden gemaakt, de seed van de afzender en de Ed25519-, ML-DSA-87-, ML-KEM-768- en ML-KEM-1024-geheimen die eruit worden gemaakt, en de seed en de ML-KEM-geheimen van de ontvanger; voor de v2-kaart de seed en de Ed25519-, ML-DSA-87- en ML-KEM-1024-geheimen ervan; voor de identiteitsblob de seed en de sleutel die uit het wachtwoord wordt gemaakt.

### 11.7 Reviews

Elk deel van het werk is beoordeeld door een AI-reviewer die het werk niet had gezien, en elk probleem dat die reviews vonden, is opgelost of aan de ontwikkelaar voorgelegd voordat het werk werd samengevoegd. Vóór de release heeft een nieuwe AI-reviewer de hele release beoordeeld, met een tweede ronde die de lees- en schrijfcode voor v3-bestanden volledig heeft gelezen, en heeft een verdere AI-review gezocht naar alles wat de laatste wijzigingen vóór de release kapot hadden gemaakt. Dit zijn interne reviews, uitgevoerd door AI-reviewers, geen externe audit: er heeft nog geen audit door menselijke cryptografen plaatsgevonden.

### 11.8 Volledige controles

De volledige controles zijn voor 3.0.0 geslaagd op de Mac, samen met de Android-tests. Op Windows draaien dezelfde tests in de releasebuild voordat de Windows-app wordt gemaakt.

<details class="checked">
<summary>Hoe dit wordt getest</summary>

De tests die hier worden beschreven, worden bij de code van de app bewaard. De tests die een wijziging dekken, draaien met die wijziging, en de volledige set draait vóór de release op de platforms die in paragraaf 9.5 staan. De bevroren testbestanden zijn vastgelegd met hun hash, dus een gewijzigd of opnieuw gegenereerd bestand laat de tests mislukken.

</details>

---

## 12. Compatibiliteit met oudere formaten

**Kort gezegd.** Elk `.vlt2`-bestand, en elke identiteit, elk herstelwoord en elk contact dat met een eerdere versie is gemaakt, blijft werken, zonder nieuwe stap. De ene zichtbare wijziging: de DID en de contactcode van elke identiteit veranderen één keer (paragraaf 2.3), dus contacten hebben de nieuwe kaart nodig zodat bestanden de naam van de afzender kunnen tonen. Oude bestanden worden nooit gewijzigd. Nieuwe bestanden gaan niet open in oudere versies van de app, die een fout tonen (in 2.0.0 ‘Kan niet worden voltooid’) en niets wijzigen; bijwerken naar v3 is genoeg, zodra v3 beschikbaar is in de app-store van de persoon.

### 12.1 Wat blijft werken

| Wat een persoon heeft | Na v3 |
|---|---|
| Pakketten van vóór v3 (engine 1 en engine 2; ze eindigen op `.vlt2`, net als v3-bestanden) | Gaan open zoals voorheen, voorgoed. Getoond als ‘Afzender niet getoond’, met ‘Dit bestand is gemaakt met een oudere versie van Doughnut Forge en vermeldt daarom niet wie het heeft verzonden.’, ook als ze van een contact of van de persoon zelf komen. |
| Identiteitsblob v1 | Wordt ontgrendeld zoals voorheen; bij de volgende ontgrendeling opnieuw verpakt als v2, gebonden aan de nieuwe DID, zonder nieuwe stap |
| 24 herstelwoorden | Ongewijzigd; herstellen geeft dezelfde seed, de nieuwe DID en elke sleutel |
| De eigen DID, contactkaart en contactcode van de persoon | Veranderen één keer, bij de eerste ontgrendeling in v3 (paragraaf 2.3). Bestanden die voor de oude kaart zijn verzegeld, gaan nog steeds open. Contacten met de oude kaart hebben de nieuwe nodig voordat bestanden van de persoon de naam van de persoon kunnen tonen |
| Contactenopslag | Gaat open zoals voorheen; alleen nieuwe optionele velden |
| v1-contactkaarten | Worden geïmporteerd zoals voorheen; bestanden van die contacten worden getoond als van een onbekende afzender tot ze een v2-kaart delen |
| Opgeslagen contacten | Bewaard, en er kan nog steeds naar worden verzonden (een ML-KEM-768-vak, verzegeld voor de oude DID). Een v2-kaart met een nieuwe DID kiezen in ‘Contactkaart bijwerken’ vervangt het contact, met behoud van de naam; vergelijk de contactcode ervan. |
| Instellingen voor vingerafdruk, gezicht, Face ID en Touch ID | Ongewijzigd |

### 12.2 Wat er gebeurt bij opslaan

De app herschrijft nooit een bestaand pakket. Elk pakket dat de app vanaf v3 maakt, is een v3-pakket, ook wanneer een persoon een oud bestand opent en het opnieuw versleutelt. Oude bestanden op de schijf worden nooit gewijzigd.

### 12.3 Oudere apps en nieuwe bestanden

- Een oudere app kan v3-pakketten of een v2-identiteitsblob niet openen, en weigert een v2-kaart als niet-ondersteunde versie (gecontroleerd in de code van de productierelease; de voorwaartse controle test geen kaarten). Er wordt niets geschreven en er gaat niets verloren.
- De vier uitgebrachte versies die zijn gecontroleerd, 2.0.0 (de productierelease), 0.4.44, 0.4.42 en 0.4.41, weigeren elk een v3-pakket en schrijven niets. (Gecontroleerd door de engine van elke versie op de Mac uit te voeren op elk bevroren v3-pakket: elke versie faalt met een fout die de niet-ondersteunde engine noemt, en schrijft niets in de doelmap of naast het bestand.) Vanaf deze release wordt een bestand van een nog nieuwere versie gemeld als ‘Gemaakt met een nieuwere versie’.
- Een v2-identiteitsblob in een oudere app (alleen mogelijk door op een testmachine terug te gaan naar een oudere versie) faalt als een verkeerd wachtwoord; de herstelwoorden brengen de identiteit nog steeds terug.
- v3 komt in elke app-store afzonderlijk, zodra die store hem beschikbaar maakt. Tot v3 de store van een persoon bereikt, kan de app van die persoon geen v3-bestanden openen, zoals hierboven beschreven, en gaat er niets verloren; na het bijwerken gaan dezelfde bestanden open.

<details class="checked">
<summary>Hoe dit wordt getest</summary>

Bevroren bestanden uit elk eerder formaat dat nog wordt gelezen (pakketten van engine 1 en engine 2, identiteitsblobs van versie 1, herstelwoorden, contactenopslagen, instellingenbestanden en een v1-kaart) worden ongewijzigd bewaard en door de tests van elke nieuwe versie geopend. Bestanden die door de code van de vorige release zijn gemaakt, worden ook bewaard en geopend, mappen inbegrepen. Tests controleren dat een pakket, kaart of identiteit van een nieuwere versie wordt gemeld als ‘Gemaakt met een nieuwere versie’, en dat een oudere app de naam van een identiteit van versie 2 leest en haar daarna niet kan ontgrendelen, zoals bij een verkeerd wachtwoord. De productierelease, 2.0.0, en drie eerdere, 0.4.44, 0.4.42 en 0.4.41, worden elk gecontroleerd op het weigeren van elk bevroren v3-testbestand met een fout die de niet-ondersteunde engine noemt, zonder iets te schrijven in de doelmap of naast het bestand, terwijl ze bestanden die door de huidige code zijn gemaakt in de formaten die ze kennen nog steeds openen.

</details>

---

## 13. Bibliotheken

**Kort gezegd.** Doughnut Forge gebruikt bekende opensourcebibliotheken voor elk algoritme en schrijft geen eigen cijfers. De manier waarop ze worden gecombineerd (hoofdstukken 4 tot en met 6) is eigen code van de app.

Uit de vergrendelde lijst met bibliotheekversies van de app voor de release 3.0.0.

| Doel | Bibliotheek | Versie |
|---|---|---|
| AES-256-GCM | aes-gcm (RustCrypto) | 0.10.3 |
| Argon2id | argon2 (RustCrypto) | 0.5.3 |
| ML-KEM-768 en ML-KEM-1024 | ml-kem (RustCrypto) | 0.3.2 |
| ML-DSA-87 | ml-dsa (RustCrypto) | 0.1.2 |
| X25519 | x25519-dalek | 2.0.1 |
| Ed25519 | ed25519-dalek | 2.2.0 |
| Curve25519 | curve25519-dalek | 4.1.3 |
| HKDF | hkdf (RustCrypto) | 0.12.4 |
| SHA-256 en SHA-512 | sha2 (RustCrypto) | 0.10.9 |
| Vergelijken in constante tijd | subtle | 2.6.1 |
| Willekeurbron van het besturingssysteem | getrandom | 0.2.17 (de eigen willekeurmodule van de app; andere bibliotheken brengen ook 0.3.4 en 0.4.3 in de build) |
| Herstelwoorden | bip39 | 2.2.2 |
| Geheimen in het geheugen | secrets (libsodium) | 1.3.0 |
| Geheimen uit het geheugen wissen | zeroize | 1.9.0 |
| Compressie | zstd | 0.13.4 |
| Alleen voor de vergelijking in tests, nooit in de app | libcrux-ml-kem, libcrux-ml-dsa | 0.0.11 |

<details class="checked">
<summary>Hoe dit wordt getest</summary>

De versies hierboven zijn gelezen uit de vergrendelde lijst met bibliotheken van de app, die de precieze versie van elke bibliotheek in elke build vastlegt. Een geautomatiseerde test controleert dat de compressiebibliotheken op of boven de versies blijven die hun gepubliceerde beveiligingsadviezen oplossen. De post-kwantumbibliotheken worden gecontroleerd tegen de testgegevens van NIST en libcrux, zoals beschreven in hoofdstuk 11.

</details>

---

## Woordenlijst

- **AES-256-GCM.** Een veelgebruikt cijfer dat gegevens versleutelt en een tag van 16 bytes toevoegt, zodat elke wijziging in de versleutelde gegevens het openen laat mislukken. ‘256’ is de sleutellengte in bits.
- **Argon2id.** Een functie die wachtwoorden uitrekt, zodat elke wachtwoordgok een vaste hoeveelheid tijd en geheugen kost.
- **Associated data (AAD).** Extra gegevens die niet worden versleuteld maar wel aan een versleuteld bericht zijn gebonden, zodat het openen van het bericht mislukt als ze worden gewijzigd.
- **BIP-39.** Een gepubliceerde standaard om een geheim als een lijst woorden te schrijven.
- **Contactkaart.** Een klein bestand (`.vltc2`) met de naam en de publieke sleutels van een persoon, dat die persoon deelt zodat anderen bestanden naar hem of haar kunnen sturen.
- **Contactcode.** 16 tekens die worden gemaakt uit de DID van een identiteit en, bij een nieuwe kaart, de twee signeersleutels ervan. Twee mensen vergelijken de code persoonlijk of tijdens een gesprek, om zeker te zijn dat een kaart de juiste is.
- **DEK, pakketsleutel.** De willekeurige sleutel die één bestand beschermt. Hij wordt apart vergrendeld voor elke persoon voor wie het bestand bedoeld is.
- **DID.** Decentralised identifier (gedecentraliseerde identificatie): de publieke naam van een identiteit, die de publieke X25519- en ML-KEM-768-sleutels ervan noemt.
- **Ed25519.** Een veelgebruikt klassiek handtekeningschema.
- **Efemere sleutel.** Een sleutel die nieuw wordt gemaakt voor één gebruik en daarna wordt weggegooid.
- **Hash (SHA-256, SHA-512).** Een functie die van elke invoer een korte vingerafdruk met een vaste lengte maakt; als er één byte van de invoer verandert, verandert de vingerafdruk volledig.
- **HKDF.** Een standaardfunctie die van één geheim meerdere onafhankelijke sleutels maakt, elk gebonden aan een eigen label.
- **Hybride.** Een klassieke methode en een post-kwantummethode samen, zodat een aanvaller beide moet kraken. Hoofdstuk 8 geeft één grens, voor identiteiten waarvan de DID van vóór v3 is gedeeld.
- **Sleutelcommitment.** Een waarde die in een bestand wordt bewaard en het aan precies één sleutel bindt, zodat één bestand niet zo kan worden gemaakt dat het voor verschillende mensen anders opengaat.
- **Sleutelvak.** Het deel van de header van een bestand dat de sleutel van het bestand bevat, vergrendeld voor één persoon.
- **ML-DSA-87.** Het post-kwantumhandtekeningschema dat NIST in FIPS 204 heeft gestandaardiseerd, in de sterkste instelling.
- **ML-KEM-768, ML-KEM-1024.** De post-kwantumsleuteluitwisseling die NIST in FIPS 203 heeft gestandaardiseerd. 1024 is de sterkste instelling.
- **NIST.** Het Amerikaanse National Institute of Standards and Technology, dat de post-kwantumstandaarden publiceert die hier worden gebruikt.
- **Nonce.** Een ‘number used once’: een waarde die onder dezelfde sleutel nooit mag terugkomen.
- **Post-kwantum.** Ontworpen om bestand te zijn tegen aanvallen van toekomstige kwantumcomputers.
- **Herstelwoorden.** De 24 woorden die de seed zijn, opgeschreven.
- **Salt.** Een willekeurige waarde die wordt bijgemengd wanneer een sleutel wordt gemaakt, zodat hetzelfde wachtwoord of geheim elke keer een andere sleutel geeft.
- **Seed.** Het ene geheim van 32 bytes waaruit elke sleutel van een identiteit wordt gemaakt.
- **Side channel.** Informatie die weglekt uit de manier waarop een apparaat werkt (timing, stroomverbruik, geheugen), in plaats van uit wat het als uitvoer geeft.
- **Handtekening.** Een waarde die met een privésleutel wordt gemaakt en die iedereen met de bijbehorende publieke sleutel kan controleren, en die laat zien dat de ondertekende gegevens niet zijn veranderd sinds ze zijn ondertekend.
- **X25519.** Een veelgebruikte klassieke sleuteluitwisseling op basis van elliptische krommen.
- **Zstandard.** Een compressiemethode, die vóór het versleutelen wordt gebruikt om bestanden kleiner te maken.
