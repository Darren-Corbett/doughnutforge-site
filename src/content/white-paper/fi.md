---
title: Doughnut Forgen tietoturvan white paper
description: "Miten Doughnut Forge suojaa tiedostot, avaimet ja henkilöllisyydet: ensin selkein sanoin, sitten kaikkine yksityiskohtineen ja tarkistuksineen."
lead: Miten Doughnut Forge suojaa tiedostot, avaimet ja henkilöllisyydet. Jokainen osio alkaa selkein sanoin ja antaa sitten kaikki yksityiskohdat.
pdf: Lataa white paper (PDF)
lang: fi
reference: Tämä on käännös. Englanninkielinen versio on määräävä.
---

## Yleiskatsaus

**Mitä Doughnut Forge suojaa.** Doughnut Forge salaa tiedostoja, kansioita ja muistiinpanoja niin, että vain ne ihmiset, joille ne on tarkoitettu, voivat avata ne. Se toimii Androidilla, iPhonessa ja iPadissa, Macissa ja Windowsissa. Siinä ei ole palvelimia, tilejä eikä pilvitallennusta. Avaimet tehdään laitteella, tiedostot salataan laitteella, eikä mikään lähde laitteelta, ellei käyttäjä jaa sitä.

**Miten.** Jokaisella ihmisellä on yksi henkilöllisyys: 32 satunnaisesta tavusta koostuva salaisuus, joka kirjoitetaan muistiin 24 palautussanana. Kaikki tämän ihmisen avaimet tehdään siitä. Kun tiedosto salataan, se lukitaan omalla, uudella avaimellaan, ja tämä avain lukitaan sitten erikseen jokaiselle, joka saa avata tiedoston. Jokainen näistä lukoista käyttää kahta menetelmää yhtä aikaa: pitkään luotettua perinteistä menetelmää ja post-kvanttimenetelmää, joka on suunniteltu kestämään tulevaisuuden kvanttitietokoneiden hyökkäyksiä. Post-kvanttimenetelmät ovat NISTin standardeja (NIST on Yhdysvaltain kansallinen standardi- ja teknologiainstituutti). Hyökkääjän pitäisi murtaa molemmat, yhdellä rajoituksella: jos henkilöllisyyden ennen v3:a käytössä ollut julkinen nimi (sen DID) on jaettu, tuleva kvanttitietokone voisi silti rakentaa uudelleen jokaisen sen avaimen (osio 8, ”Ennen julkaisua löydetty ja korjattu heikkous”). Tiedoston tekijä myös allekirjoittaa jokaisen uuden tiedoston kahdesti, jälleen yhdellä perinteisellä menetelmällä ja yhdellä post-kvanttimenetelmällä, ja allekirjoitukset kattavat koko tiedoston. Laitteella henkilöllisyys pidetään lukittuna käyttäjän salasanan taakse, ja salasana venytetään tarkoituksella hitaalla ja paljon muistia vaativalla funktiolla, jotta salasanojen arvaaminen on kallista.

**Mitä käyttäjä näkee.** Uuden muodon tiedosto, jota on muutettu, joka on katkaistu, jonka osat on järjestetty uudelleen tai joka on sekoitettu toiseen tiedostoon, ei avaudu, eikä siitä säilytetä mitään, paitsi jos käyttäjä pysäyttää kansion avaamisen kesken: silloin jo valmiit tiedostot säilytetään (osio 7.4).

Mac- tai Windows-tietokoneella, jos itse sovellus pysähtyy tiedoston avaamisen aikana (kaatumisen tai pakotetun lopetuksen vuoksi), väliaikainen kopio jo avatusta osasta voi jäädä kansioon, johon tiedostoa avattiin, kunnes sovellus käynnistyy seuraavan kerran. Sovellus kirjaa jokaisen tällaisen kopion ennen sen tekemistä ja poistaa sen seuraavalla käynnistyksellä; jos se ei pääse kansioon, se kertoo käyttäjälle lukituksen avaamisen jälkeen, missä kopio on, jokaisella käynnistyksellä, kunnes kopio on poissa (osiot 4.8 ja 8.2). iPhonessa, iPadissa ja Androidilla sovellus avaa tiedostot omaan yksityiseen kansioonsa, jonka se tyhjentää aina käynnistyessään.

Sovellus nimeää yhteystiedon lähettäjäksi vain, kun tiedosto on allekirjoitettu tämän yhteystiedon uuden kortin avaimilla. Muuten se näyttää, että lähettäjä on tuntematon. Nimi on vain yhtä luotettava kuin kortti: vertaa yhteystietokoodia.

**Mitä vastaan se ei suojaa.**

- Laite, joka on jo vaarantunut (haittaohjelma tai joku, joka hallitsee laitetta sovelluksen lukituksen ollessa auki).
- Kuka tahansa, jolla on 24 palautussanaa tai salasana yhdessä laitteen kanssa; iPhonessa ja iPadissa, kun Face ID tai Touch ID on käytössä, myös kuka tahansa, jolla on laite ja sen pääsykoodi.
- Se, mitä vastaanottajat tekevät tiedostolla avattuaan sen. Vastaanottajat voivat myös näyttää muille, kuka tiedoston allekirjoitti.
- Se, mitä tiedostosta näkyy ulospäin: sen koko, sen nimi levyllä, sen päivämäärät, missä sitä säilytetään ja miten se lähetetään.
- Kadonnut salasana, kun palautussanatkin ovat kadonneet. Palvelinta ei ole, eikä muuta tietä takaisin.
- Tuleva kvanttitietokone, kun kyse on henkilöllisyydestä, jonka ennen v3:a käytössä ollut DID tai yhteystietokortti on jaettu, jokaisesta vanhemman muodon tiedostosta (engine 1), jonka otsake nimeää tämän DID:n, sekä tiedostosta, joka on lähetetty yhteystiedolle, joka tunnetaan vain vanhasta kortista, koska tämän tiedoston avain on lukittu tämän yhteystiedon vanhaan DID:hen (osio 3.2). Uudet palautussanat (uusi henkilöllisyys) ovat ainoa korjaus paljastuneelle henkilöllisyydelle. Yhteystiedon päivittäminen hänen uudella kortillaan ei auta: hänen vanha DID:nsä oli vanhassa kortissa, joten hänen siemenensä ja sen mukana hänen uudet avaimensa pysyvät paljastuneina. Vain se, että yhteystieto tekee uuden henkilöllisyyden ja jakaa sen kortin, suojaa myöhemmät tiedostot (osio 8).
- Kuka tahansa, joka saa myöhemmin henkilöllisyyden palautussanat tai siemenen. Eteenpäin salaisuutta (forward secrecy) ja mitätöintiä ei ole: tiedostot sinetöidään kunkin vastaanottajan pitkäikäisille, siemenestä tehdyille avaimille (vain lähettäjän puoli kustakin avainpaikasta on uusi), joten kuka tahansa, joka myöhemmin saa 24 palautussanaa tai siemenen, voi avata jokaisen talteen otetun tiedoston, joka on lähetetty tälle henkilöllisyydelle. Vuotanutta henkilöllisyyttä ei voi mitätöidä tai vaihtaa muuten kuin tekemällä uuden henkilöllisyyden, ja vanhat tiedostot pysyvät luettavina vanhalla.
- Algoritmien heikkoudet, joita kukaan ei ole vielä löytänyt. Kahden menetelmän käyttäminen yhtä aikaa rajoittaa vahinkoa, jos toinen niistä murretaan (henkilöllisyyksille, joita yllä mainittu rajoitus ei koske); se ei voi sulkea pois virheitä molemmissa.

**Mitä uutta salausmuodossa v3 on.** v3 on uusi tiedostomuoto, uusi yhteystietokortti, uusi yhteystietokoodi ja uusi tapa tallentaa henkilöllisyys salasanan taakse. Se lisää jokaiseen henkilöllisyyteen ML-KEM-1024:n ja ML-DSA-87:n (NISTin ML-KEM- ja ML-DSA-standardien vahvimmat asetukset), allekirjoittaa koko tiedoston sekä perinteisellä allekirjoituksella että post-kvanttiallekirjoituksella, sitoo tiedoston jokaisen osan jokaiseen muuhun osaan, näyttää vain karkean vaihteluvälin sille, kuinka monelle ihmiselle tiedosto on tarkoitettu ja kuinka pitkä sen nimi on (vain vanhasta kortista tunnettujen vastaanottajien määrä näkyy yhä tarkasti), ja tallentaa henkilöllisyyden paljon vahvemmilla salasana-asetuksilla. Lisäksi se tekee jokaisen henkilöllisyyden X25519- ja Ed25519-avaimet siemenestä omien nimiöidensä kautta, joten jokaisen henkilöllisyyden DID ja yhteystietokoodi muuttuvat kerran (osio 2.3). Jokainen aiemman version tekemä `.vlt2`-tiedosto avautuu edelleen.

**Tästä asiakirjasta.** Se kuvaa Doughnut Forge 3.0.0 -julkaisua, joka tuo salausmuodon v3. Doughnut Forgelle ei ole tehty ulkopuolista tietoturva-auditointia: ihmiskryptografit eivät ole vielä tehneet auditointia. Osiossa 11.7 kuvatut arvioinnit tekivät tekoälyarvioijat. Jokainen osio alkaa lyhyellä yhteenvedolla selkein sanoin, antaa sitten kaikki tekniset yksityiskohdat ja päättyy kohtaan ”Miten tämä tarkistetaan”: mitä testattiin ja miten. Sanasto on lopussa. Tässä asiakirjassa tiedoston avaaminen tarkoittaa sitä, mitä sovelluksen ”Pura salaus” tekee.

---

## 1. Suunnitteluperiaatteet

**Lyhyesti.** Doughnut Forge toimii kokonaan laitteella, tekee jokaisen avaimen yhdestä salaisuudesta ja käyttää pitkään vakiintunutta (”perinteistä”) menetelmää ja post-kvanttimenetelmää yhdessä jokaisessa uudessa tiedostossa ja yhteystietokortissa. Se on rakennettu julkaistuista, laajasti käytetyistä standardeista, ja se hylkää jokaisen tiedoston, kortin tai henkilöllisyyden, jonka rakenne ei vastaa tarkalleen sen muotoa.

1. **Aina offline.** Sovellus ei muodosta omia verkkoyhteyksiä: ei tiliä, ei kirjautumista, ei analytiikkaa, ei kaatumisraportteja, ei päivitysten tarkistusta. (Apple, Google ja Microsoft voivat kerätä kaatumisraportteja käyttöjärjestelmän kautta, kun käyttäjä sallii sen järjestelmän omissa asetuksissa; sovellus ei itse lähetä mitään. Jotta tällaiset raportit voidaan lukea, jokaisen iPhone- ja iPad-version mukana tulevat sovelluksen omien funktioiden nimet, jotka menevät latauksen mukana vain Applelle. Macin 3.0.0-versio ei sisällä niitä.) Ei ole palvelinta, joka voisi säilyttää avaimia, nähdä, kuka on yhteydessä kehenkin, tai joutua luovuttamaan mitään. iPhonessa, iPadissa ja Androidilla Doughnut Forge on maksuton ladata ja käyttää, mukaan lukien tekstin salaus ja kaiken sinulle lähetetyn avaaminen. Tiedostojen, kuvien ja videoiden salaaminen on kertaostos. Ostoksen hoitaa kokonaan App Store tai Google Play: kaupan oma sovellus ja käyttöjärjestelmä viestivät kaupan kanssa. Sovellus kysyy järjestelmältä hinnan, kaupan ostoikkunan ja sen, omistetaanko ostos; Androidilla se myös kuittaa ostoksen. iPhonessa ja iPadissa sovellus hyväksyy vain ostokset, jotka App Store on allekirjoittanut ja StoreKit on tarkistanut laitteella. Androidilla sovellus tarkistaa laitteella jokaisen ostoksen Google Playn allekirjoitusta vasten käyttäen sovelluksen julkista avainta Google Playsta. Se tekee tämän ennen kuin tiedostojen salaus otetaan käyttöön tai ostos kuitataan Google Playlle. Ostos, joka ei läpäise tarkistusta, ei kelpaa mihinkään. iPhonessa, iPadissa ja Androidilla tallennettu ostos sinetöidään avaimella, jota säilytetään laitteen suojatussa tallennustilassa. Jos sinetti ei täsmää, tiedostojen salaus odottaa, kunnes kauppa vahvistaa ostoksen. Tekstin salaus ja kaiken käyttäjälle lähetetyn avaaminen toimivat edelleen. Apple tai Google näkee, että kaupan tili on tehnyt ostoksen, kuten minkä tahansa ostoksen kohdalla; kumpikaan ei näe tiedostoja, avaimia, yhteystietoja tai henkilöllisyyksiä, eikä sovellus lähetä kummallekaan mitään. iPhonessa ja iPadissa ostokseksi lasketaan myös App Storen tarkistettu tieto ensimmäisestä latauksesta ennen versiota 3.0.0. Tiedostojen salaus estetään uudelleen vain, kun kauppa itse ilmoittaa, että ostos on hyvitetty tai ettei sitä enää omisteta; kun kauppaan ei saada yhteyttä, mikään ei muutu. Tekstin salausta ja kaiken käyttäjälle lähetetyn avaamista ei koskaan estetä. Mac ja Windows ovat maksullisia sovelluksia, jotka ostetaan kerran niiden kaupoista, ilman sovelluksen sisäistä ostoa. Se, mikä tämän osoittaa, vaihtelee alustan mukaan. Kaikilla alustoilla sovelluksen oma koodi ei sisällä verkkokutsuja eikä käytä verkkolaajennusta, ja sen sisältökäytäntö sallii sen näkymien muodostaa yhteyden vain sovelluksen omaan ytimeen. Androidilla julkaisuversioista jätetään lisäksi pois internetin käyttölupa ja lupa nähdä verkkoyhteydet. Näin Android itse estää kaikki sovelluksen yhteydet, myös ostokirjaston yhteydet. Macissa, iPhonessa, iPadissa ja Windowsissa järjestelmä ei estä yhteyksiä (Mac-sovelluksen hiekkalaatikkoasetukset sallivat lähtevät yhteydet), joten siellä tämä perustuu pelkästään sovelluksen koodiin.
2. **Yksi henkilöllisyys yhdestä salaisuudesta.** Käyttäjän henkilöllisyys on yksi 256-bittinen satunnainen salaisuus, jota kutsutaan siemeneksi. Jokainen yksityinen avain tehdään siitä, joten 24 palautussanaa tuovat takaisin jokaisen avaimen millä tahansa laitteella.
3. **Hybridi oletuksena.** ”Hybridi” tarkoittaa kahta yhdessä käytettyä menetelmää. Jokainen avaintenvaihto (vaihe, jonka avulla vastaanottaja, ja vain tämä vastaanottaja, saa tiedoston avaimen) käyttää perinteistä algoritmia ja post-kvanttialgoritmia yhdessä, ja jokainen v3-allekirjoitus tehdään kahdesti, kerran kummallakin tyypillä. Hyökkääjän on murrettava molemmat, paitsi kun kyse on henkilöllisyydestä, jonka ennen v3:a käytössä ollut DID on jaettu: osio 8 kertoo tämän rajoituksen.
4. **Vakio-osat, ei uusia primitiivejä.** Primitiivi on kryptografian perusrakennuspalikka, kuten salausalgoritmi. Doughnut Forge käyttää AES-256-GCM:ää, X25519:ää, Ed25519:ää, ML-KEM:ää (FIPS 203), ML-DSA:ta (FIPS 204), SHA-2:ta, HKDF:ää ja Argon2id:tä ylläpidetyistä avoimen lähdekoodin Rust-kirjastoista. Se yhdistelee niitä; se ei keksi omia salausalgoritmeja.
5. **Yksi avain yhteen tehtävään.** Jokaista avainta käytetään yhteen tarkoitukseen, ja se pidetään erillään kaikista muista omalla HKDF-nimiöllään (HKDF on standardifunktio, joka muuttaa yhden salaisuuden useiksi toisistaan riippumattomiksi avaimiksi).
6. **Hylkää, älä arvaa.** v3-paketti, v2-kortti tai henkilöllisyys, jonka rakenne ei vastaa tarkalleen sen muotoa, hylätään. (Sinetöidyt metatiedot ja tallennettu henkilöllisyys ovat JSONia: niiden lukijat vaativat niiden kentät ja ohittavat kaikki muut; osiot 4.2 ja 5.2.) Mitään tiedostosta ei näytetä näytöllä, nimetä tai säilytetä, ennen kuin jokainen tarkistus on läpäisty (osio 4.8 kertoo poikkeukset).
7. **Aiemmilla versioilla tehdyt tiedostot avautuvat aina.** Jokainen muoto, jonka sovellus on kirjoittanut `.vlt2`-tiedostoon, v3 mukaan lukien, pysyy luettavana. Yksikään palautussana ei koskaan muutu. v3 tekee avaimiin yhden poikkeuksen: X25519- ja Ed25519-avaimet ja niiden mukana DID ja yhteystietokoodi muuttuvat kerran heikkouden korjaamiseksi (osio 8); vanhoille avaimille sinetöidyt tiedostot avautuvat edelleen.
8. **Ydin tarkistaa kaiken itse.** Sovelluksen Rustilla kirjoitettu ydin ei luota siihen, mitä sovelluksen näkymät lähettävät: se lukee tallennetun henkilöllisyyden itse lukitusta avattaessa ja tarkistaa jokaisen polun, avaimen ja allekirjoituksen. Se tallentaa itse tekemänsä henkilöllisyyden neljässä tilanteessa: kun henkilöllisyys luodaan (palautussanojen tarkistuksen jälkeen tai kun käyttäjä ohittaa sen), palautetaan, saa uuden salasanan tai kirjoitetaan uudelleen lukitusta avattaessa (osio 5.3). Sen lisäksi, että se poistaa henkilöllisyyden, kun käyttäjä poistaa sen (”Poista henkilöllisyys”, jonka ydin sallii vain, kun tämän henkilöllisyyden lukitus on auki), ainoa muu muutos, jonka se tallentaa, on tallennetun henkilöllisyyden uusi nimi. Nimi on tallennetun henkilöllisyyden ainoa osa, joka tulee näkymiltä; ydin tarkistaa sen nimisääntöjä vasten, kun henkilöllisyys luodaan, palautetaan tai nimetään uudelleen. Se ei koskaan tallenna näkymien lähettämää henkilöllisyyttä eikä koskaan tallenna eri tallennetun henkilöllisyyden päälle.

<details class="checked">
<summary>Miten tämä tarkistetaan</summary>

Automaattiset testit lukevat Android-sovelluksen asetukset tarkistaakseen, että julkaisuversioista jätetään pois internetin käyttölupa ja lupa nähdä verkkoyhteydet. Ostokirjasto lisäisi molemmat. Sovelluksen sisältökäytäntö, joka on määritetty sen asetuksissa, sallii sen näkymien muodostaa yhteyden vain sovelluksen omaan ytimeen; mikään automaattinen testi ei lue sitä. Automaattiset testit tarkistavat, etteivät lukituksen avauskomennot ota henkilöllisyyttä näkymiltä vaan lukevat tallennetun. Muut testit tarkistavat, ettei mikään komento tallenna näkymien lähettämää henkilöllisyyttä, että luonti tallentaa täsmälleen ytimen tekemän henkilöllisyyden ja vasta palautussanojen tarkistuksen jälkeen tai sen jälkeen, kun käyttäjä on valinnut ohittaa sen, että palauttaminen eri tallennetun henkilöllisyyden päälle hylätään eikä avaa mitään, ja että luonti ja palautus hylkäävät nimen, jonka sovelluksen nimisäännöt hylkäävät (kummankin pään välilyöntejä, sarkaimia ja rivinvaihtoja huomioimatta: yli 64 merkkiä, ei mitään näkyvää tai ohjaus- tai suuntamerkki), ennen kuin yhtään avainta tehdään tai yhtään palautussanaa käytetään. Automaattiset testit tarkistavat, että sovelluksen ydin hylkää tiedostojen salauksen niin kauan kuin se on estetty, lähettivätpä näkymät mitä tahansa, ettei tekstiä koskaan estetä ja ettei Macilla ja Windowsissa koskaan estetä mitään. iPhonessa ja iPadissa testit tarkistavat, että App Storen tarkistettu tieto ensimmäisestä latauksesta ennen versiota 3.0.0 lasketaan ostokseksi. Testit tarkistavat myös, että tiedostojen salaus estetään uudelleen vain kaupan oman selvän vastauksen perusteella (Androidilla vain, kun Google Play vastaa eikä ostosta ole luettelossa; ei koskaan virheen, offline-tilan tai epäselvän vastauksen vuoksi), ja että ostos kuitataan vasta, kun Google Play ilmoittaa sen maksetuksi. Muut testit tarkistavat, että tallennettu ostos ja sen sinetöity kopio kirjoitetaan aina yhdessä. Avain, jota ei hetkeen voida lukea, ei koskaan estä mitään. Jos avain puuttuu tai tallennettua ostosta on muutettu sovelluksen ulkopuolella, tiedostojen salaus odottaa kaupan vastausta. Muut testit tarkistavat, että jokainen Android-ostos tarkistetaan Google Playn allekirjoitusta vasten ennen kuin se hyväksytään tai kuitataan. Ostos, joka ei läpäise tarkistusta, ei koskaan ota tiedostojen salausta käyttöön eikä koskaan poista sitä uudelleen käytöstä. iPhonessa ja iPadissa tarkistus on StoreKitin oma; testit kattavat sen, miten sovelluksen ydin käyttää sen vastausta, eivät Swift-koodia, joka lukee sen. Jokainen muu periaate tarkistetaan osiossa, joka kuvaa sitä.

</details>

---

## 2. Avaimet palautussanoista

**Lyhyesti.** Käyttäjän henkilöllisyys on yksi 32 satunnaisen tavun salaisuus. 24 palautussanaa ovat tämä sama salaisuus sanoina kirjoitettuna, joten ne tuovat takaisin jokaisen avaimen. v3 lisää kaksi uutta samasta salaisuudesta tehtyä avainta ja tekee nyt kaksi perinteistä avainta siitä omien nimiöidensä kautta sen sijaan, että käyttäisi itse salaisuutta avaimena. Kenenkään ei tarvitse tehdä uutta varmuuskopiota. Henkilöllisyyden julkinen nimi (sen DID) ja sen yhteystietokoodi muuttuvat kerran, v3:ssa.

### 2.1 Siemen

Henkilöllisyys on yksi 32-tavuinen siemen, joka otetaan käyttöjärjestelmän turvallisesta satunnaislähteestä, kun henkilöllisyys luodaan. 24 palautussanaa ovat tämä siemen kirjoitettuna englanninkielisellä BIP-39-sanalistalla (julkaistu standardilista, jossa on 2 048 sanaa): sanat koodaavat itse siemenen BIP-39:n tarkistussumman kanssa, joten sanoista palauttaminen antaa takaisin täsmälleen samat 32 tavua.

Siementä ei koskaan tallenneta selväkielisenä. Laitteella sitä säilytetään vain henkilöllisyysblobin sisällä, sinetöitynä käyttäjän salasanalla (osio 5). Kun sovelluksen lukitus on auki, sitä pidetään lukitussa, suojatussa muistissa (jonka tarjoaa libsodium-kirjasto), ja se pyyhitään, kun sovellus lukittuu.

### 2.2 Mitä siemenestä tehdään

<figure class="diagram">
<svg viewBox="0 0 810 515" role="img" aria-labelledby="keys-title">
<title id="keys-title">Jokainen avain tehdään siemenestä, ja siemen on 24 palautussanaa</title>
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
<text x="110" y="35" text-anchor="middle">24 palautussanaa</text>
<text x="122" y="80" font-size="12" fill="#64748b">BIP-39: samat 32 tavua</text>
<text x="110" y="125" text-anchor="middle">Siemen (32 tavua)</text>
<text x="122" y="170" font-size="12" fill="#64748b">HKDF, nimiö: doughnut-forge v3 x25519 secret</text>
<text x="480" y="181">X25519-avainpari (v3 muutti)</text>
<text x="122" y="214" font-size="12" fill="#64748b">HKDF, nimiö: doughnut-forge v3 ed25519 seed</text>
<text x="480" y="225">Ed25519-allekirjoitusavain (v3 muutti)</text>
<text x="122" y="258" font-size="12" fill="#64748b">HKDF, nimiö: doughnut-forge ml-kem-768 seed</text>
<text x="480" y="269">ML-KEM-768-avainpari</text>
<text x="122" y="302" font-size="12" fill="#64748b">HKDF, nimiö: doughnut-forge v3 ml-kem-1024 seed</text>
<text x="480" y="313">ML-KEM-1024-avainpari (uusi v3:ssa)</text>
<text x="122" y="346" font-size="12" fill="#64748b">HKDF, nimiö: doughnut-forge v3 ml-dsa-87 seed</text>
<text x="480" y="357">ML-DSA-87-avainpari (uusi v3:ssa)</text>
<text x="122" y="390" font-size="12" fill="#64748b">HKDF, nimiö: doughnut-forge contact-store v1</text>
<text x="480" y="401">Yhteystietovaraston avain</text>
<text x="122" y="434" font-size="12" fill="#64748b">HKDF, nimiö: doughnut-forge contact-store id v1</text>
<text x="480" y="445">Yhteystietovaraston tiedostonimi</text>
<text x="480" y="491">DID (henkilöllisyyden julkinen nimi)</text>
</g></svg>
</figure>

| Avain | Miten se tehdään | Alkaen | Muuttuuko v3:ssa? |
|---|---|---|---|
| **X25519-avainpari** | HKDF-SHA256 (ei suolaa, siemen, nimiö `doughnut-forge v3 x25519 secret`) 32 tavuksi, jota käytetään X25519-salaisuutena (X25519-kirjasto rajaa sen (clamping), kuten RFC 7748 määrää). Ennen v3:a: itse siemen oli X25519-salaisuus | **v3** | Muuttui |
| **Ed25519-allekirjoitusavain** | HKDF-SHA256 (ei suolaa, siemen, nimiö `doughnut-forge v3 ed25519 seed`) 32 tavuksi, jota käytetään Ed25519-salaisena avaimena (RFC 8032). Ennen v3:a: itse siemen oli Ed25519-salainen avain | **v3** | Muuttui |
| ML-KEM-768-avainpari | HKDF-SHA256 (ei suolaa, siemen, nimiö `doughnut-forge ml-kem-768 seed`) 64 tavuksi, jota käytetään FIPS 203 -siemenenä (d, sitten z) | ensimmäinen julkaisu | Ei |
| DID | `did:forge:z` + base58 (Bitcoin-aakkosto) 1 218 tavusta (0x12 0x01, julkinen X25519-avain, julkinen ML-KEM-768-avain) | ensimmäinen julkaisu | Sama rakenne; muuttui kerran v3:ssa, koska sen julkinen X25519-avain on uusi |
| Yhteystietovaraston avain | HKDF-SHA256 (ei suolaa, siemen, nimiö `doughnut-forge contact-store v1`) 32 tavuksi | 0.4.x | Ei |
| Yhteystietovaraston tiedostonimi | 8 tavua HKDF-SHA256:sta (ei suolaa, siemen, nimiö `doughnut-forge contact-store id v1`) | 0.4.x | Ei |
| **ML-KEM-1024-avainpari** | HKDF-SHA256 (ei suolaa, siemen, nimiö `doughnut-forge v3 ml-kem-1024 seed`) 64 tavuksi, jota käytetään FIPS 203 -siemenenä (d, sitten z) | **v3** | Uusi |
| **ML-DSA-87-avainpari** | HKDF-SHA256 (ei suolaa, siemen, nimiö `doughnut-forge v3 ml-dsa-87 seed`) 32 tavuksi, jota käytetään FIPS 204 -siemenenä (ξ) | **v3** | Uusi |

DID (hajautettu tunniste, decentralised identifier) on henkilöllisyyden julkinen nimi: merkkijono, jota kuka tahansa voi pitää hallussaan ja joka nimeää kaksi käyttäjän julkisista avaimista (X25519 ja ML-KEM-768). Avainpari on yksityinen avain, joka pidetään salassa, ja sen julkinen avain, jonka voi jakaa.

### 2.3 Mitä tämä tarkoittaa

- **Mikä pysyy.** ML-KEM-768-avain, yhteystietovaraston avain ja yhteystietovaraston tiedostonimi ovat tavu tavulta samat kuin jokaisen ne sisältävän julkaistun version tekemät.
- **Mikään avain, jonka v3 julkaisee tai jota se käyttää uusiin tiedostoihin, ei ole itse siemen.** Ennen v3:a itse siemen oli X25519-salaisuus ja Ed25519-salainen avain. v3:ssa jokainen avain tehdään siemenestä HKDF:llä omalla nimiöllään. Osio 8 kertoo miksi (”Ennen julkaisua löydetty ja korjattu heikkous”).
- **Kenenkään ei tarvitse tehdä uutta varmuuskopiota.** Uudet X25519-, Ed25519-, ML-KEM-1024- ja ML-DSA-87-avaimet tulevat samasta siemenestä omien nimiöidensä kautta, joten käyttäjillä jo olevat palautussanat palauttavat ne.
- **Uusia nimiöitä käytetään kerran.** Jokainen uusi nimiö esiintyy sovelluksessa täsmälleen kerran ja eroaa kaikista muista nimiöistä.
- **Lukittu pysyvästi.** Neljää uutta nimiötä, 64-tavuista ML-KEM-siemenmuotoa ja 32-tavuista ML-DSA-siemenmuotoa ei voi muuttaa v3:n julkaisun jälkeen, koska niiden muuttaminen muuttaisi jokaisen henkilöllisyyden avaimet.
- **DID:t ja yhteystietokoodit muuttuvat kerran.** DID nimeää edelleen vain julkisen X25519-avaimen ja julkisen ML-KEM-768-avaimen, samassa rakenteessa. v3:ssa sen julkinen X25519-avain on uusi, HKDF:llä tehty, ja sen ML-KEM-768-avain on ennallaan, joten jokaisen henkilöllisyyden DID ja sen mukana sen yhteystietokoodi muuttuvat kerran, v3:ssa. Ensimmäisellä lukituksen avauksella v3:ssa tallennettu henkilöllisyys kirjoitetaan uudelleen nimeämään uusi DID (osio 5.3). ML-KEM-1024- ja ML-DSA-87-avaimet kulkevat v2-yhteystietokortissa (osio 6), eivät DID:ssä.
- **Vanhat tiedostot avautuvat edelleen.** Ennen v3:a tehdyt tiedostot sinetöitiin vanhalle X25519-avaimelle. Sovellus tekee yhä vanhan avaimen siemenestä (itse siemen X25519-salaisuutena), vain muistissa, avatakseen sille sinetöidyt tiedostot (ennen v3:a tehdyt tiedostot sekä uudet tiedostot ihmisiltä, joilla on yhä vanha kortti) ja tunnistaakseen vanhan DID:n, ja poistaa sen sen jälkeen muistista. Sitä ei koskaan julkaista: sitä ei koskaan laiteta DID:hen, yhteystietokorttiin, yhteystietokoodiin tai tiedostoon, ja sovellus kieltäytyy tekemästä korttia tai yhteystietokoodia vanhalle DID:lle.
- **Rajoitus.** Ennen v3:a jaettua DID:tä tai korttia ei voi kutsua takaisin. Henkilöllisyydelle, jonka vanha DID on jaettu, korjaus ei poista heikkoutta; vain uudet palautussanat (uusi henkilöllisyys) poistavat sen (osio 8).

<details class="checked">
<summary>Miten tämä tarkistetaan</summary>

Aiempien julkaisujen tekemiä testihenkilöllisyyksiä säilytetään jäädytettyinä tiedostoina, ja automaattiset testit tarkistavat, että jokainen muuttumaton avain on yhä täsmälleen sama ja että vanha DID tunnistetaan yhä henkilöllisyyden omaksi. Uusia julkisia X25519- ja Ed25519-avaimia ja uutta DID:tä verrataan erikseen laskettuihin arvoihin, jotka tuottaa generaattori, joka ajaa HKDF:n itse eikä sovelluksen koodin kautta. Lisätestit tarkistavat, ettei mikään julkaistu arvo (DID, v2-kortti, yhteystietokoodin kattamat avaimet, paketti) sisällä yhtään 8 tavun jaksoa, joka on myös siemenessä, uusissa salaisuuksissa tai vanhoissa julkisissa avaimissa; että sovelluksen koodi käyttää siementä suoraan avaimena vain yhdessä moduulissa, siinä, joka avaa ja tunnistaa ennen v3:a tehdyn; ja ne simuloivat osiossa 8 kuvattua hyökkäystä: vanhasta DID:stä ehdokassiemenet löytävät oikean siemenen, ja uudesta DID:stä mikään niistä ei löydä. Kaksi uutta post-kvanttiavainta on kiinnitetty kiinteisiin odotusarvoihin. Toinen, riippumaton ML-KEM- ja ML-DSA-toteutus (käytetään vain testauksessa, ei koskaan sovelluksessa) tekee uudet avaimet samoista siemenistä itsenäisesti, ja sen on saatava identtiset avaimet. Testi lukee myös sovelluksen koodin tarkistaakseen, että jokaista uutta nimiötä käytetään täsmälleen kerran ja että se eroaa kaikista muista nimiöistä.

</details>

---

## 3. Algoritmit ja miksi kukin valittiin

**Lyhyesti.** Tiedostot lukitaan AES-256:lla, joka on laajimmin käytetty nykyaikainen salausalgoritmi. Kunkin tiedoston avain suojataan kahdesti, kerran pitkään luotetulla menetelmällä ja kerran uudemmalla menetelmällä, joka on suunniteltu kestämään tulevaisuuden kvanttitietokoneita, ja jokainen tiedosto allekirjoitetaan samoilla kahdella tavalla. Salasanat venytetään funktiolla, joka saa jokaisen arvauksen maksamaan aikaa ja muistia. Tarkat nimet ovat alla olevassa taulukossa.

| Tehtävä | Algoritmi | Parametrit |
|---|---|---|
| Sisällön, metatietojen, avainpaikkojen, loppuosan ja henkilöllisyyden salaus | AES-256-GCM | 256-bittinen avain, 96-bittinen nonce, 128-bittinen tunniste |
| Avaintenvaihto vastaanottajalle | X25519 + ML-KEM-1024 (ML-KEM-768 vanhasta kortista tunnetuille yhteystiedoille) | ML-KEM-1024: NISTin luokka 5 (ML-KEM-768: luokka 3); X25519 noin 128-bittinen perinteinen |
| Tiedostojen ja korttien allekirjoitukset | Ed25519 + ML-DSA-87, molemmat vaaditaan | NISTin luokka 5 ML-DSA-87:lle |
| Salasanasta avaimeksi | Argon2id | 256 MiB, 3 kierrosta, 1 kaista (uudet henkilöllisyydet ja jokainen henkilöllisyys sen jälkeen, kun sen lukitus on ensimmäisen kerran avattu 3.0.0:ssa) |
| Avainten johtaminen ja nimiöinti | HKDF-SHA256 | RFC 5869 |
| Tiivisteet | SHA-512 (otsakkeen tiiviste, sisällön transkripti), SHA-256 (HKDF:n sisällä, avainpaikan sidonta, yhteystietokoodit) | |

NISTin tietoturvaluokat ovat 1–5; luokka 5 on korkein, vahvuudeltaan verrattavissa AES-256:een.

### 3.1 AES-256-GCM

AES-GCM on lajissaan laajimmin toteutettu salausalgoritmi, nopea kaikilla alustoilla, joilla sovellus toimii, ja se tarkistaa oman tuloksensa: jokainen salattu viesti sisältää 16-tavuisen tunnisteen, ja mikä tahansa muutos salattuihin tavuihin tai niihin sidottuun lisädataan (liitettyyn dataan) saa salauksen purun epäonnistumaan. 256-bittinen avain jättää laajan turvamarginaalin, myös Groverin hakua ajavaa kvanttitietokonetta vastaan; Groverin haku on paras tunnettu kvanttihyökkäys AES:n kaltaisia salausalgoritmeja vastaan.

AES-GCM:llä on kaksi tunnettua heikkoa kohtaa, ja v3 sulkee molemmat rakenteellaan:

- **Toistuva nonce on kohtalokas.** Nonce on ”kerran käytetty luku” (number used once): arvo, joka ei saa koskaan toistua saman avaimen alla. v3:ssa jokainen kiinteää noncea käyttävä avain salaa täsmälleen yhden viestin (jokainen avainpaikka, metatiedot ja loppuosa); henkilöllisyysblob käyttää uutta satunnaista noncea ja uutta suolaa jokaisella käärimiskerralla; yhteystietovarasto käyttää uutta satunnaista 96-bittistä noncea jokaisella tallennuksella yhden pitkäikäisen avaimen alla, jolloin toiston todennäköisyys on merkityksetön sillä tallennusten määrällä, jonka käyttäjä tekee; ja lohkoavain käyttää 64-bittistä laskuria, joka kieltäytyy pyörähtämästä ympäri (osio 4.6).
- **AES-GCM ei sitoudu avaimeensa.** Yhden salatekstin voi rakentaa niin, että sen salaus purkautuu kahdella eri avaimella. v3 tallentaa tiedoston avaimeen sitoutuvan sitoumuksen otsakkeeseen, allekirjoitetun osan sisälle, ja lukija tarkistaa sen ennen kuin luottaa mihinkään purettuun (osio 4.5).

### 3.2 X25519 + ML-KEM-1024 (ja ML-KEM-768)

Kunkin vastaanottajan kopio tiedoston avaimesta suojataan kahdella avaintenvaihdolla yhtä aikaa: X25519 (elliptisten käyrien Diffie-Hellman, hyvin tutkittu ja laajasti käytössä) ja ML-KEM (hilapohjainen avainten kapselointimekanismi, jonka NIST standardoi FIPS 203:ssa). Kaksi jaettua salaisuutta yhdistetään niin, että tulos on suunniteltu pysymään salaisena niin kauan kuin kumpi tahansa niistä pysyy turvallisena (osio 4.4). X25519 suojaa nuoresta post-kvanttialgoritmista myöhemmin löytyvältä virheeltä; ML-KEM suojaa tulevalta kvanttitietokoneelta, joka pystyy murtamaan X25519:n. v3:sta alkaen tämä pätee, koska henkilöllisyyden X25519-avaimen murtaminen antaa vain tämän avaimen, joka on tehty siemenestä HKDF:llä, ei itse siementä. Se ei päde henkilöllisyydelle, jonka ennen v3:a käytössä ollut DID on jaettu, eikä engine 1 -tiedostoille, joiden otsake nimeää tämän vanhan DID:n: niissä kvanttitietokone voisi palauttaa siemenen ja sen mukana ML-KEM-avaimet (osio 8, ”Ennen julkaisua löydetty ja korjattu heikkous”).

v3 käyttää **ML-KEM-1024**:ää (NISTin tietoturvaluokka 5, Yhdysvaltain NSA:n CNSA 2.0 -kokoelman nimeämä parametrijoukko) jokaiselle henkilöllisyydelle. **ML-KEM-768** (luokka 3) pysyy käytössä vain yhdessä tapauksessa: kun lähetetään yhteystiedolle, jonka sovellus tuntee vain vanhasta (v1) kortista ja jonka ML-KEM-1024-avainta sillä ei ole. Tämän yhteystiedon ML-KEM-768-avain tulee hänen DID:stään. Kun hän jakaa v2-kortin, ”Päivitä yhteystietokortti” korvaa vanhan yhteystiedon sillä ja säilyttää yhteystiedon nimen, ja tälle yhteystiedolle lähetetyt tiedostot käyttävät sen jälkeen ML-KEM-1024:ää. Jos kortti sen sijaan lisätään toiminnolla ”Lisää yhteystieto” erillisenä yhteystietona, vanha yhteystieto jää ja saa merkinnän ”Vanha kortti: pyydä uusi”, ja sille lähetetyt tiedostot käyttävät yhä tällaista avainpaikkaa, kunnes se poistetaan. Tällaisella avainpaikalla on oma rajoituksensa: se on sinetöity yhteystiedon vanhassa DID:ssä olevalle X25519-avaimelle, joka on tämän yhteystiedon siemen suoraan käytettynä (osio 8, ”Ennen julkaisua löydetty ja korjattu heikkous”). Riittävän suuri kvanttitietokone tai Curve25519:n murtaminen perinteisin keinoin voisi palauttaa tämän yhteystiedon siemenen vanhasta DID:stä ja avata avainpaikan, joten tämän avainpaikan kohdalla hybridi ei anna suojaa tällaista hyökkääjää vastaan, vaikka lähettäjä käyttäisi v3:a. Yhteystiedon päivittäminen hänen uudella kortillaan ei poista tätä: hänen vanha DID:nsä oli vanhassa kortissa, joten hänen siemenensä ja sen mukana hänen uudet avaimensa pysyvät paljastuneina. Vain se, että yhteystieto tekee uuden henkilöllisyyden (uudet palautussanat) ja jakaa sen kortin, poistaa tämän myöhemmiltä tiedostoilta.

### 3.3 Ed25519 + ML-DSA-87

Jokaisessa v3-tiedostossa ja jokaisessa v2-yhteystietokortissa on kaksi allekirjoitusta samasta viestistä: Ed25519 (RFC 8032) ja ML-DSA-87 (FIPS 204, NISTin luokka 5, CNSA 2.0 -parametrijoukko). ML-DSA-87:ää käytetään puhtaana ML-DSA:na (FIPS 204:n ulkoinen rajapinta kontekstimerkkijonon kanssa), ei HashML-DSA:na. Molempien on mentävä läpi; jos kumpi tahansa epäonnistuu, tiedosto tai kortti hylätään. Joka haluaa tehdä allekirjoituksen toisen nimissä, joutuu siksi murtamaan sekä perinteisen menetelmän että post-kvanttimenetelmän, samalla rajoituksella: henkilöllisyydelle, jonka ennen v3:a käytössä ollut DID on jaettu, siemenen palauttavalla kvanttitietokoneella on myös molemmat allekirjoitusavaimet (osio 8).

- Ed25519-allekirjoitukset tarkistetaan tiukassa tilassa, joka hylkää epästandardissa muodossa kirjoitetut allekirjoitukset ja pienen kertaluvun julkiset avaimet (heikot avaimet, joilla allekirjoitus voi mennä läpi useammalle kuin yhdelle viestille).
- ML-DSA-87 allekirjoittaa ja tarkistaa kullekin käyttötarkoitukselle omalla kontekstimerkkijonollaan (`doughnut-forge v3 package`, `doughnut-forge card v2`), joten yhteen tarkoitukseen tehtyä allekirjoitusta ei voi käyttää uudelleen toiseen.

### 3.4 Satunnaistettu (hedged) ML-DSA-allekirjoitus

ML-DSA voi allekirjoittaa deterministisesti tai satunnaistetusti (”hedged”), jolloin jokaiseen allekirjoitukseen sekoitetaan 32 uutta satunnaista tavua. v3 allekirjoittaa aina satunnaistetusti, ja satunnaiset tavut otetaan sovelluksen ainoasta satunnaisuuslähteestä (osio 10), ei koskaan kirjaston omasta generaattorista. Satunnaistettu allekirjoitus on FIPS 204:n oletus ja vaikeuttaa allekirjoitukseen kohdistuvia vika- ja sivukanavahyökkäyksiä. Ed25519-allekirjoitus on deterministinen, kuten RFC 8032 sen määrittelee.

### 3.5 Argon2id

Henkilöllisyyttä suojaava salasana venytetään Argon2id:llä (RFC 9106), joka on suositeltu muunnelma Argon2:sta, Password Hashing Competition -kilpailun voittaneesta muistia vaativasta funktiosta. Muistia vaativa tarkoittaa, että jokainen salasanan arvaus tarvitsee suuren muistialueen, mikä rajoittaa sitä, kuinka paljon nopeammin erikoistunut laitteisto voi arvata. Uudet henkilöllisyydet ja jokainen henkilöllisyys sen jälkeen, kun sen lukitus on ensimmäisen kerran avattu 3.0.0:ssa, käyttävät asetuksia **256 MiB muistia, 3 kierrosta ja 1 kaista**, uutta 16-tavuista suolaa (satunnainen arvo, joka tekee jokaisen tallennetun henkilöllisyyden avaimesta erilaisen, vaikka salasana olisi sama) ja 32-tavuista tulosta (osio 5). Asetus valittiin vahvuuden eikä nopeuden perusteella, ja se mitattiin Macilla, Android-emulaattorilla, Pixel 6a:lla ja iOS Simulatorilla (osio 9.6).

### 3.6 SHA-256, SHA-512 ja HKDF

Tiivistefunktio muuttaa minkä tahansa syötteen lyhyeksi, kiinteän mittaiseksi sormenjäljeksi; minkä tahansa syötetavun muuttaminen muuttaa sormenjäljen täysin.

- **HKDF-SHA256** muuttaa yhden salaisuuden useiksi toisistaan riippumattomiksi avaimiksi, joista kukin on sidottu omaan nimiöönsä. v3 käyttää sitä uusiin henkilöllisyyden avaimiin, tiedoston aliavaimiin, sitoumukseen ja kunkin avainpaikan käärimisavaimeen.
- **SHA-512** tiivistää koko otsakkeen (`H_hdr`) ja salattujen lohkojen virran (transkripti `T`); allekirjoitukset kattavat nämä kaksi tiivistettä. Sen 64-tavuinen tulos antaa laajan törmäysmarginaalin.
- **SHA-256** tiivistää vastaanottajan julkisen ML-KEM-avaimen ja salatekstin avainpaikan sidonnan sisällä ja muodostaa yhteystietokoodit.

### 3.7 Huomio kirjastoista

Post-kvanttikoodi tulee RustCrypton `ml-kem`- ja `ml-dsa`-kirjastoista. Molemmat ovat nuoria: kumpikaan ei ole saavuttanut versiota 1.0 (`ml-kem` 0.3.x, `ml-dsa` 0.1.x). Siksi molemmat tarkistetaan NISTin omaa testidataa vasten ja toista, riippumatonta toteutusta (libcrux) vasten jokaisella testialustalla (osio 11). libcruxia käytetään vain testeissä, eikä se koskaan sisälly sovellukseen.

<details class="checked">
<summary>Miten tämä tarkistetaan</summary>

ML-KEM-768, ML-KEM-1024 ja ML-DSA-87 tarkistetaan NISTin julkaisemaa testidataa vasten: avainten luonnin, kapseloinnin ja kapseloinnin purun, allekirjoittamisen ja allekirjoituksen tarkistamisen on kaikkien annettava täsmälleen NISTin vastaukset. Lisäksi ne ristiintarkistetaan libcruxia vasten, joka on toinen, riippumaton toteutus: 3 kiinteällä ja 200 uudella satunnaisella siemenellä molempien on annettava identtiset avaimet, salatekstit, jaetut salaisuudet ja allekirjoitukset, ja kummankin on hyväksyttävä toisen tuottama tulos. Automaattiset testit tarkistavat, että heikolla (pienen kertaluvun) julkisella avaimella tehty Ed25519-allekirjoitus, jonka tavallinen tarkistus hyväksyisi mille tahansa viestille, hylätään, että ilman kontekstimerkkijonoaan tehty ML-DSA-87-allekirjoitus hylätään ja että saman viestin kaksi allekirjoitusta eroavat toisistaan (koska allekirjoitus on satunnaistettu), vaikka molemmat menevät läpi.

</details>

---

## 4. v3-tiedostomuoto

**Lyhyesti.** v3-tiedostossa on neljä osaa: lyhyt alkuosa, otsake, jossa ovat tiedoston avaimen lukitut kopiot, salattu sisältö paloina ja loppuosa, jossa ovat allekirjoitukset. Jokainen osa on sidottu jokaiseen muuhun osaan, joten palaa ei voi muuttaa, siirtää, poistaa tai lainata toisesta tiedostosta ilman, että tiedosto hylätään. Otsake on täytetty niin, että se näyttää vain karkean vaihteluvälin sille, kuinka monelle ihmiselle tiedosto on tarkoitettu ja kuinka pitkä sen nimi on. Yksi poikkeus: vain vanhasta kortista tunnettujen vastaanottajien määrä näkyy tarkasti (osio 4.3).

v3-tiedosto (jota alla kutsutaan paketiksi) on yksi tiedosto tai, muistiinpanon kohdalla, samat tavut tekstinä: standardi Base64 täytteineen (RFC 4648), omalla rivillään rivien `-----BEGIN FORGE ENCLAVE-----` ja `-----END FORGE ENCLAVE-----` välissä. Sen sisällä oleva hyötykuorma on tiedoston raakatavut, tar-arkistoksi pakattu kansio tai muistiinpanon UTF-8-teksti (osio 4.6). Se säilyttää `VLT2`-tunnistetavut (magic: neljä tavua, jotka merkitsevät tiedostotyypin) ja `.vlt2`-tiedostopäätteen, joten tiedostorekisteröinnit kaikilla alustoilla pysyvät ennallaan, ja sen alkuosassa lukee ”engine 3”.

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

Kokonaisluvut ovat little-endian-muodossa, ellei niitä ole merkitty BE (big-endian). `||` tarkoittaa yhteen liitettyä.

### 4.1 Osa A: alkuosa (12 tavua)

| Siirtymä | Koko | Kenttä | Arvo |
|---|---|---|---|
| 0 | 4 | magic | `VLT2` |
| 4 | 2 | engine | 3 |
| 6 | 2 | suite | 1 |
| 8 | 4 | header_len | osan B pituus, enintään 10 MiB |

**Suite 1** on: avainpaikat X25519 + ML-KEM-1024 (kind 2) tai X25519 + ML-KEM-768 (kind 1), AES-256-GCM, HKDF-SHA256, SHA-512-otsaketiiviste ja -transkripti sekä Ed25519 + ML-DSA-87 -allekirjoitukset. Lukija hyväksyy vain tuntemansa suitet (nykyään suite 1) ja ilmoittaa kaikista muista ”Tehty uudemmalla versiolla”, ennen kuin se kokeilee yhtään avainta. Myöhempi suite (esimerkiksi vara-avaintenvaihto) voidaan lisätä ilman uutta engine-versiota.

### 4.2 Osa B: otsake

| Koko | Kenttä | Huomautukset |
|---|---|---|
| 32 | file_salt | uusi satunnainen; suola jokaiselle alla olevalle HKDF:lle |
| 2 | slot_count | täytetty määrä (osio 4.3), 4–1 024 |
| slot_count × 1 169 tai 1 649 | slots | sekoitettu; katso 4.4 |
| 32 | commitment | HKDF(pakettiavain, file_salt, `doughnut-forge v3 commit`) |
| 4 | meta_len | meta_ct:n pituus (täytetyt metatiedot + 16-tavuinen tunniste) |
| meta_len | meta_ct | AES-256-GCM(K_meta, 12 nollatavun nonce, täytetyt metatiedot): salateksti \|\| 16-tavuinen tunniste |

Metatiedot sinetöidään niin, että niiden liitettynä datana on koko osa A ja osa B sitoumukseen asti ja se mukaan lukien, joten muutettu suola, avainpaikka, määrä tai sitoumus saa niiden avaamisen epäonnistumaan.

Itse metatiedot ovat pieni UTF-8-JSON-objekti, jossa ovat nämä kentät:

| Kenttä | Arvo |
|---|---|
| `real_name` | alkuperäinen nimi (merkkijono) |
| `original_extension` | sen tiedostopääte (merkkijono) tai `null` |
| `mime_type` | kiinteä mediatyyppi (merkkijono): `application/octet-stream` tiedostolle, `application/x-tar` kansiolle, `text/plain` muistiinpanolle |
| `lucide_icon` | kuvakkeen nimi (merkkijono) |
| `payload_type` | `"text"` (muistiinpano), `"file"` tai `"directory"` (kansio) |

Lukija vaatii nämä kentät (`original_extension` voi olla `null` tai puuttua) ja ohittaa kaikki muut; kenttien järjestyksellä ja tyhjätilalla ei ole merkitystä. Tallennettua tunnusta ei ole: edistymistunnus, jota sovellus käyttää työskennellessään, on erillinen satunnainen arvo, jota pidetään vain muistissa.

### 4.3 Täyte: avainpaikkojen määrä ja metatiedot

Ilman täytettä otsake näyttäisi, kuinka moni voi avata paketin ja suunnilleen kuinka pitkä tiedoston nimi on. v3 piilottaa molemmat kiinteiden askelten taakse.

**Avainpaikkojen määrä.** Avainpaikkojen määrä pyöristetään ylöspäin lukuun 4, 8, 16, 32 tai 64 ja sen jälkeen seuraavaan 64:n monikertaan, enintään 1 024:ään. Ylimääräiset avainpaikat ovat valepaikkoja: kind 2 -avainpaikkoja, jotka sama koodi sinetöi kertakäyttöiselle, uudesta satunnaisuudesta tehdylle ML-KEM-1024- ja X25519-avainparille ja joista kukin käärii 32 satunnaista tavua. Ne ovat samankokoisia kuin oikeat kind 2 -avainpaikat, ja ne on suunniteltu näyttämään niiltä. Sen jälkeen kirjoittaja sekoittaa avainpaikat, oikeat ja valepaikat, Fisher-Yates-sekoituksella, joka hylkää vinoumaa aiheuttavat arvonnat, joten jokainen järjestys on yhtä todennäköinen eikä avainpaikan sijainti kerro mitään. Lukija kokeilee avainpaikkoja järjestyksessä, kunnes yksi aukeaa; valepaikka ei koskaan aukea. Lukija hylkää avainpaikkojen määrän, joka ei ole yksi täytetyistä määristä.

**Metatiedot.** Metatietojen JSONia seuraa yksi 0x80-tavu ja nollatavuja, kunnes saavutetaan pienin koko luvuista 512, 1 024, 2 048, ... tavua, johon ne mahtuvat (enintään 8 MiB). Lukija hylkää kaiken muun täytteen.

Mitä täyte ei piilota: avainpaikan tyyppitavu on selväkielinen, ja valepaikat ovat aina kind 2, joten kind 1 -avainpaikkojen määrä näyttää tarkasti, kuinka monta vastaanottajaa tunnetaan vain vanhasta kortista (ei sitä, keitä he ovat). Katso osio 8.3.

### 4.4 Avainpaikat

Jokainen vastaanottaja ja lähettäjä saavat kukin yhden avainpaikan, jossa on heille kääritty pakettiavain (jota kutsutaan myös DEK:ksi, data encryption key eli datan salausavain: 32 satunnaista tavua). Kahdesti lueteltu henkilö saa yhden avainpaikan.

| Koko | Kenttä |
|---|---|
| 1 | tyyppi (kind): 1 = X25519 + ML-KEM-768; 2 = X25519 + ML-KEM-1024 |
| 32 | efemeerinen julkinen X25519-avain (uusi jokaiselle avainpaikalle) |
| 1 088 (kind 1) tai 1 568 (kind 2) | ML-KEM-salateksti |
| 48 | kääritty pakettiavain: 32 tavua + 16-tavuinen tunniste |

Avainpaikka on 1 169 tavua (kind 1) tai 1 649 tavua (kind 2). Lähettäjän oma avainpaikka on aina kind 2. Kind 1:tä käytetään vain yhteystiedolle, jonka sovellus tuntee vain vanhasta (v1) kortista, ja se sinetöidään tämän yhteystiedon vanhassa DID:ssä oleville X25519- ja ML-KEM-768-avaimille; se ei anna mitään suojaa kvanttitietokonetta tai Curve25519:n perinteistä murtamista vastaan, jos hyökkääjällä on tämä vanha DID (osio 3.2). ”Efemeerinen” tarkoittaa, että avain tehdään uutena tätä yhtä käyttöä varten ja heitetään sitten pois.

**Yhdistäjä.** Jokaiselle avainpaikalle:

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

`kind` on yksi tavu sekä infossa että AAD:ssa. AAD:n `"VLT2" || engine || suite` ovat samat 8 tavua, joilla alkuosa alkaa (osio 4.1).

- Rakenne on mallinnettu X-Wingin ja IETF:n yleisen hybridiyhdistäjän mukaan olematta kumpikaan (sen oma yhdistäjä on HKDF-SHA256, joten niiden turvallisuustodistukset eivät siirry suoraan): käärimisavain riippuu molemmista jaetuista salaisuuksista ja on sidottu molempiin julkisiin X25519-avaimiin, julkiseen ML-KEM-avaimeen ja sen salatekstiin, joten se on suunniteltu pysymään salaisena, jos joko X25519 tai ML-KEM pysyy turvallisena.
- Pelkistä nollista koostuva (pienen kertaluvun) X25519-tulos hylätään sekä sinetöitäessä että avattaessa.
- Vastaanottajan julkisen ML-KEM-avaimen on läpäistävä FIPS 203:n syötetarkistus, ennen kuin sille sinetöidään mitään.
- Kiinteä nollanonce on tässä turvallinen, koska jokainen käärimisavain salaa täsmälleen yhden viestin.
- Tiedoston suola HKDF:ssä ja liitetyssä datassa sitoo avainpaikan tähän pakettiin: toiseen pakettiin kopioitu avainpaikka ei aukea.

### 4.5 Pakettiavaimet ja avainsitoumus

Itse pakettiavain ei koskaan salaa mitään. Siitä tehdään neljä arvoa, kukin HKDF-SHA256:lla (salt = file_salt, syöte = pakettiavain) ja omalla nimiöllään:

| Nimiö | Koko | Käyttö |
|---|---|---|
| `doughnut-forge v3 commit` | 32 | avainsitoumus, tallennetaan otsakkeeseen |
| `doughnut-forge v3 meta` | 32 | K_meta: sinetöi metatiedot (yksi viesti, nollanonce) |
| `doughnut-forge v3 chunk` | 32 | K_chunk: sinetöi jokaisen lohkon (laskurinoncet) |
| `doughnut-forge v3 trailer` | 32 | K_trailer: sinetöi allekirjoittajalohkon (yksi viesti, nollanonce) |

**Miksi sitoumus.** Lähettäjä voisi muuten rakentaa yhden paketin, jonka avainpaikat antavat eri vastaanottajille eri pakettiavaimet, jolloin kukin näkee eri sisällön samojen allekirjoitusten alla. Lukija vertaa tallennettua sitoumusta siihen, jonka se laskee avaamastaan avaimesta, vakioajassa (vertailu kestää saman ajan tavuista riippumatta, joten ajoitus ei paljasta mitään), ennen kuin se avaa mitään muuta; ristiriita hylkää paketin. Sitoumus on tiivistetyn ja allekirjoitetun otsakkeen sisällä.

Pakettiavaimen lukittuja kopioita avainpaikoissa lukuun ottamatta sitoumus on otsakkeen ainoa arvo, joka lasketaan suoraan pakettiavaimesta. Se on turvallista tallentaa: HKDF on yksisuuntainen, sen nimiö pitää sen erillään jokaisesta samasta pakettiavaimesta tehdystä avaimesta, ja pakettiavain on uusi jokaiselle paketille. Testi tarkistaa, ettei tallennetuissa tavuissa ole yhtään 8 tavun jaksoa, joka on myös pakettiavaimessa tai jossakin kolmesta siitä tehdystä aliavaimesta (osio 11.6).

### 4.6 Osa C: lohkot

Hyötykuorma on tiedoston raakatavut; tar-arkistoksi (GNU-muoto) pakattu kansio, jossa on kunkin tiedoston suhteellinen polku, koko, viimeisimmän muokkauksen aika ja käyttöoikeudet sekä Macissa, iPhonessa, iPadissa ja Androidilla sen numeeriset käyttäjä- ja ryhmätunnukset (Windowsissa nolla); tai muistiinpanon UTF-8-teksti. Se pakataan Zstandardilla (lukija hyväksyy minkä tahansa kelvollisen Zstandard-virran; kirjoittaja käyttää tasoa −3, monisäikeisesti) ja leikataan sitten enintään 1 MiB:n lohkoiksi. Pakkaus tehdään ennen salausta, koska salattu data näyttää satunnaiselta eikä sitä voi pakata jälkikäteen; mitä tämä tarkoittaa ulkopuolisen havaitsijan näkemälle koolle, kerrotaan metatietoja koskevassa varoituksessa osiossa 8.2.

| Koko | Kenttä |
|---|---|
| 1 | lippu (flag): 0x01 = lisää seuraa, 0x02 = viimeinen |
| 4 | len: salatekstin pituus, enintään 1 MiB |
| len | salateksti |
| 16 | GCM-tunniste |

```
H_hdr   = SHA-512(Part A || Part B)
nonce_i = 4 zero bytes || i (u64 BE)
AAD_i   = H_hdr || i (u64 BE) || flag || len (u32, as on the wire)
T       = SHA-512 over every chunk's bytes (flag || len || ciphertext || tag), in order
```

`i` lasketaan nollasta. `chunk_count` (osio 4.7) on lohkojen määrä viimeinen mukaan lukien. Kirjoittaja täyttää jokaisen lohkon viimeistä lukuun ottamatta täsmälleen 1 MiB:llä pakattua dataa; viimeinen sisältää loput ja voi olla tyhjä (kun pakattu data on täsmälleen 1 MiB:n monikerta). Lukija hyväksyy minkä tahansa pituuden 1 MiB:iin asti.

- Lohkon indeksi, viimeisen lohkon lippu ja pituus ovat kaikki kunkin lohkon tarkistuksen sisällä, ja jokainen lohko on sidottu täsmälleen tähän otsakkeeseen. Uudelleen järjestetty lohko, lohko, jonka lippu merkitsee sen virheellisesti viimeiseksi, muutettu pituus tai toisesta paketista siirretty lohko ei aukea.
- Indeksi on 64-bittinen laskuri, jonka kasvatus tarkistetaan: se kieltäytyy pyörähtämästä ympäri sen sijaan, että käyttäisi noncea uudelleen.
- Viimeisessä lohkossa on aina viimeisen lohkon lippu (lohko voi olla tyhjä). Lukija hylkää minkä tahansa muun lipun arvon, lohkon viimeisen jälkeen, yli 1 MiB:n pituuden (ennen kuin lukee lohkon) ja paketin, joka päättyy ennen viimeistä lohkoaan. Mikä tahansa lohkon rajalta katkaistu paketti hylätään siksi.

### 4.7 Osa D: loppuosa ja allekirjoitukset (7 331 tavua)

```
M        = "doughnut-forge v3 package" || 0x00 || H_hdr || T || chunk_count (u64 BE)
ed_sig   = Ed25519.Sign(sender's Ed25519 key, M)
dsa_sig  = ML-DSA-87.Sign(sender's ML-DSA-87 key, M, context "doughnut-forge v3 package", hedged)
block    = Ed25519 public key (32) || ML-DSA-87 public key (2,592)
           || ed_sig (64) || dsa_sig (4,627)                                  = 7,315 bytes
trailer  = AES-256-GCM(K_trailer, 12 zero bytes, block,
                       AAD = H_hdr || T || chunk_count (u64 BE))              = 7,331 bytes
```

- **Allekirjoitukset kattavat sisällön.** M sisältää otsakkeen tiivisteen (eli jokaisen avainpaikan, sitoumuksen ja sinetöidyt metatiedot), jokaisen lohkon transkriptin ja lohkojen määrän. Jokainen vastaanottaja tuntee pakettiavaimen, joten vastaanottaja voisi rakentaa lohkot uudelleen; mutta ilman lähettäjän yksityisiä avaimia hän ei voi tehdä allekirjoituksia, jotka menevät läpi. (Engine 2:ssa allekirjoitus kattoi vain otsakkeen.)
- **Molempien allekirjoitusten on mentävä läpi.** Ed25519 tarkistetaan tiukassa tilassa; ML-DSA-87 kontekstinsa kanssa.
- **Vain vastaanottajat näkevät, kuka allekirjoitti.** Allekirjoittajalohko on sinetöity pakettiavaimesta tehdyllä avaimella, joten lähettäjän julkiset avaimet ovat piilossa kaikilta, jotka eivät voi avata pakettia.
- **Loppuosan jälkeen ei saa tulla mitään.** Mikä tahansa sen jälkeinen tavu hylkää paketin.

### 4.8 Lukijan tarkistusjärjestys

<figure class="diagram">
<svg viewBox="0 0 900 586" role="img" aria-labelledby="reader-title">
<title id="reader-title">Järjestys, jossa sovellus tarkistaa v3-tiedoston ennen kuin säilyttää siitä mitään</title>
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
<text x="200" y="37">1. Lue magic ja engine</text>
<text x="200" y="95">2. Tunnettu suite? Otsake enintään 10 MiB?</text>
<text x="200" y="145">3. Jaa otsake tarkasti: täytetty paikkamäärä,</text>
<text x="200" y="161">paikkojen tarkat pituudet, metatiedot päättyvät header_len-kohtaan</text>
<text x="200" y="211">4. Kokeile paikkoja käyttäjän henkilöllisyydellä, kunnes yksi aukeaa</text>
<text x="200" y="269">5. Tarkista avainsitoumus vakioajassa</text>
<text x="200" y="327">6. Tee aliavaimet; avaa metatiedot; tarkista niiden täyte</text>
<text x="200" y="385">7. Avaa lohkot väliaikaistulokseen, vielä ilman lopullista nimeä</text>
<text x="200" y="435">8. Vaadi viimeinen lohko, 7 331 tavun loppuosa,</text>
<text x="200" y="451">sitten tiedoston loppu</text>
<text x="200" y="501">9. Avaa loppuosa; molempien allekirjoitusten on mentävä läpi</text>
<text x="200" y="559">10. Vasta nyt nimeä tulos, päätä sitten, miten lähettäjä näytetään</text>
<text x="10" y="62" font-size="12" fill="#64748b">tuntematon suite</text>
<text x="20" y="87">Tehty uudemmalla</text>
<text x="20" y="103">versiolla</text>
<text x="10" y="178" font-size="12" fill="#64748b">mikään paikka ei aukea</text>
<text x="20" y="203">Tätä tiedostoa</text>
<text x="20" y="219">ei voitu avata</text>
<text x="720" y="270" font-size="12" fill="#64748b">mikä tahansa virhe</text>
<text x="730" y="302">Hylätty: väliaikainen</text>
<text x="730" y="320">tulos poistettu,</text>
<text x="730" y="338">mitään ei säilytetä</text>
</g></svg>
</figure>

1. Lue tunnistetavut (magic) ja engine; anna engine 3 v3-lukijalle.
2. Tarkista, että suite on tunnettu (muuten ”Tehty uudemmalla versiolla”) ja että header_len on enintään 10 MiB.
3. Lue koko otsake ja jaa se tarkasti: avainpaikkojen määrän on oltava täytetty määrä; kunkin avainpaikan tyypin on oltava 1 tai 2 ja sen pituuden tarkka; sinetöityjen metatietojen on päätyttävä tarkalleen kohtaan header_len.
4. Kokeile avainpaikkoja järjestyksessä käyttäjän henkilöllisyydellä, ensin sen v3-X25519-avaimella, sitten sen ennen v3:a käytössä olleella avaimella (vain muistissa), ja lopeta ensimmäiseen, joka aukeaa. Tämä avainpaikka antaa pakettiavaimen; jos mikään ei aukea, paketti hylätään (”Tätä tiedostoa ei voitu avata”).
5. Tarkista avainsitoumus vakioajassa. Ristiriita hylkää paketin.
6. Tee aliavaimet. Avaa metatiedot niiden liitetyn datan kanssa; tarkista niiden täyte tarkasti.
7. Käsittele lohkot virtana ja tarkista kunkin lippu, pituus ja tunniste, ja kirjoita ne **väliaikaiseen** tiedostoon tai kansioon: Macissa ja Windowsissa kohdekansiossa olevaan kohteeseen nimeltä `.forge-partial-…` (Macissa piilotettu alussa olevan pisteen vuoksi; näkyy Windowsin Resurssienhallinnassa avaamisen aikana), iPhonessa, iPadissa ja Androidilla sovelluksen oman yksityisen kansion sisällä olevaan kohteeseen, jota sovellus ei näytä eikä nimeä. Muistiinpano avataan sen sijaan muistissa.
8. Lue ja tarkista hyötykuorman jälkeen mahdolliset jäljellä olevat lohkot; vaadi viimeinen lohko; lue 7 331 tavun loppuosa; vaadi tiedoston loppu.
9. Avaa loppuosa ja tarkista molemmat allekirjoitukset.
10. Anna vasta nyt tulokselle sen nimi (tai palauta muistiinpanon teksti) ja päätä sitten, miten lähettäjä näytetään (osio 7).

Mikä tahansa virhe missä tahansa vaiheessa poistaa väliaikaisen tuloksen; mitään ei säilytetä. Yksi tarkoituksella valittu poikkeus on kansio, jonka avaamisen käyttäjä pysäyttää kesken (osio 7.4). Myös sovelluksen tavallinen lopettaminen Macissa tai Windowsissa tiedoston avaamisen aikana poistaa väliaikaisen tuloksen. iPhonessa, iPadissa ja Androidilla sovelluksen sulkeminen sovellusvaihtajasta tai järjestelmän tekemä lopetus taustalla päättää sen heti; väliaikainen tulos jää silloin sovelluksen omaan yksityiseen kansioon, kunnes sovellus käynnistyy seuraavan kerran, jolloin kansio tyhjennetään.

Macissa ja Windowsissa, jos itse sovellus pysähtyy avaamisen aikana (kaatuminen tai pakotettu lopetus), kohdekansioon voi jäädä väliaikainen tiedosto tai kansio nimeltä `.forge-partial-…` (Macissa piilotettu, Windowsissa näkyvä), jossa on jo purettu osa ennen kuin allekirjoitukset tarkistettiin. Ennen kuin sovellus tekee väliaikaisen tuloksen, se tallentaa siitä pienen kirjauksen sovelluksen omaan datakansioon: kohdekansion, väliaikaisen nimen, onko kyseessä tiedosto vai kansio ja Macissa järjestelmän tälle kansiolle myöntämän käyttöoikeuden. Kirjauksessa ei ole salaisuuksia eikä avattavan kohteen nimeä; jos kirjausta ei voida tallentaa, mitään ei avata. Kun työ päättyy millä tahansa tavalla tai sovellus lopetetaan tavallisesti, kirjaus poistuu väliaikaisen tuloksen mukana. Seuraavalla käynnistyksellä sovellus poistaa taustalla, ilman että henkilöllisyyden lukitusta tarvitsee avata, jokaisen väliaikaisen tuloksen, jonka jokin jo päättynyt aiempi ajokerta on kirjannut, ja sitten sen kirjauksen; uudet työt kirjaavat vain oman ajokertansa kansioon, joten tämä ei koskaan koske niihin. Sovellus poistaa vain sen, minkä kirjaus nimeää, kirjatun kansion sisältä, eikä koskaan linkin kautta; `.forge-partial-…`-kohde, jolla ei ole kirjausta (esimerkiksi vanhemman version jättämä), jätetään rauhaan. Jos kansioon ei päästä (irrotettu asema, käyttöoikeus evätty) tai kohdetta ei voi poistaa, kirjaus säilytetään ja poistoa yritetään uudelleen jokaisella käynnistyksellä, ja Macissa ja Windowsissa käyttäjälle kerrotaan, missä kansiossa kohde on, lukituksen avaamisen jälkeen, kun käynnistyksen siivous on valmis, jokaisella käynnistyksellä, kunnes kohde on poissa; tätä ilmoitusta ei voi poistaa käytöstä. Salaaminen kirjaa väliaikaisen tuloksensa samalla tavalla; tämä tulos sisältää vain salattuja tavuja, joten se poistetaan, tai poistoa yritetään uudelleen seuraavalla käynnistyksellä, ilman ilmoitusta, eikä sitä koskaan näytetä. iPhonessa, iPadissa ja Androidilla väliaikainen tulos on sovelluksen omassa yksityisessä kansiossa, jonka sovellus tyhjentää aina käynnistyessään.

Paketti voi purkautua pakkauksesta paljon suuremmaksi kuin oma kokonsa, joten avaaminen tarkkailee itse laitetta, ei pakettia. Kun sovellus kirjoittaa tiedostoa, ja ennen jokaista kansion sisällä olevaa tiedostoa (laskettuna sen täydellä koolla, vähintään yhden levylohkon kokoisena), se tarkistaa vapaan tilan siellä, minne se kirjoittaa; se pysähtyy ilmoitukseen ”Tila ei riitä”, ennen kuin jäljelle jäisi vähemmän kuin 500 MiB tai 5 % taltiosta, kumpi on pienempi, ja poistaa kaiken, mitä se kirjoitti kyseiselle paketille. Muistiinpano avataan muistissa: uudessa muodossa sen loppuosa ja molemmat allekirjoitukset tarkistetaan, ennen kuin mitään siitä puretaan pakkauksesta, ja kaikissa muodoissa sovellus tarkistaa vapaan muistin pakkauksesta puretun muistiinpanon kasvaessa ja pysähtyy ilmoitukseen ”Muisti ei riitä”, ennen kuin muistiinpano ja näytöllä näytettävä kopio jättäisivät vähemmän kuin 256 MiB (iPhonessa ja iPadissa iOS:n sovellukselle sallimasta muistista); muisti, josta muistiinpano kasvoi, pyyhitään. Vapaa tila luetaan uudelleen viimeistään 64 MiB:n kirjoittamisen jälkeen, joten marginaali pitää suunnilleen tämän verran tarkkuudella, eikä se kata toista sovellusta, joka täyttää levyä samaan aikaan; laitteella, joka ei pysty ilmoittamaan vapaata tilaansa tai muistiaan, mitään ei hylätä. Nämä marginaalit ovat samat jokaiselle paketille ja riippuvat vain laitteesta: tiedoston, kansion tai muistiinpanon koolle ei ole rajaa, ja minkä kokoinen tahansa avautuu laitteella, jolla on sille tilaa.

<details class="checked">
<summary>Miten tämä tarkistetaan</summary>

Automaattiset testit tarkistavat paketin rakenteen tavu tavulta tätä kuvausta vasten sekä täytesäännöt, valepaikat ja sekoituksen (60 000 kolmen alkion sekoituksessa jokaisen kuuden mahdollisen järjestyksen on esiinnyttävä kapean marginaalin sisällä yhtä usein). Kahdella samasta tiedostosta sinetöidyllä paketilla ei saa olla yhteistä muuta kuin rakenne.

Muut automaattiset testit vahingoittavat paketteja tarkoituksella ja vaativat, että jokainen vahingoitettu paketti hylätään eikä mitään säilytetä: ne katkaisevat paketteja jokaisen lohkon rajalta, lohkon sisältä, loppuosan kohdalta ja yhtä tavua lyhyemmiksi; lisäävät yhden tavun loppuun; kokeilevat jokaisen lohkon lipun jokaista muuta arvoa; muuttavat yksittäisiä tavuja suolassa, jokaisessa avainpaikassa, sitoumuksessa, metatiedoissa, jokaisen lohkon pituudessa, sisällössä ja tunnisteessa sekä loppuosassa; järjestävät lohkoja uudelleen; siirtävät lohkon tai avainpaikan toisesta paketista; antavat tuntemattoman suiten ja tarkoituksella rakennettuja pituuksia; ja käyttävät avainpaikkojen määrää, joka ei ole täytetty määrä. Ne myös sekoittavat mukaan toisen avaimen (paketti, joka on rakennettu niin, että eri avainpaikat antavat eri avaimet), antavat vastaanottajan rakentaa sisällön uudelleen lähettäjän allekirjoitusten alle ja tekaisevat heikon X25519-avaimen. Jokainen tällainen paketti hylätään. Laskurilla, joka kieltäytyy pyörähtämästä ympäri, ja ylipitkän lohkon hylkäämisellä ennen sen lukemista on kummallakin omat testinsä, ja testi lukee sovelluksen koodin tarkistaakseen, että sitoumusta verrataan vakioaikaisella kirjastofunktiolla eikä koskaan tavallisella vertailulla.

</details>

---

## 5. Henkilöllisyyden suojaus: henkilöllisyysblob v2

**Lyhyesti.** Laitteella henkilöllisyyden salaisuus tallennetaan vain salatussa muodossa, lukittuna avaimella, joka tehdään käyttäjän salasanasta. v3 tekee jokaisesta salasanan arvauksesta paljon kalliimman ja tallentaa nämä asetukset henkilöllisyyden kanssa, jotta niitä voidaan myöhemmin nostaa uudelleen. Olemassa olevat henkilöllisyydet päivitetään seuraavalla lukituksen avauksella ilman uutta vaihetta.

Henkilöllisyys tallennetaan sovelluksen asetustiedostoon (`.forge-settings.dat`) blobina: siemen on sinetöity AES-256-GCM:llä avaimella, joka tehdään käyttäjän salasanasta. DID ja näyttönimi ovat sen vieressä selväkielisinä. Yhtään yksityistä avainta tai salasanaa ei tallenneta selväkielisenä.

### 5.1 Versio 1 (kaikki aiemmat julkaisut)

Argon2id, 19 MiB (19 456 KiB), 2 kierrosta, 1 kaista; satunnainen 16-tavuinen suola; satunnainen 12-tavuinen nonce; ei liitettyä dataa. Asetukset on kiinnitetty koodiin eikä niitä tallenneta blobiin, joten niitä ei voitu koskaan nostaa.

### 5.2 Versio 2 (v3)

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

- Henkilöllisyys tallennetaan `.forge-settings.dat`-tiedostossa avaimen `master_identity` alle JSON-objektina, jossa ovat rinnakkain `did`, näyttönimi (`alias`) ja `vault` (yllä oleva blob). AAD:hen sidottu DID on tämä tallennettu `did`-merkkijono UTF-8-muodossa.
- `salt` on 16 tavua standardina Base64:nä ilman täytettä (PHC:n ”B64”-muoto); Argon2 ottaa puretut 16 tavua. `nonce` ja `ciphertext` ovat lukujen JSON-taulukoita, yksi luku tavua kohden. Versio 1 käyttää samoja kenttien muotoja ilman kenttiä `v` ja `kdf`.

| Asetus | Versio 1 | Versio 2 (uusi oletus) |
|---|---|---|
| Muisti | 19 MiB | 256 MiB |
| Kierrokset | 2 | 3 |
| Kaistat | 1 | 1 |
| Suola | 16 tavua, satunnainen | 16 tavua, satunnainen, uusi jokaisella käärimiskerralla |
| Sidottu | ei mihinkään | versioon, Argon2-asetuksiin, DID:hen |

- **Asetukset kulkevat blobin mukana.** Lukija käyttää aina blobin omia asetuksia, joten oletusta voidaan myöhemmin nostaa uusille blobeille ilman uutta versiota.
- **Rajat.** Lukija hyväksyy vain Argon2id-version 0x13 (19, kuten se on tallennettu kenttään `ver`), jossa on 64–512 MiB muistia, 3–10 kierrosta ja 1–8 kaistaa, ja tarkistaa tämän ennen kuin tekee mitään työtä. Tarkoituksella muokattu asetustiedosto ei voi laskea kustannusta alle 64 MiB:n ja 3 kierroksen (RFC 9106:n kahdesta suositellusta asetuksesta alempi, joka nimeää myös 4 kaistaa; sovellus käyttää 1:tä) eikä nostaa sitä yli 512 MiB:n ja 10 kierroksen; tämän välin yläpäässä hidas tai vähämuistinen puhelin voi tarvita monta sekuntia, tai sen muisti voi käydä vähiin.
- **Sidottu henkilöllisyyteensä.** Liitetty data sitoo blobin sen versioon, sen asetuksiin ja sen DID:hen, joten blobia ei voi siirtää toiselle henkilöllisyydelle tai laskea sen asetuksia ilman, että sen avaaminen epäonnistuu.
- **Uudemmat versiot nimetään.** Blob, jonka versio on uudempi kuin 2, ilmoitetaan uudemmalla versiolla tehdyksi; blob, jolla ei ole versiota, on versio 1.

### 5.3 Päivitys seuraavalla lukituksen avauksella ilman uutta vaihetta

1. Käyttäjä avaa lukituksen tavalliseen tapaan, salasanalla tai sormenjäljellä, kasvoilla, Face ID:llä tai Touch ID:llä, jos se on tarjolla (nämä palauttavat saman salasanan alustan suojatusta tallennustilasta; tätä tallennustilaa ei muuteta).
2. Rust-ydin lukee tallennetun henkilöllisyyden itse asetustiedostosta; se ohittaa kaiken, mitä näkymät lähettävät.
3. Jokaisella lukituksen avauksella ydin tarkistaa tallennetun DID:n siementä vasten. Jos blob on versio 1 tai tallennettu DID ei ole siemenen v3-DID (sen ennen v3:a käytössä ollut DID, osio 2.3; tai DID, jota siemen ei tee, kuten muokatussa tai vahingoittuneessa tiedostossa), ydin käärii siemenen uudelleen versioksi 2, joka on sidottu siemenen v3-DID:hen, uudella suolalla ja noncella, avaa uuden blobin muistissa ja tarkistaa, että se antaa saman siemenen (vakioajassa). Tallennettu DID korvataan v3-DID:llä samassa tallennuksessa; DID:tä ei koskaan oteta tiedostosta.
4. Vasta sitten uusi blob tallennetaan asetustiedoston atomisella korvauksella (uusi tiedosto korvaa vanhan kokonaan, tai mikään ei muutu) asetusten lukon alla, ja vain jos tallennettu henkilöllisyys on yhä se, joka avattiin.
5. Jos jokin epäonnistuu, tallennettu blob pysyy ennallaan ja lukituksen avaus onnistuu silti, ja näytöllä on v3-DID; seuraava lukituksen avaus yrittää uudelleen.

Henkilöllisyyden luominen, sen palauttaminen palautussanoista ja salasanan nollaaminen tekevät version 2 blobin, jonka ydin tallentaa itse; näkymät eivät koskaan lähetä henkilöllisyyttä tallennettavaksi.

Kertaluonteinen kustannus on kaksi ylimääräistä Argon2-ajoa tämän ensimmäisen lukituksen avauksen aikana.

### 5.4 Mitä tämä muuttaa ja mitä ei

- Version 1 blob pysyy laitteella, kunnes henkilöllisyyden lukitus avataan ensimmäisen kerran uudessa versiossa.
- Macissa, iPhonessa ja iPadissa asetustiedosto on merkitty jätettäväksi pois laitteen varmuuskopioista, eikä Android salli sovelluksen varmuuskopiointia. Asetustiedoston kopio, joka on tehty muulla tavoin ennen päivitystä, sisältää yhä version 1 blobin.
- Argon2id nostaa jokaisen arvauksen kustannusta; se ei voi pelastaa heikkoa salasanaa. Kuka tahansa, jolla on asetustiedosto, voi arvata salasanoja offline-tilassa.

<details class="checked">
<summary>Miten tämä tarkistetaan</summary>

Automaattiset testit avaavat version 1 henkilöllisyyden lukituksen ja tarkistavat, että se tallennetaan versiona 2; saavat päivityksen epäonnistumaan tarkoituksella ja tarkistavat, että version 1 henkilöllisyys säilyy ja lukituksen avaus onnistuu silti; tarkistavat, että tallennus on atominen korvaus; ja muuttavat tallennettua henkilöllisyyttä lukituksen avauksen ja tallennuksen välillä ja tarkistavat, ettei mitään kirjoiteta yli. Asetustiedostot, joiden Argon2-asetukset ovat alarajan alla tai ylärajan yllä, hylätään ennen kuin mitään työtä tehdään, eikä blob, jonka asetuksia on laskettu, aukea. Jokainen kääriminen ottaa uuden suolan ja noncen. Version 1 asetukset on kiinnitetty, ja julkaistun version jäädytetyn version 1 henkilöllisyyden lukitus aukeaa yhä. Macissa, iPhonessa ja iPadissa testit tarkistavat, että asetustiedosto on merkitty jätettäväksi pois varmuuskopioista sen jälkeen, kun se on ensimmäisen kerran tallennettu, salasanan nollauksen jälkeen ja sen tyhjentämisen jälkeen. Lisätestit tallentavat version 1 henkilöllisyyden sellaisen DID:n alle, jota sen siemen ei tee, ja tarkistavat, että lukituksen avaus kirjoittaa sen uudelleen versiona 2 siemenen oman DID:n alle, että jo omaan DID:hensä tallennettu version 2 henkilöllisyys jätetään rauhaan ja että toisen DID:n alle tallennetun version 2 henkilöllisyyden lukitus ei aukea.

</details>

---

## 6. Yhteystietokortit ja yhteystietokoodit

**Lyhyesti.** Yhteystietokortti on pieni tiedosto, jonka henkilö jakaa, jotta muut voivat lähettää hänelle tiedostoja. Uudessa kortissa ovat uudet post-kvanttiavaimet, ja se on allekirjoitettu kahdesti. Yhteystietokoodi, 16 merkkiä, joita verrataan kasvokkain tai puhelussa, kattaa nyt henkilön allekirjoitusavaimet hänen henkilöllisyytensä lisäksi, joten jokaisen koodi muuttuu kerran.

Yhteystietokortti on pieni tiedosto (`.vltc2`). Se on allekirjoitettu mutta ei salattu: siinä on vain näyttönimi ja julkisia avaimia. v1-kortti on se, mitä sovellus kutsuu vanhaksi kortiksi; v2-kortti on uusi kortti.

### 6.1 Kortti v1 ja yhteystietokoodi v1 (aiemmat julkaisut)

```
"VLTC" || 0x01 || name length (u16 BE) || name || DID length (u16 BE) || DID
       || Ed25519 public key (32) || Ed25519 signature (64)
```

Allekirjoitus kattaa jokaisen sitä edeltävän tavun ilman nimiötä, ja se tarkistetaan tavallisella Ed25519-tarkistuksella (ei tiukalla).

Yhteystietokoodi v1 on `SHA-256("doughnut-forge contact-code v1" || DID)`, ensimmäiset 10 tavua (80 bittiä), kirjoitettuna 16 Crockford base32 -merkkinä neljässä neljän merkin ryhmässä (ilman merkkejä I, L, O ja U, jotta mitkään kaksi merkkiä eivät sekoitu helposti).

**Sen rajoitus.** Koodi v1 kattaa vain DID:n, ei allekirjoitusavainta. Joku voisi tehdä kortin, jossa on toisen henkilön DID ja kortin tekijän oma allekirjoitusavain, ja se näyttäisi saman koodin. v3:ssa v1-kortin allekirjoitusavain ei koskaan tee kenestäkään nimettyä lähettäjää (osio 7).

### 6.2 Kortti v2

| Koko | Kenttä |
|---|---|
| 4 | `VLTC` |
| 1 | versio 0x02 |
| 2 | suite (BE) = 1 |
| 2 + n | nimen pituus (BE) ja UTF-8-nimi |
| 2 + n | DID:n pituus (BE) ja DID |
| 32 | julkinen Ed25519-avain |
| 2 592 | julkinen ML-DSA-87-avain |
| 1 568 | julkinen ML-KEM-1024-avain |
| 64 | Ed25519-allekirjoitus |
| 4 627 | ML-DSA-87-allekirjoitus |

v2-kortti on noin 10,6 KB.

- Molemmat allekirjoitukset kattavat jonon `"doughnut-forge contact card v2" || 0x00 ||` ja sen perään jokaisen tavun tunnistetavuista ML-KEM-1024-avaimen loppuun. Ed25519 tarkistetaan tiukassa tilassa; ML-DSA-87 käyttää kontekstia `doughnut-forge card v2` ja satunnaistettua allekirjoitusta. Molempien on mentävä läpi.
- Kortin lukeminen hylkää: kaiken muun kuin version 2, suite 1:n; katkaistun kortin tai sen jälkeen tulevat tavut; kumman tahansa allekirjoituksen epäonnistumisen; DID:n, jota ei voi jäsentää; ML-KEM-1024-avaimen, joka ei läpäise FIPS 203:n syötetarkistusta.
- ML-KEM-1024-avain on allekirjoitusten kattama: muutettu avain ei läpäise niitä.
- Sovellus tekee v2-kortin vain käyttäjän omalle henkilöllisyydelle, käyttäjän omilla kahdella allekirjoitusavaimella allekirjoitettuna. Kortti, jonka se tekee kenen tahansa muun DID:lle, pysyy v1-korttina.

**Mitä kelvollinen v2-kortti osoittaa.** Sen, että kortti on ehjä ja että sen allekirjoittivat sen sisältämät kaksi allekirjoitusavainta. Se ei osoita, kenen kortti se on: DID ei kata allekirjoitusavaimia, joten kortti, jossa on yhden henkilön DID ja toisen henkilön avaimet, voi myös olla kelvollinen. Siihen yhteystietokoodi on tarkoitettu.

### 6.3 Yhteystietokoodi v2

```
SHA-256("doughnut-forge contact-code v2" || DID length (u16 BE) || DID
        || Ed25519 public key || ML-DSA-87 public key)
first 10 bytes, as 16 Crockford base32 characters
```

Molemmissa koodiversioissa tiivisteen ensimmäiset 80 bittiä luetaan big-endian-järjestyksessä ja jaetaan 16 viiden bitin ryhmään, merkitsevin ensin; kukin ryhmä valitsee merkin joukosta `0123456789ABCDEFGHJKMNPQRSTVWXYZ`. Koodi näytetään neljänä neljän merkin ryhmänä välilyönnein erotettuina.

Koodi v2 kattaa DID:n ja molemmat allekirjoitusavaimet. Kortti, jossa on jonkun DID mutta toisen henkilön avaimet, näyttää eri koodin. Saman koodin näyttävän erilaisen kortin tekeminen edellyttää toisen syötteen löytämistä 80 bittiin lyhennetylle SHA-256:lle, mikä vaatii perinteiseltä tietokoneelta noin 2^80 työtä. Kvanttihaku laskisi sen noin 2^40:een, joten toistaiseksi koodi on apuväline korttien vertailuun, ei vahva todiste tällaista hyökkääjää vastaan. ML-KEM-1024-avain ei ole koodissa; se on sidottu korttiin kahdella allekirjoituksella, joiden avaimet koodi kattaa.

Koodista on hyötyä vain, kun kaksi ihmistä vertaa sitä kanavassa, johon he luottavat (kasvokkain tai puhelussa, jossa he tuntevat toistensa äänen). Sovellus näyttää sen; se ei voi verrata sitä heidän puolestaan.

### 6.4 Sovelluksessa

- v2-kortin tuominen tarkistaa sen kuten yllä ja tallentaa uudet avaimet valinnaisina kenttinä salattuun yhteystietovarastoon; yhteystietovaraston tiedostomuoto ei muutu.
- Käyttäjän oma Henkilöllisyys-näkymä näyttää vain v2-koodin. Vain vanhasta kortista tunnettu yhteystieto näyttää vanhan koodinsa ja merkinnän ”Vanha kortti: pyydä uusi”.
- Uusi kortti, jossa on yhteystiedon DID mutta jonka avaimet eroavat tälle yhteystiedolle jo tallennetuista avaimista, hylätään kuten aiemmissa versioissa. Uuden kortin kautta tunnettua yhteystietoa ei koskaan muuteta takaisin vanhaksi kortiksi, mitä tietä tahansa kortti saapuu.
- Yhteystiedon 3.0.0-kortissa on uusi DID. Ikkuna ”Päivitä yhteystietokortti”, joka avataan vain vanhasta kortista tunnetun yhteystiedon merkinnästä ”Vanha kortti: pyydä uusi”, ottaa uuden kortin ja korvaa yhteystiedon sillä säilyttäen yhteystiedon nimen ja sen paikan luettelossa. Ikkuna ei voi tietää, kenen kortti se on, joten se näyttää sen jälkeen uuden kortin yhteystietokoodin ja kaksi riviä sen vertaamiseen, kuten kortin lisäämisen yhteydessä. Jos uudessa kortissa on yhteystiedon oma DID, ikkuna lisää sen sijaan kortin avaimet yhteystietoon ja näyttää sen yhteystietokoodin samoilla kahdella rivillä. Ikkuna hylkää vanhan kortin ilmoituksella ”Vanha kortti: pyydä uusi”. Jos uusi kortti on jo lisätty erillisenä yhteystietona, ikkuna sanoo: ”Tämä kortti on jo Yhteystiedoissasi erillisenä yhteystietona. Poista tämä yhteystieto, jotta vain uusi jää jäljelle.” Uuden kortin voi myös lisätä toiminnolla ”Lisää yhteystieto” erillisenä yhteystietona.
- Ikkuna ”Jaa yhteystietokortti” sanoo: ”Doughnut Forgen vanhemman version käyttäjien on päivitettävä sovellus, ennen kuin he voivat lisätä tämän kortin.”
- v1-kortit tuodaan yhä täsmälleen kuten ennen.
- Kun uusi kortti lisätään, ilmoitus näyttää yhteystiedon nimen ja yhteystietokoodin, pyytää käyttäjää tarkistamaan sen yhteystiedon oman Henkilöllisyys-näkymän koodia vasten ja kehottaa poistamaan yhteystiedon, jos koodit eroavat. Kun useita kortteja lisätään kerralla, kunkin kortin koodi näytetään ennen niiden lisäämistä. Vanha kortti ei näytä koodia. Lisäämistä ei koskaan estetä.
- Jokainen jakaa korttinsa vielä kerran, jotta hänen yhteystietonsa saavat uudet avaimet. Siihen asti hänen v3-tiedostonsa näyttävät ilmoituksen ”Lähettäjä ei ole Yhteystiedoissasi tai hänen yhteystietokorttinsa on vanhentunut.” Tämä johtuu siitä, että vanhassa kortissa on ennen v3:a käytössä ollut allekirjoitusavain, jota v3 ei enää käytä, joten häntä ei nimetä.

**Yhteystietovarasto.** Kunkin henkilöllisyyden yhteystiedot säilytetään yhdessä tiedostossa, `contacts-<16 hex characters>.vlts`, jonka nimi tulee yhteystietovaraston tiedostonimiavaimesta (osio 2.2):

```
"VLTS" || version (u16 LE) = 1 || nonce (12 random bytes, fresh on every save)
       || AES-256-GCM(contact-store key, nonce, JSON list of contacts) with its 16-byte tag
AAD = "VLTS" || version (u16 LE)
```

Yhteystietovaraston avain on osion 2.2 32-tavuinen HKDF-avain.

<details class="checked">
<summary>Miten tämä tarkistetaan</summary>

Automaattiset testit rakentavat kortteja ja muuttavat sitten vuorotellen jokaista avainta ja jokaista allekirjoitusta, katkaisevat kortteja, lisäävät tavuja loppuun, antavat väärän version tai suiten, DID:n, jota ei voi jäsentää, ja ML-KEM-avaimen, joka ei läpäise standardin syötetarkistusta; jokainen tällainen kortti hylätään. Muut testit tarkistavat, että molemmat allekirjoitukset kattavat täsmälleen tässä kuvatun viestin kontekstinsa kanssa, että Ed25519-tarkistus on tiukka ja että ML-DSA-allekirjoitus on satunnaistettu. Yhteystietokoodin testit tarkistavat sen muodon (neljä neljän merkin ryhmää, vain helposti luettavia merkkejä), että sama henkilöllisyys antaa aina saman koodin, että eri henkilöllisyydet antavat eri koodit ja että koodi v2 muuttuu, kun kumpi tahansa allekirjoitusavain muuttuu. Jäädytetty v2-kortti luetaan takaisin nimineen, DID:ineen ja avaimineen, ja julkaistun version jäädytetty v1-kortti tuodaan yhä.

</details>

---

## 7. Kuka sen lähetti: lähettäjä ja sen rajat

**Lyhyesti.** Sovellus nimeää yhteystiedon lähettäjäksi vain, kun tiedosto on allekirjoitettu tämän yhteystiedon uuden kortin avaimilla. Muuten se näyttää, että lähettäjä on tuntematon, ja vanhempien muotojen tiedostot näyttävät aina tuntemattoman lähettäjän. Nimi on vain yhtä luotettava kuin kortti: vertaa yhteystietokoodia.

### 7.1 Kenet voidaan nimetä lähettäjäksi

Kun v3-paketti on läpäissyt jokaisen osion 4.8 tarkistuksen, molemmat allekirjoitukset mukaan lukien, sovellus päättää, miten lähettäjä näytetään:

| Paketti | Allekirjoittaja | Näytetään | Mitä näytöllä lukee |
|---|---|---|---|
| v3 | molemmat avaimet ovat käyttäjän omat | käyttäjä itse | ”Lähettäjä: sinä” |
| v3 | käyttäjän oma Ed25519-avain ja eri ML-DSA-87-avain | tuntematon lähettäjä | ”Lähettäjä ei ole Yhteystiedoissasi tai hänen yhteystietokorttinsa on vanhentunut.” ja ”Jos et odottanut tätä, tarkista asia lähettäjältä ennen kuin avaat tai käytät sitä.” |
| v3 | molemmat avaimet vastaavat yhteystiedon v2-kortin avaimia | tämä yhteystieto nimettynä | ”Lähettäjä:” ja yhteystiedon nimi |
| v3 | sellaisen yhteystiedon Ed25519-avain, joka tunnetaan vain vanhasta kortista (käytännössä vain tiedosto, jonka on tehnyt v3:n testiversio ennen osion 8 korjausta ja joka allekirjoitti ennen v3:a käytössä olleella avaimella: 3.0.0:n tiedostot allekirjoitetaan uudella avaimella, jota millään vanhalla kortilla ei ole, joten ne kuuluvat riviin ”kuka tahansa muu”) | tuntematon lähettäjä; ei koskaan nimetty | ”Lähettäjää ei näytetä” ja ”Lähettäjän yhteystietokortti on vanhentunut. Pyydä häneltä uusi kortti, jotta hänen tiedostonsa voivat näyttää hänen nimensä.” |
| v3 | kuka tahansa muu | tuntematon lähettäjä | ”Lähettäjä ei ole Yhteystiedoissasi tai hänen yhteystietokorttinsa on vanhentunut.” ja ”Jos et odottanut tätä, tarkista asia lähettäjältä ennen kuin avaat tai käytät sitä.” |
| engine 1, engine 2 | kuka tahansa | tuntematon lähettäjä | ”Lähettäjää ei näytetä” ja ”Tämä tiedosto on tehty Doughnut Forgen vanhemmalla versiolla, joten siitä ei näe, kuka sen lähetti.” |

Ydin päättää rivin ja kertoo sen näytölle; näyttö vain hakee yhteystiedon nimen ytimen antaman DID:n perusteella ja näyttää ”Lähettäjää ei näytetä”, jos tämä yhteystieto ei ole enää luettelossa. Opas iPhonessa, iPadissa ja Androidilla sanoo saman: vain Doughnut Forge 3.0:lla tai uudemmalla tehdyt tiedostot voivat näyttää, kuka ne lähetti, ja vain kun lähettäjän yhteystietokortti on ajan tasalla. File Inspector kertoo, että lähettäjän voi nähdä vain Doughnut Forge 3.0:lla tai uudemmalla tehdyistä tiedostoista.

Vain v3 voi nimetä lähettäjän, ja vain kun v2-kortti sitoo molemmat allekirjoitusavaimet yhteystietoon.

### 7.2 Mitä ”lähettäjäksi nimetty yhteystieto” tarkoittaa ja mitä ei

Se tarkoittaa: tämän paketin, sen otsakkeen ja sen sisällön jokaisen tavun allekirjoittivat ne kaksi allekirjoitusavainta, jotka tulivat kortissa, jonka käyttäjä toi kyseiselle yhteystiedolle, eikä mikään ole muuttunut sen jälkeen.

Se ei tarkoita:

- **Että kortti kuuluu tälle henkilölle.** Siitä voi olla vain yhtä varma kuin kortin yhteystietokoodin vertaamisesta henkilön oman Henkilöllisyys-näkymän koodiin; sovellus näyttää koodin, kun kortti lisätään tai päivitetään, ja yhteystiedon rivillä (osio 6.4).
- **Ettei lähettäjän laite ollut vaarantunut.** Kuka tahansa, jolla on lähettäjän siemen tai palautussanat tai hänen laitteensa lukitus avattuna, voi allekirjoittaa hänen nimissään.
- **Milloin se lähetettiin.** v3-paketeissa ei ole allekirjoitettua päivämäärää.
- **Että lähettäjä tarkoitti sen tälle henkilölle.** Allekirjoitus kattaa paketin kokonaisuutena, kaikki sen avainpaikat mukaan lukien, ei yhtä vastaanottajaa.

### 7.3 Mitä ”tuntematon lähettäjä” tarkoittaa

Paketti aukesi ja molemmat allekirjoitukset menivät läpi, mutta allekirjoitusavaimet eivät kuulu käyttäjälle eivätkä millekään v2-kortista tunnetulle yhteystiedolle; tai paketti on vanhemmassa muodossa, joka ei voi nimetä lähettäjäänsä; tai allekirjoituksiin asti ei päästy (osio 7.4). Tuntemattoman lähettäjän paketti näytetään varoituksen kanssa, sitä ei hylätä: sisältö on ehjä sikäli kuin paketin omat tarkistukset ulottuvat, mutta mikään ei kerro, kuka sen teki.

v3:ssa varoitus tulee avaamisen lopussa, kun allekirjoitukset on tarkistettu, ei alussa.

### 7.4 Kesken pysäytetty kansio

Kun käyttäjä pysäyttää suuren kansion avaamisen kesken, jo valmiit tiedostot säilytetään, pakettia ei lueta loppuun, eikä loppuosaa ja allekirjoituksia koskaan tarkisteta. Lähettäjä näytetään silloin tuntemattomana (”Lähettäjää ei näytetä”), ja näyttö lisää: ”Koska salauksen purku pysäytettiin, sovellus ei voinut tarkistaa, kuka tämän kansion lähetti.”

Säilytetyt tiedostot läpäisivät lohkojensa AES-GCM-tarkistukset, joten ne ovat täsmälleen sitä, mitä joku pakettiavaimen haltija kirjoitti. Se voi olla lähettäjä tai kuka tahansa muu saman paketin vastaanottaja. Vain kokonaan avatun paketin allekirjoitukset tarkistetaan.

(Kansion *salaamisen* pysäyttäminen on eri asia: paketti on valmis ja allekirjoitettu, ja siinä ovat vain ennen pysäytystä valmistuneet tiedostot.)

### 7.5 Kiistämättömyys: vastaanottajat voivat näyttää muille, kuka allekirjoitti

v3-allekirjoitukset ovat tavallisia digitaalisia allekirjoituksia paketista. Vastaanottaja voi näyttää paketin yhdessä sen pakettiavaimen tai avatun loppuosan kanssa kenelle tahansa muulle, ja tämä henkilö voi tarkistaa, että allekirjoittajan avaimet allekirjoittivat täsmälleen tämän otsakkeen ja sisällön. Allekirjoituksen voi tarkistaa kuka tahansa, jolla on paketti tai avattu allekirjoittajalohko; se todistaa, mitkä avaimet allekirjoittivat, ja sitoo ne henkilöön vain siinä määrin kuin allekirjoittajan yhteystietokortti sen tekee (osio 7.2). Tämä on sisällön kattavan allekirjoituksen hinta; v3 valitsee sen, jotta vastaanottaja ei voi muuttaa sitä, mitä allekirjoittaja sanoi. Kenenkään, joka tarvitsee myöhemmin kiistettävissä olevia viestejä, ei pidä luottaa tässä Doughnut Forgeen.

Ulkopuoliset, jotka eivät voi avata pakettia, eivät näe, kuka sen allekirjoitti: allekirjoittajalohko on salattu (osio 4.7).

<details class="checked">
<summary>Miten tämä tarkistetaan</summary>

Automaattiset testit tarkistavat osion 7.1 taulukon jokaisen rivin: käyttäjän oma paketti; molempien avainten on vastattava (yksi vastaava avain ei riitä); vain vanhasta kortista tunnettu yhteystieto näytetään tuntemattomana ja pyynnöllä saada uusi kortti; vieras näytetään tuntemattomana; ja jokainen vanhempi muoto näytetään aina tuntemattomana. Toinen testi antaa vastaanottajan rakentaa paketin sisällön uudelleen alkuperäisten allekirjoitusten alle, ja paketti hylätään. Kesken pysäytetty kansio säilyttää valmiit tiedostonsa ja näyttää lähettäjän tuntemattomana. Paketista, jonka loppuosaa on muutettu, ei säilytetä mitään. Lisätestit tarkistavat, mitä ydin kertoo näkymille kunkin rivin kohdalla (vain nimetyn yhteystiedon henkilöllisyys välitetään eteenpäin, eikä mitään lainkaan tiedostosta, joka ei auennut), ja piirtävät sekä tietokoneen että puhelimen ikkunat jokaiselle riville ja tarkistavat yllä olevat sanamuodot sekä sen, ettei mikään näkymä väitä, että lähettäjä olisi todettu oikeaksi.

</details>

---

## 8. Uhkamalli

**Lyhyesti.** Uhkamalli luettelee, kuka voisi hyökätä, mitä hyökkääjät voisivat tehdä ja mikä heidät pysäyttää. v3 on suunniteltu suojaamaan ihmisiltä, jotka saavat tiedostoja käsiinsä, muuttavat niitä tai tallentavat niitä nyt hyökätäkseen niihin myöhemmin kvanttitietokoneella. Se ei voi suojata laitetta, joka on jo vaarantunut, tiedostoja sen jälkeen, kun vastaanottajat ovat saaneet ne, eikä mitään siltä, jolla on sekä laite että sen salasana. Osio alkaa heikkoudella, joka löydettiin ja korjattiin ennen julkaisua, ja sillä, mitä se yhä tarkoittaa aiemmin tehdyille henkilöllisyyksille.

### Ennen julkaisua löydetty ja korjattu heikkous

**Virhe selkein sanoin.** Doughnut Forge 2.0.0:ssa ja sitä aiemmissa versioissa itse siementä (salaisuutta, jonka 24 palautussanaa kirjoittavat muistiin) käytettiin suoraan henkilöllisyyden X25519-avaimena. Vastaava julkinen avain on osa henkilöllisyyden DID:tä, joka on jokaisessa käyttäjän jakamassa yhteystietokortissa. Riittävän suuri kvanttitietokone, jos sellainen joskus rakennetaan, voisi laskea tästä yhdestä julkisesta avaimesta taaksepäin lyhyen listan mahdollisia siemeniä ja selvittää, mikä niistä on oikea. Siemenestä se voisi sitten rakentaa uudelleen jokaisen henkilöllisyyden avaimen, post-kvanttiavaimet mukaan lukien: se voisi avata jokaisen tälle henkilöllisyydelle sinetöidyn tiedoston ja allekirjoittaa tämän henkilön nimissä. Henkilöllisyyksien kohdalla rakenteen post-kvanttipuolisko ei siksi tuonut mitään suojaa kvanttitietokonetta vastaan.

**Tarkka kuvaus.** Ennen v3:a X25519-salaisuus oli itse 32-tavuinen siemen (X25519-kirjasto rajaa sen (clamping) käytön yhteydessä), ja sen julkinen avain, X25519(seed), on jokaisen DID:n ensimmäinen avain (osio 2.2). Shorin algoritmi kvanttitietokoneella tai mikä tahansa muu tapa laskea diskreettejä logaritmeja Curve25519:llä antaa rajatun skalaarin, mutta vain modulo ryhmän kertaluku. Rajaus kirjoittaa siemenestä yli 5 bittiä (bitit 0, 1, 2, 254 ja 255). Koska rajattu skalaari on 8:n monikerta ja on lukujen 2^254 ja 2^255 välillä, jokaisella arvolla modulo ryhmän kertaluku on enintään yksi mahdollinen skalaari. Julkinen X25519-avain ei näytä etumerkkiään, joten yksi julkinen avain jättää enintään 64 ehdokassiementä. Jokaisen ehdokkaan voi tarkistaa halvalla julkisia arvoja vasten: saman DID:n julkinen ML-KEM-768-avain, joka on tehty siemenestä HKDF:llä, sekä v2-kortin Ed25519-, ML-DSA-87- ja ML-KEM-1024-avaimet. Oikea siemen löytyy varmasti. Siitä seuraavat HKDF-nimiöidensä kautta yksityiset ML-KEM-768-, ML-KEM-1024- ja ML-DSA-87-avaimet ja yhteystietovaraston avain sekä Ed25519-avain, joka myös käytti siementä suoraan RFC 8032 -salaisena avaimenaan. (Pelkkä julkinen Ed25519-avain ei paljastanut siementä, koska Ed25519:n allekirjoitusskalaari tehdään siemenen SHA-512-tiivisteestä.) Sama pätee kenelle tahansa, joka löytää perinteisen tavan laskea diskreettejä logaritmeja Curve25519:llä.

**Miten se löydettiin.** Virheen löysi riippumaton sisäinen arviointi, jonka tekivät tekoälyarvioijat, jotka eivät olleet nähneet suunnittelutyötä, kun ne tarkistivat tätä asiakirjaa sovelluksen koodia vasten, ja sen vahvisti toinen tekoälyarvioija, jolle ensimmäistä havaintoa ei kerrottu. Ihmiskryptografien tekemää ulkopuolista auditointia ei ole vielä tehty.

**Korjaus.** v3:ssa jokainen avain tehdään siemenestä HKDF-SHA256:lla omalla nimiöllään, eikä siementä koskaan käytetä suoraan avaimena mihinkään uuteen; vain muistissa, vanhalle avaimelle sinetöidyn avaamiseen. Kahdella avaimella, jotka käyttivät sitä suoraan, on nyt omat nimiönsä: `doughnut-forge v3 x25519 secret` X25519-salaisuudelle ja `doughnut-forge v3 ed25519 seed` Ed25519-salaiselle avaimelle, kumpikin 32 tavua HKDF-SHA256:sta ilman suolaa (osio 2.2). Jokainen julkinen avain, jonka sovellus julkaisee, tehdään nyt siemenestä HKDF:llä, joten mikään julkinen arvo ei paljasta siementä. Diskreetti logaritmi uudesta julkisesta X25519- tai Ed25519-avaimesta antaa vain tämän avaimen HKDF-tuloksen; siitä siemeneen pääseminen vaatisi myös HKDF-SHA256:n kääntämistä, joten tarkistettavia ehdokassiemeniä ei ole. X25519:n murtaminen avaa silloin vain avainpaikan X25519-puoliskon, ja ML-KEM-puoliskoa tarvitaan yhä, kuten hybridirakenne on tarkoitettu. Palautussanat eivät muutu, joten kenenkään ei tarvitse tehdä uutta varmuuskopiota. Jokaisen henkilöllisyyden DID ja yhteystietokoodi muuttuvat kerran (osio 2.3). Avatakseen vanhalle avaimelle sinetöidyt tiedostot (ennen v3:a tehdyt tiedostot sekä uudet tiedostot ihmisiltä, joilla on yhä vanha kortti) sovellus tekee yhä vanhan X25519-avaimen siemenestä, vain muistissa, eikä koskaan julkaise sitä.

**Keitä tämä koskee.** Avaimia, jotka ovat julkaisseet Doughnut Forge 2.0.0 ja aiemmat julkaisut sekä ennen korjausta tehdyt v3:n testiversiot. v3 on ensimmäinen julkaisu, jossa nämä avaimet on korjattu. Kaikki vanhoilla avaimilla julkaistu pysyy paljastuneena. Missä tahansa henkilöllisyyden vanha DID on kirjoitettu näkyviin, joku, jolla on riittävän suuri kvanttitietokone, voisi tulevaisuudessa palauttaa tämän henkilöllisyyden siemenen ja sen mukana jokaisen avaimen, vanhan ja uuden. Vanha DID on seuraavissa tai suojaa niitä:

- jokainen ennen korjausta jaettu yhteystietokortti (v1-kortit ja testiversioiden v2-kortit) sekä mikä tahansa näytetty, kopioitu tai kuvakaappaukseen tallentunut DID;
- jokaisen vanhemman muodon tiedoston (engine 1) otsake, joka nimeää jokaisen vastaanottajan DID:n selväkielisenä;
- jokainen tiedosto, joka on lähetetty yhteystiedolle, jonka sovellus tuntee vain vanhasta (v1) kortista, myös v3:lla lähetetyt tiedostot: tiedoston avainpaikka on sinetöity tämän yhteystiedon vanhassa DID:ssä olevalle X25519-avaimelle, joten se pysyy paljastuneena samalla tavalla; saman henkilöllisyyden uusi kortti ei muuta tätä, vain se, että yhteystieto tekee uuden henkilöllisyyden.

Tällaiselle henkilöllisyydelle tämä avaisi jokaisen sille sinetöidyn tiedoston missä tahansa muodossa, myös sen uusille avaimille v3:n jälkeen sinetöidyt tiedostot, ja antaisi hyökkääjän allekirjoittaa tämän henkilön nimissä. Sovellus ei voi kutsua takaisin jo levinnyttä DID:tä. Näille henkilöllisyyksille uudet palautussanat (uusi henkilöllisyys, jonka uusi kortti jaetaan uudelleen) ovat ainoa korjaus. Tämä ei koske v3:lla tehtyjä henkilöllisyyksiä eikä henkilöllisyyksiä, joiden vanha DID ei ole koskaan lähtenyt laitteelta.

### 8.1 Mitä vastaan v3 on suunniteltu suojaamaan

| Hyökkääjä | Suojaus |
|---|---|
| Joku, joka saa paketin (kadonnut USB-tikku, kopioitu sähköposti, pilvikansio) | Ei voi lukea sisältöä tai nimeä, päätellä, onko kyseessä tiedosto vai kansio (muistiinpano kulkee tekstinä, joten siitä näkee, että se on muistiinpano), nähdä, kenelle se on tarkoitettu tai kuka sen allekirjoitti, eikä päätellä täytettyä askelta tarkemmin, kuinka monelle ihmiselle se on tarkoitettu, lukuun ottamatta vain vanhasta kortista tunnettujen vastaanottajien tarkkaa määrää (osio 8.3) |
| Joku, joka tallentaa paketteja nyt murtaakseen ne myöhemmin kvanttitietokoneella | Jokainen avaintenvaihto sisältää ML-KEM:n; jokainen v3-allekirjoitus sisältää ML-DSA-87:n; v3:sta alkaen X25519- tai Ed25519-avaimen murtaminen ei paljasta siementä. Ei päde henkilöllisyydelle, jonka ennen v3:a käytössä ollut DID on jaettu, engine 1 -tiedostoille, joiden otsake nimeää tämän vanhan DID:n, eikä avainpaikalle, joka on sinetöity vain vanhasta kortista tunnetulle yhteystiedolle (osio 3.2): katso ”Ennen julkaisua löydetty ja korjattu heikkous” |
| Joku, joka muuttaa pakettia, katkaisee sen, järjestää sen uudelleen, jatkaa sitä tai yhdistää siihen palasia muista paketeista | Hylätään, eikä mitään säilytetä (osio 4.8; sovelluksen pysähtymisestä avaamisen aikana katso osio 8.2) |
| Vastaanottaja, joka kirjoittaa sisällön uudelleen allekirjoittajan allekirjoitusten alle | Hylätään: allekirjoitukset kattavat sisällön |
| Joku, joka rakentaa yhden paketin, joka aukeaa eri vastaanottajille eri tavalla | Avainsitoumus hylkää sen |
| Joku, joka tekaisee yhteystietokortin ystävän nimissä | Kortti näyttää eri yhteystietokoodin v2, ja sovellus näyttää sen, kun kortti lisätään. Tekaistu kortti paljastuu vain, kun käyttäjä vertaa koodeja (osio 6.3). Tapaukset 3.0.0:n julkaisun aikaan on lueteltu tämän taulukon alla. |
| Joku, jolla on asetustiedosto ja joka arvaa salasanoja | Jokainen arvaus maksaa 256 MiB:n ja 3 kierroksen Argon2id-ajon, kun henkilöllisyyden lukitus on avattu 3.0.0:ssa; sitä vanhempi asetustiedosto tai kopio maksaa yhä 19 MiB ja 2 kierrosta arvausta kohden (osio 5.4) |
| Tarkoituksella rakennettu tiedosto, jonka tarkoitus on kaataa sovellus tai kuluttaa muisti loppuun | Otsakkeen, lohkojen ja metatietojen pituudet ja Argon2-asetukset tarkistetaan kiinteitä rajoja vasten ennen käyttöä. Avaaminen pysähtyy, ennen kuin laitteen tallennustila tai muisti käy vähiin, ja poistaa kirjoittamansa (osio 4.8); mitä se silti maksaa, katso osio 8.2. |

Tekaistut yhteystietokortit 3.0.0:n julkaisun aikaan:

1. Jokainen DID muuttuu kerran, joten kunkin ystävän ensimmäinen uusi kortti joko lisätään uutena yhteystietona tai se korvaa hänen vanhan yhteystietonsa toiminnolla ”Päivitä yhteystietokortti”; kummassakin tapauksessa sen yhteystietokoodi näytetään.
2. Tekaistu uusi kortti voi samalla tavalla korvata yhteystiedon, joka tunnetaan vain vanhasta kortista, ja se paljastuu vasta, kun koodeja verrataan.
3. Kunnes tekaistu kortti löydetään ja poistetaan, sen tekijän allekirjoittamat tiedostot näyttävät ystävän nimen, ja tälle yhteystiedolle lähetetyt tiedostot sinetöidään tekaistun kortin avaimille: jos kortissa on tekijän oma DID, tekijä voi avata ne eikä ystävä voi; jos kortti kopioi ystävän DID:n, kumpikaan ei voi.
4. Kortti, joka toistaa yhteystiedolle jo tallennetun DID:n, hylätään, jos tämä yhteystieto tallennettiin allekirjoitusavaimen kanssa. Tämä ei auta 3.0.0:n julkaisun aikaan: jokainen ystävä on yhä tallennettu vanhalla DID:llään, joten tekaistu kortti, joka kopioi ystävän uuden DID:n, hyväksytään, joko uutena yhteystietona toiminnolla ”Lisää yhteystieto” tai korvaajana toiminnolla ”Päivitä yhteystietokortti”. Sama pätee korttiin, joka toistaa ystävän tallennetun DID:n, kun tämä yhteystieto tallennettiin ilman allekirjoitusavainta (vanha kortti, jossa ei ollut omaa allekirjoitusavainta). Kussakin tapauksessa sovellus näyttää kortin yhteystietokoodin; tälle yhteystiedolle lähetetyt tiedostot eivät sen jälkeen aukea kummallekaan heistä.

### 8.2 Mitä vastaan se EI suojaa

- **Vaarantunut laite.** Haittaohjelma tai kuka tahansa, joka hallitsee laitetta täysin sovelluksen lukituksen ollessa auki, voi lukea siemenen, salasanan, avatut tiedostot ja kaiken näytöllä olevan. Mikään sovellus ei voi suojata omalta alustaltaan.
- **Joku, jolla on salasana ja laite tai 24 palautussanaa.** Kumpikin näistä antaa henkilöllisyyden.
- **Laitteen pääsykoodi iPhonessa ja iPadissa**, kun lukituksen avaus Face ID:llä tai Touch ID:llä on käytössä: iOS hyväksyy pääsykoodin Face ID:n tai Touch ID:n sijaan.
- **Vastaanottajat.** Kuka tahansa, joka voi avata paketin, voi tallentaa, kopioida, välittää eteenpäin tai julkaista sen sisällön ja voi näyttää muille, kuka sen allekirjoitti (osio 7.5).
- **Paketin ulkopuoliset metatiedot.** Tiedoston koko: kokonaiskoko näkyy, ja koska otsakkeen, kunkin lohkon kehyksen (21 tavua: lippu, pituus ja tunniste) ja 7 331 tavun loppuosan koot tunnetaan, sisällön pakattu koko voidaan laskea siitä tarkasti; sen nimi levyllä (oletuksena alkuperäinen nimi ilman tiedostopäätettä plus `.vlt2`, esimerkiksi `report.vlt2`; nimeä tiedosto uudelleen, jos nimi on yksityinen), tiedostojärjestelmän sille antamat päivämäärät, missä sitä säilytetään ja kenelle se lähetetään muiden sovellusten kautta. Pakkaus tarkoittaa, että jos hyökkääjä voi valita osan sisällöstä, kokoerot voivat paljastaa jotain lopusta.
- **Alustan hallitsemat sivukanavat.** Sivukanava on tieto, joka vuotaa siitä, miten laite toimii, eikä siitä, mitä se tuottaa: ajoitus, virrankulutus, välimuistin ja muistin käyttäytyminen, käyttöjärjestelmän sivutus ja kaatumisvedokset, järjestelmän ottamat kuvakaappaukset ja se, mitä muut sovellukset voivat nähdä. Sovellus käyttää kirjastoja, joiden tavoitteena on toimia vakioajassa, ja pyyhkii useimmat hallussaan olevat salaisuudet, kun niistä luovutaan. Joitakin lyhytikäisiä kopioita, joita syntyy kirjastojen sisällä ja osissa sovelluksen omaa koodia (esimerkiksi tiedostoa avattaessa tai uutta henkilöllisyyttä tehtäessä), ei pyyhitä. Sovelluksen ydin pyyhkii lukemansa palautussanat (palautettaessa, salasanaa nollattaessa tai sanoja tarkistettaessa) käytettyään ne; uuden henkilöllisyyden sanoja, jotka on tehty näytettäviksi, ei pyyhitä. Se pyyhkii salasanan käytettyään sen, paitsi että lukituksen avauksen jälkeen se pitää salasanan, kunnes sovellus lukittuu (osio 9.1). Palautussanat ja salasana kulkevat myös sovelluksen näkymien kautta, kun ne näytetään tai kirjoitetaan; tätä muistia hallitsee järjestelmän verkkonäkymä (web view), eikä sovellus voi lukita tai pyyhkiä sitä.
- **Kadonnut salasana ilman palautussanoja.** Palvelinta ei ole, eikä ole nollausta, joka ei tarvitsisi palautussanoja. Henkilöllisyyttä ja jokaista vain sille sinetöityä pakettia ei voi enää avata.
- **Salaamattomat kopiot.** Alkuperäinen tiedosto jää paikalleen salaamisen jälkeen, ja avatut tiedostot ovat tavallisia tiedostoja. Niiden poistaminen on käyttäjän asia. SSD-levyillä poistaminen tai päälle kirjoittaminen ei tarkoita, että vanha data olisi varmasti poissa.
- **Vanhat muodot.** Ennen v3:a tehdyt tiedostot säilyttävät vanhemmat suojauksensa: niiden allekirjoitukset eivät kata sisältöä, ja ne näytetään aina tuntemattoman lähettäjän tiedostoina.
- **Sovelluksen pysähtyminen tiedoston avaamisen aikana.**
  Macissa ja Windowsissa, jos itse sovellus pysähtyy avaamisen aikana (kaatuminen tai pakotettu lopetus), väliaikainen tiedosto tai kansio nimeltä `.forge-partial-…` (Macissa piilotettu, Windowsissa näkyvä) jää kohdekansioon, kunnes sovellus käynnistyy seuraavan kerran ja poistaa sen (osio 4.8). Siinä on jo purettu osa ennen kuin allekirjoitukset tarkistettiin. Siihen asti kuka tahansa, joka voi lukea tätä kansiota, voi lukea sen; jos kansioon ei päästä tällä käynnistyksellä, kohde jää ja sovellus kertoo, missä se on. Tavallinen lopettaminen poistaa sen heti. iPhonessa, iPadissa ja Androidilla sovellus avaa tiedostot omaan yksityiseen kansioonsa ja tyhjentää sen aina käynnistyessään, joten mitään ei jää kansioon, jonka käyttäjä voi nähdä.
- **Tarkoituksella rakennettu paketti, joka kuluttaa muistia tai tallennustilaa.**
    Tarkoituksella rakennettu paketti voi purkautua pakkauksesta paljon suuremmaksi kuin oma kokonsa. Sovellus pysäyttää sen, ennen kuin laitteen tallennustila tai muisti käy vähiin (osio 4.8), ja poistaa kirjoittamansa, mutta siihen asti paketti vie laitteen tallennustilaa tai muistia, ja muilla sovelluksilla voi hetken olla vähemmän. Uuden muodon muistiinpanot tarkistetaan allekirjoituksiaan vasten, ennen kuin ne puretaan pakkauksesta. Uuden muodon tiedostot ja kansiot kirjoitetaan sitä mukaa kuin ne luetaan, ja ne tarkistetaan lopussa; vanhempien muotojen paketeissa (engine 1 ja engine 2) on allekirjoitus vain otsakkeesta, ei niiden sisällöstä. Kuka tahansa voi tehdä tällaisen paketin kenelle tahansa, jonka DID tai yhteystietokortti hänellä on.
- **Tuleva kvanttitietokone henkilöllisyyksille, joiden vanha DID on jaettu.** Henkilöllisyydelle, jonka ennen v3:a käytössä ollut DID tai yhteystietokortti on jaettu, ja jokaiselle engine 1 -tiedostolle, jonka otsake nimeää tämän DID:n, riittävän suuri kvanttitietokone voisi palauttaa siemenen ja jokaisen avaimen ja avata sen, mitä tälle henkilöllisyydelle on sinetöity. Uudet palautussanat (uusi henkilöllisyys) ovat ainoa korjaus (”Ennen julkaisua löydetty ja korjattu heikkous”, yllä). Sama pätee tiedostoon, joka on lähetetty yhteystiedolle, jonka sovellus tuntee vain vanhasta kortista, vaikka lähettäjä käyttäisi v3:a: tämä avainpaikka on sinetöity yhteystiedon vanhalle DID:lle (osio 3.2). Yhteystiedon päivittäminen hänen uudella kortillaan ei poista tätä, koska hänen siemenensä ja sen mukana hänen uudet avaimensa voidaan palauttaa tästä vanhasta DID:stä; vain se, että yhteystieto tekee uuden henkilöllisyyden ja jakaa sen kortin, poistaa tämän myöhemmiltä tiedostoilta.
- **Ei eteenpäin salaisuutta eikä mitätöintiä.** Tiedostot sinetöidään kunkin vastaanottajan pitkäikäisille, siemenestä tehdyille avaimille (vain lähettäjän puoli kustakin avainpaikasta on uusi), joten kuka tahansa, joka myöhemmin saa 24 palautussanaa tai siemenen, voi avata jokaisen talteen otetun tiedoston, joka on lähetetty tälle henkilöllisyydelle. Vuotanutta henkilöllisyyttä ei voi mitätöidä tai vaihtaa muuten kuin tekemällä uuden henkilöllisyyden, ja vanhat tiedostot pysyvät luettavina vanhalla.
- **Vielä tuntemattomat heikkoudet** käytetyissä algoritmeissa tai kirjastoissa. Hybridirakenne rajoittaa yhden murretun algoritmin aiheuttamaa vahinkoa henkilöllisyyksille, joita yllä mainittu rajoitus ei koske; se ei voi sulkea pois virheitä molemmissa.

### 8.3 Mitä näkyy ilman avainta (v3-paketti)

| | Ilman avainta |
|---|---|
| Tiedoston sisältö ja alkuperäinen nimi | Piilossa |
| Tiedosto vai kansio | Piilossa (muistiinpano kulkee tekstinä, joten siitä näkee, että se on muistiinpano) |
| Kenelle se on tarkoitettu, kuka sen allekirjoitti | Piilossa |
| Kuinka moni voi avata sen | Vain täytetty askel: 4, 8, 16, 32, 64, sitten 64:n monikerrat |
| Kuinka monta vastaanottajaa tunnetaan vanhasta kortista | Näkyy tarkasti (ei keitä): täyte ei koskaan lisää vanhan kortin avainpaikkoja, joten tätä lukua ei piiloteta. Luku pienenee, kun ihmiset jakavat uuden korttinsa |
| Alkuperäisen nimen pituus | Vain metatietojen täytetty askel (512 tavua, 1 KiB, 2 KiB, ...) |
| Koko | Näkyy: tiedoston kokonaiskoko, josta sisällön pakattu koko voidaan laskea tarkasti (otsakkeen, kunkin lohkon 21 kehystavun ja 7 331 tavun loppuosan koot tunnetaan) |
| Että se on Doughnut Forge -tiedosto, engine 3, suite 1 | Näkyy |
| Päivämäärät | Ei yhtään sisällä, paitsi kansion sisällä (kunkin tiedoston viimeisimmän muokkauksen aika, vain vastaanottajien luettavissa) |

<details class="checked">
<summary>Miten tämä tarkistetaan</summary>

Osion 8.1 suojaukset testataan kukin vieressä mainitussa osiossa. Lisäksi automaattiset testit käyvät läpi kokonaisen v3-paketin, sen avainpaikkojen, sitoumuksen ja loppuosan, v2-kortin ja version 2 henkilöllisyysblobin tallennetut tavut ja tarkistavat, ettei missään niistä ole yhtään 8 tavun jaksoa, joka on myös jossakin salaisuudessa. Koko paketin kohdalla nämä salaisuudet ovat pakettiavain, kolme siitä tehtyä aliavainta, lähettäjän siemen ja siitä tehdyt Ed25519-, ML-DSA-87-, ML-KEM-768- ja ML-KEM-1024-salaisuudet sekä vastaanottajan siemen ja ML-KEM-salaisuudet; v2-kortin kohdalla siemen ja sen Ed25519-, ML-DSA-87- ja ML-KEM-1024-salaisuudet; henkilöllisyysblobin kohdalla siemen ja salasanasta tehty avain. Tarkoituksella rakennetut pituudet ja sallitun alueen ulkopuoliset Argon2-asetukset hylätään ennen kuin mitään työtä tehdään, ilman että sovellus kaatuu.

</details>

---

## 9. Alustojen erot

**Lyhyesti.** Kryptografia on sama kaikilla alustoilla: yksi yhteinen ydin, samat muodot ja samat tavut. Erot ovat siinä, miten kukin alusta suojaa sovelluksen tiedostoja ja miten lukituksen avaus sormenjäljellä tai kasvoilla toimii. Android suojaa sovelluksen tiedostoja eri tavalla kuin iPhone, eikä tämä asiakirja väitä, että Androidilla olisi iPhonen tiedostosuojaus.

### 9.1 Sama kaikkialla

- Yksi Rust-ydin tekee kaiken kryptografian kaikilla alustoilla: sama koodi, samat muodot, samat tavut. Yhdellä alustalla tehty paketti, kortti tai henkilöllisyys avautuu kaikilla muilla.
- Henkilöllisyysblobilla, salatulla yhteystietovarastolla ja asetustiedostolla on sama muoto kaikkialla.
- Lukituksen ollessa auki siementä pidetään libsodiumin suojaamassa muistissa, ja se pyyhitään, kun sovellus lukittuu. Ydin pitää myös salasanan, tavallisessa muistissa, ja pyyhkii sen, kun sovellus lukittuu.
- Palautussanat palauttavat saman henkilöllisyyden millä tahansa alustalla.

### 9.2 Missä henkilöllisyyttä säilytetään ja miten lukituksen avaus toimii

| Alusta | Henkilöllisyysblob | Lukituksen avaus | Alustan tuoma lisäsuoja |
|---|---|---|---|
| **iPhone ja iPad** | Sovelluksen asetustiedostossa | Salasana tai Face ID / Touch ID, jos se on otettu käyttöön. Salasana (ei siemen) säilytetään silloin iOS:n avainnipussa, vain tällä laitteella ja luettavissa vain, kun laitteen lukitus on avattu; iOS luovuttaa sen Face ID:n, Touch ID:n tai laitteen pääsykoodin jälkeen. | Jokainen sovelluksen tiedosto käyttää iOS:n ”Complete”-tietosuojaa: lukukelvoton, kun laite on lukittu. Asetustiedosto jätetään pois varmuuskopioista. Sovellusvaihtajan yksityisyyssuoja. |
| **Android** | Sovelluksen asetustiedostossa, sovelluksen yksityisessä kansiossa | Salasana tai lukituksen avaus sormenjäljellä tai kasvoilla, jos puhelimeen on rekisteröity vahva biometrinen tunniste. Salasana säilytetään salattuna Android Keystore -avaimen alla, joka vaatii jokaisella käyttökerralla vahvan sormenjälki- tai kasvotunnistuksen, ilman puhelimen PIN-koodia varavaihtoehtona. Uuden sormenjäljen tai kasvojen lisääminen tekee tästä avaimesta käyttökelvottoman, ja sovellus pyytää silloin salasanaa ja kertoo syyn. | Käyttäjätunnuksilla salattu tallennustila (credential-encrypted storage): lukukelvoton uudelleenkäynnistyksen jälkeen puhelimen ensimmäiseen lukituksen avaukseen asti, mutta sen jälkeen luettavissa myös lukittuna. Ei sovelluksen varmuuskopiointia eikä laitteesta laitteeseen -siirtoa. Julkaisuversiot estävät kuvakaappaukset ja näytön tallennukset. |
| **Mac** | Sovelluksen asetustiedostossa | Vain salasana | macOS App Sandbox. Asetustiedosto jätetään pois Time Machine -varmuuskopioista. |
| **Windows** | Sovelluksen asetustiedostossa | Vain salasana | Ei sovellukselle erityistä suojaa. |
| **Linux** | Linux ei ole vielä tuettu alusta; sille ei väitetä mitään. | | |

### 9.3 Android ei ole iOS

Androidissa ei ole vastinetta iOS:n tietosuojaluokalle, jota iPhone käyttää sovelluksen tiedostoille. Android-puhelimessa, joka on lukittu mutta jonka lukitus on avattu viimeisimmän uudelleenkäynnistyksen jälkeen, hyökkääjä, joka pääsee Androidin oman sovelluserottelun ohi (roottattu tai haavoittuvuuden kautta murrettu puhelin), voi lukea sovelluksen tiedostot. Paketit, henkilöllisyysblob ja yhteystietovarasto ovat yhä sovelluksen salaamia ja vaativat käyttäjän avaimet tai salasanan. Asetustiedoston DID ja näyttönimi eivät ole salattuja, ja tiedoston, jonka sovellus on juuri avannut, voi lukea sovelluksen yksityisestä kansiosta, kunnes sovellus tyhjentää sen (kun salauksen purkuikkuna suljetaan, kun tiedosto on jaettu tai tallennettu tai seuraavalla käynnistyksellä). Mikään sovelluksen teksti ei väitä, että Androidilla olisi iOS:n kaltainen tietosuoja.

Androidilla, jos puhelimen System WebView on vanhempi kuin versio 111, sovellus näyttää vain näkymän, jossa käyttäjää pyydetään päivittämään se Google Playsta; näkymän painike avaa Google Playn, eikä sovellus itse muodosta yhteyttä.

### 9.4 Biometriikka tietokoneilla

Koodi lukituksen avaamiseen biometriikalla (sormenjälki tai kasvot) tietokoneilla on olemassa, mutta se on poistettu käytöstä: Rust-ydin kieltäytyy luovuttamasta tallennettua salasanaa tietokoneella, eivätkä näkymät tarjoa sitä Macissa tai Windowsissa.

### 9.5 Samat tavut jokaisella prosessorilla

Kirjasto voi harvinaisissa tapauksissa laskea eri tuloksia eri prosessoreilla. Post-kvanttitestit (osio 11) ajetaan siksi jokaisella prosessoriperheellä, jolle sovellus toimitetaan: Mac arm64 (kaikki testit), Mac x86_64 ja iOS Simulator (NISTin testidata, libcrux-ristiintarkistus, avain-, muoto- ja muutostestit; jäädytetyt v3-testitiedostot), Android arm64 ja armv7 (samat testit, ajettuina Pixel 6a:lla, niin että testidata tarkistetaan tiedosto tiedostolta koontikoneen kopiota vasten ennen ajoa ja tarkistettujen testivektorien ja tiedostojen määriä verrataan) sekä Windows x86_64 (samat testit, ajettuina julkaisuversiossa Windowsissa ennen kuin Windows-sovellus tehdään). iPhone- ja iPad-laitteisto tarkistetaan itse sovelluksen kautta: versiossa 3.0.0 Macilla ja Android-puhelimella salatut tiedostot avautuvat iPhonella ja iPadilla, ja niillä salatut tiedostot avautuvat Macilla ja Android-puhelimella.

### 9.6 Lukituksen avauksen kesto

Yhden Argon2id-ajon mediaaniaika v2-asetuksella (256 MiB, 3 kierrosta, 1 kaista), viisi ajoa kullakin: Mac arm64 355 ms; Android-emulaattori (arm64) 440 ms; iOS Simulator 793 ms; Pixel 6a 597 ms puhelimen käyttämällä 64-bittisellä versiolla ja 2 304 ms 32-bittisellä versiolla, jota käyttävät vain puhelimet, joissa ei ole 64-bittistä tukea. Ajoitusta oikealla iPhonella ei mitattu erikseen. Hitaammat puhelimet tarvitsevat enemmän aikaa; asetus on tallennettu blobiin, joten mikään ei mene rikki.

<details class="checked">
<summary>Miten tämä tarkistetaan</summary>

Automaattiset testit lukevat Android-sovelluksen asetukset ja koodin. Ne tarkistavat, että julkaisuversiot estävät kuvakaappaukset ja näytön tallennukset ja poistavat käytöstä sovelluksen varmuuskopioinnin ja laitteesta laitteeseen -siirron. Ne tarkistavat myös, että julkaisuversioista jätetään pois internetin käyttölupa ja lupa nähdä verkkoyhteydet. Lukituksen avauksesta sormenjäljellä tai kasvoilla tarkistetaan, että se vaatii vahvan biometrisen tunnistuksen jokaisella käyttökerralla. Macissa, iPhonessa ja iPadissa testit tarkistavat, että asetustiedosto on merkitty jätettäväksi pois varmuuskopioista. Tietokoneiden biometriikkapolusta tarkistetaan, että ydin hylkää sen. Lukituksen avauksen kestot mitattiin käsin, viisi ajoa kullakin alustalla, ja niistä ilmoitetaan mediaani.

</details>

---

## 10. Satunnaisuus

**Lyhyesti.** Jokainen satunnainen arvo, jota sovellus käyttää v3:ssa, kuten avaimet, tulee suoraan käyttöjärjestelmän turvallisesta satunnaislukugeneraattorista yhden pienen sovelluksen osan kautta. Jos käyttöjärjestelmä ei pysty antamaan satunnaisia tavuja, toiminto pysähtyy; sovellus ei koskaan turvaudu mihinkään heikompaan.

### 10.1 Yksi lähde

Jokainen v3-koodin käyttämä satunnainen arvo tulee käyttöjärjestelmän turvallisesta satunnaislukugeneraattorista yhden pienen, `getrandom`-kirjastoon perustuvan moduulin kautta. Jokainen arvonta menee suoraan käyttöjärjestelmälle; mitään ei alusteta siemenluvulla, mitään ei tallenneta välimuistiin, eikä mitään arvontaa käytetä kahteen tarkoitukseen. Jos käyttöjärjestelmän lähde epäonnistuu, toiminto epäonnistuu; se ei koskaan turvaudu heikompiin tavuihin. Moduuli tarkistaa myös, että lähde vastaa ennen työn alkua, jotta työ epäonnistuu ennen kuin se alkaa eikä kesken.

### 10.2 Mitä arvotaan

| Arvo | Tavua | Milloin |
|---|---|---|
| Pakettiavain (DEK) | 32 | jokainen paketti |
| file_salt | 32 | jokainen paketti |
| Edistymistunnus (ei tallenneta) | 16 | jokainen paketti |
| Efemeerinen X25519-salaisuus | 32 | jokainen avainpaikka, oikea tai valepaikka |
| ML-KEM-kapseloinnin satunnaisuus m | 32 | jokainen avainpaikka, oikea tai valepaikka |
| Kertakäyttöisen ML-KEM-1024-avaimen siemen | 64 | jokainen valepaikka |
| Kertakäyttöinen X25519-salaisuus | 32 | jokainen valepaikka |
| Valepaikan kääritty arvo | 32 | jokainen valepaikka |
| Sekoituksen arvonnat | 4 kukin, enemmän hylkäyksen sattuessa | jokainen paketti |
| ML-DSA:n satunnaistuksen satunnaisuus | 32 | jokainen paketin allekirjoitus ja jokainen kortti |
| Henkilöllisyysblob v2:n suola ja nonce | 16 + 12 | jokainen kääriminen |
| Uuden henkilöllisyyden siemen | 32 | jokainen uusi henkilöllisyys |
| Yhteystietovaraston nonce | 12 | jokainen yhteystietovaraston tallennus |
| Palautussanojen tarkistuksen kohdat | 1 kohtaa kohden, enemmän hylkäyksen sattuessa | jokainen palautussanojen tarkistus |
| Väliaikaisen tuloksen nimi (`.forge-partial-…`) | 8 | jokainen väliaikainen tiedosto tai kansio |
| Kunkin sovelluksen ajokerran kirjauskansio | 8 | jokainen käynnistys |
| Sovellukseen jaetun tiedoston saapuneet-kansion nimi (Android) | 16 | jokainen sovellukseen jaettu tai valittu tiedosto |

<details class="checked">
<summary>Miten tämä tarkistetaan</summary>

Automaattiset testit sinetöivät monia avainpaikkoja ja henkilöllisyysblobeja ja tarkistavat, että jokainen satunnainen arvo on joka kerta uusi ja ettei eri tarkoituksiin arvotuilla arvoilla ole yhteisiä tavuja. Satunnaisuuslähteestä tarkistetaan, että se vastaa ja antaa joka kerta erilaisen tuloksen.

</details>

---

## 11. Testaus

**Lyhyesti.** Jokainen kryptografiaan tehty muutos kirjoitettiin testit edellä. Post-kvanttialgoritmit tarkistetaan NISTin omaa testidataa vasten ja toista, riippumatonta toteutusta vasten. Näytetiedostoja jokaisesta aiemmasta muodosta, jota sovellus yhä lukee, säilytetään testien mukana, ja jokaisen uuden version on avattava ne.

### 11.1 NISTin testidata

Osajoukko NISTin ACVP-testivektoreista (julkaistuja tunnettuja vastauksia, otettu 13. marraskuuta 2026, ja niiden lähde ja koko NIST-tiedoston tiiviste kirjattuina) ajetaan ML-KEM-768:lle ja ML-KEM-1024:lle (avainten luonti, kapselointi, kapseloinnin purku) sekä ML-DSA-87:lle (avainten luonti, allekirjoittaminen, allekirjoituksen tarkistus). Testidatatiedostot on kiinnitetty tiivisteellä.

### 11.2 libcrux-ristiintarkistus

Sovelluksen RustCrypto-koodia verrataan libcruxiin, riippumattomaan toteutukseen, jota käytetään vain testeissä. Kummallekin algoritmiperheelle käytetään 3 kiinteää ja 200 uutta satunnaista siementä, ja molempien toteutusten on annettava identtiset julkiset ML-KEM-768- ja ML-KEM-1024-avaimet, salatekstit ja jaetut salaisuudet, avattava toistensa salatekstit ja päädyttävä samaan FIPS 203:n implisiittisen hylkäyksen tulokseen muutetulle salatekstille; sekä annettava identtiset julkiset ML-DSA-87-avaimet ja allekirjoitukset samasta siemenestä ja satunnaisuudesta, kummankin hyväksyttävä toisen allekirjoitukset, ja RustCrypton on hylättävä ne toiselle viestille. Myös libcruxin, joka johtaa henkilöllisyyden uudet avaimet itsenäisesti, on saatava samat avaimet.

### 11.3 Jäädytetyt testitiedostot, kiinnitetty tiivisteellä

Jokaisella aiemmalla muodolla, jota sovellus yhä lukee, on jäädytetyt testitiedostot, jotka generaattori teki kerran ja joita ei koskaan luoda uudelleen: engine 1- ja engine 2 -paketit, henkilöllisyysblobit, palautussanat, yhteystietovarastot, asetustiedostot ja v1-kortti. v3 lisää jäädytetyt paketit (muistiinpano, tiedosto, jolla on yksi vanhan kortin vastaanottaja, kahteen lohkoon ulottuva kansio), v2-kortin, v2-henkilöllisyysblobin ja toisen henkilön v2-kortille sinetöidyn paketin sekä osion 8 avainkorjausta varten uusilla avaimilla tehdyn v2-kortin, uusille avaimille sinetöidyt paketit (engine 2 ja v3) ja testihenkilöllisyyksien odotetut uudet avaimet ja DID:t. Jokaisen jäädytetyn tiedoston SHA-256 on kiinnitetty, ja testit epäonnistuvat, jos jokin tiedosto on kiinnittämätön tai muuttunut. Jokaisen myöhemmän version on avattava ne kaikki.

### 11.4 Muutostestit

Jokainen näistä hylätään, eikä mitään säilytetä: jokaisen lohkon rajalta, lohkon sisältä, loppuosan kohdalta ja yhtä tavua lyhyemmäksi katkaistu paketti; yksi tavu loppuosan jälkeen; jokaisen lohkon lipun jokainen muu arvo; yksi muutettu tavu suolassa, avainpaikassa, sitoumuksessa, metatiedoissa, lohkon pituudessa, salatekstissä ja tunnisteessa sekä loppuosassa; tuntematon suite; tarkoituksella rakennetut pituudet; avainpaikkojen määrä, joka ei ole täytetty määrä; vastaanottaja, joka rakentaa sisällön uudelleen allekirjoittajan allekirjoitusten alle; paketti, jossa on kaksi avainta; toiseen tiedostoon siirretty avainpaikka; tekaistu pienen kertaluvun X25519-avain; muutettu vastaanottajan avain.

### 11.5 Muoto- ja edestakaistestit

Rakenne tarkistetaan tavu tavulta, samoin täytesäännöt, valepaikat, sekoituksen tasapuolisuus, se, ettei saman tiedoston kahdella sinetöinnillä ole yhteistä muuta kuin rakenne, ja se, että paketit aukeavat vain lähettäjälleen ja vastaanottajilleen.

### 11.6 Vuototestit

v3-paketin (otsake, avainpaikat, sitoumus, loppuosa), v2-kortin ja v2-henkilöllisyysblobin tallennetuista tavuista tarkistetaan, ettei niissä ole yhtään 8 tavun jaksoa, joka on myös jossakin salaisuudessa: koko paketin kohdalla pakettiavain, kolme siitä tehtyä aliavainta, lähettäjän siemen ja siitä tehdyt Ed25519-, ML-DSA-87-, ML-KEM-768- ja ML-KEM-1024-salaisuudet sekä vastaanottajan siemen ja ML-KEM-salaisuudet; v2-kortin kohdalla siemen ja sen Ed25519-, ML-DSA-87- ja ML-KEM-1024-salaisuudet; henkilöllisyysblobin kohdalla siemen ja salasanasta tehty avain.

### 11.7 Arvioinnit

Jokaisen työn osan arvioi tekoälyarvioija, joka ei ollut nähnyt työtä, ja jokainen näiden arviointien löytämä ongelma korjattiin tai vietiin kehittäjän tietoon ennen kuin työ yhdistettiin. Ennen julkaisua uusi tekoälyarvioija arvioi koko julkaisun, ja arvioinnin toinen läpikäynti luki kokonaan koodin, joka lukee ja kirjoittaa v3-tiedostoja, ja vielä yksi tekoälyarviointi etsi kaikkea, minkä viimeiset muutokset ennen julkaisua olivat rikkoneet. Nämä ovat sisäisiä, tekoälyarvioijien tekemiä arviointeja, eivät ulkopuolinen auditointi: ihmiskryptografien tekemää auditointia ei ole vielä tehty.

### 11.8 Täydet tarkistukset

Täydet tarkistukset menivät läpi versiolle 3.0.0 Macilla, Android-testien kanssa. Windowsissa samat testit ajetaan julkaisuversiossa ennen kuin Windows-sovellus tehdään.

<details class="checked">
<summary>Miten tämä tarkistetaan</summary>

Tässä kuvatut testit säilytetään sovelluksen koodin kanssa. Muutosta koskevat testit ajetaan muutoksen mukana, ja koko testijoukko ajetaan osiossa 9.5 luetelluilla alustoilla ennen julkaisua. Jäädytetyt testitiedostot on kiinnitetty tiivisteillään, joten muutettu tai uudelleen luotu tiedosto saa testit epäonnistumaan.

</details>

---

## 12. Yhteensopivuus vanhempien muotojen kanssa

**Lyhyesti.** Jokainen `.vlt2`-tiedosto ja jokainen aiemman version tekemä henkilöllisyys, palautussana ja yhteystieto toimii edelleen ilman uutta vaihetta. Ainoa näkyvä muutos: jokaisen henkilöllisyyden DID ja yhteystietokoodi muuttuvat kerran (osio 2.3), joten yhteystietoihin tarvitaan uusi kortti, jotta tiedostot näyttäisivät lähettäjän nimen. Vanhoja tiedostoja ei koskaan muuteta. Uudet tiedostot eivät avaudu sovelluksen vanhemmissa versioissa, jotka näyttävät virheen (2.0.0:ssa ”Ei voitu viedä loppuun”) eivätkä muuta mitään; päivittäminen v3:een riittää, kun se on saatavilla käyttäjän sovelluskaupassa.

### 12.1 Mikä toimii edelleen

| Mitä käyttäjällä on | v3:n jälkeen |
|---|---|
| Ennen v3:a tehdyt paketit (engine 1 ja engine 2; niiden pääte on `.vlt2`, kuten v3-tiedostojen) | Avautuvat kuten ennen, aina. Näytetään merkinnällä ”Lähettäjää ei näytetä” ja tekstillä ”Tämä tiedosto on tehty Doughnut Forgen vanhemmalla versiolla, joten siitä ei näe, kuka sen lähetti.”, myös silloin kun ne ovat yhteystiedolta tai käyttäjältä itseltään. |
| Henkilöllisyysblob v1 | Lukitus aukeaa kuten ennen; kääritään uudelleen v2:ksi, sidottuna uuteen DID:hen, seuraavalla lukituksen avauksella ilman uutta vaihetta |
| 24 palautussanaa | Ennallaan; palauttaminen antaa saman siemenen, uuden DID:n ja jokaisen avaimen |
| Käyttäjän oma DID, yhteystietokortti ja yhteystietokoodi | Muuttuvat kerran, ensimmäisellä lukituksen avauksella v3:ssa (osio 2.3). Vanhalle kortille sinetöidyt tiedostot avautuvat edelleen. Yhteystiedot, joilla on vanha kortti, tarvitsevat uuden, ennen kuin käyttäjän tiedostot voivat näyttää käyttäjän nimen |
| Yhteystietovarasto | Avautuu kuten ennen; vain uusia valinnaisia kenttiä |
| v1-yhteystietokortit | Tuodaan kuten ennen; näiden yhteystietojen tiedostot näytetään tuntemattoman lähettäjän tiedostoina, kunnes he jakavat v2-kortin |
| Tallennetut yhteystiedot | Säilytetään, ja niille voi yhä lähettää (vanhalle DID:lle sinetöity ML-KEM-768-avainpaikka). Kun ”Päivitä yhteystietokortti” -ikkunassa valitaan v2-kortti, jossa on uusi DID, se korvaa yhteystiedon säilyttäen sen nimen; vertaa sen yhteystietokoodia. |
| Sormenjälki-, kasvo-, Face ID- ja Touch ID -asetukset | Ennallaan |

### 12.2 Mitä tallennettaessa tapahtuu

Sovellus ei koskaan kirjoita olemassa olevaa pakettia uudelleen. Jokainen paketti, jonka se tekee v3:sta alkaen, on v3-paketti, myös silloin kun käyttäjä avaa vanhan tiedoston ja salaa sen uudelleen. Levyllä olevia vanhoja tiedostoja ei koskaan muuteta.

### 12.3 Vanhemmat sovellukset ja uudet tiedostot

- Vanhempi sovellus ei voi avata v3-paketteja tai v2-henkilöllisyysblobia, ja se hylkää v2-kortin tukemattomana versiona (tarkistettu tuotantojulkaisun koodista; eteenpäin suuntautuva tarkistus ei testaa kortteja). Mitään ei kirjoiteta eikä mitään menetetä.
- Neljä tarkistettua julkaistua versiota, 2.0.0 (tuotantojulkaisu), 0.4.44, 0.4.42 ja 0.4.41, hylkäävät kukin v3-paketin eivätkä kirjoita mitään. (Tarkistettu ajamalla kunkin version engineä Macilla jokaista jäädytettyä v3-pakettia vasten: kukin epäonnistuu virheellä, joka nimeää tukemattoman engine-version, eikä kirjoita mitään kohdekansioon tai tiedoston viereen.) Tästä julkaisusta alkaen vielä uudemman version tiedostosta ilmoitetaan ”Tehty uudemmalla versiolla”.
- v2-henkilöllisyysblob vanhemmassa sovelluksessa (mahdollista vain palaamalla vanhempaan versioon testikoneella) epäonnistuu kuin väärä salasana; palautussanat palauttavat silti henkilöllisyyden.
- v3 tulee kuhunkin sovelluskauppaan erikseen, sitä mukaa kuin kukin kauppa tuo sen saataville. Ennen kuin se on käyttäjän kaupassa, käyttäjän sovellus ei voi avata v3-tiedostoja, kuten yllä kuvataan, eikä mitään menetetä; päivityksen jälkeen samat tiedostot avautuvat.

<details class="checked">
<summary>Miten tämä tarkistetaan</summary>

Jäädytetyt tiedostot jokaisesta aiemmasta yhä luettavasta muodosta (engine 1- ja engine 2 -paketit, version 1 henkilöllisyysblobit, palautussanat, yhteystietovarastot, asetustiedostot ja v1-kortti) säilytetään muuttumattomina, ja jokaisen uuden version testit avaavat ne. Myös edellisen julkaisun koodilla tehdyt tiedostot säilytetään ja avataan, kansiot mukaan lukien. Testit tarkistavat, että uudemman version paketista, kortista tai henkilöllisyydestä ilmoitetaan ”Tehty uudemmalla versiolla” ja että vanhempi sovellus lukee version 2 henkilöllisyyden nimen ja epäonnistuu sitten sen lukituksen avaamisessa, kuten väärällä salasanalla. Tuotantojulkaisusta 2.0.0 ja kolmesta aiemmasta, 0.4.44, 0.4.42 ja 0.4.41, tarkistetaan kustakin, että se hylkää jokaisen jäädytetyn v3-testitiedoston virheellä, joka nimeää tukemattoman engine-version, kirjoittamatta mitään kohdekansioon tai tiedoston viereen, ja avaa silti nykyisellä koodilla tehdyt tiedostot niissä muodoissa, jotka se tuntee.

</details>

---

## 13. Kirjastot

**Lyhyesti.** Doughnut Forge käyttää tunnettuja avoimen lähdekoodin kirjastoja jokaiseen algoritmiin eikä kirjoita omia salausalgoritmejaan. Tapa, jolla ne yhdistetään (osiot 4–6), on sovelluksen omaa koodia.

Sovelluksen 3.0.0-julkaisun lukitusta kirjastoversioluettelosta.

| Tarkoitus | Kirjasto | Versio |
|---|---|---|
| AES-256-GCM | aes-gcm (RustCrypto) | 0.10.3 |
| Argon2id | argon2 (RustCrypto) | 0.5.3 |
| ML-KEM-768 ja ML-KEM-1024 | ml-kem (RustCrypto) | 0.3.2 |
| ML-DSA-87 | ml-dsa (RustCrypto) | 0.1.2 |
| X25519 | x25519-dalek | 2.0.1 |
| Ed25519 | ed25519-dalek | 2.2.0 |
| Curve25519 | curve25519-dalek | 4.1.3 |
| HKDF | hkdf (RustCrypto) | 0.12.4 |
| SHA-256 ja SHA-512 | sha2 (RustCrypto) | 0.10.9 |
| Vakioaikainen vertailu | subtle | 2.6.1 |
| Käyttöjärjestelmän satunnaislähde | getrandom | 0.2.17 (sovelluksen oma satunnaisuusmoduuli; muut kirjastot tuovat koontiversioon myös versiot 0.3.4 ja 0.4.3) |
| Palautussanat | bip39 | 2.2.2 |
| Salaisuudet muistissa | secrets (libsodium) | 1.3.0 |
| Salaisuuksien pyyhkiminen muistista | zeroize | 1.9.0 |
| Pakkaus | zstd | 0.13.4 |
| Vain testien ristiintarkistus, ei koskaan sovelluksessa | libcrux-ml-kem, libcrux-ml-dsa | 0.0.11 |

<details class="checked">
<summary>Miten tämä tarkistetaan</summary>

Yllä olevat versiot luetaan sovelluksen lukitusta kirjastoluettelosta, joka kiinnittää jokaisen kirjaston tarkan version jokaisessa koontiversiossa. Automaattinen testi tarkistaa, että pakkauskirjastot pysyvät vähintään niissä versioissa, jotka korjaavat niiden julkaistuissa tietoturvatiedotteissa kuvatut ongelmat. Post-kvanttikirjastot tarkistetaan NISTin testidataa ja libcruxia vasten osiossa 11 kuvatulla tavalla.

</details>

---

## Sanasto

- **AES-256-GCM.** Laajasti käytetty salausalgoritmi, joka salaa datan ja lisää siihen 16-tavuisen tunnisteen, joten mikä tahansa muutos salattuun dataan saa sen avaamisen epäonnistumaan. ”256” on avaimen pituus bitteinä.
- **Argon2id.** Salasanan venytysfunktio, joka saa jokaisen salasanan arvauksen maksamaan kiinteän määrän aikaa ja muistia.
- **Liitetty data (AAD, associated data).** Lisädata, jota ei salata mutta joka on sidottu salattuun viestiin, joten sen muuttaminen saa viestin avaamisen epäonnistumaan.
- **BIP-39.** Julkaistu standardi salaisuuden kirjoittamiseksi sanaluettelona.
- **Yhteystietokortti.** Pieni tiedosto (`.vltc2`), jossa on henkilön nimi ja julkiset avaimet ja jonka hän jakaa, jotta muut voivat lähettää hänelle tiedostoja.
- **Yhteystietokoodi.** 16 merkkiä, jotka on tehty henkilöllisyyden DID:stä ja uuden kortin kohdalla myös sen kahdesta allekirjoitusavaimesta. Kaksi ihmistä vertaa sitä kasvokkain tai puhelussa nähdäkseen, että kortti on oikea.
- **DEK, pakettiavain.** Satunnainen avain, joka suojaa yhden tiedoston. Se lukitaan erikseen jokaiselle, jolle tiedosto on tarkoitettu.
- **DID.** Hajautettu tunniste (decentralised identifier): henkilöllisyyden julkinen nimi, joka nimeää sen julkiset X25519- ja ML-KEM-768-avaimet.
- **Ed25519.** Laajasti käytetty perinteinen allekirjoitusmenetelmä.
- **Efemeerinen avain.** Avain, joka tehdään uutena yhtä käyttöä varten ja heitetään sitten pois.
- **Tiiviste (SHA-256, SHA-512).** Funktio, joka muuttaa minkä tahansa syötteen lyhyeksi, kiinteän mittaiseksi sormenjäljeksi; syötteen minkä tahansa tavun muuttaminen muuttaa sormenjäljen täysin.
- **HKDF.** Standardifunktio, joka muuttaa yhden salaisuuden useiksi toisistaan riippumattomiksi avaimiksi, joista kukin on sidottu omaan nimiöönsä.
- **Hybridi.** Perinteinen menetelmä ja post-kvanttimenetelmä yhdessä käytettyinä, jolloin hyökkääjän on murrettava molemmat. Osio 8 kertoo yhden rajoituksen henkilöllisyyksille, joiden ennen v3:a käytössä ollut DID on jaettu.
- **Avainsitoumus.** Tiedostoon tallennettu arvo, joka sitoo tiedoston täsmälleen yhteen avaimeen, jotta yhtä tiedostoa ei voi saada aukeamaan eri tavalla eri ihmisille.
- **Avainpaikka.** Tiedoston otsakkeen osa, jossa on tiedoston avain lukittuna yhdelle henkilölle.
- **ML-DSA-87.** NISTin FIPS 204:ssä standardoima post-kvanttiallekirjoitusmenetelmä vahvimmalla asetuksellaan.
- **ML-KEM-768, ML-KEM-1024.** NISTin FIPS 203:ssa standardoima post-kvanttiavaintenvaihto. 1024 on vahvin asetus.
- **NIST.** Yhdysvaltain kansallinen standardi- ja teknologiainstituutti (National Institute of Standards and Technology), joka julkaisee tässä käytetyt post-kvanttistandardit.
- **Nonce.** ”Kerran käytetty luku” (number used once): arvo, joka ei saa koskaan toistua saman avaimen alla.
- **Post-kvantti-.** Suunniteltu kestämään tulevaisuuden kvanttitietokoneiden hyökkäyksiä.
- **Palautussanat.** 24 sanaa, jotka ovat siemen kirjoitettuna.
- **Suola.** Satunnainen arvo, joka sekoitetaan mukaan avainta tehtäessä, jotta sama salasana tai salaisuus antaa joka kerta eri avaimen.
- **Siemen.** Yksi 32-tavuinen salaisuus, josta jokainen henkilöllisyyden avain tehdään.
- **Sivukanava.** Tieto, joka vuotaa siitä, miten laite toimii (ajoitus, virrankulutus, muisti), eikä siitä, mitä se tuottaa.
- **Allekirjoitus.** Yksityisellä avaimella tehty arvo, jonka kuka tahansa vastaavan julkisen avaimen haltija voi tarkistaa ja joka osoittaa, ettei allekirjoitettu data ole muuttunut allekirjoittamisen jälkeen.
- **X25519.** Laajasti käytetty, elliptisiin käyriin perustuva perinteinen avaintenvaihto.
- **Zstandard.** Pakkausmenetelmä, jota käytetään ennen salausta tiedostojen pienentämiseen.
