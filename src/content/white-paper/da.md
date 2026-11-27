---
title: Doughnut Forges whitepaper om sikkerhed
description: "Sådan beskytter Doughnut Forge filer, nøgler og identiteter: først med almindelige ord, derefter i alle tekniske detaljer, og hvordan hver del kontrolleres."
lead: Sådan beskytter Doughnut Forge filer, nøgler og identiteter. Hvert afsnit begynder med almindelige ord og giver derefter alle detaljer.
pdf: Download whitepaperen (PDF)
lang: da
reference: Dette er en oversættelse. Den engelske version er referencen.
---

## Overblik

**Hvad Doughnut Forge beskytter.** Doughnut Forge krypterer filer, mapper og noter, så kun de personer, de er tiltænkt, kan åbne dem. Appen kører på Android, iPhone og iPad, Mac og Windows. Den har ingen servere, ingen konti og ingen lagring i skyen. Nøgler laves på enheden, filer krypteres på enheden, og intet forlader enheden, medmindre personen deler det.

**Hvordan.** Hver person har én identitet: en hemmelighed på 32 tilfældige bytes, skrevet ned som 24 gendannelsesord. Alle personens nøgler laves ud fra den. Når en fil krypteres, låses den med sin egen nye nøgle, og den nøgle låses derefter separat for hver person, der må åbne filen. Hver af disse låse bruger to metoder på én gang: en klassisk metode, der længe har været betroet, og en postkvantemetode, der er designet til at modstå angreb fra fremtidens kvantecomputere. Postkvantemetoderne er NIST-standarder (NIST er det amerikanske National Institute of Standards and Technology). En angriber ville være nødt til at bryde begge, med én begrænsning: for en identitet, hvis offentlige navn (dens DID) fra før v3 er blevet delt, kunne en fremtidig kvantecomputer stadig genskabe hver nøgle (afsnit 8, »En svaghed fundet og rettet før udgivelsen«). Hver ny fil signeres også to gange af den person, der lavede den, igen med én klassisk og én postkvantemetode, og signaturerne dækker hele filen. På enheden holdes identiteten låst under personens adgangskode, strakt med en bevidst langsom og hukommelseskrævende funktion, så det er dyrt at gætte adgangskoder.

**Hvad en person ser.** En fil i det nye format, der er ændret, afkortet, omordnet eller blandet med en anden fil, åbnes ikke, og intet fra den beholdes, medmindre personen stopper åbningen af en mappe undervejs: så beholdes de filer, der allerede er færdige (afsnit 7.4).

På en Mac- eller Windows-computer kan der, hvis selve appen stoppes, mens en fil åbnes (ved et nedbrud eller en tvungen afslutning), blive efterladt en midlertidig kopi af den allerede åbnede del i den mappe, filen blev åbnet til, indtil appen starter næste gang. Appen laver en optegnelse over hver sådan kopi, før den laver kopien, og fjerner kopien ved sin næste start; hvor den ikke kan nå mappen, fortæller den personen, hvor kopien er, efter oplåsning, ved hver start, indtil kopien er væk (afsnit 4.8 og 8.2). På iPhone, iPad og Android åbner appen filer i sin egen private mappe, som den tømmer, hver gang den starter.

Appen angiver kun en kontakt som afsender, når filen er signeret med nøglerne på kontaktens nye kort. Ellers viser den, at afsenderen er ukendt. Navnet er kun så pålideligt som kortet: sammenlign kontaktkoden.

**Hvad den ikke beskytter mod.**

- En enhed, der allerede er kompromitteret (malware eller nogen, der har kontrol over enheden, mens appen er låst op).
- Alle, der har de 24 gendannelsesord, eller adgangskoden sammen med enheden; på iPhone og iPad med Face ID eller Touch ID slået til også alle med enheden og dens kode.
- Hvad modtagere gør med en fil, når de har åbnet den. Modtagere kan også vise andre, hvem der signerede en fil.
- Hvad der kan ses udefra på en fil: dens størrelse, dens navn på disken, dens datoer, hvor den opbevares, og hvordan den sendes.
- En mistet adgangskode, når gendannelsesordene også er mistet. Der er ingen server og ingen anden vej tilbage.
- En fremtidig kvantecomputer, for en identitet, hvis DID eller kontaktkort fra før v3 er blevet delt, for hver fil i det ældre format (engine 1), hvis header nævner den DID, og for en fil sendt til en kontakt, der kun kendes fra et gammelt kort, fordi den fils nøgle er låst til kontaktens gamle DID (afsnit 3.2). Nye gendannelsesord (en ny identitet) er den eneste løsning for en udsat identitet. Det hjælper ikke at opdatere en kontakt med kontaktens nye kort: kontaktens gamle DID stod på det gamle kort, så kontaktens seed, og dermed de nye nøgler, forbliver udsat. Kun hvis kontakten laver en ny identitet og deler dens kort, er senere filer beskyttet (afsnit 8).
- Alle, der senere får fat i en identitets gendannelsesord eller seed. Der er ingen forward secrecy og ingen tilbagekaldelse: filer forsegles til hver modtagers langlivede nøgler, der er lavet ud fra seedet (kun afsenderens side af hver nøgleplads er ny), så alle, der senere får de 24 gendannelsesord eller seedet, kan åbne enhver fil, der er sendt til den identitet, og som de har gemt en kopi af. En lækket identitet kan ikke tilbagekaldes eller udskiftes, undtagen ved at lave en ny identitet, og gamle filer forbliver læsbare under den gamle.
- Svagheder i algoritmerne, som ingen har fundet endnu. At bruge to metoder på én gang begrænser skaden, hvis den ene brydes (for identiteter, der ikke er ramt af begrænsningen ovenfor); det kan ikke udelukke fejl i begge.

**Hvad er nyt i kryptoformat v3.** v3 er et nyt filformat, et nyt kontaktkort, en ny kontaktkode og en ny måde at gemme identiteten under en adgangskode på. Det tilføjer ML-KEM-1024 og ML-DSA-87 (de stærkeste indstillinger i NIST's ML-KEM- og ML-DSA-standarder) til hver identitet, signerer hele filen med både en klassisk og en postkvantesignatur, binder hver del af en fil til hver anden del, viser kun et groft interval for, hvor mange personer en fil er til, og hvor langt dens navn er (antallet af modtagere, der kun kendes fra et gammelt kort, ses stadig præcist), og gemmer identiteten under meget stærkere adgangskodeindstillinger. Det laver også hver identitets X25519- og Ed25519-nøgler ud fra seedet gennem deres egne etiketter, så hver identitets DID og kontaktkode ændres én gang (afsnit 2.3). Hver `.vlt2`-fil, der er lavet af en tidligere version, kan fortsat åbnes.

**Om denne whitepaper.** Den beskriver Doughnut Forge 3.0.0, den udgivelse, der indfører kryptoformat v3. Doughnut Forge har ikke haft en ekstern sikkerhedsaudit: ingen audit af menneskelige kryptografer har fundet sted endnu. De granskninger, der er beskrevet i afsnit 11.7, blev udført af AI-granskere. Hvert afsnit begynder med et kort resumé med almindelige ord, giver derefter alle tekniske detaljer og slutter med »Sådan kontrolleres det«: hvad der blev testet, og hvordan. En ordliste findes til sidst. I denne whitepaper betyder at åbne en fil det, som appens Dekrypter gør.

---

## 1. Designprincipper

**Kort fortalt.** Doughnut Forge arbejder udelukkende på enheden, laver hver nøgle ud fra én hemmelighed og bruger en veletableret (»klassisk«) metode og en postkvantemetode sammen for hver ny fil og hvert nyt kontaktkort. Den er bygget af offentliggjorte, udbredte standarder og afviser enhver fil, ethvert kort og enhver identitet, hvis opbygning ikke svarer nøjagtigt til formatet.

1. **Altid offline.** Appen opretter ingen netværksforbindelser på egen hånd: ingen konto, intet login, ingen analyse, ingen nedbrudsrapporter, ingen søgning efter opdateringer. (Apple, Google og Microsoft kan indsamle nedbrudsrapporter gennem styresystemet, når personen tillader det i systemets egne indstillinger; appen sender ikke selv noget. For at sådanne rapporter kan læses, følger navnene på appens egne funktioner med hver iPhone- og iPad-version, og de går kun til Apple, sammen med uploaden. Mac-versionen 3.0.0 indeholder dem ikke.) Der er ingen server, der kunne opbevare nøgler, se, hvem der taler med hvem, eller blive tvunget til at udlevere noget. På iPhone, iPad og Android er Doughnut Forge gratis at hente og bruge, også til at kryptere tekst og åbne alt, hvad der sendes til dig. At kryptere filer, fotos og videoer er et engangskøb. Købet håndteres helt af App Store eller Google Play: butikkens egen app og styresystemet taler med butikken. Appen spørger systemet om prisen, om butikkens købsark og om, hvorvidt købet ejes; på Android kvitterer den også for købet. På iPhone og iPad tæller appen kun køb, som App Store har signeret, og som StoreKit har kontrolleret på enheden. På Android kontrollerer appen hvert køb på enheden mod Google Plays signatur med appens offentlige nøgle fra Google Play. Det sker, før filkryptering slås til, eller før der kvitteres for købet over for Google Play. Et køb, der ikke består kontrollen, tæller slet ikke. På iPhone, iPad og Android forsegles det gemte køb med en nøgle, der opbevares i enhedens sikre lager. Hvis forseglingen ikke passer, venter filkryptering, indtil butikken bekræfter købet. At kryptere tekst og åbne alt, hvad der sendes til personen, virker stadig. Apple eller Google ser, at butikskontoen har købt det, som ved ethvert køb; ingen af dem ser filer, nøgler, kontakter eller identiteter, og appen sender intet til nogen af dem. På iPhone og iPad tæller App Stores kontrollerede registrering af en første download før 3.0.0 også som købet. Filkryptering spærres kun igen, når butikken selv melder, at købet er refunderet eller ikke længere ejes; når butikken ikke kan nås, ændres intet. At kryptere tekst og åbne alt, hvad der sendes til personen, spærres aldrig. Mac og Windows er betalte apps, købt én gang i deres butikker, uden køb i appen. Det, der viser dette, er forskelligt fra platform til platform. På alle platforme indeholder appens egen kode ingen netværkskald og bruger intet netværksplugin, og dens indholdspolitik (content policy) lader dens skærme forbinde til intet andet end appens egen kerne. På Android udelader udgivelsesversioner også tilladelserne til at bruge internettet og til at se netværksforbindelser. Så Android selv blokerer enhver forbindelse fra appen, købsbiblioteket medregnet. På Mac, iPhone, iPad og Windows blokerer systemet ikke forbindelser (Mac-appens sandkasseindstillinger tillader udgående forbindelser), så der hviler det alene på appens kode.
2. **Én identitet, fra én hemmelighed.** En persons identitet er én tilfældig hemmelighed på 256 bit, kaldet seedet. Hver privat nøgle laves ud fra den, så de 24 gendannelsesord bringer hver nøgle tilbage, på enhver enhed.
3. **Hybrid som standard.** »Hybrid« betyder to metoder brugt sammen. Hver nøgleudveksling (det trin, der lader en modtager, og kun den modtager, genskabe en fils nøgle) bruger en klassisk algoritme og en postkvantealgoritme sammen, og hver v3-signatur laves to gange, én gang med hver slags. En angriber skal bryde begge, undtagen for en identitet, hvis DID fra før v3 er blevet delt: afsnit 8 beskriver den begrænsning.
4. **Standarddele, ingen nye primitiver.** En primitiv er en grundlæggende kryptografisk byggesten, for eksempel et chiffer. Doughnut Forge bruger AES-256-GCM, X25519, Ed25519, ML-KEM (FIPS 203), ML-DSA (FIPS 204), SHA-2, HKDF og Argon2id fra vedligeholdte open source-biblioteker i Rust. Den kombinerer dem; den opfinder ikke chifre.
5. **Én nøgle pr. opgave.** Hver nøgle bruges til ét formål og holdes adskilt fra alle andre af sin egen etiket i HKDF (en standardfunktion, der gør én hemmelighed til flere uafhængige nøgler).
6. **Afvis, gæt ikke.** En v3-pakke, et v2-kort eller en identitet, hvis opbygning ikke svarer nøjagtigt til formatet, afvises. (De forseglede metadata og den gemte identitet er JSON: deres læsere kræver deres felter og ignorerer alle andre; afsnit 4.2 og 5.2.) Intet fra en fil vises på skærmen, navngives eller beholdes, før hver kontrol er bestået (afsnit 4.8 giver undtagelserne).
7. **Filer lavet med tidligere versioner kan åbnes for altid.** Hvert format, appen har skrevet i en `.vlt2`-fil, v3 medregnet, forbliver læsbart. Intet gendannelsesord ændres nogensinde. v3 gør én undtagelse for nøgler: X25519- og Ed25519-nøglerne, og med dem DID og kontaktkode, ændres én gang for at rette en svaghed (afsnit 8); filer forseglet til de gamle nøgler kan stadig åbnes.
8. **Kernen kontrollerer selv alt.** Appens kerne, skrevet i Rust, stoler ikke på det, som appens skærme sender: den læser selv den gemte identitet, når der låses op, og den kontrollerer hver sti, nøgle og signatur. Den gemmer en identitet, den selv har lavet, på fire tidspunkter: når en identitet oprettes (efter kontrollen af gendannelsesordene, eller når personen springer den over), gendannes, får en ny adgangskode eller skrives om ved oplåsning (afsnit 5.3). Bortset fra at slette den, når personen sletter identiteten (Slet identitet, som kernen kun tillader, mens den identitet er låst op), er den eneste anden ændring, den gemmer, et nyt navn til den gemte identitet. Navnet er den eneste del af en gemt identitet, der kommer fra skærmene; kernen kontrollerer det mod navnereglerne, når en identitet oprettes, gendannes eller omdøbes. Den gemmer aldrig en identitet, som skærmene sender, og gemmer aldrig oven i en anden gemt identitet.

<details class="checked">
<summary>Sådan kontrolleres det</summary>

Automatiske tests læser Android-appens indstillinger for at kontrollere, at udgivelsesversioner udelader tilladelserne til at bruge internettet og til at se netværksforbindelser. Købsbiblioteket ville tilføje begge. Appens indholdspolitik, der er sat i dens konfiguration, lader dens skærme forbinde til intet andet end appens egen kerne; ingen automatisk test læser den. Automatiske tests kontrollerer, at oplåsningskommandoerne ikke tager nogen identitet fra skærmene, men læser den gemte i stedet. Andre tests kontrollerer, at ingen kommando gemmer en identitet sendt af skærmene, at oprettelse gemmer præcis den identitet, kernen lavede, og kun efter kontrollen af gendannelsesordene eller efter at personen vælger at springe den over, at gendannelse oven i en anden gemt identitet afvises og ikke åbner noget, og at oprettelse og gendannelse afviser et navn, som appens navneregler afviser (når mellemrum, tabulatorer og linjeskift i begge ender ses bort fra: mere end 64 tegn, intet synligt eller et kontrol- eller retningstegn), før nogen nøgle laves eller noget gendannelsesord bruges. Automatiske tests kontrollerer, at filkryptering afvises i appens kerne, mens den er spærret, uanset hvad skærmene sender, at tekst aldrig spærres, og at Mac og Windows aldrig spærrer. På iPhone og iPad kontrollerer tests, at App Stores kontrollerede registrering af en første download før 3.0.0 tæller som købet. Tests kontrollerer også, at filkryptering kun spærres igen på butikkens eget klare svar (på Android kun når Google Play svarer, og købet ikke er på listen; aldrig ved en fejl, offline eller ved et uklart svar), og at der kun kvitteres for et køb, når Google Play melder det som betalt. Andre tests kontrollerer, at det gemte køb og dets forseglede kopi altid skrives sammen. En nøgle, der et øjeblik ikke kan læses, spærrer aldrig noget. Hvis nøglen mangler, eller det gemte køb er ændret uden for appen, venter filkryptering på butikkens svar. Andre tests kontrollerer, at hvert Android-køb kontrolleres mod Google Plays signatur, før det tæller, eller før der kvitteres for det. Et køb, der ikke består kontrollen, slår aldrig filkryptering til og slår den aldrig fra igen. På iPhone og iPad er kontrollen StoreKits egen; tests dækker, hvordan appens kerne bruger dens svar, ikke den Swift-kode, der læser det. Hvert af de andre principper kontrolleres i det afsnit, der beskriver det.

</details>

---

## 2. Nøgler fra gendannelsesordene

**Kort fortalt.** En persons identitet er én hemmelighed på 32 tilfældige bytes. De 24 gendannelsesord er den samme hemmelighed skrevet som ord, så de bringer hver nøgle tilbage. v3 tilføjer to nye nøgler lavet ud fra den samme hemmelighed og laver nu de to klassiske nøgler ud fra den gennem deres egne etiketter i stedet for at bruge selve hemmeligheden som nøgle. Ingen behøver en ny sikkerhedskopi. Identitetens offentlige navn (dens DID) og dens kontaktkode ændres én gang, i v3.

### 2.1 Seedet

En identitet er ét seed på 32 bytes, hentet fra styresystemets sikre tilfældighedskilde, når identiteten oprettes. De 24 gendannelsesord er det seed skrevet med den engelske BIP-39-ordliste (en offentliggjort standardliste med 2.048 ord): ordene koder selve seedet med BIP-39's kontrolsum, så gendannelse fra ordene giver nøjagtigt de samme 32 bytes tilbage.

Seedet gemmes aldrig i klartekst. På enheden opbevares det kun inde i identitetsblobben, forseglet under personens adgangskode (afsnit 5). Mens appen er låst op, holdes det i låst, beskyttet hukommelse (leveret af libsodium-biblioteket) og slettes, når appen låses.

### 2.2 Hvad der laves ud fra seedet

<figure class="diagram">
<svg viewBox="0 0 810 515" role="img" aria-labelledby="keys-title">
<title id="keys-title">Hver nøgle laves ud fra seedet, og seedet er de 24 gendannelsesord</title>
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
<text x="110" y="35" text-anchor="middle">24 gendannelsesord</text>
<text x="122" y="80" font-size="12" fill="#64748b">BIP-39: de samme 32 bytes</text>
<text x="110" y="125" text-anchor="middle">Seed (32 bytes)</text>
<text x="122" y="170" font-size="12" fill="#64748b">HKDF, etiket: doughnut-forge v3 x25519 secret</text>
<text x="480" y="181">X25519-nøglepar (ændret i v3)</text>
<text x="122" y="214" font-size="12" fill="#64748b">HKDF, etiket: doughnut-forge v3 ed25519 seed</text>
<text x="480" y="225">Ed25519-signeringsnøgle (ændret i v3)</text>
<text x="122" y="258" font-size="12" fill="#64748b">HKDF, etiket: doughnut-forge ml-kem-768 seed</text>
<text x="480" y="269">ML-KEM-768-nøglepar</text>
<text x="122" y="302" font-size="12" fill="#64748b">HKDF, etiket: doughnut-forge v3 ml-kem-1024 seed</text>
<text x="480" y="313">ML-KEM-1024-nøglepar (ny i v3)</text>
<text x="122" y="346" font-size="12" fill="#64748b">HKDF, etiket: doughnut-forge v3 ml-dsa-87 seed</text>
<text x="480" y="357">ML-DSA-87-nøglepar (ny i v3)</text>
<text x="122" y="390" font-size="12" fill="#64748b">HKDF, etiket: doughnut-forge contact-store v1</text>
<text x="480" y="401">Nøgle til kontaktlageret</text>
<text x="122" y="434" font-size="12" fill="#64748b">HKDF, etiket: doughnut-forge contact-store id v1</text>
<text x="480" y="445">Filnavn for kontaktlageret</text>
<text x="480" y="491">DID (identitetens offentlige navn)</text>
</g></svg>
</figure>

| Nøgle | Sådan laves den | Siden | Ændres i v3? |
|---|---|---|---|
| **X25519-nøglepar** | HKDF-SHA256 (intet salt, seedet, etiket `doughnut-forge v3 x25519 secret`) til 32 bytes, brugt som X25519-hemmeligheden (X25519-biblioteket clamper den, som RFC 7748 foreskriver). Før v3: selve seedet var X25519-hemmeligheden | **v3** | Ændret |
| **Ed25519-signeringsnøgle** | HKDF-SHA256 (intet salt, seedet, etiket `doughnut-forge v3 ed25519 seed`) til 32 bytes, brugt som den hemmelige Ed25519-nøgle (RFC 8032). Før v3: selve seedet var den hemmelige Ed25519-nøgle | **v3** | Ændret |
| ML-KEM-768-nøglepar | HKDF-SHA256 (intet salt, seedet, etiket `doughnut-forge ml-kem-768 seed`) til 64 bytes, brugt som FIPS 203-seedet (d, derefter z) | første udgivelse | Nej |
| DID | `did:forge:z` + base58 (Bitcoin-alfabetet) af de 1.218 bytes (0x12 0x01, offentlig X25519-nøgle, offentlig ML-KEM-768-nøgle) | første udgivelse | Samme opbygning; ændret én gang i v3, fordi dens offentlige X25519-nøgle er den nye |
| Nøgle til kontaktlageret | HKDF-SHA256 (intet salt, seedet, etiket `doughnut-forge contact-store v1`) til 32 bytes | 0.4.x | Nej |
| Filnavn for kontaktlageret | 8 bytes af HKDF-SHA256 (intet salt, seedet, etiket `doughnut-forge contact-store id v1`) | 0.4.x | Nej |
| **ML-KEM-1024-nøglepar** | HKDF-SHA256 (intet salt, seedet, etiket `doughnut-forge v3 ml-kem-1024 seed`) til 64 bytes, brugt som FIPS 203-seedet (d, derefter z) | **v3** | Ny |
| **ML-DSA-87-nøglepar** | HKDF-SHA256 (intet salt, seedet, etiket `doughnut-forge v3 ml-dsa-87 seed`) til 32 bytes, brugt som FIPS 204-seedet (ξ) | **v3** | Ny |

En DID (decentraliseret identifikator) er identitetens offentlige navn: en streng, som alle kan have, og som nævner to af personens offentlige nøgler (X25519 og ML-KEM-768). Et nøglepar er en privat nøgle, der holdes hemmelig, og dens offentlige nøgle, der kan deles.

### 2.3 Hvad det betyder

- **Hvad der forbliver.** ML-KEM-768-nøglen, nøglen til kontaktlageret og filnavnet for kontaktlageret er byte for byte det, som hver udgivet version, der har dem, laver.
- **Ingen nøgle, som v3 offentliggør eller bruger til nye filer, er selve seedet.** Før v3 var selve seedet X25519-hemmeligheden og den hemmelige Ed25519-nøgle. I v3 laves hver nøgle ud fra seedet gennem HKDF med sin egen etiket. Afsnit 8 forklarer hvorfor (»En svaghed fundet og rettet før udgivelsen«).
- **Ingen laver en ny sikkerhedskopi.** De nye X25519-, Ed25519-, ML-KEM-1024- og ML-DSA-87-nøgler kommer fra det samme seed gennem deres egne etiketter, så de gendannelsesord, folk allerede har, gendanner dem.
- **De nye etiketter bruges én gang.** Hver ny etiket forekommer præcis én gang i appen og er forskellig fra alle andre etiketter.
- **Fastlagt for altid.** De fire nye etiketter, ML-KEM-seedets form på 64 bytes og ML-DSA-seedets form på 32 bytes kan ikke ændres, når v3 er udgivet, fordi en ændring af dem ville ændre hver identitets nøgler.
- **DID'er og kontaktkoder ændres én gang.** En DID nævner stadig kun en offentlig X25519-nøgle og den offentlige ML-KEM-768-nøgle, i samme opbygning. I v3 er dens offentlige X25519-nøgle den nye, lavet gennem HKDF, og dens ML-KEM-768-nøgle er uændret, så hver identitets DID, og dermed dens kontaktkode, ændres én gang, i v3. Ved den første oplåsning i v3 skrives den gemte identitet om, så den nævner den nye DID (afsnit 5.3). ML-KEM-1024- og ML-DSA-87-nøglerne følger med v2-kontaktkortet (afsnit 6), ikke med DID'en.
- **Gamle filer kan stadig åbnes.** Filer lavet før v3 blev forseglet til den gamle X25519-nøgle. Appen laver stadig den gamle nøgle ud fra seedet (selve seedet, brugt som X25519-hemmelighed), kun i hukommelsen, for at åbne filer forseglet til den (filer lavet før v3 og nye filer fra personer, der stadig har det gamle kort) og for at genkende den gamle DID, og kasserer den bagefter. Den offentliggøres aldrig: den lægges aldrig i en DID, et kontaktkort, en kontaktkode eller en fil, og appen nægter at lave et kort eller en kontaktkode til den gamle DID.
- **Begrænsningen.** En DID eller et kort, der er delt før v3, kan ikke kaldes tilbage. For en identitet, hvis gamle DID er blevet delt, fjerner rettelsen ikke svagheden; det gør kun nye gendannelsesord (en ny identitet) (afsnit 8).

<details class="checked">
<summary>Sådan kontrolleres det</summary>

Testidentiteter lavet af tidligere udgivelser opbevares som frosne filer, og automatiske tests kontrollerer, at hver nøgle, der ikke er ændret, stadig er nøjagtig den samme, og at den gamle DID stadig genkendes som identitetens egen. De nye offentlige X25519- og Ed25519-nøgler og den nye DID sammenlignes med værdier beregnet separat af en generator, der selv kører HKDF i stedet for gennem appens kode. Yderligere tests kontrollerer, at ingen offentliggjort værdi (DID'en, v2-kortet, de nøgler, kontaktkoden dækker, en pakke) deler nogen sekvens på 8 bytes med seedet, de nye hemmeligheder eller de gamle offentlige nøgler; at appens kode kun bruger seedet direkte som nøgle i ét modul, det, der åbner og genkender det, der blev lavet før v3; og de simulerer angrebet beskrevet i afsnit 8: ud fra en gammel DID finder kandidatseedene det rigtige seed, og ud fra en ny DID gør ingen af dem. De to nye postkvantenøgler er fastlåst til faste forventede værdier. En anden, uafhængig implementering af ML-KEM og ML-DSA (kun brugt til test, aldrig i appen) laver selv de nye nøgler ud fra de samme seeds og skal få identiske nøgler. En test læser også appens kode for at kontrollere, at hver ny etiket bruges præcis én gang og er forskellig fra alle andre etiketter.

</details>

---

## 3. Algoritmer, og hvorfor hver blev valgt

**Kort fortalt.** Filer låses med AES-256, det mest udbredte moderne chiffer. Nøglen til hver fil beskyttes to gange, én gang med en metode, der længe har været betroet, og én gang med en nyere, der er designet til at modstå fremtidens kvantecomputere, og hver fil signeres på de samme to måder. Adgangskoder strækkes med en funktion, der får hvert gæt til at koste tid og hukommelse. De præcise navne står i tabellen nedenfor.

| Opgave | Algoritme | Parametre |
|---|---|---|
| Kryptering af indhold, metadata, nøglepladser, traileren og identiteten | AES-256-GCM | 256-bit nøgle, 96-bit nonce, 128-bit tag |
| Nøgleudveksling til en modtager | X25519 + ML-KEM-1024 (ML-KEM-768 for kontakter, der kendes fra et gammelt kort) | ML-KEM-1024: NIST-kategori 5 (ML-KEM-768: kategori 3); X25519 omkring 128 bit klassisk |
| Signaturer på filer og kort | Ed25519 + ML-DSA-87, begge påkrævet | NIST-kategori 5 for ML-DSA-87 |
| Adgangskode til nøgle | Argon2id | 256 MiB, 3 gennemløb, 1 bane (nye identiteter og hver identitet efter dens første oplåsning i 3.0.0) |
| Nøgleafledning og etiketter | HKDF-SHA256 | RFC 5869 |
| Hashes | SHA-512 (header-hash, indholdstransskript), SHA-256 (inde i HKDF, pladsbindingen, kontaktkoder) | |

NIST's sikkerhedskategorier går fra 1 til 5; kategori 5 er den højeste, sammenlignelig i styrke med AES-256.

### 3.1 AES-256-GCM

AES-GCM er det mest udbredt implementerede chiffer af sin slags, hurtigt på alle platforme, appen kører på, og det kontrollerer sit eget output: hver krypteret besked har et tag på 16 bytes, og enhver ændring af de krypterede bytes eller af de ekstra data, der er bundet til dem (de tilknyttede data, associated data), får dekrypteringen til at mislykkes. Nøglen på 256 bit giver en bred margin, også mod en kvantecomputer, der kører Grovers søgning, det bedst kendte kvanteangreb på chifre som AES.

AES-GCM har to kendte svage punkter, og v3 lukker begge gennem sit design:

- **En gentaget nonce er fatal.** En nonce er et »tal, der bruges én gang« (number used once): en værdi, der aldrig må gentages under den samme nøgle. I v3 krypterer hver nøgle, der bruger en fast nonce, præcis én besked (hver nøgleplads, metadataene og traileren); identitetsblobben bruger en ny tilfældig nonce og et nyt salt ved hver indpakning; kontaktlageret bruger en ny tilfældig nonce på 96 bit ved hver lagring under én langlivet nøgle, hvor risikoen for en gentagelse er forsvindende ved det antal lagringer, en person foretager; og chunknøglen bruger en 64-bit tæller, der nægter at løbe rundt (afsnit 4.6).
- **AES-GCM giver intet commitment til sin nøgle.** Én ciffertekst kan bygges, så den kan dekrypteres under to forskellige nøgler. v3 gemmer et commitment til filens nøgle i headeren, inde i den signerede del, og læseren kontrollerer det, før den stoler på noget dekrypteret (afsnit 4.5).

### 3.2 X25519 + ML-KEM-1024 (og ML-KEM-768)

Hver modtagers kopi af filens nøgle beskyttes af to nøgleudvekslinger på én gang: X25519 (Diffie-Hellman på elliptiske kurver, velundersøgt og bredt udbredt) og ML-KEM (den gitterbaserede mekanisme til nøgleindkapsling, som NIST standardiserede i FIPS 203). De to fælles hemmeligheder kombineres, så resultatet er designet til at forblive hemmeligt, så længe blot én af dem forbliver sikker (afsnit 4.4). X25519 beskytter mod en fejl, der senere findes i en ung postkvantealgoritme; ML-KEM beskytter mod en fremtidig kvantecomputer, der kan bryde X25519. Siden v3 holder det, fordi et brud på en identitets X25519-nøgle kun giver den nøgle, som er lavet ud fra seedet gennem HKDF, ikke selve seedet. Det holder ikke for en identitet, hvis DID fra før v3 er blevet delt, eller for engine 1-filer, hvis header nævner den gamle DID: der kunne en kvantecomputer genskabe seedet og dermed ML-KEM-nøglerne (afsnit 8, »En svaghed fundet og rettet før udgivelsen«).

v3 bruger **ML-KEM-1024** (NIST-sikkerhedskategori 5, det sæt, som det amerikanske NSA's CNSA 2.0-suite nævner) til hver identitet. **ML-KEM-768** (kategori 3) forbliver kun i brug i ét tilfælde: afsendelse til en kontakt, som appen kun kender fra et gammelt (v1) kort, og hvis ML-KEM-1024-nøgle den ikke har. Den kontakts ML-KEM-768-nøgle kommer fra kontaktens DID. Når kontakten deler et v2-kort, erstatter »Opdater kontaktkort« den gamle kontakt med det og beholder kontaktens navn, og filer sendt til den kontakt bruger derefter ML-KEM-1024. Hvis kortet i stedet tilføjes med »Tilføj kontakt« som en separat kontakt, forbliver den gamle kontakt, markeret »Gammelt kort: bed om et nyt«, og filer sendt til den bruger stadig denne slags nøgleplads, indtil den fjernes. En nøgleplads af denne slags har sin egen begrænsning: den er forseglet til X25519-nøglen i kontaktens gamle DID, som er kontaktens seed brugt direkte (afsnit 8, »En svaghed fundet og rettet før udgivelsen«). En stor nok kvantecomputer, eller et klassisk brud på Curve25519, kunne genskabe kontaktens seed ud fra den gamle DID og åbne nøglepladsen, så for den nøgleplads giver hybriden ingen beskyttelse mod en sådan angriber, heller ikke når afsenderen bruger v3. At opdatere kontakten med kontaktens nye kort fjerner ikke dette: kontaktens gamle DID stod på det gamle kort, så kontaktens seed, og dermed de nye nøgler, forbliver udsat. Kun hvis kontakten laver en ny identitet (nye gendannelsesord) og deler dens kort, fjernes det for senere filer.

### 3.3 Ed25519 + ML-DSA-87

Hver v3-fil og hvert v2-kontaktkort har to signaturer over den samme besked: Ed25519 (RFC 8032) og ML-DSA-87 (FIPS 204, NIST-kategori 5, CNSA 2.0-sættet). ML-DSA-87 bruges som ren ML-DSA (FIPS 204's eksterne grænseflade med en kontekststreng), ikke HashML-DSA. Begge skal bestå; hvis en af dem fejler, afvises filen eller kortet. En falskner skal derfor bryde både et klassisk og et postkvanteskema, med den samme begrænsning: for en identitet, hvis DID fra før v3 er blevet delt, har en kvantecomputer, der genskaber seedet, også begge signeringsnøgler (afsnit 8).

- Ed25519-signaturer kontrolleres i streng tilstand, som afviser signaturer skrevet i en ikke-standardform og offentlige nøgler af lille orden (svage nøgler, der kan få en signatur til at bestå for mere end én besked).
- ML-DSA-87 signerer og kontrollerer med sin egen kontekststreng for hver anvendelse (`doughnut-forge v3 package`, `doughnut-forge card v2`), så en signatur lavet til ét formål ikke kan genbruges til et andet.

### 3.4 Hedged ML-DSA-signering

ML-DSA kan signere deterministisk eller »hedged«, hvor 32 nye tilfældige bytes blandes ind i hver signatur. v3 signerer altid hedged, med de tilfældige bytes hentet fra appens ene tilfældighedskilde (afsnit 10), aldrig fra et biblioteks egen generator. Hedged signering er standarden i FIPS 204 og gør fejl- og sidekanalangreb på signeringen sværere. Ed25519-signering er deterministisk, som RFC 8032 definerer den.

### 3.5 Argon2id

Den adgangskode, der beskytter identiteten, strækkes med Argon2id (RFC 9106), den anbefalede variant af Argon2, den hukommelseskrævende funktion, der vandt Password Hashing Competition. Hukommelseskrævende betyder, at hvert gæt på en adgangskode kræver en stor blok hukommelse, hvilket begrænser, hvor meget hurtigere specialiseret hardware kan gætte. Nye identiteter, og hver identitet efter dens første oplåsning i 3.0.0, bruger **256 MiB hukommelse, 3 gennemløb og 1 bane**, med et nyt salt på 16 bytes (en tilfældig værdi, der gør hver gemt identitets nøgle forskellig, selv for den samme adgangskode) og et output på 32 bytes (afsnit 5). Indstillingen blev valgt for styrke frem for hastighed og målt på Mac, Android-emulatoren, en Pixel 6a og iOS-simulatoren (afsnit 9.6).

### 3.6 SHA-256, SHA-512 og HKDF

En hashfunktion gør ethvert input til et kort fingeraftryk med fast længde; en ændring af en hvilken som helst inputbyte ændrer fingeraftrykket fuldstændigt.

- **HKDF-SHA256** gør én hemmelighed til flere uafhængige nøgler, hver bundet til sin egen etiket. v3 bruger den til de nye identitetsnøgler, filens undernøgler, commitmentet og hver nøglepladses indpakningsnøgle.
- **SHA-512** hasher hele headeren (`H_hdr`) og strømmen af krypterede chunks (transskriptet `T`), og signaturerne dækker disse hashes. Dens output på 64 bytes giver en bred margin mod kollisioner.
- **SHA-256** hasher modtagerens offentlige ML-KEM-nøgle og ciffertekst inde i pladsbindingen og laver kontaktkoder.

### 3.7 En bemærkning om bibliotekerne

Postkvantekoden kommer fra RustCrypto-bibliotekerne `ml-kem` og `ml-dsa`. Begge er unge: ingen af dem har nået version 1.0 (`ml-kem` 0.3.x, `ml-dsa` 0.1.x). Derfor kontrolleres begge mod NIST's egne testdata og mod en anden, uafhængig implementering (libcrux) på hver testplatform (afsnit 11). libcrux bruges kun i tests og følger aldrig med appen.

<details class="checked">
<summary>Sådan kontrolleres det</summary>

ML-KEM-768, ML-KEM-1024 og ML-DSA-87 kontrolleres mod NIST's offentliggjorte testdata: nøglegenerering, indkapsling og afkapsling, signering og kontrol af signaturer skal alle give NIST's nøjagtige svar. De krydstjekkes også mod libcrux, en anden, uafhængig implementering: for 3 faste og 200 nye tilfældige seeds skal begge give identiske nøgler, ciffertekster, fælles hemmeligheder og signaturer, og hver skal acceptere den andens output. Automatiske tests kontrollerer, at en Ed25519-signatur lavet med en svag offentlig nøgle (af lille orden), som en almindelig kontrol ville acceptere for enhver besked, afvises, at en ML-DSA-87-signatur lavet uden sin kontekststreng afvises, og at to signaturer af den samme besked er forskellige (fordi signeringen er hedged), mens begge består.

</details>

---

## 4. v3-filformatet

**Kort fortalt.** En v3-fil har fire dele: en kort indledning, en header, der indeholder de låste kopier af filens nøgle, det krypterede indhold i stykker og en afsluttende blok med signaturerne. Hver del er bundet til hver anden del, så et stykke ikke kan ændres, flyttes, fjernes eller lånes fra en anden fil, uden at filen afvises. Headeren er udfyldt (padded), så den kun viser et groft interval for, hvor mange personer filen er til, og hvor langt dens navn er. Én undtagelse: antallet af modtagere, der kun kendes fra et gammelt kort, ses præcist (afsnit 4.3).

En v3-fil (kaldet en pakke nedenfor) er én fil eller, for en note, de samme bytes som tekst: standard-Base64 med udfyldning (RFC 4648) på sin egen linje mellem `-----BEGIN FORGE ENCLAVE-----` og `-----END FORGE ENCLAVE-----`. Indholdet (payload) indeni er filens rå bytes, en mappe pakket som et tar-arkiv eller en notes UTF-8-tekst (afsnit 4.6). Den beholder magic-værdien `VLT2` (de fire bytes, der markerer filtypen) og endelsen `.vlt2`, så filregistreringerne på alle platforme forbliver, som de er, og angiver »engine 3« i sin præambel.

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

Heltal er little-endian, medmindre de er markeret BE (big-endian). `||` betyder sammenkædet.

### 4.1 Del A: præambel (12 bytes)

| Offset | Størrelse | Felt | Værdi |
|---|---|---|---|
| 0 | 4 | magic | `VLT2` |
| 4 | 2 | engine | 3 |
| 6 | 2 | suite | 1 |
| 8 | 4 | header_len | længden af del B, højst 10 MiB |

**Suite 1** er: nøglepladser X25519 + ML-KEM-1024 (kind 2) eller X25519 + ML-KEM-768 (kind 1), AES-256-GCM, HKDF-SHA256, en SHA-512-header-hash og et SHA-512-transskript samt Ed25519 + ML-DSA-87-signaturer. Læseren accepterer kun suites, den kender (i dag suite 1), og melder enhver anden som »Lavet med en nyere version«, før den prøver nogen nøgle. En senere suite (for eksempel en reserve-nøgleudveksling) kan tilføjes uden en ny engine-version.

### 4.2 Del B: header

| Størrelse | Felt | Bemærkninger |
|---|---|---|
| 32 | file_salt | ny og tilfældig; saltet til hver HKDF nedenfor |
| 2 | slot_count | et udfyldt antal (afsnit 4.3), 4 til 1.024 |
| slot_count × 1.169 eller 1.649 | slots | blandet; se 4.4 |
| 32 | commitment | HKDF(pakkenøgle, file_salt, `doughnut-forge v3 commit`) |
| 4 | meta_len | længden af meta_ct (udfyldte metadata + tag på 16 bytes) |
| meta_len | meta_ct | AES-256-GCM(K_meta, nonce på 12 nulbytes, udfyldte metadata): ciffertekst \|\| tag på 16 bytes |

Metadataene forsegles med hele del A og del B til og med commitmentet som tilknyttede data, så et ændret salt, en ændret nøgleplads, et ændret antal eller et ændret commitment får dem til ikke at kunne åbnes.

Selve metadataene er et lille UTF-8-JSON-objekt med disse felter:

| Felt | Værdi |
|---|---|
| `real_name` | det oprindelige navn (streng) |
| `original_extension` | dets endelse (streng) eller `null` |
| `mime_type` | en fast medietype (streng): `application/octet-stream` for en fil, `application/x-tar` for en mappe, `text/plain` for en note |
| `lucide_icon` | et ikonnavn (streng) |
| `payload_type` | `"text"` (note), `"file"` eller `"directory"` (mappe) |

Læseren kræver disse felter (`original_extension` må være `null` eller udeladt) og ignorerer alle andre; nøglernes rækkefølge og mellemrum betyder ikke noget. Der er intet gemt ID: det fremskridts-ID, appen bruger, mens den arbejder, er en separat tilfældig værdi, der kun holdes i hukommelsen.

### 4.3 Udfyldning: antal pladser og metadata

Uden udfyldning ville headeren vise, hvor mange personer der kan åbne en pakke, og omtrent hvor langt filens navn er. v3 skjuler begge dele bag faste trin.

**Antal pladser.** Antallet af nøglepladser rundes op til 4, 8, 16, 32 eller 64 og derefter til det næste multiplum af 64, højst 1.024. De ekstra pladser er attrapper: kind 2-pladser, forseglet af den samme kode til et engangsnøglepar af typen ML-KEM-1024 og X25519 lavet ud fra ny tilfældighed, og hver af dem indpakker 32 tilfældige bytes. De har samme størrelse som rigtige kind 2-pladser og er designet til at ligne dem. Derefter blander skriveren pladserne, rigtige og attrapper, med en Fisher-Yates-blanding, der afviser træk, som ville gøre den skæv, så hver rækkefølge er lige sandsynlig, og en plads' position ikke siger noget. Læseren prøver pladserne i rækkefølge, indtil en åbnes; en attrap åbnes aldrig. Læseren afviser et antal pladser, der ikke er et af de udfyldte antal.

**Metadata.** Metadata-JSON'en efterfølges af én 0x80-byte og nulbytes op til den mindste af størrelserne 512, 1.024, 2.048, ... bytes, som den kan være i (højst 8 MiB). Læseren afviser enhver anden udfyldning.

Hvad udfyldningen ikke skjuler: byten for pladsens kind står i klartekst, og attrapperne er altid kind 2, så antallet af kind 1-pladser viser præcist, hvor mange modtagere der kun kendes fra et gammelt kort (ikke hvem). Se afsnit 8.3.

### 4.4 Nøglepladser

Hver modtager, og afsenderen, får én nøgleplads med pakkenøglen (også kaldet DEK, data encryption key, datakrypteringsnøglen: 32 tilfældige bytes) indpakket til sig. En person, der står på listen to gange, får én plads.

| Størrelse | Felt |
|---|---|
| 1 | kind: 1 = X25519 + ML-KEM-768; 2 = X25519 + ML-KEM-1024 |
| 32 | efemær offentlig X25519-nøgle (ny for hver plads) |
| 1.088 (kind 1) eller 1.568 (kind 2) | ML-KEM-ciffertekst |
| 48 | indpakket pakkenøgle: 32 bytes + tag på 16 bytes |

En plads er 1.169 bytes (kind 1) eller 1.649 bytes (kind 2). Afsenderens egen plads er altid kind 2. Kind 1 bruges kun til en kontakt, som appen kun kender fra et gammelt (v1) kort, og er forseglet til X25519- og ML-KEM-768-nøglerne i den kontakts gamle DID; mod en kvantecomputer, eller et klassisk brud på Curve25519, i hænderne på en, der har den gamle DID, giver den ingen beskyttelse (afsnit 3.2). »Efemær« betyder lavet ny til denne ene anvendelse og derefter kasseret.

**Kombineringen.** For hver plads:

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

`kind` er en enkelt byte i både info og AAD. `"VLT2" || engine || suite` i AAD er de samme 8 bytes, som præamblen begynder med (afsnit 4.1).

- Designet er bygget efter forbillede af X-Wing og IETF's generiske hybride kombinator uden at være nogen af dem (dets egen kombinator er HKDF-SHA256, så deres beviser kan ikke overføres direkte): indpakningsnøglen afhænger af begge fælles hemmeligheder og er bundet til begge offentlige X25519-nøgler, den offentlige ML-KEM-nøgle og dens ciffertekst, så den er designet til at forblive hemmelig, hvis enten X25519 eller ML-KEM forbliver sikker.
- Et X25519-resultat, der består af lutter nuller (lav orden), afvises, både ved forsegling og ved åbning.
- Modtagerens offentlige ML-KEM-nøgle skal bestå FIPS 203's inputkontrol, før noget forsegles til den.
- En fast nul-nonce er sikker her, fordi hver indpakningsnøgle krypterer præcis én besked.
- Filsaltet i HKDF og i de tilknyttede data binder pladsen til denne pakke: en plads, der kopieres ind i en anden pakke, kan ikke åbnes.

### 4.5 Pakkenøgler og nøglecommitmentet

Selve pakkenøglen krypterer aldrig noget. Fire værdier laves ud fra den, hver med HKDF-SHA256 (salt = file_salt, input = pakkenøglen) og sin egen etiket:

| Etiket | Størrelse | Anvendelse |
|---|---|---|
| `doughnut-forge v3 commit` | 32 | nøglecommitmentet, gemt i headeren |
| `doughnut-forge v3 meta` | 32 | K_meta: forsegler metadataene (én besked, nul-nonce) |
| `doughnut-forge v3 chunk` | 32 | K_chunk: forsegler hver chunk (tæller-nonces) |
| `doughnut-forge v3 trailer` | 32 | K_trailer: forsegler underskriverblokken (én besked, nul-nonce) |

**Hvorfor et commitment.** En afsender kunne ellers bygge én pakke, hvis pladser giver forskellige modtagere forskellige pakkenøgler, så hver ser forskelligt indhold under de samme signaturer. Læseren sammenligner det gemte commitment med det, den beregner ud fra den nøgle, den åbnede, i konstant tid (det tager den samme tid uanset bytene, så tidsforbruget intet afslører), før den åbner noget andet; et misforhold afviser pakken. Commitmentet ligger inde i den hashede og signerede header.

Bortset fra de låste kopier af pakkenøglen i nøglepladserne er commitmentet den eneste værdi i headeren, der beregnes direkte ud fra pakkenøglen. Det er sikkert at gemme: HKDF er envejs, dets etiket holder det adskilt fra hver nøgle, der laves ud fra den samme pakkenøgle, og pakkenøglen er ny for hver pakke. En test kontrollerer, at de gemte bytes ikke deler nogen sekvens på 8 bytes med pakkenøglen eller nogen af de tre undernøgler, der laves ud fra den (afsnit 11.6).

### 4.6 Del C: chunks

Indholdet er en fils rå bytes; en mappe pakket som et tar-arkiv (GNU-format) med hver fils relative sti, størrelse, tidspunkt for seneste ændring og tilladelser, og på Mac, iPhone, iPad og Android dens numeriske bruger- og gruppe-ID'er (nul på Windows); eller en notes UTF-8-tekst. Det komprimeres med Zstandard (læseren accepterer enhver gyldig Zstandard-strøm; skriveren bruger niveau −3, flertrådet) og deles derefter i chunks på højst 1 MiB. Komprimering kommer før kryptering, fordi krypterede data ser tilfældige ud og ikke kan komprimeres bagefter; hvad det betyder for den størrelse, en observatør ser, står i advarslen om metadata i afsnit 8.2.

| Størrelse | Felt |
|---|---|
| 1 | flag: 0x01 = flere følger, 0x02 = sidste |
| 4 | len: ciffertekstens længde, højst 1 MiB |
| len | ciffertekst |
| 16 | GCM-tag |

```
H_hdr   = SHA-512(Part A || Part B)
nonce_i = 4 zero bytes || i (u64 BE)
AAD_i   = H_hdr || i (u64 BE) || flag || len (u32, as on the wire)
T       = SHA-512 over every chunk's bytes (flag || len || ciphertext || tag), in order
```

`i` tæller fra 0. `chunk_count` (afsnit 4.7) er antallet af chunks, den sidste medregnet. Skriveren fylder hver chunk undtagen den sidste med præcis 1 MiB komprimerede data; den sidste indeholder resten og kan være tom (når de komprimerede data er et præcist multiplum af 1 MiB). Læseren accepterer enhver længde op til 1 MiB.

- Chunkens indeks, slutflaget og længden ligger alle inde i hver chunks kontrol, og hver chunk er bundet til den nøjagtige header. En chunk i forkert rækkefølge, en chunk, der fejlagtigt er markeret som den sidste, en ændret længde eller en chunk flyttet fra en anden pakke kan ikke åbnes.
- Indekset er en 64-bit tæller med kontrolleret optælling: den nægter at løbe rundt i stedet for at genbruge en nonce.
- Den sidste chunk har altid slutflaget (den kan være tom). Læseren afviser enhver anden flagværdi, en chunk efter den sidste, en længde over 1 MiB (før den læses) og en pakke, der slutter før sin sidste chunk. En pakke, der er skåret af ved en hvilken som helst chunkgrænse, afvises derfor.

### 4.7 Del D: trailer og signaturer (7.331 bytes)

```
M        = "doughnut-forge v3 package" || 0x00 || H_hdr || T || chunk_count (u64 BE)
ed_sig   = Ed25519.Sign(sender's Ed25519 key, M)
dsa_sig  = ML-DSA-87.Sign(sender's ML-DSA-87 key, M, context "doughnut-forge v3 package", hedged)
block    = Ed25519 public key (32) || ML-DSA-87 public key (2,592)
           || ed_sig (64) || dsa_sig (4,627)                                  = 7,315 bytes
trailer  = AES-256-GCM(K_trailer, 12 zero bytes, block,
                       AAD = H_hdr || T || chunk_count (u64 BE))              = 7,331 bytes
```

- **Signaturerne dækker indholdet.** M omfatter header-hashen (altså hver plads, commitmentet og de forseglede metadata), transskriptet af hver chunk og antallet af chunks. Hver modtager kender pakkenøglen, så en modtager kunne genopbygge chunkene; men uden afsenderens private nøgler kan modtageren ikke lave signaturer, der består. (I engine 2 dækkede signaturen kun headeren.)
- **Begge signaturer skal bestå.** Ed25519 kontrolleres i streng tilstand; ML-DSA-87 med sin kontekst.
- **Kun modtagere ser, hvem der signerede.** Underskriverblokken er forseglet med en nøgle lavet ud fra pakkenøglen, så afsenderens offentlige nøgler er skjult for alle, der ikke kan åbne pakken.
- **Intet må følge efter traileren.** Enhver byte efter den får pakken afvist.

### 4.8 Læserens rækkefølge af kontroller

<figure class="diagram">
<svg viewBox="0 0 900 586" role="img" aria-labelledby="reader-title">
<title id="reader-title">Den rækkefølge, appen kontrollerer en v3-fil i, før den beholder noget fra den</title>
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
<text x="200" y="37">1. Læs magic og engine</text>
<text x="200" y="95">2. Kendt suite? Header højst 10 MiB?</text>
<text x="200" y="145">3. Del headeren præcist: udfyldt pladsantal, præcise pladslængder,</text>
<text x="200" y="161">metadata slutter ved header_len</text>
<text x="200" y="211">4. Prøv pladserne med personens identitet, indtil én åbnes</text>
<text x="200" y="269">5. Kontroller nøglecommitmentet i konstant tid</text>
<text x="200" y="327">6. Lav undernøgler; åbn metadata; kontroller udfyldningen</text>
<text x="200" y="385">7. Åbn hver chunk i midlertidigt output, endnu uden endeligt navn</text>
<text x="200" y="435">8. Kræv den sidste chunk, traileren på 7.331 bytes,</text>
<text x="200" y="451">derefter filens slutning</text>
<text x="200" y="501">9. Åbn traileren; begge signaturer skal bestå</text>
<text x="200" y="559">10. Først nu: navngiv outputtet, beslut så, hvordan afsenderen vises</text>
<text x="10" y="62" font-size="12" fill="#64748b">ukendt suite</text>
<text x="20" y="87">Lavet med en</text>
<text x="20" y="103">nyere version</text>
<text x="10" y="178" font-size="12" fill="#64748b">ingen plads åbnes</text>
<text x="20" y="203">Kunne ikke</text>
<text x="20" y="219">åbne denne fil</text>
<text x="720" y="270" font-size="12" fill="#64748b">enhver fejl</text>
<text x="730" y="302">Afvist: midlertidigt</text>
<text x="730" y="320">output fjernet,</text>
<text x="730" y="338">intet beholdt</text>
</g></svg>
</figure>

1. Læs magic og engine; giv engine 3 videre til v3-læseren.
2. Kontroller, at suiten er kendt (ellers »Lavet med en nyere version«), og at header_len højst er 10 MiB.
3. Læs hele headeren, og del den præcist op: antallet af pladser skal være et udfyldt antal; hver plads' kind skal være 1 eller 2 og dens længde nøjagtig; de forseglede metadata skal slutte præcis ved header_len.
4. Prøv pladserne i rækkefølge med personens identitet, først med dens v3-X25519-nøgle, derefter med dens nøgle fra før v3 (kun i hukommelsen), og stop ved den første, der åbnes. Den plads giver pakkenøglen; hvis ingen åbnes, afvises pakken (»Kunne ikke åbne denne fil«).
5. Kontroller nøglecommitmentet i konstant tid. Et misforhold afviser pakken.
6. Lav undernøglerne. Åbn metadataene med deres tilknyttede data; kontroller deres udfyldning præcist.
7. Stream chunkene, mens hver enkelts flag, længde og tag kontrolleres, ind i en **midlertidig** fil eller mappe med navnet `.forge-partial-…` i destinationsmappen på Mac og Windows (skjult på Mac på grund af det indledende punktum; synlig i Windows Stifinder under åbningen), eller inde i appens egen private mappe på iPhone, iPad og Android, som appen hverken viser eller navngiver. En note åbnes i stedet i hukommelsen.
8. Efter indholdet: læs og kontroller eventuelle resterende chunks; kræv den sidste chunk; læs traileren på 7.331 bytes; kræv filens slutning.
9. Åbn traileren, og kontroller begge signaturer.
10. Først nu får outputtet sit navn (eller notens tekst returneres), og derefter besluttes det, hvordan afsenderen vises (afsnit 7).

Enhver fejl i et hvilket som helst trin fjerner det midlertidige output; intet beholdes. Én undtagelse, valgt med vilje, er en mappe, hvis åbning personen stopper undervejs (afsnit 7.4). Hvis appen afsluttes normalt på Mac eller Windows, mens en fil åbnes, fjernes det midlertidige output også. På iPhone, iPad og Android afsluttes appen med det samme, hvis den lukkes fra appskifteren, eller hvis systemet afslutter den i baggrunden; det midlertidige output bliver så liggende i appens egen private mappe, indtil appen starter næste gang, hvor mappen tømmes.

På Mac og Windows kan der, hvis selve appen stoppes under åbningen (et nedbrud eller en tvungen afslutning), blive efterladt en midlertidig fil eller mappe med navnet `.forge-partial-…` (skjult på Mac, synlig på Windows) i destinationsmappen med den del, der allerede er dekrypteret, før signaturerne blev kontrolleret. Før appen laver det midlertidige output, gemmer den en lille optegnelse over det i appens egen datamappe: destinationsmappen, det midlertidige navn, om det er en fil eller en mappe, og på Mac den adgang, systemet gav til den mappe. Optegnelsen indeholder ingen hemmelighed og ikke navnet på det, der åbnes; hvis den ikke kan gemmes, åbnes intet. Når jobbet slutter på en hvilken som helst måde, eller appen afsluttes normalt, forsvinder optegnelsen sammen med det midlertidige output. Ved næste start fjerner appen, i baggrunden og uden at identiteten skal være låst op, hvert midlertidigt output, som en tidligere kørsel, der er afsluttet, har optegnet, og derefter optegnelsen; nye job optegner kun i deres egen kørsels mappe, så dette rører aldrig ved dem. Appen fjerner kun det, en optegnelse nævner, inde i den optegnede mappe, aldrig gennem et link; et `.forge-partial-…`-element uden optegnelse (for eksempel et, der er efterladt af en ældre version) får lov at blive. Hvis mappen ikke kan nås (et fjernet drev, nægtet adgang), eller elementet ikke kan fjernes, beholdes optegnelsen og forsøges igen ved hver start, og på Mac og Windows får personen at vide, i hvilken mappe elementet er, efter en oplåsning, når oprydningen ved start er færdig, ved hver start, indtil elementet er væk; denne besked kan ikke slås fra. Kryptering optegner sit midlertidige output på samme måde; det output indeholder kun krypterede bytes, så det fjernes, eller forsøges igen ved næste start, uden en besked og vises aldrig. På iPhone, iPad og Android ligger det midlertidige output i appens egen private mappe, som appen tømmer, hver gang den starter.

En pakke kan dekomprimeres til langt mere end sin egen størrelse, så åbningen holder øje med selve enheden, ikke pakken. Mens appen skriver en fil, og før hver fil inde i en mappe (regnet med sin fulde størrelse, mindst én diskblok), kontrollerer den den ledige plads, hvor den skriver; den stopper med »Ikke nok plads«, før der ville være mindre end 500 MiB eller 5 % af diskenheden tilbage, alt efter hvad der er mindst, og fjerner alt, hvad den skrev for den pakke. En note åbnes i hukommelsen: i det nye format kontrolleres dens trailer og begge signaturer, før noget af den dekomprimeres, og i alle formater kontrollerer appen den ledige hukommelse, mens den dekomprimerede note vokser, og stopper med »Ikke nok hukommelse«, før noten, og kopien vist på skærmen, ville efterlade mindre end 256 MiB (på iPhone og iPad den hukommelse, iOS tillader appen); den hukommelse, noten voksede ud af, slettes. Den ledige plads læses igen efter højst 64 MiB skrevet, så marginen holder inden for omtrent så meget, og den dækker ikke, at en anden app fylder disken i samme øjeblik; på en enhed, der ikke kan oplyse sin ledige plads eller hukommelse, afvises intet. Disse marginer er de samme for hver pakke og afhænger kun af enheden: der er ingen grænse for størrelsen af en fil, mappe eller note, og en af en hvilken som helst størrelse kan åbnes på en enhed med plads til den.

<details class="checked">
<summary>Sådan kontrolleres det</summary>

Automatiske tests kontrollerer en pakkes opbygning byte for byte mod denne beskrivelse og kontrollerer udfyldningsreglerne, attrappladserne og blandingen (i 60.000 blandinger af tre elementer skal hver af de seks mulige rækkefølger forekomme lige ofte inden for en snæver margin). To pakker, der er forseglet ud fra den samme fil, må ikke dele andet end deres opbygning.

Andre automatiske tests beskadiger med vilje pakker og kræver, at hver beskadiget pakke afvises, uden at noget beholdes: de afkorter pakker ved hver chunkgrænse, inde i en chunk, ved traileren og én byte for tidligt; tilføjer én byte efter slutningen; prøver hver anden værdi af hver chunks flag; ændrer enkelte bytes i saltet, hver plads, commitmentet, metadataene, hver chunks længde, indhold og tag samt traileren; ombytter chunks; flytter en chunk eller en plads fra en anden pakke; angiver en ukendt suite og konstruerede længder; og bruger et antal pladser, der ikke er et udfyldt antal. De blander også en anden nøgle ind (en pakke bygget, så forskellige pladser giver forskellige nøgler), lader en modtager genopbygge indholdet under afsenderens signaturer og laver en falsk, svag X25519-nøgle. Hver sådan pakke afvises. Tælleren, der nægter at løbe rundt, og afvisningen af en for lang chunk, før den læses, har hver deres egne tests, og en test læser appens kode for at kontrollere, at commitmentet sammenlignes med en biblioteksfunktion med konstant tid og aldrig med en almindelig sammenligning.

</details>

---

## 5. Beskyttelse af identiteten: identitetsblob v2

**Kort fortalt.** På enheden gemmes identitetens hemmelighed kun i krypteret form, låst under en nøgle lavet ud fra personens adgangskode. v3 gør hvert gæt på adgangskoden langt dyrere og gemmer disse indstillinger sammen med identiteten, så de senere kan hæves igen. Eksisterende identiteter opgraderes ved næste oplåsning uden et nyt trin.

Identiteten gemmes i appens indstillingsfil (`.forge-settings.dat`) som en blob: seedet forseglet med AES-256-GCM under en nøgle lavet ud fra personens adgangskode. DID'en og visningsnavnet ligger ved siden af i klartekst. Ingen privat nøgle eller adgangskode gemmes i klartekst.

### 5.1 Version 1 (alle tidligere udgivelser)

Argon2id, 19 MiB (19.456 KiB), 2 gennemløb, 1 bane; et tilfældigt salt på 16 bytes; en tilfældig nonce på 12 bytes; ingen tilknyttede data. Indstillingerne er fastlagt i koden og gemmes ikke i blobben, så de kunne aldrig hæves.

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

- Identiteten gemmes under nøglen `master_identity` i `.forge-settings.dat` som et JSON-objekt med `did`, visningsnavnet (`alias`) og `vault` (blobben ovenfor) side om side. Den DID, der er bundet i AAD, er den gemte `did`-streng som UTF-8.
- `salt` er de 16 bytes i standard-Base64 uden udfyldning (PHC-formen »B64«); Argon2 tager de afkodede 16 bytes. `nonce` og `ciphertext` er JSON-arrays af tal, ét pr. byte. Version 1 bruger de samme feltformer uden `v` og `kdf`.

| Indstilling | Version 1 | Version 2 (ny standard) |
|---|---|---|
| Hukommelse | 19 MiB | 256 MiB |
| Gennemløb | 2 | 3 |
| Baner | 1 | 1 |
| Salt | 16 bytes, tilfældigt | 16 bytes, tilfældigt, nyt ved hver indpakning |
| Bundet til | intet | version, Argon2-indstillinger, DID |

- **Indstillingerne følger med blobben.** Læseren bruger altid blobbens egne indstillinger, så standarden senere kan hæves for nye blobs uden en ny version.
- **Grænser.** Læseren accepterer kun Argon2id version 0x13 (19, som gemt i `ver`) med 64 til 512 MiB hukommelse, 3 til 10 gennemløb og 1 til 8 baner og kontrollerer dette, før den udfører noget arbejde. En konstrueret indstillingsfil kan hverken sænke omkostningen under 64 MiB og 3 gennemløb (den laveste af RFC 9106's to anbefalede indstillinger, som også angiver 4 baner; appen bruger 1) eller hæve den over 512 MiB og 10 gennemløb; i toppen af det interval kan en langsom telefon eller en telefon med lidt hukommelse bruge mange sekunder eller kan løbe tør for hukommelse.
- **Bundet til sin identitet.** De tilknyttede data binder blobben til dens version, dens indstillinger og dens DID, så en blob ikke kan flyttes til en anden identitet eller få sine indstillinger sænket, uden at den holder op med at kunne åbnes.
- **Nyere versioner nævnes.** En blob med en version nyere end 2 meldes som lavet af en nyere version; en blob uden version er version 1.

### 5.3 Opgradering ved næste oplåsning uden et nyt trin

1. Personen låser op som sædvanligt med adgangskoden eller med fingeraftryk, ansigt, Face ID eller Touch ID, hvor det tilbydes (de returnerer den samme adgangskode fra platformens beskyttede lager; det lager ændres ikke).
2. Rust-kernen læser selv den gemte identitet fra indstillingsfilen; den ignorerer alt, hvad skærmene sender.
3. Ved hver oplåsning kontrollerer kernen den gemte DID mod seedet. Hvis blobben er version 1, eller den gemte DID ikke er seedets v3-DID (dens DID fra før v3, afsnit 2.3; eller en DID, som seedet ikke laver, som i en redigeret eller beskadiget fil), indpakker kernen den igen som version 2 bundet til seedets v3-DID med et nyt salt og en ny nonce, åbner den nye blob i hukommelsen og kontrollerer, at den giver det samme seed (i konstant tid). Den gemte DID erstattes af v3-DID'en i den samme lagring; en DID tages aldrig fra filen.
4. Først derefter gemmes den nye blob, ved en atomisk erstatning af indstillingsfilen (den nye fil erstatter den gamle helt, eller intet ændres), under indstillingslåsen og kun, hvis den gemte identitet stadig er den, der blev åbnet.
5. Hvis noget fejler, forbliver den gemte blob, som den var, og oplåsningen lykkes stadig med v3-DID'en på skærmen; næste oplåsning prøver igen.

Oprettelse af en identitet, gendannelse af den fra gendannelsesordene og nulstilling af adgangskoden laver en version 2-blob, som kernen selv gemmer; skærmene sender aldrig en identitet, der skal gemmes.

Engangsomkostningen er to ekstra Argon2-kørsler under den første oplåsning.

### 5.4 Hvad dette ændrer, og hvad det ikke ændrer

- En version 1-blob forbliver på enheden indtil identitetens første oplåsning i den nye version.
- På Mac, iPhone og iPad er indstillingsfilen markeret til at blive udeladt af enhedens sikkerhedskopier, og Android tillader ingen sikkerhedskopiering af appen. En kopi af indstillingsfilen, der er lavet på anden måde før opgraderingen, indeholder stadig version 1-blobben.
- Argon2id øger omkostningen ved hvert gæt; det kan ikke redde en svag adgangskode. Alle, der har indstillingsfilen, kan gætte adgangskoder offline.

<details class="checked">
<summary>Sådan kontrolleres det</summary>

Automatiske tests låser en version 1-identitet op og kontrollerer, at den gemmes som version 2; får opgraderingen til at fejle med vilje og kontrollerer, at version 1-identiteten forbliver, og at oplåsningen stadig lykkes; kontrollerer, at lagringen er en atomisk erstatning; og ændrer den gemte identitet mellem oplåsningen og lagringen og kontrollerer, at intet overskrives. Indstillingsfiler med Argon2-indstillinger under bunden eller over loftet afvises, før der udføres noget arbejde, og en blob, hvis indstillinger er sænket, kan ikke åbnes. Hver indpakning trækker et nyt salt og en ny nonce. Version 1-indstillingerne er fastlåst, og en frossen version 1-identitet fra en udgivet version kan stadig låses op. På Mac, iPhone og iPad kontrollerer tests, at indstillingsfilen er markeret til at blive udeladt af sikkerhedskopier, efter at den er gemt første gang, efter en nulstilling af adgangskoden og efter at den er ryddet. Yderligere tests gemmer en version 1-identitet under en DID, som dens seed ikke laver, og kontrollerer, at oplåsningen skriver den om som version 2 under seedets egen DID, at en version 2-identitet, der allerede er under sin egen DID, får lov at være, og at en version 2-identitet, der er gemt under en anden DID, ikke kan låses op.

</details>

---

## 6. Kontaktkort og kontaktkoder

**Kort fortalt.** Et kontaktkort er en lille fil, som en person deler, så andre kan sende filer til personen. Det nye kort har de nye postkvantenøgler og er signeret to gange. Kontaktkoden, 16 tegn, der sammenlignes ansigt til ansigt eller under et opkald, dækker nu personens signeringsnøgler ud over personens identitet, så alles kode ændres én gang.

Et kontaktkort er en lille fil (`.vltc2`). Det er signeret, men ikke krypteret: det indeholder kun et visningsnavn og offentlige nøgler. Et v1-kort er det, appen kalder et gammelt kort; et v2-kort er et nyt kort.

### 6.1 Kort v1 og kontaktkode v1 (tidligere udgivelser)

```
"VLTC" || 0x01 || name length (u16 BE) || name || DID length (u16 BE) || DID
       || Ed25519 public key (32) || Ed25519 signature (64)
```

Signaturen dækker hver byte før den, uden etiket, og kontrolleres med den almindelige Ed25519-kontrol (ikke den strenge).

Kontaktkode v1 er `SHA-256("doughnut-forge contact-code v1" || DID)`, de første 10 bytes (80 bit), skrevet som 16 Crockford-base32-tegn i fire grupper à fire (uden I, L, O og U, så ingen to tegn let forveksles).

**Dens begrænsning.** Kode v1 dækker kun DID'en, ikke signeringsnøglen. Nogen kunne lave et kort med en anden persons DID og sin egen signeringsnøgle, og det ville vise den samme kode. I v3 gør et v1-korts signeringsnøgle aldrig nogen til en navngivet afsender (afsnit 7).

### 6.2 Kort v2

| Størrelse | Felt |
|---|---|
| 4 | `VLTC` |
| 1 | version 0x02 |
| 2 | suite (BE) = 1 |
| 2 + n | navnets længde (BE) og UTF-8-navn |
| 2 + n | DID'ens længde (BE) og DID |
| 32 | offentlig Ed25519-nøgle |
| 2.592 | offentlig ML-DSA-87-nøgle |
| 1.568 | offentlig ML-KEM-1024-nøgle |
| 64 | Ed25519-signatur |
| 4.627 | ML-DSA-87-signatur |

Et v2-kort fylder omkring 10,6 KB.

- Begge signaturer dækker `"doughnut-forge contact card v2" || 0x00 ||` hver byte fra magic-værdien til slutningen af ML-KEM-1024-nøglen. Ed25519 kontrolleres i streng tilstand; ML-DSA-87 bruger konteksten `doughnut-forge card v2` og hedged signering. Begge skal bestå.
- Når et kort læses, afvises: alt andet end version 2, suite 1; et afkortet kort eller bytes efter det; at en af signaturerne fejler; en DID, der ikke kan fortolkes; en ML-KEM-1024-nøgle, der ikke består FIPS 203's inputkontrol.
- ML-KEM-1024-nøglen er dækket af signaturerne: en ændret nøgle får dem til at fejle.
- Appen laver kun et v2-kort til personens egen identitet, signeret med personens egne to signeringsnøgler. Et kort, den laver til en andens DID, forbliver v1.

**Hvad et gyldigt v2-kort viser.** At kortet er helt og blev signeret af de to signeringsnøgler, det indeholder. Det viser ikke, hvis kort det er: DID'en dækker ikke signeringsnøglerne, så et kort med én persons DID og en anden persons nøgler også kan være gyldigt. Det er det, kontaktkoden er til.

### 6.3 Kontaktkode v2

```
SHA-256("doughnut-forge contact-code v2" || DID length (u16 BE) || DID
        || Ed25519 public key || ML-DSA-87 public key)
first 10 bytes, as 16 Crockford base32 characters
```

For begge kodeversioner læses de første 80 bit af digesten som big-endian og deles i 16 grupper på 5 bit, mest betydende først; hver gruppe vælger et tegn fra `0123456789ABCDEFGHJKMNPQRSTVWXYZ`. Koden vises som fire grupper à fire tegn adskilt af mellemrum.

Kode v2 dækker DID'en og begge signeringsnøgler. Et kort med nogens DID, men en anden persons nøgler, viser en anden kode. At lave et andet kort, der viser den samme kode, kræver, at man finder et andet input til en SHA-256 afkortet til 80 bit, omkring 2^80 arbejde for en klassisk computer. En kvantesøgning ville sænke det til omkring 2^40, så indtil videre er koden en hjælp til at sammenligne kort, ikke et stærkt bevis mod en sådan angriber. ML-KEM-1024-nøglen er ikke med i koden; den er bundet til kortet af de to signaturer, hvis nøgler koden dækker.

Koden er kun nyttig, når to personer sammenligner den via en kanal, de stoler på (ansigt til ansigt eller under et opkald, hvor de kender hinandens stemme). Appen viser den; den kan ikke sammenligne den for dem.

### 6.4 I appen

- Import af et v2-kort kontrollerer det som ovenfor og gemmer de nye nøgler som valgfrie felter i det krypterede kontaktlager; kontaktlagerets filformat ændres ikke.
- Personens egen Identitet-skærm viser kun v2-koden. En kontakt, der kun kendes fra et gammelt kort, viser sin gamle kode med »Gammelt kort: bed om et nyt«.
- Et nyt kort med en kontakts DID, hvis nøgler er forskellige fra de nøgler, der allerede er gemt for den kontakt, afvises, som i tidligere versioner. En kontakt, der kendes fra et nyt kort, ændres aldrig tilbage til et gammelt kort, uanset hvilken vej et kort kommer ad.
- En kontakts 3.0.0-kort har en ny DID. Vinduet »Opdater kontaktkort«, der åbnes fra mærkatet »Gammelt kort: bed om et nyt« på en kontakt, der kun kendes fra et gammelt kort, tager et nyt kort og erstatter kontakten med det og beholder kontaktens navn og dens plads på listen. Vinduet kan ikke se, hvis kort det er, så det viser derefter det nye korts kontaktkode med de to linjer til at sammenligne den, som når et kort tilføjes. Hvis det nye kort har kontaktens egen DID, føjer vinduet i stedet kortets nøgler til kontakten og viser dets kontaktkode med de samme to linjer. Det afviser et gammelt kort med »Gammelt kort: bed om et nyt«. Hvis det nye kort allerede er tilføjet som en separat kontakt, står der: »Dette kort er allerede i dine Kontakter som en separat kontakt. Fjern denne kontakt for kun at beholde den nye.« Et nyt kort kan også tilføjes med »Tilføj kontakt« som en separat kontakt.
- Vinduet »Del kontaktkort« siger: »Personer med en ældre version af Doughnut Forge skal opdatere, før de kan tilføje dette kort.«
- v1-kort importeres stadig nøjagtigt som før.
- Når et nyt kort tilføjes, viser bekræftelsen kontaktens navn og kontaktkode, beder personen kontrollere den mod koden på kontaktens egen Identitet-skærm og siger, at kontakten skal fjernes, hvis koderne er forskellige. Når flere kort tilføjes på én gang, vises hvert korts kode, før de tilføjes. Et gammelt kort viser ingen kode. Tilføjelse blokeres aldrig.
- Hver person deler sit kort én gang mere, så personens kontakter får de nye nøgler. Indtil da viser personens v3-filer »Afsenderen er ikke i dine Kontakter, eller afsenderens kontaktkort er forældet.« Det skyldes, at det gamle kort indeholder signeringsnøglen fra før v3, som v3 ikke længere bruger. Derfor angives personen ikke ved navn.

**Kontaktlager.** Hver identitets kontakter opbevares i én fil, `contacts-<16 hex characters>.vlts`, hvis navn kommer fra nøglen til kontaktlagerets filnavn (afsnit 2.2):

```
"VLTS" || version (u16 LE) = 1 || nonce (12 random bytes, fresh on every save)
       || AES-256-GCM(contact-store key, nonce, JSON list of contacts) with its 16-byte tag
AAD = "VLTS" || version (u16 LE)
```

Nøglen til kontaktlageret er HKDF-nøglen på 32 bytes i afsnit 2.2.

<details class="checked">
<summary>Sådan kontrolleres det</summary>

Automatiske tests bygger kort og ændrer derefter hver nøgle og hver signatur efter tur, afkorter kort, tilføjer bytes efter slutningen, angiver en forkert version eller suite, en DID, der ikke kan fortolkes, og en ML-KEM-nøgle, der ikke består standardens inputkontrol; hvert sådant kort afvises. Andre tests kontrollerer, at begge signaturer dækker præcis den besked, der er beskrevet her, med dens kontekst, at Ed25519-kontrollen er streng, og at ML-DSA-signeringen er hedged. Testene af kontaktkoden kontrollerer dens format (fire grupper à fire, kun letlæselige tegn), at den samme identitet altid giver den samme kode, at forskellige identiteter giver forskellige koder, og at kode v2 ændres, når en af signeringsnøglerne ændres. Et frosset v2-kort læses tilbage med sit navn, sin DID og sine nøgler, og et frosset v1-kort fra en udgivet version kan stadig importeres.

</details>

---

## 7. Hvem sendte den: afsenderen og grænserne for den

**Kort fortalt.** Appen angiver kun en kontakt som afsender, når filen er signeret med nøglerne på kontaktens nye kort. Ellers viser den, at afsenderen er ukendt, og filer i ældre formater viser altid en ukendt afsender. Navnet er kun så pålideligt som kortet: sammenlign kontaktkoden.

### 7.1 Hvem der kan angives som afsender

Efter at en v3-pakke har bestået alle kontroller i afsnit 4.8, også begge signaturer, beslutter appen, hvordan afsenderen vises:

| Pakke | Underskriver | Vises som | Hvad skærmen siger |
|---|---|---|---|
| v3 | begge nøgler er personens egne | personen | »Fra dig« |
| v3 | personens egen Ed25519-nøgle med en anden ML-DSA-87-nøgle | ukendt afsender | »Afsenderen er ikke i dine Kontakter, eller afsenderens kontaktkort er forældet.« og »Hvis du ikke ventede dette, så tjek med den person, der sendte det, før du åbner eller bruger det.« |
| v3 | begge nøgler svarer til en kontakts v2-kortnøgler | angivet som den kontakt | »Fra« og kontaktens navn |
| v3 | Ed25519-nøglen fra en kontakt, der kun kendes fra et gammelt kort (i praksis kun en fil lavet af en testversion af v3 før rettelsen i afsnit 8, som signerede med nøglen fra før v3: filer fra 3.0.0 er signeret med den nye nøgle, som intet gammelt kort indeholder, så de hører til rækken »alle andre«) | ukendt afsender; angives aldrig ved navn | »Afsender vises ikke« og »Afsenderens kontaktkort er forældet. Bed om deres nye kort, så deres filer kan vise deres navn.« |
| v3 | alle andre | ukendt afsender | »Afsenderen er ikke i dine Kontakter, eller afsenderens kontaktkort er forældet.« og »Hvis du ikke ventede dette, så tjek med den person, der sendte det, før du åbner eller bruger det.« |
| engine 1, engine 2 | alle | ukendt afsender | »Afsender vises ikke« og »Denne fil er lavet med en ældre version af Doughnut Forge, så den oplyser ikke, hvem der sendte den.« |

Kernen bestemmer rækken og fortæller det til skærmen; skærmen slår kun kontaktens navn op ud fra den DID, kernen giver, og viser »Afsender vises ikke«, hvis den kontakt ikke længere er på listen. Vejledningen på iPhone, iPad og Android siger det samme: kun filer lavet med Doughnut Forge 3.0 eller nyere kan vise, hvem der sendte dem, og kun når afsenderens kontaktkort er opdateret. File Inspector siger, at afsenderen kun kan ses for filer lavet med Doughnut Forge 3.0 eller nyere.

Kun v3 kan angive en afsender ved navn, og kun når et v2-kort binder begge signeringsnøgler til en kontakt.

### 7.2 Hvad »angivet som en kontakt« betyder, og hvad det ikke betyder

Det betyder: denne pakke, dens header og hver byte af dens indhold blev signeret af de to signeringsnøgler, der fulgte med det kort, personen importerede for den kontakt, og intet er ændret siden.

Det betyder ikke:

- **At kortet tilhører den person.** Det er kun så sikkert som sammenligningen af kortets kontaktkode med koden på den persons egen Identitet-skærm; appen viser koden, når kortet tilføjes eller opdateres, og på kontaktens række (afsnit 6.4).
- **At afsenderens enhed ikke var kompromitteret.** Alle med afsenderens seed, gendannelsesord eller oplåste enhed kan signere som afsenderen.
- **Hvornår den blev sendt.** v3-pakker har ingen signeret dato.
- **At afsenderen mente den til denne person.** Signaturen dækker pakken som helhed, inklusive alle dens pladser, ikke én modtager.

### 7.3 Hvad »ukendt afsender« betyder

Pakken blev åbnet, og begge signaturer bestod, men signeringsnøglerne tilhører ikke personen eller nogen kontakt, der kendes fra et v2-kort; eller pakken er i et ældre format, som ikke kan angive sin afsender; eller signaturerne blev ikke nået (afsnit 7.4). En pakke med ukendt afsender vises med en advarsel og afvises ikke: indholdet er intakt, så vidt pakkens egne kontroller rækker, men intet siger, hvem der lavede den.

I v3 kommer advarslen ved slutningen af åbningen, når signaturerne er kontrolleret, ikke ved starten.

### 7.4 En mappe stoppet undervejs

Når personen stopper åbningen af en stor mappe undervejs, beholdes de filer, der allerede er færdige, resten af pakken læses ikke, og traileren og signaturerne kontrolleres aldrig. Afsenderen vises så som ukendt (»Afsender vises ikke«), og skærmen tilføjer: »Fordi dekrypteringen blev stoppet, kunne appen ikke kontrollere, hvem der sendte denne mappe.«

De beholdte filer bestod deres chunks' AES-GCM-kontroller, så de er nøjagtigt det, som nogen med pakkenøglen skrev. Det kunne være afsenderen eller enhver anden modtager af den samme pakke. Kun en fuldt åbnet pakke får sine signaturer kontrolleret.

(At stoppe under *kryptering* af en mappe er noget andet: pakken er færdig og signeret og indeholder kun de filer, der blev færdige før stoppet.)

### 7.5 Ikke-benægtelighed: modtagere kan vise andre, hvem der signerede

v3-signaturer er almindelige digitale signaturer over pakken. En modtager kan vise pakken, sammen med dens pakkenøgle eller den åbnede trailer, til hvem som helst andre, og den person kan kontrollere, at underskriverens nøgler signerede præcis den header og det indhold. Signaturen forbliver kontrollerbar for alle, der har pakken eller den åbnede underskriverblok; den beviser, hvilke nøgler der signerede, og knytter dem kun til en person i det omfang, underskriverens kontaktkort gør det (afsnit 7.2). Det er prisen for en signatur, der dækker indholdet; v3 vælger den, så en modtager ikke kan ændre, hvad en underskriver sagde. Personer, der har brug for beskeder, som de senere kan benægte, bør ikke stole på Doughnut Forge til det.

Udenforstående, der ikke kan åbne pakken, kan ikke se, hvem der signerede den: underskriverblokken er krypteret (afsnit 4.7).

<details class="checked">
<summary>Sådan kontrolleres det</summary>

Automatiske tests kontrollerer hver række i tabellen i afsnit 7.1: personens egen pakke; at begge nøgler skal passe (én passende nøgle er ikke nok); en kontakt, der kun kendes fra et gammelt kort, vist som ukendt med en anmodning om det nye kort; en fremmed vist som ukendt; og hvert ældre format altid vist som ukendt. En anden test lader en modtager genopbygge en pakkes indhold under de oprindelige signaturer, og pakken afvises. En mappe, der stoppes undervejs, beholder sine færdige filer og viser afsenderen som ukendt. En pakke med en ændret trailer beholder intet. Yderligere tests kontrollerer, hvad kernen fortæller skærmene for hver række (kun en navngivet kontakts identitet sendes videre, og intet som helst for en fil, der ikke blev åbnet), og gengiver både computer- og telefonvinduerne for hver række og kontrollerer ordene ovenfor, og at ingen skærm påstår, at det er fastslået, hvem afsenderen er.

</details>

---

## 8. Trusselsmodel

**Kort fortalt.** En trusselsmodel opregner, hvem der kunne angribe, hvad de kunne gøre, og hvad der stopper dem. v3 er designet mod personer, der får fat i filer, ændrer dem eller gemmer dem nu for senere at angribe dem med en kvantecomputer. Den kan ikke beskytte en enhed, der allerede er kompromitteret, filer, når modtagerne har dem, eller noget som helst mod en, der har både enheden og dens adgangskode. Afsnittet begynder med en svaghed, der blev fundet og rettet før udgivelsen, og hvad den stadig betyder for identiteter, der er lavet tidligere.

### En svaghed fundet og rettet før udgivelsen

**Fejlen, med almindelige ord.** I Doughnut Forge 2.0.0 og tidligere blev selve seedet (den hemmelighed, de 24 gendannelsesord skriver ned) brugt direkte som identitetens X25519-nøgle. Den tilhørende offentlige nøgle er en del af identitetens DID, som står på hvert kontaktkort, personen deler. En stor nok kvantecomputer, hvis en sådan nogensinde bygges, kunne regne sig tilbage fra den ene offentlige nøgle til en kort liste over mulige seeds og afgøre, hvilket der er det rigtige. Ud fra seedet kunne den så genskabe hver nøgle i identiteten, postkvantenøglerne inklusive: den kunne åbne hver fil, der er forseglet til den identitet, og signere som den person. For identiteter tilføjede postkvantehalvdelen af designet derfor ingen beskyttelse mod en kvantecomputer.

**Den præcise detalje.** Før v3 var X25519-hemmeligheden selve seedet på 32 bytes (X25519-biblioteket clamper det, når det bruges), og dets offentlige nøgle, X25519(seed), er den første nøgle i hver DID (afsnit 2.2). Shors algoritme på en kvantecomputer, eller enhver anden måde at tage diskrete logaritmer på Curve25519 på, giver den clampede skalar, men kun modulo gruppeordenen. Clamping overskriver 5 bit af seedet (bit 0, 1, 2, 254 og 255). Fordi en clampet skalar er et multiplum af 8 og ligger mellem 2^254 og 2^255, har hver værdi modulo gruppeordenen højst én mulig skalar. En offentlig X25519-nøgle viser ikke sit fortegn, så én offentlig nøgle efterlader højst 64 kandidatseeds. Hver kandidat kan billigt kontrolleres mod offentlige værdier: den offentlige ML-KEM-768-nøgle i den samme DID, som laves ud fra seedet gennem HKDF, og Ed25519-, ML-DSA-87- og ML-KEM-1024-nøglerne på et v2-kort. Det rigtige seed findes med sikkerhed. Ud fra det følger, gennem deres HKDF-etiketter, de private ML-KEM-768-, ML-KEM-1024- og ML-DSA-87-nøgler og nøglen til kontaktlageret, og Ed25519-nøglen, som også brugte seedet direkte som sin hemmelige RFC 8032-nøgle. (Den offentlige Ed25519-nøgle alene afslørede ikke seedet, fordi Ed25519's signeringsskalar laves ud fra SHA-512 af seedet.) Det samme gælder for enhver, der finder en klassisk måde at tage diskrete logaritmer på Curve25519.

**Sådan blev den fundet.** Fejlen blev fundet ved en uafhængig intern granskning, udført af AI-granskere, der ikke havde set designarbejdet, mens de kontrollerede denne whitepaper mod appens kode, og den blev eftervist af en anden AI-gransker, som ikke havde fået det første fund at vide. Ingen ekstern audit af menneskelige kryptografer har fundet sted endnu.

**Rettelsen.** I v3 laves hver nøgle ud fra seedet gennem HKDF-SHA256 med sin egen etiket, og seedet bruges aldrig direkte som nøgle til noget nyt; kun i hukommelsen, for at åbne det, der blev forseglet til den gamle nøgle. De to nøgler, der brugte det direkte, har nu deres egne etiketter: `doughnut-forge v3 x25519 secret` for X25519-hemmeligheden og `doughnut-forge v3 ed25519 seed` for den hemmelige Ed25519-nøgle, hver 32 bytes fra HKDF-SHA256 uden salt (afsnit 2.2). Hver offentlig nøgle, appen offentliggør, laves nu ud fra seedet gennem HKDF, så ingen offentlig værdi afslører seedet. En diskret logaritme på den nye offentlige X25519- eller Ed25519-nøgle giver kun den nøgles HKDF-output; at komme derfra til seedet ville også kræve, at HKDF-SHA256 blev vendt om, så der er ingen kandidatseeds at kontrollere. At bryde X25519 åbner så kun X25519-halvdelen af en nøgleplads, og ML-KEM-halvdelen er stadig nødvendig, som det hybride design har til hensigt. Gendannelsesordene ændres ikke, så ingen laver en ny sikkerhedskopi. Hver identitets DID og kontaktkode ændres én gang (afsnit 2.3). For at åbne filer, der er forseglet til den gamle nøgle (filer lavet før v3 og nye filer fra personer, der stadig har det gamle kort), laver appen stadig den gamle X25519-nøgle ud fra seedet, kun i hukommelsen, og offentliggør den aldrig.

**Hvem der er berørt.** Nøgler offentliggjort af Doughnut Forge 2.0.0 og tidligere udgivelser og af testversioner af v3 lavet før rettelsen. v3 er den første udgivelse, hvor disse nøgler er rettet. Alt, der er offentliggjort under de gamle nøgler, forbliver udsat. Overalt, hvor en identitets gamle DID er skrevet ned, kunne en person med en stor nok kvantecomputer i fremtiden genskabe identitetens seed og dermed hver nøgle, gamle som nye. Den gamle DID står i, eller beskytter:

- hvert kontaktkort, der er delt før rettelsen (v1-kort og v2-kort fra testversioner), og enhver DID, der er vist, kopieret eller taget skærmbillede af;
- headeren i hver fil i ældre format (engine 1), som nævner hver modtagers DID i klartekst;
- hver fil sendt til en kontakt, som appen kun kender fra et gammelt (v1) kort, også filer sendt med v3: filens nøgleplads er forseglet til X25519-nøglen i kontaktens gamle DID, så den forbliver udsat på samme måde; et nyt kort fra den samme identitet ændrer ikke på det; kun hvis kontakten laver en ny identitet, ændres det.

For en sådan identitet ville dette åbne hver fil, der er forseglet til den, i ethvert format, også filer forseglet til dens nye nøgler efter v3, og ville lade angriberen signere som den person. Appen kan ikke kalde en DID tilbage, der er sluppet ud. For disse identiteter er nye gendannelsesord (en ny identitet, hvis nye kort deles igen) den eneste løsning. Identiteter lavet med v3 og identiteter, hvis gamle DID aldrig har forladt enheden, er ikke berørt.

### 8.1 Hvad v3 er designet til at beskytte mod

| Angriber | Beskyttelse |
|---|---|
| En, der får fat i en pakke (et mistet USB-stik, en kopieret e-mail, en mappe i skyen) | Kan ikke læse indholdet eller navnet, se, om det er en fil eller en mappe (en note sendes som tekst, så det ses, at det er en note), se, hvem den er til, eller hvem der signerede den, eller se, hvor mange personer den er til, ud over det udfyldte trin, undtagen det nøjagtige antal modtagere, der kun kendes fra et gammelt kort (afsnit 8.3) |
| En, der gemmer pakker nu for at bryde dem senere med en kvantecomputer | Hver nøgleudveksling omfatter ML-KEM; hver v3-signatur omfatter ML-DSA-87; siden v3 afslører et brud på en X25519- eller Ed25519-nøgle ikke seedet. Ikke for en identitet, hvis DID fra før v3 er blevet delt, for engine 1-filer, hvis header nævner den gamle DID, eller for en nøgleplads forseglet til en kontakt, der kun kendes fra et gammelt kort (afsnit 3.2): se »En svaghed fundet og rettet før udgivelsen« |
| En, der ændrer, afkorter, omordner, forlænger eller splejser en pakke | Afvist, uden at noget beholdes (afsnit 4.8; se afsnit 8.2 om appen, der stoppes under åbning) |
| En modtager, der omskriver indhold under underskriverens signaturer | Afvist: signaturerne dækker indholdet |
| En, der bygger én pakke, som åbnes forskelligt for forskellige modtagere | Afvist af nøglecommitmentet |
| En, der laver et falsk kontaktkort i en vens navn | Kortet viser en anden kontaktkode v2, og appen viser den, når kortet tilføjes. Det falske kort opdages kun, når personen sammenligner koderne (afsnit 6.3). Tilfældene ved lanceringen af 3.0.0 er opregnet under denne tabel. |
| En med indstillingsfilen, der gætter adgangskoder | Hvert gæt koster en Argon2id-kørsel med 256 MiB og 3 gennemløb, når identiteten er låst op i 3.0.0; en indstillingsfil eller kopi fra før det koster stadig 19 MiB og 2 gennemløb pr. gæt (afsnit 5.4) |
| En konstrueret fil, der skal få appen til at gå ned eller opbruge hukommelsen | Header-, chunk- og metadatalængder og Argon2-indstillingerne kontrolleres mod faste grænser før brug. Åbningen stopper, før enheden løber tør for lagerplads eller hukommelse, og fjerner det, den skrev (afsnit 4.8); se afsnit 8.2 for, hvad det stadig koster. |

Falske kontaktkort ved lanceringen af 3.0.0:

1. Hver DID ændres én gang, så hver vens første nye kort enten tilføjes som en ny kontakt eller erstatter vennens gamle kontakt gennem »Opdater kontaktkort«; i begge tilfælde vises kortets kontaktkode.
2. Et falsk nyt kort kan erstatte en kontakt, der kun kendes fra et gammelt kort, på samme måde og opdages kun, når koderne sammenlignes.
3. Indtil et falsk kort er fundet og fjernet, viser filer, der er signeret af den, der lavede det, vennens navn, og filer sendt til den kontakt forsegles til nøglerne på det falske kort: hvis det har sin ophavspersons egen DID, kan ophavspersonen åbne dem og vennen ikke; hvis det kopierer vennens DID, kan ingen af dem.
4. Et kort, der gentager en DID, som allerede er gemt for en kontakt, afvises, hvis den kontakt blev gemt med en signeringsnøgle. Det hjælper ikke ved lanceringen af 3.0.0: hver ven er stadig gemt under sin gamle DID, så et falsk kort, der kopierer vennens nye DID, accepteres, som en ny kontakt gennem »Tilføj kontakt« eller som en erstatning gennem »Opdater kontaktkort«. Det samme gælder for et kort, der gentager vennens gemte DID, når den kontakt blev gemt uden en signeringsnøgle (et gammelt kort, der ikke havde sin egen signeringsnøgle). I hvert tilfælde viser appen kortets kontaktkode; filer sendt til den kontakt kan derefter ikke åbnes af nogen af dem.

### 8.2 Hvad den IKKE beskytter mod

- **En kompromitteret enhed.** Malware eller nogen med fuld kontrol over enheden, mens appen er låst op, kan læse seedet, adgangskoden, åbnede filer og alt på skærmen. Ingen app kan beskytte mod sin egen platform.
- **En, der har adgangskoden og enheden, eller de 24 gendannelsesord.** Hver af disse giver identiteten.
- **Enhedens kode på iPhone og iPad**, hvor oplåsning med Face ID eller Touch ID er slået til: iOS accepterer koden i stedet for Face ID eller Touch ID.
- **Modtagere.** Alle, der kan åbne en pakke, kan gemme, kopiere, videresende eller offentliggøre det, der er i den, og kan vise andre, hvem der signerede den (afsnit 7.5).
- **Metadata uden for pakken.** Filens størrelse: den samlede størrelse er synlig, og fordi headeren, hver chunks indramning (21 bytes: flaget, længden og tagget) og traileren på 7.331 bytes har kendt størrelse, kan indholdets komprimerede størrelse udregnes nøjagtigt ud fra den; dens navn på disken (som standard det oprindelige navn uden endelse plus `.vlt2`, for eksempel `report.vlt2`; omdøb den, hvis navnet er privat), de datoer, filsystemet giver den, hvor den opbevares, og hvem den sendes til gennem andre apps. Komprimering betyder, at hvor en angriber kan vælge en del af indholdet, kan forskelle i størrelse afsløre noget om resten.
- **Sidekanaler, som platformen styrer.** En sidekanal er information, der lækker fra, hvordan en enhed arbejder, snarere end fra hvad den udsender: timing, strømforbrug, cache- og hukommelsesadfærd, styresystemets swap og nedbrudsdumps, skærmbilleder taget af systemet, og hvad andre apps kan se. Appen bruger biblioteker, der sigter mod at køre i konstant tid, og sletter de fleste hemmeligheder, den har, når de ikke længere bruges. Nogle kortlivede kopier, lavet inde i biblioteker og i dele af appens egen kode (for eksempel mens en fil åbnes, eller mens en ny identitet laves), slettes ikke. Appens kerne sletter gendannelsesord, den læser (ved gendannelse, nulstilling af adgangskoden eller kontrol af ordene), når den har brugt dem; ordene til en ny identitet, som laves for at blive vist, slettes ikke. Den sletter adgangskoden, når den har brugt den, bortset fra at den efter en oplåsning beholder adgangskoden, indtil appen låses (afsnit 9.1). Gendannelsesordene og adgangskoden passerer også gennem appens skærme, når de vises eller indtastes; den hukommelse styres af systemets WebView og kan ikke låses eller slettes af appen.
- **En mistet adgangskode uden gendannelsesord.** Der er ingen server og ingen nulstilling, der ikke kræver gendannelsesordene. Identiteten og hver pakke, der kun er forseglet til den, kan ikke åbnes igen.
- **Ukrypterede kopier.** Den oprindelige fil bliver, hvor den var, efter kryptering, og åbnede filer er almindelige filer. Det er op til personen at slette dem. På SSD'er er det ikke sikkert, at de gamle data er væk, når de slettes eller overskrives.
- **Gamle formater.** Filer lavet før v3 beholder deres ældre beskyttelse: deres signaturer dækker ikke indholdet, og de vises altid som fra en ukendt afsender.
- **At appen stoppes, mens en fil åbnes.**
  På Mac og Windows bliver der, hvis selve appen stoppes under åbningen (et nedbrud eller en tvungen afslutning), liggende en midlertidig fil eller mappe med navnet `.forge-partial-…` (skjult på Mac, synlig på Windows) i destinationsmappen, indtil appen starter næste gang og fjerner den (afsnit 4.8). Den indeholder den del, der allerede er dekrypteret, før signaturerne blev kontrolleret. Indtil da kan alle, der kan læse den mappe, læse den; hvis mappen ikke kan nås ved den start, bliver elementet liggende, og appen siger, hvor det er. En normal afslutning fjerner det med det samme. På iPhone, iPad og Android åbner appen filer i sin egen private mappe og tømmer den, hver gang den starter, så intet efterlades i en mappe, personen kan se.
- **En konstrueret pakke, der opbruger hukommelse eller lagerplads.**
    En konstrueret pakke kan dekomprimeres til langt mere end sin egen størrelse. Appen stopper den, før enheden løber tør (afsnit 4.8), og fjerner det, den skrev, men indtil da optager den enhedens lagerplads eller hukommelse, og andre apps kan kortvarigt have mindre. Noter i det nye format kontrolleres mod deres signaturer, før de dekomprimeres. Filer og mapper i det nye format skrives, mens de læses, og kontrolleres til sidst; pakker i ældre formater (engine 1 og engine 2) har kun en signatur over headeren, ikke over deres indhold. Alle kan lave en sådan pakke til enhver, hvis DID eller kontaktkort de har.
- **En fremtidig kvantecomputer, for identiteter, hvis gamle DID er blevet delt.** For en identitet, hvis DID eller kontaktkort fra før v3 er blevet delt, og for hver engine 1-fil, hvis header nævner den DID, kunne en stor nok kvantecomputer genskabe seedet og hver nøgle og åbne det, der er forseglet til den identitet. Nye gendannelsesord (en ny identitet) er den eneste løsning (»En svaghed fundet og rettet før udgivelsen« ovenfor). Det samme gælder for en fil sendt til en kontakt, som appen kun kender fra et gammelt kort, selv fra en v3-afsender: den nøgleplads er forseglet til kontaktens gamle DID (afsnit 3.2). At opdatere kontakten med kontaktens nye kort fjerner ikke dette, fordi kontaktens seed, og dermed de nye nøgler, kan genskabes ud fra den gamle DID; kun hvis kontakten laver en ny identitet og deler dens kort, fjernes det for senere filer.
- **Ingen forward secrecy og ingen tilbagekaldelse.** Filer forsegles til hver modtagers langlivede nøgler, der er lavet ud fra seedet (kun afsenderens side af hver nøgleplads er ny), så alle, der senere får de 24 gendannelsesord eller seedet, kan åbne enhver fil, der er sendt til den identitet, og som de har gemt en kopi af. En lækket identitet kan ikke tilbagekaldes eller udskiftes, undtagen ved at lave en ny identitet, og gamle filer forbliver læsbare under den gamle.
- **Svagheder, der endnu ikke er kendt** i de anvendte algoritmer eller biblioteker. Det hybride design begrænser skaden ved én brudt algoritme, for identiteter, der ikke er ramt af begrænsningen ovenfor; det kan ikke udelukke fejl i begge.

### 8.3 Hvad der kan ses uden nøglen (en v3-pakke)

| | Uden nøglen |
|---|---|
| Filens indhold og oprindelige navn | Skjult |
| Fil eller mappe | Skjult (en note sendes som tekst, så det ses, at det er en note) |
| Hvem den er til, hvem der signerede den | Skjult |
| Hvor mange personer der kan åbne den | Kun det udfyldte trin: 4, 8, 16, 32, 64, derefter multipla af 64 |
| Hvor mange modtagere der kendes fra et gammelt kort | Synligt, nøjagtigt (ikke hvem): udfyldningen tilføjer aldrig pladser til gamle kort, så dette tal er ikke skjult. Det falder, efterhånden som folk deler deres nye kort |
| Længden af det oprindelige navn | Kun metadataenes udfyldte trin (512 bytes, 1 KiB, 2 KiB, ...) |
| Størrelse | Synlig: den samlede filstørrelse, hvorfra indholdets komprimerede størrelse kan udregnes nøjagtigt (headeren, hver chunks 21 bytes indramning og traileren på 7.331 bytes har kendt størrelse) |
| At det er en Doughnut Forge-fil, engine 3, suite 1 | Synligt |
| Datoer | Ingen indeni, undtagen i en mappe (hver fils tidspunkt for seneste ændring, som kun modtagere kan læse) |

<details class="checked">
<summary>Sådan kontrolleres det</summary>

Beskyttelserne i afsnit 8.1 testes hver især i det afsnit, der er nævnt ved siden af dem. Derudover gennemsøger automatiske tests de gemte bytes i en hel v3-pakke, dens pladser, commitment og trailer, et v2-kort og en version 2-identitetsblob og kontrollerer, at ingen af dem deler nogen sekvens på 8 bytes med en hemmelighed. For hele pakken er disse hemmeligheder pakkenøglen, de tre undernøgler lavet ud fra den, afsenderens seed og de hemmelige Ed25519-, ML-DSA-87-, ML-KEM-768- og ML-KEM-1024-nøgler lavet ud fra det, og modtagerens seed og hemmelige ML-KEM-nøgler; for v2-kortet seedet og dets hemmelige Ed25519-, ML-DSA-87- og ML-KEM-1024-nøgler; for identitetsblobben seedet og nøglen lavet ud fra adgangskoden. Konstruerede længder og Argon2-indstillinger uden for intervallet afvises, før der udføres noget arbejde, uden at appen går ned.

</details>

---

## 9. Forskelle mellem platforme

**Kort fortalt.** Kryptografien er den samme på alle platforme: én fælles kerne, de samme formater og de samme bytes. Det, der er forskelligt, er, hvordan hver platform beskytter appens filer, og hvordan oplåsning med fingeraftryk eller ansigt fungerer. Android beskytter appens filer anderledes end iPhone, og denne whitepaper påstår ikke, at Android har iPhones filbeskyttelse.

### 9.1 Det samme overalt

- Én Rust-kerne udfører al kryptografien på alle platforme: den samme kode, de samme formater, de samme bytes. En pakke, et kort eller en identitet, der er lavet på én platform, kan åbnes på alle andre.
- Identitetsblobben, det krypterede kontaktlager og indstillingsfilen har det samme format overalt.
- Mens appen er låst op, holdes seedet i hukommelse beskyttet af libsodium og slettes, når appen låses. Kernen beholder også adgangskoden, i almindelig hukommelse, og sletter den, når appen låses.
- Gendannelsesord gendanner den samme identitet på enhver platform.

### 9.2 Hvor identiteten opbevares, og hvordan oplåsning fungerer

| Platform | Identitetsblob | Oplåsning | Ekstra beskyttelse fra platformen |
|---|---|---|---|
| **iPhone og iPad** | I appens indstillingsfil | Adgangskode eller Face ID / Touch ID, hvis det er slået til. Adgangskoden (ikke seedet) opbevares så i iOS-nøgleringen, kun på denne enhed, og kan kun læses, mens enheden er låst op; iOS frigiver den efter Face ID, Touch ID eller enhedens kode. | Hver appfil bruger iOS-databeskyttelsen »Complete«: ulæselig, mens enheden er låst. Indstillingsfilen udelades af sikkerhedskopier. Privatlivsdække i appskifteren. |
| **Android** | I appens indstillingsfil, i appens private mappe | Adgangskode eller oplåsning med fingeraftryk eller ansigt, hvor telefonen har stærk biometri registreret. Adgangskoden opbevares krypteret under en Android Keystore-nøgle, der kræver stærk biometri, fingeraftryk eller ansigt, ved hver brug, uden at telefonens pinkode kan bruges i stedet. Hvis et nyt fingeraftryk eller ansigt tilføjes, bliver den nøgle ubrugelig, og appen beder så om adgangskoden og siger hvorfor. | Lager krypteret med loginoplysningerne (credential-encrypted storage): ulæseligt efter en genstart indtil telefonens første oplåsning, men læseligt, mens telefonen er låst, efter det. Ingen sikkerhedskopiering af appen og ingen overførsel fra enhed til enhed. Udgivelsesversioner blokerer skærmbilleder og optagelser. |
| **Mac** | I appens indstillingsfil | Kun adgangskode | macOS App Sandbox. Indstillingsfilen udelades af Time Machine-sikkerhedskopier. |
| **Windows** | I appens indstillingsfil | Kun adgangskode | Ingen, der er specifik for appen. |
| **Linux** | Linux er endnu ikke en understøttet platform; intet påstås for den. | | |

### 9.3 Android er ikke iOS

Android har intet, der svarer til den iOS-databeskyttelsesklasse, som iPhone bruger til appens filer. På en Android-telefon, der er låst, men har været låst op siden sin seneste genstart, kan en angriber, der kan komme forbi Androids egen adskillelse af apps (en rootet telefon eller en telefon med en udnyttet sårbarhed), læse appens filer. Pakkerne, identitetsblobben og kontaktlageret er stadig krypteret af appen og kræver personens nøgler eller adgangskode. DID'en og visningsnavnet i indstillingsfilen er ikke krypteret, og en fil, appen lige har åbnet, kan læses i dens private mappe, indtil appen tømmer den (når dekrypteringsvinduet lukkes, efter at filen er delt eller gemt, eller ved næste start). Intet i appens tekst påstår, at Android har databeskyttelse som i iOS.

På Android viser appen, hvis telefonens System WebView er ældre end version 111, kun en skærm, der beder personen opdatere den fra Google Play; dens knap åbner Google Play, og appen selv opretter ingen forbindelse.

### 9.4 Biometri på computere

Kode til oplåsning med biometri (fingeraftryk eller ansigt) på computere findes, men er slået fra: Rust-kernen nægter at frigive en gemt adgangskode på computere, og skærmene tilbyder det ikke på Mac eller Windows.

### 9.5 Samme bytes på hver processor

Et bibliotek kan i sjældne tilfælde beregne forskellige resultater på forskellige processorer. Postkvantetestene (afsnit 11) kører derfor på hver processorfamilie, appen udgives til: Mac arm64 (alle tests), Mac x86_64 og iOS-simulatoren (NIST-testdataene, krydstjekket med libcrux, nøgle-, format- og ændringstestene; de frosne v3-testfiler), Android arm64 og armv7 (de samme tests, kørt på en Pixel 6a, hvor testdataene kontrolleres fil for fil mod byggemaskinens kopi før kørslen, og antallet af kontrollerede testvektorer og filer sammenlignes) og Windows x86_64 (de samme tests, kørt i udgivelsesversionen på Windows, før Windows-appen bygges). iPhone- og iPad-hardware kontrolleres gennem selve appen: med 3.0.0 åbner filer, der er krypteret på en Mac og på en Android-telefon, på en iPhone og en iPad, og filer, der er krypteret dér, åbner på de andre.

### 9.6 Oplåsningstid

Mediantid for én Argon2id-kørsel med v2-indstillingen (256 MiB, 3 gennemløb, 1 bane), fem kørsler hver: Mac arm64 355 ms; Android-emulator (arm64) 440 ms; iOS-simulator 793 ms; Pixel 6a 597 ms med den 64-bit-version, telefonen kører, og 2.304 ms med 32-bit-versionen, som kun telefoner uden 64-bit-understøttelse kører. Tiden på en rigtig iPhone blev ikke målt for sig. Langsommere telefoner tager længere tid; indstillingen er gemt i blobben, så intet går i stykker.

<details class="checked">
<summary>Sådan kontrolleres det</summary>

Automatiske tests læser Android-appens indstillinger og kode. De kontrollerer, at udgivelsesversioner blokerer skærmbilleder og optagelser og slår sikkerhedskopiering af appen og overførsel fra enhed til enhed fra. De kontrollerer også, at udgivelsesversioner udelader tilladelserne til at bruge internettet og til at se netværksforbindelser. Det kontrolleres, at oplåsning med fingeraftryk eller ansigt kræver stærk biometri ved hver brug. På Mac, iPhone og iPad kontrollerer tests, at indstillingsfilen er markeret til at blive udeladt af sikkerhedskopier. Det kontrolleres, at kernen afviser biometrivejen på computere. Oplåsningstiderne blev målt manuelt, fem kørsler på hver platform, med medianen angivet.

</details>

---

## 10. Tilfældighed

**Kort fortalt.** Hver tilfældig værdi, appen bruger til v3, for eksempel nøgler, kommer direkte fra styresystemets sikre tilfældighedsgenerator gennem én lille del af appen. Hvis styresystemet ikke kan levere tilfældige bytes, stopper handlingen; appen falder aldrig tilbage på noget svagere.

### 10.1 Én kilde

Hver tilfældig værdi, v3-koden bruger, kommer fra styresystemets sikre tilfældighedsgenerator gennem ét lille modul bygget på `getrandom`-biblioteket. Hvert træk går direkte til styresystemet; intet seedes, intet caches, og intet træk genbruges til to formål. Hvis styresystemets kilde fejler, fejler handlingen; den falder aldrig tilbage på svagere bytes. Modulet kontrollerer også, at kilden svarer, før et job starter, så et job fejler, før det begynder, snarere end undervejs.

### 10.2 Hvad der trækkes

| Værdi | Bytes | Hvornår |
|---|---|---|
| Pakkenøgle (DEK) | 32 | hver pakke |
| file_salt | 32 | hver pakke |
| Fremskridts-ID (gemmes ikke) | 16 | hver pakke |
| Efemær X25519-hemmelighed | 32 | hver plads, rigtig eller attrap |
| ML-KEM-indkapslingstilfældighed m | 32 | hver plads, rigtig eller attrap |
| Seed til engangs-ML-KEM-1024-nøgle | 64 | hver attrapplads |
| Engangs-X25519-hemmelighed | 32 | hver attrapplads |
| Attrappens indpakkede værdi | 32 | hver attrapplads |
| Træk til blandingen | 4 hver, flere ved afvisning | hver pakke |
| ML-DSA-hedgingtilfældighed | 32 | hver pakkesignatur og hvert kort |
| Salt og nonce til identitetsblob v2 | 16 + 12 | hver indpakning |
| Seed til ny identitet | 32 | hver ny identitet |
| Kontaktlagerets nonce | 12 | hver lagring af kontaktlageret |
| Positioner i kontrollen af gendannelsesord | 1 pr. position, flere ved afvisning | hver kontrol af gendannelsesord |
| Midlertidigt outputnavn (`.forge-partial-…`) | 8 | hver midlertidig fil eller mappe |
| Optegnelsesmappe for hver kørsel af appen | 8 | hver start |
| Navn på indbakkemappe til en fil delt ind i appen (Android) | 16 | hver fil, der deles ind eller vælges |

<details class="checked">
<summary>Sådan kontrolleres det</summary>

Automatiske tests forsegler mange nøglepladser og identitetsblobs og kontrollerer, at hver tilfældig værdi er ny hver gang, og at værdier trukket til forskellige formål ikke deler nogen bytes. Det kontrolleres, at tilfældighedskilden svarer og giver forskelligt output hver gang.

</details>

---

## 11. Test

**Kort fortalt.** Hver ændring af kryptografien blev skrevet test først. Postkvantealgoritmerne kontrolleres mod NIST's egne testdata og mod en anden, uafhængig implementering. Eksempelfiler i hvert tidligere format, som appen stadig læser, opbevares sammen med testene, og hver ny version skal kunne åbne dem.

### 11.1 NIST-testdata

Et udvalg af NIST's ACVP-testvektorer (offentliggjorte kendte svar, hentet den 13. november 2026, med deres kilde og hashen af den fulde NIST-fil registreret) køres for ML-KEM-768 og ML-KEM-1024 (nøglegenerering, indkapsling, afkapsling) og ML-DSA-87 (nøglegenerering, signering, kontrol af signaturer). Testdatafilerne er fastlåst med hash.

### 11.2 Krydstjekket med libcrux

Appens RustCrypto-kode sammenlignes med libcrux, en uafhængig implementering, der kun bruges i tests. For 3 faste og 200 nye tilfældige seeds hver skal begge give identiske offentlige ML-KEM-768- og ML-KEM-1024-nøgler, ciffertekster og fælles hemmeligheder, åbne hinandens ciffertekster og være enige om FIPS 203's resultat ved implicit afvisning (implicit rejection) for en ændret ciffertekst; og identiske offentlige ML-DSA-87-nøgler og signaturer ud fra samme seed og tilfældighed, hvor hver accepterer den andens signaturer, og RustCrypto afviser dem for en anden besked. libcrux skal også, når den selv afleder identitetens nye nøgler, få de samme nøgler.

### 11.3 Frosne testfiler, fastlåst med hash

Hvert tidligere format, appen stadig læser, har frosne testfiler, der er lavet én gang af en generator og aldrig genereres igen: engine 1- og engine 2-pakker, identitetsblobs, gendannelsesord, kontaktlagre, indstillingsfiler og et v1-kort. v3 tilføjer frosne pakker (en note, en fil med én modtager med gammelt kort, en mappe, der strækker sig over to chunks), et v2-kort, en v2-identitetsblob og en pakke forseglet til en anden persons v2-kort, og til nøglerettelsen i afsnit 8 et v2-kort lavet med de nye nøgler, pakker (engine 2 og v3) forseglet til de nye nøgler og de forventede nye nøgler og DID'er for testidentiteterne. SHA-256 af hver frossen fil er fastlåst, og testene fejler, hvis en fil ikke er fastlåst eller er ændret. Hver senere version skal fortsat kunne åbne dem alle.

### 11.4 Ændringstests

Hvert af disse afvises, og intet beholdes: en pakke afkortet ved hver chunkgrænse, inde i en chunk, ved traileren og én byte for tidligt; én byte efter traileren; hver anden værdi af hver chunks flag; én ændret byte i saltet, en plads, commitmentet, metadataene, en chunks længde, ciffertekst og tag samt traileren; en ukendt suite; konstruerede længder; et antal pladser, der ikke er et udfyldt antal; en modtager, der genopbygger indholdet under underskriverens signaturer; en pakke med to nøgler; en plads flyttet til en anden fil; en falsk X25519-nøgle af lav orden; en ændret modtagernøgle.

### 11.5 Format- og rundturstests

Opbygningen kontrolleres byte for byte, med udfyldningsreglerne, attrappladserne, at blandingen er fair, at to forseglinger af den samme fil ikke deler andet end opbygningen, og at pakker kun kan åbnes af deres afsender og modtagere.

### 11.6 Lækagetests

De gemte bytes i en v3-pakke (header, pladser, commitment, trailer), et v2-kort og en v2-identitetsblob kontrolleres for ikke at dele nogen sekvens på 8 bytes med en hemmelighed: for hele pakken pakkenøglen, de tre undernøgler lavet ud fra den, afsenderens seed og de hemmelige Ed25519-, ML-DSA-87-, ML-KEM-768- og ML-KEM-1024-nøgler lavet ud fra det, og modtagerens seed og hemmelige ML-KEM-nøgler; for v2-kortet seedet og dets hemmelige Ed25519-, ML-DSA-87- og ML-KEM-1024-nøgler; for identitetsblobben seedet og nøglen lavet ud fra adgangskoden.

### 11.7 Granskninger

Hver del af arbejdet blev gransket af en AI-gransker, der ikke havde set arbejdet, og hvert problem, disse granskninger fandt, blev rettet eller rejst over for udvikleren, før arbejdet blev flettet ind. Før udgivelsen granskede en ny AI-gransker hele udgivelsen, med en anden gennemgang, der læste hele koden, som læser og skriver v3-filer, og en yderligere AI-granskning ledte efter alt, som de sidste ændringer før udgivelsen havde ødelagt. Dette er interne granskninger, udført af AI-granskere, ikke en ekstern audit: ingen audit af menneskelige kryptografer har fundet sted endnu.

### 11.8 Fulde kontroller

De fulde kontroller bestod for 3.0.0 på Mac, sammen med Android-testene. På Windows kører de samme tests i udgivelsesversionen, før Windows-appen bygges.

<details class="checked">
<summary>Sådan kontrolleres det</summary>

Testene beskrevet her opbevares sammen med appens kode. De tests, der dækker en ændring, kører med den ændring, og hele sættet kører på de platforme, der er nævnt i afsnit 9.5, før udgivelsen. De frosne testfiler er fastlåst med deres hashes, så en ændret eller nygenereret fil får testene til at fejle.

</details>

---

## 12. Kompatibilitet med ældre formater

**Kort fortalt.** Hver `.vlt2`-fil og hver identitet, hvert gendannelsesord og hver kontakt, der er lavet af en tidligere version, fortsætter med at virke uden et nyt trin. Den ene synlige ændring: hver identitets DID og kontaktkode ændres én gang (afsnit 2.3), så kontakter skal have det nye kort, før filer kan vise afsenderens navn. Gamle filer ændres aldrig. Nye filer kan ikke åbnes i ældre versioner af appen, som viser en fejl (i 2.0.0 »Kunne ikke gøres færdig«) og ikke ændrer noget; det er nok at opdatere til v3, når den er tilgængelig i personens appbutik.

### 12.1 Hvad der fortsat virker

| Hvad en person har | Efter v3 |
|---|---|
| Pakker lavet før v3 (engine 1 og engine 2; de ender på `.vlt2`, ligesom v3-filer) | Kan åbnes som før, for altid. Vises som »Afsender vises ikke« med »Denne fil er lavet med en ældre version af Doughnut Forge, så den oplyser ikke, hvem der sendte den.«, også fra en kontakt eller fra personen selv. |
| Identitetsblob v1 | Låses op som før; indpakkes igen som v2, bundet til den nye DID, ved næste oplåsning uden et nyt trin |
| 24 gendannelsesord | Uændrede; gendannelse giver det samme seed, den nye DID og hver nøgle |
| Personens egen DID, eget kontaktkort og egen kontaktkode | Ændres én gang, ved den første oplåsning i v3 (afsnit 2.3). Filer forseglet til det gamle kort kan stadig åbnes. Kontakter, der har det gamle kort, skal have det nye, før filer fra personen kan vise personens navn |
| Kontaktlager | Åbnes som før; kun nye valgfrie felter |
| v1-kontaktkort | Importeres som før; filer fra de kontakter vises som ukendt afsender, indtil de deler et v2-kort |
| Gemte kontakter | Beholdes og kan stadig sendes til (en ML-KEM-768-plads forseglet til den gamle DID). Hvis et v2-kort med en ny DID vælges i »Opdater kontaktkort«, erstattes kontakten, og dens navn beholdes; sammenlign dens kontaktkode. |
| Indstillinger for fingeraftryk, ansigt, Face ID og Touch ID | Uændrede |

### 12.2 Hvad der sker ved lagring

Appen omskriver aldrig en eksisterende pakke. Hver pakke, den laver fra v3 og frem, er en v3-pakke, også når en person åbner en gammel fil og krypterer den igen. Gamle filer på disken ændres aldrig.

### 12.3 Ældre apps og nye filer

- En ældre app kan ikke åbne v3-pakker eller en v2-identitetsblob og afviser et v2-kort som en version, der ikke understøttes (kontrolleret i produktionsudgivelsens kode; fremadkontrollen tester ikke kort). Intet skrives, og intet går tabt.
- De fire udgivne versioner, der er kontrolleret, 2.0.0 (produktionsudgivelsen), 0.4.44, 0.4.42 og 0.4.41, afviser hver en v3-pakke og skriver intet. (Kontrolleret ved at køre hver versions engine på Mac mod hver frossen v3-pakke: hver fejler med en fejl, der nævner den engine, der ikke understøttes, og skriver intet i destinationen eller ved siden af filen.) Fra og med denne udgivelse meldes en fil fra en endnu nyere version som »Lavet med en nyere version«.
- En v2-identitetsblob i en ældre app (kun muligt ved nedgradering på en testmaskine) fejler som en forkert adgangskode; gendannelsesordene gendanner stadig identiteten.
- v3 når hver appbutik for sig, efterhånden som hver butik gør den tilgængelig. Indtil den når en persons butik, kan den persons app ikke åbne v3-filer, som beskrevet ovenfor, og intet går tabt; efter opdateringen kan de samme filer åbnes.

<details class="checked">
<summary>Sådan kontrolleres det</summary>

Frosne filer fra hvert tidligere format, der stadig læses (engine 1- og engine 2-pakker, version 1-identitetsblobs, gendannelsesord, kontaktlagre, indstillingsfiler og et v1-kort), opbevares uændret og åbnes af hver ny versions tests. Filer lavet af den forrige udgivelses kode opbevares og åbnes også, mapper inklusive. Tests kontrollerer, at en pakke, et kort eller en identitet fra en nyere version meldes som »Lavet med en nyere version«, og at en ældre app læser en version 2-identitets navn og derefter ikke kan låse den op, som ved en forkert adgangskode. Produktionsudgivelsen, 2.0.0, og tre tidligere, 0.4.44, 0.4.42 og 0.4.41, kontrolleres hver for at afvise hver frossen v3-testfil med en fejl, der nævner den engine, der ikke understøttes, og for ikke at skrive noget i destinationen eller ved siden af filen, mens de stadig åbner filer lavet af den nuværende kode i de formater, de kender.

</details>

---

## 13. Biblioteker

**Kort fortalt.** Doughnut Forge bruger velkendte open source-biblioteker til hver algoritme og skriver ikke sine egne chifre. Måden, de kombineres på (afsnit 4 til 6), er appens egen kode.

Fra appens låste liste over biblioteksversioner til udgivelsen 3.0.0.

| Formål | Bibliotek | Version |
|---|---|---|
| AES-256-GCM | aes-gcm (RustCrypto) | 0.10.3 |
| Argon2id | argon2 (RustCrypto) | 0.5.3 |
| ML-KEM-768 og ML-KEM-1024 | ml-kem (RustCrypto) | 0.3.2 |
| ML-DSA-87 | ml-dsa (RustCrypto) | 0.1.2 |
| X25519 | x25519-dalek | 2.0.1 |
| Ed25519 | ed25519-dalek | 2.2.0 |
| Curve25519 | curve25519-dalek | 4.1.3 |
| HKDF | hkdf (RustCrypto) | 0.12.4 |
| SHA-256 og SHA-512 | sha2 (RustCrypto) | 0.10.9 |
| Sammenligning i konstant tid | subtle | 2.6.1 |
| Styresystemets tilfældighedskilde | getrandom | 0.2.17 (appens eget modul til tilfældighed; andre biblioteker bringer også 0.3.4 og 0.4.3 ind i bygget) |
| Gendannelsesord | bip39 | 2.2.2 |
| Hemmeligheder i hukommelsen | secrets (libsodium) | 1.3.0 |
| Sletning af hemmeligheder fra hukommelsen | zeroize | 1.9.0 |
| Komprimering | zstd | 0.13.4 |
| Kun til krydstjek i tests, aldrig i appen | libcrux-ml-kem, libcrux-ml-dsa | 0.0.11 |

<details class="checked">
<summary>Sådan kontrolleres det</summary>

Versionerne ovenfor er læst fra appens låste liste over biblioteker, som fastlægger den nøjagtige version af hvert bibliotek i hvert build. En automatisk test kontrollerer, at komprimeringsbibliotekerne forbliver på eller over de versioner, der retter deres offentliggjorte sikkerhedsadvarsler. Postkvantebibliotekerne kontrolleres mod NIST's testdata og libcrux som beskrevet i afsnit 11.

</details>

---

## Ordliste

- **AES-256-GCM.** Et udbredt chiffer, der krypterer data og tilføjer et tag på 16 bytes, så enhver ændring af de krypterede data får dem til ikke at kunne åbnes. »256« er nøglelængden i bit.
- **Argon2id.** En funktion til at strække adgangskoder, der får hvert gæt på en adgangskode til at koste en fast mængde tid og hukommelse.
- **Tilknyttede data (AAD).** Ekstra data, der ikke krypteres, men er bundet til en krypteret besked, så en ændring af dem får beskeden til ikke at kunne åbnes.
- **BIP-39.** En offentliggjort standard for at skrive en hemmelighed som en liste af ord.
- **Kontaktkort.** En lille fil (`.vltc2`) med en persons navn og offentlige nøgler, som personen deler, så andre kan sende filer til personen.
- **Kontaktkode.** 16 tegn lavet ud fra en identitets DID og, for et nyt kort, dens to signeringsnøgler. To personer sammenligner den ansigt til ansigt eller under et opkald for at sikre, at et kort er det rigtige.
- **DEK, pakkenøgle.** Den tilfældige nøgle, der beskytter én fil. Den låses separat for hver person, filen er til.
- **DID.** Decentraliseret identifikator: en identitets offentlige navn, der nævner dens offentlige X25519- og ML-KEM-768-nøgler.
- **Ed25519.** Et udbredt klassisk signaturskema.
- **Efemær nøgle.** En nøgle, der laves ny til én anvendelse og derefter kasseres.
- **Hash (SHA-256, SHA-512).** En funktion, der gør ethvert input til et kort fingeraftryk med fast længde; en ændring af en hvilken som helst byte i inputtet ændrer fingeraftrykket fuldstændigt.
- **HKDF.** En standardfunktion, der gør én hemmelighed til flere uafhængige nøgler, hver bundet til sin egen etiket.
- **Hybrid.** En klassisk metode og en postkvantemetode brugt sammen, så en angriber skal bryde begge. Afsnit 8 beskriver én begrænsning, for identiteter, hvis DID fra før v3 er blevet delt.
- **Nøglecommitment.** En værdi gemt i en fil, der binder filen til præcis én nøgle, så én fil ikke kan laves, så den åbnes forskelligt for forskellige personer.
- **Nøgleplads.** Den del af en fils header, der indeholder filens nøgle, låst for én person.
- **ML-DSA-87.** Det postkvantesignaturskema, som NIST har standardiseret i FIPS 204, ved dets højeste styrkeindstilling.
- **ML-KEM-768, ML-KEM-1024.** Den postkvantenøgleudveksling, som NIST har standardiseret i FIPS 203. 1024 er den højeste styrkeindstilling.
- **NIST.** Det amerikanske National Institute of Standards and Technology, som udgiver de postkvantestandarder, der bruges her.
- **Nonce.** Et »tal, der bruges én gang« (number used once): en værdi, der aldrig må gentages under den samme nøgle.
- **Postkvante.** Designet til at modstå angreb fra fremtidens kvantecomputere.
- **Gendannelsesord.** De 24 ord, der er seedet, skrevet ned.
- **Salt.** En tilfældig værdi, der blandes ind, når en nøgle laves, så den samme adgangskode eller hemmelighed giver en forskellig nøgle hver gang.
- **Seed.** Den ene hemmelighed på 32 bytes, som hver nøgle i en identitet laves ud fra.
- **Sidekanal.** Information, der lækker fra, hvordan en enhed arbejder (timing, strømforbrug, hukommelse), snarere end fra hvad den udsender.
- **Signatur.** En værdi lavet med en privat nøgle, som alle med den tilhørende offentlige nøgle kan kontrollere, og som viser, at de signerede data ikke er ændret, siden de blev signeret.
- **X25519.** En udbredt klassisk nøgleudveksling baseret på elliptiske kurver.
- **Zstandard.** En komprimeringsmetode, der bruges før kryptering for at gøre filer mindre.
