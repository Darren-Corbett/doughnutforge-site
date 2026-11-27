---
title: Bílá kniha o zabezpečení Doughnut Forge
description: "Jak Doughnut Forge chrání soubory, klíče a identity: nejprve srozumitelně, pak se všemi technickými podrobnostmi a s tím, jak se každá část kontroluje."
lead: Jak Doughnut Forge chrání soubory, klíče a identity. Každý oddíl začíná srozumitelnými slovy a pak uvádí všechny podrobnosti.
pdf: Stáhnout bílou knihu (PDF)
lang: cs
reference: Toto je překlad. Referenční verzí je anglická verze.
---

## Přehled

**Co Doughnut Forge chrání.** Doughnut Forge šifruje soubory, složky a poznámky tak, aby je mohli otevřít jen lidé, pro které jsou určeny. Běží na Androidu, iPhonu a iPadu, Macu a ve Windows. Nemá žádné servery, žádné účty ani cloudové úložiště. Klíče vznikají v zařízení, soubory se šifrují v zařízení a nic zařízení neopustí, pokud to uživatel sám nesdílí.

**Jak.** Každý člověk má jednu identitu: tajemství z 32 náhodných bajtů, zapsané jako 24 obnovovacích slov. Z něj vznikají všechny klíče tohoto člověka. Když se soubor šifruje, uzamkne se vlastním novým klíčem a tento klíč se pak uzamkne zvlášť pro každou osobu, která smí soubor otevřít. Každý z těchto zámků používá dvě metody současně: dlouho osvědčenou klasickou metodu a postkvantovou metodu navrženou tak, aby odolala útokům budoucích kvantových počítačů. Postkvantové metody jsou standardy NIST (NIST je americký Národní institut pro standardy a technologie, National Institute of Standards and Technology). Útočník by musel prolomit obě, s jedním omezením: u identity, jejíž veřejný název (její DID) z doby před v3 byl sdílen, by budoucí kvantový počítač stále mohl znovu sestavit všechny klíče (oddíl 8, „Slabina nalezená a opravená před vydáním“). Každý nový soubor je navíc dvakrát podepsán osobou, která ho vytvořila, opět jednou klasickou a jednou postkvantovou metodou, a podpisy pokrývají celý soubor. V zařízení je identita uložena uzamčená heslem uživatele, které se zesiluje záměrně pomalou funkcí náročnou na paměť, aby bylo hádání hesel drahé.

**Co uživatel uvidí.** Soubor v novém formátu, který byl změněn, zkrácen, přeskládán nebo smíchán s jiným souborem, se neotevře a nic z něj se neuchová, ledaže uživatel zastaví otevírání složky v průběhu: pak se soubory, které už byly dokončeny, ponechají (oddíl 7.4).

Pokud se na počítači Mac nebo s Windows zastaví samotná aplikace během otevírání souboru (pádem nebo vynuceným ukončením), může ve složce, do které se soubor otevíral, zůstat dočasná kopie už otevřené části, a to do příštího spuštění aplikace. Aplikace si každou takovou kopii zaznamená dříve, než ji vytvoří, a při příštím spuštění ji odstraní; pokud se ke složce nedostane, sdělí uživateli po odemknutí při každém spuštění, kde kopie je, dokud kopie nezmizí (oddíly 4.8 a 8.2). Na iPhonu, iPadu a Androidu aplikace otevírá soubory do vlastní soukromé složky, kterou vyprázdní při každém spuštění.

Aplikace uvede kontakt jako odesílatele pouze tehdy, když je soubor podepsán klíči z nové karty tohoto kontaktu. Jinak ukáže, že odesílatel je neznámý. Jméno je spolehlivé jen do té míry, do jaké je spolehlivá karta: porovnejte kód kontaktu.

**Proti čemu nechrání.**

- Proti zařízení, které už je kompromitované (malware nebo někdo, kdo má zařízení pod kontrolou, zatímco je aplikace odemčená).
- Proti komukoli, kdo má 24 obnovovacích slov, nebo heslo spolu se zařízením; na iPhonu a iPadu se zapnutým Face ID nebo Touch ID také proti komukoli, kdo má zařízení a jeho kód.
- Proti tomu, co příjemci se souborem udělají, jakmile ho otevřou. Příjemci také mohou ostatním ukázat, kdo soubor podepsal.
- Proti tomu, co je vidět zvenčí souboru: jeho velikost, jeho název na disku, jeho časové údaje, kde je uložen a jak se posílá.
- Proti ztrátě hesla, když jsou ztracena i obnovovací slova. Neexistuje žádný server ani jiná cesta zpět.
- Proti budoucímu kvantovému počítači, a to u identity, jejíž DID nebo kontaktní karta z doby před v3 byly sdíleny, u každého souboru staršího formátu (engine 1), jehož hlavička uvádí tento DID, a u souboru poslaného kontaktu známému jen ze staré karty, protože klíč tohoto souboru je uzamčen ke starému DID tohoto kontaktu (oddíl 3.2). Jedinou nápravou pro odhalenou identitu jsou nová obnovovací slova (nová identita). Aktualizace kontaktu jeho novou kartou nepomůže: jeho starý DID byl na staré kartě, takže jeho seed, a s ním i jeho nové klíče, zůstává odhalený. Pozdější soubory ochrání jen to, že si kontakt vytvoří novou identitu a nasdílí její kartu (oddíl 8).
- Proti komukoli, kdo později získá obnovovací slova nebo seed nějaké identity. Neexistuje dopředná bezpečnost (forward secrecy) ani odvolání: soubory jsou zapečetěny k dlouhodobým klíčům každého příjemce, vytvořeným ze seedu (nová je jen strana odesílatele v každém slotu), takže kdokoli, kdo později získá 24 obnovovacích slov nebo seed, může otevřít každý zaznamenaný soubor poslaný této identitě. Uniklou identitu nelze odvolat ani vyměnit jinak než vytvořením nové identity a staré soubory zůstanou pod tou starou čitelné.
- Proti slabinám v algoritmech, které zatím nikdo nenašel. Použití dvou metod současně omezuje škodu, pokud je jedna z nich prolomena (u identit, kterých se netýká omezení výše); nemůže vyloučit chyby v obou.

**Co je nového v kryptografickém formátu v3.** v3 je nový formát souborů, nová kontaktní karta, nový kód kontaktu a nový způsob ukládání identity pod heslem. Ke každé identitě přidává ML-KEM-1024 a ML-DSA-87 (nejsilnější nastavení standardů ML-KEM a ML-DSA od NIST), podepisuje celý soubor klasickým i postkvantovým podpisem, váže každou část souboru ke všem ostatním částem, ukazuje jen přibližný rozsah toho, pro kolik lidí je soubor určen a jak dlouhý je jeho název (počet příjemců známých jen ze staré karty je stále vidět přesně), a ukládá identitu s mnohem silnějším nastavením hesla. Klíče X25519 a Ed25519 každé identity také vytváří ze seedu pomocí vlastních štítků, takže DID a kód kontaktu každé identity se jednou změní (oddíl 2.3). Každý soubor `.vlt2` vytvořený dřívější verzí se dál otevírá.

**O tomto dokumentu.** Popisuje Doughnut Forge 3.0.0, vydání, které zavádí kryptografický formát v3. Doughnut Forge neprošel žádným externím bezpečnostním auditem: audit lidskými kryptografy zatím neproběhl. Posouzení popsaná v oddílu 11.7 provedli posuzovatelé AI (umělé inteligence). Každý oddíl začíná krátkým shrnutím srozumitelnými slovy, pak uvádí všechny technické podrobnosti a končí částí „Jak se to kontroluje“: co bylo testováno a jak. Na konci je slovníček pojmů. V tomto dokumentu otevření souboru znamená to, co v aplikaci dělá Dešifrovat.

---

## 1. Principy návrhu

**Stručně.** Doughnut Forge pracuje výhradně v zařízení, vytváří všechny klíče z jednoho tajemství a u každého nového souboru a každé nové kontaktní karty používá společně dlouho zavedenou („klasickou“) metodu a postkvantovou metodu. Je postaven na zveřejněných, široce používaných standardech a odmítne jakýkoli soubor, kartu nebo identitu, jejichž struktura přesně neodpovídá jejich formátu.

1. **Vždy offline.** Aplikace sama nenavazuje žádná síťová spojení: žádný účet, žádné přihlašování, žádná analytika, žádná hlášení o pádech, žádné kontroly aktualizací. (Apple, Google a Microsoft mohou hlášení o pádech shromažďovat prostřednictvím operačního systému, pokud to uživatel povolí ve vlastním nastavení systému; aplikace sama nic neposílá. Aby se taková hlášení dala přečíst, obsahuje každé sestavení pro iPhone a iPad názvy vlastních funkcí aplikace, které spolu s nahráním dostane jen Apple. Sestavení 3.0.0 pro Mac je neobsahuje.) Neexistuje server, který by mohl držet klíče, vidět, kdo s kým komunikuje, nebo být donucen cokoli vydat. Na iPhonu, iPadu a Androidu je Doughnut Forge zdarma ke stažení i k používání, včetně šifrování textu a otevírání všeho, co vám někdo pošle. Šifrování souborů, fotek a videí je jednorázový nákup. Nákup celý vyřizuje App Store nebo Google Play: s obchodem komunikuje vlastní aplikace obchodu a operační systém. Aplikace se systému ptá na cenu, na nákupní okno obchodu a na to, zda je nákup vlastněn; na Androidu nákup také potvrzuje. Na iPhonu a iPadu aplikace počítá jen s nákupy, které App Store podepsal a StoreKit v zařízení zkontroloval. Na Androidu aplikace v zařízení kontroluje každý nákup proti podpisu Google Play pomocí veřejného klíče aplikace z Google Play. Dělá to dřív, než se zapne šifrování souborů nebo než se nákup potvrdí Google Play. Nákup, který kontrolou neprojde, se vůbec nepočítá. Na iPhonu, iPadu a Androidu je uložený nákup zapečetěn klíčem uchovávaným v zabezpečeném úložišti zařízení. Pokud pečeť nesouhlasí, šifrování souborů počká, dokud nákup nepotvrdí obchod. Šifrování textu a otevírání všeho, co uživatel dostane, dál fungují. Apple nebo Google vidí, že účet obchodu nákup provedl, jako u každého nákupu; žádný z nich nevidí soubory, klíče, kontakty ani identity a aplikace žádnému z nich nic neposílá. Na iPhonu a iPadu se za nákup počítá i zkontrolovaný záznam App Store o prvním stažení před verzí 3.0.0. Šifrování souborů se znovu zablokuje jen tehdy, když sám obchod ohlásí, že za nákup byly vráceny peníze nebo že už není vlastněn; když obchod není dostupný, nic se nemění. Šifrování textu a otevírání všeho, co uživatel dostane, se nikdy nezablokují. Mac a Windows jsou placené aplikace, koupené jednou v jejich obchodech, bez nákupu v aplikaci. Čím se to dokládá, se liší podle platformy. Na všech platformách vlastní kód aplikace neobsahuje žádná síťová volání a nepoužívá žádný síťový plugin a zásady obsahu aplikace (content policy) dovolují jejím obrazovkám připojit se jen k vlastnímu jádru aplikace. Na Androidu navíc vydaná sestavení vynechávají oprávnění k používání internetu a k zobrazení síťových připojení. Sám Android tak zablokuje jakékoli spojení z aplikace, včetně knihovny pro nákupy. Na Macu, iPhonu, iPadu a ve Windows systém spojení neblokuje (nastavení sandboxu aplikace pro Mac povoluje odchozí spojení), takže tam to stojí jen na kódu aplikace.
2. **Jedna identita z jednoho tajemství.** Identita člověka je jedno 256bitové náhodné tajemství, nazývané seed. Z něj vzniká každý soukromý klíč, takže 24 obnovovacích slov obnoví všechny klíče, a to v jakémkoli zařízení.
3. **Ve výchozím stavu hybridní.** „Hybridní“ znamená dvě metody použité společně. Každá výměna klíčů (krok, který příjemci, a jen tomuto příjemci, umožní získat klíč souboru) používá společně klasický a postkvantový algoritmus a každý podpis v3 se vytváří dvakrát, jednou každým z obou druhů. Útočník musí prolomit obě metody, s výjimkou identity, jejíž DID z doby před v3 byl sdílen: toto omezení popisuje oddíl 8.
4. **Standardní součásti, žádná nová primitiva.** Primitivum je základní kryptografický stavební prvek, například šifra. Doughnut Forge používá AES-256-GCM, X25519, Ed25519, ML-KEM (FIPS 203), ML-DSA (FIPS 204), SHA-2, HKDF a Argon2id z udržovaných open-source knihoven v jazyce Rust. Kombinuje je; nevymýšlí vlastní šifry.
5. **Jeden klíč pro jeden účel.** Každý klíč slouží jedinému účelu a od všech ostatních ho odděluje vlastní štítek v HKDF (standardní funkce, která z jednoho tajemství vytvoří několik nezávislých klíčů).
6. **Odmítnout, nehádat.** Balíček v3, karta v2 nebo identita, jejichž struktura přesně neodpovídá formátu, jsou odmítnuty. (Zapečetěná metadata a uložená identita jsou ve formátu JSON: jejich čtečky vyžadují jejich pole a všechna ostatní ignorují; oddíly 4.2 a 5.2.) Nic ze souboru se nezobrazí na obrazovce, nepojmenuje ani neuchová, dokud neprojdou všechny kontroly (výjimky uvádí oddíl 4.8).
7. **Soubory vytvořené dřívějšími verzemi se otevřou navždy.** Každý formát, který aplikace kdy zapsala do souboru `.vlt2`, včetně v3, zůstává čitelný. Žádné obnovovací slovo se nikdy nemění. v3 dělá u klíčů jednu výjimku: klíče X25519 a Ed25519, a s nimi DID a kód kontaktu, se jednou změní, aby se opravila slabina (oddíl 8); soubory zapečetěné ke starým klíčům se stále otevřou.
8. **Jádro si vše kontroluje samo.** Jádro aplikace, napsané v jazyce Rust, nedůvěřuje tomu, co posílají obrazovky aplikace: při odemykání si uloženou identitu čte samo a kontroluje každou cestu, každý klíč a každý podpis. Identitu, kterou samo vytvořilo, ukládá ve čtyřech okamžicích: když je identita vytvořena (po kontrole obnovovacích slov, nebo když ji uživatel přeskočí), obnovena, dostane nové heslo nebo je při odemknutí přepsána (oddíl 5.3). Kromě jejího vymazání, když uživatel identitu smaže (Smazat identitu, což jádro dovolí jen tehdy, když je tato identita odemčená), je jedinou další změnou, kterou ukládá, nový název uložené identity. Název je jediná část uložené identity, která pochází od obrazovek; jádro ho kontroluje podle pravidel pro názvy, když je identita vytvořena, obnovena nebo přejmenována. Nikdy neuloží identitu, kterou pošlou obrazovky, a nikdy neuloží přes jinou uloženou identitu.

<details class="checked">
<summary>Jak se to kontroluje</summary>

Automatické testy čtou nastavení aplikace pro Android a kontrolují, že vydaná sestavení vynechávají oprávnění k používání internetu a k zobrazení síťových připojení. Knihovna pro nákupy by přidala obě. Zásady obsahu aplikace, nastavené v její konfiguraci, dovolují jejím obrazovkám připojit se jen k vlastnímu jádru aplikace; žádný automatický test je nečte. Automatické testy kontrolují, že příkazy pro odemknutí nepřebírají od obrazovek žádnou identitu a místo toho čtou tu uloženou. Další testy kontrolují, že žádný příkaz neuloží identitu poslanou obrazovkami, že vytvoření uloží přesně tu identitu, kterou vytvořilo jádro, a to až po kontrole obnovovacích slov nebo poté, co se uživatel rozhodne ji přeskočit, že obnovení přes jinou uloženou identitu je odmítnuto a nic neotevře a že vytvoření i obnovení odmítnou název, který pravidla aplikace pro názvy odmítají (bez ohledu na mezery, tabulátory a konce řádků na začátku a na konci: více než 64 znaků, nic viditelného, nebo řídicí či směrový znak), dřív než vznikne jakýkoli klíč nebo se použije jakékoli obnovovací slovo. Automatické testy kontrolují, že jádro aplikace šifrování souborů odmítá, dokud je zablokované, ať obrazovky pošlou cokoli, že text se nikdy nezablokuje a že na Macu a ve Windows se nikdy nic nezablokuje. Na iPhonu a iPadu testy kontrolují, že zkontrolovaný záznam App Store o prvním stažení před verzí 3.0.0 se počítá jako nákup. Testy také kontrolují, že šifrování souborů se znovu zablokuje jen na jasnou odpověď samotného obchodu (na Androidu jen tehdy, když Google Play odpoví a nákup v seznamu není; nikdy při chybě, bez připojení ani při nejasné odpovědi), a že nákup se potvrdí až tehdy, když ho Google Play ohlásí jako zaplacený. Další testy kontrolují, že uložený nákup a jeho zapečetěná kopie se vždy zapisují společně. Klíč, který na chvíli nelze přečíst, nikdy nic nezablokuje. Pokud klíč chybí nebo byl uložený nákup změněn mimo aplikaci, šifrování souborů čeká na odpověď obchodu. Další testy kontrolují, že každý nákup na Androidu se zkontroluje proti podpisu Google Play dřív, než se započítá nebo potvrdí. Nákup, který kontrolou neprojde, šifrování souborů nikdy nezapne a nikdy ho znovu nevypne. Na iPhonu a iPadu kontrolu provádí sám StoreKit; testy pokrývají, jak jádro aplikace použije jeho odpověď, ne kód ve Swiftu, který ji čte. Každý z ostatních principů se kontroluje v oddílu, který ho popisuje.

</details>

---

## 2. Klíče z obnovovacích slov

**Stručně.** Identita člověka je jedno tajemství z 32 náhodných bajtů. 24 obnovovacích slov je totéž tajemství zapsané jako slova, takže obnoví všechny klíče. v3 přidává dva nové klíče vytvořené ze stejného tajemství a oba klasické klíče z něj nyní vytváří pomocí vlastních štítků, místo aby jako klíč používala samotné tajemství. Nikdo nepotřebuje novou zálohu. Veřejný název identity (její DID) a její kód kontaktu se jednou změní, a to ve v3.

### 2.1 Seed

Identita je jeden 32bajtový seed, který se při vytvoření identity získá z bezpečného zdroje náhodnosti operačního systému. 24 obnovovacích slov je tento seed zapsaný slovy z anglického seznamu BIP-39 (zveřejněný standardní seznam 2 048 slov): slova kódují samotný seed spolu s kontrolním součtem BIP-39, takže obnovení ze slov vrátí přesně stejných 32 bajtů.

Seed se nikdy neukládá v čitelné podobě. V zařízení je uložen jen uvnitř blobu identity, zapečetěný pod heslem uživatele (oddíl 5). Když je aplikace odemčená, je držen v uzamčené, chráněné paměti (kterou poskytuje knihovna libsodium) a při uzamčení aplikace se vymaže.

### 2.2 Co vzniká ze seedu

<figure class="diagram">
<svg viewBox="0 0 810 515" role="img" aria-labelledby="keys-title">
<title id="keys-title">Každý klíč vzniká ze seedu a seed je 24 obnovovacích slov</title>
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
<text x="110" y="35" text-anchor="middle">24 obnovovacích slov</text>
<text x="122" y="80" font-size="12" fill="#64748b">BIP-39: stejných 32 bajtů</text>
<text x="110" y="125" text-anchor="middle">Seed (32 bajtů)</text>
<text x="122" y="170" font-size="12" fill="#64748b">HKDF, štítek: doughnut-forge v3 x25519 secret</text>
<text x="480" y="181">Pár klíčů X25519 (změněn ve v3)</text>
<text x="122" y="214" font-size="12" fill="#64748b">HKDF, štítek: doughnut-forge v3 ed25519 seed</text>
<text x="480" y="225">Podpisový klíč Ed25519 (změněn ve v3)</text>
<text x="122" y="258" font-size="12" fill="#64748b">HKDF, štítek: doughnut-forge ml-kem-768 seed</text>
<text x="480" y="269">Pár klíčů ML-KEM-768</text>
<text x="122" y="302" font-size="12" fill="#64748b">HKDF, štítek: doughnut-forge v3 ml-kem-1024 seed</text>
<text x="480" y="313">Pár klíčů ML-KEM-1024 (nový ve v3)</text>
<text x="122" y="346" font-size="12" fill="#64748b">HKDF, štítek: doughnut-forge v3 ml-dsa-87 seed</text>
<text x="480" y="357">Pár klíčů ML-DSA-87 (nový ve v3)</text>
<text x="122" y="390" font-size="12" fill="#64748b">HKDF, štítek: doughnut-forge contact-store v1</text>
<text x="480" y="401">Klíč úložiště kontaktů</text>
<text x="122" y="434" font-size="12" fill="#64748b">HKDF, štítek: doughnut-forge contact-store id v1</text>
<text x="480" y="445">Název souboru úložiště kontaktů</text>
<text x="480" y="491">DID (veřejný název identity)</text>
</g></svg>
</figure>

| Klíč | Jak vzniká | Od | Mění se ve v3? |
|---|---|---|---|
| **Pár klíčů X25519** | HKDF-SHA256 (bez soli, seed, štítek `doughnut-forge v3 x25519 secret`) na 32 bajtů, použité jako tajemství X25519 (knihovna X25519 ho upraví metodou clamping, jak stanoví RFC 7748). Před v3: tajemstvím X25519 byl samotný seed | **v3** | Změněn |
| **Podpisový klíč Ed25519** | HKDF-SHA256 (bez soli, seed, štítek `doughnut-forge v3 ed25519 seed`) na 32 bajtů, použité jako tajný klíč Ed25519 (RFC 8032). Před v3: tajným klíčem Ed25519 byl samotný seed | **v3** | Změněn |
| Pár klíčů ML-KEM-768 | HKDF-SHA256 (bez soli, seed, štítek `doughnut-forge ml-kem-768 seed`) na 64 bajtů, použité jako seed podle FIPS 203 (d, pak z) | první vydání | Ne |
| DID | `did:forge:z` + base58 (bitcoinová abeceda) z 1 218 bajtů (0x12 0x01, veřejný klíč X25519, veřejný klíč ML-KEM-768) | první vydání | Stejná struktura; ve v3 se jednou změnil, protože jeho veřejný klíč X25519 je ten nový |
| Klíč úložiště kontaktů | HKDF-SHA256 (bez soli, seed, štítek `doughnut-forge contact-store v1`) na 32 bajtů | 0.4.x | Ne |
| Název souboru úložiště kontaktů | 8 bajtů z HKDF-SHA256 (bez soli, seed, štítek `doughnut-forge contact-store id v1`) | 0.4.x | Ne |
| **Pár klíčů ML-KEM-1024** | HKDF-SHA256 (bez soli, seed, štítek `doughnut-forge v3 ml-kem-1024 seed`) na 64 bajtů, použité jako seed podle FIPS 203 (d, pak z) | **v3** | Nový |
| **Pár klíčů ML-DSA-87** | HKDF-SHA256 (bez soli, seed, štítek `doughnut-forge v3 ml-dsa-87 seed`) na 32 bajtů, použité jako seed podle FIPS 204 (ξ) | **v3** | Nový |

DID (decentralizovaný identifikátor) je veřejný název identity: řetězec, který může mít kdokoli a který uvádí dva veřejné klíče daného člověka (X25519 a ML-KEM-768). Pár klíčů je soukromý klíč, uchovávaný v tajnosti, a jeho veřejný klíč, který lze sdílet.

### 2.3 Co to znamená

- **Co zůstává.** Klíč ML-KEM-768, klíč úložiště kontaktů a název souboru úložiště kontaktů jsou bajt po bajtu stejné, jaké vytváří každá vydaná verze, která je má.
- **Žádný klíč, který v3 zveřejňuje nebo používá pro nové soubory, není samotný seed.** Před v3 byl samotný seed tajemstvím X25519 a tajným klíčem Ed25519. Ve v3 vzniká každý klíč ze seedu pomocí HKDF s vlastním štítkem. Proč, vysvětluje oddíl 8 („Slabina nalezená a opravená před vydáním“).
- **Nikdo nevytváří novou zálohu.** Nové klíče X25519, Ed25519, ML-KEM-1024 a ML-DSA-87 vznikají ze stejného seedu pomocí vlastních štítků, takže je obnoví obnovovací slova, která lidé už mají.
- **Nové štítky se používají jednou.** Každý nový štítek se v aplikaci vyskytuje právě jednou a liší se od všech ostatních štítků.
- **Pevně navždy.** Čtyři nové štítky, 64bajtová podoba seedu ML-KEM a 32bajtová podoba seedu ML-DSA se po vydání v3 nemohou změnit, protože jejich změna by změnila klíče každé identity.
- **DID a kódy kontaktu se jednou změní.** DID stále uvádí jen veřejný klíč X25519 a veřejný klíč ML-KEM-768, ve stejné struktuře. Ve v3 je jeho veřejný klíč X25519 ten nový, vytvořený pomocí HKDF, a jeho klíč ML-KEM-768 se nemění, takže DID každé identity, a s ním i její kód kontaktu, se jednou změní, a to ve v3. Při prvním odemknutí ve v3 se uložená identita přepíše tak, aby uváděla nový DID (oddíl 5.3). Klíče ML-KEM-1024 a ML-DSA-87 se přenášejí na kontaktní kartě v2 (oddíl 6), ne v DID.
- **Staré soubory se stále otevřou.** Soubory vytvořené před v3 byly zapečetěny ke starému klíči X25519. Aplikace stále vytváří starý klíč ze seedu (samotný seed použitý jako tajemství X25519), jen v paměti, aby otevřela soubory k němu zapečetěné (soubory vytvořené před v3 a nové soubory od lidí, kteří ještě mají starou kartu) a aby rozpoznala starý DID, a poté ho zahodí. Nikdy se nezveřejňuje: nikdy se nevloží do DID, kontaktní karty, kódu kontaktu ani souboru a aplikace odmítne vytvořit kartu nebo kód kontaktu pro starý DID.
- **Omezení.** DID nebo kartu sdílené před v3 nelze vzít zpět. U identity, jejíž starý DID byl sdílen, oprava slabinu neodstraní; odstraní ji jen nová obnovovací slova (nová identita) (oddíl 8).

<details class="checked">
<summary>Jak se to kontroluje</summary>

Testovací identity vytvořené dřívějšími vydáními jsou uchovány jako zmrazené soubory a automatické testy kontrolují, že každý klíč, který se nezměnil, je stále přesně stejný a že starý DID se stále rozpoznává jako vlastní DID dané identity. Nové veřejné klíče X25519 a Ed25519 a nový DID se porovnávají s hodnotami spočítanými samostatně, generátorem, který spouští HKDF sám, a ne přes kód aplikace. Další testy kontrolují, že žádná zveřejněná hodnota (DID, karta v2, klíče, které pokrývá kód kontaktu, balíček) nesdílí se seedem, novými tajemstvími ani starými veřejnými klíči žádný úsek 8 bajtů; že kód aplikace používá seed přímo jako klíč jen v jednom modulu, v tom, který otevírá a rozpoznává to, co bylo vytvořeno před v3; a simulují útok popsaný v oddílu 8: ze starého DID kandidátní seedy najdou skutečný seed a z nového DID ho nenajde žádný z nich. Dva nové postkvantové klíče jsou připnuty k pevným očekávaným hodnotám. Druhá, nezávislá implementace ML-KEM a ML-DSA (používaná jen k testování, nikdy v aplikaci) vytváří nové klíče ze stejných seedů sama a musí dostat totožné klíče. Test také čte kód aplikace a kontroluje, že každý nový štítek se používá právě jednou a liší se od všech ostatních štítků.

</details>

---

## 3. Algoritmy a proč byl zvolen každý z nich

**Stručně.** Soubory se zamykají šifrou AES-256, nejrozšířenější moderní šifrou. Klíč ke každému souboru je chráněn dvakrát, jednou dlouho osvědčenou metodou a jednou novější metodou navrženou tak, aby odolala budoucím kvantovým počítačům, a každý soubor je stejnými dvěma způsoby podepsán. Hesla se zesilují funkcí, kvůli které každý pokus o uhodnutí stojí čas a paměť. Přesné názvy jsou v tabulce níže.

| Úkol | Algoritmus | Parametry |
|---|---|---|
| Šifrování obsahu, metadat, slotů klíčů, traileru a identity | AES-256-GCM | 256bitový klíč, 96bitová nonce, 128bitový tag |
| Výměna klíčů s příjemcem | X25519 + ML-KEM-1024 (ML-KEM-768 pro kontakty známé ze staré karty) | ML-KEM-1024: kategorie NIST 5 (ML-KEM-768: kategorie 3); X25519 přibližně 128 bitů (klasicky) |
| Podpisy souborů a karet | Ed25519 + ML-DSA-87, vyžadovány oba | kategorie NIST 5 pro ML-DSA-87 |
| Z hesla na klíč | Argon2id | 256 MiB, 3 průchody, 1 dráha (nové identity a každá identita po prvním odemknutí ve verzi 3.0.0) |
| Odvozování a označování klíčů | HKDF-SHA256 | RFC 5869 |
| Haše | SHA-512 (haš hlavičky, transkript obsahu), SHA-256 (uvnitř HKDF, vazba slotu, kódy kontaktů) | |

Bezpečnostní kategorie NIST jsou od 1 do 5; kategorie 5 je nejvyšší, svou silou srovnatelná s AES-256.

### 3.1 AES-256-GCM

AES-GCM je nejrozšířenější šifra svého druhu, je rychlá na všech platformách, na kterých aplikace běží, a sama kontroluje svůj výstup: každá zašifrovaná zpráva nese 16bajtový tag a jakákoli změna zašifrovaných bajtů nebo dodatečných dat, která jsou k nim vázaná (přidružená data), způsobí, že dešifrování selže. 256bitový klíč nechává velkou rezervu, a to i proti kvantovému počítači, na kterém běží Groverovo vyhledávání, nejlepší známý kvantový útok na šifry, jako je AES.

AES-GCM má dvě známá slabá místa a v3 obě uzavírá už svým návrhem:

- **Opakovaná nonce je fatální.** Nonce je „číslo použité jednou“: hodnota, která se pod stejným klíčem nesmí nikdy opakovat. Ve v3 každý klíč, který používá pevnou nonce, šifruje právě jednu zprávu (každý slot klíče, metadata a trailer); blob identity používá při každém zabalení novou náhodnou nonce a novou sůl; úložiště kontaktů používá při každém uložení pod jedním dlouhodobým klíčem novou náhodnou 96bitovou nonce, přičemž pravděpodobnost opakování je při počtu uložení, který člověk provede, zanedbatelná; a klíč bloků používá 64bitový čítač, který odmítne přetečení (oddíl 4.6).
- **AES-GCM se nezavazuje ke svému klíči.** Jeden šifrový text lze sestavit tak, aby se dešifroval pod dvěma různými klíči. v3 ukládá závazek (commitment) ke klíči souboru do hlavičky, do podepsané části, a čtečka ho zkontroluje dříve, než čemukoli dešifrovanému začne důvěřovat (oddíl 4.5).

### 3.2 X25519 + ML-KEM-1024 (a ML-KEM-768)

Kopii klíče souboru pro každého příjemce chrání dvě výměny klíčů současně: X25519 (Diffie-Hellman na eliptických křivkách, dobře prozkoumaný a široce nasazený) a ML-KEM (mechanismus zapouzdření klíče založený na mřížkách, který NIST standardizoval ve FIPS 203). Obě sdílená tajemství se kombinují tak, aby výsledek podle návrhu zůstal tajný, dokud je bezpečné alespoň jedno z nich (oddíl 4.4). X25519 chrání pro případ, že se později najde chyba v mladém postkvantovém algoritmu; ML-KEM chrání před budoucím kvantovým počítačem schopným prolomit X25519. Od v3 to platí, protože prolomení klíče X25519 nějaké identity dá jen tento klíč, který vzniká ze seedu pomocí HKDF, a ne samotný seed. Neplatí to pro identitu, jejíž DID z doby před v3 byl sdílen, ani pro soubory engine 1, jejichž hlavička uvádí tento starý DID: tam by kvantový počítač mohl získat seed a s ním i klíče ML-KEM (oddíl 8, „Slabina nalezená a opravená před vydáním“).

v3 používá pro každou identitu **ML-KEM-1024** (bezpečnostní kategorie NIST 5, sada parametrů, kterou uvádí sada CNSA 2.0 americké agentury NSA). **ML-KEM-768** (kategorie 3) se dál používá jen v jednom případě: při posílání kontaktu, kterého aplikace zná jen ze staré karty (v1), a jehož klíč ML-KEM-1024 proto nemá. Klíč ML-KEM-768 tohoto kontaktu pochází z jeho DID. Když kontakt nasdílí kartu v2, „Aktualizovat kontaktní kartu“ jí nahradí starý kontakt a zachová jméno kontaktu a soubory poslané tomuto kontaktu pak používají ML-KEM-1024. Pokud se karta místo toho přidá pomocí „Přidat kontakt“ jako samostatný kontakt, starý kontakt zůstane, označený „Stará karta: požádejte o novou“, a soubory poslané jemu stále používají tento druh slotu, dokud není odstraněn. Slot tohoto druhu má vlastní omezení: je zapečetěn ke klíči X25519 ve starém DID kontaktu, což je přímo použitý seed tohoto kontaktu (oddíl 8, „Slabina nalezená a opravená před vydáním“). Dostatečně velký kvantový počítač nebo klasické prolomení Curve25519 by mohly ze starého DID získat seed tohoto kontaktu a slot otevřít, takže u tohoto slotu nedává hybridní řešení proti takovému útočníkovi žádnou ochranu, ani když odesílatel používá v3. Aktualizace kontaktu jeho novou kartou to neodstraní: jeho starý DID byl na staré kartě, takže jeho seed, a s ním i jeho nové klíče, zůstává odhalený. Pro pozdější soubory to odstraní jen to, že si kontakt vytvoří novou identitu (nová obnovovací slova) a nasdílí její kartu.

### 3.3 Ed25519 + ML-DSA-87

Každý soubor v3 a každá kontaktní karta v2 nese dva podpisy téže zprávy: Ed25519 (RFC 8032) a ML-DSA-87 (FIPS 204, kategorie NIST 5, sada parametrů uvedená v CNSA 2.0). ML-DSA-87 se používá jako čisté ML-DSA (externí rozhraní FIPS 204 s kontextovým řetězcem), ne jako HashML-DSA. Oba podpisy musí projít; pokud kterýkoli selže, soubor nebo karta jsou odmítnuty. Padělatel proto musí prolomit klasické i postkvantové schéma, se stejným omezením: u identity, jejíž DID z doby před v3 byl sdílen, má kvantový počítač, který získá seed, i oba podpisové klíče (oddíl 8).

- Podpisy Ed25519 se kontrolují ve striktním režimu, který odmítá podpisy zapsané v nestandardní podobě a veřejné klíče malého řádu (slabé klíče, se kterými může podpis projít pro více než jednu zprávu).
- ML-DSA-87 podepisuje a kontroluje s vlastním kontextovým řetězcem pro každé použití (`doughnut-forge v3 package`, `doughnut-forge card v2`), takže podpis vytvořený pro jeden účel nelze znovu použít pro jiný.

### 3.4 Hedged podepisování ML-DSA

ML-DSA může podepisovat deterministicky, nebo „hedged“, kdy do každého podpisu přimíchá 32 nových náhodných bajtů. v3 podepisuje vždy hedged, s náhodnými bajty z jediného zdroje náhodnosti aplikace (oddíl 10), nikdy z vlastního generátoru knihovny. Hedged podepisování je výchozí volbou FIPS 204 a ztěžuje útoky na podepisování pomocí vyvolaných chyb a postranních kanálů. Podepisování Ed25519 je deterministické, jak ho definuje RFC 8032.

### 3.5 Argon2id

Heslo, které chrání identitu, se zesiluje funkcí Argon2id (RFC 9106), doporučenou variantou Argon2, paměťově náročné funkce, která vyhrála soutěž Password Hashing Competition. Paměťově náročná znamená, že každý pokus o uhodnutí hesla potřebuje velký blok paměti, což omezuje, o kolik rychleji může hádat specializovaný hardware. Nové identity a každá identita po prvním odemknutí ve verzi 3.0.0 používají **256 MiB paměti, 3 průchody a 1 dráhu**, s novou 16bajtovou solí (náhodná hodnota, díky které je klíč každé uložené identity jiný, i při stejném heslu) a 32bajtovým výstupem (oddíl 5). Nastavení bylo zvoleno s důrazem na sílu před rychlostí a změřeno na Macu, v emulátoru Androidu, na Pixel 6a a v simulátoru iOS (oddíl 9.6).

### 3.6 SHA-256, SHA-512 a HKDF

Hašovací funkce převede libovolný vstup na krátký otisk pevné délky; změna kteréhokoli bajtu vstupu otisk úplně změní.

- **HKDF-SHA256** převede jedno tajemství na několik nezávislých klíčů, z nichž každý je vázán na vlastní štítek. v3 ji používá pro nové klíče identity, podklíče souboru, závazek a klíč pro zabalení každého slotu.
- **SHA-512** hašuje celou hlavičku (`H_hdr`) a proud zašifrovaných bloků (transkript `T`); tyto haše jsou podepsány. Její 64bajtový výstup dává velkou rezervu proti kolizím.
- **SHA-256** hašuje veřejný klíč ML-KEM příjemce a šifrový text uvnitř vazby slotu a vytváří kódy kontaktů.

### 3.7 Poznámka ke knihovnám

Postkvantový kód pochází z knihoven RustCrypto `ml-kem` a `ml-dsa`. Obě jsou mladé: žádná z nich ještě nedosáhla verze 1.0 (`ml-kem` 0.3.x, `ml-dsa` 0.1.x). Proto se obě na každé testovací platformě kontrolují proti vlastním testovacím datům NIST a proti druhé, nezávislé implementaci (libcrux) (oddíl 11). libcrux se používá jen v testech a nikdy není součástí aplikace.

<details class="checked">
<summary>Jak se to kontroluje</summary>

ML-KEM-768, ML-KEM-1024 a ML-DSA-87 se kontrolují proti testovacím datům zveřejněným NIST: generování klíčů, zapouzdření a dekapsulace, podepisování i kontrola podpisů musí dát přesně odpovědi NIST. Navíc se křížově kontrolují proti libcrux, druhé, nezávislé implementaci: pro 3 pevné a 200 nových náhodných seedů musí obě dát totožné klíče, šifrové texty, sdílená tajemství a podpisy a každá musí přijmout výstup té druhé. Automatické testy kontrolují, že podpis Ed25519 vytvořený se slabým veřejným klíčem (malého řádu), který by prostá kontrola přijala pro jakoukoli zprávu, je odmítnut, že podpis ML-DSA-87 vytvořený bez kontextového řetězce je odmítnut a že dva podpisy téže zprávy se liší (protože podepisování je hedged), přičemž oba projdou.

</details>

---

## 4. Formát souborů v3

**Stručně.** Soubor v3 má čtyři části: krátký úvod, hlavičku, která obsahuje uzamčené kopie klíče souboru, zašifrovaný obsah po kusech a závěrečný blok s podpisy. Každá část je vázána ke všem ostatním, takže žádný kus nelze změnit, přesunout, odstranit ani převzít z jiného souboru, aniž by byl soubor odmítnut. Hlavička je doplněna výplní, takže ukazuje jen přibližný rozsah toho, pro kolik lidí je soubor určen a jak dlouhý je jeho název. Jedna výjimka: počet příjemců známých jen ze staré karty je vidět přesně (oddíl 4.3).

Soubor v3 (dále nazývaný balíček) je jeden soubor, nebo u poznámky tytéž bajty jako text: standardní Base64 s výplní (RFC 4648), na samostatném řádku mezi `-----BEGIN FORGE ENCLAVE-----` a `-----END FORGE ENCLAVE-----`. Obsah (payload) uvnitř tvoří surové bajty souboru, složka zabalená jako archiv tar, nebo text poznámky v UTF-8 (oddíl 4.6). Zachovává magickou hodnotu `VLT2` (čtyři bajty, které označují typ souboru) a příponu `.vlt2`, takže registrace souborů na všech platformách zůstávají beze změny, a ve své preambuli uvádí „engine 3“.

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

Celá čísla jsou v pořadí little-endian, pokud nejsou označena BE (big-endian). `||` znamená spojení.

### 4.1 Část A: preambule (12 bajtů)

| Posun | Velikost | Pole | Hodnota |
|---|---|---|---|
| 0 | 4 | magic | `VLT2` |
| 4 | 2 | engine | 3 |
| 6 | 2 | suite | 1 |
| 8 | 4 | header_len | délka části B, nejvýše 10 MiB |

**Suite 1** tvoří: sloty klíčů X25519 + ML-KEM-1024 (kind 2) nebo X25519 + ML-KEM-768 (kind 1), AES-256-GCM, HKDF-SHA256, haš hlavičky a transkript SHA-512 a podpisy Ed25519 + ML-DSA-87. Čtečka přijímá jen sady (suite), které zná (dnes suite 1), a jakoukoli jinou ohlásí jako „Vytvořeno novější verzí“, a to dříve, než vyzkouší jakýkoli klíč. Pozdější sadu (například záložní výměnu klíčů) lze přidat bez další verze engine.

### 4.2 Část B: hlavička

| Velikost | Pole | Poznámky |
|---|---|---|
| 32 | file_salt | nová náhodná hodnota; sůl pro každé HKDF níže |
| 2 | slot_count | zaokrouhlený počet (oddíl 4.3), 4 až 1 024 |
| slot_count × 1 169 nebo 1 649 | slots | zamíchané; viz 4.4 |
| 32 | commitment | HKDF(klíč balíčku, file_salt, `doughnut-forge v3 commit`) |
| 4 | meta_len | délka meta_ct (metadata s výplní + 16bajtový tag) |
| meta_len | meta_ct | AES-256-GCM(K_meta, nonce z 12 nulových bajtů, metadata s výplní): šifrový text \|\| 16bajtový tag |

Metadata jsou zapečetěna s celou částí A a s částí B až po závazek včetně jako přidruženými daty, takže změněná sůl, změněný slot, počet nebo závazek způsobí, že se metadata neotevřou.

Samotná metadata jsou malý objekt JSON v UTF-8 s těmito poli:

| Pole | Hodnota |
|---|---|
| `real_name` | původní název (řetězec) |
| `original_extension` | jeho přípona (řetězec), nebo `null` |
| `mime_type` | pevný typ média (řetězec): `application/octet-stream` pro soubor, `application/x-tar` pro složku, `text/plain` pro poznámku |
| `lucide_icon` | název ikony (řetězec) |
| `payload_type` | `"text"` (poznámka), `"file"` nebo `"directory"` (složka) |

Čtečka tato pole vyžaduje (`original_extension` smí být `null` nebo chybět) a všechna ostatní ignoruje; na pořadí klíčů a na mezerách nezáleží. Žádné ID se neukládá: ID průběhu, které aplikace používá během práce, je samostatná náhodná hodnota uchovávaná jen v paměti.

### 4.3 Výplň: počet slotů a metadata

Bez výplně by hlavička ukazovala, kolik lidí může balíček otevřít, a zhruba jak dlouhý je název souboru. v3 obojí skrývá za pevnými kroky.

**Počet slotů.** Počet slotů se zaokrouhlí nahoru na 4, 8, 16, 32 nebo 64, dále na nejbližší násobek 64, nejvýše na 1 024. Sloty navíc jsou fiktivní: sloty kind 2, které stejný kód zapečetí k jednorázovému páru klíčů ML-KEM-1024 a X25519 vytvořenému z nové náhodnosti a z nichž každý balí 32 náhodných bajtů. Mají stejnou velikost jako skutečné sloty kind 2 a jsou navrženy tak, aby vypadaly stejně jako ony. Zapisovač pak sloty, skutečné i fiktivní, zamíchá algoritmem Fisher-Yates, který odmítá losování, jež by míchání zkreslila, takže každé pořadí je stejně pravděpodobné a pozice slotu nic neprozrazuje. Čtečka zkouší sloty popořadě, dokud se některý neotevře; fiktivní slot se nikdy neotevře. Čtečka odmítne počet slotů, který není jedním ze zaokrouhlených počtů.

**Metadata.** Za JSON s metadaty následuje jeden bajt 0x80 a nulové bajty, až do nejmenší z velikostí 512, 1 024, 2 048, … bajtů, do které se vejde (nejvýše 8 MiB). Čtečka odmítne jakoukoli jinou výplň.

Co výplň neskrývá: bajt druhu slotu je v čitelné podobě a fiktivní sloty jsou vždy kind 2, takže počet slotů kind 1 přesně ukazuje, kolik příjemců je známo jen ze staré karty (ne kteří to jsou). Viz oddíl 8.3.

### 4.4 Sloty klíčů

Každý příjemce, i odesílatel, dostane jeden slot, který obsahuje klíč balíčku (nazývaný také DEK, data encryption key, klíč pro šifrování dat: 32 náhodných bajtů) zabalený pro něj. Osoba uvedená dvakrát dostane jeden slot.

| Velikost | Pole |
|---|---|
| 1 | kind: 1 = X25519 + ML-KEM-768; 2 = X25519 + ML-KEM-1024 |
| 32 | efemérní veřejný klíč X25519 (nový pro každý slot) |
| 1 088 (kind 1) nebo 1 568 (kind 2) | šifrový text ML-KEM |
| 48 | zabalený klíč balíčku: 32 bajtů + 16bajtový tag |

Slot má 1 169 bajtů (kind 1) nebo 1 649 bajtů (kind 2). Vlastní slot odesílatele je vždy kind 2. Kind 1 se používá jen pro kontakt, kterého aplikace zná jen ze staré karty (v1), a je zapečetěn ke klíčům X25519 a ML-KEM-768 ve starém DID tohoto kontaktu; proti kvantovému počítači nebo klasickému prolomení Curve25519 ze strany někoho, kdo má tento starý DID, nedává žádnou ochranu (oddíl 3.2). „Efemérní“ znamená vytvořený nově pro toto jedno použití a poté zahozený.

**Kombinátor.** Pro každý slot:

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

`kind` je jediný bajt v info i v AAD. `"VLT2" || engine || suite` v AAD je stejných 8 bajtů, kterými začíná preambule (oddíl 4.1).

- Návrh vychází z X-Wing a z obecného hybridního kombinátoru IETF, aniž by byl jedním z nich (jeho vlastním kombinátorem je HKDF-SHA256, takže jejich důkazy se na něj přímo nepřenášejí): klíč pro zabalení závisí na obou sdílených tajemstvích a je vázán na oba veřejné klíče X25519, na veřejný klíč ML-KEM a na jeho šifrový text, takže je navržen tak, aby zůstal tajný, pokud zůstane bezpečný X25519 nebo ML-KEM.
- Výsledek X25519 ze samých nul (malého řádu) se odmítne, při pečetění i při otevírání.
- Veřejný klíč ML-KEM příjemce musí projít vstupní kontrolou podle FIPS 203 dříve, než se k němu cokoli zapečetí.
- Pevná nulová nonce je zde bezpečná, protože každý klíč pro zabalení šifruje právě jednu zprávu.
- Sůl souboru v HKDF a v přidružených datech váže slot k tomuto balíčku: slot zkopírovaný do jiného balíčku se neotevře.

### 4.5 Klíče balíčku a závazek ke klíči

Samotný klíč balíčku nikdy nic nešifruje. Vznikají z něj čtyři hodnoty, každá pomocí HKDF-SHA256 (salt = file_salt, vstup = klíč balíčku) a s vlastním štítkem:

| Štítek | Velikost | Použití |
|---|---|---|
| `doughnut-forge v3 commit` | 32 | závazek ke klíči, uložený v hlavičce |
| `doughnut-forge v3 meta` | 32 | K_meta: pečetí metadata (jedna zpráva, nulová nonce) |
| `doughnut-forge v3 chunk` | 32 | K_chunk: pečetí každý blok (nonce z čítače) |
| `doughnut-forge v3 trailer` | 32 | K_trailer: pečetí blok podepisujícího (jedna zpráva, nulová nonce) |

**Proč závazek.** Odesílatel by jinak mohl sestavit jeden balíček, jehož sloty dávají různým příjemcům různé klíče balíčku, takže by každý pod stejnými podpisy viděl jiný obsah. Čtečka porovná uložený závazek s tím, který spočítá z klíče, jejž otevřela, v konstantním čase (porovnání trvá stejně dlouho bez ohledu na bajty, takže časování nic neprozradí), a to dříve, než otevře cokoli dalšího; při neshodě je balíček odmítnut. Závazek je uvnitř hašované a podepsané hlavičky.

Kromě uzamčených kopií klíče balíčku ve slotech klíčů je závazek jedinou hodnotou v hlavičce, která se počítá přímo z klíče balíčku. Je bezpečné ho uložit: HKDF je jednosměrná, její štítek závazek odděluje od všech klíčů vytvořených ze stejného klíče balíčku a klíč balíčku je pro každý balíček nový. Test kontroluje, že uložené bajty nesdílejí žádný 8bajtový úsek s klíčem balíčku ani s žádným ze tří podklíčů z něj vytvořených (oddíl 11.6).

### 4.6 Část C: bloky

Obsahem jsou surové bajty souboru; složka zabalená jako archiv tar (formát GNU) s relativní cestou, velikostí, časem poslední změny a oprávněními každého souboru a na Macu, iPhonu, iPadu a Androidu i s číselnými ID uživatele a skupiny (ve Windows nula); nebo text poznámky v UTF-8. Komprimuje se pomocí Zstandard (čtečka přijme jakýkoli platný proud Zstandard; zapisovač používá úroveň −3, vícevláknově) a pak se rozdělí na bloky o velikosti nejvýše 1 MiB. Komprese probíhá před šifrováním, protože zašifrovaná data vypadají náhodně a dodatečně je komprimovat nelze; co to znamená pro velikost, kterou vidí pozorovatel, uvádí varování o metadatech v oddílu 8.2.

| Velikost | Pole |
|---|---|
| 1 | flag: 0x01 = následují další, 0x02 = poslední |
| 4 | len: délka šifrového textu, nejvýše 1 MiB |
| len | šifrový text |
| 16 | tag GCM |

```
H_hdr   = SHA-512(Part A || Part B)
nonce_i = 4 zero bytes || i (u64 BE)
AAD_i   = H_hdr || i (u64 BE) || flag || len (u32, as on the wire)
T       = SHA-512 over every chunk's bytes (flag || len || ciphertext || tag), in order
```

`i` se počítá od 0. `chunk_count` (oddíl 4.7) je počet bloků včetně posledního. Zapisovač naplní každý blok kromě posledního přesně 1 MiB komprimovaných dat; poslední obsahuje zbytek a může být prázdný (když jsou komprimovaná data přesným násobkem 1 MiB). Čtečka přijme jakoukoli délku do 1 MiB.

- Index bloku, příznak posledního bloku i délka jsou součástí kontroly každého bloku a každý blok je vázán přesně na danou hlavičku. Přeskládaný blok, blok neoprávněně označený jako poslední, změněná délka nebo blok přesunutý z jiného balíčku se neotevře.
- Index je 64bitový čítač s kontrolovaným zvyšováním: místo opětovného použití nonce odmítne přetečení.
- Poslední blok vždy nese příznak posledního bloku (může být prázdný). Čtečka odmítne jakoukoli jinou hodnotu příznaku, blok za posledním blokem, délku přes 1 MiB (dříve, než takový blok přečte) a balíček, který končí před svým posledním blokem. Balíček useknutý na kterékoli hranici bloků je proto odmítnut.

### 4.7 Část D: trailer a podpisy (7 331 bajtů)

```
M        = "doughnut-forge v3 package" || 0x00 || H_hdr || T || chunk_count (u64 BE)
ed_sig   = Ed25519.Sign(sender's Ed25519 key, M)
dsa_sig  = ML-DSA-87.Sign(sender's ML-DSA-87 key, M, context "doughnut-forge v3 package", hedged)
block    = Ed25519 public key (32) || ML-DSA-87 public key (2,592)
           || ed_sig (64) || dsa_sig (4,627)                                  = 7,315 bytes
trailer  = AES-256-GCM(K_trailer, 12 zero bytes, block,
                       AAD = H_hdr || T || chunk_count (u64 BE))              = 7,331 bytes
```

- **Podpisy pokrývají obsah.** M zahrnuje haš hlavičky (tedy každý slot, závazek a zapečetěná metadata), transkript všech bloků a počet bloků. Každý příjemce zná klíč balíčku, takže by příjemce mohl bloky sestavit znovu; bez soukromých klíčů odesílatele však nemůže vytvořit podpisy, které projdou. (V engine 2 pokrýval podpis jen hlavičku.)
- **Oba podpisy musí projít.** Ed25519 se kontroluje ve striktním režimu; ML-DSA-87 se svým kontextem.
- **Kdo podepsal, vidí jen příjemci.** Blok podepisujícího je zapečetěn klíčem vytvořeným z klíče balíčku, takže veřejné klíče odesílatele jsou skryty před každým, kdo balíček nemůže otevřít.
- **Za trailerem nesmí nic následovat.** Jakýkoli bajt za ním vede k odmítnutí balíčku.

### 4.8 Pořadí kontrol ve čtečce

<figure class="diagram">
<svg viewBox="0 0 900 586" role="img" aria-labelledby="reader-title">
<title id="reader-title">Pořadí, v jakém aplikace kontroluje soubor v3, než si z něj cokoli ponechá</title>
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
<text x="200" y="37">1. Přečíst magic a engine</text>
<text x="200" y="95">2. Známá sada? Hlavička nejvýše 10 MiB?</text>
<text x="200" y="145">3. Přesně rozdělit hlavičku: zaokrouhlený počet slotů,</text>
<text x="200" y="161">přesné délky slotů, metadata končí na header_len</text>
<text x="200" y="211">4. Zkoušet sloty s identitou uživatele, dokud se jeden neotevře</text>
<text x="200" y="269">5. Zkontrolovat závazek ke klíči, v konstantním čase</text>
<text x="200" y="327">6. Vytvořit podklíče; otevřít metadata; zkontrolovat výplň</text>
<text x="200" y="385">7. Otevřít každý blok do dočasného výstupu, zatím bez konečného názvu</text>
<text x="200" y="435">8. Vyžadovat poslední blok, 7 331bajtový trailer,</text>
<text x="200" y="451">pak konec souboru</text>
<text x="200" y="501">9. Otevřít trailer; oba podpisy musí projít</text>
<text x="200" y="559">10. Teprve teď pojmenovat výstup, pak zvolit, jak ukázat odesílatele</text>
<text x="10" y="62" font-size="12" fill="#64748b">neznámá sada</text>
<text x="20" y="87">Vytvořeno</text>
<text x="20" y="103">novější verzí</text>
<text x="10" y="178" font-size="12" fill="#64748b">žádný slot se neotevře</text>
<text x="20" y="203">Tento soubor</text>
<text x="20" y="219">nelze otevřít</text>
<text x="720" y="270" font-size="12" fill="#64748b">jakékoli selhání</text>
<text x="730" y="302">Odmítnuto: dočasný</text>
<text x="730" y="320">výstup odstraněn,</text>
<text x="730" y="338">nic se neuchová</text>
</g></svg>
</figure>

1. Přečte magickou hodnotu a engine; engine 3 předá čtečce v3.
2. Zkontroluje, že sada je známá (jinak „Vytvořeno novější verzí“), a že header_len je nejvýše 10 MiB.
3. Přečte celou hlavičku a přesně ji rozdělí: počet slotů musí být zaokrouhlený počet; druh každého slotu musí být 1 nebo 2 a jeho délka přesná; zapečetěná metadata musí končit přesně na header_len.
4. Zkouší sloty popořadě s identitou uživatele, nejprve s jejím klíčem X25519 z v3, pak s jejím klíčem z doby před v3 (jen v paměti), a skončí u prvního slotu, který se otevře. Tento slot dá klíč balíčku; pokud se neotevře žádný, balíček je odmítnut („Tento soubor nelze otevřít“).
5. Zkontroluje závazek ke klíči, v konstantním čase. Při neshodě je balíček odmítnut.
6. Vytvoří podklíče. Otevře metadata s jejich přidruženými daty; přesně zkontroluje jejich výplň.
7. Postupně zpracovává bloky, u každého kontroluje příznak, délku a tag, a zapisuje je do **dočasného** souboru nebo složky s názvem `.forge-partial-…` v cílové složce na Macu a ve Windows (na Macu skryté díky úvodní tečce; v Průzkumníku Windows během otevírání viditelné), nebo na iPhonu, iPadu a Androidu do takového souboru nebo složky uvnitř vlastní soukromé složky aplikace, kterou aplikace neukazuje ani nepojmenovává. Poznámka se místo toho otevírá v paměti.
8. Po obsahu přečte a zkontroluje všechny zbývající bloky; vyžaduje poslední blok; přečte 7 331bajtový trailer; vyžaduje konec souboru.
9. Otevře trailer a zkontroluje oba podpisy.
10. Teprve teď dá výstupu jeho název (nebo vrátí text poznámky) a pak rozhodne, jak ukázat odesílatele (oddíl 7).

Jakékoli selhání v kterémkoli kroku odstraní dočasný výstup; nic se neuchová. Jedinou výjimkou, zvolenou záměrně, je složka, jejíž otevírání uživatel v průběhu zastaví (oddíl 7.4). Běžné ukončení aplikace na Macu nebo ve Windows během otevírání souboru dočasný výstup také odstraní. Na iPhonu, iPadu a Androidu zavření aplikace z přepínače aplikací nebo její ukončení systémem na pozadí ji ukončí okamžitě; dočasný výstup pak zůstane ve vlastní soukromé složce aplikace až do příštího spuštění aplikace, kdy se tato složka vyprázdní.

Pokud se na Macu a ve Windows samotná aplikace zastaví během otevírání (pádem nebo vynuceným ukončením), může v cílové složce zůstat dočasný soubor nebo složka s názvem `.forge-partial-…` (na Macu skrytá, ve Windows viditelná), která obsahuje už dešifrovanou část, a to z doby před kontrolou podpisů. Než aplikace dočasný výstup vytvoří, uloží o něm do vlastní datové složky aplikace malý záznam: cílovou složku, dočasný název, zda jde o soubor, nebo složku, a na Macu přístup, který systém k této složce udělil. Záznam neobsahuje žádné tajemství ani název toho, co se otevírá; pokud ho nelze uložit, nic se neotevře. Když úloha skončí jakýmkoli způsobem nebo se aplikace běžně ukončí, záznam zmizí spolu s dočasným výstupem. Při příštím spuštění aplikace odstraní na pozadí, a aniž by potřebovala odemčenou identitu, každý dočasný výstup zaznamenaný dřívějším během, který už skončil, a pak jeho záznam; nové úlohy zapisují záznamy jen do složky vlastního běhu, takže se jich to nikdy nedotkne. Odstraňuje jen to, co uvádí záznam, uvnitř zaznamenané složky, nikdy přes odkaz; položka `.forge-partial-…` bez záznamu (například taková, kterou zanechala starší verze) se nechá být. Pokud se ke složce nelze dostat (odpojený disk, odepřený přístup) nebo položku nelze odstranit, záznam se ponechá a odstranění se zkusí znovu při každém spuštění a na Macu a ve Windows se uživateli při každém spuštění, dokud položka nezmizí, sdělí, ve které složce položka je, a to po odemknutí, jakmile skončí úklid při spuštění; tuto zprávu nelze vypnout. Šifrování zaznamenává svůj dočasný výstup stejným způsobem; tento výstup obsahuje jen zašifrované bajty, takže se bez jakékoli zprávy odstraní, nebo se jeho odstranění zkusí znovu při příštím spuštění, a nikdy se neukazuje. Na iPhonu, iPadu a Androidu je dočasný výstup ve vlastní soukromé složce aplikace, kterou aplikace vyprázdní při každém spuštění.

Balíček se může dekomprimovat na mnohem víc, než je jeho vlastní velikost, proto otevírání hlídá samotné zařízení, ne balíček. Při zápisu souboru a před každým souborem uvnitř složky (počítaným v plné velikosti, nejméně jedna alokační jednotka disku) aplikace kontroluje volné místo tam, kam zapisuje; skončí s hlášením „Nedostatek místa“ dříve, než by zbylo méně než 500 MiB nebo 5 % svazku, podle toho, co je menší, a odstraní vše, co pro daný balíček zapsala. Poznámka se otevírá v paměti: v novém formátu se její trailer a oba podpisy zkontrolují dříve, než se dekomprimuje jakákoli její část, a ve všech formátech aplikace kontroluje volnou paměť, jak dekomprimovaná poznámka roste, a skončí s hlášením „Nedostatek paměti“ dříve, než by poznámka a její kopie zobrazená na obrazovce nechaly méně než 256 MiB (na iPhonu a iPadu z paměti, kterou iOS aplikaci dovolí); paměť, ze které poznámka vyrostla, se vymaže. Volné místo se znovu zjistí nejpozději po zapsání 64 MiB, takže rezerva platí s přesností zhruba na tuto hodnotu, a nepočítá s jinou aplikací, která by ve stejnou chvíli zaplňovala disk; na zařízení, které nedokáže zjistit volné místo nebo volnou paměť, se nic neodmítá. Tyto rezervy jsou pro každý balíček stejné a závisí jen na zařízení: velikost souboru, složky ani poznámky není nijak omezena a soubor, složka či poznámka jakékoli velikosti se otevře na zařízení, které pro ně má místo.

<details class="checked">
<summary>Jak se to kontroluje</summary>

Automatické testy kontrolují strukturu balíčku bajt po bajtu podle tohoto popisu a kontrolují pravidla výplně, fiktivní sloty a míchání (v 60 000 zamícháních tří položek musí každé ze šesti možných pořadí vyjít v úzkém rozmezí stejně často). Dva balíčky zapečetěné ze stejného souboru nesmějí mít společného nic kromě své struktury.

Další automatické testy záměrně poškozují balíčky a vyžadují, aby byl každý poškozený balíček odmítnut a nic se neuchovalo: zkracují balíčky na každé hranici bloků, uvnitř bloku, u traileru a o jeden bajt; přidávají jeden bajt za konec; zkoušejí každou jinou hodnotu příznaku každého bloku; mění jednotlivé bajty v soli, v každém slotu, v závazku, v metadatech, v délce, obsahu a tagu každého bloku a v traileru; přeskládávají bloky; přesouvají blok nebo slot z jiného balíčku; zadávají neznámou sadu a záměrně vytvořené délky; a používají počet slotů, který není zaokrouhleným počtem. Také přimíchávají druhý klíč (balíček sestavený tak, aby různé sloty dávaly různé klíče), nechávají příjemce sestavit obsah znovu pod podpisy odesílatele a padělají slabý klíč X25519. Každý takový balíček je odmítnut. Čítač, který odmítá přetečení, i odmítnutí příliš dlouhého bloku dříve, než je přečten, mají každý vlastní testy a jeden test čte kód aplikace a kontroluje, že se závazek porovnává knihovní funkcí s konstantním časem a nikdy běžným porovnáním.

</details>

---

## 5. Ochrana identity: blob identity v2

**Stručně.** V zařízení je tajemství identity uloženo jen v zašifrované podobě, uzamčené klíčem vytvořeným z hesla uživatele. v3 každý pokus o uhodnutí hesla výrazně prodražuje a ukládá tato nastavení spolu s identitou, aby je bylo možné později znovu zvýšit. Stávající identity se převedou při příštím odemknutí, bez nového kroku.

Identita je uložena v souboru nastavení aplikace (`.forge-settings.dat`) jako blob: seed zapečetěný pomocí AES-256-GCM pod klíčem vytvořeným z hesla uživatele. DID a zobrazované jméno jsou vedle něj v čitelné podobě. Žádný soukromý klíč ani heslo se v čitelné podobě neukládá.

### 5.1 Verze 1 (všechna dřívější vydání)

Argon2id, 19 MiB (19 456 KiB), 2 průchody, 1 dráha; náhodná 16bajtová sůl; náhodná 12bajtová nonce; žádná přidružená data. Nastavení jsou pevně v kódu a v blobu se neukládají, takže je nebylo možné nikdy zvýšit.

### 5.2 Verze 2 (v3)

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

- Identita je uložena pod klíčem `master_identity` v `.forge-settings.dat` jako objekt JSON, ve kterém jsou vedle sebe `did`, zobrazované jméno (`alias`) a `vault` (blob výše). DID vázaný v AAD je tento uložený řetězec `did` v UTF-8.
- `salt` je 16 bajtů ve standardním Base64 bez výplně (podoba PHC „B64“); Argon2 dostane dekódovaných 16 bajtů. `nonce` a `ciphertext` jsou pole čísel JSON, jedno číslo na bajt. Verze 1 používá stejné podoby polí, bez `v` a `kdf`.

| Nastavení | Verze 1 | Verze 2 (nové výchozí) |
|---|---|---|
| Paměť | 19 MiB | 256 MiB |
| Průchody | 2 | 3 |
| Dráhy | 1 | 1 |
| Sůl | 16 bajtů, náhodná | 16 bajtů, náhodná, nová při každém zabalení |
| Vázáno na | nic | verze, nastavení Argon2, DID |

- **Nastavení putují s blobem.** Čtečka vždy používá vlastní nastavení blobu, takže výchozí hodnotu lze pro nové bloby později zvýšit bez další verze.
- **Meze.** Čtečka přijímá jen Argon2id verze 0x13 (19, jak je uloženo v `ver`) s 64 až 512 MiB paměti, 3 až 10 průchody a 1 až 8 drahami a kontroluje to dříve, než začne cokoli počítat. Uměle vytvořený soubor nastavení nemůže snížit náročnost pod 64 MiB a 3 průchody (nižší ze dvou doporučených nastavení RFC 9106, které uvádí také 4 dráhy; aplikace používá 1) ani ji zvýšit nad 512 MiB a 10 průchodů; na horní hranici tohoto rozsahu může pomalému telefonu nebo telefonu s malou pamětí trvat mnoho sekund, nebo mu může dojít paměť.
- **Vázáno na svou identitu.** Přidružená data vážou blob k jeho verzi, jeho nastavení a jeho DID, takže blob nelze přesunout k jiné identitě ani mu snížit nastavení, aniž by se přestal otevírat.
- **Novější verze jsou pojmenovány.** Blob s verzí vyšší než 2 se ohlásí jako vytvořený novější verzí; blob bez verze je verze 1.

### 5.3 Převod při příštím odemknutí, bez nového kroku

1. Uživatel odemkne jako obvykle, heslem nebo otiskem prstu, obličejem, Face ID nebo Touch ID, kde jsou nabízeny (ty vracejí stejné heslo z chráněného úložiště platformy; toto úložiště se nemění).
2. Jádro v Rustu si samo přečte uloženou identitu ze souboru nastavení; ignoruje cokoli, co posílají obrazovky.
3. Při každém odemknutí jádro kontroluje uložený DID proti seedu. Pokud je blob verze 1 nebo uložený DID není DID v3 tohoto seedu (je to jeho DID z doby před v3, oddíl 2.3; nebo DID, který ze seedu nevzniká, jako v upraveném nebo poškozeném souboru), jádro seed znovu zabalí jako verzi 2 vázanou na DID v3 tohoto seedu, s novou solí a nonce, otevře nový blob v paměti a zkontroluje, že dává stejný seed (v konstantním čase). Uložený DID se ve stejném uložení nahradí DID v3; DID se nikdy nepřebírá ze souboru.
4. Teprve potom se nový blob uloží, a to atomickou náhradou souboru nastavení (nový soubor starý zcela nahradí, nebo se nic nezmění), pod zámkem nastavení a jen tehdy, pokud je uložená identita stále tou, která byla otevřena.
5. Pokud cokoli selže, uložený blob zůstane, jak byl, a odemknutí přesto proběhne, s DID v3 na obrazovce; při příštím odemknutí se to zkusí znovu.

Vytvoření identity, její obnovení z obnovovacích slov a nastavení nového hesla vytvoří blob verze 2, který jádro uloží samo; obrazovky nikdy neposílají identitu k uložení.

Jednorázovou cenou jsou dva celé běhy Argon2 navíc během tohoto prvního odemknutí.

### 5.4 Co se tím mění a co ne

- Blob verze 1 zůstává v zařízení, dokud se identita poprvé neodemkne v nové verzi.
- Na Macu, iPhonu a iPadu je soubor nastavení označen tak, aby se vynechal ze záloh zařízení, a Android žádnou zálohu aplikace nedovoluje. Kopie souboru nastavení pořízená jiným způsobem před převodem stále obsahuje blob verze 1.
- Argon2id zvyšuje cenu každého pokusu; slabé heslo zachránit nemůže. Kdokoli, kdo má soubor nastavení, může hesla hádat offline.

<details class="checked">
<summary>Jak se to kontroluje</summary>

Automatické testy odemknou identitu verze 1 a kontrolují, že je uložena jako verze 2; záměrně způsobí selhání převodu a kontrolují, že identita verze 1 zůstane a odemknutí přesto proběhne; kontrolují, že uložení je atomická náhrada; a mezi odemknutím a uložením změní uloženou identitu a kontrolují, že se nic nepřepíše. Soubory nastavení s nastavením Argon2 pod dolní mezí nebo nad horní mezí jsou odmítnuty dříve, než začne jakákoli práce, a blob, jehož nastavení byla snížena, se neotevře. Každé zabalení použije novou sůl a nonce. Nastavení verze 1 jsou připnuta a zmrazená identita verze 1 z vydané verze se stále odemkne. Na Macu, iPhonu a iPadu testy kontrolují, že soubor nastavení je označen k vynechání ze záloh po prvním uložení, po nastavení nového hesla a po vymazání. Další testy uloží identitu verze 1 pod DID, který z jejího seedu nevzniká, a kontrolují, že ji odemknutí přepíše jako verzi 2 pod vlastním DID seedu, že identita verze 2, která už je pod svým vlastním DID, zůstane beze změny a že identita verze 2 uložená pod jiným DID se neodemkne.

</details>

---

## 6. Kontaktní karty a kódy kontaktů

**Stručně.** Kontaktní karta je malý soubor, který člověk sdílí, aby mu ostatní mohli posílat soubory. Nová karta nese nové postkvantové klíče a je podepsána dvakrát. Kód kontaktu, 16 znaků k porovnání osobně nebo během hovoru, nyní pokrývá kromě identity daného člověka i jeho podpisové klíče, takže se kód každého jednou změní.

Kontaktní karta je malý soubor (`.vltc2`). Je podepsaná, ale ne zašifrovaná: obsahuje jen zobrazované jméno a veřejné klíče. Karta v1 je to, čemu aplikace říká stará karta; karta v2 je nová karta.

### 6.1 Karta v1 a kód kontaktu v1 (dřívější vydání)

```
"VLTC" || 0x01 || name length (u16 BE) || name || DID length (u16 BE) || DID
       || Ed25519 public key (32) || Ed25519 signature (64)
```

Podpis pokrývá každý bajt před ním, bez štítku, a kontroluje se prostou kontrolou Ed25519 (ne striktní).

Kód kontaktu v1 je `SHA-256("doughnut-forge contact-code v1" || DID)`, prvních 10 bajtů (80 bitů), zapsaných jako 16 znaků Crockford base32 ve čtyřech skupinách po čtyřech (bez I, L, O a U, aby se žádné dva znaky snadno nezaměnily).

**Jeho omezení.** Kód v1 pokrývá jen DID, ne podpisový klíč. Někdo by mohl vytvořit kartu s DID jiného člověka a se svým vlastním podpisovým klíčem a karta by ukazovala stejný kód. Ve v3 podpisový klíč karty v1 nikdy z nikoho neudělá jmenovaného odesílatele (oddíl 7).

### 6.2 Karta v2

| Velikost | Pole |
|---|---|
| 4 | `VLTC` |
| 1 | verze 0x02 |
| 2 | suite (BE) = 1 |
| 2 + n | délka jména (BE) a jméno v UTF-8 |
| 2 + n | délka DID (BE) a DID |
| 32 | veřejný klíč Ed25519 |
| 2 592 | veřejný klíč ML-DSA-87 |
| 1 568 | veřejný klíč ML-KEM-1024 |
| 64 | podpis Ed25519 |
| 4 627 | podpis ML-DSA-87 |

Karta v2 má přibližně 10,6 KB.

- Oba podpisy pokrývají `"doughnut-forge contact card v2" || 0x00 ||` každý bajt od magické hodnoty po konec klíče ML-KEM-1024. Ed25519 se kontroluje ve striktním režimu; ML-DSA-87 používá kontext `doughnut-forge card v2` a hedged podepisování. Oba musí projít.
- Při čtení karty se odmítne: cokoli jiného než verze 2, suite 1; useknutá karta nebo bajty za ní; selhání kteréhokoli podpisu; DID, který nelze zpracovat; klíč ML-KEM-1024, který neprojde vstupní kontrolou podle FIPS 203.
- Klíč ML-KEM-1024 je pokryt podpisy: se změněným klíčem podpisy neprojdou.
- Aplikace vytváří kartu v2 jen pro vlastní identitu uživatele, podepsanou jeho vlastními dvěma podpisovými klíči. Karta, kterou vytvoří pro DID kohokoli jiného, zůstává v1.

**Co ukazuje platná karta v2.** Že karta je celá a byla podepsána dvěma podpisovými klíči, které obsahuje. Neukazuje, komu karta patří: DID nepokrývá podpisové klíče, takže platná může být i karta s DID jednoho člověka a klíči jiného člověka. Právě k tomu slouží kód kontaktu.

### 6.3 Kód kontaktu v2

```
SHA-256("doughnut-forge contact-code v2" || DID length (u16 BE) || DID
        || Ed25519 public key || ML-DSA-87 public key)
first 10 bytes, as 16 Crockford base32 characters
```

U obou verzí kódu se prvních 80 bitů výtahu (digest) čte v pořadí big-endian a rozdělí se na 16 skupin po 5 bitech, od nejvýznamnější; každá skupina vybere znak z `0123456789ABCDEFGHJKMNPQRSTVWXYZ`. Kód se zobrazuje jako čtyři skupiny po čtyřech znacích oddělené mezerami.

Kód v2 pokrývá DID a oba podpisové klíče. Karta s DID nějakého člověka, ale s klíči jiného člověka ukáže jiný kód. Vytvořit jinou kartu, která ukáže stejný kód, znamená najít druhý vstup pro SHA-256 zkrácenou na 80 bitů, což pro klasický počítač představuje přibližně 2^80 operací. Kvantové vyhledávání by to snížilo přibližně na 2^40, takže kód je zatím pomůckou pro porovnání karet, ne silným důkazem proti takovému útočníkovi. Klíč ML-KEM-1024 v kódu není; ke kartě ho vážou dva podpisy, jejichž klíče kód pokrývá.

Kód je užitečný jen tehdy, když ho dva lidé porovnají kanálem, kterému důvěřují (osobně nebo během hovoru, kde se navzájem poznají po hlase). Aplikace ho ukazuje; porovnat ho za ně nemůže.

### 6.4 V aplikaci

- Import karty v2 ji zkontroluje, jak je popsáno výše, a uloží nové klíče jako volitelná pole v zašifrovaném úložišti kontaktů; formát souboru úložiště kontaktů se nemění.
- Vlastní obrazovka Identita uživatele ukazuje jen kód v2. Kontakt známý jen ze staré karty ukazuje svůj starý kód s označením „Stará karta: požádejte o novou“.
- Nová karta s DID kontaktu, jejíž klíče se liší od klíčů už uložených pro tento kontakt, je odmítnuta, stejně jako v dřívějších verzích. Kontakt známý z nové karty se nikdy nezmění zpět na starou kartu, ať karta přijde jakoukoli cestou.
- Karta kontaktu z verze 3.0.0 má nový DID. Okno „Aktualizovat kontaktní kartu“, otevřené z označení „Stará karta: požádejte o novou“ u kontaktu známého jen ze staré karty, přijme novou kartu a nahradí jí kontakt, přičemž zachová jméno kontaktu a jeho místo v seznamu. Nedokáže poznat, čí karta to je, proto okno pak ukáže kód kontaktu nové karty se dvěma řádky k jeho porovnání, stejně jako při přidání karty. Pokud má nová karta vlastní DID kontaktu, okno místo toho přidá klíče karty ke kontaktu a ukáže její kód kontaktu se stejnými dvěma řádky. Starou kartu odmítne s hlášením „Stará karta: požádejte o novou“. Pokud už byla nová karta přidána jako samostatný kontakt, okno řekne: „Tato karta už je ve vašich Kontaktech jako samostatný kontakt. Tento kontakt odstraňte, abyste si ponechali jen ten nový.“ Novou kartu lze také přidat pomocí „Přidat kontakt“, jako samostatný kontakt.
- Okno „Sdílet kontaktní kartu“ říká: „Lidé se starší verzí Doughnut Forge musí aplikaci aktualizovat, než budou moci tuto kartu přidat.“
- Karty v1 se stále importují přesně jako dříve.
- Když se přidá nová karta, potvrzení o přidání ukáže jméno a kód kontaktu, požádá uživatele, aby kód porovnal s kódem na vlastní obrazovce Identita daného kontaktu, a řekne, že má kontakt odstranit, pokud se kódy liší. Když se přidá několik karet najednou, kód každé karty se ukáže dříve, než jsou přidány. Stará karta neukazuje žádný kód. Přidání se nikdy neblokuje.
- Každý člověk nasdílí svou kartu ještě jednou, aby jeho kontakty dostaly nové klíče. Do té doby jeho soubory v3 ukazují „Odesílatel není ve vašich Kontaktech nebo má zastaralou kontaktní kartu.“ Je to proto, že stará karta obsahuje podpisový klíč z doby před v3, který v3 už nepoužívá, takže tito lidé nejsou jmenováni.

**Úložiště kontaktů.** Kontakty každé identity jsou uloženy v jednom souboru, `contacts-<16 hex characters>.vlts`, jehož název pochází z klíče názvu souboru úložiště kontaktů (oddíl 2.2):

```
"VLTS" || version (u16 LE) = 1 || nonce (12 random bytes, fresh on every save)
       || AES-256-GCM(contact-store key, nonce, JSON list of contacts) with its 16-byte tag
AAD = "VLTS" || version (u16 LE)
```

Klíč úložiště kontaktů je 32bajtový klíč HKDF z oddílu 2.2.

<details class="checked">
<summary>Jak se to kontroluje</summary>

Automatické testy sestaví karty a pak postupně mění každý klíč a každý podpis, zkracují karty, přidávají bajty za konec, zadávají nesprávnou verzi nebo sadu, DID, který nelze zpracovat, a klíč ML-KEM, který neprojde vstupní kontrolou podle standardu; každá taková karta je odmítnuta. Další testy kontrolují, že oba podpisy pokrývají přesně zde popsanou zprávu s jejím kontextem, že kontrola Ed25519 je striktní a že podepisování ML-DSA je hedged. Testy kódu kontaktu kontrolují jeho formát (čtyři skupiny po čtyřech, jen snadno čitelné znaky), že stejná identita dává vždy stejný kód, že různé identity dávají různé kódy a že se kód v2 změní, když se změní kterýkoli podpisový klíč. Zmrazená karta v2 se načte zpět se svým jménem, DID a klíči a zmrazená karta v1 z vydané verze se stále importuje.

</details>

---

## 7. Kdo ho poslal: odesílatel a jeho omezení

**Stručně.** Aplikace uvede kontakt jako odesílatele pouze tehdy, když je soubor podepsán klíči z nové karty tohoto kontaktu. Jinak ukáže, že odesílatel je neznámý, a soubory ve starších formátech vždy ukazují neznámého odesílatele. Jméno je spolehlivé jen do té míry, do jaké je spolehlivá karta: porovnejte kód kontaktu.

### 7.1 Koho lze uvést jako odesílatele

Když balíček v3 projde všemi kontrolami z oddílu 4.8, včetně obou podpisů, aplikace rozhodne, jak ukázat odesílatele:

| Balíček | Podepisující | Zobrazen jako | Co říká obrazovka |
|---|---|---|---|
| v3 | oba klíče jsou vlastní klíče uživatele | uživatel | „Od vás“ |
| v3 | vlastní klíč Ed25519 uživatele s jiným klíčem ML-DSA-87 | neznámý odesílatel | „Odesílatel není ve vašich Kontaktech nebo má zastaralou kontaktní kartu.“ a „Pokud jste to nečekali, ověřte si to u osoby, která vám to poslala, než to otevřete nebo použijete.“ |
| v3 | oba klíče odpovídají klíčům z karty v2 nějakého kontaktu | uveden jako tento kontakt | „Od:“ a jméno kontaktu |
| v3 | klíč Ed25519 kontaktu známého jen ze staré karty (v praxi jen soubor vytvořený testovacím sestavením v3 před opravou z oddílu 8, které podepisovalo klíčem z doby před v3: soubory z verze 3.0.0 jsou podepsány novým klíčem, který žádná stará karta neobsahuje, takže spadají do řádku „kdokoli jiný“) | neznámý odesílatel; nikdy není jmenován | „Odesílatel není uveden“ a „Kontaktní karta odesílatele je zastaralá. Požádejte ho o novou kartu, aby jeho soubory mohly zobrazovat jeho jméno.“ |
| v3 | kdokoli jiný | neznámý odesílatel | „Odesílatel není ve vašich Kontaktech nebo má zastaralou kontaktní kartu.“ a „Pokud jste to nečekali, ověřte si to u osoby, která vám to poslala, než to otevřete nebo použijete.“ |
| engine 1, engine 2 | kdokoli | neznámý odesílatel | „Odesílatel není uveden“ a „Tento soubor byl vytvořen starší verzí Doughnut Forge, takže neuvádí, kdo ho poslal.“ |

Jádro rozhodne o řádku a sdělí ho obrazovce; obrazovka jen vyhledá jméno kontaktu podle DID, který jádro předá, a pokud tento kontakt už v seznamu není, ukáže „Odesílatel není uveden“. Průvodce na iPhonu, iPadu a Androidu říká totéž: jen soubory vytvořené v Doughnut Forge 3.0 nebo novějším mohou ukázat, kdo je poslal, a jen tehdy, když je kontaktní karta odesílatele aktuální. File Inspector říká, že odesílatele lze zobrazit jen u souborů vytvořených v Doughnut Forge 3.0 nebo novějším.

Jmenovat odesílatele může jen v3, a jen tehdy, když karta v2 váže oba podpisové klíče ke kontaktu.

### 7.2 Co znamená „uveden jako kontakt“ a co neznamená

Znamená to: tento balíček, jeho hlavička a každý bajt jeho obsahu byly podepsány dvěma podpisovými klíči, které přišly na kartě, kterou uživatel pro tento kontakt importoval, a od té doby se nic nezměnilo.

Neznamená to:

- **Že karta patří tomuto člověku.** To je spolehlivé jen do té míry, do jaké je spolehlivé porovnání kódu kontaktu na kartě s kódem na vlastní obrazovce Identita daného člověka; aplikace kód ukazuje, když se karta přidá nebo aktualizuje, a na řádku kontaktu (oddíl 6.4).
- **Že zařízení odesílatele nebylo kompromitováno.** Kdokoli, kdo má seed, obnovovací slova nebo odemčené zařízení odesílatele, může podepisovat jeho jménem.
- **Kdy byl odeslán.** Balíčky v3 nenesou žádné podepsané datum.
- **Že ho odesílatel zamýšlel pro tohoto člověka.** Podpis pokrývá balíček jako celek, včetně všech jeho slotů, ne jednoho příjemce.

### 7.3 Co znamená „neznámý odesílatel“

Balíček se otevřel a oba podpisy prošly, ale podpisové klíče nepatří uživateli ani žádnému kontaktu známému z karty v2; nebo je balíček ve starším formátu, který svého odesílatele jmenovat nemůže; nebo se ke kontrole podpisů vůbec nedošlo (oddíl 7.4). Balíček s neznámým odesílatelem se ukáže s varováním, není odmítnut: obsah je neporušený, pokud jde o vlastní kontroly balíčku, ale nic neříká, kdo ho vytvořil.

Ve v3 přichází varování na konci otevírání, jakmile jsou podpisy zkontrolovány, ne na začátku.

### 7.4 Složka zastavená v průběhu

Když uživatel v průběhu zastaví otevírání velké složky, soubory, které už byly dokončeny, se ponechají, zbytek balíčku se nepřečte a trailer ani podpisy se nikdy nezkontrolují. Odesílatel se pak ukáže jako neznámý („Odesílatel není uveden“) a obrazovka dodá: „Protože bylo dešifrování zastaveno, aplikace nemohla zkontrolovat, kdo tuto složku poslal.“

Ponechané soubory prošly kontrolami AES-GCM svých bloků, takže jsou přesně tím, co zapsal někdo, kdo má klíč balíčku. Může to být odesílatel, nebo kterýkoli jiný příjemce téhož balíčku. Podpisy se kontrolují jen u úplně otevřeného balíčku.

(Zastavení během *šifrování* složky je něco jiného: balíček je dokončený a podepsaný a obsahuje jen soubory hotové před zastavením.)

### 7.5 Nepopiratelnost: příjemci mohou ostatním ukázat, kdo podepsal

Podpisy v3 jsou běžné digitální podpisy balíčku. Příjemce může balíček spolu s jeho klíčem balíčku nebo s otevřeným trailerem ukázat komukoli jinému a tato osoba může zkontrolovat, že klíče podepisujícího podepsaly přesně tuto hlavičku a tento obsah. Podpis zůstává kontrolovatelný pro každého, kdo má balíček nebo otevřený blok podepisujícího; prokazuje, které klíče podepsaly, a ke konkrétnímu člověku je váže jen do té míry, do jaké to dělá kontaktní karta podepisujícího (oddíl 7.2). To je cena podpisu, který pokrývá obsah; v3 ji volí proto, aby příjemce nemohl změnit, co podepisující řekl. Lidé, kteří potřebují zprávy, jež mohou později popřít, by v tom neměli spoléhat na Doughnut Forge.

Cizí lidé, kteří balíček nemohou otevřít, nevidí, kdo ho podepsal: blok podepisujícího je zašifrovaný (oddíl 4.7).

<details class="checked">
<summary>Jak se to kontroluje</summary>

Automatické testy kontrolují každý řádek tabulky z oddílu 7.1: vlastní balíček uživatele; nutnost shody obou klíčů (shoda jednoho klíče nestačí); kontakt známý jen ze staré karty, zobrazený jako neznámý s žádostí o novou kartu; cizího člověka, zobrazeného jako neznámý; a každý starší formát, vždy zobrazený jako neznámý. Další test nechá příjemce sestavit obsah balíčku znovu pod původními podpisy a balíček je odmítnut. Složka zastavená v průběhu si ponechá dokončené soubory a ukáže odesílatele jako neznámého. Balíček se změněným trailerem nic neponechá. Další testy kontrolují, co jádro pro každý řádek sdělí obrazovkám (předá se jen identita jmenovaného kontaktu a u souboru, který se neotevřel, vůbec nic), a vykreslují okna pro počítač i pro telefon pro každý řádek, přičemž kontrolují uvedená slova a to, že žádná obrazovka netvrdí, že byl odesílatel potvrzen.

</details>

---

## 8. Model hrozeb

**Stručně.** Model hrozeb uvádí, kdo by mohl útočit, co by mohl udělat a co ho zastaví. v3 je navržen proti lidem, kteří se zmocní souborů, změní je nebo si je nyní zaznamenají, aby na ně později zaútočili kvantovým počítačem. Nemůže ochránit zařízení, které už je kompromitované, soubory poté, co je mají příjemci, ani nic před někým, kdo má zařízení i jeho heslo. Oddíl začíná slabinou, která byla nalezena a opravena před vydáním, a tím, co stále znamená pro dříve vytvořené identity.

### Slabina nalezená a opravená před vydáním

**Chyba srozumitelnými slovy.** V Doughnut Forge 2.0.0 a dřívějších se samotný seed (tajemství, které zapisuje 24 obnovovacích slov) používal přímo jako klíč X25519 identity. Odpovídající veřejný klíč je součástí DID identity, který je na každé kontaktní kartě, kterou člověk sdílí. Dostatečně velký kvantový počítač, pokud bude někdy sestrojen, by mohl z tohoto jediného veřejného klíče zpětně dojít ke krátkému seznamu možných seedů a určit, který z nich je správný. Ze seedu by pak mohl znovu sestavit všechny klíče identity, včetně postkvantových: mohl by otevřít každý soubor zapečetěný k této identitě a podepisovat jménem tohoto člověka. U identit tedy postkvantová polovina návrhu proti kvantovému počítači nepřidávala žádnou ochranu.

**Přesné podrobnosti.** Před v3 bylo tajemstvím X25519 samotných 32 bajtů seedu (knihovna X25519 ho při použití upraví metodou clamping) a jeho veřejný klíč, X25519(seed), je prvním klíčem v každém DID (oddíl 2.2). Shorův algoritmus na kvantovém počítači, nebo jakýkoli jiný způsob výpočtu diskrétních logaritmů na Curve25519, dá upravený (clamped) skalár, ale jen modulo řád grupy. Clamping přepíše 5 bitů seedu (bity 0, 1, 2, 254 a 255). Protože upravený skalár je násobkem 8 a leží mezi 2^254 a 2^255, každé hodnotě modulo řád grupy odpovídá nejvýše jeden možný skalár. Veřejný klíč X25519 neukazuje své znaménko, takže jeden veřejný klíč ponechá nejvýše 64 kandidátních seedů. Každého kandidáta lze levně zkontrolovat proti veřejným hodnotám: proti veřejnému klíči ML-KEM-768 ve stejném DID, který vzniká ze seedu pomocí HKDF, a proti klíčům Ed25519, ML-DSA-87 a ML-KEM-1024 na kartě v2. Správný seed se najde s jistotou. Z něj pak pomocí jejich štítků HKDF vyplývají soukromé klíče ML-KEM-768, ML-KEM-1024 a ML-DSA-87 a klíč úložiště kontaktů, a také klíč Ed25519, který rovněž používal seed přímo jako svůj tajný klíč podle RFC 8032. (Samotný veřejný klíč Ed25519 seed neprozrazoval, protože podpisový skalár Ed25519 vzniká z SHA-512 seedu.) Totéž platí pro kohokoli, kdo najde klasický způsob výpočtu diskrétních logaritmů na Curve25519.

**Jak byla nalezena.** Chybu našlo nezávislé interní posouzení, které provedli posuzovatelé AI, kteří neviděli práci na návrhu, a to při kontrole tohoto dokumentu proti kódu aplikace; potvrdil ji druhý posuzovatel AI, kterému první zjištění nebylo sděleno. Externí audit lidskými kryptografy zatím neproběhl.

**Oprava.** Ve v3 vzniká každý klíč ze seedu pomocí HKDF-SHA256 s vlastním štítkem a seed se nikdy nepoužívá přímo jako klíč pro nic nového; jen v paměti, k otevření toho, co bylo zapečetěno ke starému klíči. Dva klíče, které ho používaly přímo, mají nyní vlastní štítky: `doughnut-forge v3 x25519 secret` pro tajemství X25519 a `doughnut-forge v3 ed25519 seed` pro tajný klíč Ed25519, každý 32 bajtů z HKDF-SHA256 bez soli (oddíl 2.2). Každý veřejný klíč, který aplikace zveřejňuje, nyní vzniká ze seedu pomocí HKDF, takže žádná veřejná hodnota seed neprozrazuje. Diskrétní logaritmus nového veřejného klíče X25519 nebo Ed25519 dá jen výstup HKDF tohoto klíče; dostat se odtud k seedu by navíc znamenalo obrátit HKDF-SHA256, takže neexistují žádné kandidátní seedy ke kontrole. Prolomení X25519 pak otevře jen polovinu slotu klíče patřící X25519 a polovina ML-KEM je stále potřeba, jak hybridní návrh zamýšlí. Obnovovací slova se nemění, takže nikdo nevytváří novou zálohu. DID a kód kontaktu každé identity se jednou změní (oddíl 2.3). K otevření souborů zapečetěných ke starému klíči (souborů vytvořených před v3 a nových souborů od lidí, kteří ještě mají starou kartu) aplikace stále vytváří starý klíč X25519 ze seedu, jen v paměti, a nikdy ho nezveřejní.

**Koho se to týká.** Klíčů zveřejněných Doughnut Forge 2.0.0 a dřívějšími vydáními a testovacími sestaveními v3 vytvořenými před opravou. v3 je první vydání s těmito opravenými klíči. Cokoli zveřejněné pod starými klíči zůstává odhalené. Kdekoli byl zapsán starý DID identity, mohl by v budoucnu někdo s dostatečně velkým kvantovým počítačem získat seed této identity a s ním každý klíč, starý i nový. Starý DID je obsažen v těchto položkách, nebo je chrání:

- každá kontaktní karta sdílená před opravou (karty v1 a karty v2 z testovacích sestavení) a každý DID, který byl zobrazen, zkopírován nebo zachycen na snímku obrazovky;
- hlavička každého souboru staršího formátu (engine 1), která uvádí DID každého příjemce v čitelné podobě;
- každý soubor poslaný kontaktu, kterého aplikace zná jen ze staré karty (v1), včetně souborů poslaných z v3: slot klíče takového souboru je zapečetěn ke klíči X25519 ve starém DID tohoto kontaktu, takže zůstává odhalený stejným způsobem; nová karta téže identity na tom nic nemění, změní to jen to, že si kontakt vytvoří novou identitu.

U takové identity by to otevřelo každý soubor k ní zapečetěný, v jakémkoli formátu, včetně souborů zapečetěných k jejím novým klíčům po v3, a útočník by mohl podepisovat jménem tohoto člověka. Aplikace nemůže vzít zpět DID, který se už dostal ven. Pro tyto identity jsou jedinou nápravou nová obnovovací slova (nová identita, jejíž nová karta se znovu nasdílí). Identit vytvořených ve v3 a identit, jejichž starý DID nikdy neopustil zařízení, se to netýká.

### 8.1 Proti čemu je v3 navržen chránit

| Útočník | Ochrana |
|---|---|
| Někdo, kdo získá balíček (ztracený USB disk, zkopírovaný e-mail, cloudová složka) | Nemůže přečíst obsah ani název, zjistit, zda jde o soubor, nebo složku (poznámka se přenáší jako text, takže je vidět, že jde o poznámku), vidět, pro koho je a kdo ho podepsal, ani zjistit, pro kolik lidí je, přesněji než na zaokrouhlený krok, s výjimkou přesného počtu příjemců známých jen ze staré karty (oddíl 8.3) |
| Někdo, kdo si balíčky zaznamenává nyní, aby je později prolomil kvantovým počítačem | Každá výměna klíčů zahrnuje ML-KEM; každý podpis v3 zahrnuje ML-DSA-87; od v3 prolomení klíče X25519 nebo Ed25519 seed neprozradí. Neplatí pro identitu, jejíž DID z doby před v3 byl sdílen, pro soubory engine 1, jejichž hlavička uvádí tento starý DID, ani pro slot zapečetěný kontaktu známému jen ze staré karty (oddíl 3.2): viz „Slabina nalezená a opravená před vydáním“ |
| Někdo, kdo balíček změní, zkrátí, přeskládá, prodlouží nebo slepí s jiným | Odmítnut, nic se neuchová (oddíl 4.8; zastavení aplikace během otevírání viz oddíl 8.2) |
| Příjemce, který přepíše obsah pod podpisy podepisujícího | Odmítnut: podpisy pokrývají obsah |
| Někdo, kdo sestaví jeden balíček, který se různým příjemcům otevře jinak | Odmítnut díky závazku ke klíči |
| Někdo, kdo padělá kontaktní kartu jménem přítele | Karta ukazuje jiný kód kontaktu v2 a aplikace ho ukáže, když se karta přidává. Padělaná karta se odhalí jen tehdy, když uživatel kódy porovná (oddíl 6.3). Případy při uvedení verze 3.0.0 jsou uvedeny pod touto tabulkou. |
| Někdo se souborem nastavení, kdo hádá hesla | Každý pokus stojí jeden běh Argon2id s 256 MiB a 3 průchody, jakmile byla identita odemčena ve verzi 3.0.0; soubor nastavení nebo jeho kopie z doby předtím stále stojí 19 MiB a 2 průchody na pokus (oddíl 5.4) |
| Uměle vytvořený soubor, který má shodit aplikaci nebo vyčerpat paměť | Délky hlavičky, bloků a metadat a nastavení Argon2 se před použitím kontrolují proti pevným limitům. Otevírání skončí dříve, než zařízení dojde úložiště nebo paměť, a odstraní, co zapsalo (oddíl 4.8); co to i tak stojí, viz oddíl 8.2. |

Padělané kontaktní karty při uvedení verze 3.0.0:

1. Každý DID se jednou změní, takže první nová karta každého přítele se buď přidá jako nový kontakt, nebo nahradí jeho starý kontakt pomocí „Aktualizovat kontaktní kartu“; v obou případech se ukáže její kód kontaktu.
2. Padělaná nová karta může stejným způsobem nahradit kontakt známý jen ze staré karty a odhalí se jen tehdy, když se kódy porovnají.
3. Dokud se padělaná karta nenajde a neodstraní, soubory podepsané jejím tvůrcem ukazují jméno přítele a soubory poslané tomuto kontaktu se zapečetí ke klíčům na padělané kartě: pokud nese vlastní DID tvůrce, tvůrce je může otevřít a přítel ne; pokud kopíruje DID přítele, nemůže je otevřít ani jeden z nich.
4. Karta, která opakuje DID už uložený pro nějaký kontakt, je odmítnuta, pokud byl tento kontakt uložen s podpisovým klíčem. Při uvedení verze 3.0.0 to nepomůže: každý přítel je stále uložen pod svým starým DID, takže padělaná karta, která kopíruje nový DID přítele, je přijata, buď jako nový kontakt přes „Přidat kontakt“, nebo jako náhrada přes „Aktualizovat kontaktní kartu“. Totéž platí pro kartu, která opakuje uložený DID přítele, když byl tento kontakt uložen bez podpisového klíče (stará karta, která nenesla vlastní podpisový klíč). Aplikace v každém případě ukáže kód kontaktu karty; soubory poslané tomuto kontaktu se pak neotevřou ani jednomu z nich.

### 8.2 Proti čemu NECHRÁNÍ

- **Kompromitované zařízení.** Malware nebo kdokoli s plnou kontrolou nad zařízením, zatímco je aplikace odemčená, může přečíst seed, heslo, otevřené soubory a cokoli na obrazovce. Žádná aplikace nemůže chránit před vlastní platformou.
- **Někdo s heslem a zařízením, nebo s 24 obnovovacími slovy.** Každá z těchto možností dává identitu.
- **Kód zařízení na iPhonu a iPadu**, kde je zapnuté odemykání pomocí Face ID nebo Touch ID: iOS přijme kód místo Face ID nebo Touch ID.
- **Příjemci.** Kdokoli, kdo může balíček otevřít, může uložit, zkopírovat, přeposlat nebo zveřejnit to, co v něm je, a může ostatním ukázat, kdo ho podepsal (oddíl 7.5).
- **Metadata mimo balíček.** Velikost souboru: celková velikost je vidět, a protože hlavička, rámování každého bloku (21 bajtů: příznak, délka a tag) a 7 331bajtový trailer mají známou velikost, lze z ní přesně spočítat komprimovanou velikost obsahu; jeho název na disku (ve výchozím stavu původní název bez přípony plus `.vlt2`, například `report.vlt2`; pokud je název soukromý, přejmenujte soubor), časové údaje, které mu přidělí souborový systém, kde je uložen a komu je posílán přes jiné aplikace. Komprese znamená, že tam, kde útočník může zvolit část obsahu, mohou rozdíly ve velikosti něco prozradit o zbytku.
- **Postranní kanály, které řídí platforma.** Postranní kanál je informace, která uniká z toho, jak zařízení pracuje, a ne z toho, co vydává: časování, spotřeba energie, chování mezipaměti a paměti, odkládací soubor a výpisy při pádu operačního systému, snímky obrazovky pořízené systémem a to, co mohou vidět jiné aplikace. Aplikace používá knihovny, které se snaží běžet v konstantním čase, a většinu tajemství, která drží, vymaže, když je zahodí. Některé krátkodobé kopie, vytvořené uvnitř knihoven a v částech vlastního kódu aplikace (například při otevírání souboru nebo při vytváření nové identity), se nevymažou. Jádro aplikace vymaže obnovovací slova, která čte (při obnovení, nastavení nového hesla nebo kontrole slov), jakmile je použije; slova nové identity, vytvořená proto, aby se ukázala, se nevymažou. Heslo vymaže, jakmile ho použije, s tou výjimkou, že po odemknutí si heslo ponechá, dokud se aplikace nezamkne (oddíl 9.1). Obnovovací slova a heslo také procházejí obrazovkami aplikace, když se zobrazují nebo zadávají; tuto paměť spravuje systémový web view a aplikace ji nemůže uzamknout ani vymazat.
- **Ztracené heslo bez obnovovacích slov.** Neexistuje žádný server ani žádné obnovení, které by nepotřebovalo obnovovací slova. Identitu a každý balíček zapečetěný jen k ní už nelze znovu otevřít.
- **Nezašifrované kopie.** Původní soubor zůstane po zašifrování tam, kde byl, a otevřené soubory jsou běžné soubory. Jejich smazání je na uživateli. Na discích SSD smazání ani přepsání nezaručuje, že stará data zmizí.
- **Staré formáty.** Soubory vytvořené před v3 si ponechávají svou starší ochranu: jejich podpisy nepokrývají obsah a vždy se zobrazují jako od neznámého odesílatele.
- **Zastavení aplikace během otevírání souboru.**
  Pokud se na Macu a ve Windows samotná aplikace zastaví během otevírání (pádem nebo vynuceným ukončením), dočasný soubor nebo složka s názvem `.forge-partial-…` (na Macu skrytá, ve Windows viditelná) zůstane v cílové složce, dokud se aplikace znovu nespustí a neodstraní ji (oddíl 4.8). Obsahuje už dešifrovanou část, a to z doby před kontrolou podpisů. Do té doby ji může přečíst kdokoli, kdo může číst tuto složku; pokud se ke složce při tomto spuštění nelze dostat, položka zůstane a aplikace řekne, kde je. Běžné ukončení ji odstraní okamžitě. Na iPhonu, iPadu a Androidu aplikace otevírá soubory do vlastní soukromé složky a při každém spuštění ji vyprázdní, takže ve složce, kterou uživatel vidí, nic nezůstane.
- **Uměle vytvořený balíček, který spotřebuje paměť nebo úložiště.**
    Uměle vytvořený balíček se může dekomprimovat na mnohem víc, než je jeho vlastní velikost. Aplikace ho zastaví dříve, než zařízení dojde úložiště nebo paměť (oddíl 4.8), a odstraní, co zapsala, ale do té doby balíček zabírá úložiště nebo paměť zařízení a jiné aplikace mohou mít krátce méně. Poznámky v novém formátu se kontrolují proti svým podpisům dříve, než se dekomprimují. Soubory a složky v novém formátu se zapisují tak, jak se čtou, a kontrolují se na konci; balíčky ve starších formátech (engine 1 a engine 2) mají podpis jen přes hlavičku, ne přes svůj obsah. Takový balíček může kdokoli vytvořit pro kohokoli, jehož DID nebo kontaktní kartu má.
- **Budoucí kvantový počítač, u identit, jejichž starý DID byl sdílen.** U identity, jejíž DID nebo kontaktní karta z doby před v3 byly sdíleny, a u každého souboru engine 1, jehož hlavička uvádí tento DID, by dostatečně velký kvantový počítač mohl získat seed a každý klíč a otevřít to, co bylo k této identitě zapečetěno. Jedinou nápravou jsou nová obnovovací slova (nová identita) („Slabina nalezená a opravená před vydáním“ výše). Totéž platí pro soubor poslaný kontaktu, kterého aplikace zná jen ze staré karty, i když ho poslal odesílatel s v3: tento slot je zapečetěn ke starému DID kontaktu (oddíl 3.2). Aktualizace kontaktu jeho novou kartou to neodstraní, protože jeho seed, a s ním i jeho nové klíče, lze z tohoto starého DID získat; pro pozdější soubory to odstraní jen to, že si kontakt vytvoří novou identitu a nasdílí její kartu.
- **Žádná dopředná bezpečnost a žádné odvolání.** Soubory jsou zapečetěny k dlouhodobým klíčům každého příjemce, vytvořeným ze seedu (nová je jen strana odesílatele v každém slotu), takže kdokoli, kdo později získá 24 obnovovacích slov nebo seed, může otevřít každý zaznamenaný soubor poslaný této identitě. Uniklou identitu nelze odvolat ani vyměnit jinak než vytvořením nové identity a staré soubory zůstanou pod tou starou čitelné.
- **Dosud neznámé slabiny** v použitých algoritmech nebo knihovnách. Hybridní návrh omezuje škodu jednoho prolomeného algoritmu, u identit, kterých se netýká omezení výše; nemůže vyloučit chyby v obou.

### 8.3 Co je vidět bez klíče (balíček v3)

| | Bez klíče |
|---|---|
| Obsah souboru a původní název | Skryto |
| Soubor, nebo složka | Skryto (poznámka se přenáší jako text, takže je vidět, že jde o poznámku) |
| Pro koho je, kdo ho podepsal | Skryto |
| Kolik lidí ho může otevřít | Jen zaokrouhlený krok: 4, 8, 16, 32, 64, pak násobky 64 |
| Kolik příjemců je na staré kartě | Viditelné, přesně (ne kteří): výplň nikdy nepřidává sloty pro staré karty, takže toto číslo není skryto. Klesá, jak lidé sdílejí svou novou kartu |
| Délka původního názvu | Jen zaokrouhlený krok metadat (512 bajtů, 1 KiB, 2 KiB, …) |
| Velikost | Viditelná: celková velikost souboru, ze které lze přesně spočítat komprimovanou velikost obsahu (hlavička, 21 bajtů rámování každého bloku a 7 331bajtový trailer mají známou velikost) |
| Že jde o soubor Doughnut Forge, engine 3, suite 1 | Viditelné |
| Časové údaje | Uvnitř žádné, kromě složky (čas poslední změny každého souboru v ní, čitelný jen pro příjemce) |

<details class="checked">
<summary>Jak se to kontroluje</summary>

Každá z ochran z oddílu 8.1 se testuje v oddílu uvedeném u ní. Kromě toho automatické testy procházejí uložené bajty celého balíčku v3, jeho slotů, závazku a traileru, karty v2 a blobu identity verze 2 a kontrolují, že žádný z nich nesdílí s tajemstvím žádný úsek 8 bajtů. U celého balíčku jsou těmito tajemstvími klíč balíčku, tři podklíče z něj vytvořené, seed odesílatele a tajemství Ed25519, ML-DSA-87, ML-KEM-768 a ML-KEM-1024 z něj vytvořená a seed a tajemství ML-KEM příjemce; u karty v2 seed a jeho tajemství Ed25519, ML-DSA-87 a ML-KEM-1024; u blobu identity seed a klíč vytvořený z hesla. Uměle vytvořené délky a nastavení Argon2 mimo rozsah jsou odmítnuty dříve, než začne jakákoli práce, a aplikace přitom nespadne.

</details>

---

## 9. Rozdíly mezi platformami

**Stručně.** Kryptografie je na všech platformách stejná: jedno společné jádro, stejné formáty a stejné bajty. Liší se to, jak každá platforma chrání soubory aplikace a jak funguje odemykání otiskem prstu nebo obličejem. Android chrání soubory aplikace jinak než iPhone a tento dokument Androidu nepřisuzuje ochranu souborů, jakou má iPhone.

### 9.1 Všude stejné

- Jedno jádro v Rustu provádí veškerou kryptografii na všech platformách: stejný kód, stejné formáty, stejné bajty. Balíček, karta nebo identita vytvořené na jedné platformě se otevřou na každé jiné.
- Blob identity, zašifrované úložiště kontaktů a soubor nastavení mají všude stejný formát.
- Když je aplikace odemčená, seed je držen v paměti chráněné knihovnou libsodium a při uzamčení aplikace se vymaže. Jádro také uchovává heslo, v běžné paměti, a při uzamčení aplikace ho vymaže.
- Obnovovací slova obnoví stejnou identitu na jakékoli platformě.

### 9.2 Kde je identita uložena a jak funguje odemykání

| Platforma | Blob identity | Odemknutí | Dodatečná ochrana od platformy |
|---|---|---|---|
| **iPhone a iPad** | V souboru nastavení aplikace | Heslo, nebo Face ID / Touch ID, pokud je zapnuto. Heslo (ne seed) se pak uchovává v Klíčence iOS, pouze v tomto zařízení a čitelné jen tehdy, když je zařízení odemčené; iOS ho vydá po Face ID, Touch ID nebo kódu zařízení. | Každý soubor aplikace používá ochranu dat iOS na úrovni „Complete“: když je zařízení zamčené, je nečitelný. Soubor nastavení je vynechán ze záloh. Krytí obsahu v přepínači aplikací. |
| **Android** | V souboru nastavení aplikace, v soukromé složce aplikace | Heslo, nebo odemknutí otiskem prstu či obličejem, pokud má telefon zaregistrovanou silnou biometriku. Heslo se uchovává zašifrované klíčem z Android Keystore, který při každém použití vyžaduje silnou biometriku (otisk prstu nebo obličej), bez možnosti nahradit ji kódem PIN telefonu. Přidání nového otisku prstu nebo obličeje učiní tento klíč nepoužitelným a aplikace pak požádá o heslo a vysvětlí proč. | Úložiště šifrované přihlašovacími údaji (credential-encrypted): po restartu nečitelné až do prvního odemknutí telefonu, poté však čitelné i v zamčeném stavu. Žádná záloha aplikace ani přenos mezi zařízeními. Vydaná sestavení blokují snímky obrazovky a nahrávání. |
| **Mac** | V souboru nastavení aplikace | Jen heslo | macOS App Sandbox. Soubor nastavení je vynechán ze záloh Time Machine. |
| **Windows** | V souboru nastavení aplikace | Jen heslo | Žádná, která by byla specifická pro aplikaci. |
| **Linux** | Linux zatím není podporovanou platformou; nic se pro něj netvrdí. | | |

### 9.3 Android není iOS

Android nemá obdobu třídy ochrany dat iOS, kterou iPhone používá pro soubory aplikace. Na telefonu s Androidem, který je zamčený, ale od posledního restartu byl odemčen, může útočník, který dokáže obejít vlastní oddělení aplikací v Androidu (telefon s rootem nebo napadený telefon), číst soubory aplikace. Balíčky, blob identity a úložiště kontaktů jsou stále zašifrované aplikací a potřebují klíče nebo heslo uživatele. DID a zobrazované jméno v souboru nastavení zašifrované nejsou a soubor, který aplikace právě otevřela, lze v její soukromé složce číst, dokud ji aplikace nevyprázdní (když se zavře okno dešifrování, poté co se soubor nasdílí nebo uloží, nebo při příštím spuštění). Nic v textech aplikace nepřisuzuje Androidu ochranu dat jako v iOS.

Pokud je na Androidu systémová komponenta System WebView v telefonu starší než verze 111, aplikace ukáže jen obrazovku, která uživatele požádá, aby ji aktualizoval z Google Play; její tlačítko otevře Google Play a aplikace sama žádné spojení nenaváže.

### 9.4 Biometrie na počítači

Kód pro odemykání biometrikou (otiskem prstu nebo obličejem) na počítači existuje, ale je vypnutý: jádro v Rustu na počítači odmítne vydat uložené heslo a obrazovky tuto možnost na Macu ani ve Windows nenabízejí.

### 9.5 Stejné bajty na každém procesoru

Knihovna může ve vzácných případech na různých procesorech spočítat různé výsledky. Postkvantové testy (oddíl 11) proto běží na každé rodině procesorů, pro kterou se aplikace dodává: Mac arm64 (všechny testy), Mac x86_64 a simulátor iOS (testovací data NIST, křížová kontrola s libcrux, testy klíčů, formátu a změn; zmrazené testovací soubory v3), Android arm64 a armv7 (stejné testy, spuštěné na Pixel 6a, přičemž testovací data se před spuštěním porovnají soubor po souboru s kopií na sestavovacím počítači a porovná se počet zkontrolovaných testovacích vektorů a souborů) a Windows x86_64 (stejné testy, spuštěné v sestavení pro vydání ve Windows dříve, než se vytvoří aplikace pro Windows). Hardware iPhonu a iPadu se kontroluje přes samotnou aplikaci: ve verzi 3.0.0 se soubory zašifrované na Macu a na telefonu s Androidem otevřou na iPhonu a iPadu a soubory zašifrované tam se otevřou na Macu a na telefonu s Androidem.

### 9.6 Doba odemknutí

Medián doby jednoho běhu Argon2id s nastavením v2 (256 MiB, 3 průchody, 1 dráha), pokaždé z pěti běhů: Mac arm64 355 ms; emulátor Androidu (arm64) 440 ms; simulátor iOS 793 ms; Pixel 6a 597 ms s 64bitovým sestavením, které telefon používá, a 2 304 ms s 32bitovým sestavením, které používají jen telefony bez podpory 64 bitů. Doba na skutečném iPhonu nebyla zvlášť měřena. Pomalejším telefonům to trvá déle; nastavení je uloženo v blobu, takže se nic nerozbije.

<details class="checked">
<summary>Jak se to kontroluje</summary>

Automatické testy čtou nastavení a kód aplikace pro Android. Kontrolují, že vydaná sestavení blokují snímky obrazovky a nahrávání a vypínají zálohu aplikace a přenos mezi zařízeními. Kontrolují také, že vydaná sestavení vynechávají oprávnění k používání internetu a k zobrazení síťových připojení. U odemknutí otiskem prstu nebo obličejem se kontroluje, že při každém použití vyžaduje silnou biometriku. Na Macu, iPhonu a iPadu testy kontrolují, že soubor nastavení je označen k vynechání ze záloh. U biometrického odemykání na počítači se kontroluje, že ho jádro odmítá. Doby odemknutí byly změřeny ručně, pět běhů na každé platformě, a uveden je medián.

</details>

---

## 10. Náhodnost

**Stručně.** Každá náhodná hodnota, kterou aplikace pro v3 používá, například klíče, pochází přímo z bezpečného generátoru náhodných čísel operačního systému, a to přes jednu malou část aplikace. Pokud operační systém nemůže dodat náhodné bajty, operace se zastaví; aplikace nikdy nepřejde na nic slabšího.

### 10.1 Jeden zdroj

Každá náhodná hodnota, kterou kód v3 používá, pochází z bezpečného generátoru náhodných čísel operačního systému, a to přes jeden malý modul postavený na knihovně `getrandom`. Každé losování jde přímo do operačního systému; nic se neinicializuje vlastní počáteční hodnotou, nic se neukládá do mezipaměti a žádné losování se nepoužije pro dva účely. Pokud zdroj operačního systému selže, operace selže; nikdy nepřejde na slabší bajty. Modul také před začátkem úlohy kontroluje, že zdroj odpovídá, takže úloha selže dříve, než začne, a ne v průběhu.

### 10.2 Co se losuje

| Hodnota | Bajty | Kdy |
|---|---|---|
| Klíč balíčku (DEK) | 32 | každý balíček |
| file_salt | 32 | každý balíček |
| ID průběhu (neukládá se) | 16 | každý balíček |
| Efemérní tajemství X25519 | 32 | každý slot, skutečný i fiktivní |
| Náhodnost m pro zapouzdření ML-KEM | 32 | každý slot, skutečný i fiktivní |
| Seed jednorázového klíče ML-KEM-1024 | 64 | každý fiktivní slot |
| Jednorázové tajemství X25519 | 32 | každý fiktivní slot |
| Fiktivní zabalená hodnota | 32 | každý fiktivní slot |
| Losování pro míchání | po 4, při odmítnutí víc | každý balíček |
| Náhodnost pro hedged podepisování ML-DSA | 32 | každý podpis balíčku a každá karta |
| Sůl a nonce blobu identity v2 | 16 + 12 | každé zabalení |
| Seed nové identity | 32 | každá nová identita |
| Nonce úložiště kontaktů | 12 | každé uložení úložiště kontaktů |
| Pozice pro kontrolu obnovovacích slov | 1 na pozici, při odmítnutí víc | každá kontrola obnovovacích slov |
| Název dočasného výstupu (`.forge-partial-…`) | 8 | každý dočasný soubor nebo složka |
| Složka záznamů každého běhu aplikace | 8 | každé spuštění |
| Název složky pro příchozí soubor sdílený do aplikace (Android) | 16 | každý soubor sdílený do aplikace nebo vybraný |

<details class="checked">
<summary>Jak se to kontroluje</summary>

Automatické testy zapečetí mnoho slotů klíčů a blobů identity a kontrolují, že každá náhodná hodnota je pokaždé nová a že hodnoty losované pro různé účely nesdílejí žádné bajty. U zdroje náhodnosti se kontroluje, že odpovídá a že pokaždé dává jiný výstup.

</details>

---

## 11. Testování

**Stručně.** Každá změna kryptografie byla napsána tak, že nejdříve vznikl test. Postkvantové algoritmy se kontrolují proti vlastním testovacím datům NIST a proti druhé, nezávislé implementaci. Ukázkové soubory ve všech dřívějších formátech, které aplikace stále čte, jsou uchovávány spolu s testy a každá nová verze je musí otevřít.

### 11.1 Testovací data NIST

Spouští se podmnožina testovacích vektorů ACVP od NIST (zveřejněné známé odpovědi, převzaté 13. listopadu 2026, se zaznamenaným zdrojem a hašem celého souboru NIST) pro ML-KEM-768 a ML-KEM-1024 (generování klíčů, zapouzdření, dekapsulace) a ML-DSA-87 (generování klíčů, podepisování, kontrola podpisů). Soubory s testovacími daty jsou připnuty hašem.

### 11.2 Křížová kontrola s libcrux

Kód RustCrypto aplikace se porovnává s libcrux, nezávislou implementací používanou jen v testech. Pro 3 pevné a 200 nových náhodných seedů musí obě implementace v každém případě dát totožné veřejné klíče, šifrové texty a sdílená tajemství ML-KEM-768 a ML-KEM-1024, otevřít šifrové texty té druhé a shodnout se na výsledku implicitního odmítnutí podle FIPS 203 pro změněný šifrový text; a dát totožné veřejné klíče a podpisy ML-DSA-87 ze stejného seedu a stejné náhodnosti, přičemž každá přijme podpisy té druhé a RustCrypto je pro jinou zprávu odmítne. libcrux, který nové klíče identity odvozuje sám, musí také dostat stejné klíče.

### 11.3 Zmrazené testovací soubory, připnuté hašem

Každý dřívější formát, který aplikace stále čte, má zmrazené testovací soubory, které jednou vytvořil generátor a které se nikdy znovu negenerují: balíčky engine 1 a engine 2, bloby identity, obnovovací slova, úložiště kontaktů, soubory nastavení a karta v1. v3 přidává zmrazené balíčky (poznámku, soubor s jedním příjemcem se starou kartou, složku přes dva bloky), kartu v2, blob identity v2 a balíček zapečetěný ke kartě v2 druhé osoby a kvůli opravě klíčů z oddílu 8 také kartu v2 vytvořenou s novými klíči, balíčky (engine 2 a v3) zapečetěné k novým klíčům a očekávané nové klíče a DID testovacích identit. SHA-256 každého zmrazeného souboru je připnut a testy selžou, pokud kterýkoli soubor připnutý není nebo se změnil. Každá pozdější verze je musí všechny dál otevírat.

### 11.4 Testy změn

Každý z těchto případů je odmítnut a nic se neuchová: balíček useknutý na každé hranici bloků, uvnitř bloku, u traileru a o jeden bajt; jeden bajt za trailerem; každá jiná hodnota příznaku každého bloku; jeden změněný bajt v soli, ve slotu, v závazku, v metadatech, v délce, šifrovém textu a tagu bloku a v traileru; neznámá sada; uměle vytvořené délky; počet slotů, který není zaokrouhleným počtem; příjemce, který sestaví obsah znovu pod podpisy podepisujícího; balíček se dvěma klíči; slot přesunutý do jiného souboru; padělaný klíč X25519 malého řádu; změněný klíč příjemce.

### 11.5 Testy formátu a zpáteční cesty

Struktura se kontroluje bajt po bajtu, spolu s pravidly výplně, fiktivními sloty, férovostí míchání, tím, že dvě zapečetění téhož souboru nemají společného nic kromě struktury, a tím, že balíčky se otevřou jen svému odesílateli a svým příjemcům.

### 11.6 Testy úniků

U uložených bajtů balíčku v3 (hlavička, sloty, závazek, trailer), karty v2 a blobu identity v2 se kontroluje, že nesdílejí žádný 8bajtový úsek s tajemstvím: u celého balíčku s klíčem balíčku, se třemi podklíči z něj vytvořenými, se seedem odesílatele a s tajemstvími Ed25519, ML-DSA-87, ML-KEM-768 a ML-KEM-1024 z něj vytvořenými a se seedem a tajemstvími ML-KEM příjemce; u karty v2 se seedem a jeho tajemstvími Ed25519, ML-DSA-87 a ML-KEM-1024; u blobu identity se seedem a klíčem vytvořeným z hesla.

### 11.7 Posouzení

Každou část práce posoudil posuzovatel AI, který práci předtím neviděl, a každý problém, který tato posouzení našla, byl opraven nebo předložen vývojáři dříve, než byla práce sloučena. Před vydáním posoudil celé vydání nový posuzovatel AI, s druhým průchodem, který celý přečetl kód, jenž čte a zapisuje soubory v3, a další posouzení AI hledalo cokoli, co rozbily poslední změny před vydáním. Jde o interní posouzení, která provedli posuzovatelé AI, ne o externí audit: audit lidskými kryptografy zatím neproběhl.

### 11.8 Úplné kontroly

Úplné kontroly pro verzi 3.0.0 prošly na Macu, spolu s testy pro Android. Ve Windows běží stejné testy v sestavení pro vydání dříve, než se vytvoří aplikace pro Windows.

<details class="checked">
<summary>Jak se to kontroluje</summary>

Testy popsané zde jsou uchovávány spolu s kódem aplikace. Testy, které pokrývají určitou změnu, se spouštějí s touto změnou a celá sada se před vydáním spouští na platformách uvedených v oddílu 9.5. Zmrazené testovací soubory jsou připnuty svými haši, takže změněný nebo znovu vygenerovaný soubor způsobí selhání testů.

</details>

---

## 12. Kompatibilita se staršími formáty

**Stručně.** Každý soubor `.vlt2` a každá identita, každé obnovovací slovo a každý kontakt vytvořené dřívější verzí dál fungují, bez nového kroku. Jediná viditelná změna: DID a kód kontaktu každé identity se jednou změní (oddíl 2.3), takže kontakty potřebují novou kartu, aby soubory mohly ukazovat jméno odesílatele. Staré soubory se nikdy nemění. Nové soubory se ve starších verzích aplikace neotevřou; starší verze ukážou chybu (ve verzi 2.0.0 „Nelze dokončit“) a nic nezmění; stačí aktualizovat na v3, jakmile bude dostupná v obchodě s aplikacemi, který uživatel používá.

### 12.1 Co dál funguje

| Co člověk má | Po v3 |
|---|---|
| Balíčky vytvořené před v3 (engine 1 a engine 2; končí na `.vlt2`, stejně jako soubory v3) | Otevírají se jako dříve, navždy. Zobrazí se jako „Odesílatel není uveden“, s textem „Tento soubor byl vytvořen starší verzí Doughnut Forge, takže neuvádí, kdo ho poslal.“, i když jsou od kontaktu nebo od samotného uživatele. |
| Blob identity v1 | Odemyká se jako dříve; při příštím odemknutí se bez nového kroku znovu zabalí jako v2, vázaný na nový DID |
| 24 obnovovacích slov | Beze změny; obnovení dá stejný seed, nový DID a všechny klíče |
| Vlastní DID, kontaktní karta a kód kontaktu uživatele | Jednou se změní, při prvním odemknutí ve v3 (oddíl 2.3). Soubory zapečetěné ke staré kartě se stále otevřou. Kontakty, které mají starou kartu, potřebují novou, aby soubory od uživatele mohly ukazovat jeho jméno |
| Úložiště kontaktů | Otevírá se jako dříve; jen nová volitelná pole |
| Kontaktní karty v1 | Importují se jako dříve; soubory od těchto kontaktů se ukazují jako od neznámého odesílatele, dokud tyto kontakty nenasdílejí kartu v2 |
| Uložené kontakty | Zachovány a stále jim lze posílat (slot ML-KEM-768 zapečetěný ke starému DID). Výběr karty v2 s novým DID v okně „Aktualizovat kontaktní kartu“ kontakt nahradí a zachová jeho jméno; porovnejte její kód kontaktu. |
| Nastavení otisku prstu, obličeje, Face ID a Touch ID | Beze změny |

### 12.2 Co se stane při uložení

Aplikace nikdy nepřepisuje existující balíček. Každý balíček, který vytvoří od v3 dál, je balíček v3, a to i tehdy, když uživatel otevře starý soubor a znovu ho zašifruje. Staré soubory na disku se nikdy nemění.

### 12.3 Starší aplikace a nové soubory

- Starší aplikace nedokáže otevřít balíčky v3 ani blob identity v2 a kartu v2 odmítne jako nepodporovanou verzi (zkontrolováno v kódu produkčního vydání; kontrola starších verzí proti novým souborům karty netestuje). Nic se nezapíše a nic se neztratí.
- Čtyři zkontrolované vydané verze, 2.0.0 (produkční vydání), 0.4.44, 0.4.42 a 0.4.41, každá odmítnou balíček v3 a nic nezapíšou. (Zkontrolováno spuštěním enginu každé z nich na Macu proti každému zmrazenému balíčku v3: každá selže s chybou, která uvádí nepodporovaný engine, a nic nezapíše do cílové složky ani vedle souboru.) Od tohoto vydání se soubor z ještě novější verze ohlásí jako „Vytvořeno novější verzí“.
- Blob identity v2 ve starší aplikaci (možné jen přechodem na starší verzi na testovacím počítači) selže jako nesprávné heslo; obnovovací slova identitu stále obnoví.
- v3 se do každého obchodu s aplikacemi dostává zvlášť, podle toho, kdy ji daný obchod zpřístupní. Dokud se nedostane do obchodu, který uživatel používá, jeho aplikace nemůže otevřít soubory v3, jak je popsáno výše, a nic se neztratí; po aktualizaci se tytéž soubory otevřou.

<details class="checked">
<summary>Jak se to kontroluje</summary>

Zmrazené soubory ze všech dřívějších formátů, které se stále čtou (balíčky engine 1 a engine 2, bloby identity verze 1, obnovovací slova, úložiště kontaktů, soubory nastavení a karta v1), se uchovávají beze změny a testy každé nové verze je otevírají. Uchovávají se a otevírají také soubory vytvořené kódem předchozího vydání, včetně složek. Testy kontrolují, že balíček, karta nebo identita z novější verze se ohlásí jako „Vytvořeno novější verzí“ a že starší aplikace přečte jméno identity verze 2 a pak ji nedokáže odemknout, stejně jako u nesprávného hesla. U produkčního vydání 2.0.0 a tří dřívějších, 0.4.44, 0.4.42 a 0.4.41, se kontroluje, že každé odmítne každý zmrazený testovací soubor v3 s chybou, která uvádí nepodporovaný engine, a nic nezapíše do cílové složky ani vedle souboru, přičemž soubory vytvořené současným kódem ve formátech, které zná, stále otevírá.

</details>

---

## 13. Knihovny

**Stručně.** Doughnut Forge používá pro každý algoritmus známé open-source knihovny a nepíše vlastní šifry. Způsob, jakým jsou kombinovány (oddíly 4 až 6), je vlastní kód aplikace.

Podle zamčeného seznamu verzí knihoven aplikace pro vydání 3.0.0.

| Účel | Knihovna | Verze |
|---|---|---|
| AES-256-GCM | aes-gcm (RustCrypto) | 0.10.3 |
| Argon2id | argon2 (RustCrypto) | 0.5.3 |
| ML-KEM-768 a ML-KEM-1024 | ml-kem (RustCrypto) | 0.3.2 |
| ML-DSA-87 | ml-dsa (RustCrypto) | 0.1.2 |
| X25519 | x25519-dalek | 2.0.1 |
| Ed25519 | ed25519-dalek | 2.2.0 |
| Curve25519 | curve25519-dalek | 4.1.3 |
| HKDF | hkdf (RustCrypto) | 0.12.4 |
| SHA-256 a SHA-512 | sha2 (RustCrypto) | 0.10.9 |
| Porovnání v konstantním čase | subtle | 2.6.1 |
| Zdroj náhodnosti operačního systému | getrandom | 0.2.17 (vlastní modul aplikace pro náhodnost; jiné knihovny do sestavení přinášejí také 0.3.4 a 0.4.3) |
| Obnovovací slova | bip39 | 2.2.2 |
| Tajemství v paměti | secrets (libsodium) | 1.3.0 |
| Mazání tajemství z paměti | zeroize | 1.9.0 |
| Komprese | zstd | 0.13.4 |
| Jen křížová kontrola v testech, nikdy v aplikaci | libcrux-ml-kem, libcrux-ml-dsa | 0.0.11 |

<details class="checked">
<summary>Jak se to kontroluje</summary>

Výše uvedené verze jsou převzaty ze zamčeného seznamu knihoven aplikace, který pro každé sestavení určuje přesnou verzi každé knihovny. Automatický test kontroluje, že knihovny pro kompresi zůstávají na verzích, které opravují jejich zveřejněná bezpečnostní upozornění, nebo na vyšších. Postkvantové knihovny se kontrolují proti testovacím datům NIST a proti libcrux, jak popisuje oddíl 11.

</details>

---

## Slovníček pojmů

- **AES-256-GCM.** Široce používaná šifra, která šifruje data a přidává 16bajtový tag, takže jakákoli změna zašifrovaných dat způsobí, že se neotevřou. „256“ je délka klíče v bitech.
- **Argon2id.** Funkce pro zesílení hesla, kvůli které stojí každý pokus o uhodnutí hesla pevně dané množství času a paměti.
- **Přidružená data (AAD).** Dodatečná data, která nejsou zašifrovaná, ale jsou vázaná na zašifrovanou zprávu, takže jejich změna způsobí, že se zpráva neotevře.
- **BIP-39.** Zveřejněný standard pro zápis tajemství jako seznamu slov.
- **Kontaktní karta.** Malý soubor (`.vltc2`) se jménem a veřejnými klíči člověka, který ho sdílí, aby mu ostatní mohli posílat soubory.
- **Kód kontaktu.** 16 znaků vytvořených z DID identity a u nové karty také z jejích dvou podpisových klíčů. Dva lidé ho porovnají osobně nebo během hovoru, aby se ujistili, že karta je ta správná.
- **DEK, klíč balíčku.** Náhodný klíč, který chrání jeden soubor. Uzamyká se zvlášť pro každou osobu, pro kterou je soubor určen.
- **DID.** Decentralizovaný identifikátor: veřejný název identity, který uvádí její veřejné klíče X25519 a ML-KEM-768.
- **Ed25519.** Široce používané klasické podpisové schéma.
- **Efemérní klíč.** Klíč vytvořený nově pro jedno použití a poté zahozený.
- **Haš (SHA-256, SHA-512).** Funkce, která převede libovolný vstup na krátký otisk pevné délky; změna kteréhokoli bajtu vstupu otisk úplně změní.
- **HKDF.** Standardní funkce, která z jednoho tajemství vytvoří několik nezávislých klíčů, z nichž každý je vázán na vlastní štítek.
- **Hybridní.** Klasická metoda a postkvantová metoda použité společně, takže útočník musí prolomit obě. Oddíl 8 uvádí jedno omezení, pro identity, jejichž DID z doby před v3 byl sdílen.
- **Závazek ke klíči.** Hodnota uložená v souboru, která ho váže přesně k jednomu klíči, takže jeden soubor nelze sestavit tak, aby se různým lidem otevřel jinak.
- **Slot klíče.** Část hlavičky souboru, která obsahuje klíč souboru, uzamčený pro jednu osobu.
- **ML-DSA-87.** Postkvantové podpisové schéma, které NIST standardizoval ve FIPS 204, v nastavení s nejvyšší silou.
- **ML-KEM-768, ML-KEM-1024.** Postkvantová výměna klíčů, kterou NIST standardizoval ve FIPS 203. 1024 je nastavení s nejvyšší silou.
- **NIST.** Americký Národní institut pro standardy a technologie (National Institute of Standards and Technology), který vydává zde použité postkvantové standardy.
- **Nonce.** „Číslo použité jednou“: hodnota, která se pod stejným klíčem nesmí nikdy opakovat.
- **Postkvantový.** Navržený tak, aby odolal útokům budoucích kvantových počítačů.
- **Obnovovací slova.** 24 slov, která jsou zapsaným seedem.
- **Sůl.** Náhodná hodnota přimíchaná při vytváření klíče, takže stejné heslo nebo tajemství dá pokaždé jiný klíč.
- **Seed.** Jediné 32bajtové tajemství, ze kterého vzniká každý klíč identity.
- **Postranní kanál.** Informace, která uniká z toho, jak zařízení pracuje (časování, spotřeba energie, paměť), a ne z toho, co vydává.
- **Podpis.** Hodnota vytvořená soukromým klíčem, kterou může zkontrolovat kdokoli s odpovídajícím veřejným klíčem a která ukazuje, že se podepsaná data od podepsání nezměnila.
- **X25519.** Široce používaná klasická výměna klíčů založená na eliptických křivkách.
- **Zstandard.** Metoda komprese, používaná před šifrováním ke zmenšení souborů.
