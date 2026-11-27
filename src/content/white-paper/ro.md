---
title: Cartea albă despre securitatea Doughnut Forge
description: "Cum protejează Doughnut Forge fișiere, chei și identități: întâi în cuvinte simple, apoi în detaliu tehnic, cu felul în care este controlată fiecare parte."
lead: Cum protejează Doughnut Forge fișierele, cheile și identitățile. Fiecare secțiune începe în cuvinte simple, apoi dă toate detaliile.
pdf: Descarcă cartea albă (PDF)
lang: ro
reference: Aceasta este o traducere. Versiunea în engleză este cea de referință.
---

## Prezentare generală

**Ce protejează Doughnut Forge.** Doughnut Forge criptează fișiere, dosare și notițe, astfel încât doar persoanele cărora le sunt destinate să le poată deschide. Funcționează pe Android, iPhone și iPad, Mac și Windows. Nu are servere, conturi sau stocare în cloud. Cheile sunt create pe dispozitiv, fișierele sunt criptate pe dispozitiv și nimic nu părăsește dispozitivul decât dacă persoana îl partajează.

**Cum.** Fiecare persoană are o singură identitate: un secret format din 32 de octeți aleatori, notat ca 24 de cuvinte de recuperare. Toate cheile acelei persoane sunt create din el. Când un fișier este criptat, este încuiat cu o cheie nouă, doar a lui, iar acea cheie este apoi încuiată separat pentru fiecare persoană care îl poate deschide. Fiecare dintre aceste încuietori folosește două metode deodată: una clasică, de mult timp de încredere, și una post-cuantică, proiectată să reziste atacurilor viitoarelor calculatoare cuantice. Metodele post-cuantice sunt standarde NIST (NIST este Institutul Național de Standarde și Tehnologie al SUA). Un atacator ar trebui să le spargă pe amândouă, cu o limită: pentru o identitate al cărei nume public (DID-ul ei) de dinainte de v3 a fost partajat, un viitor calculator cuantic ar putea totuși reconstrui fiecare cheie (secțiunea 8, „O slăbiciune găsită și remediată înainte de lansare”). Fiecare fișier nou este, de asemenea, semnat de două ori de persoana care l-a creat, tot cu o metodă clasică și una post-cuantică, iar semnăturile acoperă întregul fișier. Pe dispozitiv, identitatea este ținută încuiată sub parola persoanei, iar parola este trecută printr-o funcție lentă intenționat și mare consumatoare de memorie, astfel încât ghicirea parolelor să fie costisitoare.

**Ce vede o persoană.** Un fișier în noul format care a fost schimbat, scurtat, reordonat sau amestecat cu alt fișier nu se deschide și nu se păstrează nimic din el, cu o excepție: dacă persoana oprește la jumătatea drumului deschiderea unui dosar, fișierele deja terminate se păstrează (secțiunea 7.4).

Pe un Mac sau pe un computer cu Windows, dacă aplicația însăși este oprită în timp ce un fișier se deschide (printr-o cădere sau o închidere forțată), o copie temporară a părții deja deschise poate rămâne în dosarul în care se deschidea, până la următoarea pornire a aplicației. Aplicația înregistrează fiecare astfel de copie înainte să o creeze și o elimină la următoarea pornire; acolo unde nu poate ajunge la dosar, îi spune persoanei unde se află copia, după deblocare, la fiecare pornire, până când copia dispare (secțiunile 4.8 și 8.2). Pe iPhone, iPad și Android, aplicația deschide fișierele în propriul dosar privat, pe care îl golește la fiecare pornire.

Aplicația numește un contact ca expeditor doar când fișierul este semnat cu cheile de pe noul card al acelui contact. Altfel, arată că expeditorul este necunoscut. Numele este de încredere doar în măsura în care este de încredere cardul: compară codul de contact.

**Împotriva a ce nu protejează.**

- Un dispozitiv deja compromis (malware sau cineva care controlează dispozitivul în timp ce aplicația este deblocată).
- Oricine are cele 24 de cuvinte de recuperare sau parola împreună cu dispozitivul; pe iPhone și iPad cu Face ID sau Touch ID activat, și oricine are dispozitivul și codul lui de acces.
- Ce fac destinatarii cu un fișier după ce l-au deschis. Destinatarii pot, de asemenea, să le arate altora cine a semnat un fișier.
- Ce se poate vedea din afara unui fișier: dimensiunea lui, numele lui pe disc, datele lui calendaristice, locul în care este păstrat și felul în care este trimis.
- O parolă pierdută, când și cuvintele de recuperare sunt pierdute. Nu există server și nici altă cale de întoarcere.
- Un viitor calculator cuantic, pentru o identitate al cărei DID sau card de contact de dinainte de v3 a fost partajat, pentru fiecare fișier în format mai vechi (engine 1) al cărui antet numește acel DID și pentru un fișier trimis unui contact cunoscut doar printr-un card vechi, pentru că cheia acelui fișier este încuiată pentru vechiul DID al acelui contact (secțiunea 3.2). Cuvinte de recuperare noi (o identitate nouă) sunt singura remediere pentru o identitate expusă. Actualizarea unui contact cu noul lui card nu ajută: vechiul lui DID era pe vechiul card, așa că sămânța lui, și odată cu ea noile lui chei, rămâne expusă. Doar dacă acel contact își creează o identitate nouă și îi partajează cardul sunt protejate fișierele de mai târziu (secțiunea 8).
- Oricine obține mai târziu cuvintele de recuperare sau sămânța unei identități. Nu există confidențialitate persistentă (forward secrecy) și nici revocare: fișierele sunt sigilate pentru cheile de lungă durată ale fiecărui destinatar, create din sămânță (doar partea expeditorului din fiecare slot este nouă), așa că oricine obține mai târziu cele 24 de cuvinte de recuperare sau sămânța poate deschide fiecare fișier înregistrat care a fost trimis acelei identități. O identitate scursă nu poate fi revocată sau înlocuită decât prin crearea unei identități noi, iar fișierele vechi rămân lizibile cu cea veche.
- Slăbiciuni ale algoritmilor pe care nu le-a găsit încă nimeni. Folosirea a două metode deodată limitează paguba dacă una este spartă (pentru identitățile pe care nu le atinge limita de mai sus); nu poate exclude defecte în amândouă.

**Ce este nou în formatul criptografic v3.** v3 este un nou format de fișier, un nou card de contact, un nou cod de contact și un nou mod de a stoca identitatea sub o parolă. Adaugă ML-KEM-1024 și ML-DSA-87 (cele mai puternice setări ale standardelor ML-KEM și ML-DSA ale NIST) la fiecare identitate, semnează întregul fișier atât cu o semnătură clasică, cât și cu una post-cuantică, leagă fiecare parte a unui fișier de fiecare altă parte, arată doar un interval aproximativ pentru câte persoane este destinat un fișier și cât de lung îi este numele (numărul destinatarilor cunoscuți doar printr-un card vechi se vede în continuare exact) și stochează identitatea sub setări de parolă mult mai puternice. De asemenea, creează cheile X25519 și Ed25519 ale fiecărei identități din sămânță prin etichete proprii, așa că DID-ul și codul de contact ale fiecărei identități se schimbă o dată (secțiunea 2.3). Fiecare fișier `.vlt2` creat de o versiune anterioară se deschide în continuare.

**Despre acest document.** Descrie Doughnut Forge 3.0.0, versiunea care introduce formatul criptografic v3. Doughnut Forge nu a avut un audit de securitate extern: încă nu a avut loc niciun audit făcut de criptografi umani. Evaluările descrise în secțiunea 11.7 au fost făcute de evaluatori AI. Fiecare secțiune începe cu un scurt rezumat în cuvinte simple, apoi dă toate detaliile tehnice și se încheie cu „Cum este controlat”: ce s-a testat și cum. La final există un glosar. În acest document, a deschide un fișier înseamnă ce face comanda Decriptează a aplicației.

---

## 1. Principii de proiectare

**Pe scurt.** Doughnut Forge funcționează în întregime pe dispozitiv, creează fiecare cheie dintr-un singur secret și folosește împreună o metodă consacrată de mult timp („clasică”) și o metodă post-cuantică pentru fiecare fișier nou și fiecare card de contact nou. Este construit din standarde publicate, larg folosite, și refuză orice fișier, card sau identitate a cărei structură nu se potrivește exact cu formatul său.

1. **Offline, întotdeauna.** Aplicația nu face conexiuni de rețea proprii: niciun cont, nicio autentificare, nicio analiză statistică, niciun raport de eroare, nicio căutare de actualizări. (Apple, Google și Microsoft pot colecta rapoarte de eroare prin sistemul de operare când persoana permite acest lucru în setările proprii ale sistemului; aplicația însăși nu trimite nimic. Ca astfel de rapoarte să poată fi citite, fiecare versiune pentru iPhone și iPad vine cu numele funcțiilor proprii ale aplicației, care ajung doar la Apple, odată cu încărcarea. Versiunea 3.0.0 pentru Mac nu le include.) Nu există niciun server care să poată păstra chei, să vadă cine vorbește cu cine sau să fie obligat să predea ceva. Pe dispozitivele iPhone, iPad și Android, Doughnut Forge este gratuit de descărcat și de folosit, inclusiv criptarea textului și deschiderea a tot ce ți se trimite. Criptarea fișierelor, fotografiilor și videoclipurilor este o achiziție unică. De achiziție se ocupă în întregime App Store sau Google Play: aplicația proprie a magazinului și sistemul de operare comunică cu magazinul. Aplicația cere sistemului prețul, foaia de achiziție a magazinului și răspunsul dacă achiziția este deținută; pe Android, confirmă și achiziția. Pe iPhone și iPad, aplicația ia în calcul doar achizițiile pe care App Store le-a semnat și pe care StoreKit le-a controlat pe dispozitiv. Pe Android, aplicația controlează fiecare achiziție pe dispozitiv cu semnătura Google Play, folosind cheia publică a aplicației de la Google Play. Face acest lucru înainte ca criptarea fișierelor să fie activată sau ca achiziția să fie confirmată către Google Play. O achiziție care nu trece de acest control nu contează deloc. Pe iPhone, iPad și Android, achiziția salvată este sigilată cu o cheie păstrată în stocarea securizată a dispozitivului. Dacă sigiliul nu se potrivește, criptarea fișierelor așteaptă până când magazinul confirmă achiziția. Criptarea textului și deschiderea a tot ce i se trimite persoanei funcționează în continuare. Apple sau Google vede că acel cont de magazin a cumpărat-o, ca la orice achiziție; niciunul nu vede fișiere, chei, contacte sau identități, iar aplicația nu le trimite nimic. Pe iPhone și iPad, înregistrarea controlată din App Store a unei prime descărcări înainte de 3.0.0 contează și ea drept achiziție. Criptarea fișierelor se blochează din nou doar când magazinul însuși raportează că achiziția a fost rambursată sau nu mai este deținută; când magazinul nu poate fi contactat, nu se schimbă nimic. Criptarea textului și deschiderea a tot ce i se trimite persoanei nu sunt blocate niciodată. Mac și Windows sunt aplicații cu plată, cumpărate o dată din magazinele lor, fără achiziție în aplicație. Ce arată acest lucru diferă de la o platformă la alta. Pe fiecare platformă, codul propriu al aplicației nu conține apeluri de rețea și nu folosește niciun plugin de rețea, iar politica ei de conținut le permite ecranelor să se conecteze doar la nucleul propriu al aplicației. Pe Android, versiunile de lansare omit în plus permisiunile de a folosi internetul și de a vedea conexiunile de rețea. Așa că Android însuși blochează orice conexiune a aplicației, inclusiv a bibliotecii de achiziții. Pe Mac, iPhone, iPad și Windows, sistemul nu blochează conexiunile (setările sandboxului aplicației pentru Mac permit conexiunile spre exterior), așa că acolo totul se bazează doar pe codul aplicației.
2. **O singură identitate, dintr-un singur secret.** Identitatea unei persoane este un singur secret aleatoriu de 256 de biți, numit sămânță (seed). Fiecare cheie privată este creată din ea, așa că cele 24 de cuvinte de recuperare aduc înapoi fiecare cheie, pe orice dispozitiv.
3. **Hibrid în mod implicit.** „Hibrid” înseamnă două metode folosite împreună. Fiecare schimb de chei (pasul care îi permite unui destinatar, și doar acelui destinatar, să recupereze cheia unui fișier) folosește împreună un algoritm clasic și unul post-cuantic, iar fiecare semnătură v3 este făcută de două ori, o dată cu fiecare tip. Un atacator trebuie să le spargă pe amândouă, cu excepția unei identități al cărei DID de dinainte de v3 a fost partajat: secțiunea 8 descrie această limită.
4. **Componente standard, fără primitive noi.** O primitivă este un element criptografic de bază, cum ar fi un cifru. Doughnut Forge folosește AES-256-GCM, X25519, Ed25519, ML-KEM (FIPS 203), ML-DSA (FIPS 204), SHA-2, HKDF și Argon2id, din biblioteci Rust open-source întreținute. Le combină; nu inventează cifruri.
5. **O cheie pentru fiecare sarcină.** Fiecare cheie este folosită pentru un singur scop, ținută separat de toate celelalte prin propria etichetă în HKDF (o funcție standard care transformă un secret în mai multe chei independente).
6. **Refuză, nu ghici.** Este refuzat orice pachet v3, card v2 sau identitate a cărei structură nu se potrivește exact cu formatul său. (Metadatele sigilate și identitatea stocată sunt JSON: cititoarele lor cer câmpurile lor și ignoră orice alte câmpuri; secțiunile 4.2 și 5.2.) Nimic dintr-un fișier nu este afișat pe ecran, numit sau păstrat până când nu a trecut fiecare control (secțiunea 4.8 dă excepțiile).
7. **Fișierele create cu versiuni anterioare se deschid pentru totdeauna.** Fiecare format pe care aplicația l-a scris într-un fișier `.vlt2`, inclusiv v3, rămâne lizibil. Niciun cuvânt de recuperare nu se schimbă vreodată. v3 face o singură excepție pentru chei: cheile X25519 și Ed25519, și odată cu ele DID-ul și codul de contact, se schimbă o dată pentru a remedia o slăbiciune (secțiunea 8); fișierele sigilate pentru cheile vechi se deschid în continuare.
8. **Nucleul controlează totul singur.** Nucleul aplicației, scris în Rust, nu are încredere în ce îi trimit ecranele aplicației: citește singur identitatea stocată la deblocare și controlează fiecare cale, cheie și semnătură. Salvează o identitate pe care a creat-o el însuși în patru momente: când o identitate este creată (după controlul cuvintelor de recuperare sau când persoana îl sare), restaurată, primește o parolă nouă sau este rescrisă la deblocare (secțiunea 5.3). În afară de ștergerea ei când persoana șterge identitatea (Șterge identitatea, pe care nucleul o permite doar cât timp acea identitate este deblocată), singura altă schimbare pe care o salvează este un nume nou pentru identitatea stocată. Numele este singura parte a unei identități stocate care vine de la ecrane; nucleul îl controlează după regulile pentru nume când o identitate este creată, restaurată sau redenumită. Nu salvează niciodată o identitate trimisă de ecrane și nu salvează niciodată peste o altă identitate stocată.

<details class="checked">
<summary>Cum este controlat</summary>

Teste automate citesc setările aplicației Android ca să controleze că versiunile de lansare omit permisiunile de a folosi internetul și de a vedea conexiunile de rețea. Biblioteca de achiziții le-ar adăuga pe amândouă. Politica de conținut a aplicației, stabilită în configurația ei, le permite ecranelor să se conecteze doar la nucleul propriu al aplicației; niciun test automat nu o citește. Teste automate controlează că comenzile de deblocare nu preiau nicio identitate de la ecrane și citesc în schimb identitatea stocată. Alte teste controlează că nicio comandă nu salvează o identitate trimisă de ecrane, că la creare se salvează exact identitatea creată de nucleu, și doar după controlul cuvintelor de recuperare sau după ce persoana alege să îl sară, că restaurarea peste o altă identitate stocată este refuzată și nu deschide nimic, și că la creare și la restaurare este refuzat un nume pe care regulile pentru nume ale aplicației îl refuză (fără a socoti spațiile, tabulatoarele și sfârșiturile de rând de la cele două capete: mai mult de 64 de caractere, nimic vizibil sau un caracter de control sau de direcție) înainte de a se crea vreo cheie sau de a se folosi vreun cuvânt de recuperare. Teste automate controlează că criptarea fișierelor este refuzată în nucleul aplicației cât timp este blocată, orice ar trimite ecranele, că textul nu este blocat niciodată și că Mac și Windows nu se blochează niciodată. Pe iPhone și iPad, teste controlează că o înregistrare controlată din App Store a unei prime descărcări înainte de 3.0.0 contează drept achiziție. Teste controlează și că criptarea fișierelor se blochează din nou doar la un răspuns clar al magazinului însuși (pe Android doar când Google Play răspunde și achiziția nu este în listă; niciodată la o eroare, fără conexiune sau la un răspuns neclar) și că o achiziție este confirmată doar după ce Google Play o raportează ca plătită. Alte teste controlează că achiziția salvată și copia ei sigilată sunt scrise mereu împreună. O cheie care nu poate fi citită pentru o clipă nu blochează niciodată nimic. Dacă cheia lipsește sau achiziția salvată a fost schimbată în afara aplicației, criptarea fișierelor așteaptă răspunsul magazinului. Alte teste controlează că fiecare achiziție pe Android este controlată cu semnătura Google Play înainte să conteze sau să fie confirmată. O achiziție care nu trece de acest control nu activează niciodată criptarea fișierelor și nici nu o mai dezactivează vreodată. Pe iPhone și iPad, controlul este al StoreKit însuși; testele acoperă felul în care nucleul aplicației aplică răspunsul lui, nu codul Swift care îl citește. Fiecare dintre celelalte principii este controlat în secțiunea care îl descrie.

</details>

---

## 2. Chei din cuvintele de recuperare

**Pe scurt.** Identitatea unei persoane este un singur secret de 32 de octeți aleatori. Cele 24 de cuvinte de recuperare sunt același secret scris sub formă de cuvinte, așa că aduc înapoi fiecare cheie. v3 adaugă două chei noi create din același secret și acum creează cele două chei clasice din el prin etichete proprii, în loc să folosească secretul însuși drept cheie. Nimeni nu are nevoie de o copie de rezervă nouă. Numele public al identității (DID-ul ei) și codul ei de contact se schimbă o dată, în v3.

### 2.1 Sămânța

O identitate este o singură sămânță de 32 de octeți, extrasă din sursa aleatorie securizată a sistemului de operare când identitatea este creată. Cele 24 de cuvinte de recuperare sunt acea sămânță scrisă cu lista de cuvinte BIP-39 în engleză (o listă standard publicată de 2.048 de cuvinte): cuvintele codifică sămânța însăși, cu suma de control BIP-39, așa că restaurarea din cuvinte dă înapoi exact aceiași 32 de octeți.

Sămânța nu este niciodată stocată în clar. Pe dispozitiv este păstrată doar în interiorul blobului identității, sigilat sub parola persoanei (secțiunea 5). Cât timp aplicația este deblocată, sămânța este ținută în memorie blocată și păzită (oferită de biblioteca libsodium) și este ștearsă când aplicația se blochează.

### 2.2 Ce se creează din sămânță

<figure class="diagram">
<svg viewBox="0 0 810 515" role="img" aria-labelledby="keys-title">
<title id="keys-title">Fiecare cheie este creată din sămânță, iar sămânța sunt cele 24 de cuvinte de recuperare</title>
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
<text x="110" y="35" text-anchor="middle">24 de cuvinte de recuperare</text>
<text x="122" y="80" font-size="12" fill="#64748b">BIP-39: aceiași 32 de octeți</text>
<text x="110" y="125" text-anchor="middle">Sămânța (32 de octeți)</text>
<text x="122" y="170" font-size="12" fill="#64748b">HKDF, eticheta: doughnut-forge v3 x25519 secret</text>
<text x="480" y="181">Perechea X25519 (alta în v3)</text>
<text x="122" y="214" font-size="12" fill="#64748b">HKDF, eticheta: doughnut-forge v3 ed25519 seed</text>
<text x="480" y="225">Cheia de semnare Ed25519 (alta în v3)</text>
<text x="122" y="258" font-size="12" fill="#64748b">HKDF, eticheta: doughnut-forge ml-kem-768 seed</text>
<text x="480" y="269">Perechea ML-KEM-768</text>
<text x="122" y="302" font-size="12" fill="#64748b">HKDF, eticheta: doughnut-forge v3 ml-kem-1024 seed</text>
<text x="480" y="313">Perechea ML-KEM-1024 (nouă în v3)</text>
<text x="122" y="346" font-size="12" fill="#64748b">HKDF, eticheta: doughnut-forge v3 ml-dsa-87 seed</text>
<text x="480" y="357">Perechea ML-DSA-87 (nouă în v3)</text>
<text x="122" y="390" font-size="12" fill="#64748b">HKDF, eticheta: doughnut-forge contact-store v1</text>
<text x="480" y="401">Cheia depozitului de contacte</text>
<text x="122" y="434" font-size="12" fill="#64748b">HKDF, eticheta: doughnut-forge contact-store id v1</text>
<text x="480" y="445">Numele fișierului de contacte</text>
<text x="480" y="491">DID (numele public al identității)</text>
</g></svg>
</figure>

| Cheie | Cum este creată | Începând cu | Se schimbă în v3? |
|---|---|---|---|
| **Perechea de chei X25519** | HKDF-SHA256 (fără sare, sămânța, eticheta `doughnut-forge v3 x25519 secret`) la 32 de octeți, folosiți ca secret X25519 (biblioteca X25519 îl ajustează prin „clamping”, cum cere RFC 7748). Înainte de v3: sămânța însăși era secretul X25519 | **v3** | Schimbată |
| **Cheia de semnare Ed25519** | HKDF-SHA256 (fără sare, sămânța, eticheta `doughnut-forge v3 ed25519 seed`) la 32 de octeți, folosiți ca cheie secretă Ed25519 (RFC 8032). Înainte de v3: sămânța însăși era cheia secretă Ed25519 | **v3** | Schimbată |
| Perechea de chei ML-KEM-768 | HKDF-SHA256 (fără sare, sămânța, eticheta `doughnut-forge ml-kem-768 seed`) la 64 de octeți, folosiți ca sămânță FIPS 203 (d, apoi z) | prima versiune | Nu |
| DID | `did:forge:z` + base58 (alfabetul Bitcoin) al celor 1.218 octeți (0x12 0x01, cheia publică X25519, cheia publică ML-KEM-768) | prima versiune | Aceeași structură; schimbat o dată în v3, pentru că cheia lui publică X25519 este cea nouă |
| Cheia depozitului de contacte | HKDF-SHA256 (fără sare, sămânța, eticheta `doughnut-forge contact-store v1`) la 32 de octeți | 0.4.x | Nu |
| Numele fișierului depozitului de contacte | 8 octeți din HKDF-SHA256 (fără sare, sămânța, eticheta `doughnut-forge contact-store id v1`) | 0.4.x | Nu |
| **Perechea de chei ML-KEM-1024** | HKDF-SHA256 (fără sare, sămânța, eticheta `doughnut-forge v3 ml-kem-1024 seed`) la 64 de octeți, folosiți ca sămânță FIPS 203 (d, apoi z) | **v3** | Nouă |
| **Perechea de chei ML-DSA-87** | HKDF-SHA256 (fără sare, sămânța, eticheta `doughnut-forge v3 ml-dsa-87 seed`) la 32 de octeți, folosiți ca sămânță FIPS 204 (ξ) | **v3** | Nouă |

Un DID (identificator descentralizat) este numele public al identității: un șir pe care îl poate avea oricine și care numește două dintre cheile publice ale persoanei (X25519 și ML-KEM-768). O pereche de chei este o cheie privată, ținută secretă, și cheia ei publică, ce poate fi partajată.

### 2.3 Ce înseamnă asta

- **Ce rămâne.** Cheia ML-KEM-768, cheia depozitului de contacte și numele fișierului depozitului de contacte sunt, octet cu octet, cele pe care le creează fiecare versiune lansată care le are.
- **Nicio cheie pe care v3 o publică sau o folosește pentru fișiere noi nu este sămânța însăși.** Înainte de v3, sămânța însăși era secretul X25519 și cheia secretă Ed25519. În v3, fiecare cheie este creată din sămânță prin HKDF, cu o etichetă proprie. Secțiunea 8 explică de ce („O slăbiciune găsită și remediată înainte de lansare”).
- **Nimeni nu face o copie de rezervă nouă.** Noile chei X25519, Ed25519, ML-KEM-1024 și ML-DSA-87 provin din aceeași sămânță prin etichete proprii, așa că le restaurează cuvintele de recuperare pe care oamenii le au deja.
- **Etichetele noi sunt folosite o singură dată.** Fiecare etichetă nouă apare exact o dată în aplicație și diferă de oricare altă etichetă.
- **Fixate pentru totdeauna.** Cele patru etichete noi, forma de 64 de octeți a seminței ML-KEM și forma de 32 de octeți a seminței ML-DSA nu se mai pot schimba după lansarea v3, pentru că schimbarea lor ar schimba cheile fiecărei identități.
- **DID-urile și codurile de contact se schimbă o dată.** Un DID numește în continuare doar o cheie publică X25519 și cheia publică ML-KEM-768, în aceeași structură. În v3, cheia lui publică X25519 este cea nouă, creată prin HKDF, iar cheia lui ML-KEM-768 este neschimbată, așa că DID-ul fiecărei identități, și odată cu el codul ei de contact, se schimbă o dată, în v3. La prima deblocare în v3, identitatea stocată este rescrisă ca să numească noul DID (secțiunea 5.3). Cheile ML-KEM-1024 și ML-DSA-87 circulă pe cardul de contact v2 (secțiunea 6), nu în DID.
- **Fișierele vechi se deschid în continuare.** Fișierele create înainte de v3 au fost sigilate pentru vechea cheie X25519. Aplicația creează în continuare vechea cheie din sămânță (sămânța însăși, folosită ca secret X25519), doar în memorie, ca să deschidă fișierele sigilate pentru ea (fișierele create înainte de v3 și fișierele noi de la persoane care au încă vechiul card) și ca să recunoască vechiul DID, apoi renunță la ea. Nu este publicată niciodată: nu este pusă niciodată într-un DID, un card de contact, un cod de contact sau un fișier, iar aplicația refuză să creeze un card sau un cod de contact pentru vechiul DID.
- **Limita.** Un DID sau un card partajat înainte de v3 nu poate fi retras. Pentru o identitate al cărei DID vechi a fost partajat, remedierea nu elimină slăbiciunea; doar cuvinte de recuperare noi (o identitate nouă) o elimină (secțiunea 8).

<details class="checked">
<summary>Cum este controlat</summary>

Identități de test create de versiuni anterioare sunt păstrate ca fișiere înghețate, iar teste automate controlează că fiecare cheie care nu s-a schimbat este încă exact aceeași și că vechiul DID este încă recunoscut ca fiind al identității. Noile chei publice X25519 și Ed25519 și noul DID sunt comparate cu valori calculate separat, de un generator care rulează el însuși HKDF, nu prin codul aplicației. Alte teste controlează că nicio valoare publicată (DID-ul, cardul v2, cheile acoperite de codul de contact, un pachet) nu are în comun vreo secvență de 8 octeți cu sămânța, cu noile secrete sau cu vechile chei publice; că, în codul aplicației, sămânța este folosită direct drept cheie într-un singur modul, cel care deschide și recunoaște ce a fost creat înainte de v3; și simulează atacul descris în secțiunea 8: pornind de la un DID vechi, semințele candidate găsesc sămânța reală, iar pornind de la un DID nou, niciuna nu o găsește. Cele două chei post-cuantice noi sunt fixate la valori așteptate fixe. O a doua implementare, independentă, a ML-KEM și ML-DSA (folosită doar la testare, niciodată în aplicație) creează singură noile chei din aceleași semințe și trebuie să obțină chei identice. Un test citește și codul aplicației, ca să controleze că fiecare etichetă nouă este folosită exact o dată și diferă de oricare altă etichetă.

</details>

---

## 3. Algoritmii și de ce a fost ales fiecare

**Pe scurt.** Fișierele sunt încuiate cu AES-256, cel mai folosit cifru modern. Cheia fiecărui fișier este protejată de două ori, o dată cu o metodă de mult timp de încredere și o dată cu una mai nouă, proiectată să reziste viitoarelor calculatoare cuantice, iar fiecare fișier este semnat în aceleași două feluri. Parolele sunt trecute printr-o funcție care face ca fiecare încercare de ghicire să coste timp și memorie. Denumirile exacte sunt în tabelul de mai jos.

| Sarcină | Algoritm | Parametri |
|---|---|---|
| Criptarea conținutului, a metadatelor, a sloturilor de chei, a trailerului și a identității | AES-256-GCM | cheie de 256 de biți, nonce de 96 de biți, tag de 128 de biți |
| Schimbul de chei către un destinatar | X25519 + ML-KEM-1024 (ML-KEM-768 pentru contactele cunoscute printr-un card vechi) | ML-KEM-1024: categoria NIST 5 (ML-KEM-768: categoria 3); X25519 aproximativ 128 de biți clasic |
| Semnăturile pe fișiere și carduri | Ed25519 + ML-DSA-87, ambele obligatorii | categoria NIST 5 pentru ML-DSA-87 |
| De la parolă la cheie | Argon2id | 256 MiB, 3 treceri, 1 bandă (identitățile noi și fiecare identitate după prima ei deblocare în 3.0.0) |
| Derivarea cheilor și etichetarea | HKDF-SHA256 | RFC 5869 |
| Hash-uri | SHA-512 (hash-ul antetului, transcriptul conținutului), SHA-256 (în HKDF, legarea slotului, codurile de contact) | |

Categoriile de securitate NIST merg de la 1 la 5; categoria 5 este cea mai înaltă, comparabilă ca putere cu AES-256.

### 3.1 AES-256-GCM

AES-GCM este cifrul de acest tip cu cele mai multe implementări, rapid pe fiecare platformă pe care rulează aplicația, și își controlează singur rezultatul: fiecare mesaj criptat poartă un tag de 16 octeți, iar orice schimbare a octeților criptați sau a datelor suplimentare legate de ei (datele asociate) face ca decriptarea să eșueze. Cheia de 256 de biți lasă o marjă largă, inclusiv față de un calculator cuantic care rulează căutarea lui Grover, cel mai bun atac cuantic cunoscut asupra cifrurilor precum AES.

AES-GCM are două puncte slabe cunoscute, iar v3 le închide pe amândouă prin proiectare:

- **Un nonce repetat este fatal.** Un nonce este un „număr folosit o singură dată”: o valoare care nu trebuie să se repete niciodată cu aceeași cheie. În v3, fiecare cheie care folosește un nonce fix criptează exact un mesaj (fiecare slot de cheie, metadatele și trailerul); blobul identității folosește un nonce aleatoriu nou și o sare nouă la fiecare împachetare; depozitul de contacte folosește un nonce aleatoriu nou de 96 de biți la fiecare salvare, sub o singură cheie de lungă durată, unde șansa unei repetări este neglijabilă la numărul de salvări pe care îl face o persoană; iar cheia fragmentelor folosește un contor de 64 de biți care refuză să o ia de la capăt (secțiunea 4.6).
- **AES-GCM nu se angajează față de cheia sa.** Un text cifrat poate fi construit astfel încât să se decripteze cu două chei diferite. v3 stochează în antet un angajament față de cheia fișierului, în partea semnată, iar cititorul îl controlează înainte să aibă încredere în ceva decriptat (secțiunea 4.5).

### 3.2 X25519 + ML-KEM-1024 (și ML-KEM-768)

Copia cheii fișierului pentru fiecare destinatar este protejată de două schimburi de chei deodată: X25519 (Diffie-Hellman pe curbe eliptice, bine studiat și larg folosit) și ML-KEM (mecanismul de încapsulare a cheilor bazat pe latici, standardizat de NIST în FIPS 203). Cele două secrete comune sunt combinate astfel încât rezultatul să fie proiectat să rămână secret cât timp oricare dintre ele rămâne sigur (secțiunea 4.4). X25519 protejează împotriva unui defect găsit mai târziu într-un algoritm post-cuantic tânăr; ML-KEM protejează împotriva unui viitor calculator cuantic capabil să spargă X25519. Începând cu v3, acest lucru este valabil pentru că spargerea cheii X25519 a unei identități dă doar acea cheie, care este creată din sămânță prin HKDF, nu sămânța însăși. Nu este valabil pentru o identitate al cărei DID de dinainte de v3 a fost partajat sau pentru fișierele engine 1 al căror antet numește acel DID vechi: acolo, un calculator cuantic ar putea recupera sămânța și, odată cu ea, cheile ML-KEM (secțiunea 8, „O slăbiciune găsită și remediată înainte de lansare”).

v3 folosește **ML-KEM-1024** (categoria de securitate NIST 5, setul numit de suita CNSA 2.0 a NSA din SUA) pentru fiecare identitate. **ML-KEM-768** (categoria 3) rămâne în uz pentru un singur caz: trimiterea către un contact pe care aplicația îl cunoaște doar dintr-un card vechi (v1), a cărui cheie ML-KEM-1024 nu o are. Cheia ML-KEM-768 a acelui contact provine din DID-ul lui. Când contactul partajează un card v2, „Actualizează cardul de contact” înlocuiește vechiul contact cu el, păstrând numele contactului, iar fișierele trimise apoi acelui contact folosesc ML-KEM-1024. Dacă în schimb cardul este adăugat cu „Adaugă contact” ca un contact separat, vechiul contact rămâne, marcat „Card vechi: cere unul nou”, iar fișierele trimise lui folosesc în continuare acest tip de slot până când este eliminat. Un slot de acest tip are o limită proprie: este sigilat pentru cheia X25519 din vechiul DID al contactului, care este sămânța acelui contact folosită direct (secțiunea 8, „O slăbiciune găsită și remediată înainte de lansare”). Un calculator cuantic suficient de mare sau o spargere clasică a Curve25519 ar putea recupera sămânța acelui contact din vechiul DID și ar putea deschide slotul, așa că, pentru acel slot, hibridul nu oferă nicio protecție împotriva unui astfel de atacator, chiar și când expeditorul folosește v3. Actualizarea contactului cu noul lui card nu elimină acest lucru: vechiul lui DID era pe vechiul card, așa că sămânța lui, și odată cu ea noile lui chei, rămâne expusă. Doar dacă acel contact își creează o identitate nouă (cuvinte de recuperare noi) și îi partajează cardul, problema dispare pentru fișierele de mai târziu.

### 3.3 Ed25519 + ML-DSA-87

Fiecare fișier v3 și fiecare card de contact v2 poartă două semnături asupra aceluiași mesaj: Ed25519 (RFC 8032) și ML-DSA-87 (FIPS 204, categoria NIST 5, setul CNSA 2.0). ML-DSA-87 este folosit ca ML-DSA pur (interfața externă FIPS 204 cu un șir de context), nu ca HashML-DSA. Ambele trebuie să treacă; dacă oricare eșuează, fișierul sau cardul este refuzat. Prin urmare, cine vrea să contrafacă o semnătură trebuie să spargă atât o schemă clasică, cât și una post-cuantică, cu aceeași limită: pentru o identitate al cărei DID de dinainte de v3 a fost partajat, un calculator cuantic care recuperează sămânța are și ambele chei de semnare (secțiunea 8).

- Semnăturile Ed25519 sunt controlate în mod strict, care refuză semnăturile scrise într-o formă nestandard și cheile publice de ordin mic (chei slabe care pot face ca o semnătură să treacă pentru mai mult de un mesaj).
- ML-DSA-87 semnează și controlează cu un șir de context propriu pentru fiecare utilizare (`doughnut-forge v3 package`, `doughnut-forge card v2`), așa că o semnătură făcută pentru un scop nu poate fi refolosită pentru altul.

### 3.4 Semnarea ML-DSA „hedged”

ML-DSA poate semna determinist sau „hedged”, amestecând 32 de octeți aleatori noi în fiecare semnătură. v3 semnează întotdeauna „hedged”, cu octeții aleatori extrași din singura sursă de aleatorism a aplicației (secțiunea 10), niciodată din generatorul propriu al unei biblioteci. Semnarea „hedged” este varianta implicită în FIPS 204 și face mai grele atacurile prin erori provocate și prin canale laterale asupra semnării. Semnarea Ed25519 este deterministă, așa cum o definește RFC 8032.

### 3.5 Argon2id

Parola care protejează identitatea este trecută prin Argon2id (RFC 9106), varianta recomandată a Argon2, funcția mare consumatoare de memorie care a câștigat Password Hashing Competition. „Mare consumatoare de memorie” înseamnă că fiecare încercare de ghicire a parolei are nevoie de un bloc mare de memorie, ceea ce limitează cât de mult mai repede poate ghici un hardware specializat. Identitățile noi și fiecare identitate după prima ei deblocare în 3.0.0 folosesc **256 MiB de memorie, 3 treceri și 1 bandă**, cu o sare nouă de 16 octeți (o valoare aleatorie care face ca cheia fiecărei identități stocate să fie diferită, chiar și pentru aceeași parolă) și un rezultat de 32 de octeți (secțiunea 5). Setarea a fost aleasă pentru putere, nu pentru viteză, și a fost măsurată pe Mac, pe emulatorul Android, pe un Pixel 6a și pe iOS Simulator (secțiunea 9.6).

### 3.6 SHA-256, SHA-512 și HKDF

O funcție hash transformă orice intrare într-o amprentă scurtă, de lungime fixă; schimbarea oricărui octet de intrare schimbă complet amprenta.

- **HKDF-SHA256** transformă un secret în mai multe chei independente, fiecare legată de propria etichetă. v3 o folosește pentru noile chei ale identității, subcheile fișierului, angajament și cheia de împachetare a fiecărui slot.
- **SHA-512** calculează hash-ul întregului antet (`H_hdr`) și pe cel al fluxului de fragmente criptate (transcriptul `T`); semnăturile acoperă aceste două hash-uri. Rezultatul lui de 64 de octeți dă o marjă largă împotriva coliziunilor.
- **SHA-256** calculează hash-ul cheii publice ML-KEM a destinatarului și al textului cifrat, în legarea slotului, și creează codurile de contact.

### 3.7 O notă despre biblioteci

Codul post-cuantic provine din bibliotecile RustCrypto `ml-kem` și `ml-dsa`. Ambele sunt tinere: niciuna nu a ajuns la versiunea 1.0 (`ml-kem` 0.3.x, `ml-dsa` 0.1.x). Din acest motiv, ambele sunt controlate cu datele de test proprii ale NIST și în comparație cu o a doua implementare, independentă (libcrux), pe fiecare platformă de test (secțiunea 11). libcrux este folosită doar în teste și nu este livrată niciodată în aplicație.

<details class="checked">
<summary>Cum este controlat</summary>

ML-KEM-768, ML-KEM-1024 și ML-DSA-87 sunt controlate cu datele de test publicate de NIST: generarea cheilor, încapsularea și decapsularea, semnarea și controlul semnăturilor trebuie toate să dea exact răspunsurile NIST. Sunt și comparate cu libcrux, o a doua implementare, independentă: pentru 3 semințe fixe și 200 de semințe aleatorii noi, ambele trebuie să dea chei, texte cifrate, secrete comune și semnături identice, iar fiecare trebuie să accepte rezultatul celeilalte. Teste automate controlează că o semnătură Ed25519 făcută cu o cheie publică slabă (de ordin mic), pe care un control simplu ar accepta-o pentru orice mesaj, este refuzată, că o semnătură ML-DSA-87 făcută fără șirul ei de context este refuzată și că două semnături ale aceluiași mesaj diferă (pentru că semnarea este „hedged”), deși trec amândouă.

</details>

---

## 4. Formatul de fișier v3

**Pe scurt.** Un fișier v3 are patru părți: o scurtă deschidere, un antet care conține copiile încuiate ale cheii fișierului, conținutul criptat în bucăți și un bloc de încheiere cu semnăturile. Fiecare parte este legată de fiecare altă parte, așa că o bucată nu poate fi schimbată, mutată, eliminată sau împrumutată din alt fișier fără ca fișierul să fie refuzat. Antetul este umplut (padding) astfel încât să arate doar un interval aproximativ pentru câte persoane este destinat fișierul și cât de lung îi este numele. O excepție: numărul destinatarilor cunoscuți doar printr-un card vechi se vede exact (secțiunea 4.3).

Un fișier v3 (numit mai jos pachet) este un singur fișier sau, pentru o notiță, aceiași octeți sub formă de text: Base64 standard cu padding (RFC 4648), pe un rând separat, între `-----BEGIN FORGE ENCLAVE-----` și `-----END FORGE ENCLAVE-----`. Conținutul util din interior este reprezentat de octeții bruți ai fișierului, de un dosar împachetat ca arhivă tar sau de textul UTF-8 al unei notițe (secțiunea 4.6). Păstrează marcajul `VLT2` (cei patru octeți care marchează tipul fișierului) și extensia `.vlt2`, așa că înregistrările tipului de fișier pe fiecare platformă rămân cum sunt, și indică „engine 3” în preambul.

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

Numerele întregi sunt little-endian, dacă nu sunt marcate BE (big-endian). `||` înseamnă alăturate (concatenare).

### 4.1 Partea A: preambulul (12 octeți)

| Poziție | Dimensiune | Câmp | Valoare |
|---|---|---|---|
| 0 | 4 | magic | `VLT2` |
| 4 | 2 | engine | 3 |
| 6 | 2 | suite | 1 |
| 8 | 4 | header_len | lungimea Părții B, cel mult 10 MiB |

**Suita 1** înseamnă: sloturi de chei X25519 + ML-KEM-1024 (kind 2) sau X25519 + ML-KEM-768 (kind 1), AES-256-GCM, HKDF-SHA256, un hash SHA-512 al antetului și un transcript SHA-512, plus semnături Ed25519 + ML-DSA-87. Cititorul acceptă doar suitele pe care le cunoaște (astăzi, suita 1) și raportează orice altă suită ca „Creat cu o versiune mai nouă”, înainte să încerce vreo cheie. O suită ulterioară (de exemplu, un schimb de chei de rezervă) poate fi adăugată fără o altă versiune de engine.

### 4.2 Partea B: antetul

| Dimensiune | Câmp | Note |
|---|---|---|
| 32 | file_salt | aleatorie, nouă; sarea pentru fiecare HKDF de mai jos |
| 2 | slot_count | un număr umplut (secțiunea 4.3), de la 4 la 1.024 |
| slot_count × 1.169 sau 1.649 | slots | amestecate; vezi 4.4 |
| 32 | commitment | HKDF(cheia pachetului, file_salt, `doughnut-forge v3 commit`) |
| 4 | meta_len | lungimea meta_ct (metadatele umplute + tagul de 16 octeți) |
| meta_len | meta_ct | AES-256-GCM(K_meta, nonce din 12 octeți zero, metadatele umplute): text cifrat \|\| tag de 16 octeți |

Metadatele sunt sigilate având drept date asociate întreaga Parte A și Partea B până la angajament inclusiv, așa că o sare, un slot, un număr de sloturi sau un angajament schimbat face ca metadatele să nu se mai deschidă.

Metadatele înseși sunt un mic obiect JSON UTF-8 cu aceste câmpuri:

| Câmp | Valoare |
|---|---|
| `real_name` | numele original (șir) |
| `original_extension` | extensia lui (șir) sau `null` |
| `mime_type` | un tip media fix (șir): `application/octet-stream` pentru un fișier, `application/x-tar` pentru un dosar, `text/plain` pentru o notiță |
| `lucide_icon` | numele unei pictograme (șir) |
| `payload_type` | `"text"` (notiță), `"file"` sau `"directory"` (dosar) |

Cititorul cere aceste câmpuri (`original_extension` poate fi `null` sau poate lipsi) și ignoră orice alte câmpuri; ordinea cheilor și spațiile albe nu contează. Nu există un ID stocat: ID-ul de progres pe care îl folosește aplicația în timpul lucrului este o valoare aleatorie separată, păstrată doar în memorie.

### 4.3 Umplerea: numărul de sloturi și metadatele

Fără umplere (padding), antetul ar arăta câte persoane pot deschide un pachet și cât de lung este, aproximativ, numele fișierului. v3 le ascunde pe amândouă în spatele unor trepte fixe.

**Numărul de sloturi.** Numărul de sloturi este rotunjit în sus la 4, 8, 16, 32 sau 64, apoi la următorul multiplu de 64, cel mult 1.024. Sloturile suplimentare sunt false (dummy): sloturi kind 2 sigilate de același cod pentru o pereche de chei ML-KEM-1024 și X25519 de unică folosință, creată din aleatorism nou, fiecare împachetând 32 de octeți aleatori. Au aceeași dimensiune ca sloturile kind 2 reale și sunt proiectate să arate ca ele. Apoi cel care scrie amestecă sloturile, reale și false, cu un amestec Fisher-Yates care respinge extragerile ce l-ar face părtinitor, așa că fiecare ordine este la fel de probabilă și poziția unui slot nu spune nimic. Cititorul încearcă sloturile pe rând, până când unul se deschide; un slot fals nu se deschide niciodată. Cititorul refuză un număr de sloturi care nu este unul dintre numerele umplute.

**Metadatele.** JSON-ul metadatelor este urmat de un octet 0x80 și de octeți zero, până la cea mai mică dintre valorile 512, 1.024, 2.048, ... octeți în care încape (cel mult 8 MiB). Cititorul refuză orice altă umplere.

Ce nu ascunde umplerea: octetul de tip al slotului este în clar, iar sloturile false sunt întotdeauna kind 2, așa că numărul de sloturi kind 1 arată exact câți destinatari sunt cunoscuți doar printr-un card vechi (nu și cine sunt). Vezi secțiunea 8.3.

### 4.4 Sloturile de chei

Fiecare destinatar, și expeditorul, primește un slot care conține cheia pachetului (numită și DEK, cheia de criptare a datelor: 32 de octeți aleatori) împachetată pentru el. O persoană trecută de două ori primește un singur slot.

| Dimensiune | Câmp |
|---|---|
| 1 | kind: 1 = X25519 + ML-KEM-768; 2 = X25519 + ML-KEM-1024 |
| 32 | cheie publică X25519 efemeră (nouă pentru fiecare slot) |
| 1.088 (kind 1) sau 1.568 (kind 2) | text cifrat ML-KEM |
| 48 | cheia pachetului împachetată: 32 de octeți + tag de 16 octeți |

Un slot are 1.169 de octeți (kind 1) sau 1.649 de octeți (kind 2). Slotul propriu al expeditorului este întotdeauna kind 2. Kind 1 este folosit doar pentru un contact pe care aplicația îl cunoaște doar dintr-un card vechi (v1) și este sigilat pentru cheile X25519 și ML-KEM-768 din vechiul DID al acelui contact; împotriva unui calculator cuantic sau a unei spargeri clasice a Curve25519, din partea cuiva care are acel DID vechi, nu oferă nicio protecție (secțiunea 3.2). „Efemeră” înseamnă creată nouă pentru această singură utilizare și apoi aruncată.

**Combinatorul.** Pentru fiecare slot:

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

`kind` este un singur octet atât în info, cât și în AAD. `"VLT2" || engine || suite` din AAD sunt aceiași 8 octeți cu care începe preambulul (secțiunea 4.1).

- Proiectarea este inspirată de X-Wing și de combinatorul hibrid generic al IETF, fără să fie vreunul dintre ele (combinatorul propriu este HKDF-SHA256, așa că demonstrațiile lor nu se transferă direct): cheia de împachetare depinde de ambele secrete comune și este legată de ambele chei publice X25519, de cheia publică ML-KEM și de textul ei cifrat, așa că este proiectată să rămână secretă dacă fie X25519, fie ML-KEM rămâne sigur.
- Un rezultat X25519 format numai din zerouri (de ordin mic) este refuzat, la sigilare și la deschidere.
- Cheia publică ML-KEM a destinatarului trebuie să treacă de controlul de intrare din FIPS 203 înainte ca ceva să fie sigilat pentru ea.
- Un nonce fix, format din zerouri, este sigur aici, pentru că fiecare cheie de împachetare criptează exact un mesaj.
- Sarea fișierului din HKDF și din datele asociate leagă slotul de acest pachet: un slot copiat în alt pachet nu se deschide.

### 4.5 Cheile pachetului și angajamentul cheii

Cheia pachetului însăși nu criptează niciodată nimic. Din ea se creează patru valori, fiecare cu HKDF-SHA256 (salt = file_salt, intrare = cheia pachetului) și cu propria etichetă:

| Etichetă | Dimensiune | Utilizare |
|---|---|---|
| `doughnut-forge v3 commit` | 32 | angajamentul cheii, stocat în antet |
| `doughnut-forge v3 meta` | 32 | K_meta: sigilează metadatele (un singur mesaj, nonce zero) |
| `doughnut-forge v3 chunk` | 32 | K_chunk: sigilează fiecare fragment (nonce-uri cu contor) |
| `doughnut-forge v3 trailer` | 32 | K_trailer: sigilează blocul semnatarului (un singur mesaj, nonce zero) |

**De ce un angajament.** Altfel, un expeditor ar putea construi un singur pachet ale cărui sloturi dau destinatarilor diferiți chei de pachet diferite, astfel încât fiecare să vadă alt conținut sub aceleași semnături. Cititorul compară angajamentul stocat cu cel pe care îl calculează din cheia pe care a deschis-o, în timp constant (durează la fel de mult oricare ar fi octeții, așa că durata nu dezvăluie nimic), înainte să deschidă orice altceva; o nepotrivire face ca pachetul să fie refuzat. Angajamentul se află în antetul trecut prin hash și semnat.

În afară de copiile încuiate ale cheii pachetului din sloturile de chei, angajamentul este singura valoare din antet calculată direct din cheia pachetului. Poate fi stocat în siguranță: HKDF este într-un singur sens, eticheta lui îl ține separat de fiecare cheie creată din aceeași cheie de pachet, iar cheia pachetului este nouă pentru fiecare pachet. Un test controlează că octeții stocați nu au în comun nicio secvență de 8 octeți cu cheia pachetului sau cu vreuna dintre cele trei subchei create din ea (secțiunea 11.6).

### 4.6 Partea C: fragmentele

Conținutul util este format din octeții bruți ai unui fișier; dintr-un dosar împachetat ca arhivă tar (format GNU), cu calea relativă, dimensiunea, ora ultimei modificări și permisiunile fiecărui fișier, iar pe Mac, iPhone, iPad și Android și cu ID-urile numerice de utilizator și de grup (zero pe Windows); sau din textul UTF-8 al unei notițe. Este comprimat cu Zstandard (cititorul acceptă orice flux Zstandard valid; cel care scrie folosește nivelul −3, cu mai multe fire de execuție), apoi tăiat în fragmente de cel mult 1 MiB. Comprimarea vine înaintea criptării, pentru că datele criptate arată aleatoriu și nu mai pot fi comprimate după aceea; ce înseamnă asta pentru dimensiunea pe care o vede un observator este explicat în avertismentul despre metadate din secțiunea 8.2.

| Dimensiune | Câmp |
|---|---|
| 1 | flag: 0x01 = urmează altele, 0x02 = final |
| 4 | len: lungimea textului cifrat, cel mult 1 MiB |
| len | text cifrat |
| 16 | tag GCM |

```
H_hdr   = SHA-512(Part A || Part B)
nonce_i = 4 zero bytes || i (u64 BE)
AAD_i   = H_hdr || i (u64 BE) || flag || len (u32, as on the wire)
T       = SHA-512 over every chunk's bytes (flag || len || ciphertext || tag), in order
```

`i` numără de la 0. `chunk_count` (secțiunea 4.7) este numărul de fragmente, inclusiv cel final. Cel care scrie umple fiecare fragment, în afară de ultimul, cu exact 1 MiB de date comprimate; ultimul conține restul și poate fi gol (când datele comprimate sunt un multiplu exact de 1 MiB). Cititorul acceptă orice lungime de până la 1 MiB.

- Indicele fragmentului, marcajul final și lungimea sunt toate incluse în controlul fiecărui fragment, iar fiecare fragment este legat de antetul exact. Un fragment reordonat, un fragment marcat greșit ca final, o lungime schimbată sau un fragment mutat din alt pachet nu se deschide.
- Indicele este un contor de 64 de biți cu incrementare controlată: refuză să o ia de la capăt, în loc să refolosească un nonce.
- Ultimul fragment poartă întotdeauna marcajul final (poate fi gol). Cititorul refuză orice altă valoare a marcajului, un fragment după cel final, o lungime de peste 1 MiB (înainte să o citească) și un pachet care se termină înaintea fragmentului său final. Prin urmare, un pachet tăiat la orice graniță dintre fragmente este refuzat.

### 4.7 Partea D: trailerul și semnăturile (7.331 de octeți)

```
M        = "doughnut-forge v3 package" || 0x00 || H_hdr || T || chunk_count (u64 BE)
ed_sig   = Ed25519.Sign(sender's Ed25519 key, M)
dsa_sig  = ML-DSA-87.Sign(sender's ML-DSA-87 key, M, context "doughnut-forge v3 package", hedged)
block    = Ed25519 public key (32) || ML-DSA-87 public key (2,592)
           || ed_sig (64) || dsa_sig (4,627)                                  = 7,315 bytes
trailer  = AES-256-GCM(K_trailer, 12 zero bytes, block,
                       AAD = H_hdr || T || chunk_count (u64 BE))              = 7,331 bytes
```

- **Semnăturile acoperă conținutul.** M include hash-ul antetului (deci fiecare slot, angajamentul și metadatele sigilate), transcriptul fiecărui fragment și numărul de fragmente. Fiecare destinatar cunoaște cheia pachetului, așa că un destinatar ar putea reconstrui fragmentele; dar fără cheile private ale expeditorului nu poate face semnături care să treacă. (În engine 2, semnătura acoperea doar antetul.)
- **Ambele semnături trebuie să treacă.** Ed25519 este controlat în mod strict; ML-DSA-87, cu contextul său.
- **Doar destinatarii văd cine a semnat.** Blocul semnatarului este sigilat cu o cheie creată din cheia pachetului, așa că cheile publice ale expeditorului sunt ascunse de oricine nu poate deschide pachetul.
- **Nimic nu poate urma după trailer.** Orice octet de după el face ca pachetul să fie refuzat.

### 4.8 Ordinea controalelor la citire

<figure class="diagram">
<svg viewBox="0 0 900 586" role="img" aria-labelledby="reader-title">
<title id="reader-title">Ordinea în care aplicația controlează un fișier v3 înainte să păstreze ceva din el</title>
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
<text x="200" y="37">1. Citește marcajul magic și engine-ul</text>
<text x="200" y="95">2. Suită cunoscută? Antet de cel mult 10 MiB?</text>
<text x="200" y="145">3. Împarte antetul exact: număr de sloturi umplut, lungimi exacte,</text>
<text x="200" y="161">metadatele se termină la header_len</text>
<text x="200" y="211">4. Încearcă sloturile cu identitatea persoanei până se deschide unul</text>
<text x="200" y="269">5. Controlează angajamentul cheii, în timp constant</text>
<text x="200" y="327">6. Creează subcheile; deschide metadatele; controlează umplerea</text>
<text x="200" y="385">7. Deschide fragmentele într-un rezultat temporar, încă fără nume final</text>
<text x="200" y="435">8. Cere fragmentul final, trailerul de 7.331 de octeți,</text>
<text x="200" y="451">apoi sfârșitul fișierului</text>
<text x="200" y="501">9. Deschide trailerul; ambele semnături trebuie să treacă</text>
<text x="200" y="559">10. Abia acum numește rezultatul, apoi decide cum afișează expeditorul</text>
<text x="10" y="62" font-size="12" fill="#64748b">suită necunoscută</text>
<text x="20" y="87">Creat cu o</text>
<text x="20" y="103">versiune mai nouă</text>
<text x="10" y="178" font-size="12" fill="#64748b">niciun slot nu se deschide</text>
<text x="20" y="203">Fișierul nu a</text>
<text x="20" y="219">putut fi deschis</text>
<text x="720" y="270" font-size="12" fill="#64748b">orice eșec</text>
<text x="730" y="302">Refuzat: rezultatul</text>
<text x="730" y="320">temporar eliminat,</text>
<text x="730" y="338">nimic păstrat</text>
</g></svg>
</figure>

1. Citește marcajul magic și engine-ul; predă engine 3 cititorului v3.
2. Controlează că suita este cunoscută (altfel „Creat cu o versiune mai nouă”) și că header_len are cel mult 10 MiB.
3. Citește întregul antet și îl împarte exact: numărul de sloturi trebuie să fie un număr umplut; tipul fiecărui slot trebuie să fie 1 sau 2, iar lungimea lui exactă; metadatele sigilate trebuie să se termine exact la header_len.
4. Încearcă sloturile pe rând cu identitatea persoanei, întâi cu cheia ei X25519 din v3, apoi cu cheia ei de dinainte de v3 (doar în memorie), oprindu-se la primul care se deschide. Acel slot dă cheia pachetului; dacă niciunul nu se deschide, pachetul este refuzat („Fișierul nu a putut fi deschis”).
5. Controlează angajamentul cheii, în timp constant. O nepotrivire face ca pachetul să fie refuzat.
6. Creează subcheile. Deschide metadatele cu datele lor asociate; controlează exact umplerea lor.
7. Parcurge fragmentele ca flux, controlând marcajul, lungimea și tagul fiecăruia, și le scrie într-un fișier sau dosar **temporar**: pe Mac și Windows, unul numit `.forge-partial-…` în dosarul de destinație (ascuns pe Mac prin punctul de la început; vizibil în Windows Explorer în timpul deschiderii), iar pe iPhone, iPad și Android, unul aflat în interiorul dosarului privat al aplicației, pe care aplicația nu îl arată și nu îl numește. O notiță este deschisă în schimb în memorie.
8. După conținutul util, citește și controlează eventualele fragmente rămase; cere fragmentul final; citește trailerul de 7.331 de octeți; cere sfârșitul fișierului.
9. Deschide trailerul și controlează ambele semnături.
10. Abia acum dă rezultatului numele lui (sau întoarce textul notiței), apoi decide cum afișează expeditorul (secțiunea 7).

Orice eșec la orice pas elimină rezultatul temporar; nu se păstrează nimic. O excepție, aleasă intenționat, este un dosar a cărui deschidere persoana o oprește la jumătatea drumului (secțiunea 7.4). Închiderea normală a aplicației pe Mac sau Windows în timp ce se deschide un fișier elimină și ea rezultatul temporar. Pe iPhone, iPad și Android, închiderea aplicației din comutatorul de aplicații sau oprirea ei de către sistem în fundal o încheie imediat; rezultatul temporar rămâne atunci în dosarul privat al aplicației până la următoarea pornire a aplicației, când dosarul este golit.

Pe Mac și Windows, dacă aplicația însăși este oprită în timpul deschiderii (o cădere sau o închidere forțată), un fișier sau dosar temporar numit `.forge-partial-…` (ascuns pe Mac, vizibil pe Windows) poate rămâne în dosarul de destinație, conținând partea deja decriptată, înainte ca semnăturile să fi fost controlate. Înainte să creeze rezultatul temporar, aplicația salvează o mică înregistrare despre el în dosarul de date propriu al aplicației: dosarul de destinație, numele temporar, dacă este fișier sau dosar și, pe Mac, accesul pe care sistemul l-a acordat la acel dosar. Înregistrarea nu conține niciun secret și nici numele a ceea ce se deschide; dacă nu poate fi salvată, nu se deschide nimic. Când lucrarea se încheie în orice fel sau aplicația se închide normal, înregistrarea dispare odată cu rezultatul temporar. La următoarea pornire, aplicația, în fundal și fără să fie nevoie ca identitatea să fie deblocată, elimină fiecare rezultat temporar înregistrat de o rulare anterioară care s-a încheiat, apoi înregistrarea lui; lucrările noi se înregistrează doar în dosarul propriei rulări, așa că această curățare nu le atinge niciodată. Elimină doar ce numește o înregistrare, în interiorul dosarului înregistrat, niciodată printr-o legătură; un element `.forge-partial-…` fără înregistrare (de exemplu, unul lăsat de o versiune mai veche) este lăsat în pace. Dacă dosarul nu poate fi accesat (o unitate scoasă, acces refuzat) sau elementul nu poate fi eliminat, înregistrarea este păstrată și se încearcă din nou la fiecare pornire, iar pe Mac și Windows persoanei i se spune în ce dosar se află elementul, după o deblocare, odată ce s-a terminat curățarea de la pornire, la fiecare pornire până când elementul dispare; acest mesaj nu poate fi dezactivat. Criptarea își înregistrează rezultatul temporar în același fel; acel rezultat conține doar octeți criptați, așa că este eliminat, sau se încearcă din nou la următoarea pornire, fără niciun mesaj, și nu este afișat niciodată. Pe iPhone, iPad și Android, rezultatul temporar se află în dosarul privat al aplicației, pe care aplicația îl golește la fiecare pornire.

Un pachet se poate decomprima la mult mai mult decât propria dimensiune, așa că deschiderea urmărește dispozitivul însuși, nu pachetul. Pe măsură ce scrie un fișier și înaintea fiecărui fișier dintr-un dosar (socotit la dimensiunea lui completă, cel puțin un bloc de disc), aplicația controlează spațiul liber acolo unde scrie; se oprește cu „Spațiu insuficient” înainte să rămână mai puțin de 500 MiB sau 5% din volum, oricare este mai mic, și elimină tot ce a scris pentru acel pachet. O notiță este deschisă în memorie: în noul format, trailerul ei și ambele semnături sunt controlate înainte ca vreo parte din ea să fie decomprimată, iar în fiecare format aplicația controlează memoria liberă pe măsură ce notița decomprimată crește și se oprește cu „Memorie insuficientă” înainte ca notița, împreună cu copia afișată pe ecran, să lase mai puțin de 256 MiB (pe iPhone și iPad, din memoria pe care iOS i-o permite aplicației); memoria din care a crescut notița este ștearsă. Spațiul liber este citit din nou după cel mult 64 MiB scriși, așa că marja se menține cu o abatere de aproximativ atât, și nu acoperă o altă aplicație care umple discul în același moment; pe un dispozitiv care nu poate raporta spațiul sau memoria liberă, nu se refuză nimic. Aceste marje sunt aceleași pentru fiecare pachet și depind doar de dispozitiv: nu există nicio limită pentru dimensiunea unui fișier, a unui dosar sau a unei notițe, iar unul de orice dimensiune se deschide pe un dispozitiv care are loc pentru el.

<details class="checked">
<summary>Cum este controlat</summary>

Teste automate controlează structura unui pachet, octet cu octet, față de această descriere și controlează regulile de umplere, sloturile false și amestecarea (în 60.000 de amestecări a trei elemente, fiecare dintre cele șase ordini posibile trebuie să apară de un număr de ori egal, cu o marjă îngustă). Două pachete sigilate din același fișier nu trebuie să aibă nimic în comun în afară de structură.

Alte teste automate deteriorează intenționat pachete și cer ca fiecare pachet deteriorat să fie refuzat, fără să se păstreze nimic: taie pachete la fiecare graniță dintre fragmente, în interiorul unui fragment, la trailer și cu un octet mai devreme; adaugă un octet după sfârșit; încearcă fiecare altă valoare a marcajului fiecărui fragment; schimbă câte un octet în sare, în fiecare slot, în angajament, în metadate, în lungimea, conținutul și tagul fiecărui fragment și în trailer; reordonează fragmente; mută un fragment sau un slot din alt pachet; dau o suită necunoscută și lungimi construite intenționat; și folosesc un număr de sloturi care nu este un număr umplut. Mai amestecă o a doua cheie (un pachet construit astfel încât sloturi diferite să dea chei diferite), îl lasă pe un destinatar să reconstruiască conținutul sub semnăturile expeditorului și fabrică o cheie X25519 slabă. Fiecare astfel de pachet este refuzat. Contorul care refuză să o ia de la capăt și refuzarea unui fragment prea lung înainte să fie citit au fiecare teste proprii, iar un test citește codul aplicației ca să controleze că angajamentul este comparat cu o funcție de bibliotecă în timp constant și niciodată cu o comparație obișnuită.

</details>

---

## 5. Protecția identității: blobul de identitate v2

**Pe scurt.** Pe dispozitiv, secretul identității este stocat doar în formă criptată, încuiat sub o cheie creată din parola persoanei. v3 face fiecare încercare de ghicire a parolei mult mai costisitoare și stochează aceste setări împreună cu identitatea, ca să poată fi crescute din nou mai târziu. Identitățile existente sunt actualizate la următoarea deblocare, fără niciun pas nou.

Identitatea este stocată în fișierul de setări al aplicației (`.forge-settings.dat`) ca blob: sămânța sigilată cu AES-256-GCM sub o cheie creată din parola persoanei. DID-ul și numele afișat stau lângă el, în clar. Nicio cheie privată și nicio parolă nu sunt stocate în clar.

### 5.1 Versiunea 1 (fiecare versiune anterioară)

Argon2id, 19 MiB (19.456 KiB), 2 treceri, 1 bandă; o sare aleatorie de 16 octeți; un nonce aleatoriu de 12 octeți; fără date asociate. Setările sunt fixate în cod și nu sunt stocate în blob, așa că nu ar fi putut fi crescute niciodată.

### 5.2 Versiunea 2 (v3)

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

- Identitatea este stocată sub cheia `master_identity` din `.forge-settings.dat`, ca obiect JSON cu `did`, numele afișat (`alias`) și `vault` (blobul de mai sus), unul lângă altul. DID-ul legat în AAD este acel șir `did` stocat, în UTF-8.
- `salt` reprezintă cei 16 octeți în Base64 standard fără padding (forma PHC „B64”); Argon2 primește cei 16 octeți decodați. `nonce` și `ciphertext` sunt tablouri JSON de numere, câte unul pentru fiecare octet. Versiunea 1 folosește aceleași forme de câmp, fără `v` și `kdf`.

| Setare | Versiunea 1 | Versiunea 2 (noua valoare implicită) |
|---|---|---|
| Memorie | 19 MiB | 256 MiB |
| Treceri | 2 | 3 |
| Benzi | 1 | 1 |
| Sare | 16 octeți, aleatorie | 16 octeți, aleatorie, nouă la fiecare împachetare |
| Legat de | nimic | versiune, setările Argon2, DID |

- **Setările circulă împreună cu blobul.** Cititorul folosește întotdeauna setările proprii ale blobului, așa că valoarea implicită poate fi crescută mai târziu pentru bloburile noi fără o altă versiune.
- **Limite.** Cititorul acceptă doar Argon2id versiunea 0x13 (19, cum este stocat în `ver`) cu 64 până la 512 MiB de memorie, 3 până la 10 treceri și 1 până la 8 benzi și controlează acest lucru înainte să facă vreo muncă. Un fișier de setări construit intenționat nu poate nici să coboare costul sub 64 MiB și 3 treceri (cea mai mică dintre cele două setări recomandate de RFC 9106, care indică și 4 benzi; aplicația folosește 1), nici să îl ridice peste 512 MiB și 10 treceri; la capătul de sus al acestui interval, un telefon lent sau cu puțină memorie poate avea nevoie de multe secunde sau poate rămâne fără memorie.
- **Legat de identitatea lui.** Datele asociate leagă blobul de versiunea lui, de setările lui și de DID-ul lui, așa că un blob mutat la altă identitate sau ale cărui setări au fost coborâte nu se mai deschide.
- **Versiunile mai noi sunt numite.** Un blob cu o versiune mai nouă decât 2 este raportat ca fiind creat de o versiune mai nouă; un blob fără versiune este versiunea 1.

### 5.3 Actualizare la următoarea deblocare, fără niciun pas nou

1. Persoana deblochează ca de obicei, cu parola sau cu amprenta, fața, Face ID ori Touch ID, acolo unde sunt oferite (acestea întorc aceeași parolă din stocarea protejată a platformei; acea stocare nu se schimbă).
2. Nucleul Rust citește singur identitatea stocată din fișierul de setări; ignoră orice trimit ecranele.
3. La fiecare deblocare, nucleul controlează DID-ul stocat față de sămânță. Dacă blobul este versiunea 1 sau DID-ul stocat nu este DID-ul v3 al seminței (DID-ul ei de dinainte de v3, secțiunea 2.3; sau un DID pe care sămânța nu îl creează, ca într-un fișier editat sau deteriorat), nucleul îl împachetează din nou ca versiunea 2, legat de DID-ul v3 al seminței, cu o sare și un nonce noi, deschide noul blob în memorie și controlează că dă aceeași sămânță (în timp constant). DID-ul stocat este înlocuit cu DID-ul v3 în aceeași salvare; un DID nu este luat niciodată din fișier.
4. Abia atunci noul blob este salvat, printr-o înlocuire atomică a fișierului de setări (noul fișier îl înlocuiește complet pe cel vechi sau nu se schimbă nimic), sub blocarea setărilor, și doar dacă identitatea stocată este încă cea care a fost deschisă.
5. Dacă ceva eșuează, blobul stocat rămâne cum era, iar deblocarea reușește totuși, cu DID-ul v3 pe ecran; următoarea deblocare încearcă din nou.

Crearea unei identități, restaurarea ei din cuvintele de recuperare și resetarea parolei produc un blob versiunea 2, pe care nucleul îl salvează singur; ecranele nu trimit niciodată o identitate spre salvare.

Costul unic este de două rulări Argon2 suplimentare în timpul acelei prime deblocări.

### 5.4 Ce schimbă și ce nu schimbă acest lucru

- Un blob versiunea 1 rămâne pe dispozitiv până la prima deblocare a identității în noua versiune.
- Pe Mac, iPhone și iPad, fișierul de setări este marcat ca să fie lăsat în afara copiilor de rezervă ale dispozitivului, iar Android nu permite nicio copie de rezervă a aplicației. O copie a fișierului de setări făcută pe alte căi înainte de actualizare conține încă blobul versiunea 1.
- Argon2id crește costul fiecărei încercări de ghicire; nu poate salva o parolă slabă. Oricine are fișierul de setări poate ghici parole offline.

<details class="checked">
<summary>Cum este controlat</summary>

Teste automate deblochează o identitate versiunea 1 și controlează că este salvată ca versiunea 2; fac intenționat ca actualizarea să eșueze și controlează că identitatea versiunea 1 rămâne și că deblocarea reușește totuși; controlează că salvarea este o înlocuire atomică; și schimbă identitatea stocată între deblocare și salvare, apoi controlează că nu se suprascrie nimic. Fișierele de setări cu setări Argon2 sub prag sau peste plafon sunt refuzate înainte să se facă vreo muncă, iar un blob ale cărui setări au fost coborâte nu se deschide. Fiecare împachetare extrage o sare și un nonce noi. Setările versiunii 1 sunt fixate, iar o identitate versiunea 1 înghețată, dintr-o versiune lansată, se deblochează în continuare. Pe Mac, iPhone și iPad, teste controlează că fișierul de setări este marcat ca să fie lăsat în afara copiilor de rezervă după prima stocare, după o resetare a parolei și după ce este golit. Alte teste stochează o identitate versiunea 1 sub un DID pe care sămânța ei nu îl creează și controlează că deblocarea o rescrie ca versiunea 2 sub DID-ul propriu al seminței, că o identitate versiunea 2 aflată deja sub propriul DID este lăsată neatinsă și că o identitate versiunea 2 stocată sub alt DID nu se deblochează.

</details>

---

## 6. Carduri de contact și coduri de contact

**Pe scurt.** Un card de contact este un fișier mic pe care o persoană îl partajează ca alții să îi poată trimite fișiere. Noul card poartă noile chei post-cuantice și este semnat de două ori. Codul de contact, 16 caractere de comparat față în față sau la telefon, acoperă acum, pe lângă identitatea persoanei, și cheile ei de semnare, așa că codul fiecăruia se schimbă o dată.

Un card de contact este un fișier mic (`.vltc2`). Este semnat, dar nu criptat: conține doar un nume afișat și chei publice. Un card v1 este ce aplicația numește card vechi; un card v2 este un card nou.

### 6.1 Cardul v1 și codul de contact v1 (versiunile anterioare)

```
"VLTC" || 0x01 || name length (u16 BE) || name || DID length (u16 BE) || DID
       || Ed25519 public key (32) || Ed25519 signature (64)
```

Semnătura acoperă fiecare octet dinaintea ei, fără etichetă, și este controlată cu controlul Ed25519 simplu (nu cu cel strict).

Codul de contact v1 este `SHA-256("doughnut-forge contact-code v1" || DID)`, primii 10 octeți (80 de biți), scriși ca 16 caractere Crockford base32 în patru grupuri de câte patru (fără I, L, O sau U, ca să nu existe două caractere ușor de confundat).

**Limita lui.** Codul v1 acoperă doar DID-ul, nu și cheia de semnare. Cineva ar putea face un card cu DID-ul altei persoane și cu propria cheie de semnare, iar cardul ar arăta același cod. În v3, cheia de semnare a unui card v1 nu face niciodată pe nimeni expeditor numit (secțiunea 7).

### 6.2 Cardul v2

| Dimensiune | Câmp |
|---|---|
| 4 | `VLTC` |
| 1 | versiunea 0x02 |
| 2 | suite (BE) = 1 |
| 2 + n | lungimea numelui (BE) și numele UTF-8 |
| 2 + n | lungimea DID-ului (BE) și DID-ul |
| 32 | cheia publică Ed25519 |
| 2.592 | cheia publică ML-DSA-87 |
| 1.568 | cheia publică ML-KEM-1024 |
| 64 | semnătura Ed25519 |
| 4.627 | semnătura ML-DSA-87 |

Un card v2 are aproximativ 10,6 KB.

- Ambele semnături acoperă `"doughnut-forge contact card v2" || 0x00 ||` fiecare octet de la marcajul magic până la sfârșitul cheii ML-KEM-1024. Ed25519 este controlat în mod strict; ML-DSA-87 folosește contextul `doughnut-forge card v2` și semnarea „hedged”. Ambele trebuie să treacă.
- Citirea unui card refuză: orice altceva decât versiunea 2, suita 1; un card tăiat sau octeți după el; eșecul oricăreia dintre semnături; un DID care nu poate fi interpretat; o cheie ML-KEM-1024 care nu trece de controlul de intrare din FIPS 203.
- Cheia ML-KEM-1024 este acoperită de semnături: o cheie schimbată le face să eșueze.
- Aplicația creează un card v2 doar pentru identitatea proprie a persoanei, semnat cu propriile ei două chei de semnare. Un card pe care îl creează pentru DID-ul oricui altcuiva rămâne v1.

**Ce arată un card v2 valid.** Că cardul este întreg și a fost semnat de cele două chei de semnare pe care le conține. Nu arată al cui este cardul: DID-ul nu acoperă cheile de semnare, așa că și un card cu DID-ul unei persoane și cheile altei persoane poate fi valid. Pentru asta există codul de contact.

### 6.3 Codul de contact v2

```
SHA-256("doughnut-forge contact-code v2" || DID length (u16 BE) || DID
        || Ed25519 public key || ML-DSA-87 public key)
first 10 bytes, as 16 Crockford base32 characters
```

Pentru ambele versiuni de cod, primii 80 de biți ai rezumatului sunt citiți big-endian și împărțiți în 16 grupuri de câte 5 biți, începând cu cel mai semnificativ; fiecare grup alege un caracter din `0123456789ABCDEFGHJKMNPQRSTVWXYZ`. Codul este afișat ca patru grupuri de câte patru caractere, separate prin spații.

Codul v2 acoperă DID-ul și ambele chei de semnare. Un card cu DID-ul cuiva, dar cu cheile altei persoane arată un cod diferit. Ca să faci un card diferit care arată același cod, trebuie să găsești o a doua intrare pentru un SHA-256 scurtat la 80 de biți, cu un efort de aproximativ 2^80 operații pentru un calculator clasic. O căutare cuantică ar coborî efortul la aproximativ 2^40, așa că deocamdată codul este un ajutor pentru compararea cardurilor, nu o dovadă puternică împotriva unui astfel de atacator. Cheia ML-KEM-1024 nu este în cod; este legată de card prin cele două semnături, ale căror chei sunt acoperite de cod.

Codul este util doar când două persoane îl compară pe un canal în care au încredere (față în față sau la un telefon în care își recunosc vocile). Aplicația îl arată; nu îl poate compara în locul lor.

### 6.4 În aplicație

- Importul unui card v2 îl controlează ca mai sus și stochează noile chei ca câmpuri opționale în depozitul de contacte criptat; formatul fișierului depozitului de contacte nu se schimbă.
- Ecranul Identitate al persoanei arată doar codul v2. Un contact cunoscut doar printr-un card vechi își arată codul vechi cu „Card vechi: cere unul nou”.
- Un card nou cu DID-ul unui contact, ale cărui chei diferă de cheile deja stocate pentru acel contact, este refuzat, ca în versiunile anterioare. Un contact cunoscut printr-un card nou nu este niciodată readus la un card vechi, indiferent pe ce cale sosește un card.
- Cardul 3.0.0 al unui contact are un DID nou. Fereastra „Actualizează cardul de contact”, deschisă din eticheta „Card vechi: cere unul nou” a unui contact cunoscut doar printr-un card vechi, primește un card nou și înlocuiește contactul cu el, păstrând numele contactului și locul lui în listă. Nu poate ști al cui este cardul, așa că fereastra arată apoi codul de contact al noului card, cu cele două rânduri pentru comparare, ca atunci când este adăugat un card. Dacă noul card are chiar DID-ul contactului, fereastra adaugă în schimb cheile cardului la contact și îi arată codul de contact cu aceleași două rânduri. Refuză un card vechi cu „Card vechi: cere unul nou”. Dacă noul card a fost deja adăugat ca un contact separat, spune: „Acest card este deja în Contactele tale ca un contact separat. Elimină acest contact ca să îl păstrezi doar pe cel nou.” Un card nou poate fi adăugat și cu „Adaugă contact”, ca un contact separat.
- Fereastra „Partajează cardul de contact” spune: „Persoanele cu o versiune mai veche a Doughnut Forge trebuie să actualizeze aplicația înainte de a putea adăuga acest card.”
- Cardurile v1 se importă în continuare exact ca înainte.
- Când este adăugat un card nou, mesajul de după adăugare arată numele și codul de contact al contactului, îi cere persoanei să îl compare cu codul de pe ecranul Identitate al contactului și îi spune să elimine contactul dacă codurile diferă. Când sunt adăugate mai multe carduri deodată, codul fiecărui card este afișat înainte ca ele să fie adăugate. Un card vechi nu arată niciun cod. Adăugarea nu este blocată niciodată.
- Fiecare persoană își partajează cardul încă o dată, ca contactele ei să primească noile chei. Până atunci, fișierele ei v3 afișează „Expeditorul nu este în Contactele tale sau cardul lui de contact nu este actualizat.” Asta se întâmplă pentru că vechiul card conține cheia de semnare de dinainte de v3, pe care v3 nu o mai folosește, așa că acele persoane nu sunt numite.

**Depozitul de contacte.** Contactele fiecărei identități sunt păstrate într-un singur fișier, `contacts-<16 hex characters>.vlts`, al cărui nume provine din cheia pentru numele fișierului depozitului de contacte (secțiunea 2.2):

```
"VLTS" || version (u16 LE) = 1 || nonce (12 random bytes, fresh on every save)
       || AES-256-GCM(contact-store key, nonce, JSON list of contacts) with its 16-byte tag
AAD = "VLTS" || version (u16 LE)
```

Cheia depozitului de contacte este cheia HKDF de 32 de octeți din secțiunea 2.2.

<details class="checked">
<summary>Cum este controlat</summary>

Teste automate construiesc carduri și apoi schimbă pe rând fiecare cheie și fiecare semnătură, taie carduri, adaugă octeți după sfârșit, dau o versiune sau o suită greșită, un DID care nu poate fi interpretat și o cheie ML-KEM care nu trece de controlul de intrare al standardului; fiecare astfel de card este refuzat. Alte teste controlează că ambele semnături acoperă exact mesajul descris aici, cu contextul lui, că controlul Ed25519 este strict și că semnarea ML-DSA este „hedged”. Testele codului de contact controlează formatul lui (patru grupuri de câte patru, doar caractere ușor de citit), că aceeași identitate dă întotdeauna același cod, că identități diferite dau coduri diferite și că codul v2 se schimbă când se schimbă oricare dintre cheile de semnare. Un card v2 înghețat este citit înapoi cu numele, DID-ul și cheile lui, iar un card v1 înghețat, dintr-o versiune lansată, se importă în continuare.

</details>

---

## 7. Cine l-a trimis: expeditorul și limitele lui

**Pe scurt.** Aplicația numește un contact ca expeditor doar când fișierul este semnat cu cheile de pe noul card al acelui contact. Altfel, arată că expeditorul este necunoscut, iar fișierele în formate mai vechi arată întotdeauna un expeditor necunoscut. Numele este de încredere doar în măsura în care este de încredere cardul: compară codul de contact.

### 7.1 Cine poate fi numit ca expeditor

După ce un pachet v3 a trecut de fiecare control din secțiunea 4.8, inclusiv de ambele semnături, aplicația decide cum afișează expeditorul:

| Pachet | Semnatar | Afișat ca | Ce spune ecranul |
|---|---|---|---|
| v3 | ambele chei sunt ale persoanei | persoana însăși | „De la tine” |
| v3 | cheia Ed25519 a persoanei, cu o altă cheie ML-DSA-87 | expeditor necunoscut | „Expeditorul nu este în Contactele tale sau cardul lui de contact nu este actualizat.” și „Dacă nu te așteptai la asta, verifică cu persoana care l-a trimis înainte să îl deschizi sau să îl folosești.” |
| v3 | ambele chei se potrivesc cu cheile de pe cardul v2 al unui contact | numit ca acel contact | „De la” și numele contactului |
| v3 | cheia Ed25519 a unui contact cunoscut doar printr-un card vechi (în practică, doar un fișier creat de o versiune de test a v3 de dinainte de remedierea din secțiunea 8, care semna cu cheia de dinainte de v3: fișierele din 3.0.0 sunt semnate cu cheia nouă, pe care nu o conține niciun card vechi, așa că intră pe rândul „oricine altcineva”) | expeditor necunoscut; niciodată numit | „Expeditorul nu este afișat” și „Cardul de contact al expeditorului este învechit. Cere-i cardul nou, ca fișierele lui să îi poată arăta numele.” |
| v3 | oricine altcineva | expeditor necunoscut | „Expeditorul nu este în Contactele tale sau cardul lui de contact nu este actualizat.” și „Dacă nu te așteptai la asta, verifică cu persoana care l-a trimis înainte să îl deschizi sau să îl folosești.” |
| engine 1, engine 2 | oricine | expeditor necunoscut | „Expeditorul nu este afișat” și „Acest fișier a fost creat cu o versiune mai veche a Doughnut Forge, așa că nu arată cine l-a trimis.” |

Nucleul decide rândul și îi spune ecranului; ecranul doar caută numele contactului după DID-ul dat de nucleu și afișează „Expeditorul nu este afișat” dacă acel contact nu mai este în listă. Ghidul de pe iPhone, iPad și Android spune același lucru: doar fișierele create cu Doughnut Forge 3.0 sau mai nou pot arăta cine le-a trimis, și doar când cardul de contact al expeditorului este actualizat. File Inspector spune că expeditorul poate fi văzut doar pentru fișierele create cu Doughnut Forge 3.0 sau mai nou.

Doar v3 poate numi un expeditor, și doar când un card v2 leagă ambele chei de semnare de un contact.

### 7.2 Ce înseamnă „numit ca un contact” și ce nu înseamnă

Înseamnă: acest pachet, antetul lui și fiecare octet al conținutului lui au fost semnate de cele două chei de semnare care au venit pe cardul pe care persoana l-a importat pentru acel contact, și nimic nu s-a schimbat de atunci.

Nu înseamnă:

- **Că acel card îi aparține acelei persoane.** Asta valorează doar cât compararea codului de contact al cardului cu cel de pe propriul ecran Identitate al acelei persoane; aplicația arată codul când cardul este adăugat sau actualizat și pe rândul contactului (secțiunea 6.4).
- **Că dispozitivul expeditorului nu a fost compromis.** Oricine are sămânța, cuvintele de recuperare sau dispozitivul deblocat al expeditorului poate semna în numele lui.
- **Când a fost trimis.** Pachetele v3 nu poartă nicio dată semnată.
- **Că expeditorul l-a destinat acestei persoane.** Semnătura acoperă pachetul ca întreg, inclusiv toate sloturile lui, nu un singur destinatar.

### 7.3 Ce înseamnă „expeditor necunoscut”

Pachetul s-a deschis și ambele semnături au trecut, dar cheile de semnare nu aparțin persoanei și nici vreunui contact cunoscut printr-un card v2; sau pachetul este într-un format mai vechi, care nu își poate numi expeditorul; sau nu s-a ajuns la semnături (secțiunea 7.4). Un pachet cu expeditor necunoscut este afișat cu un avertisment, nu refuzat: conținutul este intact în măsura în care merg controalele proprii ale pachetului, dar nimic nu spune cine l-a creat.

În v3, avertismentul apare la sfârșitul deschiderii, după ce semnăturile sunt controlate, nu la început.

### 7.4 Un dosar oprit la jumătatea drumului

Când persoana oprește la jumătatea drumului deschiderea unui dosar mare, fișierele deja terminate se păstrează, restul pachetului nu este citit, iar trailerul și semnăturile nu sunt controlate niciodată. Expeditorul este atunci afișat ca necunoscut („Expeditorul nu este afișat”), iar ecranul adaugă: „Deoarece decriptarea a fost oprită, aplicația nu a putut verifica cine a trimis acest dosar.”

Fișierele păstrate au trecut totuși de controalele AES-GCM ale fragmentelor lor, așa că sunt exact ce a scris cineva care deține cheia pachetului. Acela poate fi expeditorul sau oricare alt destinatar al aceluiași pachet. Doar la un pachet deschis complet sunt controlate semnăturile.

(Oprirea în timpul *criptării* unui dosar este altceva: pachetul este terminat și semnat și conține doar fișierele gata înainte de oprire.)

### 7.5 Nerepudierea: destinatarii le pot arăta altora cine a semnat

Semnăturile v3 sunt semnături digitale obișnuite asupra pachetului. Un destinatar poate arăta pachetul, împreună cu cheia lui de pachet sau cu trailerul deschis, oricui altcuiva, iar acea persoană poate controla că cheile semnatarului au semnat exact acel antet și acel conținut. Semnătura poate fi controlată în continuare de oricine deține pachetul sau blocul semnatarului deschis; ea dovedește ce chei au semnat și le leagă de o persoană doar în măsura în care o face cardul de contact al semnatarului (secțiunea 7.2). Acesta este prețul unei semnături care acoperă conținutul; v3 îl alege pentru ca un destinatar să nu poată schimba ce a spus un semnatar. Cine are nevoie de mesaje pe care să le poată nega mai târziu nu ar trebui să se bazeze pe Doughnut Forge pentru asta.

Cei din afară care nu pot deschide pachetul nu pot vedea cine l-a semnat: blocul semnatarului este criptat (secțiunea 4.7).

<details class="checked">
<summary>Cum este controlat</summary>

Teste automate controlează fiecare rând al tabelului din secțiunea 7.1: pachetul propriu al persoanei; obligația ca ambele chei să se potrivească (o singură cheie care se potrivește nu este suficientă); un contact cunoscut doar printr-un card vechi, afișat ca necunoscut, cu o cerere pentru cardul nou; un străin afișat ca necunoscut; și fiecare format mai vechi, afișat întotdeauna ca necunoscut. Un alt test îl pune pe un destinatar să reconstruiască conținutul unui pachet sub semnăturile originale, iar pachetul este refuzat. Un dosar oprit la jumătatea drumului își păstrează fișierele terminate și afișează expeditorul ca necunoscut. Un pachet cu un trailer schimbat nu păstrează nimic. Alte teste controlează ce îi spune nucleul ecranelor pentru fiecare rând (se transmite doar identitatea unui contact numit și absolut nimic pentru un fișier care nu s-a deschis) și desenează atât ferestrele de pe desktop, cât și pe cele de pe telefon pentru fiecare rând, controlând cuvintele de mai sus și faptul că niciun ecran nu afirmă că expeditorul ar fi fost confirmat.

</details>

---

## 8. Modelul de amenințări

**Pe scurt.** Un model de amenințări enumeră cine ar putea ataca, ce ar putea face și ce îl oprește. v3 este proiectat împotriva celor care pun mâna pe fișiere, le schimbă sau le înregistrează acum ca să le atace mai târziu cu un calculator cuantic. Nu poate proteja un dispozitiv deja compromis, fișierele odată ajunse la destinatari și nimic în fața cuiva care are atât dispozitivul, cât și parola lui. Secțiunea începe cu o slăbiciune care a fost găsită și remediată înainte de lansare și cu ce înseamnă ea încă pentru identitățile create mai devreme.

### O slăbiciune găsită și remediată înainte de lansare

**Defectul, în cuvinte simple.** În Doughnut Forge 2.0.0 și în versiunile anterioare, sămânța însăși (secretul pe care îl notează cele 24 de cuvinte de recuperare) era folosită direct ca cheie X25519 a identității. Cheia publică pereche face parte din DID-ul identității, care se află pe fiecare card de contact pe care îl partajează persoana. Un calculator cuantic suficient de mare, dacă va fi construit vreodată, ar putea porni înapoi de la acea singură cheie publică până la o listă scurtă de semințe posibile și ar putea afla care este cea corectă. Din sămânță ar putea apoi reconstrui fiecare cheie a identității, inclusiv cheile post-cuantice: ar putea deschide fiecare fișier sigilat pentru acea identitate și ar putea semna în numele acelei persoane. Prin urmare, pentru identități, jumătatea post-cuantică a proiectării nu adăuga nicio protecție împotriva unui calculator cuantic.

**Detaliul exact.** Înainte de v3, secretul X25519 era sămânța de 32 de octeți însăși (biblioteca X25519 o ajustează prin „clamping” când este folosită), iar cheia ei publică, X25519(seed), este prima cheie din fiecare DID (secțiunea 2.2). Algoritmul lui Shor pe un calculator cuantic, sau orice altă metodă de calcul al logaritmilor discreți pe Curve25519, dă scalarul ajustat, dar doar modulo ordinul grupului. Ajustarea suprascrie 5 biți ai seminței (biții 0, 1, 2, 254 și 255). Deoarece un scalar ajustat este un multiplu de 8 și se află între 2^254 și 2^255, fiecărei valori modulo ordinul grupului îi corespunde cel mult un scalar posibil. O cheie publică X25519 nu își arată semnul, așa că o cheie publică lasă cel mult 64 de semințe candidate. Fiecare candidată poate fi controlată ieftin cu ajutorul valorilor publice: cheia publică ML-KEM-768 din același DID, care este creată din sămânță prin HKDF, și cheile Ed25519, ML-DSA-87 și ML-KEM-1024 de pe un card v2. Sămânța corectă este găsită cu certitudine. Din ea rezultă, prin etichetele lor HKDF, cheile private ML-KEM-768, ML-KEM-1024 și ML-DSA-87 și cheia depozitului de contacte, precum și cheia Ed25519, care folosea și ea sămânța direct drept cheie secretă RFC 8032. (Cheia publică Ed25519 singură nu dezvăluia sămânța, pentru că scalarul de semnare Ed25519 este creat din SHA-512 al seminței.) Același lucru este valabil pentru oricine găsește o metodă clasică de calcul al logaritmilor discreți pe Curve25519.

**Cum a fost găsit.** Defectul a fost găsit de o evaluare internă independentă, făcută de evaluatori AI care nu văzuseră lucrul de proiectare, în timp ce comparau acest document cu codul aplicației, și a fost confirmat de un al doilea evaluator AI, căruia nu i se spusese ce găsise primul. Încă nu a avut loc niciun audit extern făcut de criptografi umani.

**Remedierea.** În v3, fiecare cheie este creată din sămânță prin HKDF-SHA256, cu o etichetă proprie, iar sămânța nu este folosită niciodată direct drept cheie pentru ceva nou; doar în memorie, ca să deschidă ce a fost sigilat pentru cheia veche. Cele două chei care o foloseau direct au acum etichete proprii: `doughnut-forge v3 x25519 secret` pentru secretul X25519 și `doughnut-forge v3 ed25519 seed` pentru cheia secretă Ed25519, fiecare de 32 de octeți din HKDF-SHA256, fără sare (secțiunea 2.2). Fiecare cheie publică pe care o publică aplicația este acum creată din sămânță prin HKDF, așa că nicio valoare publică nu dezvăluie sămânța. Un logaritm discret pe noua cheie publică X25519 sau Ed25519 dă doar rezultatul HKDF al acelei chei; ca să ajungi de acolo la sămânță, ar trebui să inversezi și HKDF-SHA256, așa că nu există semințe candidate de controlat. Spargerea X25519 deschide atunci doar jumătatea X25519 a unui slot de cheie, iar jumătatea ML-KEM este în continuare necesară, așa cum intenționează proiectarea hibridă. Cuvintele de recuperare nu se schimbă, așa că nimeni nu face o copie de rezervă nouă. DID-ul și codul de contact ale fiecărei identități se schimbă o dată (secțiunea 2.3). Ca să deschidă fișierele sigilate pentru cheia veche (fișierele create înainte de v3 și fișierele noi de la persoane care au încă vechiul card), aplicația creează în continuare vechea cheie X25519 din sămânță, doar în memorie, și nu o publică niciodată.

**Cine este afectat.** Cheile publicate de Doughnut Forge 2.0.0 și de versiunile anterioare și de versiunile de test ale v3 create înainte de remediere. v3 este prima versiune lansată cu aceste chei remediate. Tot ce a fost publicat cu cheile vechi rămâne expus. Oriunde a fost notat DID-ul vechi al unei identități, cineva cu un calculator cuantic suficient de mare ar putea în viitor să recupereze sămânța acelei identități și, odată cu ea, fiecare cheie, veche și nouă. DID-ul vechi se află în următoarele sau le protejează:

- fiecare card de contact partajat înainte de remediere (carduri v1 și carduri v2 din versiunile de test) și orice DID afișat, copiat sau surprins într-o captură de ecran;
- antetul fiecărui fișier în format mai vechi (engine 1), care numește în clar DID-ul fiecărui destinatar;
- fiecare fișier trimis unui contact pe care aplicația îl cunoaște doar dintr-un card vechi (v1), inclusiv fișierele trimise cu v3: slotul de cheie al fișierului este sigilat pentru cheia X25519 din vechiul DID al acelui contact, așa că rămâne expus în același fel; un card nou de la aceeași identitate nu schimbă acest lucru, doar crearea unei identități noi de către acel contact îl schimbă.

Pentru o astfel de identitate, acest lucru ar deschide fiecare fișier sigilat pentru ea, în orice format, inclusiv fișierele sigilate pentru noile ei chei după v3, și i-ar permite atacatorului să semneze în numele acelei persoane. Aplicația nu poate retrage un DID care a ieșit în lume. Pentru aceste identități, cuvinte de recuperare noi (o identitate nouă, cu noul ei card partajat din nou) sunt singura remediere. Identitățile create cu v3 și identitățile al căror DID vechi nu a părăsit niciodată dispozitivul nu sunt afectate.

### 8.1 Împotriva a ce este proiectat să protejeze v3

| Atacator | Protecție |
|---|---|
| Cineva care obține un pachet (un stick USB pierdut, un e-mail copiat, un dosar din cloud) | Nu poate citi conținutul sau numele, nu poate spune dacă este un fișier sau un dosar (o notiță circulă ca text, așa că se vede că este o notiță), nu poate vedea pentru cine este sau cine l-a semnat și nu poate spune pentru câte persoane este dincolo de treapta de umplere, cu excepția numărului exact de destinatari cunoscuți doar printr-un card vechi (secțiunea 8.3) |
| Cineva care înregistrează pachete acum ca să le spargă mai târziu cu un calculator cuantic | Fiecare schimb de chei include ML-KEM; fiecare semnătură v3 include ML-DSA-87; începând cu v3, spargerea unei chei X25519 sau Ed25519 nu dezvăluie sămânța. Nu și pentru o identitate al cărei DID de dinainte de v3 a fost partajat, pentru fișierele engine 1 al căror antet numește acel DID vechi sau pentru un slot sigilat pentru un contact cunoscut doar printr-un card vechi (secțiunea 3.2): vezi „O slăbiciune găsită și remediată înainte de lansare” |
| Cineva care schimbă, taie, reordonează, prelungește sau îmbină un pachet | Refuzat, fără să se păstreze nimic (secțiunea 4.8; vezi secțiunea 8.2 pentru aplicația oprită în timpul deschiderii) |
| Un destinatar care rescrie conținutul sub semnăturile semnatarului | Refuzat: semnăturile acoperă conținutul |
| Cineva care construiește un pachet care se deschide diferit pentru destinatari diferiți | Refuzat datorită angajamentului cheii |
| Cineva care contraface un card de contact în numele unui prieten | Cardul arată un cod de contact v2 diferit, iar aplicația îl arată când cardul este adăugat. Cardul contrafăcut este descoperit doar când persoana compară codurile (secțiunea 6.3). Cazurile de la lansarea 3.0.0 sunt enumerate sub acest tabel. |
| Cineva care are fișierul de setări și ghicește parole | Fiecare încercare costă o rulare Argon2id de 256 MiB, cu 3 treceri, după ce identitatea a fost deblocată în 3.0.0; un fișier de setări sau o copie de dinainte costă în continuare 19 MiB și 2 treceri pentru fiecare încercare (secțiunea 5.4) |
| Un fișier construit intenționat ca să provoace căderea aplicației sau să epuizeze memoria | Lungimile antetului, fragmentelor și metadatelor și setările Argon2 sunt controlate față de limite fixe înainte de utilizare. Deschiderea se oprește înainte ca dispozitivul să rămână fără spațiu de stocare sau fără memorie și elimină ce a scris (secțiunea 4.8); vezi secțiunea 8.2 pentru ce costă totuși. |

Carduri de contact contrafăcute la lansarea 3.0.0:

1. Fiecare DID se schimbă o dată, așa că primul card nou al fiecărui prieten este fie adăugat ca un contact nou, fie înlocuiește vechiul lui contact prin „Actualizează cardul de contact”; în ambele cazuri, codul lui de contact este afișat.
2. Un card nou contrafăcut poate înlocui în același fel un contact cunoscut doar printr-un card vechi și este descoperit doar când codurile sunt comparate.
3. Până când un card contrafăcut este descoperit și eliminat, fișierele semnate de autorul lui arată numele prietenului, iar fișierele trimise acelui contact sunt sigilate pentru cheile de pe cardul contrafăcut: dacă acesta poartă DID-ul propriu al autorului, autorul le poate deschide, iar prietenul nu; dacă copiază DID-ul prietenului, niciunul dintre ei nu le poate deschide.
4. Un card care repetă un DID deja salvat pentru un contact este refuzat dacă acel contact a fost salvat cu o cheie de semnare. Acest lucru nu ajută la lansarea 3.0.0: fiecare prieten este încă salvat sub vechiul lui DID, așa că un card contrafăcut care copiază noul DID al prietenului este acceptat, ca un contact nou prin „Adaugă contact” sau ca înlocuire prin „Actualizează cardul de contact”. Același lucru este valabil pentru un card care repetă DID-ul salvat al prietenului când acel contact a fost salvat fără o cheie de semnare (un card vechi care nu purta o cheie de semnare proprie). În fiecare caz, aplicația arată codul de contact al cardului; fișierele trimise apoi acelui contact nu se deschid pentru niciunul dintre ei.

### 8.2 Împotriva a ce NU protejează

- **Un dispozitiv compromis.** Un malware sau oricine are control deplin asupra dispozitivului cât timp aplicația este deblocată poate citi sămânța, parola, fișierele deschise și orice este pe ecran. Nicio aplicație nu se poate proteja de propria platformă.
- **Cineva care are parola și dispozitivul sau cele 24 de cuvinte de recuperare.** Fiecare dintre acestea dă identitatea.
- **Codul de acces al dispozitivului pe iPhone și iPad**, acolo unde deblocarea cu Face ID sau Touch ID este activată: iOS acceptă codul de acces în locul Face ID sau Touch ID.
- **Destinatarii.** Oricine poate deschide un pachet poate salva, copia, redirecționa sau publica ce este în el și le poate arăta altora cine l-a semnat (secțiunea 7.5).
- **Metadatele din afara pachetului.** Dimensiunea fișierului: dimensiunea totală este vizibilă și, pentru că antetul, încadrarea fiecărui fragment (21 de octeți: marcajul, lungimea și tagul) și trailerul de 7.331 de octeți au dimensiuni cunoscute, dimensiunea comprimată a conținutului poate fi calculată exact din ea; numele lui pe disc (în mod implicit, numele original fără extensie, plus `.vlt2`, de exemplu `report.vlt2`; redenumește-l dacă numele este privat), datele calendaristice pe care i le atribuie sistemul de fișiere, locul în care este stocat și cui este trimis prin alte aplicații. Comprimarea înseamnă că, acolo unde un atacator poate alege o parte din conținut, diferențele de dimensiune pot dezvălui ceva despre rest.
- **Canalele laterale controlate de platformă.** Un canal lateral este o informație care se scurge din felul în care funcționează un dispozitiv, nu din ce produce: durata, consumul de energie, comportamentul memoriei cache și al memoriei, fișierul de swap și rapoartele de cădere ale sistemului de operare, capturile de ecran făcute de sistem și ce pot vedea alte aplicații. Aplicația folosește biblioteci care urmăresc să ruleze în timp constant și șterge majoritatea secretelor pe care le ține când renunță la ele. Unele copii de scurtă durată, făcute în biblioteci și în părți din codul propriu al aplicației (de exemplu, în timp ce se deschide un fișier sau în timp ce se creează o identitate nouă), nu sunt șterse. Nucleul aplicației șterge cuvintele de recuperare pe care le citește (la restaurare, la resetarea parolei sau la controlul cuvintelor) după ce le-a folosit; cuvintele unei identități noi, create ca să fie afișate, nu sunt șterse. Șterge parola după ce a folosit-o, cu excepția faptului că, după o deblocare, păstrează parola până când aplicația se blochează (secțiunea 9.1). Cuvintele de recuperare și parola trec și prin ecranele aplicației când sunt afișate sau tastate; acea memorie este gestionată de componenta web a sistemului și nu poate fi blocată sau ștearsă de aplicație.
- **O parolă pierdută, fără cuvinte de recuperare.** Nu există server și nici resetare care să nu aibă nevoie de cuvintele de recuperare. Identitatea și fiecare pachet sigilat doar pentru ea nu mai pot fi deschise.
- **Copiile necriptate.** Fișierul original rămâne unde era după criptare, iar fișierele deschise sunt fișiere obișnuite. Ștergerea lor îi revine persoanei. Pe SSD-uri, ștergerea sau suprascrierea nu garantează că datele vechi au dispărut.
- **Formatele vechi.** Fișierele create înainte de v3 își păstrează protecțiile mai vechi: semnăturile lor nu acoperă conținutul și apar întotdeauna ca fiind de la un expeditor necunoscut.
- **Aplicația oprită în timp ce deschide un fișier.**
  Pe Mac și Windows, dacă aplicația însăși este oprită în timpul deschiderii (o cădere sau o închidere forțată), un fișier sau dosar temporar numit `.forge-partial-…` (ascuns pe Mac, vizibil pe Windows) rămâne în dosarul de destinație până când aplicația pornește din nou și îl elimină (secțiunea 4.8). Conține partea deja decriptată, înainte ca semnăturile să fi fost controlate. Până atunci, oricine poate citi acel dosar îl poate citi; dacă dosarul nu poate fi accesat la acea pornire, elementul rămâne, iar aplicația spune unde se află. O închidere normală îl elimină imediat. Pe iPhone, iPad și Android, aplicația deschide fișierele în propriul dosar privat și îl golește la fiecare pornire, așa că nu rămâne nimic într-un dosar pe care persoana îl poate vedea.
- **Un pachet construit intenționat care consumă memoria sau spațiul de stocare.**
    Un pachet construit intenționat se poate decomprima la mult mai mult decât propria dimensiune. Aplicația îl oprește înainte ca dispozitivul să rămână fără spațiu de stocare sau fără memorie (secțiunea 4.8) și elimină ce a scris, dar până atunci pachetul ocupă spațiul de stocare sau memoria dispozitivului, iar alte aplicații pot avea pentru scurt timp mai puțin. Notițele în noul format sunt controlate cu semnăturile lor înainte să fie decomprimate. Fișierele și dosarele în noul format sunt scrise pe măsură ce sunt citite și controlate la sfârșit; pachetele în formate mai vechi (engine 1 și engine 2) au o semnătură doar asupra antetului, nu și asupra conținutului. Oricine poate face un astfel de pachet pentru oricine al cărui DID sau card de contact îl are.
- **Un viitor calculator cuantic, pentru identitățile al căror DID vechi a fost partajat.** Pentru o identitate al cărei DID sau card de contact de dinainte de v3 a fost partajat și pentru fiecare fișier engine 1 al cărui antet numește acel DID, un calculator cuantic suficient de mare ar putea recupera sămânța și fiecare cheie și ar putea deschide ce a fost sigilat pentru acea identitate. Cuvinte de recuperare noi (o identitate nouă) sunt singura remediere („O slăbiciune găsită și remediată înainte de lansare”, mai sus). Același lucru este valabil pentru un fișier trimis unui contact pe care aplicația îl cunoaște doar dintr-un card vechi, chiar și de un expeditor care folosește v3: acel slot este sigilat pentru vechiul DID al contactului (secțiunea 3.2). Actualizarea contactului cu noul lui card nu elimină acest lucru, pentru că sămânța lui, și odată cu ea noile lui chei, pot fi recuperate din acel DID vechi; doar dacă acel contact își creează o identitate nouă și îi partajează cardul, problema dispare pentru fișierele de mai târziu.
- **Fără confidențialitate persistentă (forward secrecy) și fără revocare.** Fișierele sunt sigilate pentru cheile de lungă durată ale fiecărui destinatar, create din sămânță (doar partea expeditorului din fiecare slot este nouă), așa că oricine obține mai târziu cele 24 de cuvinte de recuperare sau sămânța poate deschide fiecare fișier înregistrat care a fost trimis acelei identități. O identitate scursă nu poate fi revocată sau înlocuită decât prin crearea unei identități noi, iar fișierele vechi rămân lizibile cu cea veche.
- **Slăbiciuni încă necunoscute** în algoritmii sau bibliotecile folosite. Proiectarea hibridă limitează paguba unui algoritm spart, pentru identitățile pe care nu le atinge limita de mai sus; nu poate exclude defecte în amândoi.

### 8.3 Ce se poate vedea fără cheie (un pachet v3)

| | Fără cheie |
|---|---|
| Conținutul fișierului și numele original | Ascunse |
| Fișier sau dosar | Ascuns (o notiță circulă ca text, așa că se vede că este o notiță) |
| Pentru cine este, cine l-a semnat | Ascuns |
| Câte persoane îl pot deschide | Doar treapta de umplere: 4, 8, 16, 32, 64, apoi multipli de 64 |
| Câți destinatari sunt pe un card vechi | Vizibil, exact (nu și cine): umplerea nu adaugă niciodată sloturi pentru carduri vechi, așa că acest număr nu este ascuns. Scade pe măsură ce oamenii își partajează noul card |
| Lungimea numelui original | Doar treapta de umplere a metadatelor (512 octeți, 1 KiB, 2 KiB, ...) |
| Dimensiunea | Vizibilă: dimensiunea totală a fișierului, din care dimensiunea comprimată a conținutului poate fi calculată exact (antetul, cei 21 de octeți de încadrare ai fiecărui fragment și trailerul de 7.331 de octeți au dimensiuni cunoscute) |
| Faptul că este un fișier Doughnut Forge, engine 3, suite 1 | Vizibil |
| Date calendaristice | Niciuna în interior, cu excepția unui dosar (ora ultimei modificări a fiecărui fișier, lizibilă doar pentru destinatari) |

<details class="checked">
<summary>Cum este controlat</summary>

Protecțiile din secțiunea 8.1 sunt testate fiecare în secțiunea numită lângă ele. În plus, teste automate parcurg octeții stocați ai unui pachet v3 întreg, ai sloturilor lui, ai angajamentului și ai trailerului, ai unui card v2 și ai unui blob de identitate versiunea 2 și controlează că niciunul dintre ei nu are în comun vreo secvență de 8 octeți cu un secret. Pentru pachetul întreg, aceste secrete sunt cheia pachetului, cele trei subchei create din ea, sămânța expeditorului și secretele Ed25519, ML-DSA-87, ML-KEM-768 și ML-KEM-1024 create din ea, precum și sămânța destinatarului și secretele lui ML-KEM; pentru cardul v2, sămânța și secretele ei Ed25519, ML-DSA-87 și ML-KEM-1024; pentru blobul identității, sămânța și cheia creată din parolă. Lungimile construite intenționat și setările Argon2 din afara intervalului sunt refuzate înainte să se facă vreo muncă, fără ca aplicația să cadă.

</details>

---

## 9. Diferențe între platforme

**Pe scurt.** Criptografia este aceeași pe fiecare platformă: un singur nucleu comun, aceleași formate și aceiași octeți. Ce diferă este felul în care fiecare platformă păzește fișierele aplicației și felul în care funcționează deblocarea cu amprenta sau cu fața. Android protejează fișierele aplicației altfel decât iPhone, iar acest document nu pretinde pentru Android protecția fișierelor de pe iPhone.

### 9.1 La fel peste tot

- Un singur nucleu Rust face toată criptografia pe fiecare platformă: același cod, aceleași formate, aceiași octeți. Un pachet, un card sau o identitate creată pe o platformă se deschide pe oricare alta.
- Blobul identității, depozitul de contacte criptat și fișierul de setări au același format peste tot.
- Cât timp aplicația este deblocată, sămânța este ținută în memorie păzită de libsodium și este ștearsă când aplicația se blochează. Nucleul păstrează și parola, în memorie obișnuită, și o șterge când aplicația se blochează.
- Cuvintele de recuperare restaurează aceeași identitate pe orice platformă.

### 9.2 Unde este păstrată identitatea și cum funcționează deblocarea

| Platformă | Blobul identității | Deblocare | Protecție suplimentară de la platformă |
|---|---|---|---|
| **iPhone și iPad** | În fișierul de setări al aplicației | Parolă sau Face ID / Touch ID, dacă este activat. Parola (nu sămânța) este atunci păstrată în Brelocul iOS, doar pe acest dispozitiv, lizibilă doar cât timp dispozitivul este deblocat; iOS o eliberează după Face ID, Touch ID sau codul de acces al dispozitivului. | Fiecare fișier al aplicației folosește protecția datelor „Complete” din iOS: ilizibil cât timp dispozitivul este blocat. Fișierul de setări este lăsat în afara copiilor de rezervă. Ecran de confidențialitate în comutatorul de aplicații. |
| **Android** | În fișierul de setări al aplicației, în dosarul privat al aplicației | Parolă sau deblocare cu amprenta ori cu fața, acolo unde telefonul are înregistrată o biometrie puternică. Parola este păstrată criptat sub o cheie Android Keystore care cere o biometrie puternică (amprentă sau față) la fiecare utilizare, fără varianta de rezervă cu PIN-ul telefonului. Adăugarea unei amprente sau a unei fețe noi face acea cheie inutilizabilă, iar aplicația cere atunci parola și explică de ce. | Stocare criptată cu datele de autentificare (credential-encrypted): ilizibilă după o repornire până la prima deblocare a telefonului, dar lizibilă cât timp telefonul este blocat după aceea. Fără copie de rezervă a aplicației și fără transfer de la un dispozitiv la altul. Versiunile de lansare blochează capturile și înregistrările de ecran. |
| **Mac** | În fișierul de setări al aplicației | Doar parolă | macOS App Sandbox. Fișierul de setări este lăsat în afara copiilor de rezervă Time Machine. |
| **Windows** | În fișierul de setări al aplicației | Doar parolă | Niciuna specifică aplicației. |
| **Linux** | Linux nu este încă o platformă acceptată; nu se afirmă nimic despre el. | | |

### 9.3 Android nu este iOS

Android nu are un echivalent al clasei de protecție a datelor din iOS pe care iPhone o folosește pentru fișierele aplicației. Pe un telefon Android care este blocat, dar a fost deblocat de la ultima repornire, un atacator care poate trece de separarea dintre aplicații a sistemului Android (un telefon cu root sau exploatat) poate citi fișierele aplicației. Pachetele, blobul identității și depozitul de contacte sunt în continuare criptate de aplicație și au nevoie de cheile sau de parola persoanei. DID-ul și numele afișat din fișierul de setări nu sunt criptate, iar un fișier pe care aplicația tocmai l-a deschis poate fi citit în dosarul ei privat până când aplicația îl golește (când se închide fereastra de decriptare, după ce fișierul este partajat sau salvat, sau la următoarea pornire). Nimic din textele aplicației nu pretinde pentru Android o protecție a datelor de tip iOS.

Pe Android, dacă System WebView al telefonului este mai vechi decât versiunea 111, aplicația arată doar un ecran care îi cere persoanei să îl actualizeze din Google Play; butonul lui deschide Google Play, iar aplicația însăși nu face nicio conexiune.

### 9.4 Biometria pe desktop

Codul pentru deblocarea cu biometrie (amprentă sau față) pe desktop există, dar este dezactivat: nucleul Rust refuză să elibereze o parolă salvată pe desktop, iar ecranele nu oferă această opțiune pe Mac sau Windows.

### 9.5 Aceiași octeți pe fiecare procesor

O bibliotecă poate, în cazuri rare, să calculeze rezultate diferite pe procesoare diferite. De aceea, testele post-cuantice (secțiunea 11) rulează pe fiecare familie de procesoare pentru care este livrată aplicația: Mac arm64 (toate testele), Mac x86_64 și iOS Simulator (datele de test NIST, comparația cu libcrux, testele de chei, de format și de modificare; fișierele de test v3 înghețate), Android arm64 și armv7 (aceleași teste, rulate pe un Pixel 6a, cu datele de test controlate fișier cu fișier față de copia de pe mașina de build înainte de rulare și cu numărul de vectori de test și de fișiere controlate comparat) și Windows x86_64 (aceleași teste, rulate în versiunea de lansare pe Windows înainte ca aplicația pentru Windows să fie creată). Hardware-ul iPhone și iPad este controlat prin aplicația însăși: cu 3.0.0, fișierele criptate pe un Mac și pe un telefon Android se deschid pe un iPhone și pe un iPad, iar fișierele criptate pe iPhone și pe iPad se deschid pe celelalte dispozitive.

### 9.6 Timpul de deblocare

Timpul median pentru o rulare Argon2id cu setarea v2 (256 MiB, 3 treceri, 1 bandă), câte cinci rulări pentru fiecare: Mac arm64 355 ms; emulatorul Android (arm64) 440 ms; iOS Simulator 793 ms; Pixel 6a 597 ms cu versiunea de 64 de biți pe care o rulează telefonul și 2.304 ms cu versiunea de 32 de biți, pe care o rulează doar telefoanele fără suport pentru 64 de biți. Timpul pe un iPhone real nu a fost măsurat separat. Telefoanele mai lente au nevoie de mai mult timp; setarea este stocată în blob, așa că nu se strică nimic.

<details class="checked">
<summary>Cum este controlat</summary>

Teste automate citesc setările și codul aplicației Android. Ele controlează că versiunile de lansare blochează capturile și înregistrările de ecran și dezactivează copia de rezervă a aplicației și transferul de la un dispozitiv la altul. Ele controlează și că versiunile de lansare omit permisiunile de a folosi internetul și de a vedea conexiunile de rețea. Pentru deblocarea cu amprenta sau cu fața se controlează că cere o biometrie puternică la fiecare utilizare. Pe Mac, iPhone și iPad, teste controlează că fișierul de setări este marcat ca să fie lăsat în afara copiilor de rezervă. Se controlează că varianta de deblocare biometrică pe desktop este refuzată în nucleu. Timpii de deblocare au fost măsurați manual, cinci rulări pe fiecare platformă, cu raportarea medianei.

</details>

---

## 10. Aleatorism

**Pe scurt.** Fiecare valoare aleatorie pe care o folosește aplicația pentru v3, cum ar fi cheile, vine direct din generatorul aleatoriu securizat al sistemului de operare, printr-o singură parte mică a aplicației. Dacă sistemul de operare nu poate furniza octeți aleatori, operația se oprește; aplicația nu recurge niciodată la ceva mai slab.

### 10.1 O singură sursă

Fiecare valoare aleatorie pe care o folosește codul v3 vine din generatorul aleatoriu securizat al sistemului de operare, printr-un singur modul mic construit pe biblioteca `getrandom`. Fiecare extragere merge direct la sistemul de operare; nimic nu este inițializat cu o sămânță proprie, nimic nu este păstrat în cache și nicio extragere nu este refolosită pentru două scopuri. Dacă sursa sistemului de operare eșuează, operația eșuează; nu recurge niciodată la octeți mai slabi. Modulul controlează și că sursa răspunde înainte să înceapă o lucrare, așa că o lucrare eșuează înainte să înceapă, nu la jumătatea drumului.

### 10.2 Ce se extrage

| Valoare | Octeți | Când |
|---|---|---|
| Cheia pachetului (DEK) | 32 | fiecare pachet |
| file_salt | 32 | fiecare pachet |
| ID-ul de progres (nestocat) | 16 | fiecare pachet |
| Secretul X25519 efemer | 32 | fiecare slot, real sau fals |
| Aleatorismul m pentru încapsularea ML-KEM | 32 | fiecare slot, real sau fals |
| Sămânța cheii ML-KEM-1024 de unică folosință | 64 | fiecare slot fals |
| Secretul X25519 de unică folosință | 32 | fiecare slot fals |
| Valoarea împachetată falsă | 32 | fiecare slot fals |
| Extragerile pentru amestecare | câte 4, mai mulți la respingere | fiecare pachet |
| Aleatorismul „hedged” pentru ML-DSA | 32 | fiecare semnătură de pachet și fiecare card |
| Sarea și nonce-ul blobului de identitate v2 | 16 + 12 | fiecare împachetare |
| Sămânța unei identități noi | 32 | fiecare identitate nouă |
| Nonce-ul depozitului de contacte | 12 | fiecare salvare a depozitului de contacte |
| Pozițiile pentru controlul cuvintelor de recuperare | 1 pentru fiecare poziție, mai mulți la respingere | fiecare control al cuvintelor de recuperare |
| Numele rezultatului temporar (`.forge-partial-…`) | 8 | fiecare fișier sau dosar temporar |
| Dosarul de înregistrări al fiecărei rulări a aplicației | 8 | fiecare pornire |
| Numele dosarului de intrare pentru un fișier partajat către aplicație (Android) | 16 | fiecare fișier partajat către aplicație sau ales |

<details class="checked">
<summary>Cum este controlat</summary>

Teste automate sigilează multe sloturi de chei și bloburi de identitate și controlează că fiecare valoare aleatorie este nouă de fiecare dată și că valorile extrase pentru scopuri diferite nu au octeți în comun. Se controlează că sursa de aleatorism răspunde și că dă de fiecare dată un rezultat diferit.

</details>

---

## 11. Testare

**Pe scurt.** Fiecare schimbare a criptografiei a fost scrisă pornind de la teste. Algoritmii post-cuantici sunt controlați cu datele de test proprii ale NIST și în comparație cu o a doua implementare, independentă. Fișiere-exemplu în fiecare format anterior pe care aplicația îl citește încă sunt păstrate împreună cu testele, iar fiecare versiune nouă trebuie să le deschidă.

### 11.1 Datele de test NIST

Un subset din vectorii de test ACVP ai NIST (răspunsuri cunoscute publicate, preluate pe 13 noiembrie 2026, cu sursa lor și hash-ul fișierului NIST complet înregistrate) este rulat pentru ML-KEM-768 și ML-KEM-1024 (generarea cheilor, încapsulare, decapsulare) și ML-DSA-87 (generarea cheilor, semnare, controlul semnăturilor). Fișierele cu date de test sunt fixate prin hash.

### 11.2 Comparația cu libcrux

Codul RustCrypto al aplicației este comparat cu libcrux, o implementare independentă folosită doar în teste. Pentru câte 3 semințe fixe și 200 de semințe aleatorii noi, ambele trebuie să dea chei publice, texte cifrate și secrete comune ML-KEM-768 și ML-KEM-1024 identice, să deschidă fiecare textele cifrate ale celeilalte și să ajungă la același rezultat de respingere implicită FIPS 203 pentru un text cifrat schimbat; și să dea chei publice și semnături ML-DSA-87 identice din aceeași sămânță și același aleatorism, fiecare acceptând semnăturile celeilalte, iar RustCrypto refuzându-le pentru alt mesaj. libcrux, derivând singură noile chei ale identității, trebuie și ea să obțină aceleași chei.

### 11.3 Fișiere de test înghețate, fixate prin hash

Fiecare format anterior pe care aplicația îl citește încă are fișiere de test înghețate, create o singură dată de un generator și niciodată regenerate: pachete engine 1 și engine 2, bloburi de identitate, cuvinte de recuperare, depozite de contacte, fișiere de setări și un card v1. v3 adaugă pachete înghețate (o notiță, un fișier cu un destinatar cu card vechi, un dosar care se întinde pe două fragmente), un card v2, un blob de identitate v2 și un pachet sigilat pentru cardul v2 al unei a doua persoane, iar, pentru remedierea cheilor din secțiunea 8, un card v2 creat cu cheile noi, pachete (engine 2 și v3) sigilate pentru cheile noi și cheile noi și DID-urile așteptate ale identităților de test. SHA-256 al fiecărui fișier înghețat este fixat, iar testele eșuează dacă vreun fișier nu este fixat sau este schimbat. Fiecare versiune ulterioară trebuie să le deschidă în continuare pe toate.

### 11.4 Teste de modificare

Fiecare dintre acestea este refuzat și nu se păstrează nimic: un pachet tăiat la fiecare graniță dintre fragmente, în interiorul unui fragment, la trailer și cu un octet mai devreme; un octet după trailer; fiecare altă valoare a marcajului fiecărui fragment; un octet schimbat în sare, într-un slot, în angajament, în metadate, în lungimea, textul cifrat și tagul unui fragment și în trailer; o suită necunoscută; lungimi construite intenționat; un număr de sloturi care nu este un număr umplut; un destinatar care reconstruiește conținutul sub semnăturile semnatarului; un pachet care conține două chei; un slot mutat în alt fișier; o cheie X25519 de ordin mic, fabricată; o cheie de destinatar schimbată.

### 11.5 Teste de format și de dus-întors

Structura este controlată octet cu octet, împreună cu regulile de umplere, sloturile false, corectitudinea amestecării, faptul că două sigilări ale aceluiași fișier nu au nimic în comun în afară de structură și faptul că pachetele se deschid doar pentru expeditorul și destinatarii lor.

### 11.6 Teste de scurgere

Se controlează că octeții stocați ai unui pachet v3 (antet, sloturi, angajament, trailer), ai unui card v2 și ai unui blob de identitate v2 nu au în comun nicio secvență de 8 octeți cu un secret: pentru pachetul întreg, cheia pachetului, cele trei subchei create din ea, sămânța expeditorului și secretele Ed25519, ML-DSA-87, ML-KEM-768 și ML-KEM-1024 create din ea, precum și sămânța destinatarului și secretele lui ML-KEM; pentru cardul v2, sămânța și secretele ei Ed25519, ML-DSA-87 și ML-KEM-1024; pentru blobul identității, sămânța și cheia creată din parolă.

### 11.7 Evaluări

Fiecare parte a lucrului a fost evaluată de un evaluator AI care nu văzuse lucrul, iar fiecare problemă găsită de aceste evaluări a fost remediată sau semnalată dezvoltatorului înainte ca lucrul să fie integrat. Înainte de lansare, un evaluator AI nou a evaluat întreaga versiune, cu o a doua rundă care a citit integral codul care citește și scrie fișierele v3, iar o altă evaluare AI a căutat orice ar fi stricat ultimele schimbări dinainte de lansare. Acestea sunt evaluări interne, făcute de evaluatori AI, nu un audit extern: încă nu a avut loc niciun audit făcut de criptografi umani.

### 11.8 Controale complete

Controalele complete au trecut pentru 3.0.0 pe Mac, împreună cu testele Android. Pe Windows, aceleași teste rulează în versiunea de lansare înainte ca aplicația pentru Windows să fie creată.

<details class="checked">
<summary>Cum este controlat</summary>

Testele descrise aici sunt păstrate împreună cu codul aplicației. Testele care acoperă o schimbare rulează odată cu acea schimbare, iar setul complet rulează pe platformele enumerate în secțiunea 9.5 înainte de lansare. Fișierele de test înghețate sunt fixate prin hash-urile lor, așa că un fișier schimbat sau regenerat face ca testele să eșueze.

</details>

---

## 12. Compatibilitatea cu formatele mai vechi

**Pe scurt.** Fiecare fișier `.vlt2` și fiecare identitate, cuvânt de recuperare și contact create de o versiune anterioară funcționează în continuare, fără niciun pas nou. Singura schimbare vizibilă: DID-ul și codul de contact ale fiecărei identități se schimbă o dată (secțiunea 2.3), așa că contactele au nevoie de noul card pentru ca fișierele să arate numele expeditorului. Fișierele vechi nu sunt schimbate niciodată. Fișierele noi nu se deschid în versiunile mai vechi ale aplicației, care afișează o eroare (în 2.0.0, „Nu a putut fi finalizat”) și nu schimbă nimic; actualizarea la v3 este suficientă, de îndată ce v3 este disponibil în magazinul de aplicații al persoanei.

### 12.1 Ce funcționează în continuare

| Ce are o persoană | După v3 |
|---|---|
| Pachete create înainte de v3 (engine 1 și engine 2; se termină în `.vlt2`, la fel ca fișierele v3) | Se deschid ca înainte, pentru totdeauna. Afișate cu „Expeditorul nu este afișat”, cu „Acest fișier a fost creat cu o versiune mai veche a Doughnut Forge, așa că nu arată cine l-a trimis.”, chiar și când vin de la un contact sau de la persoana însăși. |
| Blobul de identitate v1 | Se deblochează ca înainte; reîmpachetat ca v2, legat de noul DID, la următoarea deblocare, fără niciun pas nou |
| Cele 24 de cuvinte de recuperare | Neschimbate; restaurarea dă aceeași sămânță, noul DID și fiecare cheie |
| DID-ul, cardul de contact și codul de contact ale persoanei | Se schimbă o dată, la prima deblocare în v3 (secțiunea 2.3). Fișierele sigilate pentru vechiul card se deschid în continuare. Contactele care au vechiul card au nevoie de cel nou înainte ca fișierele de la persoană să poată arăta numele persoanei |
| Depozitul de contacte | Se deschide ca înainte; doar câmpuri opționale noi |
| Cardurile de contact v1 | Se importă ca înainte; fișierele de la acele contacte apar cu expeditor necunoscut până când acestea partajează un card v2 |
| Contactele salvate | Păstrate și li se pot trimite în continuare fișiere (un slot ML-KEM-768 sigilat pentru vechiul DID). Alegerea unui card v2 cu un DID nou în „Actualizează cardul de contact” înlocuiește contactul, păstrându-i numele; compară codul lui de contact. |
| Setările pentru amprentă, față, Face ID și Touch ID | Neschimbate |

### 12.2 Ce se întâmplă la salvare

Aplicația nu rescrie niciodată un pachet existent. Fiecare pachet pe care îl creează începând cu v3 este un pachet v3, inclusiv când o persoană deschide un fișier vechi și îl criptează din nou. Fișierele vechi de pe disc nu sunt schimbate niciodată.

### 12.3 Aplicațiile mai vechi și fișierele noi

- O aplicație mai veche nu poate deschide pachete v3 sau un blob de identitate v2 și refuză un card v2 ca versiune neacceptată (controlat în codul versiunii de producție; controlul versiunilor vechi cu fișierele noi nu testează carduri). Nu se scrie nimic și nu se pierde nimic.
- Cele patru versiuni lansate care au fost controlate, 2.0.0 (versiunea de producție), 0.4.44, 0.4.42 și 0.4.41, refuză fiecare un pachet v3 și nu scriu nimic. (Controlat prin rularea engine-ului fiecăreia pe Mac cu fiecare pachet v3 înghețat: fiecare eșuează cu o eroare care numește engine-ul neacceptat și nu scrie nimic în destinație sau lângă fișier.) Începând cu această versiune, un fișier de la o versiune și mai nouă este raportat ca „Creat cu o versiune mai nouă”.
- Un blob de identitate v2 într-o aplicație mai veche (posibil doar prin revenirea la o versiune anterioară pe o mașină de test) eșuează ca o parolă greșită; cuvintele de recuperare restaurează în continuare identitatea.
- v3 ajunge în fiecare magazin de aplicații separat, pe măsură ce fiecare magazin îl face disponibil. Până când ajunge în magazinul unei persoane, aplicația acelei persoane nu poate deschide fișiere v3, așa cum este descris mai sus, și nu se pierde nimic; după actualizare, aceleași fișiere se deschid.

<details class="checked">
<summary>Cum este controlat</summary>

Fișierele înghețate din fiecare format anterior încă citit (pachete engine 1 și engine 2, bloburi de identitate versiunea 1, cuvinte de recuperare, depozite de contacte, fișiere de setări și un card v1) sunt păstrate neschimbate și deschise de testele fiecărei versiuni noi. Fișierele create de codul versiunii anterioare sunt și ele păstrate și deschise, inclusiv dosarele. Testele controlează că un pachet, un card sau o identitate de la o versiune mai nouă este raportată ca „Creat cu o versiune mai nouă” și că o aplicație mai veche citește numele unei identități versiunea 2 și apoi nu reușește să o deblocheze, cum s-ar întâmpla cu o parolă greșită. Versiunea de producție, 2.0.0, și trei versiuni anterioare, 0.4.44, 0.4.42 și 0.4.41, sunt controlate fiecare că refuză fiecare fișier de test v3 înghețat cu o eroare care numește engine-ul neacceptat, fără să scrie nimic în destinație sau lângă fișier, deschizând totuși fișierele create de codul actual în formatele pe care le cunosc.

</details>

---

## 13. Biblioteci

**Pe scurt.** Doughnut Forge folosește biblioteci open-source bine cunoscute pentru fiecare algoritm și nu își scrie propriile cifruri. Felul în care sunt combinate (secțiunile 4–6) este codul propriu al aplicației.

Din lista blocată de versiuni de biblioteci a aplicației pentru versiunea 3.0.0.

| Scop | Bibliotecă | Versiune |
|---|---|---|
| AES-256-GCM | aes-gcm (RustCrypto) | 0.10.3 |
| Argon2id | argon2 (RustCrypto) | 0.5.3 |
| ML-KEM-768 și ML-KEM-1024 | ml-kem (RustCrypto) | 0.3.2 |
| ML-DSA-87 | ml-dsa (RustCrypto) | 0.1.2 |
| X25519 | x25519-dalek | 2.0.1 |
| Ed25519 | ed25519-dalek | 2.2.0 |
| Curve25519 | curve25519-dalek | 4.1.3 |
| HKDF | hkdf (RustCrypto) | 0.12.4 |
| SHA-256 și SHA-512 | sha2 (RustCrypto) | 0.10.9 |
| Comparație în timp constant | subtle | 2.6.1 |
| Sursa aleatorie a sistemului de operare | getrandom | 0.2.17 (modulul propriu al aplicației pentru valori aleatorii; alte biblioteci aduc în compilare și versiunile 0.3.4 și 0.4.3) |
| Cuvinte de recuperare | bip39 | 2.2.2 |
| Secrete în memorie | secrets (libsodium) | 1.3.0 |
| Ștergerea secretelor din memorie | zeroize | 1.9.0 |
| Comprimare | zstd | 0.13.4 |
| Doar pentru comparația din teste, niciodată în aplicație | libcrux-ml-kem, libcrux-ml-dsa | 0.0.11 |

<details class="checked">
<summary>Cum este controlat</summary>

Versiunile de mai sus sunt citite din lista blocată de biblioteci a aplicației, care fixează versiunea exactă a fiecărei biblioteci în fiecare build. Un test automat controlează că bibliotecile de comprimare rămân la versiunile care remediază avertismentele lor de securitate publicate sau peste ele. Bibliotecile post-cuantice sunt controlate cu datele de test NIST și cu libcrux, așa cum este descris în secțiunea 11.

</details>

---

## Glosar

- **AES-256-GCM.** Un cifru larg folosit, care criptează datele și adaugă un tag de 16 octeți, așa că orice schimbare a datelor criptate face ca ele să nu se mai deschidă. „256” este lungimea cheii în biți.
- **Argon2id.** O funcție de întărire a parolelor care face ca fiecare încercare de ghicire a parolei să coste o cantitate fixă de timp și de memorie.
- **Date asociate (AAD).** Date suplimentare care nu sunt criptate, dar sunt legate de un mesaj criptat, așa că schimbarea lor face ca mesajul să nu se mai deschidă.
- **BIP-39.** Un standard publicat pentru scrierea unui secret ca listă de cuvinte.
- **Card de contact.** Un fișier mic (`.vltc2`) care conține numele și cheile publice ale unei persoane și pe care aceasta îl partajează ca alții să îi poată trimite fișiere.
- **Cod de contact.** 16 caractere create din DID-ul unei identități și, pentru un card nou, din cele două chei de semnare ale ei. Două persoane îl compară față în față sau la telefon, ca să se asigure că un card este cel corect.
- **DEK, cheia pachetului.** Cheia aleatorie care protejează un fișier. Este încuiată separat pentru fiecare persoană căreia îi este destinat fișierul.
- **DID.** Identificator descentralizat: numele public al unei identități, care numește cheile ei publice X25519 și ML-KEM-768.
- **Ed25519.** O schemă de semnătură clasică larg folosită.
- **Cheie efemeră.** O cheie creată nouă pentru o singură utilizare și apoi aruncată.
- **Hash (SHA-256, SHA-512).** O funcție care transformă orice intrare într-o amprentă scurtă, de lungime fixă; schimbarea oricărui octet al intrării schimbă complet amprenta.
- **HKDF.** O funcție standard care transformă un secret în mai multe chei independente, fiecare legată de propria etichetă.
- **Hibrid.** O metodă clasică și o metodă post-cuantică folosite împreună, așa că un atacator trebuie să le spargă pe amândouă. Secțiunea 8 descrie o limită, pentru identitățile al căror DID de dinainte de v3 a fost partajat.
- **Angajamentul cheii.** O valoare stocată într-un fișier, care îl leagă de exact o cheie, astfel încât un fișier să nu poată fi făcut să se deschidă diferit pentru persoane diferite.
- **Slot de cheie.** Partea din antetul unui fișier care conține cheia fișierului, încuiată pentru o persoană.
- **ML-DSA-87.** Schema de semnătură post-cuantică standardizată de NIST în FIPS 204, la cea mai înaltă setare de putere.
- **ML-KEM-768, ML-KEM-1024.** Schimbul de chei post-cuantic standardizat de NIST în FIPS 203. 1024 este cea mai înaltă setare de putere.
- **NIST.** Institutul Național de Standarde și Tehnologie al SUA, care publică standardele post-cuantice folosite aici.
- **Nonce.** Un „număr folosit o singură dată”: o valoare care nu trebuie să se repete niciodată cu aceeași cheie.
- **Post-cuantic.** Proiectat să reziste atacurilor viitoarelor calculatoare cuantice.
- **Cuvinte de recuperare.** Cele 24 de cuvinte care sunt sămânța, notată.
- **Sare.** O valoare aleatorie amestecată la crearea unei chei, astfel încât aceeași parolă sau același secret să dea de fiecare dată o cheie diferită.
- **Sămânță (seed).** Singurul secret de 32 de octeți din care este creată fiecare cheie a unei identități.
- **Canal lateral.** Informație care se scurge din felul în care funcționează un dispozitiv (durată, consum de energie, memorie), nu din ce produce.
- **Semnătură.** O valoare creată cu o cheie privată, pe care o poate controla oricine are cheia publică pereche și care arată că datele semnate nu s-au schimbat de când au fost semnate.
- **X25519.** Un schimb de chei clasic larg folosit, bazat pe curbe eliptice.
- **Zstandard.** O metodă de comprimare, folosită înainte de criptare ca să facă fișierele mai mici.
