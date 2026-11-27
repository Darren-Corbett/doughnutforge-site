---
title: Doughnut Forges vitbok om säkerhet
description: Hur Doughnut Forge skyddar filer, nycklar och identiteter, först med enkla ord och sedan i full teknisk detalj, med hur varje del kontrolleras.
lead: Hur Doughnut Forge skyddar filer, nycklar och identiteter. Varje avsnitt börjar med enkla ord och ger sedan alla detaljer.
pdf: Ladda ner vitboken (PDF)
lang: sv
reference: Det här är en översättning. Den engelska versionen är referensen.
---

## Översikt

**Vad Doughnut Forge skyddar.** Doughnut Forge krypterar filer, mappar och anteckningar så att bara de personer de är avsedda för kan öppna dem. Appen finns för Android, iPhone och iPad, Mac och Windows. Den har inga servrar, inga konton och ingen molnlagring. Nycklar skapas på enheten, filer krypteras på enheten och ingenting lämnar enheten om inte personen delar det.

**Hur.** Varje person har en identitet: en hemlighet av 32 slumpmässiga byte, nedskriven som 24 återställningsord. Alla personens nycklar skapas ur den. När en fil krypteras låses den med en ny nyckel som bara hör till filen, och den nyckeln låses sedan separat för varje person som får öppna filen. Varje sådant lås använder två metoder samtidigt: en klassisk metod som länge har haft förtroende, och en postkvantmetod som är utformad för att stå emot attacker från framtidens kvantdatorer. Postkvantmetoderna är NIST-standarder (NIST är USA:s National Institute of Standards and Technology). En angripare skulle behöva knäcka båda, med en begränsning: för en identitet vars publika namn (dess DID) från före v3 har delats skulle en framtida kvantdator ändå kunna återskapa varje nyckel (avsnitt 8, ”En svaghet som hittades och åtgärdades före lanseringen”). Varje ny fil signeras också två gånger av personen som skapade den, återigen med en klassisk metod och en postkvantmetod, och signaturerna täcker hela filen. På enheten förvaras identiteten låst under personens lösenord, som sträcks ut med en avsiktligt långsam och minneskrävande funktion så att det blir dyrt att gissa lösenord.

**Vad personen ser.** En fil i det nya formatet som har ändrats, kortats av, fått sina delar omkastade eller blandats med en annan fil öppnas inte, och ingenting från den sparas, utom när personen stoppar öppnandet av en mapp halvvägs: då sparas de filer som redan är klara (avsnitt 7.4).

På en Mac eller Windows-dator kan en tillfällig kopia av den del som redan har öppnats ligga kvar i mappen som filen öppnades till, om själva appen stoppas medan en fil öppnas (genom en krasch eller ett tvångsavslut), tills appen startar nästa gång. Appen antecknar varje sådan kopia innan den gör kopian och tar bort kopian vid nästa start; där den inte kan nå mappen talar den om för personen var kopian finns, efter upplåsning, vid varje start tills kopian är borta (avsnitt 4.8 och 8.2). På iPhone, iPad och Android öppnar appen filer i sin egen privata mapp, som den tömmer varje gång den startar.

Appen anger en kontakt som avsändare bara när filen är signerad med nycklarna på kontaktens nya kort. Annars visar den att avsändaren är okänd. Namnet är bara så tillförlitligt som kortet: jämför kontaktkoden.

**Vad den inte skyddar mot.**

- En enhet som redan är komprometterad (skadlig kod, eller någon som har kontroll över enheten medan appen är upplåst).
- Alla som har de 24 återställningsorden, eller lösenordet tillsammans med enheten; på iPhone och iPad med Face ID eller Touch ID påslaget även alla som har enheten och dess lösenkod.
- Vad mottagarna gör med en fil när de har öppnat den. Mottagare kan också visa andra vem som signerade en fil.
- Det som syns utanför en fil: dess storlek, dess namn på disken, dess datum, var den förvaras och hur den skickas.
- Ett förlorat lösenord när även återställningsorden är förlorade. Det finns ingen server och ingen annan väg tillbaka.
- En framtida kvantdator, för en identitet vars DID eller kontaktkort från före v3 har delats, för varje fil i ett äldre format (engine 1) vars huvud anger den DID:en, och för en fil som skickats till en kontakt som bara är känd genom ett gammalt kort, eftersom den filens nyckel är låst till kontaktens gamla DID (avsnitt 3.2). Nya återställningsord (en ny identitet) är den enda lösningen för en exponerad identitet. Att uppdatera en kontakt med kontaktens nya kort hjälper inte: kontaktens gamla DID fanns på det gamla kortet, så kontaktens frö, och därmed kontaktens nya nycklar, förblir exponerat. Bara om kontakten skapar en ny identitet och delar dess kort skyddas senare filer (avsnitt 8).
- Alla som senare får tag i en identitets återställningsord eller frö. Det finns ingen framåtriktad sekretess (forward secrecy) och ingen återkallelse: filer förseglas till varje mottagares långlivade nycklar som skapas ur fröet (bara avsändarens sida av varje fack är ny), så den som senare får tag i de 24 återställningsorden eller fröet kan öppna varje inspelad fil som skickats till den identiteten. En läckt identitet kan inte återkallas eller bytas ut på annat sätt än genom att skapa en ny identitet, och gamla filer förblir läsbara under den gamla.
- Svagheter i algoritmerna som ingen har hittat ännu. Att använda två metoder samtidigt begränsar skadan om den ena knäcks (för identiteter som inte omfattas av begränsningen ovan); det kan inte utesluta brister i båda.

**Vad som är nytt i kryptoformat v3.** v3 är ett nytt filformat, ett nytt kontaktkort, en ny kontaktkod och ett nytt sätt att lagra identiteten under ett lösenord. Det lägger till ML-KEM-1024 och ML-DSA-87 (de starkaste inställningarna i NIST:s standarder ML-KEM och ML-DSA) i varje identitet, signerar hela filen med både en klassisk signatur och en postkvantsignatur, knyter varje del av en fil till varje annan del, visar bara ett ungefärligt intervall för hur många personer en fil är avsedd för och hur långt dess namn är (antalet mottagare som bara är kända genom ett gammalt kort syns fortfarande exakt), och lagrar identiteten med mycket starkare lösenordsinställningar. Det skapar också varje identitets X25519- och Ed25519-nycklar ur fröet genom egna etiketter, så varje identitets DID och kontaktkod ändras en gång (avsnitt 2.3). Varje `.vlt2`-fil som skapats av en tidigare version fortsätter att gå att öppna.

**Om den här vitboken.** Den beskriver Doughnut Forge 3.0.0, den version som inför kryptoformat v3. Doughnut Forge har inte genomgått någon extern säkerhetsrevision: ingen revision av mänskliga kryptografer har gjorts ännu. Granskningarna som beskrivs i avsnitt 11.7 utfördes av AI-granskare. Varje avsnitt börjar med en kort sammanfattning med enkla ord, ger sedan alla tekniska detaljer och slutar med ”Hur detta kontrolleras”: vad som testades, och hur. En ordlista finns i slutet. I den här vitboken betyder att öppna en fil det som appens Dekryptera gör.

---

## 1. Designprinciper

**Kortfattat.** Doughnut Forge arbetar helt på enheten, skapar varje nyckel ur en enda hemlighet och använder en sedan länge etablerad (”klassisk”) metod och en postkvantmetod tillsammans för varje ny fil och varje nytt kontaktkort. Appen är byggd av publicerade, välanvända standarder och avvisar varje fil, kort eller identitet vars uppbyggnad inte exakt stämmer med formatet.

1. **Offline, alltid.** Appen öppnar inga egna nätverksanslutningar: inget konto, ingen inloggning, ingen analys, inga kraschrapporter, inga uppdateringskontroller. (Apple, Google och Microsoft kan samla in kraschrapporter via operativsystemet när personen tillåter det i systemets egna inställningar; appen skickar ingenting själv. För att sådana rapporter ska kunna läsas följer namnen på appens egna funktioner med varje version för iPhone och iPad, och de går bara till Apple, tillsammans med uppladdningen. Mac-versionen av 3.0.0 innehåller dem inte.) Det finns ingen server som skulle kunna hålla nycklar, se vem som kommunicerar med vem eller tvingas lämna ut något. På iPhone, iPad och Android är Doughnut Forge gratis att ladda ned och använda, inklusive textkryptering och öppning av allt som skickas till dig. Att kryptera filer, foton och videor är ett engångsköp. Köpet hanteras helt av App Store eller Google Play: butikens egen app och operativsystemet kommunicerar med butiken. Appen frågar systemet om priset, om butikens köpruta och om köpet ägs; på Android bekräftar appen också köpet. På iPhone och iPad räknar appen bara köp som App Store har signerat och som StoreKit har kontrollerat på enheten. På Android kontrollerar appen varje köp på enheten mot Google Plays signatur, med appens publika nyckel från Google Play. Det sker innan filkryptering slås på eller köpet bekräftas för Google Play. Ett köp som inte klarar kontrollen räknas inte alls. På iPhone, iPad och Android förseglas det sparade köpet med en nyckel som förvaras i enhetens säkra lagring. Om förseglingen inte stämmer väntar filkryptering tills butiken bekräftar köpet. Textkryptering och öppning av allt som skickas till personen fungerar fortfarande. Apple eller Google ser att butikskontot köpte det, som vid alla köp; ingen av dem ser filer, nycklar, kontakter eller identiteter, och appen skickar ingenting till någon av dem. På iPhone och iPad räknas även App Stores kontrollerade uppgift om en första nedladdning före 3.0.0 som köpet. Filkryptering låses igen bara när butiken själv rapporterar att köpet har återbetalats eller inte längre ägs; när butiken inte går att nå ändras ingenting. Textkryptering och öppning av allt som skickas till personen låses aldrig. Mac och Windows är betalda appar, köpta en gång i sina egna butiker, utan köp i appen. Beläggen för detta skiljer sig mellan plattformarna. På varje plattform innehåller appens egen kod inga nätverksanrop och använder inget nätverksinsticksprogram, och appens innehållspolicy låter dess skärmar ansluta bara till appens egen kärna. På Android utelämnar releaseversionerna dessutom behörigheterna att använda internet och att visa nätverksanslutningar. Därför blockerar Android självt varje anslutning från appen, även från köpbiblioteket. På Mac, iPhone, iPad och Windows blockerar systemet inte anslutningar (Mac-appens sandlådeinställningar tillåter utgående anslutningar), så där vilar det på appens kod enbart.
2. **En identitet, ur en hemlighet.** En persons identitet är en enda slumpmässig hemlighet på 256 bitar, kallad fröet (seed). Varje privat nyckel skapas ur den, så de 24 återställningsorden ger tillbaka varje nyckel, på vilken enhet som helst.
3. **Hybrid som standard.** ”Hybrid” betyder två metoder som används tillsammans. Varje nyckelutbyte (steget som låter en mottagare, och bara den mottagaren, få fram en fils nyckel) använder en klassisk algoritm och en postkvantalgoritm tillsammans, och varje v3-signatur görs två gånger, en gång med vardera sorten. En angripare måste knäcka båda, utom för en identitet vars DID från före v3 har delats: avsnitt 8 beskriver den begränsningen.
4. **Standarddelar, inga nya primitiver.** En primitiv är en grundläggande kryptografisk byggsten, till exempel ett chiffer. Doughnut Forge använder AES-256-GCM, X25519, Ed25519, ML-KEM (FIPS 203), ML-DSA (FIPS 204), SHA-2, HKDF och Argon2id, från underhållna Rust-bibliotek med öppen källkod. Appen kombinerar dem; den uppfinner inga chiffer.
5. **En nyckel per uppgift.** Varje nyckel används för ett enda syfte och hålls åtskild från alla andra genom sin egen etikett i HKDF (en standardfunktion som gör om en hemlighet till flera oberoende nycklar).
6. **Avvisa, gissa inte.** Ett v3-paket, ett v2-kort eller en identitet vars uppbyggnad inte exakt stämmer med formatet avvisas. (Den förseglade metadatan och den lagrade identiteten är JSON: deras läsare kräver sina fält och bortser från alla andra; avsnitt 4.2 och 5.2.) Ingenting från en fil visas på skärmen, får ett namn eller sparas förrän varje kontroll har godkänts (avsnitt 4.8 anger undantagen).
7. **Filer som skapats med tidigare versioner går att öppna för alltid.** Varje format som appen har skrivit i en `.vlt2`-fil, v3 inräknad, förblir läsbart. Inget återställningsord ändras någonsin. v3 gör ett undantag för nycklar: X25519- och Ed25519-nycklarna, och med dem DID:en och kontaktkoden, ändras en gång för att åtgärda en svaghet (avsnitt 8); filer som är förseglade till de gamla nycklarna går fortfarande att öppna.
8. **Kärnan kontrollerar allt själv.** Appens kärna, skriven i Rust, litar inte på det som appens skärmar skickar: vid upplåsning läser den själv den lagrade identiteten, och den kontrollerar varje sökväg, nyckel och signatur. Vid fyra tillfällen sparar den en identitet som den själv har skapat: när en identitet skapas (efter kontrollen av återställningsorden, eller när personen hoppar över den), återställs, får ett nytt lösenord eller skrivs om vid upplåsning (avsnitt 5.3). Utöver att radera den när personen raderar identiteten (Radera identitet, vilket kärnan tillåter bara medan den identiteten är upplåst) är den enda andra ändring den sparar ett nytt namn för den lagrade identiteten. Namnet är den enda del av en lagrad identitet som kommer från skärmarna; kärnan kontrollerar det mot namnreglerna när en identitet skapas, återställs eller byter namn. Den sparar aldrig en identitet som skärmarna skickar och sparar aldrig över en annan lagrad identitet.

<details class="checked">
<summary>Hur detta kontrolleras</summary>

Automatiska tester läser Android-appens inställningar för att kontrollera att releaseversioner utelämnar behörigheterna att använda internet och att visa nätverksanslutningar. Köpbiblioteket skulle lägga till båda. Appens innehållspolicy, som anges i dess konfiguration, låter dess skärmar ansluta bara till appens egen kärna; inget automatiskt test läser den. Automatiska tester kontrollerar att upplåsningskommandona inte tar emot någon identitet från skärmarna utan i stället läser den lagrade. Andra tester kontrollerar att inget kommando sparar en identitet som skärmarna har skickat, att skapandet sparar exakt den identitet som kärnan skapade, och först efter kontrollen av återställningsorden eller efter att personen har valt att hoppa över den, att en återställning över en annan lagrad identitet avvisas och inte öppnar något, och att skapande och återställning avvisar ett namn som appens namnregler avvisar (blanksteg, tabbar och radbrytningar i början och slutet räknas inte: fler än 64 tecken, inget synligt, eller ett styrtecken eller riktningstecken) innan någon nyckel skapas eller något återställningsord används. Automatiska tester kontrollerar att filkryptering avvisas i appens kärna medan den är låst, vad skärmarna än skickar, att text aldrig låses och att Mac och Windows aldrig låses. På iPhone och iPad kontrollerar tester att en kontrollerad uppgift i App Store om en första nedladdning före 3.0.0 räknas som köpet. Tester kontrollerar också att filkryptering låses igen bara vid butikens eget tydliga svar (på Android bara när Google Play svarar och köpet inte finns med i listan; aldrig vid ett fel, offline eller vid ett otydligt svar), och att ett köp bekräftas först när Google Play rapporterar det som betalt. Andra tester kontrollerar att det sparade köpet och dess förseglade kopia alltid skrivs tillsammans. En nyckel som tillfälligt inte går att läsa låser aldrig något. Om nyckeln saknas eller det sparade köpet har ändrats utanför appen väntar filkryptering på butikens svar. Andra tester kontrollerar att varje Android-köp kontrolleras mot Google Plays signatur innan det räknas eller bekräftas. Ett köp som inte klarar kontrollen slår aldrig på filkryptering och slår heller aldrig av den igen. På iPhone och iPad är kontrollen StoreKits egen; testerna täcker hur appens kärna tillämpar dess svar, inte Swift-koden som läser det. Var och en av de andra principerna kontrolleras i avsnittet som beskriver den.

</details>

---

## 2. Nycklar ur återställningsorden

**Kortfattat.** En persons identitet är en enda hemlighet av 32 slumpmässiga byte. De 24 återställningsorden är samma hemlighet skriven som ord, så de ger tillbaka varje nyckel. v3 lägger till två nya nycklar som skapas ur samma hemlighet och skapar nu de två klassiska nycklarna ur den genom egna etiketter i stället för att använda själva hemligheten som nyckel. Ingen behöver göra en ny säkerhetskopia. Identitetens publika namn (dess DID) och dess kontaktkod ändras en gång, i v3.

### 2.1 Fröet

En identitet är ett frö på 32 byte som hämtas från operativsystemets säkra slumpkälla när identiteten skapas. De 24 återställningsorden är det fröet skrivet med den engelska ordlistan i BIP-39 (en publicerad standardlista med 2 048 ord): orden kodar själva fröet, med BIP-39:s kontrollsumma, så en återställning från orden ger tillbaka exakt samma 32 byte.

Fröet lagras aldrig i klartext. På enheten finns det bara inuti identitetsbloben, förseglat under personens lösenord (avsnitt 5). Medan appen är upplåst hålls det i låst, skyddat minne (som tillhandahålls av biblioteket libsodium) och raderas när appen låses.

### 2.2 Vad som skapas ur fröet

<figure class="diagram">
<svg viewBox="0 0 810 515" role="img" aria-labelledby="keys-title">
<title id="keys-title">Varje nyckel skapas ur fröet, och fröet är de 24 återställningsorden</title>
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
<text x="110" y="35" text-anchor="middle">24 återställningsord</text>
<text x="122" y="80" font-size="12" fill="#64748b">BIP-39: samma 32 byte</text>
<text x="110" y="125" text-anchor="middle">Frö (32 byte)</text>
<text x="122" y="170" font-size="12" fill="#64748b">HKDF, etikett: doughnut-forge v3 x25519 secret</text>
<text x="480" y="181">X25519-nyckelpar (ändrat i v3)</text>
<text x="122" y="214" font-size="12" fill="#64748b">HKDF, etikett: doughnut-forge v3 ed25519 seed</text>
<text x="480" y="225">Ed25519-signeringsnyckel (ändrad i v3)</text>
<text x="122" y="258" font-size="12" fill="#64748b">HKDF, etikett: doughnut-forge ml-kem-768 seed</text>
<text x="480" y="269">ML-KEM-768-nyckelpar</text>
<text x="122" y="302" font-size="12" fill="#64748b">HKDF, etikett: doughnut-forge v3 ml-kem-1024 seed</text>
<text x="480" y="313">ML-KEM-1024-nyckelpar (nytt i v3)</text>
<text x="122" y="346" font-size="12" fill="#64748b">HKDF, etikett: doughnut-forge v3 ml-dsa-87 seed</text>
<text x="480" y="357">ML-DSA-87-nyckelpar (nytt i v3)</text>
<text x="122" y="390" font-size="12" fill="#64748b">HKDF, etikett: doughnut-forge contact-store v1</text>
<text x="480" y="401">Kontaktlagrets nyckel</text>
<text x="122" y="434" font-size="12" fill="#64748b">HKDF, etikett: doughnut-forge contact-store id v1</text>
<text x="480" y="445">Kontaktlagrets filnamn</text>
<text x="480" y="491">DID (identitetens publika namn)</text>
</g></svg>
</figure>

| Nyckel | Hur den skapas | Sedan | Ändras i v3? |
|---|---|---|---|
| **X25519-nyckelpar** | HKDF-SHA256 (inget salt, fröet, etiketten `doughnut-forge v3 x25519 secret`) till 32 byte, som används som X25519-hemlighet (X25519-biblioteket klampar den, som RFC 7748 anger). Före v3: själva fröet var X25519-hemligheten | **v3** | Ändrad |
| **Ed25519-signeringsnyckel** | HKDF-SHA256 (inget salt, fröet, etiketten `doughnut-forge v3 ed25519 seed`) till 32 byte, som används som Ed25519-hemlig nyckel (RFC 8032). Före v3: själva fröet var den hemliga Ed25519-nyckeln | **v3** | Ändrad |
| ML-KEM-768-nyckelpar | HKDF-SHA256 (inget salt, fröet, etiketten `doughnut-forge ml-kem-768 seed`) till 64 byte, som används som FIPS 203-frö (d, sedan z) | första versionen | Nej |
| DID | `did:forge:z` + base58 (Bitcoin-alfabetet) av de 1 218 byten (0x12 0x01, publik X25519-nyckel, publik ML-KEM-768-nyckel) | första versionen | Samma uppbyggnad; ändrad en gång i v3, eftersom dess publika X25519-nyckel är den nya |
| Kontaktlagrets nyckel | HKDF-SHA256 (inget salt, fröet, etiketten `doughnut-forge contact-store v1`) till 32 byte | 0.4.x | Nej |
| Kontaktlagrets filnamn | 8 byte av HKDF-SHA256 (inget salt, fröet, etiketten `doughnut-forge contact-store id v1`) | 0.4.x | Nej |
| **ML-KEM-1024-nyckelpar** | HKDF-SHA256 (inget salt, fröet, etiketten `doughnut-forge v3 ml-kem-1024 seed`) till 64 byte, som används som FIPS 203-frö (d, sedan z) | **v3** | Ny |
| **ML-DSA-87-nyckelpar** | HKDF-SHA256 (inget salt, fröet, etiketten `doughnut-forge v3 ml-dsa-87 seed`) till 32 byte, som används som FIPS 204-frö (ξ) | **v3** | Ny |

En DID (decentraliserad identifierare) är identitetens publika namn: en sträng som vem som helst kan ha och som anger två av personens publika nycklar (X25519 och ML-KEM-768). Ett nyckelpar är en privat nyckel, som hålls hemlig, och dess publika nyckel, som kan delas.

### 2.3 Vad det betyder

- **Vad som är kvar.** ML-KEM-768-nyckeln, kontaktlagrets nyckel och kontaktlagrets filnamn är byte för byte det som varje släppt version som har dem skapar.
- **Ingen nyckel som v3 publicerar eller använder för nya filer är själva fröet.** Före v3 var själva fröet X25519-hemligheten och den hemliga Ed25519-nyckeln. I v3 skapas varje nyckel ur fröet genom HKDF med en egen etikett. Avsnitt 8 förklarar varför (”En svaghet som hittades och åtgärdades före lanseringen”).
- **Ingen gör en ny säkerhetskopia.** De nya X25519-, Ed25519-, ML-KEM-1024- och ML-DSA-87-nycklarna kommer från samma frö genom egna etiketter, så de återställningsord som personer redan har återställer dem.
- **De nya etiketterna används en gång.** Varje ny etikett förekommer exakt en gång i appen och skiljer sig från varje annan etikett.
- **Fastlagt för alltid.** De fyra nya etiketterna, frö-formen på 64 byte för ML-KEM och frö-formen på 32 byte för ML-DSA kan inte ändras när v3 väl har släppts, eftersom en ändring skulle ändra varje identitets nycklar.
- **DID:ar och kontaktkoder ändras en gång.** En DID anger fortfarande bara en publik X25519-nyckel och den publika ML-KEM-768-nyckeln, med samma uppbyggnad. I v3 är dess publika X25519-nyckel den nya, skapad genom HKDF, och dess ML-KEM-768-nyckel är oförändrad, så varje identitets DID, och med den dess kontaktkod, ändras en gång, i v3. Vid den första upplåsningen i v3 skrivs den lagrade identiteten om så att den anger den nya DID:en (avsnitt 5.3). ML-KEM-1024- och ML-DSA-87-nycklarna följer med på v2-kontaktkortet (avsnitt 6), inte i DID:en.
- **Gamla filer går fortfarande att öppna.** Filer som skapats före v3 förseglades till den gamla X25519-nyckeln. Appen skapar fortfarande den gamla nyckeln ur fröet (själva fröet, använt som X25519-hemlighet), bara i minnet, för att öppna filer som är förseglade till den (filer som skapats före v3, och nya filer från personer som fortfarande har det gamla kortet) och för att känna igen den gamla DID:en, och släpper den sedan. Den publiceras aldrig: den läggs aldrig i en DID, ett kontaktkort, en kontaktkod eller en fil, och appen vägrar att skapa ett kort eller en kontaktkod för den gamla DID:en.
- **Begränsningen.** En DID eller ett kort som delats före v3 kan inte kallas tillbaka. För en identitet vars gamla DID har delats tar åtgärden inte bort svagheten; det gör bara nya återställningsord (en ny identitet) (avsnitt 8).

<details class="checked">
<summary>Hur detta kontrolleras</summary>

Testidentiteter som skapats av tidigare versioner sparas som frysta filer, och automatiska tester kontrollerar att varje nyckel som inte har ändrats fortfarande är exakt densamma och att den gamla DID:en fortfarande känns igen som identitetens egen. De nya publika X25519- och Ed25519-nycklarna och den nya DID:en jämförs med värden som beräknats separat, av en generator som kör HKDF själv i stället för genom appens kod. Ytterligare tester kontrollerar att inget publicerat värde (DID:en, v2-kortet, nycklarna som kontaktkoden täcker, ett paket) delar någon följd av 8 byte med fröet, de nya hemligheterna eller de gamla publika nycklarna; att appens kod använder fröet direkt som nyckel i bara en modul, den som öppnar och känner igen det som skapats före v3; och de simulerar attacken som beskrivs i avsnitt 8: från en gammal DID hittar kandidatfröna det verkliga fröet, och från en ny DID gör inget av dem det. De två nya postkvantnycklarna är låsta till fasta förväntade värden. En andra, oberoende implementering av ML-KEM och ML-DSA (som bara används för tester, aldrig i appen) skapar de nya nycklarna ur samma frön på egen hand och måste få identiska nycklar. Ett test läser också appens kod för att kontrollera att varje ny etikett används exakt en gång och skiljer sig från varje annan etikett.

</details>

---

## 3. Algoritmer, och varför var och en valdes

**Kortfattat.** Filer låses med AES-256, det mest använda moderna chiffret. Nyckeln till varje fil skyddas två gånger, en gång med en metod som länge har haft förtroende och en gång med en nyare metod som är utformad för att stå emot framtidens kvantdatorer, och varje fil signeras på samma två sätt. Lösenord sträcks ut med en funktion som gör att varje gissning kostar tid och minne. De exakta namnen finns i tabellen nedan.

| Uppgift | Algoritm | Parametrar |
|---|---|---|
| Kryptering av innehåll, metadata, nyckelfack, trailern och identiteten | AES-256-GCM | 256-bitars nyckel, 96-bitars nonce, 128-bitars tagg |
| Nyckelutbyte till en mottagare | X25519 + ML-KEM-1024 (ML-KEM-768 för kontakter som är kända genom ett gammalt kort) | ML-KEM-1024: NIST-kategori 5 (ML-KEM-768: kategori 3); X25519 ungefär 128 bitar klassiskt |
| Signaturer på filer och kort | Ed25519 + ML-DSA-87, båda krävs | NIST-kategori 5 för ML-DSA-87 |
| Lösenord till nyckel | Argon2id | 256 MiB, 3 pass, 1 spår (nya identiteter, och varje identitet efter dess första upplåsning i 3.0.0) |
| Nyckelhärledning och etiketter | HKDF-SHA256 | RFC 5869 |
| Hashar | SHA-512 (huvudets hash, innehållets transkript), SHA-256 (inuti HKDF, fackbindningen, kontaktkoder) | |

NIST:s säkerhetskategorier går från 1 till 5; kategori 5 är den högsta, jämförbar i styrka med AES-256.

### 3.1 AES-256-GCM

AES-GCM är det mest implementerade chiffret av sitt slag, snabbt på varje plattform som appen körs på, och det kontrollerar sitt eget resultat: varje krypterat meddelande bär en tagg på 16 byte, och varje ändring av de krypterade byten eller av de extra data som är bundna till dem (associerade data) gör att dekrypteringen misslyckas. Nyckeln på 256 bitar ger en bred marginal, även mot en kvantdator som kör Grovers sökning, den bästa kända kvantattacken mot chiffer som AES.

AES-GCM har två kända svaga punkter, och v3 stänger båda genom sin design:

- **En upprepad nonce är förödande.** En nonce är ett ”nummer som används en gång”: ett värde som aldrig får upprepas under samma nyckel. I v3 krypterar varje nyckel som använder en fast nonce exakt ett meddelande (varje nyckelfack, metadatan och trailern); identitetsbloben använder en ny slumpmässig nonce och ett nytt salt vid varje inslagning; kontaktlagret använder en ny slumpmässig nonce på 96 bitar vid varje sparande under en långlivad nyckel, där risken för en upprepning är försumbar vid det antal sparanden en person gör; och segmentnyckeln använder en räknare på 64 bitar som vägrar att slå runt (avsnitt 4.6).
- **AES-GCM binder sig inte till sin nyckel.** En chiffertext kan byggas så att den dekrypteras under två olika nycklar. v3 lagrar ett åtagande för filens nyckel i huvudet, inuti den signerade delen, och läsaren kontrollerar det innan den litar på något som dekrypterats (avsnitt 4.5).

### 3.2 X25519 + ML-KEM-1024 (och ML-KEM-768)

Varje mottagares kopia av filens nyckel skyddas av två nyckelutbyten samtidigt: X25519 (Diffie-Hellman med elliptiska kurvor, väl studerat och brett använt) och ML-KEM (den gitterbaserade mekanismen för nyckelinkapsling som NIST standardiserade i FIPS 203). De två delade hemligheterna kombineras så att resultatet är utformat för att förbli hemligt så länge någon av dem förblir säker (avsnitt 4.4). X25519 skyddar mot en brist som hittas senare i en ung postkvantalgoritm; ML-KEM skyddar mot en framtida kvantdator som kan knäcka X25519. Sedan v3 gäller det eftersom den som knäcker en identitets X25519-nyckel bara får den nyckeln, som skapas ur fröet genom HKDF, inte själva fröet. Det gäller inte för en identitet vars DID från före v3 har delats, eller för engine 1-filer vars huvud anger den gamla DID:en: där skulle en kvantdator kunna få fram fröet, och med det ML-KEM-nycklarna (avsnitt 8, ”En svaghet som hittades och åtgärdades före lanseringen”).

v3 använder **ML-KEM-1024** (NIST-säkerhetskategori 5, den uppsättning som anges i den amerikanska NSA:s CNSA 2.0-svit) för varje identitet. **ML-KEM-768** (kategori 3) används fortfarande i ett enda fall: när man skickar till en kontakt som appen bara känner genom ett gammalt kort (v1), vars ML-KEM-1024-nyckel appen inte har. Den kontaktens ML-KEM-768-nyckel kommer från kontaktens DID. När kontakten delar ett v2-kort ersätter ”Uppdatera kontaktkort” den gamla kontakten med det, med kontaktens namn kvar, och filer som skickas till den kontakten använder sedan ML-KEM-1024. Om kortet i stället läggs till med ”Lägg till kontakt” som en separat kontakt ligger den gamla kontakten kvar, markerad med ”Gammalt kort: be om ett nytt”, och filer som skickas till den använder fortfarande den här sortens fack tills den tas bort. Ett fack av den här sorten har en egen begränsning: det är förseglat till X25519-nyckeln i kontaktens gamla DID, som är kontaktens frö använt direkt (avsnitt 8, ”En svaghet som hittades och åtgärdades före lanseringen”). En tillräckligt stor kvantdator, eller ett klassiskt genombrott mot Curve25519, skulle kunna få fram kontaktens frö ur den gamla DID:en och öppna facket, så för det facket ger hybriden inget skydd mot en sådan angripare, inte ens när avsändaren använder v3. Att uppdatera kontakten med kontaktens nya kort tar inte bort detta: kontaktens gamla DID fanns på det gamla kortet, så kontaktens frö, och därmed kontaktens nya nycklar, förblir exponerat. Bara om kontakten skapar en ny identitet (nya återställningsord) och delar dess kort tas det bort för senare filer.

### 3.3 Ed25519 + ML-DSA-87

Varje v3-fil och varje v2-kontaktkort bär två signaturer över samma meddelande: Ed25519 (RFC 8032) och ML-DSA-87 (FIPS 204, NIST-kategori 5, CNSA 2.0-uppsättningen). ML-DSA-87 används som ren ML-DSA (det externa gränssnittet i FIPS 204 med en kontextsträng), inte HashML-DSA. Båda måste godkännas; om någon av dem misslyckas avvisas filen eller kortet. En förfalskare måste därför knäcka både ett klassiskt schema och ett postkvantschema, med samma begränsning: för en identitet vars DID från före v3 har delats har en kvantdator som får fram fröet också båda signeringsnycklarna (avsnitt 8).

- Ed25519-signaturer kontrolleras i strikt läge, som avvisar signaturer skrivna i en form som inte är standard och publika nycklar av liten ordning (svaga nycklar som kan få en signatur att godkännas för mer än ett meddelande).
- ML-DSA-87 signerar och kontrollerar med en egen kontextsträng för varje användning (`doughnut-forge v3 package`, `doughnut-forge card v2`), så att en signatur som gjorts för ett syfte inte kan återanvändas för ett annat.

### 3.4 Garderad ML-DSA-signering

ML-DSA kan signera deterministiskt eller ”garderat” (hedged), då 32 nya slumpmässiga byte blandas in i varje signatur. v3 signerar alltid garderat, med slumpbyten hämtade från appens enda slumpkälla (avsnitt 10), aldrig från ett biblioteks egen generator. Garderad signering är standardvalet i FIPS 204 och gör fel- och sidokanalsattacker mot signeringen svårare. Ed25519-signering är deterministisk, så som RFC 8032 definierar den.

### 3.5 Argon2id

Lösenordet som skyddar identiteten sträcks ut med Argon2id (RFC 9106), den rekommenderade varianten av Argon2, den minneskrävande funktion som vann Password Hashing Competition. Minneskrävande betyder att varje lösenordsgissning behöver ett stort minnesblock, vilket begränsar hur mycket snabbare specialiserad hårdvara kan gissa. Nya identiteter, och varje identitet efter dess första upplåsning i 3.0.0, använder **256 MiB minne, 3 pass och 1 spår**, med ett nytt salt på 16 byte (ett slumpmässigt värde som gör varje lagrad identitets nyckel olika, även med samma lösenord) och ett resultat på 32 byte (avsnitt 5). Inställningen valdes för styrka framför hastighet och mättes på Mac, Android-emulatorn, en Pixel 6a och iOS-simulatorn (avsnitt 9.6).

### 3.6 SHA-256, SHA-512 och HKDF

En hashfunktion gör om vilken indata som helst till ett kort fingeravtryck med fast längd; om en enda byte i indatan ändras, ändras fingeravtrycket helt.

- **HKDF-SHA256** gör om en hemlighet till flera oberoende nycklar, var och en knuten till sin egen etikett. v3 använder den för de nya identitetsnycklarna, filens undernycklar, åtagandet och varje facks inslagningsnyckel.
- **SHA-512** hashar hela huvudet (`H_hdr`) och strömmen av krypterade segment (transkriptet `T`), och signaturerna täcker dessa hashar. Dess resultat på 64 byte ger en bred marginal mot kollisioner.
- **SHA-256** hashar mottagarens publika ML-KEM-nyckel och chiffertext inuti fackbindningen, och skapar kontaktkoder.

### 3.7 En kommentar om biblioteken

Postkvantkoden kommer från RustCrypto-biblioteken `ml-kem` och `ml-dsa`. Båda är unga: inget av dem har nått version 1.0 (`ml-kem` 0.3.x, `ml-dsa` 0.1.x). Därför kontrolleras båda mot NIST:s egna testdata och mot en andra, oberoende implementering (libcrux) på varje testplattform (avsnitt 11). libcrux används bara i tester och följer aldrig med i appen.

<details class="checked">
<summary>Hur detta kontrolleras</summary>

ML-KEM-768, ML-KEM-1024 och ML-DSA-87 kontrolleras mot NIST:s publicerade testdata: nyckelgenerering, inkapsling och avkapsling, signering och signaturkontroll måste alla ge NIST:s exakta svar. De korskontrolleras också mot libcrux, en andra, oberoende implementering: för 3 fasta och 200 nya slumpmässiga frön måste båda ge identiska nycklar, chiffertexter, delade hemligheter och signaturer, och var och en måste godta den andras resultat. Automatiska tester kontrollerar att en Ed25519-signatur som gjorts med en svag publik nyckel (av liten ordning), som en enkel kontroll skulle godta för vilket meddelande som helst, avvisas, att en ML-DSA-87-signatur som gjorts utan sin kontextsträng avvisas, och att två signaturer av samma meddelande skiljer sig åt (eftersom signeringen är garderad) medan båda godkänns.

</details>

---

## 4. Filformatet v3

**Kortfattat.** En v3-fil har fyra delar: en kort inledning, ett huvud som innehåller de låsta kopiorna av filens nyckel, det krypterade innehållet i bitar, och ett avslutande block med signaturerna. Varje del är knuten till varje annan del, så en bit kan inte ändras, flyttas, tas bort eller lånas från en annan fil utan att filen avvisas. Huvudet är utfyllt så att det bara visar ett ungefärligt intervall för hur många personer filen är avsedd för och hur långt dess namn är. Ett undantag: antalet mottagare som bara är kända genom ett gammalt kort syns exakt (avsnitt 4.3).

En v3-fil (kallad paket nedan) är en enda fil eller, för en anteckning, samma byte som text: standard-Base64 med utfyllnad (RFC 4648), på en egen rad mellan `-----BEGIN FORGE ENCLAVE-----` och `-----END FORGE ENCLAVE-----`. Nyttolasten inuti är filens råa byte, en mapp packad som ett tar-arkiv, eller en antecknings UTF-8-text (avsnitt 4.6). Den behåller magic-värdet `VLT2` (de fyra byte som anger filtypen) och filändelsen `.vlt2`, så filregistreringarna på varje plattform förblir som de är, och anger ”engine 3” i sin inledning.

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

Heltal är little-endian om de inte är markerade BE (big-endian). `||` betyder sammanfogat.

### 4.1 Del A: inledning (12 byte)

| Position | Storlek | Fält | Värde |
|---|---|---|---|
| 0 | 4 | magic | `VLT2` |
| 4 | 2 | engine | 3 |
| 6 | 2 | suite | 1 |
| 8 | 4 | header_len | längden på del B, högst 10 MiB |

**Suite 1** är: nyckelfack med X25519 + ML-KEM-1024 (kind 2) eller X25519 + ML-KEM-768 (kind 1), AES-256-GCM, HKDF-SHA256, en SHA-512-hash av huvudet och ett SHA-512-transkript, samt Ed25519- och ML-DSA-87-signaturer. Läsaren godtar bara suiter den känner till (i dag suite 1) och rapporterar varje annan som ”Skapat med en nyare version”, innan den prövar någon nyckel. En senare suite (till exempel ett reservnyckelutbyte) kan läggas till utan ytterligare en engine-version.

### 4.2 Del B: huvud

| Storlek | Fält | Anmärkningar |
|---|---|---|
| 32 | file_salt | nytt och slumpmässigt; saltet för varje HKDF nedan |
| 2 | slot_count | ett utfyllt antal (avsnitt 4.3), 4 till 1 024 |
| slot_count × 1 169 eller 1 649 | slots | blandade; se 4.4 |
| 32 | commitment | HKDF(paketnyckeln, file_salt, `doughnut-forge v3 commit`) |
| 4 | meta_len | längden på meta_ct (utfylld metadata + tagg på 16 byte) |
| meta_len | meta_ct | AES-256-GCM(K_meta, nonce av 12 nollbyte, utfylld metadata): chiffertext \|\| tagg på 16 byte |

Metadatan förseglas med hela del A och del B, till och med åtagandet, som associerade data, så ett ändrat salt, fack, antal eller åtagande gör att den inte går att öppna.

Själva metadatan är ett litet UTF-8-JSON-objekt med dessa fält:

| Fält | Värde |
|---|---|
| `real_name` | det ursprungliga namnet (sträng) |
| `original_extension` | dess filändelse (sträng), eller `null` |
| `mime_type` | en fast medietyp (sträng): `application/octet-stream` för en fil, `application/x-tar` för en mapp, `text/plain` för en anteckning |
| `lucide_icon` | ett ikonnamn (sträng) |
| `payload_type` | `"text"` (anteckning), `"file"` eller `"directory"` (mapp) |

Läsaren kräver dessa fält (`original_extension` får vara `null` eller utelämnas) och bortser från alla andra; nycklarnas ordning och blanksteg spelar ingen roll. Det finns inget lagrat ID: förlopps-ID:t som appen använder medan den arbetar är ett separat slumpvärde som bara hålls i minnet.

### 4.3 Utfyllnad: antal fack och metadata

Utan utfyllnad skulle huvudet visa hur många personer som kan öppna ett paket och ungefär hur långt filens namn är. v3 döljer båda bakom fasta steg.

**Antal fack.** Antalet fack avrundas uppåt till 4, 8, 16, 32 eller 64, sedan till nästa multipel av 64, högst 1 024. De extra facken är skenfack: kind 2-fack som förseglas av samma kod till ett engångsnyckelpar för ML-KEM-1024 och X25519 som skapats ur ny slump, och som var och ett slår in 32 slumpmässiga byte. De har samma storlek som riktiga kind 2-fack och är utformade för att se ut som dem. Skrivaren blandar sedan facken, riktiga och skenfack, med en Fisher-Yates-blandning som förkastar dragningar som skulle snedvrida den, så att varje ordning är lika sannolik och ett facks position inte säger något. Läsaren prövar facken i ordning tills ett öppnas; ett skenfack öppnas aldrig. Läsaren avvisar ett antal fack som inte är ett av de utfyllda antalen.

**Metadata.** Metadatans JSON följs av en byte 0x80 och nollbyte, upp till den minsta av 512, 1 024, 2 048, ... byte som räcker (högst 8 MiB). Läsaren avvisar all annan utfyllnad.

Vad utfyllnaden inte döljer: byten som anger facktyp står i klartext, och skenfacken är alltid kind 2, så antalet kind 1-fack visar exakt hur många mottagare som bara är kända genom ett gammalt kort (inte vilka). Se avsnitt 8.3.

### 4.4 Nyckelfack

Varje mottagare, och avsändaren, får ett fack som innehåller paketnyckeln (även kallad DEK, datakrypteringsnyckeln: 32 slumpmässiga byte) inslagen för just dem. En person som står med två gånger får ett fack.

| Storlek | Fält |
|---|---|
| 1 | kind: 1 = X25519 + ML-KEM-768; 2 = X25519 + ML-KEM-1024 |
| 32 | efemär publik X25519-nyckel (ny för varje fack) |
| 1 088 (kind 1) eller 1 568 (kind 2) | ML-KEM-chiffertext |
| 48 | inslagen paketnyckel: 32 byte + tagg på 16 byte |

Ett fack är 1 169 byte (kind 1) eller 1 649 byte (kind 2). Avsändarens eget fack är alltid kind 2. Kind 1 används bara för en kontakt som appen bara känner genom ett gammalt kort (v1) och förseglas till X25519- och ML-KEM-768-nycklarna i kontaktens gamla DID; mot en kvantdator, eller ett klassiskt genombrott mot Curve25519, hos någon som har den gamla DID:en ger det inget skydd (avsnitt 3.2). ”Efemär” betyder skapad ny för just den här användningen och sedan kastad.

**Kombineraren.** För varje fack:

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

`kind` är en enda byte i både info och AAD. `"VLT2" || engine || suite` i AAD är samma 8 byte som inleder inledningen (avsnitt 4.1).

- Designen är förebildad på X-Wing och IETF:s generiska hybridkombinerare, utan att vara någon av dem (dess egen kombinerare är HKDF-SHA256, så deras bevis kan inte överföras direkt): inslagningsnyckeln beror på båda delade hemligheterna och är bunden till båda publika X25519-nycklarna, den publika ML-KEM-nyckeln och dess chiffertext, så den är utformad för att förbli hemlig om antingen X25519 eller ML-KEM förblir säker.
- Ett X25519-resultat som bara består av nollor (låg ordning) avvisas, vid försegling och vid öppning.
- Mottagarens publika ML-KEM-nyckel måste klara indatakontrollen i FIPS 203 innan något förseglas till den.
- En fast nolla som nonce är säker här eftersom varje inslagningsnyckel krypterar exakt ett meddelande.
- Filsaltet i HKDF och i associerade data binder facket till det här paketet: ett fack som kopierats till ett annat paket öppnas inte.

### 4.5 Paketnycklar och nyckelåtagandet

Paketnyckeln själv krypterar aldrig något. Fyra värden skapas ur den, vart och ett med HKDF-SHA256 (salt = file_salt, indata = paketnyckeln) och en egen etikett:

| Etikett | Storlek | Användning |
|---|---|---|
| `doughnut-forge v3 commit` | 32 | nyckelåtagandet, lagrat i huvudet |
| `doughnut-forge v3 meta` | 32 | K_meta: förseglar metadatan (ett meddelande, nolla som nonce) |
| `doughnut-forge v3 chunk` | 32 | K_chunk: förseglar varje segment (räknare som nonce) |
| `doughnut-forge v3 trailer` | 32 | K_trailer: förseglar signerarblocket (ett meddelande, nolla som nonce) |

**Varför ett åtagande.** En avsändare skulle annars kunna bygga ett paket vars fack ger olika mottagare olika paketnycklar, så att var och en ser olika innehåll under samma signaturer. Läsaren jämför det lagrade åtagandet med det som den beräknar ur nyckeln den öppnade, i konstant tid (det tar lika lång tid oavsett vilka byten är, så tidsåtgången avslöjar ingenting), innan den öppnar något annat; om de inte stämmer avvisas paketet. Åtagandet ligger inuti det hashade och signerade huvudet.

Bortsett från de låsta kopiorna av paketnyckeln i nyckelfacken är åtagandet det enda värdet i huvudet som beräknas direkt ur paketnyckeln. Det är säkert att lagra: HKDF är envägs, dess etikett håller det åtskilt från varje nyckel som skapas ur samma paketnyckel, och paketnyckeln är ny för varje paket. Ett test kontrollerar att de lagrade byten inte delar någon följd av 8 byte med paketnyckeln eller någon av de tre undernycklar som skapas ur den (avsnitt 11.6).

### 4.6 Del C: segment

Nyttolasten är en fils råa byte; en mapp packad som ett tar-arkiv (GNU-format) med varje fils relativa sökväg, storlek, senaste ändringstid och behörigheter, och på Mac, iPhone, iPad och Android dess numeriska användar- och grupp-ID (noll på Windows); eller en antecknings UTF-8-text. Den komprimeras med Zstandard (läsaren godtar varje giltig Zstandard-ström; skrivaren använder nivå −3, flertrådat) och delas sedan upp i segment på högst 1 MiB. Komprimeringen sker före krypteringen eftersom krypterade data ser slumpmässiga ut och inte kan komprimeras efteråt; vad det betyder för storleken som en utomstående ser står i varningen om metadata i avsnitt 8.2.

| Storlek | Fält |
|---|---|
| 1 | flagga: 0x01 = fler följer, 0x02 = sista |
| 4 | len: chiffertextens längd, högst 1 MiB |
| len | chiffertext |
| 16 | GCM-tagg |

```
H_hdr   = SHA-512(Part A || Part B)
nonce_i = 4 zero bytes || i (u64 BE)
AAD_i   = H_hdr || i (u64 BE) || flag || len (u32, as on the wire)
T       = SHA-512 over every chunk's bytes (flag || len || ciphertext || tag), in order
```

`i` räknar från 0. `chunk_count` (avsnitt 4.7) är antalet segment, det sista medräknat. Skrivaren fyller varje segment utom det sista med exakt 1 MiB komprimerade data; det sista innehåller resten och kan vara tomt (när de komprimerade data är en exakt multipel av 1 MiB). Läsaren godtar varje längd upp till 1 MiB.

- Segmentets index, sista-flaggan och längden ingår alla i varje segments kontroll, och varje segment är bundet till exakt det huvudet. Ett segment i fel ordning, ett segment som felaktigt markerats som det sista, en ändrad längd eller ett segment som flyttats från ett annat paket går inte att öppna.
- Indexet är en räknare på 64 bitar med kontrollerad uppräkning: den vägrar att slå runt i stället för att återanvända en nonce.
- Det sista segmentet bär alltid sista-flaggan (det kan vara tomt). Läsaren avvisar varje annat flaggvärde, ett segment efter det sista, en längd över 1 MiB (innan segmentet läses) och ett paket som tar slut före sitt sista segment. Ett paket som kapats vid en segmentgräns avvisas därför.

### 4.7 Del D: trailer och signaturer (7 331 byte)

```
M        = "doughnut-forge v3 package" || 0x00 || H_hdr || T || chunk_count (u64 BE)
ed_sig   = Ed25519.Sign(sender's Ed25519 key, M)
dsa_sig  = ML-DSA-87.Sign(sender's ML-DSA-87 key, M, context "doughnut-forge v3 package", hedged)
block    = Ed25519 public key (32) || ML-DSA-87 public key (2,592)
           || ed_sig (64) || dsa_sig (4,627)                                  = 7,315 bytes
trailer  = AES-256-GCM(K_trailer, 12 zero bytes, block,
                       AAD = H_hdr || T || chunk_count (u64 BE))              = 7,331 bytes
```

- **Signaturerna täcker innehållet.** M innehåller huvudets hash (alltså varje fack, åtagandet och den förseglade metadatan), transkriptet av varje segment och antalet segment. Varje mottagare känner till paketnyckeln, så en mottagare skulle kunna bygga om segmenten; men utan avsändarens privata nycklar kan mottagaren inte göra signaturer som godkänns. (I engine 2 täckte signaturen bara huvudet.)
- **Båda signaturerna måste godkännas.** Ed25519 kontrolleras i strikt läge; ML-DSA-87 med sin kontext.
- **Bara mottagare ser vem som signerade.** Signerarblocket förseglas med en nyckel som skapas ur paketnyckeln, så avsändarens publika nycklar är dolda för alla som inte kan öppna paketet.
- **Ingenting får följa efter trailern.** Varje byte efter den gör att paketet avvisas.

### 4.8 Läsarens ordning för kontroller

<figure class="diagram">
<svg viewBox="0 0 900 586" role="img" aria-labelledby="reader-title">
<title id="reader-title">Ordningen i vilken appen kontrollerar en v3-fil innan den behåller något av den</title>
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
<text x="200" y="37">1. Läs magic och engine</text>
<text x="200" y="95">2. Känd suite? Huvudet högst 10 MiB?</text>
<text x="200" y="145">3. Dela upp huvudet exakt: utfyllt antal fack, exakta facklängder,</text>
<text x="200" y="161">metadatan slutar vid header_len</text>
<text x="200" y="211">4. Pröva facken med personens identitet tills ett öppnas</text>
<text x="200" y="269">5. Kontrollera nyckelåtagandet, i konstant tid</text>
<text x="200" y="327">6. Skapa undernycklar; öppna metadatan; kontrollera utfyllnad</text>
<text x="200" y="385">7. Öppna varje segment i tillfällig utdata, ännu utan slutligt namn</text>
<text x="200" y="435">8. Kräv det sista segmentet, trailern på 7 331 byte,</text>
<text x="200" y="451">sedan filens slut</text>
<text x="200" y="501">9. Öppna trailern; båda signaturerna måste godkännas</text>
<text x="200" y="559">10. Först nu namnge utdata, sedan välja hur avsändaren visas</text>
<text x="10" y="62" font-size="12" fill="#64748b">okänd suite</text>
<text x="20" y="87">Skapat med en</text>
<text x="20" y="103">nyare version</text>
<text x="10" y="178" font-size="12" fill="#64748b">inget fack öppnas</text>
<text x="20" y="203">Det gick inte</text>
<text x="20" y="219">att öppna filen</text>
<text x="720" y="270" font-size="12" fill="#64748b">varje fel</text>
<text x="730" y="302">Avvisad: tillfällig</text>
<text x="730" y="320">utdata borttagen,</text>
<text x="730" y="338">inget sparas</text>
</g></svg>
</figure>

1. Läs magic och engine; lämna engine 3 till v3-läsaren.
2. Kontrollera att suiten är känd (annars ”Skapat med en nyare version”) och att header_len är högst 10 MiB.
3. Läs hela huvudet och dela upp det exakt: antalet fack måste vara ett utfyllt antal; varje facks kind måste vara 1 eller 2 och dess längd exakt; den förseglade metadatan måste sluta exakt vid header_len.
4. Pröva facken i ordning med personens identitet, först med dess X25519-nyckel för v3, sedan med dess nyckel från före v3 (bara i minnet), och stanna vid det första som öppnas. Det facket ger paketnyckeln; om inget öppnas avvisas paketet (”Det gick inte att öppna filen”).
5. Kontrollera nyckelåtagandet, i konstant tid. Om det inte stämmer avvisas paketet.
6. Skapa undernycklarna. Öppna metadatan med dess associerade data; kontrollera dess utfyllnad exakt.
7. Strömma segmenten, med kontroll av varje segments flagga, längd och tagg, till en **tillfällig** fil eller mapp med namnet `.forge-partial-…` i målmappen på Mac och Windows (dold på Mac genom den inledande punkten; synlig i Utforskaren i Windows under öppnandet), eller i appens egen privata mapp på iPhone, iPad och Android, som appen varken visar eller namnger. En anteckning öppnas i stället i minnet.
8. Efter nyttolasten, läs och kontrollera eventuella återstående segment; kräv det sista segmentet; läs trailern på 7 331 byte; kräv filens slut.
9. Öppna trailern och kontrollera båda signaturerna.
10. Först nu får utdata sitt namn (eller anteckningens text returneras), och sedan avgörs hur avsändaren visas (avsnitt 7).

Varje fel i vilket steg som helst tar bort den tillfälliga utdatan; ingenting sparas. Ett undantag, valt med avsikt, är en mapp vars öppnande personen stoppar halvvägs (avsnitt 7.4). Att avsluta appen normalt på Mac eller Windows medan en fil öppnas tar också bort den tillfälliga utdatan. På iPhone, iPad och Android avslutas appen direkt om den stängs från appväxlaren eller om systemet avslutar den i bakgrunden; den tillfälliga utdatan ligger då kvar i appens egen privata mapp tills appen startar nästa gång, då mappen töms.

På Mac och Windows kan en tillfällig fil eller mapp med namnet `.forge-partial-…` (dold på Mac, synlig på Windows) ligga kvar i målmappen om själva appen stoppas under öppnandet (en krasch eller ett tvångsavslut), med den del som redan har dekrypterats, innan signaturerna kontrollerades. Innan appen skapar den tillfälliga utdatan sparar den en liten registerpost om den i appens egen datamapp: målmappen, det tillfälliga namnet, om det är en fil eller en mapp och, på Mac, den åtkomst som systemet gav till den mappen. Registerposten innehåller ingen hemlighet och inte namnet på det som öppnas; om den inte kan sparas öppnas ingenting. När jobbet slutar, på vilket sätt som helst, eller appen avslutas normalt, försvinner registerposten tillsammans med den tillfälliga utdatan. Vid nästa start tar appen, i bakgrunden och utan att identiteten behöver vara upplåst, bort varje tillfällig utdata som registrerats av en tidigare körning som har avslutats, och sedan dess registerpost; nya jobb registrerar bara i sin egen körnings mapp, så detta rör dem aldrig. Den tar bara bort det som en registerpost anger, inuti den registrerade mappen, aldrig via en länk; ett `.forge-partial-…`-objekt utan registerpost (till exempel ett som lämnats av en äldre version) lämnas orört. Om mappen inte kan nås (en borttagen enhet, nekad åtkomst) eller objektet inte kan tas bort, behålls registerposten och ett nytt försök görs vid varje start, och på Mac och Windows får personen veta i vilken mapp objektet finns, efter en upplåsning när städningen vid start är klar, vid varje start tills objektet är borta; det meddelandet kan inte stängas av. Kryptering registrerar sin tillfälliga utdata på samma sätt; den utdatan innehåller bara krypterade byte, så den tas bort, eller prövas igen vid nästa start, utan meddelande och visas aldrig. På iPhone, iPad och Android finns den tillfälliga utdatan i appens egen privata mapp, som appen tömmer varje gång den startar.

Ett paket kan packas upp till mycket mer än sin egen storlek, så vid öppnandet bevakas själva enheten, inte paketet. Medan appen skriver en fil, och före varje fil i en mapp (räknad med sin fulla storlek, minst ett diskblock), kontrollerar den det lediga utrymmet där den skriver; den stoppar med ”Inte tillräckligt med utrymme” innan mindre än 500 MiB eller 5 % av volymen, beroende på vilket som är minst, skulle finnas kvar, och tar bort allt den har skrivit för det paketet. En anteckning öppnas i minnet: i det nya formatet kontrolleras dess trailer och båda signaturerna innan någon del av den packas upp, och i varje format kontrollerar appen det lediga minnet medan den uppackade anteckningen växer och stoppar med ”Inte tillräckligt med minne” innan anteckningen, och kopian som visas på skärmen, skulle lämna mindre än 256 MiB kvar (på iPhone och iPad det minne som iOS tillåter appen); minnet som anteckningen växte ur raderas. Det lediga utrymmet läses på nytt efter högst 64 MiB skrivna data, så marginalen håller inom ungefär den mängden, och den täcker inte en annan app som fyller disken samtidigt; på en enhet som inte kan rapportera sitt lediga utrymme eller minne avvisas ingenting. Dessa marginaler är desamma för varje paket och beror bara på enheten: det finns ingen gräns för storleken på en fil, mapp eller anteckning, och en av vilken storlek som helst går att öppna på en enhet med plats för den.

<details class="checked">
<summary>Hur detta kontrolleras</summary>

Automatiska tester kontrollerar ett pakets uppbyggnad byte för byte mot den här beskrivningen och kontrollerar reglerna för utfyllnad, skenfacken och blandningen (i 60 000 blandningar av tre objekt måste var och en av de sex möjliga ordningarna förekomma lika ofta inom en snäv marginal). Två paket som förseglats från samma fil får inte ha något gemensamt utom sin uppbyggnad.

Andra automatiska tester skadar paket med avsikt och kräver att varje skadat paket avvisas utan att något sparas: de kapar paket vid varje segmentgräns, inuti ett segment, vid trailern och en byte för tidigt; lägger till en byte efter slutet; prövar varje annat värde på varje segments flagga; ändrar enstaka byte i saltet, varje fack, åtagandet, metadatan, varje segments längd, innehåll och tagg, och trailern; kastar om segmentens ordning; flyttar ett segment eller ett fack från ett annat paket; anger en okänd suite och konstruerade längder; och använder ett antal fack som inte är ett utfyllt antal. De blandar också in en andra nyckel (ett paket byggt så att olika fack ger olika nycklar), låter en mottagare bygga om innehållet under avsändarens signaturer och förfalskar en svag X25519-nyckel. Varje sådant paket avvisas. Räknaren som vägrar att slå runt och avvisningen av ett för långt segment innan det läses har var sitt eget test, och ett test läser appens kod för att kontrollera att åtagandet jämförs med en bibliotekfunktion i konstant tid och aldrig med en vanlig jämförelse.

</details>

---

## 5. Skydd av identiteten: identitetsblob v2

**Kortfattat.** På enheten lagras identitetens hemlighet bara i krypterad form, låst under en nyckel som skapas ur personens lösenord. v3 gör varje lösenordsgissning mycket dyrare och lagrar inställningarna tillsammans med identiteten så att de kan höjas igen senare. Befintliga identiteter uppgraderas vid nästa upplåsning, utan något nytt steg.

Identiteten lagras i appens inställningsfil (`.forge-settings.dat`) som en blob: fröet förseglat med AES-256-GCM under en nyckel som skapas ur personens lösenord. DID:en och visningsnamnet ligger bredvid i klartext. Ingen privat nyckel och inget lösenord lagras i klartext.

### 5.1 Version 1 (alla tidigare versioner)

Argon2id, 19 MiB (19 456 KiB), 2 pass, 1 spår; ett slumpmässigt salt på 16 byte; en slumpmässig nonce på 12 byte; inga associerade data. Inställningarna är fasta i koden och lagras inte i bloben, så de kunde aldrig höjas.

### 5.2 Version 2 (v3)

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

- Identiteten lagras under nyckeln `master_identity` i `.forge-settings.dat`, som ett JSON-objekt med `did`, visningsnamnet (`alias`) och `vault` (bloben ovan) bredvid varandra. Den DID som binds i AAD är den lagrade strängen `did`, som UTF-8.
- `salt` är de 16 byten i standard-Base64 utan utfyllnad (PHC-formen ”B64”); Argon2 tar emot de avkodade 16 byten. `nonce` och `ciphertext` är JSON-matriser av tal, ett per byte. Version 1 använder samma fältformer, utan `v` och `kdf`.

| Inställning | Version 1 | Version 2 (ny standard) |
|---|---|---|
| Minne | 19 MiB | 256 MiB |
| Pass | 2 | 3 |
| Spår | 1 | 1 |
| Salt | 16 byte, slumpmässigt | 16 byte, slumpmässigt, nytt vid varje inslagning |
| Bunden till | ingenting | version, Argon2-inställningar, DID |

- **Inställningarna följer med bloben.** Läsaren använder alltid blobens egna inställningar, så standardvärdet kan höjas senare för nya blobar utan en ny version.
- **Gränser.** Läsaren godtar bara Argon2id version 0x13 (19, som lagras i `ver`) med 64 till 512 MiB minne, 3 till 10 pass och 1 till 8 spår, och kontrollerar detta innan den gör något arbete. En konstruerad inställningsfil kan varken sänka kostnaden under 64 MiB och 3 pass (den lägre av de två rekommenderade inställningarna i RFC 9106, som också anger 4 spår; appen använder 1) eller höja den över 512 MiB och 10 pass; i den övre delen av det intervallet kan en långsam telefon eller en telefon med lite minne ta många sekunder, eller kan få slut på minne.
- **Bunden till sin identitet.** Associerade data knyter bloben till dess version, dess inställningar och dess DID, så om en blob flyttas till en annan identitet eller får sina inställningar sänkta går den inte längre att öppna.
- **Nyare versioner anges.** En blob med en version som är nyare än 2 rapporteras som skapad av en nyare version; en blob utan version är version 1.

### 5.3 Uppgradering vid nästa upplåsning, utan något nytt steg

1. Personen låser upp som vanligt, med lösenordet eller med fingeravtryck, ansikte, Face ID eller Touch ID där det erbjuds (dessa hämtar samma lösenord från plattformens skyddade lagring; den lagringen ändras inte).
2. Rust-kärnan läser själv den lagrade identiteten från inställningsfilen; den bortser från allt som skärmarna skickar.
3. Vid varje upplåsning kontrollerar kärnan den lagrade DID:en mot fröet. Om bloben är version 1, eller om den lagrade DID:en inte är fröets DID för v3 (dess DID från före v3, avsnitt 2.3; eller en DID som fröet inte skapar, som i en redigerad eller skadad fil), slår kärnan in den på nytt som version 2 bunden till fröets DID för v3 med ett nytt salt och en ny nonce, öppnar den nya bloben i minnet och kontrollerar att den ger samma frö (i konstant tid). Den lagrade DID:en ersätts med DID:en för v3 i samma sparande; en DID tas aldrig från filen.
4. Först då sparas den nya bloben, genom ett atomärt utbyte av inställningsfilen (den nya filen ersätter den gamla helt, eller så ändras ingenting), under inställningslåset, och bara om den lagrade identiteten fortfarande är den som öppnades.
5. Om något misslyckas förblir den lagrade bloben som den var och upplåsningen lyckas ändå, med DID:en för v3 på skärmen; nästa upplåsning försöker igen.

Att skapa en identitet, återställa den från återställningsorden och återställa lösenordet ger en blob av version 2, som kärnan sparar själv; skärmarna skickar aldrig en identitet för att sparas.

Engångskostnaden är två extra Argon2-körningar under den första upplåsningen.

### 5.4 Vad detta ändrar och inte ändrar

- En blob av version 1 ligger kvar på enheten tills identiteten låses upp första gången i den nya versionen.
- På Mac, iPhone och iPad är inställningsfilen markerad för att utelämnas från säkerhetskopior av enheten, och Android tillåter ingen säkerhetskopiering av appen. En kopia av inställningsfilen som gjorts på annat sätt före uppgraderingen innehåller fortfarande bloben av version 1.
- Argon2id höjer kostnaden för varje gissning; den kan inte rädda ett svagt lösenord. Den som har inställningsfilen kan gissa lösenord offline.

<details class="checked">
<summary>Hur detta kontrolleras</summary>

Automatiska tester låser upp en identitet av version 1 och kontrollerar att den sparas som version 2; får uppgraderingen att misslyckas med avsikt och kontrollerar att identiteten av version 1 ligger kvar och att upplåsningen ändå lyckas; kontrollerar att sparandet är ett atomärt utbyte; och ändrar den lagrade identiteten mellan upplåsningen och sparandet och kontrollerar att ingenting skrivs över. Inställningsfiler med Argon2-inställningar under golvet eller över taket avvisas innan något arbete görs, och en blob vars inställningar har sänkts går inte att öppna. Varje inslagning hämtar ett nytt salt och en ny nonce. Inställningarna för version 1 är låsta, och en fryst identitet av version 1 från en släppt version går fortfarande att låsa upp. På Mac, iPhone och iPad kontrollerar tester att inställningsfilen är markerad för att utelämnas från säkerhetskopior efter att den först har lagrats, efter en lösenordsåterställning och efter att den har rensats. Ytterligare tester lagrar en identitet av version 1 under en DID som dess frö inte skapar och kontrollerar att upplåsningen skriver om den som version 2 under fröets egen DID, att en identitet av version 2 som redan ligger under sin egen DID lämnas orörd, och att en identitet av version 2 som lagrats under en annan DID inte går att låsa upp.

</details>

---

## 6. Kontaktkort och kontaktkoder

**Kortfattat.** Ett kontaktkort är en liten fil som en person delar så att andra kan skicka filer till personen. Det nya kortet bär de nya postkvantnycklarna och är signerat två gånger. Kontaktkoden, 16 tecken att jämföra öga mot öga eller under ett samtal, täcker nu personens signeringsnycklar utöver personens identitet, så allas kod ändras en gång.

Ett kontaktkort är en liten fil (`.vltc2`). Det är signerat men inte krypterat: det innehåller bara ett visningsnamn och publika nycklar. Ett v1-kort är det som appen kallar ett gammalt kort; ett v2-kort är ett nytt kort.

### 6.1 Kort v1 och kontaktkod v1 (tidigare versioner)

```
"VLTC" || 0x01 || name length (u16 BE) || name || DID length (u16 BE) || DID
       || Ed25519 public key (32) || Ed25519 signature (64)
```

Signaturen täcker varje byte före den, utan etikett, och kontrolleras med den vanliga Ed25519-kontrollen (inte den strikta).

Kontaktkod v1 är `SHA-256("doughnut-forge contact-code v1" || DID)`, de första 10 byten (80 bitar), skrivna som 16 Crockford-base32-tecken i fyra grupper om fyra (inga I, L, O eller U, så att inga två tecken lätt förväxlas).

**Dess begränsning.** Kod v1 täcker bara DID:en, inte signeringsnyckeln. Någon skulle kunna skapa ett kort med en annan persons DID och sin egen signeringsnyckel, och det skulle visa samma kod. I v3 gör ett v1-korts signeringsnyckel aldrig någon till en namngiven avsändare (avsnitt 7).

### 6.2 Kort v2

| Storlek | Fält |
|---|---|
| 4 | `VLTC` |
| 1 | version 0x02 |
| 2 | suite (BE) = 1 |
| 2 + n | namnets längd (BE) och UTF-8-namn |
| 2 + n | DID-längd (BE) och DID |
| 32 | publik Ed25519-nyckel |
| 2 592 | publik ML-DSA-87-nyckel |
| 1 568 | publik ML-KEM-1024-nyckel |
| 64 | Ed25519-signatur |
| 4 627 | ML-DSA-87-signatur |

Ett v2-kort är ungefär 10,6 KB.

- Båda signaturerna täcker `"doughnut-forge contact card v2" || 0x00 ||` varje byte från magic-värdet till slutet av ML-KEM-1024-nyckeln. Ed25519 kontrolleras i strikt läge; ML-DSA-87 använder kontexten `doughnut-forge card v2` och garderad signering. Båda måste godkännas.
- Läsning av ett kort avvisar: allt utom version 2, suite 1; ett avkapat kort eller byte efter det; att någon av signaturerna misslyckas; en DID som inte går att tolka; en ML-KEM-1024-nyckel som inte klarar indatakontrollen i FIPS 203.
- ML-KEM-1024-nyckeln täcks av signaturerna: en ändrad nyckel gör att de misslyckas.
- Appen skapar ett v2-kort bara för personens egen identitet, signerat med personens egna två signeringsnycklar. Ett kort som den skapar för någon annans DID förblir v1.

**Vad ett giltigt v2-kort visar.** Att kortet är helt och signerades av de två signeringsnycklar som det innehåller. Det visar inte vems kort det är: DID:en täcker inte signeringsnycklarna, så ett kort med en persons DID och en annan persons nycklar kan också vara giltigt. Det är det kontaktkoden är till för.

### 6.3 Kontaktkod v2

```
SHA-256("doughnut-forge contact-code v2" || DID length (u16 BE) || DID
        || Ed25519 public key || ML-DSA-87 public key)
first 10 bytes, as 16 Crockford base32 characters
```

För båda kodversionerna läses de första 80 bitarna av sammandraget som big-endian och delas upp i 16 grupper om 5 bitar, den mest signifikanta först; varje grupp väljer ett tecken ur `0123456789ABCDEFGHJKMNPQRSTVWXYZ`. Koden visas som fyra grupper om fyra tecken, åtskilda av mellanslag.

Kod v2 täcker DID:en och båda signeringsnycklarna. Ett kort med någons DID men en annan persons nycklar visar en annan kod. Att skapa ett annat kort som visar samma kod innebär att hitta en andra indata för en SHA-256 som kortats till 80 bitar, ungefär 2^80 arbete för en klassisk dator. En kvantsökning skulle sänka det till ungefär 2^40, så tills vidare är koden ett hjälpmedel för att jämföra kort, inte ett starkt bevis mot en sådan angripare. ML-KEM-1024-nyckeln ingår inte i koden; den är bunden till kortet genom de två signaturerna, vars nycklar koden täcker.

Koden är bara användbar när två personer jämför den via en kanal de litar på (öga mot öga, eller under ett samtal där de känner igen varandras röst). Appen visar den; den kan inte jämföra den åt dem.

### 6.4 I appen

- Import av ett v2-kort kontrollerar det enligt ovan och lagrar de nya nycklarna som valfria fält i det krypterade kontaktlagret; kontaktlagrets filformat ändras inte.
- Personens egen skärm Identitet visar bara v2-koden. En kontakt som bara är känd genom ett gammalt kort visar sin gamla kod med ”Gammalt kort: be om ett nytt”.
- Ett nytt kort med en kontakts DID vars nycklar skiljer sig från de nycklar som redan har lagrats för den kontakten avvisas, som i tidigare versioner. En kontakt som är känd genom ett nytt kort ändras aldrig tillbaka till ett gammalt kort, oavsett vilken väg ett kort kommer.
- En kontakts kort från 3.0.0 har en ny DID. Fönstret ”Uppdatera kontaktkort”, som öppnas från etiketten ”Gammalt kort: be om ett nytt” på en kontakt som bara är känd genom ett gammalt kort, tar emot ett nytt kort och ersätter kontakten med det, med kontaktens namn och plats i listan kvar. Det kan inte avgöra vems kort det är, så fönstret visar sedan det nya kortets kontaktkod med de två raderna för att jämföra den, som när ett kort läggs till. Om det nya kortet har kontaktens egen DID lägger fönstret i stället till kortets nycklar i kontakten och visar dess kontaktkod med samma två rader. Det avvisar ett gammalt kort med ”Gammalt kort: be om ett nytt”. Om det nya kortet redan har lagts till som en separat kontakt säger det: ”Det här kortet finns redan i dina Kontakter som en egen kontakt. Ta bort den här kontakten för att bara behålla den nya.” Ett nytt kort kan också läggas till med ”Lägg till kontakt”, som en separat kontakt.
- Fönstret ”Dela kontaktkort” säger: ”Personer med en äldre version av Doughnut Forge behöver uppdatera innan de kan lägga till det här kortet.”
- v1-kort importeras fortfarande exakt som tidigare.
- När ett nytt kort läggs till visar bekräftelsen kontaktens namn och kontaktkod, ber personen att jämföra den med koden på kontaktens egen skärm Identitet och säger att kontakten ska tas bort om koderna skiljer sig åt. När flera kort läggs till samtidigt visas varje korts kod innan de läggs till. Ett gammalt kort visar ingen kod. Att lägga till blockeras aldrig.
- Varje person delar sitt kort en gång till, så att personens kontakter får de nya nycklarna. Fram till dess visar personens v3-filer ”Avsändaren finns inte i dina Kontakter, eller så är avsändarens kontaktkort inaktuellt.” Det beror på att det gamla kortet innehåller signeringsnyckeln från före v3, som v3 inte längre använder, så personen anges inte som avsändare.

**Kontaktlagret.** Varje identitets kontakter förvaras i en fil, `contacts-<16 hex characters>.vlts`, vars namn kommer från nyckeln för kontaktlagrets filnamn (avsnitt 2.2):

```
"VLTS" || version (u16 LE) = 1 || nonce (12 random bytes, fresh on every save)
       || AES-256-GCM(contact-store key, nonce, JSON list of contacts) with its 16-byte tag
AAD = "VLTS" || version (u16 LE)
```

Kontaktlagrets nyckel är HKDF-nyckeln på 32 byte i avsnitt 2.2.

<details class="checked">
<summary>Hur detta kontrolleras</summary>

Automatiska tester bygger kort och ändrar sedan varje nyckel och varje signatur i tur och ordning, kapar kort, lägger till byte efter slutet, anger fel version eller suite, en DID som inte går att tolka och en ML-KEM-nyckel som inte klarar standardens indatakontroll; varje sådant kort avvisas. Andra tester kontrollerar att båda signaturerna täcker exakt det meddelande som beskrivs här med dess kontext, att Ed25519-kontrollen är strikt och att ML-DSA-signeringen är garderad. Testerna av kontaktkoden kontrollerar dess format (fyra grupper om fyra, bara lättlästa tecken), att samma identitet alltid ger samma kod, att olika identiteter ger olika koder och att kod v2 ändras när någon av signeringsnycklarna ändras. Ett fryst v2-kort läses tillbaka med sitt namn, sin DID och sina nycklar, och ett fryst v1-kort från en släppt version importeras fortfarande.

</details>

---

## 7. Vem som skickade den: avsändaren och begränsningarna

**Kortfattat.** Appen anger en kontakt som avsändare bara när filen är signerad med nycklarna på kontaktens nya kort. Annars visar den att avsändaren är okänd, och filer i äldre format visar alltid en okänd avsändare. Namnet är bara så tillförlitligt som kortet: jämför kontaktkoden.

### 7.1 Vem som kan anges som avsändare

När ett v3-paket har klarat varje kontroll i avsnitt 4.8, inklusive båda signaturerna, avgör appen hur avsändaren visas:

| Paket | Signerare | Visas som | Vad skärmen säger |
|---|---|---|---|
| v3 | båda nycklarna är personens egna | personen | ”Från dig” |
| v3 | personens egen Ed25519-nyckel med en annan ML-DSA-87-nyckel | okänd avsändare | ”Avsändaren finns inte i dina Kontakter, eller så är avsändarens kontaktkort inaktuellt.” och ”Om du inte väntade dig detta, kontrollera med personen som skickade det innan du öppnar eller använder det.” |
| v3 | båda nycklarna stämmer med nycklarna på en kontakts v2-kort | angiven som den kontakten | ”Från” och kontaktens namn |
| v3 | Ed25519-nyckeln hos en kontakt som bara är känd genom ett gammalt kort (i praktiken bara en fil som skapats av en testversion av v3 före åtgärden i avsnitt 8, som signerade med nyckeln från före v3: filer från 3.0.0 signeras med den nya nyckeln, som inget gammalt kort innehåller, så de hamnar på raden ”någon annan”) | okänd avsändare; anges aldrig | ”Avsändaren visas inte” och ”Avsändarens kontaktkort är inaktuellt. Be om det nya kortet så att filer från personen kan visa namnet.” |
| v3 | någon annan | okänd avsändare | ”Avsändaren finns inte i dina Kontakter, eller så är avsändarens kontaktkort inaktuellt.” och ”Om du inte väntade dig detta, kontrollera med personen som skickade det innan du öppnar eller använder det.” |
| engine 1, engine 2 | vem som helst | okänd avsändare | ”Avsändaren visas inte” och ”Den här filen skapades med en äldre version av Doughnut Forge, så den visar inte vem som skickade den.” |

Kärnan avgör raden och meddelar skärmen; skärmen slår bara upp kontaktens namn utifrån den DID som kärnan anger och visar ”Avsändaren visas inte” om den kontakten inte längre finns i listan. Guiden på iPhone, iPad och Android säger samma sak: bara filer som skapats med Doughnut Forge 3.0 eller senare kan visa vem som skickade dem, och bara när avsändarens kontaktkort är aktuellt. File Inspector säger att avsändaren bara kan ses för filer som skapats med Doughnut Forge 3.0 eller senare.

Bara v3 kan ange en avsändare, och bara när ett v2-kort binder båda signeringsnycklarna till en kontakt.

### 7.2 Vad ”angiven som kontakt” betyder, och vad det inte betyder

Det betyder: det här paketet, dess huvud och varje byte av dess innehåll signerades av de två signeringsnycklar som kom med kortet som personen importerade för den kontakten, och ingenting har ändrats sedan dess.

Det betyder inte:

- **Att kortet tillhör den personen.** Det är bara så säkert som en jämförelse av kortets kontaktkod med koden på personens egen skärm Identitet; appen visar koden när kortet läggs till eller uppdateras, och på kontaktens rad (avsnitt 6.4).
- **Att avsändarens enhet inte var komprometterad.** Den som har avsändarens frö, återställningsord eller upplåsta enhet kan signera i avsändarens namn.
- **När den skickades.** v3-paket bär inget signerat datum.
- **Att avsändaren avsåg den för just den här personen.** Signaturen täcker paketet som helhet, inklusive alla dess fack, inte en enskild mottagare.

### 7.3 Vad ”okänd avsändare” betyder

Paketet öppnades och båda signaturerna godkändes, men signeringsnycklarna tillhör varken personen eller någon kontakt som är känd genom ett v2-kort; eller så är paketet i ett äldre format, som inte kan ange sin avsändare; eller så nåddes signaturerna inte (avsnitt 7.4). Ett paket med okänd avsändare visas med en varning, det avvisas inte: innehållet är intakt så långt paketets egna kontroller räcker, men ingenting säger vem som skapade det.

I v3 kommer varningen i slutet av öppnandet, när signaturerna har kontrollerats, inte i början.

### 7.4 En mapp som stoppats halvvägs

När personen stoppar öppnandet av en stor mapp halvvägs sparas de filer som redan är klara, resten av paketet läses inte, och trailern och signaturerna kontrolleras aldrig. Avsändaren visas då som okänd (”Avsändaren visas inte”), och skärmen lägger till: ”Eftersom dekrypteringen stoppades kunde appen inte kontrollera vem som skickade den här mappen.”

De sparade filerna klarade sina segments AES-GCM-kontroller, så de är exakt det som någon med paketnyckeln skrev. Det kan vara avsändaren, eller någon annan mottagare av samma paket. Bara ett helt öppnat paket får sina signaturer kontrollerade.

(Att stoppa under *krypteringen* av en mapp är något annat: paketet blir färdigt och signerat och innehåller bara de filer som blev klara före stoppet.)

### 7.5 Icke-förnekbarhet: mottagare kan visa andra vem som signerade

v3-signaturer är vanliga digitala signaturer över paketet. En mottagare kan visa paketet, tillsammans med dess paketnyckel eller den öppnade trailern, för vem som helst annan, och den personen kan kontrollera att signerarens nycklar signerade exakt det huvudet och det innehållet. Signaturen förblir kontrollerbar för alla som har paketet eller det öppnade signerarblocket; den bevisar vilka nycklar som signerade och knyter dem till en person bara så långt som signerarens kontaktkort gör det (avsnitt 7.2). Det är priset för en signatur som täcker innehållet; v3 väljer det så att en mottagare inte kan ändra det som en signerare har sagt. Personer som behöver meddelanden som de senare kan förneka bör inte förlita sig på Doughnut Forge för det.

Utomstående som inte kan öppna paketet kan inte se vem som signerade det: signerarblocket är krypterat (avsnitt 4.7).

<details class="checked">
<summary>Hur detta kontrolleras</summary>

Automatiska tester kontrollerar varje rad i tabellen i avsnitt 7.1: personens eget paket; att båda nycklarna måste stämma (en nyckel som stämmer räcker inte); att en kontakt som bara är känd genom ett gammalt kort visas som okänd med en begäran om det nya kortet; att en främling visas som okänd; och att varje äldre format alltid visas som okänt. Ett annat test låter en mottagare bygga om ett pakets innehåll under de ursprungliga signaturerna, och paketet avvisas. En mapp som stoppats halvvägs behåller sina färdiga filer och visar avsändaren som okänd. Ett paket med en ändrad trailer behåller ingenting. Ytterligare tester kontrollerar vad kärnan meddelar skärmarna för varje rad (bara en angiven kontakts identitet skickas vidare, och ingenting alls för en fil som inte öppnades), och visar både datorns och telefonens fönster för varje rad och kontrollerar orden ovan och att ingen skärm påstår att avsändaren var bekräftad.

</details>

---

## 8. Hotmodell

**Kortfattat.** En hotmodell listar vem som kan tänkas angripa, vad angriparen skulle kunna göra och vad som stoppar angriparen. v3 är utformat mot personer som kommer över filer, ändrar dem eller spelar in dem nu för att angripa dem senare med en kvantdator. Det kan inte skydda en enhet som redan är komprometterad, filer när mottagarna väl har dem, eller något alls mot någon som har både enheten och dess lösenord. Avsnittet börjar med en svaghet som hittades och åtgärdades före lanseringen, och vad den fortfarande betyder för identiteter som skapats tidigare.

### En svaghet som hittades och åtgärdades före lanseringen

**Bristen, med enkla ord.** I Doughnut Forge 2.0.0 och tidigare användes själva fröet (hemligheten som de 24 återställningsorden skriver ned) direkt som identitetens X25519-nyckel. Den motsvarande publika nyckeln ingår i identitetens DID, som finns på varje kontaktkort som personen delar. En tillräckligt stor kvantdator, om en sådan någonsin byggs, skulle kunna räkna baklänges från den enda publika nyckeln till en kort lista med möjliga frön och avgöra vilket som är det rätta. Ur fröet skulle den sedan kunna återskapa varje nyckel i identiteten, även postkvantnycklarna: den skulle kunna öppna varje fil som förseglats till den identiteten och signera i personens namn. För identiteter gav designens postkvanthalva därför inget skydd mot en kvantdator.

**De exakta detaljerna.** Före v3 var X25519-hemligheten själva fröet på 32 byte (X25519-biblioteket klampar det när det används), och dess publika nyckel, X25519(fröet), är den första nyckeln i varje DID (avsnitt 2.2). Shors algoritm på en kvantdator, eller något annat sätt att beräkna diskreta logaritmer på Curve25519, ger den klampade skalären, men bara modulo gruppordningen. Klampningen skriver över 5 bitar av fröet (bitarna 0, 1, 2, 254 och 255). Eftersom en klampad skalär är en multipel av 8 och ligger mellan 2^254 och 2^255 har varje värde modulo gruppordningen högst en möjlig skalär. En publik X25519-nyckel visar inte sitt tecken, så en publik nyckel lämnar högst 64 kandidatfrön. Varje kandidat kan billigt kontrolleras mot publika värden: den publika ML-KEM-768-nyckeln i samma DID, som skapas ur fröet genom HKDF, och Ed25519-, ML-DSA-87- och ML-KEM-1024-nycklarna på ett v2-kort. Det rätta fröet hittas med säkerhet. Ur det följer, genom sina HKDF-etiketter, de privata nycklarna för ML-KEM-768, ML-KEM-1024 och ML-DSA-87 och kontaktlagrets nyckel, och Ed25519-nyckeln, som också använde fröet direkt som sin hemliga nyckel enligt RFC 8032. (Den publika Ed25519-nyckeln avslöjade inte ensam fröet, eftersom Ed25519:s signeringsskalär skapas ur SHA-512 av fröet.) Detsamma gäller för den som hittar ett klassiskt sätt att beräkna diskreta logaritmer på Curve25519.

**Hur den hittades.** Bristen hittades av en oberoende intern granskning som utfördes av AI-granskare som inte hade sett designarbetet, medan de stämde av den här vitboken mot appens kod, och bristen bekräftades av en andra AI-granskare som inte hade fått veta det första fyndet. Ingen extern revision av mänskliga kryptografer har gjorts ännu.

**Åtgärden.** I v3 skapas varje nyckel ur fröet genom HKDF-SHA256 med en egen etikett, och fröet används aldrig direkt som nyckel för något nytt; bara i minnet, för att öppna det som förseglats till den gamla nyckeln. De två nycklar som använde det direkt har nu egna etiketter: `doughnut-forge v3 x25519 secret` för X25519-hemligheten och `doughnut-forge v3 ed25519 seed` för den hemliga Ed25519-nyckeln, var och en 32 byte från HKDF-SHA256 utan salt (avsnitt 2.2). Varje publik nyckel som appen publicerar skapas nu ur fröet genom HKDF, så inget publikt värde avslöjar fröet. En diskret logaritm på den nya publika X25519- eller Ed25519-nyckeln ger bara den nyckelns HKDF-resultat; att ta sig därifrån till fröet skulle också kräva att HKDF-SHA256 vänds, så det finns inga kandidatfrön att kontrollera. Att knäcka X25519 öppnar då bara X25519-halvan av ett nyckelfack, och ML-KEM-halvan behövs fortfarande, som hybriddesignen avser. Återställningsorden ändras inte, så ingen gör en ny säkerhetskopia. Varje identitets DID och kontaktkod ändras en gång (avsnitt 2.3). För att öppna filer som förseglats till den gamla nyckeln (filer som skapats före v3, och nya filer från personer som fortfarande har det gamla kortet) skapar appen fortfarande den gamla X25519-nyckeln ur fröet, bara i minnet, och publicerar den aldrig.

**Vilka som berörs.** Nycklar som publicerats av Doughnut Forge 2.0.0 och tidigare versioner, och av testversioner av v3 som gjordes före åtgärden. v3 är den första versionen där dessa nycklar är åtgärdade. Allt som publicerats under de gamla nycklarna förblir exponerat. Varhelst en identitets gamla DID har skrivits ned skulle någon med en tillräckligt stor kvantdator i framtiden kunna få fram identitetens frö, och med det varje nyckel, gammal som ny. Den gamla DID:en finns i, eller skyddar:

- varje kontaktkort som delats före åtgärden (v1-kort, och v2-kort från testversioner), och varje DID som visats, kopierats eller fångats i en skärmbild;
- huvudet i varje fil i ett äldre format (engine 1), som anger varje mottagares DID i klartext;
- varje fil som skickats till en kontakt som appen bara känner genom ett gammalt kort (v1), även filer som skickats med v3: filens nyckelfack är förseglat till X25519-nyckeln i kontaktens gamla DID, så det förblir exponerat på samma sätt; ett nytt kort från samma identitet ändrar inte det, det gör bara att kontakten skapar en ny identitet.

För en sådan identitet skulle detta öppna varje fil som förseglats till den, i vilket format som helst, även filer som förseglats till dess nya nycklar efter v3, och skulle låta angriparen signera i personens namn. Appen kan inte kalla tillbaka en DID som har lämnat enheten. För dessa identiteter är nya återställningsord (en ny identitet, vars nya kort delas igen) den enda lösningen. Identiteter som skapats med v3, och identiteter vars gamla DID aldrig lämnade enheten, berörs inte.

### 8.1 Vad v3 är utformat att skydda mot

| Angripare | Skydd |
|---|---|
| Någon som kommer över ett paket (ett borttappat USB-minne, ett kopierat e-postmeddelande, en molnmapp) | Kan inte läsa innehållet eller namnet, avgöra om det är en fil eller en mapp (en anteckning skickas som text, så det syns att det är en anteckning), se vem det är avsett för eller vem som signerade det, eller avgöra hur många personer det är avsett för utöver det utfyllda steget, utom det exakta antalet mottagare som bara är kända genom ett gammalt kort (avsnitt 8.3) |
| Någon som spelar in paket nu för att knäcka dem senare med en kvantdator | Varje nyckelutbyte innehåller ML-KEM; varje v3-signatur innehåller ML-DSA-87; sedan v3 avslöjar en knäckt X25519- eller Ed25519-nyckel inte fröet. Inte för en identitet vars DID från före v3 har delats, för engine 1-filer vars huvud anger den gamla DID:en, eller för ett fack som förseglats till en kontakt som bara är känd genom ett gammalt kort (avsnitt 3.2): se ”En svaghet som hittades och åtgärdades före lanseringen” |
| Någon som ändrar, kapar, kastar om, förlänger eller skarvar ett paket | Avvisas, och ingenting sparas (avsnitt 4.8; se avsnitt 8.2 om appen stoppas under öppnandet) |
| En mottagare som skriver om innehållet under signerarens signaturer | Avvisas: signaturerna täcker innehållet |
| Någon som bygger ett paket som öppnas olika för olika mottagare | Avvisas genom nyckelåtagandet |
| Någon som förfalskar ett kontaktkort i en väns namn | Kortet visar en annan kontaktkod v2, och appen visar den när kortet läggs till. Det förfalskade kortet upptäcks bara när personen jämför koderna (avsnitt 6.3). Fallen vid lanseringen av 3.0.0 listas under den här tabellen. |
| Någon som har inställningsfilen och gissar lösenord | Varje gissning kostar en Argon2id-körning med 256 MiB och 3 pass när identiteten har låsts upp i 3.0.0; en inställningsfil eller kopia från före det kostar fortfarande 19 MiB och 2 pass per gissning (avsnitt 5.4) |
| En konstruerad fil som ska krascha appen eller tömma minnet | Längder för huvud, segment och metadata och Argon2-inställningarna kontrolleras mot fasta gränser före användning. Öppnandet stoppar innan enheten får slut på lagringsutrymme eller minne och tar bort det som skrivits (avsnitt 4.8); se avsnitt 8.2 för vad det ändå kostar. |

Förfalskade kontaktkort vid lanseringen av 3.0.0:

1. Varje DID ändras en gång, så varje väns första nya kort läggs antingen till som en ny kontakt eller ersätter vännens gamla kontakt genom ”Uppdatera kontaktkort”; i båda fallen visas kortets kontaktkod.
2. Ett förfalskat nytt kort kan på samma sätt ersätta en kontakt som bara är känd genom ett gammalt kort och upptäcks bara när koderna jämförs.
3. Tills ett förfalskat kort upptäcks och tas bort visar filer som signerats av förfalskaren vännens namn, och filer som skickas till den kontakten förseglas till nycklarna på det förfalskade kortet: om kortet bär förfalskarens egen DID kan förfalskaren öppna dem och vännen inte; om det kopierar vännens DID kan ingen av dem göra det.
4. Ett kort som upprepar en DID som redan har sparats för en kontakt avvisas om den kontakten sparades med en signeringsnyckel. Det hjälper inte vid lanseringen av 3.0.0: varje vän är fortfarande sparad under sin gamla DID, så ett förfalskat kort som kopierar vännens nya DID godtas, som en ny kontakt genom ”Lägg till kontakt” eller som en ersättning genom ”Uppdatera kontaktkort”. Detsamma gäller för ett kort som upprepar vännens sparade DID när den kontakten sparades utan signeringsnyckel (ett gammalt kort som inte bar någon egen signeringsnyckel). I varje fall visar appen kortets kontaktkod; filer som skickas till den kontakten går sedan inte att öppna för någon av dem.

### 8.2 Vad det INTE skyddar mot

- **En komprometterad enhet.** Skadlig kod eller någon med full kontroll över enheten medan appen är upplåst kan läsa fröet, lösenordet, öppnade filer och allt på skärmen. Ingen app kan skydda mot sin egen plattform.
- **Någon med lösenordet och enheten, eller de 24 återställningsorden.** Var och en av dessa ger identiteten.
- **Enhetens lösenkod på iPhone och iPad**, där upplåsning med Face ID eller Touch ID är påslagen: iOS godtar lösenkoden i stället för Face ID eller Touch ID.
- **Mottagare.** Alla som kan öppna ett paket kan spara, kopiera, vidarebefordra eller publicera det som finns i det, och kan visa andra vem som signerade det (avsnitt 7.5).
- **Metadata utanför paketet.** Filens storlek: den totala storleken syns, och eftersom huvudet, varje segments inramning (21 byte: flaggan, längden och taggen) och trailern på 7 331 byte har känd storlek kan innehållets komprimerade storlek räknas fram exakt ur den; dess namn på disken (som standard det ursprungliga namnet utan filändelse, plus `.vlt2`, till exempel `report.vlt2`; byt namn på den om namnet är privat), de datum som filsystemet ger den, var den förvaras och vem den skickas till via andra appar. Komprimeringen innebär att storleksskillnader kan avslöja något om resten av innehållet, där en angripare kan välja en del av innehållet.
- **Sidokanaler som plattformen styr.** En sidokanal är information som läcker från hur en enhet fungerar snarare än från vad den matar ut: tidsåtgång, strömförbrukning, cache- och minnesbeteende, operativsystemets växlingsfil och kraschdumpar, skärmbilder som systemet tar, och vad andra appar kan se. Appen använder bibliotek som strävar efter att köras i konstant tid och raderar de flesta hemligheter den håller när de släpps. Vissa kortlivade kopior, som görs inuti bibliotek och i delar av appens egen kod (till exempel medan en fil öppnas, eller medan en ny identitet skapas), raderas inte. Appens kärna raderar återställningsord som den läser (vid återställning, lösenordsåterställning eller kontroll av orden) när den har använt dem; orden för en ny identitet, som skapas för att visas, raderas inte. Den raderar lösenordet när den har använt det, utom att den efter en upplåsning behåller lösenordet tills appen låses (avsnitt 9.1). Återställningsorden och lösenordet passerar också genom appens skärmar när de visas eller skrivs in; det minnet hanteras av systemets webbvy och kan inte låsas eller raderas av appen.
- **Ett förlorat lösenord utan återställningsord.** Det finns ingen server och ingen återställning som inte kräver återställningsorden. Identiteten, och varje paket som förseglats bara till den, kan inte öppnas igen.
- **Okrypterade kopior.** Originalfilen ligger kvar där den var efter krypteringen, och öppnade filer är vanliga filer. Att radera dem är personens sak. På SSD-enheter innebär radering eller överskrivning inte säkert att de gamla data är borta.
- **Gamla format.** Filer som skapats före v3 behåller sina äldre skydd: deras signaturer täcker inte innehållet, och de visas alltid som från en okänd avsändare.
- **Att appen stoppas medan en fil öppnas.**
  På Mac och Windows ligger en tillfällig fil eller mapp med namnet `.forge-partial-…` (dold på Mac, synlig på Windows) kvar i målmappen om själva appen stoppas under öppnandet (en krasch eller ett tvångsavslut), tills appen startar nästa gång och tar bort den (avsnitt 4.8). Den innehåller den del som redan har dekrypterats, innan signaturerna kontrollerades. Fram till dess kan alla som kan läsa den mappen läsa den; om mappen inte kan nås vid den starten ligger objektet kvar och appen talar om var det finns. Ett normalt avslut tar bort det direkt. På iPhone, iPad och Android öppnar appen filer i sin egen privata mapp och tömmer den varje gång den startar, så ingenting lämnas kvar i en mapp som personen kan se.
- **Ett konstruerat paket som förbrukar minne eller lagringsutrymme.**
    Ett konstruerat paket kan packas upp till mycket mer än sin egen storlek. Appen stoppar det innan enheten får slut på lagringsutrymme eller minne (avsnitt 4.8) och tar bort det den har skrivit, men fram till dess tar det upp enhetens lagringsutrymme eller minne, och andra appar kan kortvarigt få mindre. Anteckningar i det nya formatet kontrolleras mot sina signaturer innan de packas upp. Filer och mappar i det nya formatet skrivs medan de läses och kontrolleras i slutet; paket i äldre format (engine 1 och engine 2) har en signatur bara över huvudet, inte över innehållet. Vem som helst som har någons DID eller kontaktkort kan skapa ett sådant paket för den personen.
- **En framtida kvantdator, för identiteter vars gamla DID har delats.** För en identitet vars DID eller kontaktkort från före v3 har delats, och för varje engine 1-fil vars huvud anger den DID:en, skulle en tillräckligt stor kvantdator kunna få fram fröet och varje nyckel och öppna det som förseglats till den identiteten. Nya återställningsord (en ny identitet) är den enda lösningen (”En svaghet som hittades och åtgärdades före lanseringen”, ovan). Detsamma gäller för en fil som skickats till en kontakt som appen bara känner genom ett gammalt kort, även av en avsändare med v3: det facket är förseglat till kontaktens gamla DID (avsnitt 3.2). Att uppdatera kontakten med kontaktens nya kort tar inte bort detta, eftersom kontaktens frö, och därmed kontaktens nya nycklar, kan återskapas ur den gamla DID:en; bara om kontakten skapar en ny identitet och delar dess kort tas det bort för senare filer.
- **Ingen framåtriktad sekretess och ingen återkallelse.** Filer förseglas till varje mottagares långlivade nycklar som skapas ur fröet (bara avsändarens sida av varje fack är ny), så den som senare får tag i de 24 återställningsorden eller fröet kan öppna varje inspelad fil som skickats till den identiteten. En läckt identitet kan inte återkallas eller bytas ut på annat sätt än genom att skapa en ny identitet, och gamla filer förblir läsbara under den gamla.
- **Svagheter som ännu inte är kända** i de algoritmer eller bibliotek som används. Hybriddesignen begränsar skadan av en knäckt algoritm, för identiteter som inte omfattas av begränsningen ovan; den kan inte utesluta brister i båda.

### 8.3 Vad som syns utan nyckeln (ett v3-paket)

| | Utan nyckeln |
|---|---|
| Filens innehåll och ursprungliga namn | Dolt |
| Fil eller mapp | Dolt (en anteckning skickas som text, så det syns att det är en anteckning) |
| Vem det är avsett för, vem som signerade det | Dolt |
| Hur många personer som kan öppna det | Bara det utfyllda steget: 4, 8, 16, 32, 64, sedan multiplar av 64 |
| Hur många mottagare som har ett gammalt kort | Synligt, exakt (inte vilka): utfyllnaden lägger aldrig till fack för gamla kort, så det antalet är inte dolt. Det minskar när personer delar sitt nya kort |
| Längden på det ursprungliga namnet | Bara metadatans utfyllda steg (512 byte, 1 KiB, 2 KiB, ...) |
| Storlek | Synlig: den totala filstorleken, ur vilken innehållets komprimerade storlek kan räknas fram exakt (huvudet, varje segments 21 byte inramning och trailern på 7 331 byte har känd storlek) |
| Att det är en Doughnut Forge-fil, engine 3, suite 1 | Synligt |
| Datum | Inga inuti, utom i en mapp (varje fils senaste ändringstid, som bara mottagare kan läsa) |

<details class="checked">
<summary>Hur detta kontrolleras</summary>

Skydden i avsnitt 8.1 testas vart och ett i det avsnitt som anges bredvid dem. Dessutom går automatiska tester igenom de lagrade byten i ett helt v3-paket, dess fack, åtagande och trailer, ett v2-kort och en identitetsblob av version 2, och kontrollerar att ingen av dem delar någon följd av 8 byte med en hemlighet. För hela paketet är dessa hemligheter paketnyckeln, de tre undernycklar som skapas ur den, avsändarens frö och de hemliga Ed25519-, ML-DSA-87-, ML-KEM-768- och ML-KEM-1024-nycklar som skapas ur det, och mottagarens frö och hemliga ML-KEM-nycklar; för v2-kortet fröet och dess hemliga Ed25519-, ML-DSA-87- och ML-KEM-1024-nycklar; för identitetsbloben fröet och nyckeln som skapas ur lösenordet. Konstruerade längder och Argon2-inställningar utanför intervallet avvisas innan något arbete görs, utan att appen kraschar.

</details>

---

## 9. Skillnader mellan plattformar

**Kortfattat.** Kryptografin är densamma på varje plattform: en gemensam kärna, samma format och samma byte. Det som skiljer sig är hur varje plattform skyddar appens filer och hur upplåsning med fingeravtryck eller ansikte fungerar. Android skyddar appens filer på ett annat sätt än iPhone, och den här vitboken hävdar inte att iPhones filskydd gäller för Android.

### 9.1 Samma överallt

- En Rust-kärna sköter all kryptografi på varje plattform: samma kod, samma format, samma byte. Ett paket, kort eller en identitet som skapats på en plattform går att öppna på alla andra.
- Identitetsbloben, det krypterade kontaktlagret och inställningsfilen har samma format överallt.
- Medan appen är upplåst hålls fröet i minne som skyddas av libsodium och raderas när appen låses. Kärnan behåller också lösenordet, i vanligt minne, och raderar det när appen låses.
- Återställningsord återställer samma identitet på vilken plattform som helst.

### 9.2 Var identiteten förvaras, och hur upplåsning fungerar

| Plattform | Identitetsblob | Upplåsning | Extra skydd från plattformen |
|---|---|---|---|
| **iPhone och iPad** | I appens inställningsfil | Lösenord, eller Face ID / Touch ID om det är påslaget. Lösenordet (inte fröet) förvaras då i iOS-nyckelringen, bara på den här enheten, läsbart bara medan enheten är upplåst; iOS lämnar ut det efter Face ID, Touch ID eller enhetens lösenkod. | Varje fil i appen använder iOS-dataskyddet ”Complete”: oläsbar medan enheten är låst. Inställningsfilen utelämnas från säkerhetskopior. Integritetsskydd i appväxlaren. |
| **Android** | I appens inställningsfil, i appens privata mapp | Lösenord, eller upplåsning med fingeravtryck eller ansikte där telefonen har stark biometri registrerad. Lösenordet förvaras krypterat under en nyckel i Android Keystore som kräver stark biometri, fingeravtryck eller ansikte, vid varje användning, utan reservalternativ med telefonens PIN-kod. Om ett nytt fingeravtryck eller ansikte läggs till blir den nyckeln oanvändbar, och appen ber då om lösenordet och förklarar varför. | Lagring krypterad med inloggningsuppgifterna (credential-encrypted storage): oläsbar efter en omstart fram till telefonens första upplåsning, men läsbar medan telefonen är låst efter det. Ingen säkerhetskopiering av appen och ingen överföring mellan enheter. Releaseversioner blockerar skärmbilder och inspelningar. |
| **Mac** | I appens inställningsfil | Bara lösenord | macOS App Sandbox. Inställningsfilen utelämnas från säkerhetskopior i Time Machine. |
| **Windows** | I appens inställningsfil | Bara lösenord | Inget som är specifikt för appen. |
| **Linux** | Linux är inte en plattform som stöds ännu; ingenting påstås om den. | | |

### 9.3 Android är inte iOS

Android har ingen motsvarighet till den dataskyddsklass i iOS som iPhone använder för appens filer. På en Android-telefon som är låst men har låsts upp sedan den senaste omstarten kan en angripare som kan ta sig förbi Androids egen separation mellan appar (en rootad eller utnyttjad telefon) läsa appens filer. Paketen, identitetsbloben och kontaktlagret är fortfarande krypterade av appen och kräver personens nycklar eller lösenord. DID:en och visningsnamnet i inställningsfilen är det inte, och en fil som appen nyss har öppnat kan läsas i appens privata mapp tills appen tömmer mappen (när dekrypteringsfönstret stängs, efter att filen har delats eller sparats, eller vid nästa start). Ingenting i appens texter påstår att Android har dataskydd i stil med iOS.

På Android visar appen, om telefonens System WebView är äldre än version 111, bara en skärm som ber personen att uppdatera den från Google Play; dess knapp öppnar Google Play, och appen själv öppnar ingen anslutning.

### 9.4 Biometri på datorer

Kod för upplåsning med biometri (fingeravtryck eller ansikte) på datorer finns men är avstängd: Rust-kärnan vägrar att lämna ut ett sparat lösenord på datorer, och skärmarna erbjuder det inte på Mac eller Windows.

### 9.5 Samma byte på varje processor

Ett bibliotek kan i sällsynta fall beräkna olika resultat på olika processorer. Postkvanttesterna (avsnitt 11) körs därför på varje processorfamilj som appen levereras för: Mac arm64 (alla tester), Mac x86_64 och iOS-simulatorn (NIST:s testdata, korskontrollen mot libcrux, nyckel-, format- och ändringstesterna; de frysta v3-testfilerna), Android arm64 och armv7 (samma tester, körda på en Pixel 6a, där testdatan kontrolleras fil för fil mot byggdatorns kopia före körningen och antalet kontrollerade testvektorer och filer jämförs), och Windows x86_64 (samma tester, körda i releaseversionen på Windows innan Windows-appen skapas). Hårdvaran i iPhone och iPad kontrolleras genom själva appen: med 3.0.0 öppnas filer som krypterats på en Mac och på en Android-telefon på en iPhone och en iPad, och filer som krypterats på iPhone och iPad öppnas på de andra enheterna.

### 9.6 Tid för upplåsning

Mediantid för en Argon2id-körning med v2-inställningen (256 MiB, 3 pass, 1 spår), fem körningar vardera: Mac arm64 355 ms; Android-emulatorn (arm64) 440 ms; iOS-simulatorn 793 ms; Pixel 6a 597 ms med den 64-bitarsversion som telefonen kör, och 2 304 ms med 32-bitarsversionen, som bara telefoner utan stöd för 64 bitar kör. Tiden på en riktig iPhone mättes inte separat. Långsammare telefoner tar längre tid; inställningen lagras i bloben, så ingenting går sönder.

<details class="checked">
<summary>Hur detta kontrolleras</summary>

Automatiska tester läser Android-appens inställningar och kod. De kontrollerar att releaseversioner blockerar skärmbilder och inspelningar och stänger av säkerhetskopiering av appen och överföring mellan enheter. De kontrollerar också att releaseversioner utelämnar behörigheterna att använda internet och att visa nätverksanslutningar. För upplåsning med fingeravtryck eller ansikte kontrolleras att den kräver stark biometri vid varje användning. På Mac, iPhone och iPad kontrollerar tester att inställningsfilen är markerad för att utelämnas från säkerhetskopior. Vägen för biometri på datorer kontrolleras så att den avvisas i kärnan. Upplåsningstiderna mättes för hand, fem körningar på varje plattform, och medianen anges.

</details>

---

## 10. Slumpmässighet

**Kortfattat.** Varje slumpvärde som appen använder för v3, till exempel nycklar, kommer direkt från operativsystemets säkra slumpgenerator, genom en liten del av appen. Om operativsystemet inte kan leverera slumpmässiga byte stoppas åtgärden; appen faller aldrig tillbaka på något svagare.

### 10.1 En källa

Varje slumpvärde som v3-koden använder kommer från operativsystemets säkra slumpgenerator, genom en liten modul som bygger på biblioteket `getrandom`. Varje dragning går direkt till operativsystemet; ingenting seedas, ingenting cachas, och ingen dragning återanvänds för två syften. Om operativsystemets källa misslyckas, misslyckas åtgärden; den faller aldrig tillbaka på svagare byte. Modulen kontrollerar också att källan svarar innan ett jobb börjar, så att ett jobb misslyckas innan det har börjat i stället för halvvägs.

### 10.2 Vad som dras

| Värde | Byte | När |
|---|---|---|
| Paketnyckel (DEK) | 32 | varje paket |
| file_salt | 32 | varje paket |
| Förlopps-ID (lagras inte) | 16 | varje paket |
| Efemär X25519-hemlighet | 32 | varje fack, riktigt eller skenfack |
| ML-KEM-slump för inkapsling m | 32 | varje fack, riktigt eller skenfack |
| Frö för engångsnyckel för ML-KEM-1024 | 64 | varje skenfack |
| Engångshemlighet för X25519 | 32 | varje skenfack |
| Skenfackets inslagna värde | 32 | varje skenfack |
| Dragningar för blandningen | 4 vardera, fler vid förkastning | varje paket |
| Slump för garderad ML-DSA | 32 | varje paketsignatur och varje kort |
| Salt och nonce för identitetsblob v2 | 16 + 12 | varje inslagning |
| Frö för ny identitet | 32 | varje ny identitet |
| Kontaktlagrets nonce | 12 | varje sparande av kontaktlagret |
| Positioner för kontrollen av återställningsorden | 1 per position, fler vid förkastning | varje kontroll av återställningsorden |
| Namn på tillfällig utdata (`.forge-partial-…`) | 8 | varje tillfällig fil eller mapp |
| Registermapp för varje körning av appen | 8 | varje start |
| Namn på inkorgsmapp för en fil som delats till appen (Android) | 16 | varje fil som delats in eller valts |

<details class="checked">
<summary>Hur detta kontrolleras</summary>

Automatiska tester förseglar många nyckelfack och identitetsblobar och kontrollerar att varje slumpvärde är nytt varje gång och att värden som dragits för olika syften inte delar några byte. Slumpkällan kontrolleras så att den svarar och ger olika resultat varje gång.

</details>

---

## 11. Testning

**Kortfattat.** Varje ändring av kryptografin skrevs med testerna först. Postkvantalgoritmerna kontrolleras mot NIST:s egna testdata och mot en andra, oberoende implementering. Exempelfiler i varje tidigare format som appen fortfarande läser sparas tillsammans med testerna, och varje ny version måste kunna öppna dem.

### 11.1 NIST:s testdata

En delmängd av NIST:s ACVP-testvektorer (publicerade kända svar, hämtade den 13 november 2026, med källan och hashen av hela NIST-filen registrerade) körs för ML-KEM-768 och ML-KEM-1024 (nyckelgenerering, inkapsling, avkapsling) och ML-DSA-87 (nyckelgenerering, signering, signaturkontroll). Testdatafilerna är låsta genom sina hashar.

### 11.2 Korskontrollen mot libcrux

Appens RustCrypto-kod jämförs med libcrux, en oberoende implementering som bara används i tester. För 3 fasta och 200 nya slumpmässiga frön vardera måste båda ge identiska publika nycklar, chiffertexter och delade hemligheter för ML-KEM-768 och ML-KEM-1024, öppna varandras chiffertexter och komma fram till samma resultat för den implicita avvisningen i FIPS 203 för en ändrad chiffertext; och identiska publika nycklar och signaturer för ML-DSA-87 från samma frö och samma slump, där var och en godtar den andras signaturer och RustCrypto avvisar dem för ett annat meddelande. libcrux måste också, när det på egen hand härleder identitetens nya nycklar, få samma nycklar.

### 11.3 Frysta testfiler, låsta genom hash

Varje tidigare format som appen fortfarande läser har frysta testfiler som skapats en gång av en generator och aldrig skapas om: paket i engine 1 och engine 2, identitetsblobar, återställningsord, kontaktlager, inställningsfiler och ett v1-kort. v3 lägger till frysta paket (en anteckning, en fil med en mottagare med gammalt kort, en mapp som sträcker sig över två segment), ett v2-kort, en identitetsblob v2 och ett paket som förseglats till en annan persons v2-kort, och, för nyckelåtgärden i avsnitt 8, ett v2-kort som skapats med de nya nycklarna, paket (engine 2 och v3) som förseglats till de nya nycklarna, och testidentiteternas förväntade nya nycklar och DID:ar. SHA-256 för varje fryst fil är låst, och testerna misslyckas om någon fil saknar låsning eller har ändrats. Varje senare version måste fortsätta att kunna öppna dem alla.

### 11.4 Ändringstester

Vart och ett av dessa avvisas, och ingenting sparas: ett paket som kapats vid varje segmentgräns, inuti ett segment, vid trailern och en byte för tidigt; en byte efter trailern; varje annat värde på varje segments flagga; en ändrad byte i saltet, ett fack, åtagandet, metadatan, ett segments längd, chiffertext och tagg, och trailern; en okänd suite; konstruerade längder; ett antal fack som inte är ett utfyllt antal; en mottagare som bygger om innehållet under signerarens signaturer; ett paket som innehåller två nycklar; ett fack som flyttats till en annan fil; en förfalskad X25519-nyckel av låg ordning; en ändrad mottagarnyckel.

### 11.5 Format- och tur-och-retur-tester

Uppbyggnaden kontrolleras byte för byte, med reglerna för utfyllnad, skenfacken, att blandningen är rättvis, att två förseglingar av samma fil inte har något gemensamt utom uppbyggnaden, och att paket bara går att öppna för sin avsändare och sina mottagare.

### 11.6 Läckagetester

De lagrade byten i ett v3-paket (huvud, fack, åtagande, trailer), ett v2-kort och en identitetsblob v2 kontrolleras så att de inte delar någon följd av 8 byte med en hemlighet: för hela paketet paketnyckeln, de tre undernycklar som skapas ur den, avsändarens frö och de hemliga Ed25519-, ML-DSA-87-, ML-KEM-768- och ML-KEM-1024-nycklar som skapas ur det, och mottagarens frö och hemliga ML-KEM-nycklar; för v2-kortet fröet och dess hemliga Ed25519-, ML-DSA-87- och ML-KEM-1024-nycklar; för identitetsbloben fröet och nyckeln som skapas ur lösenordet.

### 11.7 Granskningar

Varje del av arbetet granskades av en AI-granskare som inte hade sett arbetet, och varje problem som granskningarna hittade åtgärdades eller togs upp med utvecklaren innan arbetet slogs samman. Före lanseringen granskade en ny AI-granskare hela versionen, med en andra omgång som läste koden som läser och skriver v3-filer i sin helhet, och ytterligare en AI-granskning letade efter allt som de sista ändringarna före lanseringen hade förstört. Detta är interna granskningar, utförda av AI-granskare, inte en extern revision: ingen revision av mänskliga kryptografer har gjorts ännu.

### 11.8 Fullständiga kontroller

De fullständiga kontrollerna gick igenom för 3.0.0 på Mac, tillsammans med Android-testerna. På Windows körs samma tester i releaseversionen innan Windows-appen skapas.

<details class="checked">
<summary>Hur detta kontrolleras</summary>

Testerna som beskrivs här sparas tillsammans med appens kod. De tester som täcker en ändring körs med den ändringen, och hela uppsättningen körs på de plattformar som listas i avsnitt 9.5 före lanseringen. De frysta testfilerna är låsta genom sina hashar, så en ändrad eller omskapad fil gör att testerna misslyckas.

</details>

---

## 12. Kompatibilitet med äldre format

**Kortfattat.** Varje `.vlt2`-fil, och varje identitet, varje återställningsord och varje kontakt som skapats av en tidigare version, fortsätter att fungera, utan något nytt steg. Den enda synliga ändringen: varje identitets DID och kontaktkod ändras en gång (avsnitt 2.3), så kontakter behöver det nya kortet för att filer ska kunna visa avsändarens namn. Gamla filer ändras aldrig. Nya filer går inte att öppna i äldre versioner av appen, som visar ett fel (i 2.0.0 ”Kunde inte slutföras”) och inte ändrar något; det räcker att uppdatera till v3, så snart den finns i personens appbutik.

### 12.1 Vad som fortsätter att fungera

| Vad en person har | Efter v3 |
|---|---|
| Paket som skapats före v3 (engine 1 och engine 2; de slutar på `.vlt2`, precis som v3-filer) | Går att öppna som tidigare, för alltid. Visas som ”Avsändaren visas inte”, med ”Den här filen skapades med en äldre version av Doughnut Forge, så den visar inte vem som skickade den.”, även från en kontakt eller från personen själv. |
| Identitetsblob v1 | Låses upp som tidigare; slås in på nytt som v2, bunden till den nya DID:en, vid nästa upplåsning, utan något nytt steg |
| 24 återställningsord | Oförändrade; återställning ger samma frö, den nya DID:en och varje nyckel |
| Personens egen DID, kontaktkort och kontaktkod | Ändras en gång, vid den första upplåsningen i v3 (avsnitt 2.3). Filer som förseglats till det gamla kortet går fortfarande att öppna. Kontakter som har det gamla kortet behöver det nya innan filer från personen kan visa personens namn |
| Kontaktlagret | Öppnas som tidigare; bara nya valfria fält |
| v1-kontaktkort | Importeras som tidigare; filer från dessa kontakter visas som från okänd avsändare tills kontakterna delar ett v2-kort |
| Sparade kontakter | Behålls och kan fortfarande ta emot filer (ett ML-KEM-768-fack förseglat till den gamla DID:en). Om ett v2-kort med en ny DID väljs i ”Uppdatera kontaktkort” ersätts kontakten, med namnet kvar; jämför dess kontaktkod. |
| Inställningar för fingeravtryck, ansikte, Face ID och Touch ID | Oförändrade |

### 12.2 Vad som händer när något sparas

Appen skriver aldrig om ett befintligt paket. Varje paket som den skapar från och med v3 är ett v3-paket, även när en person öppnar en gammal fil och krypterar den igen. Gamla filer på disken ändras aldrig.

### 12.3 Äldre appar och nya filer

- En äldre app kan inte öppna v3-paket eller en identitetsblob v2, och avvisar ett v2-kort som en version som inte stöds (kontrollerat i produktionsversionens kod; framåtkontrollen testar inte kort). Ingenting skrivs och ingenting går förlorat.
- De fyra släppta versioner som kontrollerats, 2.0.0 (produktionsversionen), 0.4.44, 0.4.42 och 0.4.41, avvisar var och en ett v3-paket och skriver ingenting. (Kontrollerat genom att varje versions engine kördes på Mac mot varje fryst v3-paket: var och en misslyckas med ett fel som anger den engine som inte stöds och skriver ingenting i målmappen eller bredvid filen.) Från och med den här versionen rapporteras en fil från en ännu nyare version som ”Skapat med en nyare version”.
- En identitetsblob v2 i en äldre app (möjligt bara genom att nedgradera på en testdator) misslyckas som ett fel lösenord; återställningsorden återställer fortfarande identiteten.
- v3 når varje appbutik för sig, allteftersom varje butik gör den tillgänglig. Tills v3 når en persons butik kan den personens app inte öppna v3-filer, som beskrivs ovan, och ingenting går förlorat; efter uppdateringen går samma filer att öppna.

<details class="checked">
<summary>Hur detta kontrolleras</summary>

Frysta filer från varje tidigare format som fortfarande läses (paket i engine 1 och engine 2, identitetsblobar av version 1, återställningsord, kontaktlager, inställningsfiler och ett v1-kort) sparas oförändrade och öppnas av varje ny versions tester. Filer som skapats av den föregående versionens kod sparas och öppnas också, även mappar. Tester kontrollerar att ett paket, kort eller en identitet från en nyare version rapporteras som ”Skapat med en nyare version”, och att en äldre app läser namnet på en identitet av version 2 och sedan misslyckas med att låsa upp den, som ett fel lösenord skulle göra. Produktionsversionen 2.0.0, och tre tidigare versioner, 0.4.44, 0.4.42 och 0.4.41, kontrolleras var och en så att de avvisar varje fryst v3-testfil med ett fel som anger den engine som inte stöds, utan att skriva något i målmappen eller bredvid filen, medan de fortfarande öppnar filer som skapats av den nuvarande koden i de format de känner till.

</details>

---

## 13. Bibliotek

**Kortfattat.** Doughnut Forge använder välkända bibliotek med öppen källkod för varje algoritm och skriver inte sina egna chiffer. Sättet de kombineras på (avsnitt 4 till 6) är appens egen kod.

Från appens låsta lista över biblioteksversioner för versionen 3.0.0.

| Syfte | Bibliotek | Version |
|---|---|---|
| AES-256-GCM | aes-gcm (RustCrypto) | 0.10.3 |
| Argon2id | argon2 (RustCrypto) | 0.5.3 |
| ML-KEM-768 och ML-KEM-1024 | ml-kem (RustCrypto) | 0.3.2 |
| ML-DSA-87 | ml-dsa (RustCrypto) | 0.1.2 |
| X25519 | x25519-dalek | 2.0.1 |
| Ed25519 | ed25519-dalek | 2.2.0 |
| Curve25519 | curve25519-dalek | 4.1.3 |
| HKDF | hkdf (RustCrypto) | 0.12.4 |
| SHA-256 och SHA-512 | sha2 (RustCrypto) | 0.10.9 |
| Jämförelse i konstant tid | subtle | 2.6.1 |
| Operativsystemets slumpkälla | getrandom | 0.2.17 (appens egen modul för slumpmässighet; andra bibliotek för också in 0.3.4 och 0.4.3 i bygget) |
| Återställningsord | bip39 | 2.2.2 |
| Hemligheter i minnet | secrets (libsodium) | 1.3.0 |
| Radering av hemligheter i minnet | zeroize | 1.9.0 |
| Komprimering | zstd | 0.13.4 |
| Bara för korskontroll i tester, aldrig i appen | libcrux-ml-kem, libcrux-ml-dsa | 0.0.11 |

<details class="checked">
<summary>Hur detta kontrolleras</summary>

Versionerna ovan är hämtade från appens låsta lista över bibliotek, som fastställer den exakta versionen av varje bibliotek i varje bygge. Ett automatiskt test kontrollerar att komprimeringsbiblioteken ligger kvar på eller över de versioner som åtgärdar deras publicerade säkerhetsmeddelanden. Postkvantbiblioteken kontrolleras mot NIST:s testdata och libcrux enligt beskrivningen i avsnitt 11.

</details>

---

## Ordlista

- **AES-256-GCM.** Ett brett använt chiffer som krypterar data och lägger till en tagg på 16 byte, så att varje ändring av de krypterade data gör att de inte går att öppna. ”256” är nyckelns längd i bitar.
- **Argon2id.** En funktion för att sträcka ut lösenord som gör att varje lösenordsgissning kostar en fast mängd tid och minne.
- **Associerade data (AAD).** Extra data som inte krypteras men som är bundna till ett krypterat meddelande, så att en ändring av dem gör att meddelandet inte går att öppna.
- **BIP-39.** En publicerad standard för att skriva en hemlighet som en lista med ord.
- **Kontaktkort.** En liten fil (`.vltc2`) med en persons namn och publika nycklar, som personen delar så att andra kan skicka filer till personen.
- **Kontaktkod.** 16 tecken som skapas ur en identitets DID och, för ett nytt kort, dess två signeringsnycklar. Två personer jämför den öga mot öga eller under ett samtal för att försäkra sig om att ett kort är det rätta.
- **DEK, paketnyckel.** Den slumpmässiga nyckel som skyddar en fil. Den låses separat för varje person som filen är avsedd för.
- **DID.** Decentraliserad identifierare: en identitets publika namn, som anger dess publika X25519- och ML-KEM-768-nycklar.
- **Ed25519.** Ett brett använt klassiskt signaturschema.
- **Efemär nyckel.** En nyckel som skapas ny för en enda användning och sedan kastas.
- **Hash (SHA-256, SHA-512).** En funktion som gör om vilken indata som helst till ett kort fingeravtryck med fast längd; om en enda byte i indatan ändras, ändras fingeravtrycket helt.
- **HKDF.** En standardfunktion som gör om en hemlighet till flera oberoende nycklar, var och en knuten till sin egen etikett.
- **Hybrid.** En klassisk metod och en postkvantmetod som används tillsammans, så att en angripare måste knäcka båda. Avsnitt 8 anger en begränsning, för identiteter vars DID från före v3 har delats.
- **Nyckelåtagande.** Ett värde som lagras i en fil och knyter filen till exakt en nyckel, så att en fil inte kan fås att öppnas olika för olika personer.
- **Nyckelfack.** Den del av en fils huvud som innehåller filens nyckel, låst för en person.
- **ML-DSA-87.** Det postkvantsignaturschema som NIST standardiserade i FIPS 204, med dess högsta styrkeinställning.
- **ML-KEM-768, ML-KEM-1024.** Det postkvantnyckelutbyte som NIST standardiserade i FIPS 203. 1024 är den högsta styrkeinställningen.
- **NIST.** USA:s National Institute of Standards and Technology, som publicerar de postkvantstandarder som används här.
- **Nonce.** Ett ”nummer som används en gång”: ett värde som aldrig får upprepas under samma nyckel.
- **Postkvant.** Utformad för att stå emot attacker från framtidens kvantdatorer.
- **Återställningsord.** De 24 ord som är fröet, nedskrivet.
- **Salt.** Ett slumpmässigt värde som blandas in när en nyckel skapas, så att samma lösenord eller hemlighet ger en annan nyckel varje gång.
- **Frö (seed).** Den enda hemlighet på 32 byte som varje nyckel i en identitet skapas ur.
- **Sidokanal.** Information som läcker från hur en enhet fungerar (tidsåtgång, strömförbrukning, minne) snarare än från vad den matar ut.
- **Signatur.** Ett värde som görs med en privat nyckel och som alla med den motsvarande publika nyckeln kan kontrollera, och som visar att de signerade data inte har ändrats sedan de signerades.
- **X25519.** Ett brett använt klassiskt nyckelutbyte som bygger på elliptiska kurvor.
- **Zstandard.** En komprimeringsmetod som används före krypteringen för att göra filer mindre.
