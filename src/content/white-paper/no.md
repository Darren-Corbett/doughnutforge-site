---
title: Whitepaper om sikkerhet i Doughnut Forge
description: Hvordan Doughnut Forge beskytter filer, nøkler og identiteter, først med enkle ord og så med alle tekniske detaljer, og hvordan hver del kontrolleres.
lead: Hvordan Doughnut Forge beskytter filer, nøkler og identiteter. Hvert avsnitt begynner med enkle ord og gir deretter alle detaljene.
pdf: Last ned whitepaperen (PDF)
lang: no
reference: Dette er en oversettelse. Den engelske versjonen er referansen.
---

## Oversikt

**Hva Doughnut Forge beskytter.** Doughnut Forge krypterer filer, mapper og notater slik at bare de som de er ment for, kan åpne dem. Appen kjører på Android, iPhone og iPad, Mac og Windows. Den har ingen servere, ingen kontoer og ingen skylagring. Nøkler lages på enheten, filer krypteres på enheten, og ingenting forlater enheten med mindre personen deler det.

**Hvordan.** Hver person har én identitet: en hemmelighet på 32 tilfeldige byte, skrevet ned som 24 gjenopprettingsord. Alle nøklene til personen lages fra den. Når en fil krypteres, låses den med en ny nøkkel som bare hører til den filen, og den nøkkelen låses så hver for seg for hver person som skal kunne åpne filen. Hver av disse låsene bruker to metoder samtidig: en klassisk metode som lenge har vært ansett som pålitelig, og en postkvantemetode som er utformet for å stå imot angrep fra fremtidige kvantedatamaskiner. Postkvantemetodene er NIST-standarder (NIST er det amerikanske National Institute of Standards and Technology). En angriper måtte knekke begge, med én begrensning: for en identitet der det offentlige navnet (DID-en) fra før v3 ble delt, kan en fremtidig kvantedatamaskin likevel gjenskape hver nøkkel (avsnitt 8, «En svakhet som ble funnet og rettet før lanseringen»). Hver nye fil signeres også to ganger av personen som laget den, igjen med én klassisk metode og én postkvantemetode, og signaturene dekker hele filen. På enheten holdes identiteten låst under passordet til personen, strukket med en bevisst langsom og minnekrevende funksjon, slik at det blir kostbart å gjette passord.

**Hva en person ser.** En fil i det nye formatet som er endret, kuttet av, stokket om eller blandet med en annen fil, åpnes ikke, og ingenting fra den beholdes, med mindre personen stopper åpningen av en mappe underveis: da beholdes filene som allerede er ferdige (avsnitt 7.4).

På en Mac- eller Windows-datamaskin kan det, hvis selve appen stoppes mens en fil åpnes (ved et krasj eller en tvungen avslutning), bli liggende igjen en midlertidig kopi av den delen som allerede er åpnet, i mappen filen ble åpnet til, til appen starter neste gang. Appen registrerer hver slik kopi før den lager den, og fjerner den ved neste start; der appen ikke når mappen, forteller den personen hvor kopien er, etter opplåsing, ved hver start til kopien er borte (avsnitt 4.8 og 8.2). På iPhone, iPad og Android åpner appen filer i sin egen private mappe, som den tømmer hver gang den starter.

Appen oppgir en kontakt som avsender bare når filen er signert med nøklene på det nye kortet til den kontakten. Ellers viser den at avsenderen er ukjent. Navnet er bare så pålitelig som kortet: sammenlign kontaktkoden.

**Hva den ikke beskytter mot.**

- En enhet som allerede er kompromittert (skadevare, eller noen som har kontroll over enheten mens appen er låst opp).
- Alle som har de 24 gjenopprettingsordene, eller passordet sammen med enheten; på iPhone og iPad med Face ID eller Touch ID slått på, også alle som har enheten og koden til den.
- Hva mottakere gjør med en fil når de har åpnet den. Mottakere kan også vise andre hvem som signerte en fil.
- Det som kan ses utenfra en fil: størrelsen, navnet på disken, datoene, hvor den oppbevares og hvordan den sendes.
- Et tapt passord når gjenopprettingsordene også er tapt. Det finnes ingen server og ingen annen vei tilbake.
- En fremtidig kvantedatamaskin, for en identitet der DID-en eller kontaktkortet fra før v3 ble delt, for hver fil i eldre format (engine 1) der hodet nevner den DID-en, og for en fil sendt til en kontakt som bare er kjent fra et gammelt kort, fordi nøkkelen til den filen er låst til den gamle DID-en til kontakten (avsnitt 3.2). Nye gjenopprettingsord (en ny identitet) er den eneste løsningen for en eksponert identitet. Det hjelper ikke å oppdatere en kontakt med det nye kortet til kontakten: den gamle DID-en til kontakten stod på det gamle kortet, så frøet til kontakten, og med det de nye nøklene til kontakten, forblir eksponert. Bare at kontakten lager en ny identitet og deler kortet for den, beskytter senere filer (avsnitt 8).
- Alle som senere får tak i gjenopprettingsordene eller frøet til en identitet. Det finnes ingen fremadrettet hemmelighold (forward secrecy) og ingen tilbakekalling: filer forsegles til de langlivede nøklene til hver mottaker, som lages fra frøet (bare avsendersiden av hver nøkkelplass er ny), så alle som senere får tak i de 24 gjenopprettingsordene eller frøet, kan åpne hver lagrede kopi av en fil som er sendt til den identiteten. En lekket identitet kan ikke tilbakekalles eller byttes ut, unntatt ved å lage en ny identitet, og gamle filer forblir lesbare under den gamle.
- Svakheter i algoritmene som ingen har funnet ennå. Å bruke to metoder samtidig begrenser skaden hvis én blir knekt (for identiteter som ikke rammes av begrensningen over); det kan ikke utelukke feil i begge.

**Hva som er nytt i kryptoformat v3.** v3 er et nytt filformat, et nytt kontaktkort, en ny kontaktkode og en ny måte å lagre identiteten under et passord på. Det legger til ML-KEM-1024 og ML-DSA-87 (de sterkeste innstillingene i NISTs standarder ML-KEM og ML-DSA) i hver identitet, signerer hele filen med både en klassisk signatur og en postkvantesignatur, knytter hver del av en fil til hver annen del, viser bare et grovt intervall for hvor mange personer en fil er til, og hvor langt navnet er (antallet mottakere som bare er kjent fra et gammelt kort, vises fortsatt nøyaktig), og lagrer identiteten med mye sterkere passordinnstillinger. Det lager også X25519- og Ed25519-nøklene til hver identitet fra frøet gjennom egne etiketter, så DID-en og kontaktkoden til hver identitet endres én gang (avsnitt 2.3). Hver `.vlt2`-fil som er laget av en tidligere versjon, kan fortsatt åpnes.

**Om dette dokumentet.** Det beskriver Doughnut Forge 3.0.0, utgivelsen som innfører kryptoformat v3. Doughnut Forge har ikke hatt noen ekstern sikkerhetsrevisjon: ingen revisjon utført av menneskelige kryptografer har funnet sted ennå. Gjennomgangene som beskrives i avsnitt 11.7, ble utført av KI-gjennomgåere. Hvert avsnitt begynner med et kort sammendrag med enkle ord, gir deretter alle de tekniske detaljene og slutter med «Slik kontrolleres dette»: hva som ble testet, og hvordan. En ordliste står til slutt. I dette dokumentet betyr det å åpne en fil det samme som det appens Dekrypter gjør.

---

## 1. Designprinsipper

**Kort fortalt.** Doughnut Forge arbeider helt og holdent på enheten, lager hver nøkkel fra én hemmelighet og bruker en veletablert («klassisk») metode og en postkvantemetode sammen for hver ny fil og hvert nye kontaktkort. Appen er bygget av publiserte, mye brukte standarder, og avviser enhver fil, ethvert kort og enhver identitet der oppbyggingen ikke stemmer nøyaktig med formatet.

1. **Alltid frakoblet.** Appen oppretter ingen nettverksforbindelser på egen hånd: ingen konto, ingen pålogging, ingen analyse, ingen krasjrapporter, ingen oppdateringssjekker. (Apple, Google og Microsoft kan samle inn krasjrapporter gjennom operativsystemet når personen tillater det i systemets egne innstillinger; appen sender ikke noe selv. For at slike rapporter skal kunne leses, følger navnene på appens egne funksjoner med hvert iPhone- og iPad-bygg, og de går bare til Apple, sammen med opplastingen. Mac-bygget for 3.0.0 inneholder dem ikke.) Det finnes ingen server som kan holde nøkler, se hvem som snakker med hvem, eller tvinges til å utlevere noe. På iPhone, iPad og Android er Doughnut Forge gratis å laste ned og bruke, inkludert tekstkryptering og åpning av alt som sendes til deg. Kryptering av filer, bilder og videoer er et engangskjøp. Kjøpet håndteres helt av App Store eller Google Play: butikkens egen app og operativsystemet snakker med butikken. Appen spør systemet om prisen, om butikkens kjøpsark og om kjøpet er eid; på Android bekrefter appen også kjøpet. På iPhone og iPad teller appen bare kjøp som App Store har signert og StoreKit har kontrollert på enheten. På Android kontrollerer appen hvert kjøp på enheten mot signaturen fra Google Play, med appens offentlige nøkkel fra Google Play. Det skjer før filkryptering slås på eller kjøpet bekreftes overfor Google Play. Et kjøp som ikke består kontrollen, teller ikke. På iPhone, iPad og Android forsegles det lagrede kjøpet med en nøkkel som oppbevares i enhetens sikre lagring. Hvis forseglingen ikke stemmer, venter filkryptering til butikken bekrefter kjøpet. Tekstkryptering og åpning av alt som sendes til personen, fungerer fortsatt. Apple eller Google ser at butikkontoen kjøpte det, som ved ethvert kjøp; ingen av dem ser filer, nøkler, kontakter eller identiteter, og appen sender ingenting til noen av dem. På iPhone og iPad teller også App Stores kontrollerte registrering av en første nedlasting før 3.0.0 som kjøpet. Filkryptering låses igjen bare når butikken selv melder at kjøpet er refundert eller ikke lenger eies; når butikken ikke kan nås, endres ingenting. Tekstkryptering og åpning av alt som sendes til personen, låses aldri. Mac og Windows er betalte apper, kjøpt én gang i sine egne butikker, uten kjøp i appen. Hva som viser dette, varierer mellom plattformene. På alle plattformer inneholder appens egen kode ingen nettverkskall og bruker ingen nettverkstillegg, og innholdsreglene til appen (content policy) lar skjermene koble seg bare til appens egen kjerne. På Android utelater releasebygg dessuten tillatelsene til å bruke internett og til å se nettverkstilkoblinger. Derfor blokkerer Android selv enhver forbindelse fra appen, også fra kjøpsbiblioteket. På Mac, iPhone, iPad og Windows blokkerer ikke systemet forbindelser (sandkasseinnstillingene til Mac-appen tillater utgående forbindelser), så der hviler det på appens kode alene.
2. **Én identitet, fra én hemmelighet.** Identiteten til en person er én tilfeldig hemmelighet på 256 bit, kalt frøet. Hver privat nøkkel lages fra det, så de 24 gjenopprettingsordene gir tilbake hver nøkkel, på hvilken som helst enhet.
3. **Hybrid som standard.** «Hybrid» betyr to metoder brukt sammen. Hver nøkkelutveksling (trinnet som lar en mottaker, og bare den mottakeren, få tilbake nøkkelen til en fil) bruker en klassisk algoritme og en postkvantealgoritme sammen, og hver v3-signatur lages to ganger, én gang med hver type. En angriper må knekke begge, unntatt for en identitet der DID-en fra før v3 ble delt: avsnitt 8 beskriver den begrensningen.
4. **Standarddeler, ingen nye primitiver.** En primitiv er en grunnleggende kryptografisk byggestein, for eksempel et chiffer. Doughnut Forge bruker AES-256-GCM, X25519, Ed25519, ML-KEM (FIPS 203), ML-DSA (FIPS 204), SHA-2, HKDF og Argon2id, fra vedlikeholdte Rust-biblioteker med åpen kildekode. Appen kombinerer dem; den finner ikke opp chiffer.
5. **Én nøkkel per oppgave.** Hver nøkkel brukes til ett formål og holdes atskilt fra alle andre med sin egen etikett i HKDF (en standardfunksjon som gjør én hemmelighet om til flere uavhengige nøkler).
6. **Avvis, ikke gjett.** En v3-pakke, et v2-kort eller en identitet der oppbyggingen ikke stemmer nøyaktig med formatet, avvises. (De forseglede metadataene og den lagrede identiteten er JSON: leserne deres krever feltene sine og ignorerer alle andre; avsnitt 4.2 og 5.2.) Ingenting fra en fil vises på skjermen, får navn eller beholdes før hver kontroll er bestått (avsnitt 4.8 gir unntakene).
7. **Filer laget med tidligere versjoner kan åpnes for alltid.** Hvert format appen har skrevet i en `.vlt2`-fil, v3 inkludert, forblir lesbart. Ingen gjenopprettingsord endres noen gang. v3 gjør ett unntak for nøkler: X25519- og Ed25519-nøklene, og med dem DID-en og kontaktkoden, endres én gang for å rette en svakhet (avsnitt 8); filer forseglet til de gamle nøklene kan fortsatt åpnes.
8. **Kjernen kontrollerer alt selv.** Appens kjerne, skrevet i Rust, stoler ikke på det appens skjermer sender: den leser selv den lagrede identiteten ved opplåsing, og kontrollerer hver sti, nøkkel og signatur. Den lagrer en identitet den selv har laget, i fire situasjoner: når en identitet opprettes (etter kontrollen av gjenopprettingsordene, eller når personen hopper over den), gjenopprettes, får nytt passord eller skrives om ved opplåsing (avsnitt 5.3). Bortsett fra å slette den når personen sletter identiteten (Slett identitet, som kjernen bare tillater mens den identiteten er låst opp), lagrer den bare én annen endring: et nytt navn på den lagrede identiteten. Navnet er den eneste delen av en lagret identitet som kommer fra skjermene; kjernen kontrollerer det mot navnereglene når en identitet opprettes, gjenopprettes eller får nytt navn. Den lagrer aldri en identitet som skjermene sender, og lagrer aldri over en annen lagret identitet.

<details class="checked">
<summary>Slik kontrolleres dette</summary>

Automatiserte tester leser innstillingene til Android-appen for å kontrollere at releasebygg utelater tillatelsene til å bruke internett og til å se nettverkstilkoblinger. Kjøpsbiblioteket ville legge til begge. Innholdsreglene til appen, satt i konfigurasjonen, lar skjermene koble seg bare til appens egen kjerne; ingen automatisert test leser dem. Automatiserte tester kontrollerer at opplåsingskommandoene ikke tar imot noen identitet fra skjermene, men leser den lagrede i stedet. Andre tester kontrollerer at ingen kommando lagrer en identitet sendt av skjermene, at opprettelse lagrer nøyaktig den identiteten kjernen laget, og bare etter kontrollen av gjenopprettingsordene eller etter at personen velger å hoppe over den, at gjenoppretting over en annen lagret identitet avvises og ikke åpner noe, og at opprettelse og gjenoppretting avviser et navn som appens navneregler avviser (mellomrom, tabulatorer og linjeskift i begge ender regnes ikke med: mer enn 64 tegn, ingenting synlig, eller et kontroll- eller retningstegn) før noen nøkkel lages eller noe gjenopprettingsord brukes. Automatiserte tester kontrollerer at filkryptering avvises i appens kjerne mens den er låst, uansett hva skjermene sender, at tekst aldri låses, og at Mac og Windows aldri låses. På iPhone og iPad kontrollerer tester at en kontrollert registrering i App Store av en første nedlasting før 3.0.0 teller som kjøpet. Tester kontrollerer også at filkryptering låses igjen bare ved butikkens eget klare svar (på Android bare når Google Play svarer og kjøpet ikke står på listen; aldri ved en feil, uten nett eller ved et uklart svar), og at det kvitteres for et kjøp først når Google Play melder det som betalt. Andre tester kontrollerer at det lagrede kjøpet og den forseglede kopien av det alltid skrives sammen. En nøkkel som ikke kan leses et øyeblikk, låser aldri noe. Hvis nøkkelen mangler eller det lagrede kjøpet er endret utenfor appen, venter filkryptering på butikkens svar. Andre tester kontrollerer at hvert Android-kjøp kontrolleres mot signaturen fra Google Play før det teller eller det kvitteres for det. Et kjøp som ikke består kontrollen, slår aldri på filkryptering, og slår den heller aldri av igjen. På iPhone og iPad er kontrollen StoreKits egen; testene dekker hvordan appens kjerne bruker svaret, ikke Swift-koden som leser det. Hvert av de andre prinsippene kontrolleres i avsnittet som beskriver det.

</details>

---

## 2. Nøkler fra gjenopprettingsordene

**Kort fortalt.** Identiteten til en person er én hemmelighet på 32 tilfeldige byte. De 24 gjenopprettingsordene er den samme hemmeligheten skrevet som ord, så de gir tilbake hver nøkkel. v3 legger til to nye nøkler laget fra den samme hemmeligheten, og lager nå de to klassiske nøklene fra den gjennom egne etiketter i stedet for å bruke selve hemmeligheten som nøkkel. Ingen trenger en ny sikkerhetskopi. Det offentlige navnet til identiteten (DID-en) og kontaktkoden endres én gang, i v3.

### 2.1 Frøet

En identitet er ett frø på 32 byte, hentet fra operativsystemets sikre tilfeldighetskilde når identiteten opprettes. De 24 gjenopprettingsordene er dette frøet skrevet med den engelske BIP-39-ordlisten (en publisert standardliste med 2 048 ord): ordene koder selve frøet, med kontrollsummen fra BIP-39, så gjenoppretting fra ordene gir tilbake nøyaktig de samme 32 bytene.

Frøet lagres aldri i klartekst. På enheten finnes det bare inne i identitetsbloben, forseglet under passordet til personen (avsnitt 5). Mens appen er låst opp, holdes det i låst, beskyttet minne (levert av biblioteket libsodium), og det nullstilles når appen låses.

### 2.2 Hva som lages fra frøet

<figure class="diagram">
<svg viewBox="0 0 810 515" role="img" aria-labelledby="keys-title">
<title id="keys-title">Hver nøkkel lages fra frøet, og frøet er de 24 gjenopprettingsordene</title>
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
<text x="110" y="35" text-anchor="middle">24 gjenopprettingsord</text>
<text x="122" y="80" font-size="12" fill="#64748b">BIP-39: de samme 32 bytene</text>
<text x="110" y="125" text-anchor="middle">Frø (32 byte)</text>
<text x="122" y="170" font-size="12" fill="#64748b">HKDF, etikett: doughnut-forge v3 x25519 secret</text>
<text x="480" y="181">X25519-nøkkelpar (endret i v3)</text>
<text x="122" y="214" font-size="12" fill="#64748b">HKDF, etikett: doughnut-forge v3 ed25519 seed</text>
<text x="480" y="225">Ed25519-signeringsnøkkel (endret i v3)</text>
<text x="122" y="258" font-size="12" fill="#64748b">HKDF, etikett: doughnut-forge ml-kem-768 seed</text>
<text x="480" y="269">ML-KEM-768-nøkkelpar</text>
<text x="122" y="302" font-size="12" fill="#64748b">HKDF, etikett: doughnut-forge v3 ml-kem-1024 seed</text>
<text x="480" y="313">ML-KEM-1024-nøkkelpar (nytt i v3)</text>
<text x="122" y="346" font-size="12" fill="#64748b">HKDF, etikett: doughnut-forge v3 ml-dsa-87 seed</text>
<text x="480" y="357">ML-DSA-87-nøkkelpar (nytt i v3)</text>
<text x="122" y="390" font-size="12" fill="#64748b">HKDF, etikett: doughnut-forge contact-store v1</text>
<text x="480" y="401">Nøkkel for kontaktlageret</text>
<text x="122" y="434" font-size="12" fill="#64748b">HKDF, etikett: doughnut-forge contact-store id v1</text>
<text x="480" y="445">Filnavn for kontaktlageret</text>
<text x="480" y="491">DID (identitetens offentlige navn)</text>
</g></svg>
</figure>

| Nøkkel | Hvordan den lages | Siden | Endret i v3? |
|---|---|---|---|
| **X25519-nøkkelpar** | HKDF-SHA256 (uten salt, frøet, etikett `doughnut-forge v3 x25519 secret`) til 32 byte, brukt som X25519-hemmeligheten (X25519-biblioteket gjør «clamping» på den, slik RFC 7748 sier). Før v3: selve frøet var X25519-hemmeligheten | **v3** | Endret |
| **Ed25519-signeringsnøkkel** | HKDF-SHA256 (uten salt, frøet, etikett `doughnut-forge v3 ed25519 seed`) til 32 byte, brukt som den hemmelige Ed25519-nøkkelen (RFC 8032). Før v3: selve frøet var den hemmelige Ed25519-nøkkelen | **v3** | Endret |
| ML-KEM-768-nøkkelpar | HKDF-SHA256 (uten salt, frøet, etikett `doughnut-forge ml-kem-768 seed`) til 64 byte, brukt som FIPS 203-frøet (d, så z) | første utgivelse | Nei |
| DID | `did:forge:z` + base58 (Bitcoin-alfabetet) av de 1 218 bytene (0x12 0x01, offentlig X25519-nøkkel, offentlig ML-KEM-768-nøkkel) | første utgivelse | Samme oppbygging; endret én gang i v3, fordi den offentlige X25519-nøkkelen i den er den nye |
| Nøkkel for kontaktlageret | HKDF-SHA256 (uten salt, frøet, etikett `doughnut-forge contact-store v1`) til 32 byte | 0.4.x | Nei |
| Filnavn for kontaktlageret | 8 byte av HKDF-SHA256 (uten salt, frøet, etikett `doughnut-forge contact-store id v1`) | 0.4.x | Nei |
| **ML-KEM-1024-nøkkelpar** | HKDF-SHA256 (uten salt, frøet, etikett `doughnut-forge v3 ml-kem-1024 seed`) til 64 byte, brukt som FIPS 203-frøet (d, så z) | **v3** | Ny |
| **ML-DSA-87-nøkkelpar** | HKDF-SHA256 (uten salt, frøet, etikett `doughnut-forge v3 ml-dsa-87 seed`) til 32 byte, brukt som FIPS 204-frøet (ξ) | **v3** | Ny |

En DID (desentralisert identifikator) er det offentlige navnet til identiteten: en streng hvem som helst kan ha, og som nevner to av de offentlige nøklene til personen (X25519 og ML-KEM-768). Et nøkkelpar er en privat nøkkel, som holdes hemmelig, og den tilhørende offentlige nøkkelen, som kan deles.

### 2.3 Hva dette betyr

- **Hva som blir værende.** ML-KEM-768-nøkkelen, nøkkelen for kontaktlageret og filnavnet for kontaktlageret er byte for byte det samme som hver utgitte versjon som har dem, lager.
- **Ingen nøkkel som v3 publiserer eller bruker for nye filer, er selve frøet.** Før v3 var selve frøet X25519-hemmeligheten og den hemmelige Ed25519-nøkkelen. I v3 lages hver nøkkel fra frøet gjennom HKDF med en egen etikett. Avsnitt 8 forklarer hvorfor («En svakhet som ble funnet og rettet før lanseringen»).
- **Ingen trenger å lage en ny sikkerhetskopi.** De nye X25519-, Ed25519-, ML-KEM-1024- og ML-DSA-87-nøklene kommer fra det samme frøet gjennom egne etiketter, så gjenopprettingsordene folk allerede har, gjenoppretter dem.
- **De nye etikettene brukes én gang.** Hver ny etikett forekommer nøyaktig én gang i appen og er forskjellig fra alle andre etiketter.
- **Fast for alltid.** De fire nye etikettene, ML-KEM-frøformen på 64 byte og ML-DSA-frøformen på 32 byte kan ikke endres når v3 er utgitt, fordi en endring ville endre nøklene til hver identitet.
- **DID-er og kontaktkoder endres én gang.** En DID nevner fortsatt bare en offentlig X25519-nøkkel og den offentlige ML-KEM-768-nøkkelen, med samme oppbygging. I v3 er den offentlige X25519-nøkkelen i DID-en den nye, laget gjennom HKDF, og ML-KEM-768-nøkkelen er uendret, så DID-en til hver identitet, og med den kontaktkoden, endres én gang, i v3. Ved første opplåsing i v3 skrives den lagrede identiteten om, slik at den nevner den nye DID-en (avsnitt 5.3). ML-KEM-1024- og ML-DSA-87-nøklene følger med på v2-kontaktkortet (avsnitt 6), ikke i DID-en.
- **Gamle filer kan fortsatt åpnes.** Filer laget før v3 ble forseglet til den gamle X25519-nøkkelen. Appen lager fortsatt den gamle nøkkelen fra frøet (selve frøet, brukt som X25519-hemmelighet), bare i minnet, for å åpne filer forseglet til den (filer laget før v3, og nye filer fra personer som fortsatt har det gamle kortet) og for å gjenkjenne den gamle DID-en, og forkaster den etterpå. Den publiseres aldri: den legges aldri i en DID, et kontaktkort, en kontaktkode eller en fil, og appen nekter å lage et kort eller en kontaktkode for den gamle DID-en.
- **Begrensningen.** En DID eller et kort som ble delt før v3, kan ikke kalles tilbake. For en identitet der den gamle DID-en ble delt, fjerner rettelsen ikke svakheten; bare nye gjenopprettingsord (en ny identitet) gjør det (avsnitt 8).

<details class="checked">
<summary>Slik kontrolleres dette</summary>

Testidentiteter laget av tidligere utgivelser oppbevares som frosne filer, og automatiserte tester kontrollerer at hver nøkkel som ikke ble endret, fortsatt er nøyaktig den samme, og at den gamle DID-en fortsatt gjenkjennes som identitetens egen. De nye offentlige X25519- og Ed25519-nøklene og den nye DID-en sammenlignes med verdier beregnet separat, av en generator som kjører HKDF selv i stedet for gjennom appens kode. Flere tester kontrollerer at ingen publisert verdi (DID-en, v2-kortet, nøklene kontaktkoden dekker, en pakke) deler noen sekvens på 8 byte med frøet, de nye hemmelighetene eller de gamle offentlige nøklene; at appens kode bruker frøet direkte som nøkkel i bare én modul, den som åpner og gjenkjenner det som ble laget før v3; og de simulerer angrepet som beskrives i avsnitt 8: fra en gammel DID finner kandidatfrøene det ekte frøet, og fra en ny DID gjør ingen av dem det. De to nye postkvantenøklene er låst til faste forventede verdier. En annen, uavhengig implementasjon av ML-KEM og ML-DSA (bare brukt til testing, aldri i appen) lager de nye nøklene fra de samme frøene på egen hånd, og må få identiske nøkler. En test leser også appens kode for å kontrollere at hver ny etikett brukes nøyaktig én gang og er forskjellig fra alle andre etiketter.

</details>

---

## 3. Algoritmer, og hvorfor hver av dem ble valgt

**Kort fortalt.** Filer låses med AES-256, det mest brukte moderne chifferet. Nøkkelen til hver fil beskyttes to ganger, én gang med en metode som lenge har vært ansett som pålitelig, og én gang med en nyere metode utformet for å stå imot fremtidige kvantedatamaskiner, og hver fil signeres på de samme to måtene. Passord strekkes med en funksjon som gjør at hver gjetning koster tid og minne. De nøyaktige navnene står i tabellen nedenfor.

| Oppgave | Algoritme | Parametere |
|---|---|---|
| Kryptering av innhold, metadata, nøkkelplasser, traileren og identiteten | AES-256-GCM | 256-bits nøkkel, 96-bits nonce, 128-bits tag |
| Nøkkelutveksling til en mottaker | X25519 + ML-KEM-1024 (ML-KEM-768 for kontakter som er kjent fra et gammelt kort) | ML-KEM-1024: NIST-kategori 5 (ML-KEM-768: kategori 3); X25519 omtrent 128 bit klassisk |
| Signaturer på filer og kort | Ed25519 + ML-DSA-87, begge påkrevd | NIST-kategori 5 for ML-DSA-87 |
| Passord til nøkkel | Argon2id | 256 MiB, 3 gjennomløp, 1 bane (nye identiteter, og hver identitet etter første opplåsing i 3.0.0) |
| Nøkkelavledning og etiketter | HKDF-SHA256 | RFC 5869 |
| Hasher | SHA-512 (hodehash, innholdstranskripsjon), SHA-256 (inne i HKDF, plassbindingen, kontaktkoder) | |

NISTs sikkerhetskategorier går fra 1 til 5; kategori 5 er den høyeste, sammenlignbar i styrke med AES-256.

### 3.1 AES-256-GCM

AES-GCM er det mest implementerte chifferet av sitt slag, raskt på hver plattform appen kjører på, og det kontrollerer sitt eget resultat: hver kryptert melding har en tag på 16 byte, og enhver endring i de krypterte bytene eller i de ekstra dataene som er bundet til dem (de tilknyttede dataene), får dekrypteringen til å mislykkes. Nøkkelen på 256 bit gir god margin, også mot en kvantedatamaskin som kjører Grovers søk, det beste kjente kvanteangrepet på chiffer som AES.

AES-GCM har to kjente svake punkter, og v3 lukker begge gjennom utformingen:

- **En gjentatt nonce er fatal.** En nonce er et «tall brukt én gang» (number used once): en verdi som aldri må gjentas under samme nøkkel. I v3 krypterer hver nøkkel som bruker en fast nonce, nøyaktig én melding (hver nøkkelplass, metadataene og traileren); identitetsbloben bruker en ny tilfeldig nonce og et nytt salt ved hver innpakking; kontaktlageret bruker en ny tilfeldig nonce på 96 bit ved hver lagring under én langlivet nøkkel, der sjansen for en gjentakelse er neglisjerbar ved det antallet lagringer en person gjør; og segmentnøkkelen bruker en 64-bits teller som nekter å gå rundt (avsnitt 4.6).
- **AES-GCM binder seg ikke til nøkkelen sin.** Én chiffertekst kan bygges slik at den dekrypteres under to forskjellige nøkler. v3 lagrer en forpliktelse til nøkkelen til filen i hodet, inne i den signerte delen, og leseren kontrollerer den før den stoler på noe som er dekryptert (avsnitt 4.5).

### 3.2 X25519 + ML-KEM-1024 (og ML-KEM-768)

Hver mottakers kopi av nøkkelen til filen beskyttes av to nøkkelutvekslinger samtidig: X25519 (Diffie-Hellman med elliptiske kurver, godt studert og mye brukt) og ML-KEM (den gitterbaserte mekanismen for nøkkelinnkapsling som NIST standardiserte i FIPS 203). De to delte hemmelighetene kombineres slik at resultatet er utformet for å forbli hemmelig så lenge én av dem forblir sikker (avsnitt 4.4). X25519 beskytter mot en feil som senere blir funnet i en ung postkvantealgoritme; ML-KEM beskytter mot en fremtidig kvantedatamaskin som kan knekke X25519. Siden v3 holder dette fordi det å knekke X25519-nøkkelen til en identitet bare gir den nøkkelen, som er laget fra frøet gjennom HKDF, ikke selve frøet. Det holder ikke for en identitet der DID-en fra før v3 ble delt, eller for engine 1-filer der hodet nevner den gamle DID-en: der kan en kvantedatamaskin få tak i frøet, og med det ML-KEM-nøklene (avsnitt 8, «En svakhet som ble funnet og rettet før lanseringen»).

v3 bruker **ML-KEM-1024** (NIST-sikkerhetskategori 5, settet som CNSA 2.0-suiten fra det amerikanske NSA angir) for hver identitet. **ML-KEM-768** (kategori 3) brukes fortsatt i bare ett tilfelle: sending til en kontakt som appen bare kjenner fra et gammelt (v1) kort, og der appen ikke har ML-KEM-1024-nøkkelen. ML-KEM-768-nøkkelen til den kontakten kommer fra DID-en til kontakten. Når kontakten deler et v2-kort, erstatter «Oppdater kontaktkort» den gamle kontakten med det og beholder navnet på kontakten, og filer sendt til den kontakten bruker da ML-KEM-1024. Hvis kortet i stedet legges til med «Legg til kontakt» som en egen kontakt, blir den gamle kontakten værende, merket «Gammelt kort: be om et nytt», og filer sendt til den bruker fortsatt denne typen nøkkelplass til den fjernes. En nøkkelplass av denne typen har en egen begrensning: den er forseglet til X25519-nøkkelen i den gamle DID-en til kontakten, som er frøet til den kontakten brukt direkte (avsnitt 8, «En svakhet som ble funnet og rettet før lanseringen»). En stor nok kvantedatamaskin, eller et klassisk brudd på Curve25519, kan få tak i frøet til den kontakten fra den gamle DID-en og åpne nøkkelplassen, så for den nøkkelplassen gir hybridløsningen ingen beskyttelse mot en slik angriper, selv når avsenderen bruker v3. Å oppdatere kontakten med det nye kortet til kontakten fjerner ikke dette: den gamle DID-en til kontakten stod på det gamle kortet, så frøet til kontakten, og med det de nye nøklene til kontakten, forblir eksponert. Bare at kontakten lager en ny identitet (nye gjenopprettingsord) og deler kortet for den, fjerner det for senere filer.

### 3.3 Ed25519 + ML-DSA-87

Hver v3-fil og hvert v2-kontaktkort har to signaturer over den samme meldingen: Ed25519 (RFC 8032) og ML-DSA-87 (FIPS 204, NIST-kategori 5, CNSA 2.0-settet). ML-DSA-87 brukes som ren ML-DSA (det eksterne grensesnittet i FIPS 204 med en kontekststreng), ikke HashML-DSA. Begge må godkjennes; hvis én av dem feiler, avvises filen eller kortet. Den som vil lage falske signaturer, må derfor knekke både en klassisk ordning og en postkvanteordning, med den samme begrensningen: for en identitet der DID-en fra før v3 ble delt, har en kvantedatamaskin som får tak i frøet, også begge signeringsnøklene (avsnitt 8).

- Ed25519-signaturer kontrolleres i streng modus, som avviser signaturer skrevet i en ikke-standard form og offentlige nøkler av liten orden (svake nøkler som kan få en signatur til å bli godkjent for mer enn én melding).
- ML-DSA-87 signerer og kontrollerer med en egen kontekststreng for hver bruk (`doughnut-forge v3 package`, `doughnut-forge card v2`), så en signatur laget for ett formål ikke kan gjenbrukes for et annet.

### 3.4 Gardert ML-DSA-signering

ML-DSA kan signere deterministisk, eller «gardert» (hedged), ved å blande 32 nye tilfeldige byte inn i hver signatur. v3 signerer alltid gardert, med de tilfeldige bytene hentet fra appens ene tilfeldighetskilde (avsnitt 10), aldri fra en egen generator i et bibliotek. Gardert signering er standardvalget i FIPS 204 og gjør feilinjeksjons- og sidekanalangrep på signeringen vanskeligere. Ed25519-signering er deterministisk, slik RFC 8032 definerer den.

### 3.5 Argon2id

Passordet som beskytter identiteten, strekkes med Argon2id (RFC 9106), den anbefalte varianten av Argon2, den minnekrevende funksjonen som vant Password Hashing Competition. Minnekrevende betyr at hver passordgjetning trenger en stor minneblokk, noe som begrenser hvor mye raskere spesialisert maskinvare kan gjette. Nye identiteter, og hver identitet etter første opplåsing i 3.0.0, bruker **256 MiB minne, 3 gjennomløp og 1 bane**, med et nytt salt på 16 byte (en tilfeldig verdi som gjør nøkkelen til hver lagrede identitet forskjellig, selv med samme passord) og et resultat på 32 byte (avsnitt 5). Innstillingen ble valgt for styrke fremfor hastighet, og målt på Mac, Android-emulatoren, en Pixel 6a og iOS-simulatoren (avsnitt 9.6).

### 3.6 SHA-256, SHA-512 og HKDF

En hashfunksjon gjør hvilke som helst inndata om til et kort fingeravtrykk med fast lengde; endres én byte i inndataene, endres fingeravtrykket fullstendig.

- **HKDF-SHA256** gjør én hemmelighet om til flere uavhengige nøkler, hver knyttet til sin egen etikett. v3 bruker den for de nye identitetsnøklene, undernøklene til filen, forpliktelsen og innpakkingsnøkkelen til hver nøkkelplass.
- **SHA-512** hasher hele hodet (`H_hdr`) og strømmen av krypterte segmenter (transkripsjonen `T`), som signaturene dekker. Resultatet på 64 byte gir god margin mot kollisjoner.
- **SHA-256** hasher den offentlige ML-KEM-nøkkelen til mottakeren og chifferteksten inne i plassbindingen, og lager kontaktkoder.

### 3.7 En merknad om bibliotekene

Postkvantekoden kommer fra RustCrypto-bibliotekene `ml-kem` og `ml-dsa`. Begge er unge: ingen av dem har nådd versjon 1.0 (`ml-kem` 0.3.x, `ml-dsa` 0.1.x). Derfor kontrolleres begge mot NISTs egne testdata og mot en annen, uavhengig implementasjon (libcrux) på hver testplattform (avsnitt 11). libcrux brukes bare i tester og følger aldri med i appen.

<details class="checked">
<summary>Slik kontrolleres dette</summary>

ML-KEM-768, ML-KEM-1024 og ML-DSA-87 kontrolleres mot NISTs publiserte testdata: nøkkelgenerering, innkapsling og utkapsling, signering og signaturkontroll må alle gi nøyaktig de svarene NIST gir. De kryssjekkes også mot libcrux, en annen, uavhengig implementasjon: for 3 faste og 200 nye tilfeldige frø må begge gi identiske nøkler, chiffertekster, delte hemmeligheter og signaturer, og hver av dem må godta resultatet fra den andre. Automatiserte tester kontrollerer at en Ed25519-signatur laget med en svak offentlig nøkkel (av liten orden), som en enkel kontroll ville godta for enhver melding, avvises, at en ML-DSA-87-signatur laget uten kontekststrengen avvises, og at to signaturer av den samme meldingen er forskjellige (fordi signeringen er gardert), mens begge blir godkjent.

</details>

---

## 4. Filformatet v3

**Kort fortalt.** En v3-fil har fire deler: en kort innledning, et hode som inneholder de låste kopiene av nøkkelen til filen, det krypterte innholdet i biter, og en avsluttende blokk med signaturene. Hver del er knyttet til hver annen del, så en bit kan ikke endres, flyttes, fjernes eller lånes fra en annen fil uten at filen avvises. Hodet er fylt ut slik at det bare viser et grovt intervall for hvor mange personer filen er til, og hvor langt navnet er. Ett unntak: antallet mottakere som bare er kjent fra et gammelt kort, vises nøyaktig (avsnitt 4.3).

En v3-fil (kalt en pakke nedenfor) er én fil eller, for et notat, de samme bytene som tekst: standard Base64 med utfylling (RFC 4648), på en egen linje mellom `-----BEGIN FORGE ENCLAVE-----` og `-----END FORGE ENCLAVE-----`. Nyttelasten inni er de rå bytene i filen, en mappe pakket som et tar-arkiv, eller UTF-8-teksten i et notat (avsnitt 4.6). Den beholder magic-verdien `VLT2` (de fire bytene som markerer filtypen) og filendelsen `.vlt2`, så filregistreringene på hver plattform forblir som de er, og oppgir «engine 3» i innledningen.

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

Heltall er little-endian med mindre de er merket BE (big-endian). `||` betyr sammenføyd.

### 4.1 Del A: innledning (12 byte)

| Forskyvning | Størrelse | Felt | Verdi |
|---|---|---|---|
| 0 | 4 | magic | `VLT2` |
| 4 | 2 | engine | 3 |
| 6 | 2 | suite | 1 |
| 8 | 4 | header_len | lengden på del B, høyst 10 MiB |

**Suite 1** er: nøkkelplasser X25519 + ML-KEM-1024 (kind 2) eller X25519 + ML-KEM-768 (kind 1), AES-256-GCM, HKDF-SHA256, en SHA-512-hash av hodet og en SHA-512-transkripsjon, og signaturer med Ed25519 + ML-DSA-87. Leseren godtar bare suiter den kjenner (i dag suite 1) og rapporterer enhver annen som «Laget med en nyere versjon», før den prøver noen nøkkel. En senere suite (for eksempel en reserve for nøkkelutvekslingen) kan legges til uten en ny engine-versjon.

### 4.2 Del B: hode

| Størrelse | Felt | Merknader |
|---|---|---|
| 32 | file_salt | nytt og tilfeldig; saltet for hver HKDF nedenfor |
| 2 | slot_count | et utfylt antall (avsnitt 4.3), 4 til 1 024 |
| slot_count × 1 169 eller 1 649 | slots | stokket; se 4.4 |
| 32 | commitment | HKDF(pakkenøkkel, file_salt, `doughnut-forge v3 commit`) |
| 4 | meta_len | lengden på meta_ct (utfylte metadata + tag på 16 byte) |
| meta_len | meta_ct | AES-256-GCM(K_meta, nonce av 12 nullbyte, utfylte metadata): chiffertekst \|\| tag på 16 byte |

Metadataene forsegles med hele del A og del B til og med forpliktelsen som tilknyttede data, så et endret salt, en endret nøkkelplass, et endret antall eller en endret forpliktelse gjør at metadataene ikke kan åpnes.

Selve metadataene er et lite UTF-8-JSON-objekt med disse feltene:

| Felt | Verdi |
|---|---|
| `real_name` | det opprinnelige navnet (streng) |
| `original_extension` | filendelsen (streng), eller `null` |
| `mime_type` | en fast medietype (streng): `application/octet-stream` for en fil, `application/x-tar` for en mappe, `text/plain` for et notat |
| `lucide_icon` | et ikonnavn (streng) |
| `payload_type` | `"text"` (notat), `"file"` eller `"directory"` (mappe) |

Leseren krever disse feltene (`original_extension` kan være `null` eller utelatt) og ignorerer alle andre; rekkefølgen på nøklene og mellomrom har ingen betydning. Det finnes ingen lagret ID: fremdrifts-ID-en appen bruker mens den arbeider, er en egen tilfeldig verdi som bare holdes i minnet.

### 4.3 Utfylling: antall nøkkelplasser og metadata

Uten utfylling ville hodet vise hvor mange personer som kan åpne en pakke, og omtrent hvor langt navnet på filen er. v3 skjuler begge deler bak faste trinn.

**Antall nøkkelplasser.** Antallet nøkkelplasser rundes opp til 4, 8, 16, 32 eller 64, deretter til neste multiplum av 64, høyst 1 024. De ekstra nøkkelplassene er blindplasser: kind 2-plasser forseglet av den samme koden til et engangsnøkkelpar for ML-KEM-1024 og X25519 laget av ny tilfeldighet, som hver pakker inn 32 tilfeldige byte. De er like store som ekte kind 2-plasser og er utformet for å se ut som dem. Deretter stokker skriveren nøkkelplassene, ekte og blinde, med en Fisher-Yates-stokking som forkaster trekninger som ville gjøre den skjev, så hver rekkefølge er like sannsynlig og posisjonen til en nøkkelplass ikke sier noe. Leseren prøver nøkkelplassene i rekkefølge til én åpnes; en blindplass åpnes aldri. Leseren avviser et antall nøkkelplasser som ikke er et av de utfylte antallene.

**Metadata.** Metadata-JSON-en følges av én 0x80-byte og nullbyte, opp til den minste av 512, 1 024, 2 048, ... byte som den får plass i (høyst 8 MiB). Leseren avviser all annen utfylling.

Hva utfyllingen ikke skjuler: byten for plasstypen står i klartekst, og blindplassene er alltid kind 2, så antallet kind 1-plasser viser nøyaktig hvor mange mottakere som bare er kjent fra et gammelt kort (ikke hvem). Se avsnitt 8.3.

### 4.4 Nøkkelplasser

Hver mottaker, og avsenderen, får én nøkkelplass som inneholder pakkenøkkelen (også kalt DEK, datakrypteringsnøkkelen: 32 tilfeldige byte), pakket inn for dem. En person som står oppført to ganger, får én nøkkelplass.

| Størrelse | Felt |
|---|---|
| 1 | kind: 1 = X25519 + ML-KEM-768; 2 = X25519 + ML-KEM-1024 |
| 32 | efemær offentlig X25519-nøkkel (ny for hver nøkkelplass) |
| 1 088 (kind 1) eller 1 568 (kind 2) | ML-KEM-chiffertekst |
| 48 | innpakket pakkenøkkel: 32 byte + tag på 16 byte |

En nøkkelplass er 1 169 byte (kind 1) eller 1 649 byte (kind 2). Avsenderens egen nøkkelplass er alltid kind 2. Kind 1 brukes bare for en kontakt som appen bare kjenner fra et gammelt (v1) kort, og er forseglet til X25519- og ML-KEM-768-nøklene i den gamle DID-en til den kontakten; mot en kvantedatamaskin, eller et klassisk brudd på Curve25519, utført av noen som har den gamle DID-en, gir den ingen beskyttelse (avsnitt 3.2). «Efemær» betyr laget ny for denne ene bruken og deretter kastet.

**Kombinereren.** For hver nøkkelplass:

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

`kind` er én enkelt byte både i info og i AAD. `"VLT2" || engine || suite` i AAD er de samme 8 bytene som innledningen begynner med (avsnitt 4.1).

- Utformingen er modellert etter X-Wing og den generiske hybridkombinereren fra IETF, uten å være noen av dem (den egne kombinereren er HKDF-SHA256, så bevisene for dem overføres ikke direkte): innpakkingsnøkkelen avhenger av begge de delte hemmelighetene og er bundet til begge de offentlige X25519-nøklene, den offentlige ML-KEM-nøkkelen og chifferteksten til den, så den er utformet for å forbli hemmelig hvis enten X25519 eller ML-KEM forblir sikker.
- Et X25519-resultat som bare består av nuller (lav orden), avvises, både ved forsegling og ved åpning.
- Den offentlige ML-KEM-nøkkelen til mottakeren må bestå inndatakontrollen i FIPS 203 før noe forsegles til den.
- En fast nullnonce er trygg her fordi hver innpakkingsnøkkel krypterer nøyaktig én melding.
- Filsaltet i HKDF og i de tilknyttede dataene binder nøkkelplassen til denne pakken: en nøkkelplass som kopieres inn i en annen pakke, åpnes ikke.

### 4.5 Pakkenøkler og nøkkelforpliktelsen

Selve pakkenøkkelen krypterer aldri noe. Fire verdier lages fra den, hver med HKDF-SHA256 (salt = file_salt, inndata = pakkenøkkelen) og sin egen etikett:

| Etikett | Størrelse | Bruk |
|---|---|---|
| `doughnut-forge v3 commit` | 32 | nøkkelforpliktelsen, lagret i hodet |
| `doughnut-forge v3 meta` | 32 | K_meta: forsegler metadataene (én melding, nullnonce) |
| `doughnut-forge v3 chunk` | 32 | K_chunk: forsegler hvert segment (tellernoncer) |
| `doughnut-forge v3 trailer` | 32 | K_trailer: forsegler signeringsblokken (én melding, nullnonce) |

**Hvorfor en forpliktelse.** Ellers kunne en avsender bygge én pakke der nøkkelplassene gir forskjellige mottakere forskjellige pakkenøkler, slik at hver av dem ser forskjellig innhold under de samme signaturene. Leseren sammenligner den lagrede forpliktelsen med den den beregner fra nøkkelen den åpnet, i konstant tid (det tar like lang tid uansett hvilke byte det er, så tidsbruken avslører ingenting), før den åpner noe annet; et avvik gjør at pakken avvises. Forpliktelsen ligger inne i det hashede og signerte hodet.

Bortsett fra de låste kopiene av pakkenøkkelen i nøkkelplassene er forpliktelsen den eneste verdien i hodet som er beregnet direkte fra pakkenøkkelen. Den er trygg å lagre: HKDF er enveis, etiketten holder den atskilt fra hver nøkkel som lages fra den samme pakkenøkkelen, og pakkenøkkelen er ny for hver pakke. En test kontrollerer at de lagrede bytene ikke deler noen sekvens på 8 byte med pakkenøkkelen eller noen av de tre undernøklene som lages fra den (avsnitt 11.6).

### 4.6 Del C: segmenter

Nyttelasten er de rå bytene i en fil; en mappe pakket som et tar-arkiv (GNU-format) med den relative stien, størrelsen, tidspunktet for siste endring og tillatelsene til hver fil, og på Mac, iPhone, iPad og Android de numeriske bruker- og gruppe-ID-ene (null på Windows); eller UTF-8-teksten i et notat. Den komprimeres med Zstandard (leseren godtar enhver gyldig Zstandard-strøm; skriveren bruker nivå −3, flertrådet), og deles så i segmenter på høyst 1 MiB. Komprimering kommer før kryptering fordi krypterte data ser tilfeldige ut og ikke kan komprimeres etterpå; hva dette betyr for størrelsen en observatør ser, står i advarselen om metadata i avsnitt 8.2.

| Størrelse | Felt |
|---|---|
| 1 | flagg: 0x01 = flere følger, 0x02 = siste |
| 4 | len: lengden på chifferteksten, høyst 1 MiB |
| len | chiffertekst |
| 16 | GCM-tag |

```
H_hdr   = SHA-512(Part A || Part B)
nonce_i = 4 zero bytes || i (u64 BE)
AAD_i   = H_hdr || i (u64 BE) || flag || len (u32, as on the wire)
T       = SHA-512 over every chunk's bytes (flag || len || ciphertext || tag), in order
```

`i` teller fra 0. `chunk_count` (avsnitt 4.7) er antallet segmenter, det siste medregnet. Skriveren fyller hvert segment unntatt det siste med nøyaktig 1 MiB komprimerte data; det siste inneholder resten og kan være tomt (når de komprimerte dataene er et nøyaktig multiplum av 1 MiB). Leseren godtar enhver lengde opp til 1 MiB.

- Segmentindeksen, sisteflagget og lengden ligger alle inne i kontrollen av hvert segment, og hvert segment er bundet til nøyaktig det hodet. Et segment som er flyttet i rekkefølgen, et segment som feilaktig er merket som det siste, en endret lengde eller et segment flyttet fra en annen pakke kan ikke åpnes.
- Indeksen er en 64-bits teller med kontrollert økning: den nekter å gå rundt i stedet for å gjenbruke en nonce.
- Det siste segmentet har alltid sisteflagget (det kan være tomt). Leseren avviser enhver annen flaggverdi, et segment etter det siste, en lengde over 1 MiB (før segmentet leses) og en pakke som slutter før det siste segmentet. En pakke som er kuttet ved en hvilken som helst segmentgrense, avvises derfor.

### 4.7 Del D: trailer og signaturer (7 331 byte)

```
M        = "doughnut-forge v3 package" || 0x00 || H_hdr || T || chunk_count (u64 BE)
ed_sig   = Ed25519.Sign(sender's Ed25519 key, M)
dsa_sig  = ML-DSA-87.Sign(sender's ML-DSA-87 key, M, context "doughnut-forge v3 package", hedged)
block    = Ed25519 public key (32) || ML-DSA-87 public key (2,592)
           || ed_sig (64) || dsa_sig (4,627)                                  = 7,315 bytes
trailer  = AES-256-GCM(K_trailer, 12 zero bytes, block,
                       AAD = H_hdr || T || chunk_count (u64 BE))              = 7,331 bytes
```

- **Signaturene dekker innholdet.** M omfatter hashen av hodet (altså hver nøkkelplass, forpliktelsen og de forseglede metadataene), transkripsjonen av hvert segment og antallet segmenter. Hver mottaker kjenner pakkenøkkelen, så en mottaker kan bygge segmentene på nytt; men uten de private nøklene til avsenderen kan mottakeren ikke lage signaturer som blir godkjent. (I engine 2 dekket signaturen bare hodet.)
- **Begge signaturene må godkjennes.** Ed25519 kontrolleres i streng modus; ML-DSA-87 med sin kontekst.
- **Bare mottakere ser hvem som signerte.** Signeringsblokken er forseglet med en nøkkel laget fra pakkenøkkelen, så de offentlige nøklene til avsenderen er skjult for alle som ikke kan åpne pakken.
- **Ingenting kan følge etter traileren.** Enhver byte etter den gjør at pakken avvises.

### 4.8 Leserens rekkefølge for kontrollene

<figure class="diagram">
<svg viewBox="0 0 900 586" role="img" aria-labelledby="reader-title">
<title id="reader-title">Rekkefølgen appen kontrollerer en v3-fil i før den beholder noe fra den</title>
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
<text x="200" y="37">1. Les magic og engine</text>
<text x="200" y="95">2. Kjent suite? Hodet høyst 10 MiB?</text>
<text x="200" y="145">3. Del hodet nøyaktig: utfylt plassantall, eksakte plasslengder,</text>
<text x="200" y="161">metadataene slutter ved header_len</text>
<text x="200" y="211">4. Prøv plassene med personens identitet til én åpnes</text>
<text x="200" y="269">5. Kontroller nøkkelforpliktelsen, i konstant tid</text>
<text x="200" y="327">6. Lag undernøklene; åpne metadataene; kontroller utfyllingen</text>
<text x="200" y="385">7. Åpne hvert segment i midlertidig utdata, ennå uten endelig navn</text>
<text x="200" y="435">8. Krev siste segment, traileren på 7 331 byte,</text>
<text x="200" y="451">deretter slutten på filen</text>
<text x="200" y="501">9. Åpne traileren; begge signaturene må godkjennes</text>
<text x="200" y="559">10. Først nå: gi utdataene navn, avgjør så hvordan avsenderen vises</text>
<text x="10" y="62" font-size="12" fill="#64748b">ukjent suite</text>
<text x="20" y="87">Laget med en</text>
<text x="20" y="103">nyere versjon</text>
<text x="10" y="178" font-size="12" fill="#64748b">ingen plass åpnes</text>
<text x="20" y="203">Kunne ikke åpne</text>
<text x="20" y="219">denne filen</text>
<text x="720" y="270" font-size="12" fill="#64748b">enhver feil</text>
<text x="730" y="302">Avvist: midlertidig</text>
<text x="730" y="320">utdata fjernet,</text>
<text x="730" y="338">ingenting beholdt</text>
</g></svg>
</figure>

1. Les magic og engine; gi engine 3 til v3-leseren.
2. Kontroller at suiten er kjent (ellers «Laget med en nyere versjon»), og at header_len er høyst 10 MiB.
3. Les hele hodet og del det nøyaktig: antallet nøkkelplasser må være et utfylt antall; typen til hver nøkkelplass må være 1 eller 2 og lengden nøyaktig; de forseglede metadataene må slutte nøyaktig ved header_len.
4. Prøv nøkkelplassene i rekkefølge med identiteten til personen, først med X25519-nøkkelen for v3, deretter med nøkkelen fra før v3 (bare i minnet), og stopp ved den første som åpnes. Den nøkkelplassen gir pakkenøkkelen; hvis ingen åpnes, avvises pakken («Kunne ikke åpne denne filen»).
5. Kontroller nøkkelforpliktelsen, i konstant tid. Et avvik gjør at pakken avvises.
6. Lag undernøklene. Åpne metadataene med de tilknyttede dataene; kontroller utfyllingen nøyaktig.
7. Strøm segmentene, med kontroll av flagg, lengde og tag for hvert av dem, inn i en **midlertidig** fil eller mappe med navnet `.forge-partial-…` i målmappen på Mac og Windows (skjult på Mac av punktumet først i navnet; synlig i Windows Utforsker mens åpningen pågår), eller inne i appens egen private mappe på iPhone, iPad og Android, som appen verken viser eller gir navn. Et notat åpnes i minnet i stedet.
8. Etter nyttelasten: les og kontroller eventuelle gjenværende segmenter; krev det siste segmentet; les traileren på 7 331 byte; krev slutten på filen.
9. Åpne traileren og kontroller begge signaturene.
10. Først nå får utdataene navnet sitt (eller teksten i notatet returneres), og deretter avgjøres hvordan avsenderen vises (avsnitt 7).

Enhver feil i et hvilket som helst trinn fjerner de midlertidige utdataene; ingenting beholdes. Ett unntak, valgt med vilje, er en mappe der personen stopper åpningen underveis (avsnitt 7.4). Å avslutte appen på vanlig måte på Mac eller Windows mens en fil åpnes, fjerner også de midlertidige utdataene. På iPhone, iPad og Android blir appen avsluttet med en gang når den lukkes fra appveksleren, eller når systemet avslutter den i bakgrunnen; de midlertidige utdataene blir da liggende i appens egen private mappe til appen starter neste gang, og da tømmes mappen.

På Mac og Windows kan det, hvis selve appen stoppes under åpning (et krasj eller en tvungen avslutning), bli liggende igjen en midlertidig fil eller mappe med navnet `.forge-partial-…` (skjult på Mac, synlig på Windows) i målmappen, med den delen som allerede er dekryptert, før signaturene ble kontrollert. Før appen lager de midlertidige utdataene, lagrer den en liten registrering av dem i appens egen datamappe: målmappen, det midlertidige navnet, om det er en fil eller en mappe og, på Mac, tilgangen systemet har gitt til den mappen. Registreringen inneholder ingen hemmelighet og ikke navnet på det som åpnes; hvis den ikke kan lagres, åpnes ingenting. Når jobben avsluttes på hvilken som helst måte, eller appen avsluttes på vanlig måte, forsvinner registreringen sammen med de midlertidige utdataene. Ved neste start fjerner appen, i bakgrunnen og uten at identiteten må være låst opp, alle midlertidige utdata som er registrert av en tidligere kjøring som er avsluttet, og deretter registreringen; nye jobber registrerer bare i mappen til sin egen kjøring, så dette berører dem aldri. Appen fjerner bare det en registrering nevner, inne i den registrerte mappen, aldri gjennom en lenke; et `.forge-partial-…`-element uten registrering (for eksempel et som ble etterlatt av en eldre versjon) blir latt være. Hvis mappen ikke kan nås (en fjernet disk, nektet tilgang) eller elementet ikke kan fjernes, beholdes registreringen og prøves igjen ved hver start, og på Mac og Windows får personen vite i hvilken mappe elementet ligger, etter en opplåsing når oppryddingen ved oppstart er ferdig, ved hver start til elementet er borte; denne meldingen kan ikke slås av. Kryptering registrerer sine midlertidige utdata på samme måte; disse utdataene inneholder bare krypterte byte, så de fjernes, eller prøves igjen ved neste start, uten melding, og vises aldri. På iPhone, iPad og Android ligger de midlertidige utdataene i appens egen private mappe, som appen tømmer hver gang den starter.

En pakke kan dekomprimeres til langt mer enn sin egen størrelse, så åpningen overvåker selve enheten, ikke pakken. Mens appen skriver en fil, og før hver fil i en mappe (regnet med full størrelse, minst én diskblokk), kontrollerer den den ledige plassen der den skriver; den stopper med «Ikke nok plass» før mindre enn 500 MiB eller 5 % av volumet, det som er minst, ville bli igjen, og fjerner alt den skrev for den pakken. Et notat åpnes i minnet: i det nye formatet kontrolleres traileren og begge signaturene før noe av notatet dekomprimeres, og i hvert format kontrollerer appen ledig minne mens det dekomprimerte notatet vokser, og stopper med «Ikke nok minne» før notatet, og kopien som vises på skjermen, ville etterlate mindre enn 256 MiB (på iPhone og iPad: det minnet iOS gir appen); minnet notatet vokste ut av, nullstilles. Den ledige plassen leses på nytt etter høyst 64 MiB skrevet, så marginen holder innenfor omtrent så mye, og den dekker ikke at en annen app fyller disken i samme øyeblikk; på en enhet som ikke kan oppgi ledig plass eller ledig minne, avvises ingenting. Disse marginene er de samme for hver pakke og avhenger bare av enheten: det finnes ingen grense for størrelsen på en fil, en mappe eller et notat, og en fil, mappe eller et notat av hvilken som helst størrelse kan åpnes på en enhet med plass til det.

<details class="checked">
<summary>Slik kontrolleres dette</summary>

Automatiserte tester kontrollerer oppbyggingen av en pakke byte for byte mot denne beskrivelsen, og kontrollerer utfyllingsreglene, blindplassene og stokkingen (i 60 000 stokkinger av tre elementer må hver av de seks mulige rekkefølgene forekomme like ofte, innenfor en smal margin). To pakker forseglet fra den samme filen må ikke ha noe annet felles enn oppbyggingen.

Andre automatiserte tester skader pakker med vilje og krever at hver skadet pakke avvises uten at noe beholdes: de kutter pakker ved hver segmentgrense, inne i et segment, ved traileren og én byte for tidlig; legger til én byte etter slutten; prøver hver annen verdi av flagget i hvert segment; endrer enkeltbyte i saltet, hver nøkkelplass, forpliktelsen, metadataene, lengden, innholdet og taggen i hvert segment, og traileren; stokker om segmenter; flytter et segment eller en nøkkelplass fra en annen pakke; oppgir en ukjent suite og konstruerte lengder; og bruker et antall nøkkelplasser som ikke er et utfylt antall. De blander også inn en annen nøkkel (en pakke bygget slik at forskjellige nøkkelplasser gir forskjellige nøkler), lar en mottaker bygge innholdet på nytt under signaturene til avsenderen, og lager en falsk, svak X25519-nøkkel. Hver slik pakke avvises. Telleren som nekter å gå rundt, og avvisningen av et for langt segment før det leses, har hver sine egne tester, og en test leser appens kode for å kontrollere at forpliktelsen sammenlignes med en bibliotekfunksjon som bruker konstant tid, og aldri med en vanlig sammenligning.

</details>

---

## 5. Beskyttelse av identiteten: identitetsblob v2

**Kort fortalt.** På enheten lagres hemmeligheten til identiteten bare i kryptert form, låst under en nøkkel laget fra passordet til personen. v3 gjør hver passordgjetning langt dyrere, og lagrer disse innstillingene sammen med identiteten, slik at de kan økes igjen senere. Eksisterende identiteter oppgraderes ved neste opplåsing, uten noe nytt trinn.

Identiteten lagres i appens innstillingsfil (`.forge-settings.dat`) som en blob: frøet forseglet med AES-256-GCM under en nøkkel laget fra passordet til personen. DID-en og visningsnavnet ligger ved siden av i klartekst. Ingen privat nøkkel og intet passord lagres i klartekst.

### 5.1 Versjon 1 (alle tidligere utgivelser)

Argon2id, 19 MiB (19 456 KiB), 2 gjennomløp, 1 bane; et tilfeldig salt på 16 byte; en tilfeldig nonce på 12 byte; ingen tilknyttede data. Innstillingene er faste i koden og lagres ikke i bloben, så de kunne aldri økes.

### 5.2 Versjon 2 (v3)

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

- Identiteten lagres under nøkkelen `master_identity` i `.forge-settings.dat`, som et JSON-objekt med `did`, visningsnavnet (`alias`) og `vault` (bloben over) side om side. DID-en som er bundet i AAD, er den lagrede `did`-strengen, som UTF-8.
- `salt` er de 16 bytene i standard Base64 uten utfylling (PHC-formen «B64»); Argon2 tar de 16 dekodede bytene. `nonce` og `ciphertext` er JSON-matriser av tall, ett per byte. Versjon 1 bruker de samme feltformene, uten `v` og `kdf`.

| Innstilling | Versjon 1 | Versjon 2 (ny standard) |
|---|---|---|
| Minne | 19 MiB | 256 MiB |
| Gjennomløp | 2 | 3 |
| Baner | 1 | 1 |
| Salt | 16 byte, tilfeldig | 16 byte, tilfeldig, nytt ved hver innpakking |
| Bundet til | ingenting | versjon, Argon2-innstillinger, DID |

- **Innstillingene følger med bloben.** Leseren bruker alltid blobens egne innstillinger, så standarden kan økes senere for nye blober uten en ny versjon.
- **Grenser.** Leseren godtar bare Argon2id versjon 0x13 (19, slik det er lagret i `ver`) med 64 til 512 MiB minne, 3 til 10 gjennomløp og 1 til 8 baner, og kontrollerer dette før den gjør noe arbeid. En konstruert innstillingsfil kan verken senke kostnaden under 64 MiB og 3 gjennomløp (den laveste av de to anbefalte innstillingene i RFC 9106, som også angir 4 baner; appen bruker 1) eller heve den over 512 MiB og 10 gjennomløp; øverst i det området kan en treg telefon eller en telefon med lite minne bruke mange sekunder, eller kan gå tom for minne.
- **Bundet til identiteten sin.** De tilknyttede dataene knytter bloben til versjonen, innstillingene og DID-en, så en blob ikke kan flyttes til en annen identitet eller få innstillingene senket uten at den slutter å kunne åpnes.
- **Nyere versjoner navngis.** En blob med en versjon nyere enn 2 rapporteres som laget med en nyere versjon; en blob uten versjon er versjon 1.

### 5.3 Oppgradering ved neste opplåsing, uten noe nytt trinn

1. Personen låser opp som vanlig, med passordet eller med fingeravtrykk, ansikt, Face ID eller Touch ID der det tilbys (disse henter det samme passordet fra den beskyttede lagringen til plattformen; den lagringen endres ikke).
2. Rust-kjernen leser selv den lagrede identiteten fra innstillingsfilen; den ignorerer alt skjermene sender.
3. Ved hver opplåsing kontrollerer kjernen den lagrede DID-en mot frøet. Hvis bloben er versjon 1, eller den lagrede DID-en ikke er v3-DID-en til frøet (DID-en fra før v3, avsnitt 2.3; eller en DID som frøet ikke lager, som i en redigert eller skadet fil), pakker kjernen frøet inn på nytt som versjon 2 bundet til v3-DID-en til frøet, med nytt salt og ny nonce, åpner den nye bloben i minnet og kontrollerer at den gir det samme frøet (i konstant tid). Den lagrede DID-en erstattes av v3-DID-en i den samme lagringen; en DID hentes aldri fra filen.
4. Først da lagres den nye bloben, ved en atomisk erstatning av innstillingsfilen (den nye filen erstatter den gamle helt, eller ingenting endres), under innstillingslåsen, og bare hvis den lagrede identiteten fortsatt er den som ble åpnet.
5. Hvis noe feiler, blir den lagrede bloben som den var, og opplåsingen lykkes likevel, med v3-DID-en på skjermen; neste opplåsing prøver igjen.

Opprettelse av en identitet, gjenoppretting fra gjenopprettingsordene og tilbakestilling av passordet lager en blob i versjon 2, som kjernen lagrer selv; skjermene sender aldri en identitet som skal lagres.

Engangskostnaden er to ekstra Argon2-kjøringer under den første opplåsingen.

### 5.4 Hva dette endrer og ikke endrer

- En blob i versjon 1 blir liggende på enheten til identiteten låses opp første gang i den nye versjonen.
- På Mac, iPhone og iPad er innstillingsfilen merket for å utelates fra sikkerhetskopier av enheten, og Android tillater ingen sikkerhetskopiering av appen. En kopi av innstillingsfilen som ble laget på andre måter før oppgraderingen, inneholder fortsatt bloben i versjon 1.
- Argon2id øker kostnaden for hver gjetning; den kan ikke redde et svakt passord. Alle som har innstillingsfilen, kan gjette passord frakoblet.

<details class="checked">
<summary>Slik kontrolleres dette</summary>

Automatiserte tester låser opp en identitet i versjon 1 og kontrollerer at den lagres som versjon 2; får oppgraderingen til å feile med vilje og kontrollerer at identiteten i versjon 1 blir værende og at opplåsingen likevel lykkes; kontrollerer at lagringen er en atomisk erstatning; og endrer den lagrede identiteten mellom opplåsingen og lagringen, og kontrollerer at ingenting blir overskrevet. Innstillingsfiler med Argon2-innstillinger under gulvet eller over taket avvises før noe arbeid gjøres, og en blob med senkede innstillinger åpnes ikke. Hver innpakking henter nytt salt og ny nonce. Innstillingene for versjon 1 er låst fast, og en frossen identitet i versjon 1 fra en utgitt versjon kan fortsatt låses opp. På Mac, iPhone og iPad kontrollerer tester at innstillingsfilen er merket for å utelates fra sikkerhetskopier etter at den først er lagret, etter en tilbakestilling av passordet og etter at den er tømt. Flere tester lagrer en identitet i versjon 1 under en DID som frøet ikke lager, og kontrollerer at opplåsingen skriver den om som versjon 2 under frøets egen DID, at en identitet i versjon 2 som allerede står under sin egen DID, blir latt være, og at en identitet i versjon 2 lagret under en annen DID ikke låses opp.

</details>

---

## 6. Kontaktkort og kontaktkoder

**Kort fortalt.** Et kontaktkort er en liten fil som en person deler, slik at andre kan sende filer til personen. Det nye kortet har de nye postkvantenøklene og er signert to ganger. Kontaktkoden, 16 tegn som sammenlignes ansikt til ansikt eller i en samtale, dekker nå signeringsnøklene til personen i tillegg til identiteten, så alles kode endres én gang.

Et kontaktkort er en liten fil (`.vltc2`). Det er signert, men ikke kryptert: det inneholder bare et visningsnavn og offentlige nøkler. Et v1-kort er det appen kaller et gammelt kort; et v2-kort er et nytt kort.

### 6.1 Kort v1 og kontaktkode v1 (tidligere utgivelser)

```
"VLTC" || 0x01 || name length (u16 BE) || name || DID length (u16 BE) || DID
       || Ed25519 public key (32) || Ed25519 signature (64)
```

Signaturen dekker hver byte foran den, uten etikett, og kontrolleres med den vanlige Ed25519-kontrollen (ikke den strenge).

Kontaktkode v1 er `SHA-256("doughnut-forge contact-code v1" || DID)`, de første 10 bytene (80 bit), skrevet som 16 Crockford base32-tegn i fire grupper på fire (uten I, L, O eller U, slik at ingen to tegn lett forveksles).

**Begrensningen.** Kode v1 dekker bare DID-en, ikke signeringsnøkkelen. Noen kunne lage et kort med DID-en til en annen person og sin egen signeringsnøkkel, og det ville vise den samme koden. I v3 gjør signeringsnøkkelen på et v1-kort aldri noen til en navngitt avsender (avsnitt 7).

### 6.2 Kort v2

| Størrelse | Felt |
|---|---|
| 4 | `VLTC` |
| 1 | versjon 0x02 |
| 2 | suite (BE) = 1 |
| 2 + n | navnelengde (BE) og UTF-8-navn |
| 2 + n | DID-lengde (BE) og DID |
| 32 | offentlig Ed25519-nøkkel |
| 2 592 | offentlig ML-DSA-87-nøkkel |
| 1 568 | offentlig ML-KEM-1024-nøkkel |
| 64 | Ed25519-signatur |
| 4 627 | ML-DSA-87-signatur |

Et v2-kort er omtrent 10,6 KB.

- Begge signaturene dekker `"doughnut-forge contact card v2" || 0x00 ||` hver byte fra magic-verdien til slutten av ML-KEM-1024-nøkkelen. Ed25519 kontrolleres i streng modus; ML-DSA-87 bruker konteksten `doughnut-forge card v2` og gardert signering. Begge må godkjennes.
- Lesing av et kort avviser: alt annet enn versjon 2, suite 1; et avkuttet kort eller byte etter det; at én av signaturene feiler; en DID som ikke kan tolkes; en ML-KEM-1024-nøkkel som ikke består inndatakontrollen i FIPS 203.
- ML-KEM-1024-nøkkelen dekkes av signaturene: en endret nøkkel får dem til å feile.
- Appen lager et v2-kort bare for personens egen identitet, signert med personens egne to signeringsnøkler. Et kort appen lager for DID-en til noen andre, forblir v1.

**Hva et gyldig v2-kort viser.** At kortet er helt og ble signert av de to signeringsnøklene det inneholder. Det viser ikke hvem kortet tilhører: DID-en dekker ikke signeringsnøklene, så et kort med DID-en til én person og nøklene til en annen person kan også være gyldig. Det er det kontaktkoden er til for.

### 6.3 Kontaktkode v2

```
SHA-256("doughnut-forge contact-code v2" || DID length (u16 BE) || DID
        || Ed25519 public key || ML-DSA-87 public key)
first 10 bytes, as 16 Crockford base32 characters
```

For begge kodeversjonene leses de første 80 bitene av hashverdien som big-endian og deles i 16 grupper på 5 bit, den mest signifikante først; hver gruppe velger et tegn fra `0123456789ABCDEFGHJKMNPQRSTVWXYZ`. Koden vises som fire grupper på fire tegn, atskilt med mellomrom.

Kode v2 dekker DID-en og begge signeringsnøklene. Et kort med DID-en til én person, men nøklene til en annen person, viser en annen kode. Å lage et annet kort som viser den samme koden, betyr å finne andre inndata til en SHA-256 forkortet til 80 bit, omtrent 2^80 arbeid for en klassisk datamaskin. Et kvantesøk ville senke det til omtrent 2^40, så foreløpig er koden et hjelpemiddel for å sammenligne kort, ikke et sterkt bevis mot en slik angriper. ML-KEM-1024-nøkkelen er ikke med i koden; den er bundet til kortet av de to signaturene, og koden dekker nøklene til disse signaturene.

Koden er bare nyttig når to personer sammenligner den over en kanal de stoler på (ansikt til ansikt, eller i en samtale der de kjenner igjen hverandres stemme). Appen viser den; den kan ikke sammenligne den for dem.

### 6.4 I appen

- Import av et v2-kort kontrollerer det som beskrevet over og lagrer de nye nøklene som valgfrie felt i det krypterte kontaktlageret; filformatet til kontaktlageret endres ikke.
- Personens egen skjerm Identitet viser bare v2-koden. En kontakt som bare er kjent fra et gammelt kort, viser den gamle koden med «Gammelt kort: be om et nytt».
- Et nytt kort med DID-en til en kontakt, men med andre nøkler enn dem som allerede er lagret for den kontakten, avvises, som i tidligere versjoner. En kontakt som er kjent fra et nytt kort, endres aldri tilbake til et gammelt kort, uansett hvilken vei et kort kommer.
- Kortet til en kontakt i 3.0.0 har en ny DID. Vinduet «Oppdater kontaktkort», som åpnes fra merket «Gammelt kort: be om et nytt» på en kontakt som bare er kjent fra et gammelt kort, tar imot et nytt kort og erstatter kontakten med det, og beholder navnet på kontakten og plassen i listen. Vinduet kan ikke vite hvem kortet tilhører, så det viser deretter kontaktkoden til det nye kortet med de to linjene for å sammenligne den, slik som når et kort legges til. Hvis det nye kortet har kontaktens egen DID, legger vinduet i stedet nøklene fra kortet til kontakten, og viser kontaktkoden med de samme to linjene. Det avviser et gammelt kort med «Gammelt kort: be om et nytt». Hvis det nye kortet allerede er lagt til som en egen kontakt, sier det: «Dette kortet er allerede i Kontakter som en egen kontakt. Fjern denne kontakten for å beholde bare den nye.» Et nytt kort kan også legges til med «Legg til kontakt», som en egen kontakt.
- Vinduet «Del kontaktkort» sier: «Personer med en eldre versjon av Doughnut Forge må oppdatere før de kan legge til dette kortet.»
- v1-kort importeres fortsatt nøyaktig som før.
- Når et nytt kort legges til, viser meldingen navnet og kontaktkoden til kontakten, ber personen sammenligne koden med den på kontaktens egen skjerm Identitet, og sier at kontakten skal fjernes hvis kodene er forskjellige. Når flere kort legges til samtidig, vises koden til hvert kort før de legges til. Et gammelt kort viser ingen kode. Å legge til blir aldri blokkert.
- Hver person deler kortet sitt én gang til, slik at kontaktene får de nye nøklene. Inntil da viser v3-filer fra personen «Avsenderen er ikke i Kontakter, eller kontaktkortet til avsenderen er utdatert.» Dette er fordi det gamle kortet inneholder signeringsnøkkelen fra før v3, som v3 ikke lenger bruker, så personen vises ikke med navn.

**Kontaktlager.** Kontaktene til hver identitet holdes i én fil, `contacts-<16 hex characters>.vlts`, der navnet kommer fra nøkkelen for filnavnet til kontaktlageret (avsnitt 2.2):

```
"VLTS" || version (u16 LE) = 1 || nonce (12 random bytes, fresh on every save)
       || AES-256-GCM(contact-store key, nonce, JSON list of contacts) with its 16-byte tag
AAD = "VLTS" || version (u16 LE)
```

Nøkkelen for kontaktlageret er HKDF-nøkkelen på 32 byte i avsnitt 2.2.

<details class="checked">
<summary>Slik kontrolleres dette</summary>

Automatiserte tester bygger kort og endrer så hver nøkkel og hver signatur etter tur, kutter kort av, legger til byte etter slutten, oppgir feil versjon eller suite, en DID som ikke kan tolkes, og en ML-KEM-nøkkel som ikke består inndatakontrollen i standarden; hvert slikt kort avvises. Andre tester kontrollerer at begge signaturene dekker nøyaktig meldingen som beskrives her, med sin kontekst, at Ed25519-kontrollen er streng, og at ML-DSA-signeringen er gardert. Testene av kontaktkoden kontrollerer formatet (fire grupper på fire, bare lettleste tegn), at den samme identiteten alltid gir den samme koden, at forskjellige identiteter gir forskjellige koder, og at kode v2 endres når én av signeringsnøklene endres. Et frossent v2-kort leses tilbake med navn, DID og nøkler, og et frossent v1-kort fra en utgitt versjon kan fortsatt importeres.

</details>

---

## 7. Hvem sendte den: avsenderen, og begrensningene

**Kort fortalt.** Appen oppgir en kontakt som avsender bare når filen er signert med nøklene på det nye kortet til den kontakten. Ellers viser den at avsenderen er ukjent, og filer i eldre formater viser alltid en ukjent avsender. Navnet er bare så pålitelig som kortet: sammenlign kontaktkoden.

### 7.1 Hvem som kan oppgis som avsender

Etter at en v3-pakke har bestått hver kontroll i avsnitt 4.8, også begge signaturene, avgjør appen hvordan avsenderen vises:

| Pakke | Signert av | Vises som | Hva skjermen sier |
|---|---|---|---|
| v3 | begge nøklene er personens egne | personen | «Fra deg» |
| v3 | personens egen Ed25519-nøkkel med en annen ML-DSA-87-nøkkel | ukjent avsender | «Avsenderen er ikke i Kontakter, eller kontaktkortet til avsenderen er utdatert.» og «Hvis du ikke ventet dette, sjekk med personen som sendte det før du åpner eller bruker det.» |
| v3 | begge nøklene stemmer med nøklene på v2-kortet til en kontakt | oppgitt som den kontakten | «Fra» og navnet på kontakten |
| v3 | Ed25519-nøkkelen til en kontakt som bare er kjent fra et gammelt kort (i praksis bare en fil laget av en testversjon av v3 før rettelsen i avsnitt 8, som signerte med nøkkelen fra før v3: filer fra 3.0.0 signeres med den nye nøkkelen, som ikke noe gammelt kort har, så de havner i raden «alle andre») | ukjent avsender; aldri oppgitt med navn | «Avsender vises ikke» og «Avsenderens kontaktkort er utdatert. Be om det nye kortet, slik at filene deres kan vise navnet deres.» |
| v3 | alle andre | ukjent avsender | «Avsenderen er ikke i Kontakter, eller kontaktkortet til avsenderen er utdatert.» og «Hvis du ikke ventet dette, sjekk med personen som sendte det før du åpner eller bruker det.» |
| engine 1, engine 2 | hvem som helst | ukjent avsender | «Avsender vises ikke» og «Denne filen ble laget med en eldre versjon av Doughnut Forge, så den viser ikke hvem som sendte den.» |

Kjernen avgjør raden og sier fra til skjermen; skjermen slår bare opp navnet på kontakten fra DID-en kjernen gir, og viser «Avsender vises ikke» hvis den kontakten ikke lenger er i listen. Veiledningen på iPhone, iPad og Android sier det samme: bare filer laget med Doughnut Forge 3.0 eller nyere kan vise hvem som sendte dem, og bare når avsenderens kontaktkort er oppdatert. File Inspector sier at avsenderen bare kan ses for filer laget med Doughnut Forge 3.0 eller nyere.

Bare v3 kan oppgi en avsender, og bare når et v2-kort binder begge signeringsnøklene til en kontakt.

### 7.2 Hva «oppgitt som kontakt» betyr, og hva det ikke betyr

Det betyr: denne pakken, hodet og hver byte av innholdet ble signert av de to signeringsnøklene som fulgte med kortet personen importerte for den kontakten, og ingenting er endret siden.

Det betyr ikke:

- **At kortet tilhører den personen.** Det er bare så sikkert som sammenligningen av kontaktkoden på kortet med koden på den personens egen skjerm Identitet; appen viser koden når kortet legges til eller oppdateres, og på raden til kontakten (avsnitt 6.4).
- **At enheten til avsenderen ikke var kompromittert.** Alle som har frøet, gjenopprettingsordene eller den opplåste enheten til avsenderen, kan signere som avsenderen.
- **Når den ble sendt.** v3-pakker har ingen signert dato.
- **At avsenderen mente den for denne personen.** Signaturen dekker pakken som helhet, med alle nøkkelplassene, ikke én mottaker.

### 7.3 Hva «ukjent avsender» betyr

Pakken ble åpnet og begge signaturene ble godkjent, men signeringsnøklene tilhører ikke personen eller noen kontakt som er kjent fra et v2-kort; eller pakken er i et eldre format, som ikke kan oppgi avsenderen; eller signaturene ble aldri nådd (avsnitt 7.4). En pakke med ukjent avsender vises med en advarsel og avvises ikke: innholdet er intakt så langt pakkens egne kontroller går, men ingenting sier hvem som laget den.

I v3 kommer advarselen på slutten av åpningen, når signaturene er kontrollert, ikke i starten.

### 7.4 En mappe som stoppes underveis

Når personen stopper åpningen av en stor mappe underveis, beholdes filene som allerede er ferdige, resten av pakken leses ikke, og traileren og signaturene kontrolleres aldri. Avsenderen vises da som ukjent («Avsender vises ikke»), og skjermen legger til: «Fordi dekrypteringen ble stoppet, kunne appen ikke kontrollere hvem som sendte denne mappen.»

De beholdte filene bestod AES-GCM-kontrollene for segmentene sine, så de er nøyaktig det som noen med pakkenøkkelen skrev. Det kan være avsenderen, eller en hvilken som helst annen mottaker av den samme pakken. Bare en fullstendig åpnet pakke får signaturene kontrollert.

(Å stoppe mens en mappe *krypteres* er noe annet: pakken blir ferdig og signert, og inneholder bare filene som ble ferdige før stoppet.)

### 7.5 Ikke-benektbarhet: mottakere kan vise andre hvem som signerte

v3-signaturer er vanlige digitale signaturer over pakken. En mottaker kan vise pakken, sammen med pakkenøkkelen eller den åpnede traileren, til hvem som helst, og den personen kan kontrollere at nøklene til underskriveren signerte nøyaktig det hodet og det innholdet. Signaturen kan kontrolleres av alle som har pakken eller den åpnede signeringsblokken; den beviser hvilke nøkler som signerte, og knytter dem til en person bare så langt kontaktkortet til underskriveren gjør det (avsnitt 7.2). Dette er prisen for en signatur som dekker innholdet; v3 velger den slik at en mottaker ikke kan endre det en underskriver sa. Den som trenger meldinger som senere kan benektes, bør ikke stole på Doughnut Forge for det.

Utenforstående som ikke kan åpne pakken, kan ikke se hvem som signerte den: signeringsblokken er kryptert (avsnitt 4.7).

<details class="checked">
<summary>Slik kontrolleres dette</summary>

Automatiserte tester kontrollerer hver rad i tabellen i avsnitt 7.1: personens egen pakke; at begge nøklene må stemme (én nøkkel som stemmer, er ikke nok); en kontakt som bare er kjent fra et gammelt kort, vist som ukjent med en oppfordring om å be om det nye kortet; en fremmed vist som ukjent; og hvert eldre format alltid vist som ukjent. En annen test lar en mottaker bygge innholdet i en pakke på nytt under de opprinnelige signaturene, og pakken avvises. En mappe som stoppes underveis, beholder de ferdige filene og viser avsenderen som ukjent. En pakke med endret trailer beholder ingenting. Flere tester kontrollerer hva kjernen sier til skjermene for hver rad (bare identiteten til en navngitt kontakt sendes videre, og ingenting i det hele tatt for en fil som ikke ble åpnet), og gjengir både skrivebords- og telefonvinduene for hver rad, og kontrollerer ordene over og at ingen skjerm hevder at avsenderen ble stadfestet.

</details>

---

## 8. Trusselmodell

**Kort fortalt.** En trusselmodell viser hvem som kan angripe, hva de kan gjøre, og hva som stopper dem. v3 er utformet mot personer som får tak i filer, endrer dem, eller lagrer kopier av dem nå for å angripe senere med en kvantedatamaskin. Den kan ikke beskytte en enhet som allerede er kompromittert, filer når mottakerne har dem, eller noe som helst mot noen som har både enheten og passordet til den. Avsnittet begynner med en svakhet som ble funnet og rettet før lanseringen, og hva den fortsatt betyr for identiteter laget tidligere.

### En svakhet som ble funnet og rettet før lanseringen

**Feilen, med enkle ord.** I Doughnut Forge 2.0.0 og tidligere ble selve frøet (hemmeligheten som de 24 gjenopprettingsordene skriver ned) brukt direkte som X25519-nøkkelen til identiteten. Den tilhørende offentlige nøkkelen er en del av DID-en til identiteten, som står på hvert kontaktkort personen deler. En stor nok kvantedatamaskin, hvis en slik noen gang bygges, kunne regne seg tilbake fra den ene offentlige nøkkelen til en kort liste med mulige frø og finne ut hvilket som er det riktige. Fra frøet kunne den så gjenskape hver nøkkel i identiteten, også postkvantenøklene: den kunne åpne hver fil forseglet til den identiteten og signere som den personen. For identiteter tilførte postkvantehalvdelen av utformingen derfor ingen beskyttelse mot en kvantedatamaskin.

**Den nøyaktige detaljen.** Før v3 var X25519-hemmeligheten selve frøet på 32 byte (X25519-biblioteket gjør «clamping» på det når det brukes), og den offentlige nøkkelen, X25519(frø), er den første nøkkelen i hver DID (avsnitt 2.2). Shors algoritme på en kvantedatamaskin, eller en hvilken som helst annen måte å ta diskrete logaritmer på Curve25519, gir den clampede skalaren, men bare modulo gruppeordenen. Clamping overskriver 5 bit i frøet (bit 0, 1, 2, 254 og 255). Fordi en clampet skalar er et multiplum av 8 og ligger mellom 2^254 og 2^255, har hver verdi modulo gruppeordenen høyst én mulig skalar. En offentlig X25519-nøkkel viser ikke fortegnet sitt, så én offentlig nøkkel etterlater høyst 64 kandidatfrø. Hver kandidat kan kontrolleres billig mot offentlige verdier: den offentlige ML-KEM-768-nøkkelen i den samme DID-en, som lages fra frøet gjennom HKDF, og Ed25519-, ML-DSA-87- og ML-KEM-1024-nøklene på et v2-kort. Det riktige frøet blir funnet med sikkerhet. Fra det følger, gjennom HKDF-etikettene, de private nøklene for ML-KEM-768, ML-KEM-1024 og ML-DSA-87 og nøkkelen for kontaktlageret, og Ed25519-nøkkelen, som også brukte frøet direkte som sin hemmelige nøkkel etter RFC 8032. (Den offentlige Ed25519-nøkkelen alene avslørte ikke frøet, fordi signeringsskalaren i Ed25519 lages fra SHA-512 av frøet.) Det samme gjelder for alle som finner en klassisk måte å ta diskrete logaritmer på Curve25519.

**Hvordan den ble funnet.** Feilen ble funnet av en uavhengig intern gjennomgang utført av KI-gjennomgåere som ikke hadde sett designarbeidet, mens de kontrollerte dette dokumentet mot appens kode, og den ble stadfestet av en annen KI-gjennomgåer som ikke fikk vite om det første funnet. Ingen ekstern revisjon utført av menneskelige kryptografer har funnet sted ennå.

**Rettelsen.** I v3 lages hver nøkkel fra frøet gjennom HKDF-SHA256 med en egen etikett, og frøet brukes aldri direkte som nøkkel for noe nytt; bare i minnet, for å åpne det som ble forseglet til den gamle nøkkelen. De to nøklene som brukte det direkte, har nå egne etiketter: `doughnut-forge v3 x25519 secret` for X25519-hemmeligheten og `doughnut-forge v3 ed25519 seed` for den hemmelige Ed25519-nøkkelen, hver på 32 byte fra HKDF-SHA256 uten salt (avsnitt 2.2). Hver offentlige nøkkel appen publiserer, lages nå fra frøet gjennom HKDF, så ingen offentlig verdi avslører frøet. En diskret logaritme på den nye offentlige X25519- eller Ed25519-nøkkelen gir bare HKDF-resultatet for den nøkkelen; å komme derfra til frøet ville også kreve å reversere HKDF-SHA256, så det finnes ingen kandidatfrø å kontrollere. Å knekke X25519 åpner da bare X25519-halvdelen av en nøkkelplass, og ML-KEM-halvdelen trengs fortsatt, slik hybridutformingen er ment. Gjenopprettingsordene endres ikke, så ingen må lage en ny sikkerhetskopi. DID-en og kontaktkoden til hver identitet endres én gang (avsnitt 2.3). For å åpne filer forseglet til den gamle nøkkelen (filer laget før v3, og nye filer fra personer som fortsatt har det gamle kortet) lager appen fortsatt den gamle X25519-nøkkelen fra frøet, bare i minnet, og publiserer den aldri.

**Hvem som er berørt.** Nøkler publisert av Doughnut Forge 2.0.0 og tidligere utgivelser, og av testversjoner av v3 laget før rettelsen. v3 er den første utgivelsen der disse nøklene er rettet. Alt som er publisert under de gamle nøklene, forblir eksponert. Uansett hvor den gamle DID-en til en identitet er skrevet ned, kan noen med en stor nok kvantedatamaskin i fremtiden få tak i frøet til den identiteten, og med det hver nøkkel, gammel og ny. Den gamle DID-en står i, eller beskytter:

- hvert kontaktkort som ble delt før rettelsen (v1-kort, og v2-kort fra testversjoner), og hver DID som er vist, kopiert eller tatt skjermbilde av;
- hodet i hver fil i eldre format (engine 1), som nevner DID-en til hver mottaker i klartekst;
- hver fil sendt til en kontakt som appen bare kjenner fra et gammelt (v1) kort, også filer sendt med v3: nøkkelplassen i filen er forseglet til X25519-nøkkelen i den gamle DID-en til kontakten, så den forblir eksponert på samme måte; et nytt kort fra den samme identiteten endrer ikke det, bare at kontakten lager en ny identitet, gjør det.

For en slik identitet ville dette åpne hver fil forseglet til den, i hvilket som helst format, også filer forseglet til de nye nøklene etter v3, og ville la angriperen signere som den personen. Appen kan ikke kalle tilbake en DID som har kommet ut. For disse identitetene er nye gjenopprettingsord (en ny identitet, med det nye kortet delt på nytt) den eneste løsningen. Identiteter laget med v3, og identiteter der den gamle DID-en aldri forlot enheten, er ikke berørt.

### 8.1 Hva v3 er utformet for å beskytte mot

| Angriper | Beskyttelse |
|---|---|
| Noen som får tak i en pakke (en mistet minnepinne, en kopiert e-post, en skymappe) | Kan ikke lese innholdet eller navnet, se om det er en fil eller en mappe (et notat sendes som tekst, så det viser at det er et notat), se hvem den er til eller hvem som signerte den, eller se hvor mange personer den er til utover det utfylte trinnet, unntatt det nøyaktige antallet mottakere som bare er kjent fra et gammelt kort (avsnitt 8.3) |
| Noen som lagrer pakker nå for å knekke dem senere med en kvantedatamaskin | Hver nøkkelutveksling omfatter ML-KEM; hver v3-signatur omfatter ML-DSA-87; siden v3 avslører det ikke frøet å knekke en X25519- eller Ed25519-nøkkel. Ikke for en identitet der DID-en fra før v3 ble delt, for engine 1-filer der hodet nevner den gamle DID-en, eller for en nøkkelplass forseglet til en kontakt som bare er kjent fra et gammelt kort (avsnitt 3.2): se «En svakhet som ble funnet og rettet før lanseringen» |
| Noen som endrer, kutter av, stokker om, forlenger eller skjøter sammen en pakke | Avvist, uten at noe beholdes (avsnitt 4.8; se avsnitt 8.2 om at appen stoppes under åpning) |
| En mottaker som skriver om innholdet under signaturene til underskriveren | Avvist: signaturene dekker innholdet |
| Noen som bygger én pakke som åpnes forskjellig for forskjellige mottakere | Avvist av nøkkelforpliktelsen |
| Noen som lager et falskt kontaktkort i navnet til en venn | Kortet viser en annen kontaktkode v2, og appen viser den når kortet legges til. Det falske kortet blir bare oppdaget når personen sammenligner kodene (avsnitt 6.3). Tilfellene ved lanseringen av 3.0.0 står under denne tabellen. |
| Noen med innstillingsfilen som gjetter passord | Hver gjetning koster en Argon2id-kjøring med 256 MiB og 3 gjennomløp når identiteten er låst opp i 3.0.0; en innstillingsfil eller kopi fra før det koster fortsatt 19 MiB og 2 gjennomløp per gjetning (avsnitt 5.4) |
| En konstruert fil som skal få appen til å krasje eller bruke opp minnet | Lengdene på hode, segmenter og metadata og Argon2-innstillingene kontrolleres mot faste grenser før bruk. Åpningen stopper før enheten går tom for lagringsplass eller minne, og fjerner det den skrev (avsnitt 4.8); se avsnitt 8.2 for hva det likevel koster. |

Falske kontaktkort ved lanseringen av 3.0.0:

1. Hver DID endres én gang, så det første nye kortet fra hver venn blir enten lagt til som en ny kontakt eller erstatter den gamle kontakten til vennen gjennom «Oppdater kontaktkort»; uansett vises kontaktkoden til kortet.
2. Et falskt nytt kort kan på samme måte erstatte en kontakt som bare er kjent fra et gammelt kort, og blir bare oppdaget når kodene sammenlignes.
3. Til et falskt kort er funnet og fjernet, viser filer signert av den som laget kortet, navnet til vennen, og filer sendt til den kontakten forsegles til nøklene på det falske kortet: hvis kortet har DID-en til den som laget det, kan den som laget kortet, åpne filene, og vennen kan ikke; hvis kortet kopierer DID-en til vennen, kan ingen av dem åpne filene.
4. Et kort som gjentar en DID som allerede er lagret for en kontakt, avvises hvis den kontakten ble lagret med en signeringsnøkkel. Dette hjelper ikke ved lanseringen av 3.0.0: hver venn er fortsatt lagret under den gamle DID-en, så et falskt kort som kopierer den nye DID-en til vennen, blir godtatt, som en ny kontakt gjennom «Legg til kontakt» eller som en erstatning gjennom «Oppdater kontaktkort». Det samme gjelder for et kort som gjentar den lagrede DID-en til vennen når den kontakten ble lagret uten signeringsnøkkel (et gammelt kort som ikke hadde noen egen signeringsnøkkel). I hvert tilfelle viser appen kontaktkoden til kortet; filer sendt til den kontakten kan da ikke åpnes av noen av dem.

### 8.2 Hva det IKKE beskytter mot

- **En kompromittert enhet.** Skadevare eller noen med full kontroll over enheten mens appen er låst opp, kan lese frøet, passordet, åpnede filer og alt på skjermen. Ingen app kan beskytte mot sin egen plattform.
- **Noen med passordet og enheten, eller de 24 gjenopprettingsordene.** Hver av disse gir identiteten.
- **Koden til enheten på iPhone og iPad**, der opplåsing med Face ID eller Touch ID er slått på: iOS godtar koden i stedet for Face ID eller Touch ID.
- **Mottakere.** Alle som kan åpne en pakke, kan lagre, kopiere, videresende eller publisere innholdet, og kan vise andre hvem som signerte den (avsnitt 7.5).
- **Metadata utenfor pakken.** Størrelsen på filen: den totale størrelsen er synlig, og fordi hodet, rammen rundt hvert segment (21 byte: flagget, lengden og taggen) og traileren på 7 331 byte har kjent størrelse, kan den komprimerte størrelsen på innholdet regnes ut nøyaktig fra den; navnet på disken (som standard det opprinnelige navnet uten filendelse, pluss `.vlt2`, for eksempel `report.vlt2`; gi filen et nytt navn hvis navnet er privat), datoene filsystemet gir filen, hvor den er lagret, og hvem den sendes til gjennom andre apper. Komprimering betyr at der en angriper kan velge en del av innholdet, kan forskjeller i størrelse avsløre noe om resten.
- **Sidekanaler som plattformen styrer.** En sidekanal er informasjon som lekker fra hvordan en enhet arbeider, snarere enn fra det den gir ut: tidsbruk, strømforbruk, hurtigbuffer- og minneoppførsel, operativsystemets veksling (swap) og krasjdumper, skjermbilder tatt av systemet, og hva andre apper kan se. Appen bruker biblioteker som tar sikte på å kjøre i konstant tid, og nullstiller de fleste hemmeligheter den holder når de forkastes. Noen kortlivede kopier, laget inne i biblioteker og i deler av appens egen kode (for eksempel mens en fil åpnes, eller mens en ny identitet lages), nullstilles ikke. Appens kjerne nullstiller gjenopprettingsord den leser (ved gjenoppretting, tilbakestilling av passordet eller kontroll av ordene) når den har brukt dem; ordene til en ny identitet, laget for å vises, nullstilles ikke. Den nullstiller passordet når den har brukt det, bortsett fra at den etter en opplåsing beholder passordet til appen låses (avsnitt 9.1). Gjenopprettingsordene og passordet går også gjennom appens skjermer når de vises eller skrives inn; det minnet styres av systemets nettvisning (web view) og kan ikke låses eller nullstilles av appen.
- **Et tapt passord uten gjenopprettingsord.** Det finnes ingen server og ingen tilbakestilling som ikke krever gjenopprettingsordene. Identiteten, og hver pakke som bare er forseglet til den, kan ikke åpnes igjen.
- **Ukrypterte kopier.** Originalfilen blir liggende der den var etter krypteringen, og åpnede filer er vanlige filer. Det er opp til personen å slette dem. På SSD-er er det ikke sikkert at de gamle dataene er borte etter sletting eller overskriving.
- **Gamle formater.** Filer laget før v3 beholder den eldre beskyttelsen sin: signaturene dekker ikke innholdet, og filene vises alltid som fra en ukjent avsender.
- **At appen stoppes mens en fil åpnes.**
  På Mac og Windows, hvis selve appen stoppes under åpning (et krasj eller en tvungen avslutning), blir en midlertidig fil eller mappe med navnet `.forge-partial-…` (skjult på Mac, synlig på Windows) liggende i målmappen til appen starter neste gang og fjerner den (avsnitt 4.8). Den inneholder den delen som allerede er dekryptert, før signaturene ble kontrollert. Inntil da kan alle som kan lese den mappen, lese den; hvis mappen ikke kan nås ved den starten, blir elementet liggende, og appen sier hvor det er. En vanlig avslutning fjerner det med en gang. På iPhone, iPad og Android åpner appen filer i sin egen private mappe og tømmer den hver gang den starter, så ingenting blir liggende i en mappe personen kan se.
- **En konstruert pakke som bruker opp minne eller lagringsplass.**
    En konstruert pakke kan dekomprimeres til langt mer enn sin egen størrelse. Appen stopper den før enheten går tom for lagringsplass eller minne (avsnitt 4.8) og fjerner det den skrev, men inntil da tar den opp lagringsplass eller minne på enheten, og andre apper kan en kort stund ha mindre. Notater i det nye formatet kontrolleres mot signaturene før de dekomprimeres. Filer og mapper i det nye formatet skrives mens de leses, og kontrolleres på slutten; pakker i eldre formater (engine 1 og engine 2) har bare en signatur over hodet, ikke over innholdet. Hvem som helst kan lage en slik pakke til hvem som helst de har DID-en eller kontaktkortet til.
- **En fremtidig kvantedatamaskin, for identiteter der den gamle DID-en ble delt.** For en identitet der DID-en eller kontaktkortet fra før v3 ble delt, og for hver engine 1-fil der hodet nevner den DID-en, kan en stor nok kvantedatamaskin få tak i frøet og hver nøkkel, og åpne det som ble forseglet til den identiteten. Nye gjenopprettingsord (en ny identitet) er den eneste løsningen («En svakhet som ble funnet og rettet før lanseringen», over). Det samme gjelder for en fil sendt til en kontakt som appen bare kjenner fra et gammelt kort, selv fra en avsender med v3: den nøkkelplassen er forseglet til den gamle DID-en til kontakten (avsnitt 3.2). Å oppdatere kontakten med det nye kortet til kontakten fjerner ikke dette, fordi frøet til kontakten, og med det de nye nøklene til kontakten, kan hentes ut fra den gamle DID-en; bare at kontakten lager en ny identitet og deler kortet for den, fjerner det for senere filer.
- **Ingen fremadrettet hemmelighold og ingen tilbakekalling.** Filer forsegles til de langlivede nøklene til hver mottaker, som lages fra frøet (bare avsendersiden av hver nøkkelplass er ny), så alle som senere får tak i de 24 gjenopprettingsordene eller frøet, kan åpne hver lagrede kopi av en fil som er sendt til den identiteten. En lekket identitet kan ikke tilbakekalles eller byttes ut, unntatt ved å lage en ny identitet, og gamle filer forblir lesbare under den gamle.
- **Svakheter som ennå ikke er kjent** i algoritmene eller bibliotekene som brukes. Hybridutformingen begrenser skaden av én knekt algoritme, for identiteter som ikke rammes av begrensningen over; den kan ikke utelukke feil i begge.

### 8.3 Hva som kan ses uten nøkkelen (en v3-pakke)

| | Uten nøkkelen |
|---|---|
| Filinnhold og opprinnelig navn | Skjult |
| Fil eller mappe | Skjult (et notat sendes som tekst, så det viser at det er et notat) |
| Hvem den er til, hvem som signerte den | Skjult |
| Hvor mange personer som kan åpne den | Bare det utfylte trinnet: 4, 8, 16, 32, 64, deretter multipler av 64 |
| Hvor mange mottakere som har et gammelt kort | Synlig, nøyaktig (ikke hvem): utfyllingen legger aldri til nøkkelplasser for gamle kort, så dette antallet er ikke skjult. Det går ned etter hvert som folk deler det nye kortet sitt |
| Lengden på det opprinnelige navnet | Bare det utfylte trinnet for metadataene (512 byte, 1 KiB, 2 KiB, ...) |
| Størrelse | Synlig: den totale filstørrelsen, som den komprimerte størrelsen på innholdet kan regnes ut nøyaktig fra (hodet, de 21 bytene med ramme i hvert segment og traileren på 7 331 byte har kjent størrelse) |
| At det er en Doughnut Forge-fil, engine 3, suite 1 | Synlig |
| Datoer | Ingen inni, unntatt i en mappe (tidspunktet for siste endring av hver fil, som bare mottakere kan lese) |

<details class="checked">
<summary>Slik kontrolleres dette</summary>

Beskyttelsene i avsnitt 8.1 testes hver for seg i avsnittet som er nevnt ved siden av dem. I tillegg går automatiserte tester gjennom de lagrede bytene i en hel v3-pakke, nøkkelplassene, forpliktelsen og traileren i den, et v2-kort og en identitetsblob i versjon 2, og kontrollerer at ingen av dem deler noen sekvens på 8 byte med en hemmelighet. For hele pakken er disse hemmelighetene pakkenøkkelen, de tre undernøklene laget fra den, frøet til avsenderen og Ed25519-, ML-DSA-87-, ML-KEM-768- og ML-KEM-1024-hemmelighetene laget fra det, og frøet og ML-KEM-hemmelighetene til mottakeren; for v2-kortet frøet og Ed25519-, ML-DSA-87- og ML-KEM-1024-hemmelighetene til det; for identitetsbloben frøet og nøkkelen laget fra passordet. Konstruerte lengder og Argon2-innstillinger utenfor området avvises før noe arbeid gjøres, uten at appen krasjer.

</details>

---

## 9. Forskjeller mellom plattformer

**Kort fortalt.** Kryptografien er den samme på hver plattform: én felles kjerne, de samme formatene og de samme bytene. Det som er forskjellig, er hvordan hver plattform beskytter appens filer, og hvordan opplåsing med fingeravtrykk eller ansikt fungerer. Android beskytter appens filer på en annen måte enn iPhone, og dette dokumentet hevder ikke at Android har filbeskyttelsen til iPhone.

### 9.1 Det samme overalt

- Én Rust-kjerne står for all kryptografi på hver plattform: den samme koden, de samme formatene, de samme bytene. En pakke, et kort eller en identitet laget på én plattform kan åpnes på hver annen.
- Identitetsbloben, det krypterte kontaktlageret og innstillingsfilen har det samme formatet overalt.
- Mens appen er låst opp, holdes frøet i minne beskyttet av libsodium og nullstilles når appen låses. Kjernen beholder også passordet, i vanlig minne, og nullstiller det når appen låses.
- Gjenopprettingsord gjenoppretter den samme identiteten på hvilken som helst plattform.

### 9.2 Hvor identiteten oppbevares, og hvordan opplåsing fungerer

| Plattform | Identitetsblob | Opplåsing | Ekstra beskyttelse fra plattformen |
|---|---|---|---|
| **iPhone og iPad** | I appens innstillingsfil | Passord, eller Face ID / Touch ID hvis det er slått på. Passordet (ikke frøet) oppbevares da i iOS-nøkkelringen, bare på denne enheten, og kan bare leses mens enheten er låst opp; iOS gir det fra seg etter Face ID, Touch ID eller enhetskoden. | Hver fil appen har, bruker iOS-databeskyttelsen «Complete»: uleselig mens enheten er låst. Innstillingsfilen utelates fra sikkerhetskopier. Personverndekke i appveksleren. |
| **Android** | I appens innstillingsfil, i appens private mappe | Passord, eller opplåsing med fingeravtrykk eller ansikt der telefonen har sterk biometri registrert. Passordet oppbevares kryptert under en nøkkel i Android Keystore som krever sterk biometri, fingeravtrykk eller ansikt, ved hver bruk, uten reserveløsning med PIN-koden til telefonen. Hvis et nytt fingeravtrykk eller ansikt legges til, blir den nøkkelen ubrukelig, og appen ber da om passordet og forklarer hvorfor. | Lagring kryptert med påloggingsdataene (credential-encrypted storage): uleselig etter en omstart til telefonen låses opp første gang, men lesbar mens telefonen er låst etter det. Ingen sikkerhetskopiering av appen og ingen overføring fra enhet til enhet. Releasebygg blokkerer skjermbilder og opptak. |
| **Mac** | I appens innstillingsfil | Bare passord | macOS App Sandbox. Innstillingsfilen utelates fra sikkerhetskopier i Time Machine. |
| **Windows** | I appens innstillingsfil | Bare passord | Ingen som er spesifikk for appen. |
| **Linux** | Linux er ikke en støttet plattform ennå; ingenting hevdes for den. | | |

### 9.3 Android er ikke iOS

Android har ingen motsvarighet til databeskyttelsesklassen i iOS som iPhone bruker for appens filer. På en Android-telefon som er låst, men som har vært låst opp siden siste omstart, kan en angriper som kommer forbi Androids egen atskillelse av apper (en rootet eller utnyttet telefon), lese appens filer. Pakkene, identitetsbloben og kontaktlageret er fortsatt kryptert av appen og krever nøklene eller passordet til personen. DID-en og visningsnavnet i innstillingsfilen er ikke det, og en fil appen nettopp har åpnet, kan leses i appens private mappe til appen tømmer den (når dekrypteringsvinduet lukkes, etter at filen er delt eller lagret, eller ved neste start). Ingenting i appens tekst hevder databeskyttelse som i iOS for Android.

På Android, hvis System WebView på telefonen er eldre enn versjon 111, viser appen bare en skjerm som ber personen oppdatere den fra Google Play; knappen åpner Google Play, og appen selv oppretter ingen forbindelse.

### 9.4 Biometri på datamaskiner

Kode for opplåsing med biometri (fingeravtrykk eller ansikt) på datamaskiner finnes, men er slått av: Rust-kjernen nekter å gi fra seg et lagret passord på datamaskiner, og skjermene tilbyr det ikke på Mac eller Windows.

### 9.5 De samme bytene på hver prosessor

Et bibliotek kan i sjeldne tilfeller beregne forskjellige resultater på forskjellige prosessorer. Postkvantetestene (avsnitt 11) kjøres derfor på hver prosessorfamilie appen leveres for: Mac arm64 (alle tester), Mac x86_64 og iOS-simulatoren (NISTs testdata, kryssjekken mot libcrux, nøkkel-, format- og endringstestene; de frosne v3-testfilene), Android arm64 og armv7 (de samme testene, kjørt på en Pixel 6a, med testdataene kontrollert fil for fil mot kopien på byggemaskinen før kjøringen, og med antallet testvektorer og filer som ble kontrollert, sammenlignet), og Windows x86_64 (de samme testene, kjørt i releasebygget på Windows før Windows-appen lages). iPhone- og iPad-maskinvare kontrolleres gjennom selve appen: med 3.0.0 åpnes filer kryptert på en Mac og på en Android-telefon på en iPhone og en iPad, og filer kryptert på iPhone og iPad åpnes på de andre enhetene.

### 9.6 Tid for opplåsing

Mediantid for én Argon2id-kjøring med v2-innstillingen (256 MiB, 3 gjennomløp, 1 bane), fem kjøringer hver: Mac arm64 355 ms; Android-emulator (arm64) 440 ms; iOS-simulator 793 ms; Pixel 6a 597 ms med 64-bitsversjonen telefonen kjører, og 2 304 ms med 32-bitsversjonen, som bare telefoner uten 64-bitsstøtte kjører. Tiden på en ekte iPhone ble ikke målt separat. Tregere telefoner bruker lengre tid; innstillingen er lagret i bloben, så ingenting slutter å fungere.

<details class="checked">
<summary>Slik kontrolleres dette</summary>

Automatiserte tester leser innstillingene og koden til Android-appen. De kontrollerer at releasebygg blokkerer skjermbilder og opptak og slår av sikkerhetskopiering av appen og overføring fra enhet til enhet. De kontrollerer også at releasebygg utelater tillatelsene til å bruke internett og til å se nettverkstilkoblinger. For opplåsing med fingeravtrykk eller ansikt kontrolleres det at den krever sterk biometri ved hver bruk. På Mac, iPhone og iPad kontrollerer tester at innstillingsfilen er merket for å utelates fra sikkerhetskopier. Det kontrolleres at kjernen avviser biometriveien på datamaskiner. Opplåsingstidene ble målt for hånd, fem kjøringer på hver plattform, og medianen er oppgitt.

</details>

---

## 10. Tilfeldighet

**Kort fortalt.** Hver tilfeldig verdi appen bruker for v3, for eksempel nøkler, kommer rett fra den sikre tilfeldighetsgeneratoren i operativsystemet, gjennom én liten del av appen. Hvis operativsystemet ikke kan levere tilfeldige byte, stopper operasjonen; appen faller aldri tilbake på noe svakere.

### 10.1 Én kilde

Hver tilfeldig verdi v3-koden bruker, kommer fra den sikre tilfeldighetsgeneratoren i operativsystemet, gjennom én liten modul bygget på biblioteket `getrandom`. Hver trekning går rett til operativsystemet; appen gir aldri selv en tilfeldighetsgenerator en startverdi, ingenting mellomlagres, og ingen trekning gjenbrukes til to formål. Hvis kilden i operativsystemet svikter, mislykkes operasjonen; den faller aldri tilbake på svakere byte. Modulen kontrollerer også at kilden svarer før en jobb starter, så en jobb feiler før den begynner i stedet for underveis.

### 10.2 Hva som trekkes

| Verdi | Byte | Når |
|---|---|---|
| Pakkenøkkel (DEK) | 32 | hver pakke |
| file_salt | 32 | hver pakke |
| Fremdrifts-ID (lagres ikke) | 16 | hver pakke |
| Efemær X25519-hemmelighet | 32 | hver nøkkelplass, ekte eller blind |
| Tilfeldighet m for ML-KEM-innkapsling | 32 | hver nøkkelplass, ekte eller blind |
| Frø til engangsnøkkel for ML-KEM-1024 | 64 | hver blindplass |
| Engangshemmelighet for X25519 | 32 | hver blindplass |
| Innpakket verdi i blindplass | 32 | hver blindplass |
| Trekninger for stokking | 4 hver, flere ved forkastelse | hver pakke |
| Garderingstilfeldighet for ML-DSA | 32 | hver pakkesignatur og hvert kort |
| Salt og nonce for identitetsblob v2 | 16 + 12 | hver innpakking |
| Frø for ny identitet | 32 | hver ny identitet |
| Nonce for kontaktlageret | 12 | hver lagring av kontaktlageret |
| Posisjoner for kontrollen av gjenopprettingsord | 1 per posisjon, flere ved forkastelse | hver kontroll av gjenopprettingsord |
| Navn på midlertidig utdata (`.forge-partial-…`) | 8 | hver midlertidige fil eller mappe |
| Registreringsmappe for hver kjøring av appen | 8 | hver start |
| Navn på innboksmappe for en fil som deles inn i appen (Android) | 16 | hver fil som deles inn eller velges |

<details class="checked">
<summary>Slik kontrolleres dette</summary>

Automatiserte tester forsegler mange nøkkelplasser og identitetsblober og kontrollerer at hver tilfeldig verdi er ny hver gang, og at verdier som er trukket til forskjellige formål, ikke deler noen byte. Det kontrolleres at tilfeldighetskilden svarer, og at den gir forskjellig resultat hver gang.

</details>

---

## 11. Testing

**Kort fortalt.** Hver endring i kryptografien ble skrevet med testene først. Postkvantealgoritmene kontrolleres mot NISTs egne testdata og mot en annen, uavhengig implementasjon. Eksempelfiler i hvert tidligere format appen fortsatt leser, oppbevares sammen med testene, og hver nye versjon må kunne åpne dem.

### 11.1 NISTs testdata

Et utvalg av NISTs ACVP-testvektorer (publiserte kjente svar, hentet 13. november 2026, med kilden og hashen til hele NIST-filen registrert) kjøres for ML-KEM-768 og ML-KEM-1024 (nøkkelgenerering, innkapsling, utkapsling) og ML-DSA-87 (nøkkelgenerering, signering, signaturkontroll). Testdatafilene er låst med hash.

### 11.2 Kryssjekken mot libcrux

Appens RustCrypto-kode sammenlignes med libcrux, en uavhengig implementasjon som bare brukes i tester. For 3 faste og 200 nye tilfeldige frø hver må begge gi identiske offentlige ML-KEM-768- og ML-KEM-1024-nøkler, chiffertekster og delte hemmeligheter, åpne hverandres chiffertekster og være enige om resultatet av implisitt avvisning i FIPS 203 for en endret chiffertekst; og identiske offentlige ML-DSA-87-nøkler og signaturer fra det samme frøet og den samme tilfeldigheten, der hver godtar signaturene fra den andre, og RustCrypto avviser dem for en annen melding. libcrux må også, når den avleder de nye nøklene til identiteten på egen hånd, få de samme nøklene.

### 11.3 Frosne testfiler, låst med hash

Hvert tidligere format appen fortsatt leser, har frosne testfiler som en generator laget én gang og aldri har generert på nytt: pakker i engine 1 og engine 2, identitetsblober, gjenopprettingsord, kontaktlagre, innstillingsfiler og et v1-kort. v3 legger til frosne pakker (et notat, en fil med én mottaker som har et gammelt kort, en mappe som går over to segmenter), et v2-kort, en identitetsblob v2 og en pakke forseglet til v2-kortet til en annen person, og, for nøkkelrettelsen i avsnitt 8, et v2-kort laget med de nye nøklene, pakker (engine 2 og v3) forseglet til de nye nøklene, og de forventede nye nøklene og DID-ene til testidentitetene. SHA-256 for hver frosne fil er låst, og testene feiler hvis en fil ikke er låst eller er endret. Hver senere versjon må fortsatt kunne åpne alle sammen.

### 11.4 Endringstester

Hver av disse avvises, og ingenting beholdes: en pakke kuttet ved hver segmentgrense, inne i et segment, ved traileren og én byte for tidlig; én byte etter traileren; hver annen verdi av flagget i hvert segment; én endret byte i saltet, en nøkkelplass, forpliktelsen, metadataene, lengden, chifferteksten og taggen i et segment, og traileren; en ukjent suite; konstruerte lengder; et antall nøkkelplasser som ikke er et utfylt antall; en mottaker som bygger innholdet på nytt under signaturene til underskriveren; en pakke med to nøkler; en nøkkelplass flyttet til en annen fil; en falsk X25519-nøkkel av lav orden; en endret mottakernøkkel.

### 11.5 Format- og rundturtester

Oppbyggingen kontrolleres byte for byte, sammen med utfyllingsreglene, blindplassene, at stokkingen er rettferdig, at to forseglinger av den samme filen ikke har noe annet felles enn oppbyggingen, og at pakker bare kan åpnes av avsenderen og mottakerne.

### 11.6 Lekkasjetester

De lagrede bytene i en v3-pakke (hode, nøkkelplasser, forpliktelse, trailer), et v2-kort og en identitetsblob v2 kontrolleres for å sikre at de ikke deler noen sekvens på 8 byte med en hemmelighet: for hele pakken pakkenøkkelen, de tre undernøklene laget fra den, frøet til avsenderen og Ed25519-, ML-DSA-87-, ML-KEM-768- og ML-KEM-1024-hemmelighetene laget fra det, og frøet og ML-KEM-hemmelighetene til mottakeren; for v2-kortet frøet og Ed25519-, ML-DSA-87- og ML-KEM-1024-hemmelighetene til det; for identitetsbloben frøet og nøkkelen laget fra passordet.

### 11.7 Gjennomganger

Hver del av arbeidet ble gjennomgått av en KI-gjennomgåer som ikke hadde sett arbeidet, og hvert problem disse gjennomgangene fant, ble rettet eller tatt opp med utvikleren før arbeidet ble slått sammen. Før lanseringen gjennomgikk en ny KI-gjennomgåer hele utgivelsen, med en andre runde som leste koden som leser og skriver v3-filer i sin helhet, og en ytterligere KI-gjennomgang så etter alt de siste endringene før lanseringen hadde ødelagt. Dette er interne gjennomganger, utført av KI-gjennomgåere, ikke en ekstern revisjon: ingen revisjon utført av menneskelige kryptografer har funnet sted ennå.

### 11.8 Fullstendige kontroller

De fullstendige kontrollene besto for 3.0.0 på Mac, sammen med Android-testene. På Windows kjøres de samme testene i releasebygget før Windows-appen lages.

<details class="checked">
<summary>Slik kontrolleres dette</summary>

Testene som beskrives her, oppbevares sammen med appens kode. Testene som dekker en endring, kjøres med den endringen, og hele settet kjøres på plattformene som er listet i avsnitt 9.5, før lanseringen. De frosne testfilene er låst med hashene sine, så en endret eller nygenerert fil får testene til å feile.

</details>

---

## 12. Kompatibilitet med eldre formater

**Kort fortalt.** Hver `.vlt2`-fil, og hver identitet, hvert gjenopprettingsord og hver kontakt laget av en tidligere versjon, fortsetter å fungere, uten noe nytt trinn. Den ene synlige endringen: DID-en og kontaktkoden til hver identitet endres én gang (avsnitt 2.3), så kontakter trenger det nye kortet for at filer skal vise navnet til avsenderen. Gamle filer endres aldri. Nye filer kan ikke åpnes i eldre versjoner av appen, som viser en feil (i 2.0.0 «Kunne ikke fullføres») og ikke endrer noe; det er nok å oppdatere til v3, så snart den er tilgjengelig i personens appbutikk.

### 12.1 Hva som fortsetter å fungere

| Hva en person har | Etter v3 |
|---|---|
| Pakker laget før v3 (engine 1 og engine 2; de slutter på `.vlt2`, som v3-filer gjør) | Åpnes som før, for alltid. Vises som «Avsender vises ikke», med «Denne filen ble laget med en eldre versjon av Doughnut Forge, så den viser ikke hvem som sendte den.», også fra en kontakt eller fra personen selv. |
| Identitetsblob v1 | Låses opp som før; pakkes inn på nytt som v2, bundet til den nye DID-en, ved neste opplåsing, uten noe nytt trinn |
| 24 gjenopprettingsord | Uendret; gjenoppretting gir det samme frøet, den nye DID-en og hver nøkkel |
| Personens egen DID, eget kontaktkort og egen kontaktkode | Endres én gang, ved første opplåsing i v3 (avsnitt 2.3). Filer forseglet til det gamle kortet kan fortsatt åpnes. Kontakter som har det gamle kortet, trenger det nye før filer fra personen kan vise navnet til personen |
| Kontaktlager | Åpnes som før; bare nye valgfrie felt |
| v1-kontaktkort | Importeres som før; filer fra disse kontaktene vises med ukjent avsender til kontaktene deler et v2-kort |
| Lagrede kontakter | Beholdes, og det kan fortsatt sendes til dem (en ML-KEM-768-nøkkelplass forseglet til den gamle DID-en). Velges et v2-kort med en ny DID i «Oppdater kontaktkort», erstattes kontakten, og navnet beholdes; sammenlign kontaktkoden. |
| Innstillinger for fingeravtrykk, ansikt, Face ID og Touch ID | Uendret |

### 12.2 Hva som skjer ved lagring

Appen skriver aldri om en eksisterende pakke. Hver pakke den lager fra og med v3, er en v3-pakke, også når en person åpner en gammel fil og krypterer den på nytt. Gamle filer på disken endres aldri.

### 12.3 Eldre apper og nye filer

- En eldre app kan ikke åpne v3-pakker eller en identitetsblob v2, og avviser et v2-kort som en versjon som ikke støttes (kontrollert i koden til produksjonsutgivelsen; fremoverkontrollen tester ikke kort). Ingenting skrives, og ingenting går tapt.
- De fire utgitte versjonene som ble kontrollert, 2.0.0 (produksjonsutgivelsen), 0.4.44, 0.4.42 og 0.4.41, avviser hver en v3-pakke og skriver ingenting. (Kontrollert ved å kjøre engine-koden til hver av dem på Mac mot hver frosne v3-pakke: hver av dem feiler med en feilmelding som nevner engine-versjonen som ikke støttes, og skriver ingenting i målet eller ved siden av filen.) Fra og med denne utgivelsen rapporteres en fil fra en enda nyere versjon som «Laget med en nyere versjon».
- En identitetsblob v2 i en eldre app (bare mulig ved nedgradering på en testmaskin) feiler som et feil passord; gjenopprettingsordene gjenoppretter fortsatt identiteten.
- v3 kommer til hver appbutikk for seg, etter hvert som hver butikk gjør den tilgjengelig. Til den når en persons butikk, kan ikke appen til den personen åpne v3-filer, som beskrevet ovenfor, og ingenting går tapt; etter oppdateringen kan de samme filene åpnes.

<details class="checked">
<summary>Slik kontrolleres dette</summary>

Frosne filer fra hvert tidligere format som fortsatt leses (pakker i engine 1 og engine 2, identitetsblober i versjon 1, gjenopprettingsord, kontaktlagre, innstillingsfiler og et v1-kort), oppbevares uendret og åpnes av testene for hver ny versjon. Filer laget med koden til forrige utgivelse oppbevares og åpnes også, mapper inkludert. Tester kontrollerer at en pakke, et kort eller en identitet fra en nyere versjon rapporteres som «Laget med en nyere versjon», og at en eldre app leser navnet på en identitet i versjon 2 og deretter ikke klarer å låse den opp, slik et feil passord ville gjort. Produksjonsutgivelsen, 2.0.0, og tre tidligere, 0.4.44, 0.4.42 og 0.4.41, kontrolleres hver for å sikre at de avviser hver frosne v3-testfil med en feilmelding som nevner engine-versjonen som ikke støttes, uten å skrive noe i målet eller ved siden av filen, mens de fortsatt åpner filer laget av den nåværende koden i formatene de kjenner.

</details>

---

## 13. Biblioteker

**Kort fortalt.** Doughnut Forge bruker velkjente biblioteker med åpen kildekode for hver algoritme og skriver ikke sine egne chiffer. Måten de kombineres på (avsnitt 4 til 6), er appens egen kode.

Fra appens låste liste over bibliotekversjoner for utgivelsen 3.0.0.

| Formål | Bibliotek | Versjon |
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
| Tilfeldighetskilden i operativsystemet | getrandom | 0.2.17 (appens egen modul for tilfeldighet; andre biblioteker tar også med 0.3.4 og 0.4.3 i bygget) |
| Gjenopprettingsord | bip39 | 2.2.2 |
| Hemmeligheter i minnet | secrets (libsodium) | 1.3.0 |
| Nullstilling av hemmeligheter i minnet | zeroize | 1.9.0 |
| Komprimering | zstd | 0.13.4 |
| Bare for kryssjekk i tester, aldri i appen | libcrux-ml-kem, libcrux-ml-dsa | 0.0.11 |

<details class="checked">
<summary>Slik kontrolleres dette</summary>

Versjonene over er lest fra appens låste liste over biblioteker, som fastsetter den nøyaktige versjonen av hvert bibliotek i hvert bygg. En automatisert test kontrollerer at komprimeringsbibliotekene holder seg på eller over versjonene som retter de publiserte sikkerhetsvarslene for dem. Postkvantebibliotekene kontrolleres mot NISTs testdata og libcrux som beskrevet i avsnitt 11.

</details>

---

## Ordliste

- **AES-256-GCM.** Et mye brukt chiffer som krypterer data og legger til en tag på 16 byte, så enhver endring i de krypterte dataene gjør at de ikke kan åpnes. «256» er nøkkellengden i bit.
- **Argon2id.** En funksjon for passordstrekking som gjør at hver passordgjetning koster en fast mengde tid og minne.
- **Tilknyttede data (AAD).** Ekstra data som ikke er kryptert, men som er bundet til en kryptert melding, så en endring i dem gjør at meldingen ikke kan åpnes.
- **BIP-39.** En publisert standard for å skrive en hemmelighet som en liste med ord.
- **Kontaktkort.** En liten fil (`.vltc2`) med navnet og de offentlige nøklene til en person, som personen deler slik at andre kan sende filer til personen.
- **Kontaktkode.** 16 tegn laget fra DID-en til en identitet og, for et nytt kort, de to signeringsnøklene. To personer sammenligner den ansikt til ansikt eller i en samtale for å forsikre seg om at et kort er det riktige.
- **DEK, pakkenøkkel.** Den tilfeldige nøkkelen som beskytter én fil. Den låses separat for hver person filen er til.
- **DID.** Desentralisert identifikator: det offentlige navnet til en identitet, som nevner de offentlige X25519- og ML-KEM-768-nøklene til identiteten.
- **Ed25519.** En mye brukt klassisk signaturordning.
- **Efemær nøkkel.** En nøkkel som lages ny for én bruk og deretter kastes.
- **Hash (SHA-256, SHA-512).** En funksjon som gjør hvilke som helst inndata om til et kort fingeravtrykk med fast lengde; endres én byte i inndataene, endres fingeravtrykket fullstendig.
- **HKDF.** En standardfunksjon som gjør én hemmelighet om til flere uavhengige nøkler, hver knyttet til sin egen etikett.
- **Hybrid.** En klassisk metode og en postkvantemetode brukt sammen, så en angriper må knekke begge. Avsnitt 8 beskriver én begrensning, for identiteter der DID-en fra før v3 ble delt.
- **Nøkkelforpliktelse.** En verdi lagret i en fil som knytter filen til nøyaktig én nøkkel, så én fil ikke kan lages slik at den åpnes forskjellig for forskjellige personer.
- **Nøkkelplass.** Den delen av hodet i en fil som inneholder nøkkelen til filen, låst for én person.
- **ML-DSA-87.** Postkvante-signaturordningen som NIST standardiserte i FIPS 204, med den sterkeste innstillingen.
- **ML-KEM-768, ML-KEM-1024.** Postkvante-nøkkelutvekslingen som NIST standardiserte i FIPS 203. 1024 er den sterkeste innstillingen.
- **NIST.** Det amerikanske National Institute of Standards and Technology, som publiserer postkvantestandardene som brukes her.
- **Nonce.** Et «tall brukt én gang» (number used once): en verdi som aldri må gjentas under samme nøkkel.
- **Postkvante.** Utformet for å stå imot angrep fra fremtidige kvantedatamaskiner.
- **Gjenopprettingsord.** De 24 ordene som er frøet, skrevet ned.
- **Salt.** En tilfeldig verdi som blandes inn når en nøkkel lages, så det samme passordet eller den samme hemmeligheten gir en annen nøkkel hver gang.
- **Frø.** Den ene hemmeligheten på 32 byte som hver nøkkel i en identitet lages fra.
- **Sidekanal.** Informasjon som lekker fra hvordan en enhet arbeider (tidsbruk, strøm, minne), snarere enn fra det den gir ut.
- **Signatur.** En verdi laget med en privat nøkkel som alle med den tilhørende offentlige nøkkelen kan kontrollere, og som viser at de signerte dataene ikke er endret siden de ble signert.
- **X25519.** En mye brukt klassisk nøkkelutveksling basert på elliptiske kurver.
- **Zstandard.** En komprimeringsmetode, brukt før kryptering for å gjøre filer mindre.
