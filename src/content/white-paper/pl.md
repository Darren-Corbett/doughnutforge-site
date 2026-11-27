---
title: Biała księga bezpieczeństwa Doughnut Forge
description: Jak Doughnut Forge chroni pliki, klucze i tożsamości, najpierw prostymi słowami, potem z pełnymi szczegółami technicznymi, i jak sprawdzana jest każda część.
lead: Jak Doughnut Forge chroni pliki, klucze i tożsamości. Każda sekcja zaczyna się prostymi słowami, a potem podaje wszystkie szczegóły.
pdf: Pobierz białą księgę (PDF)
lang: pl
reference: To jest tłumaczenie. Wersją referencyjną jest wersja angielska.
---

## Przegląd

**Co chroni Doughnut Forge.** Doughnut Forge szyfruje pliki, foldery i notatki tak, aby mogły je otworzyć tylko osoby, dla których są przeznaczone. Działa na Androidzie, iPhonie i iPadzie, Macu oraz Windows. Nie ma serwerów, kont ani przechowywania w chmurze. Klucze powstają na urządzeniu, pliki są szyfrowane na urządzeniu i nic nie opuszcza urządzenia, chyba że dana osoba to udostępni.

**Jak.** Każda osoba ma jedną tożsamość: sekret złożony z 32 losowych bajtów, zapisany jako 24 słowa odzyskiwania. Wszystkie klucze tej osoby powstają z tego sekretu. Gdy plik jest szyfrowany, zostaje zamknięty własnym, nowym kluczem, a ten klucz jest następnie zamykany osobno dla każdej osoby, która może plik otworzyć. Każde z tych zamknięć używa jednocześnie dwóch metod: klasycznej, od dawna uznawanej za godną zaufania, oraz postkwantowej, zaprojektowanej tak, aby opierała się atakom przyszłych komputerów kwantowych. Metody postkwantowe są standardami NIST (NIST to amerykański Narodowy Instytut Standaryzacji i Technologii, National Institute of Standards and Technology). Atakujący musiałby złamać obie, z jednym ograniczeniem: w przypadku tożsamości, której publiczna nazwa (jej DID) sprzed v3 została udostępniona, przyszły komputer kwantowy nadal mógłby odtworzyć każdy klucz (sekcja 8, „Słabość znaleziona i naprawiona przed wydaniem”). Każdy nowy plik jest też podpisywany dwukrotnie przez osobę, która go utworzyła, znów jedną metodą klasyczną i jedną postkwantową, a podpisy obejmują cały plik. Na urządzeniu tożsamość jest przechowywana w postaci zamkniętej hasłem tej osoby, rozciąganym przez celowo powolną i wymagającą dużo pamięci funkcję, tak aby zgadywanie haseł było kosztowne.

**Co widzi osoba korzystająca z aplikacji.** Plik w nowym formacie, który został zmieniony, ucięty, przestawiony lub zmieszany z innym plikiem, nie otwiera się i nic z niego nie zostaje zachowane, chyba że osoba zatrzyma otwieranie folderu w trakcie: wtedy pliki już ukończone zostają zachowane (sekcja 7.4).

Na komputerze Mac lub z Windows, jeśli sama aplikacja zostanie zatrzymana podczas otwierania pliku (przez awarię lub wymuszone zamknięcie), tymczasowa kopia już otwartej części może pozostać w folderze, do którego plik był otwierany, aż do następnego uruchomienia aplikacji. Aplikacja zapisuje informację o każdej takiej kopii przed jej utworzeniem i usuwa kopię przy następnym uruchomieniu; jeśli nie może dotrzeć do folderu, przy każdym uruchomieniu, po odblokowaniu, informuje osobę, gdzie jest kopia, dopóki kopia nie zniknie (sekcje 4.8 i 8.2). Na iPhonie, iPadzie i Androidzie aplikacja otwiera pliki do własnego prywatnego folderu, który opróżnia przy każdym uruchomieniu.

Aplikacja wskazuje kontakt jako nadawcę tylko wtedy, gdy plik jest podpisany kluczami z nowej karty tego kontaktu. W przeciwnym razie pokazuje, że nadawca jest nieznany. Nazwa jest tylko tak wiarygodna jak karta: porównaj kod kontaktu.

**Przed czym nie chroni.**

- Urządzenie, które już zostało przejęte (złośliwe oprogramowanie lub ktoś, kto kontroluje urządzenie, gdy aplikacja jest odblokowana).
- Każdy, kto ma 24 słowa odzyskiwania albo hasło razem z urządzeniem; na iPhonie i iPadzie z włączonym Face ID lub Touch ID także każdy, kto ma urządzenie i jego kod.
- To, co odbiorcy robią z plikiem, gdy już go otworzą. Odbiorcy mogą też pokazać innym, kto podpisał plik.
- To, co widać z zewnątrz pliku: jego rozmiar, jego nazwa na dysku, jego daty, miejsce, w którym jest przechowywany, i sposób, w jaki jest wysyłany.
- Utracone hasło, gdy utracone są też słowa odzyskiwania. Nie ma serwera ani innej drogi powrotu.
- Przyszły komputer kwantowy w przypadku tożsamości, której DID lub karta kontaktowa sprzed v3 zostały udostępnione, w przypadku każdego pliku w starszym formacie (engine 1), którego nagłówek wymienia ten DID, oraz w przypadku pliku wysłanego do kontaktu znanego tylko ze starej karty, ponieważ klucz tego pliku jest zamknięty dla starego DID tego kontaktu (sekcja 3.2). Nowe słowa odzyskiwania (nowa tożsamość) to jedyny sposób naprawy dla narażonej tożsamości. Zaktualizowanie kontaktu jego nową kartą nie pomaga: stary DID tego kontaktu był na starej karcie, więc ziarno tego kontaktu, a wraz z nim jego nowe klucze, pozostają narażone. Późniejsze pliki chroni tylko to, że ten kontakt utworzy nową tożsamość i udostępni jej kartę (sekcja 8).
- Każdy, kto później zdobędzie słowa odzyskiwania lub ziarno tożsamości. Nie ma forward secrecy (utajniania z wyprzedzeniem) ani unieważniania: pliki są zamykane dla długotrwałych kluczy każdego odbiorcy, utworzonych z ziarna (świeża jest tylko strona nadawcy w każdym slocie), więc każdy, kto później zdobędzie 24 słowa odzyskiwania lub ziarno, może otworzyć każdy zarejestrowany plik wysłany do tej tożsamości. Wyciekłej tożsamości nie można unieważnić ani wymienić inaczej niż przez utworzenie nowej tożsamości, a stare pliki pozostają czytelne przy użyciu starej.
- Słabości algorytmów, których nikt jeszcze nie znalazł. Użycie dwóch metod jednocześnie ogranicza szkody, jeśli jedna z nich zostanie złamana (w przypadku tożsamości nieobjętych powyższym ograniczeniem); nie może wykluczyć wad w obu.

**Co nowego w formacie kryptograficznym v3.** v3 to nowy format pliku, nowa karta kontaktowa, nowy kod kontaktu i nowy sposób przechowywania tożsamości pod hasłem. Dodaje do każdej tożsamości ML-KEM-1024 i ML-DSA-87 (najsilniejsze ustawienia standardów ML-KEM i ML-DSA od NIST), podpisuje cały plik zarówno podpisem klasycznym, jak i postkwantowym, wiąże każdą część pliku z każdą inną częścią, pokazuje tylko przybliżony zakres tego, dla ilu osób jest plik i jak długa jest jego nazwa (liczba odbiorców znanych tylko ze starej karty nadal jest widoczna dokładnie), i przechowuje tożsamość przy znacznie silniejszych ustawieniach hasła. Tworzy też klucze X25519 i Ed25519 każdej tożsamości z ziarna za pomocą osobnych, własnych etykiet, więc DID i kod kontaktu każdej tożsamości zmieniają się jeden raz (sekcja 2.3). Każdy plik `.vlt2` utworzony we wcześniejszej wersji nadal się otwiera.

**O tym dokumencie.** Opisuje Doughnut Forge 3.0.0, wydanie, które wprowadza format kryptograficzny v3. Aplikacja Doughnut Forge nie przeszła zewnętrznego audytu bezpieczeństwa: audyt przeprowadzony przez ludzkich kryptografów jeszcze się nie odbył. Przeglądy opisane w sekcji 11.7 przeprowadzili recenzenci AI. Każda sekcja zaczyna się krótkim podsumowaniem prostymi słowami, potem podaje pełne szczegóły techniczne i kończy się częścią „Jak to jest sprawdzane”: co przetestowano i w jaki sposób. Na końcu znajduje się słowniczek. W tym dokumencie otwarcie pliku oznacza to, co robi w aplikacji funkcja Odszyfruj.

---

## 1. Zasady projektowe

**W skrócie.** Doughnut Forge działa w całości na urządzeniu, tworzy każdy klucz z jednego sekretu i dla każdego nowego pliku i każdej nowej karty kontaktowej używa razem metody od dawna stosowanej („klasycznej”) i metody postkwantowej. Opiera się na opublikowanych, szeroko stosowanych standardach i odrzuca każdy plik, kartę lub tożsamość, których układ nie jest dokładnie zgodny z ich formatem.

1. **Zawsze offline.** Aplikacja nie nawiązuje żadnych własnych połączeń sieciowych: nie ma konta, logowania, analityki, raportów o awariach ani sprawdzania aktualizacji. (Apple, Google i Microsoft mogą zbierać raporty o awariach za pośrednictwem systemu operacyjnego, gdy osoba zezwoli na to we własnych ustawieniach systemu; sama aplikacja niczego nie wysyła. Aby takie raporty dało się odczytać, do każdej kompilacji na iPhone’a i iPada dołączone są nazwy własnych funkcji aplikacji, które trafiają tylko do Apple, razem z przesyłaną kompilacją. Kompilacja 3.0.0 na Maca ich nie zawiera.) Nie ma serwera, który mógłby przechowywać klucze, widzieć, kto z kim się komunikuje, albo zostać zmuszony do wydania czegokolwiek. Na urządzeniach iPhone, iPad i Android Doughnut Forge można bezpłatnie pobrać i używać, w tym szyfrować tekst i otwierać wszystko, co ktoś Ci wyśle. Szyfrowanie plików, zdjęć i filmów to jednorazowy zakup. Zakup w całości obsługuje App Store lub Google Play: ze sklepem komunikują się własna aplikacja sklepu i system operacyjny. Aplikacja pyta system o cenę, o arkusz zakupu sklepu i o to, czy zakup jest posiadany; na Androidzie potwierdza też zakup. Na iPhonie i iPadzie aplikacja uznaje tylko zakupy, które App Store podpisał, a StoreKit sprawdził na urządzeniu. Na Androidzie aplikacja sprawdza każdy zakup na urządzeniu względem podpisu Google Play, używając klucza publicznego aplikacji z Google Play. Robi to, zanim szyfrowanie plików zostanie włączone lub zakup zostanie potwierdzony w Google Play. Zakup, który nie przejdzie tego sprawdzenia, nie liczy się wcale. Na iPhonie, iPadzie i Androidzie zapisany zakup jest zamykany kluczem przechowywanym w bezpiecznym magazynie urządzenia. Jeśli zamknięcie się nie zgadza, szyfrowanie plików czeka, aż sklep potwierdzi zakup. Szyfrowanie tekstu i otwieranie wszystkiego, co wysłano do osoby, nadal działa. Apple lub Google widzi, że konto w sklepie dokonało zakupu, jak przy każdym zakupie; żadna z tych firm nie widzi plików, kluczy, kontaktów ani tożsamości, a aplikacja niczego do nich nie wysyła. Na iPhonie i iPadzie za zakup uznawany jest też sprawdzony zapis App Store o pierwszym pobraniu przed wersją 3.0.0. Szyfrowanie plików blokuje się ponownie tylko wtedy, gdy sam sklep zgłosi, że zakup został zwrócony lub nie jest już posiadany; gdy sklep jest nieosiągalny, nic się nie zmienia. Szyfrowanie tekstu i otwieranie wszystkiego, co wysłano do osoby, nigdy nie są blokowane. Mac i Windows to płatne aplikacje, kupowane raz w ich własnych sklepach, bez zakupu w aplikacji. Czym można to wykazać, zależy od platformy. Na każdej platformie własny kod aplikacji nie zawiera wywołań sieciowych i nie używa żadnej wtyczki sieciowej, a zasady treści aplikacji (content policy) pozwalają jej ekranom łączyć się tylko z własnym rdzeniem aplikacji. Na Androidzie wersje wydawnicze dodatkowo nie zawierają uprawnień do korzystania z internetu i do wyświetlania połączeń sieciowych. Dlatego sam Android blokuje każde połączenie aplikacji, także biblioteki zakupów. Na Macu, iPhonie, iPadzie i Windows system nie blokuje połączeń (ustawienia piaskownicy aplikacji na Maca zezwalają na połączenia wychodzące), więc tam opiera się to wyłącznie na kodzie aplikacji.
2. **Jedna tożsamość z jednego sekretu.** Tożsamość osoby to jeden 256-bitowy losowy sekret, nazywany ziarnem (seed). Każdy klucz prywatny powstaje z niego, więc 24 słowa odzyskiwania przywracają każdy klucz, na dowolnym urządzeniu.
3. **Domyślnie hybrydowo.** „Hybrydowy” oznacza dwie metody użyte razem. Każda wymiana kluczy (krok, który pozwala odbiorcy, i tylko temu odbiorcy, odzyskać klucz pliku) używa razem algorytmu klasycznego i algorytmu postkwantowego, a każdy podpis v3 jest składany dwukrotnie, raz każdym rodzajem. Atakujący musi złamać oba, z wyjątkiem tożsamości, której DID sprzed v3 został udostępniony: to ograniczenie opisuje sekcja 8.
4. **Standardowe elementy, żadnych nowych prymitywów.** Prymityw to podstawowy element kryptograficzny, na przykład szyfr. Doughnut Forge używa AES-256-GCM, X25519, Ed25519, ML-KEM (FIPS 203), ML-DSA (FIPS 204), SHA-2, HKDF i Argon2id z utrzymywanych bibliotek open source w języku Rust. Łączy je; nie wymyśla szyfrów.
5. **Jeden klucz do jednego zadania.** Każdy klucz służy jednemu celowi i jest oddzielony od każdego innego własną etykietą w HKDF (standardowej funkcji, która zamienia jeden sekret w kilka niezależnych kluczy).
6. **Odrzucaj, nie zgaduj.** Pakiet v3, karta v2 lub tożsamość, których układ nie jest dokładnie zgodny z ich formatem, są odrzucane. (Zapieczętowane metadane i zapisana tożsamość to JSON: ich czytniki wymagają swoich pól i ignorują wszelkie inne; sekcje 4.2 i 5.2). Nic z pliku nie jest pokazywane na ekranie, nazywane ani zachowywane, dopóki nie zostaną zaliczone wszystkie sprawdzenia (wyjątki podaje sekcja 4.8).
7. **Pliki utworzone we wcześniejszych wersjach otwierają się na zawsze.** Każdy format, jaki aplikacja kiedykolwiek zapisała w pliku `.vlt2`, łącznie z v3, pozostaje czytelny. Żadne słowo odzyskiwania nigdy się nie zmienia. v3 robi jeden wyjątek dotyczący kluczy: klucze X25519 i Ed25519, a wraz z nimi DID i kod kontaktu, zmieniają się jeden raz, aby naprawić słabość (sekcja 8); pliki zamknięte dla starych kluczy nadal się otwierają.
8. **Rdzeń sam wszystko sprawdza.** Rdzeń aplikacji, napisany w języku Rust, nie ufa temu, co przesyłają ekrany aplikacji: przy odblokowaniu sam odczytuje zapisaną tożsamość, a ponadto sprawdza każdą ścieżkę, każdy klucz i każdy podpis. Tożsamość, którą sam utworzył, zapisuje w czterech momentach: gdy tożsamość jest tworzona (po sprawdzeniu słów odzyskiwania lub gdy osoba pominie to sprawdzenie), przywracana, otrzymuje nowe hasło albo jest przepisywana przy odblokowaniu (sekcja 5.3). Poza jej wymazaniem, gdy osoba usuwa tożsamość (Usuń tożsamość, na co rdzeń pozwala tylko wtedy, gdy ta tożsamość jest odblokowana), jedyną inną zmianą, jaką zapisuje, jest nowa nazwa zapisanej tożsamości. Nazwa to jedyna część zapisanej tożsamości, która pochodzi z ekranów; rdzeń porównuje ją z zasadami dotyczącymi nazw, gdy tożsamość jest tworzona, przywracana lub otrzymuje nową nazwę. Nigdy nie zapisuje tożsamości przesłanej przez ekrany i nigdy nie zapisuje niczego w miejsce innej zapisanej tożsamości.

<details class="checked">
<summary>Jak to jest sprawdzane</summary>

Testy automatyczne odczytują ustawienia aplikacji na Androida, aby sprawdzić, że wersje wydawnicze nie zawierają uprawnień do korzystania z internetu i do wyświetlania połączeń sieciowych. Biblioteka zakupów dodałaby oba. Zasady treści aplikacji, ustawione w jej konfiguracji, pozwalają jej ekranom łączyć się tylko z własnym rdzeniem aplikacji; żaden test automatyczny ich nie odczytuje. Testy automatyczne sprawdzają, że polecenia odblokowania nie przyjmują od ekranów żadnej tożsamości, tylko odczytują zapisaną. Inne testy sprawdzają, że żadne polecenie nie zapisuje tożsamości przesłanej przez ekrany, że tworzenie zapisuje dokładnie tę tożsamość, którą utworzył rdzeń, i dopiero po sprawdzeniu słów odzyskiwania lub po tym, jak osoba zdecyduje się pominąć to sprawdzenie, że przywracanie w miejsce innej zapisanej tożsamości jest odrzucane i niczego nie otwiera, oraz że tworzenie i przywracanie odrzucają nazwę, którą odrzucają zasady aplikacji dotyczące nazw (bez liczenia spacji, tabulatorów i podziałów wiersza na obu końcach: ponad 64 znaki, nic widocznego albo znak sterujący lub znak kierunku tekstu), zanim zostanie utworzony jakikolwiek klucz lub użyte jakiekolwiek słowo odzyskiwania. Testy automatyczne sprawdzają, że szyfrowanie plików jest odrzucane w rdzeniu aplikacji, dopóki jest zablokowane, niezależnie od tego, co przesyłają ekrany, że tekst nigdy nie jest blokowany oraz że Mac i Windows nigdy się nie blokują. Na iPhonie i iPadzie testy sprawdzają, że sprawdzony zapis App Store o pierwszym pobraniu przed wersją 3.0.0 jest uznawany za zakup. Testy sprawdzają też, że szyfrowanie plików blokuje się ponownie tylko po własnej, jednoznacznej odpowiedzi sklepu (na Androidzie tylko wtedy, gdy Google Play odpowie, a zakupu nie ma na liście; nigdy po błędzie, bez sieci ani po niejasnej odpowiedzi), oraz że zakup jest potwierdzany dopiero wtedy, gdy Google Play zgłosi go jako opłacony. Inne testy sprawdzają, że zapisany zakup i jego zamknięta kopia są zawsze zapisywane razem. Klucz, którego chwilowo nie da się odczytać, nigdy niczego nie blokuje. Jeśli klucza brakuje lub zapisany zakup zmieniono poza aplikacją, szyfrowanie plików czeka na odpowiedź sklepu. Inne testy sprawdzają, że każdy zakup na Androidzie jest sprawdzany względem podpisu Google Play, zanim zostanie uznany lub potwierdzony. Zakup, który nie przejdzie tego sprawdzenia, nigdy nie włącza szyfrowania plików i nigdy go z powrotem nie wyłącza. Na iPhonie i iPadzie sprawdzenie wykonuje sam StoreKit; testy obejmują to, jak rdzeń aplikacji stosuje jego odpowiedź, a nie kod Swift, który ją odczytuje. Każda z pozostałych zasad jest sprawdzana w sekcji, która ją opisuje.

</details>

---

## 2. Klucze ze słów odzyskiwania

**W skrócie.** Tożsamość osoby to jeden sekret złożony z 32 losowych bajtów. 24 słowa odzyskiwania to ten sam sekret zapisany w postaci słów, więc przywracają one każdy klucz. v3 dodaje dwa nowe klucze tworzone z tego samego sekretu, a dwa klucze klasyczne tworzy teraz z niego za pomocą własnych etykiet, zamiast używać samego sekretu jako klucza. Nikt nie musi robić nowej kopii zapasowej. Publiczna nazwa tożsamości (jej DID) i jej kod kontaktu zmieniają się jeden raz, w v3.

### 2.1 Ziarno

Tożsamość to jedno 32-bajtowe ziarno (seed), pobierane z bezpiecznego źródła losowości systemu operacyjnego w chwili tworzenia tożsamości. 24 słowa odzyskiwania to to ziarno zapisane za pomocą angielskiej listy słów BIP-39 (opublikowanej standardowej listy 2048 słów): słowa kodują samo ziarno, z sumą kontrolną BIP-39, więc przywrócenie ze słów daje dokładnie te same 32 bajty.

Ziarno nigdy nie jest przechowywane w postaci jawnej. Na urządzeniu jest przechowywane tylko wewnątrz blobu tożsamości, zapieczętowane hasłem osoby (sekcja 5). Gdy aplikacja jest odblokowana, ziarno jest przechowywane w zablokowanej, chronionej pamięci (zapewnianej przez bibliotekę libsodium) i jest wymazywane, gdy aplikacja się blokuje.

### 2.2 Co powstaje z ziarna

<figure class="diagram">
<svg viewBox="0 0 810 515" role="img" aria-labelledby="keys-title">
<title id="keys-title">Każdy klucz powstaje z ziarna, a ziarno to 24 słowa odzyskiwania</title>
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
<text x="110" y="35" text-anchor="middle">24 słowa odzyskiwania</text>
<text x="122" y="80" font-size="12" fill="#64748b">BIP-39: te same 32 bajty</text>
<text x="110" y="125" text-anchor="middle">Ziarno (32 bajty)</text>
<text x="122" y="170" font-size="12" fill="#64748b">HKDF, etykieta: doughnut-forge v3 x25519 secret</text>
<text x="480" y="181">Para kluczy X25519 (zmiana w v3)</text>
<text x="122" y="214" font-size="12" fill="#64748b">HKDF, etykieta: doughnut-forge v3 ed25519 seed</text>
<text x="480" y="225">Klucz podpisu Ed25519 (zmiana w v3)</text>
<text x="122" y="258" font-size="12" fill="#64748b">HKDF, etykieta: doughnut-forge ml-kem-768 seed</text>
<text x="480" y="269">Para kluczy ML-KEM-768</text>
<text x="122" y="302" font-size="12" fill="#64748b">HKDF, etykieta: doughnut-forge v3 ml-kem-1024 seed</text>
<text x="480" y="313">Para kluczy ML-KEM-1024 (nowa w v3)</text>
<text x="122" y="346" font-size="12" fill="#64748b">HKDF, etykieta: doughnut-forge v3 ml-dsa-87 seed</text>
<text x="480" y="357">Para kluczy ML-DSA-87 (nowa w v3)</text>
<text x="122" y="390" font-size="12" fill="#64748b">HKDF, etykieta: doughnut-forge contact-store v1</text>
<text x="480" y="401">Klucz magazynu kontaktów</text>
<text x="122" y="434" font-size="12" fill="#64748b">HKDF, etykieta: doughnut-forge contact-store id v1</text>
<text x="480" y="445">Nazwa pliku magazynu kontaktów</text>
<text x="480" y="491">DID (publiczna nazwa tożsamości)</text>
</g></svg>
</figure>

| Klucz | Jak powstaje | Od | Zmiana w v3? |
|---|---|---|---|
| **Para kluczy X25519** | HKDF-SHA256 (bez soli, ziarno, etykieta `doughnut-forge v3 x25519 secret`) do 32 bajtów, używane jako sekret X25519 (biblioteka X25519 go „przycina” (clamping), jak stanowi RFC 7748). Przed v3: samo ziarno było sekretem X25519 | **v3** | Zmieniona |
| **Klucz podpisu Ed25519** | HKDF-SHA256 (bez soli, ziarno, etykieta `doughnut-forge v3 ed25519 seed`) do 32 bajtów, używane jako tajny klucz Ed25519 (RFC 8032). Przed v3: samo ziarno było tajnym kluczem Ed25519 | **v3** | Zmieniony |
| Para kluczy ML-KEM-768 | HKDF-SHA256 (bez soli, ziarno, etykieta `doughnut-forge ml-kem-768 seed`) do 64 bajtów, używane jako ziarno FIPS 203 (d, potem z) | pierwsze wydanie | Nie |
| DID | `did:forge:z` + base58 (alfabet Bitcoina) z 1218 bajtów (0x12 0x01, klucz publiczny X25519, klucz publiczny ML-KEM-768) | pierwsze wydanie | Ten sam układ; zmieniony jeden raz w v3, ponieważ jego klucz publiczny X25519 jest nowy |
| Klucz magazynu kontaktów | HKDF-SHA256 (bez soli, ziarno, etykieta `doughnut-forge contact-store v1`) do 32 bajtów | 0.4.x | Nie |
| Nazwa pliku magazynu kontaktów | 8 bajtów z HKDF-SHA256 (bez soli, ziarno, etykieta `doughnut-forge contact-store id v1`) | 0.4.x | Nie |
| **Para kluczy ML-KEM-1024** | HKDF-SHA256 (bez soli, ziarno, etykieta `doughnut-forge v3 ml-kem-1024 seed`) do 64 bajtów, używane jako ziarno FIPS 203 (d, potem z) | **v3** | Nowa |
| **Para kluczy ML-DSA-87** | HKDF-SHA256 (bez soli, ziarno, etykieta `doughnut-forge v3 ml-dsa-87 seed`) do 32 bajtów, używane jako ziarno FIPS 204 (ξ) | **v3** | Nowa |

DID (decentralised identifier, zdecentralizowany identyfikator) to publiczna nazwa tożsamości: ciąg znaków, który każdy może mieć i który wskazuje dwa klucze publiczne danej osoby (X25519 i ML-KEM-768). Para kluczy to klucz prywatny, utrzymywany w tajemnicy, oraz odpowiadający mu klucz publiczny, który można udostępniać.

### 2.3 Co to oznacza

- **Co zostaje.** Klucz ML-KEM-768, klucz magazynu kontaktów i nazwa pliku magazynu kontaktów są co do bajtu takie same jak w każdej wydanej wersji, która je tworzy.
- **Żaden klucz, który v3 publikuje lub którego używa dla nowych plików, nie jest samym ziarnem.** Przed v3 samo ziarno było sekretem X25519 i tajnym kluczem Ed25519. W v3 każdy klucz powstaje z ziarna przez HKDF z własną etykietą. Sekcja 8 wyjaśnia dlaczego („Słabość znaleziona i naprawiona przed wydaniem”).
- **Nikt nie robi nowej kopii zapasowej.** Nowe klucze X25519, Ed25519, ML-KEM-1024 i ML-DSA-87 powstają z tego samego ziarna za pomocą własnych etykiet, więc słowa odzyskiwania, które ludzie już mają, je przywracają.
- **Nowe etykiety są używane raz.** Każda nowa etykieta występuje w aplikacji dokładnie raz i różni się od każdej innej etykiety.
- **Ustalone na zawsze.** Czterech nowych etykiet, 64-bajtowej postaci ziarna ML-KEM i 32-bajtowej postaci ziarna ML-DSA nie można zmienić po wydaniu v3, ponieważ ich zmiana zmieniłaby klucze każdej tożsamości.
- **DID i kody kontaktu zmieniają się jeden raz.** DID nadal wskazuje tylko klucz publiczny X25519 i klucz publiczny ML-KEM-768, w tym samym układzie. W v3 jego klucz publiczny X25519 jest nowy, utworzony przez HKDF, a jego klucz ML-KEM-768 się nie zmienia, więc DID każdej tożsamości, a wraz z nim jej kod kontaktu, zmienia się jeden raz, w v3. Przy pierwszym odblokowaniu w v3 zapisana tożsamość jest przepisywana tak, aby wskazywała nowy DID (sekcja 5.3). Klucze ML-KEM-1024 i ML-DSA-87 są przekazywane na karcie kontaktowej v2 (sekcja 6), a nie w DID.
- **Stare pliki nadal się otwierają.** Pliki utworzone przed v3 zostały zapieczętowane dla starego klucza X25519. Aplikacja nadal tworzy stary klucz z ziarna (samo ziarno, używane jako sekret X25519), tylko w pamięci, aby otwierać pliki zapieczętowane dla niego (pliki utworzone przed v3 oraz nowe pliki od osób, które nadal mają starą kartę) i rozpoznawać stary DID, a potem go odrzuca. Ten klucz nigdy nie jest publikowany: nigdy nie trafia do DID, karty kontaktowej, kodu kontaktu ani pliku, a aplikacja odmawia utworzenia karty lub kodu kontaktu dla starego DID.
- **Ograniczenie.** DID lub karty udostępnionych przed v3 nie można odwołać. W przypadku tożsamości, której stary DID został udostępniony, poprawka nie usuwa słabości; usuwają ją tylko nowe słowa odzyskiwania (nowa tożsamość) (sekcja 8).

<details class="checked">
<summary>Jak to jest sprawdzane</summary>

Testowe tożsamości utworzone przez wcześniejsze wydania są przechowywane jako zamrożone pliki, a testy automatyczne sprawdzają, że każdy klucz, który się nie zmienił, jest nadal dokładnie taki sam i że stary DID jest nadal rozpoznawany jako własny DID tożsamości. Nowe klucze publiczne X25519 i Ed25519 oraz nowy DID są porównywane z wartościami obliczonymi osobno, przez generator, który sam wykonuje HKDF zamiast korzystać z kodu aplikacji. Kolejne testy sprawdzają, że żadna publikowana wartość (DID, karta v2, klucze objęte kodem kontaktu, pakiet) nie ma żadnego wspólnego ciągu 8 bajtów z ziarnem, nowymi sekretami ani starymi kluczami publicznymi; że kod aplikacji używa ziarna bezpośrednio jako klucza tylko w jednym module, tym, który otwiera i rozpoznaje to, co utworzono przed v3; testy symulują też atak opisany w sekcji 8: ze starego DID kandydujące ziarna prowadzą do prawdziwego ziarna, a z nowego DID żadne z nich do niego nie prowadzi. Dwa nowe klucze postkwantowe są przypięte do ustalonych oczekiwanych wartości. Druga, niezależna implementacja ML-KEM i ML-DSA (używana tylko do testów, nigdy w aplikacji) samodzielnie tworzy nowe klucze z tych samych ziaren i musi otrzymać identyczne klucze. Test odczytuje też kod aplikacji, aby sprawdzić, że każda nowa etykieta jest używana dokładnie raz i różni się od każdej innej etykiety.

</details>

---

## 3. Algorytmy i dlaczego wybrano każdy z nich

**W skrócie.** Pliki są zamykane za pomocą AES-256, najczęściej używanego nowoczesnego szyfru. Klucz do każdego pliku jest chroniony dwukrotnie, raz metodą od dawna uznawaną za godną zaufania, a raz nowszą, zaprojektowaną tak, aby opierała się przyszłym komputerom kwantowym, a każdy plik jest podpisywany na te same dwa sposoby. Hasła są rozciągane funkcją, przez którą każda próba zgadnięcia kosztuje czas i pamięć. Dokładne nazwy podaje tabela poniżej.

| Zadanie | Algorytm | Parametry |
|---|---|---|
| Szyfrowanie treści, metadanych, slotów kluczy, stopki i tożsamości | AES-256-GCM | klucz 256-bitowy, nonce 96-bitowy, znacznik 128-bitowy |
| Wymiana kluczy z odbiorcą | X25519 + ML-KEM-1024 (ML-KEM-768 dla kontaktów znanych ze starej karty) | ML-KEM-1024: kategoria NIST 5 (ML-KEM-768: kategoria 3); X25519 około 128 bitów klasycznie |
| Podpisy plików i kart | Ed25519 + ML-DSA-87, oba wymagane | kategoria NIST 5 dla ML-DSA-87 |
| Hasło na klucz | Argon2id | 256 MiB, 3 przebiegi, 1 tor (nowe tożsamości oraz każda tożsamość po jej pierwszym odblokowaniu w 3.0.0) |
| Wyprowadzanie i etykietowanie kluczy | HKDF-SHA256 | RFC 5869 |
| Skróty | SHA-512 (skrót nagłówka, transkrypt treści), SHA-256 (wewnątrz HKDF, powiązanie slotu, kody kontaktu) | |

Kategorie bezpieczeństwa NIST mają numery od 1 do 5; kategoria 5 jest najwyższa, porównywalna siłą z AES-256.

### 3.1 AES-256-GCM

AES-GCM to najszerzej wdrożony szyfr tego rodzaju, szybki na każdej platformie, na której działa aplikacja, i sam sprawdza swój wynik: każda zaszyfrowana wiadomość ma 16-bajtowy znacznik (tag), a każda zmiana zaszyfrowanych bajtów lub powiązanych z nimi dodatkowych danych (danych powiązanych) sprawia, że odszyfrowanie się nie udaje. 256-bitowy klucz zostawia duży zapas, także wobec komputera kwantowego wykonującego wyszukiwanie Grovera, najlepszy znany atak kwantowy na szyfry takie jak AES.

AES-GCM ma dwa znane słabe punkty, a v3 z założenia zamyka oba:

- **Powtórzony nonce jest zgubny.** Nonce to „liczba użyta raz”: wartość, która nigdy nie może się powtórzyć przy tym samym kluczu. W v3 każdy klucz, który używa stałego nonce, szyfruje dokładnie jedną wiadomość (każdy slot klucza, metadane i stopkę); blob tożsamości używa przy każdym zamknięciu nowego losowego nonce i nowej soli; magazyn kontaktów używa przy każdym zapisie nowego losowego 96-bitowego nonce przy jednym długotrwałym kluczu, przy czym szansa powtórzenia jest znikoma przy liczbie zapisów, jakiej dokonuje jedna osoba; a klucz fragmentów używa 64-bitowego licznika, który odmawia przekręcenia się (sekcja 4.6).
- **AES-GCM nie zobowiązuje się do swojego klucza.** Jeden szyfrogram można zbudować tak, aby odszyfrowywał się przy dwóch różnych kluczach. v3 przechowuje w nagłówku, wewnątrz podpisanej części, zobowiązanie (commitment) do klucza pliku, a czytnik sprawdza je, zanim zaufa czemukolwiek odszyfrowanemu (sekcja 4.5).

### 3.2 X25519 + ML-KEM-1024 (oraz ML-KEM-768)

Kopia klucza pliku dla każdego odbiorcy jest chroniona jednocześnie przez dwie wymiany kluczy: X25519 (Diffie-Hellman na krzywych eliptycznych, dobrze zbadany i szeroko wdrożony) oraz ML-KEM (oparty na kratach mechanizm enkapsulacji klucza, który NIST ustandaryzował w FIPS 203). Dwa wspólne sekrety są łączone tak, aby wynik z założenia pozostawał tajny, dopóki którykolwiek z nich pozostaje bezpieczny (sekcja 4.4). X25519 chroni przed wadą znalezioną później w młodym algorytmie postkwantowym; ML-KEM chroni przed przyszłym komputerem kwantowym zdolnym złamać X25519. Od v3 jest to prawdą, ponieważ złamanie klucza X25519 tożsamości daje tylko ten klucz, który powstaje z ziarna przez HKDF, a nie samo ziarno. Nie jest to prawdą w przypadku tożsamości, której DID sprzed v3 został udostępniony, ani w przypadku plików engine 1, których nagłówek wymienia ten stary DID: tam komputer kwantowy mógłby odzyskać ziarno, a wraz z nim klucze ML-KEM (sekcja 8, „Słabość znaleziona i naprawiona przed wydaniem”).

v3 używa **ML-KEM-1024** (kategoria bezpieczeństwa NIST 5, zestaw wskazany przez pakiet CNSA 2.0 amerykańskiej NSA) dla każdej tożsamości. **ML-KEM-768** (kategoria 3) pozostaje w użyciu tylko w jednym przypadku: przy wysyłaniu do kontaktu, którego aplikacja zna tylko ze starej karty (v1) i którego klucza ML-KEM-1024 nie ma. Klucz ML-KEM-768 tego kontaktu pochodzi z jego DID. Gdy kontakt udostępni kartę v2, „Zaktualizuj kartę kontaktową” zastępuje nią stary kontakt, zachowując nazwę kontaktu, a pliki wysyłane do tego kontaktu używają wtedy ML-KEM-1024. Jeśli zamiast tego karta zostanie dodana przez „Dodaj kontakt” jako osobny kontakt, stary kontakt pozostaje, oznaczony „Stara karta: poproś o nową”, a pliki wysyłane do niego nadal używają tego rodzaju slotu, dopóki nie zostanie usunięty. Slot tego rodzaju ma własne ograniczenie: jest zapieczętowany dla klucza X25519 w starym DID kontaktu, który jest bezpośrednio użytym ziarnem tego kontaktu (sekcja 8, „Słabość znaleziona i naprawiona przed wydaniem”). Wystarczająco duży komputer kwantowy albo klasyczne złamanie Curve25519 mogłyby odzyskać ziarno tego kontaktu ze starego DID i otworzyć slot, więc dla tego slotu hybryda nie daje żadnej ochrony przed takim atakującym, nawet gdy nadawca używa v3. Zaktualizowanie kontaktu jego nową kartą tego nie usuwa: stary DID tego kontaktu był na starej karcie, więc ziarno tego kontaktu, a wraz z nim jego nowe klucze, pozostają narażone. Usuwa to dla późniejszych plików tylko utworzenie przez ten kontakt nowej tożsamości (nowe słowa odzyskiwania) i udostępnienie jej karty.

### 3.3 Ed25519 + ML-DSA-87

Każdy plik v3 i każda karta kontaktowa v2 ma dwa podpisy tej samej wiadomości: Ed25519 (RFC 8032) i ML-DSA-87 (FIPS 204, kategoria NIST 5, zestaw CNSA 2.0). ML-DSA-87 jest używany jako czysty ML-DSA (zewnętrzny interfejs FIPS 204 z ciągiem kontekstu), a nie HashML-DSA. Oba podpisy muszą być poprawne; jeśli którykolwiek zawiedzie, plik lub karta są odrzucane. Fałszerz musi więc złamać zarówno schemat klasyczny, jak i postkwantowy, z tym samym ograniczeniem: w przypadku tożsamości, której DID sprzed v3 został udostępniony, komputer kwantowy, który odzyska ziarno, ma też oba klucze podpisu (sekcja 8).

- Podpisy Ed25519 są sprawdzane w trybie ścisłym, który odrzuca podpisy zapisane w niestandardowej postaci oraz klucze publiczne małego rzędu (słabe klucze, dzięki którym podpis może być poprawny dla więcej niż jednej wiadomości).
- ML-DSA-87 podpisuje i sprawdza z osobnym ciągiem kontekstu dla każdego zastosowania (`doughnut-forge v3 package`, `doughnut-forge card v2`), więc podpisu złożonego w jednym celu nie można ponownie użyć w innym.

### 3.4 Podpisywanie ML-DSA w trybie „hedged”

ML-DSA może podpisywać deterministycznie albo w trybie „hedged”, dodając do każdego podpisu 32 nowe losowe bajty. v3 zawsze podpisuje w trybie hedged, a losowe bajty pobiera z jednego źródła losowości aplikacji (sekcja 10), nigdy z własnego generatora biblioteki. Podpisywanie w trybie hedged jest domyślne w FIPS 204 i utrudnia ataki przez wywoływanie błędów i ataki kanałem bocznym na podpisywanie. Podpisywanie Ed25519 jest deterministyczne, tak jak definiuje je RFC 8032.

### 3.5 Argon2id

Hasło chroniące tożsamość jest rozciągane za pomocą Argon2id (RFC 9106), zalecanego wariantu Argon2, funkcji wymagającej dużej ilości pamięci (memory-hard), która wygrała Password Hashing Competition. Memory-hard oznacza, że każda próba zgadnięcia hasła wymaga dużego bloku pamięci, co ogranicza, o ile szybciej może zgadywać wyspecjalizowany sprzęt. Nowe tożsamości oraz każda tożsamość po jej pierwszym odblokowaniu w 3.0.0 używają **256 MiB pamięci, 3 przebiegów i 1 toru**, z nową 16-bajtową solą (losową wartością, dzięki której klucz każdej zapisanej tożsamości jest inny, nawet przy tym samym haśle) i 32-bajtowym wynikiem (sekcja 5). To ustawienie wybrano, przedkładając siłę nad szybkość, i zmierzono na Macu, emulatorze Androida, Pixel 6a i symulatorze iOS (sekcja 9.6).

### 3.6 SHA-256, SHA-512 i HKDF

Funkcja skrótu zamienia dowolne dane wejściowe w krótki odcisk o stałej długości; zmiana dowolnego bajtu wejścia całkowicie zmienia odcisk.

- **HKDF-SHA256** zamienia jeden sekret w kilka niezależnych kluczy, z których każdy jest powiązany z własną etykietą. v3 używa go do nowych kluczy tożsamości, podkluczy pliku, zobowiązania i klucza zamykającego każdego slotu.
- **SHA-512** tworzy skrót całego nagłówka (`H_hdr`) i strumienia zaszyfrowanych fragmentów (transkryptu `T`), które są objęte podpisami. Jego 64-bajtowy wynik daje duży zapas przed kolizjami.
- **SHA-256** tworzy skrót klucza publicznego ML-KEM odbiorcy i szyfrogramu wewnątrz powiązania slotu oraz tworzy kody kontaktu.

### 3.7 Uwaga o bibliotekach

Kod postkwantowy pochodzi z bibliotek RustCrypto `ml-kem` i `ml-dsa`. Obie są młode: żadna nie osiągnęła wersji 1.0 (`ml-kem` 0.3.x, `ml-dsa` 0.1.x). Dlatego obie są sprawdzane na każdej platformie testowej z danymi testowymi samego NIST i z drugą, niezależną implementacją (libcrux) (sekcja 11). libcrux jest używana tylko w testach i nigdy nie trafia do aplikacji.

<details class="checked">
<summary>Jak to jest sprawdzane</summary>

ML-KEM-768, ML-KEM-1024 i ML-DSA-87 są sprawdzane z opublikowanymi danymi testowymi NIST: generowanie kluczy, enkapsulacja i dekapsulacja, podpisywanie i sprawdzanie podpisów muszą dawać dokładnie odpowiedzi NIST. Są też porównywane krzyżowo z libcrux, drugą, niezależną implementacją: dla 3 ustalonych i 200 nowych losowych ziaren obie muszą dawać identyczne klucze, szyfrogramy, wspólne sekrety i podpisy, a każda musi akceptować wynik drugiej. Testy automatyczne sprawdzają, że podpis Ed25519 złożony ze słabym kluczem publicznym (małego rzędu), który zwykłe sprawdzenie zaakceptowałoby dla dowolnej wiadomości, jest odrzucany, że podpis ML-DSA-87 złożony bez ciągu kontekstu jest odrzucany oraz że dwa podpisy tej samej wiadomości się różnią (ponieważ podpisywanie jest w trybie hedged), a oba są poprawne.

</details>

---

## 4. Format pliku v3

**W skrócie.** Plik v3 ma cztery części: krótkie otwarcie, nagłówek, który zawiera zamknięte kopie klucza pliku, zaszyfrowaną treść w kawałkach oraz blok zamykający z podpisami. Każda część jest powiązana z każdą inną częścią, więc żadnego kawałka nie można zmienić, przenieść, usunąć ani zapożyczyć z innego pliku tak, aby plik nie został odrzucony. Nagłówek jest dopełniany, więc pokazuje tylko przybliżony zakres tego, dla ilu osób jest plik i jak długa jest jego nazwa. Jeden wyjątek: liczba odbiorców znanych tylko ze starej karty jest widoczna dokładnie (sekcja 4.3).

Plik v3 (dalej nazywany pakietem) to jeden plik albo, w przypadku notatki, te same bajty w postaci tekstu: standardowe Base64 z dopełnieniem (RFC 4648), w osobnym wierszu między `-----BEGIN FORGE ENCLAVE-----` a `-----END FORGE ENCLAVE-----`. Zawartość w środku to surowe bajty pliku, folder spakowany jako archiwum tar albo tekst notatki w UTF-8 (sekcja 4.6). Pakiet zachowuje magiczne bajty `VLT2` (cztery bajty, które oznaczają typ pliku) i rozszerzenie `.vlt2`, więc rejestracje typu pliku na każdej platformie pozostają bez zmian, a w preambule podaje „engine 3”.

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

Liczby całkowite są zapisywane w kolejności little-endian, chyba że oznaczono je BE (big-endian). `||` oznacza połączenie.

### 4.1 Część A: preambuła (12 bajtów)

| Przesunięcie | Rozmiar | Pole | Wartość |
|---|---|---|---|
| 0 | 4 | magic | `VLT2` |
| 4 | 2 | engine | 3 |
| 6 | 2 | suite | 1 |
| 8 | 4 | header_len | długość części B, najwyżej 10 MiB |

**Suite 1** to: sloty kluczy X25519 + ML-KEM-1024 (kind 2) lub X25519 + ML-KEM-768 (kind 1), AES-256-GCM, HKDF-SHA256, skrót nagłówka i transkrypt SHA-512 oraz podpisy Ed25519 + ML-DSA-87. Czytnik akceptuje tylko zestawy (suite), które zna (dziś suite 1), a każdy inny zgłasza jako „Utworzono w nowszej wersji”, zanim spróbuje użyć jakiegokolwiek klucza. Późniejszy zestaw (na przykład zapasową wymianę kluczy) można dodać bez kolejnej wersji engine.

### 4.2 Część B: nagłówek

| Rozmiar | Pole | Uwagi |
|---|---|---|
| 32 | file_salt | nowa losowa; sól dla każdego HKDF poniżej |
| 2 | slot_count | dopełniona liczba (sekcja 4.3), od 4 do 1024 |
| slot_count × 1169 lub 1649 | slots | przemieszane; zob. 4.4 |
| 32 | commitment | HKDF(klucz pakietu, file_salt, `doughnut-forge v3 commit`) |
| 4 | meta_len | długość meta_ct (dopełnione metadane + 16-bajtowy znacznik) |
| meta_len | meta_ct | AES-256-GCM(K_meta, nonce z 12 bajtów zerowych, dopełnione metadane): szyfrogram \|\| 16-bajtowy znacznik |

Metadane są pieczętowane z całą częścią A i częścią B aż do zobowiązania włącznie jako danymi powiązanymi, więc zmieniona sól, slot, liczba slotów lub zobowiązanie sprawiają, że metadanych nie da się otworzyć.

Same metadane to mały obiekt JSON w UTF-8 z następującymi polami:

| Pole | Wartość |
|---|---|
| `real_name` | oryginalna nazwa (ciąg znaków) |
| `original_extension` | jej rozszerzenie (ciąg znaków) lub `null` |
| `mime_type` | ustalony typ multimediów (ciąg znaków): `application/octet-stream` dla pliku, `application/x-tar` dla folderu, `text/plain` dla notatki |
| `lucide_icon` | nazwa ikony (ciąg znaków) |
| `payload_type` | `"text"` (notatka), `"file"` lub `"directory"` (folder) |

Czytnik wymaga tych pól (`original_extension` może mieć wartość `null` lub zostać pominięte) i ignoruje wszelkie inne; kolejność kluczy i białe znaki nie mają znaczenia. Nie ma zapisanego identyfikatora: identyfikator postępu, którego aplikacja używa podczas pracy, to osobna losowa wartość przechowywana tylko w pamięci.

### 4.3 Dopełnienie: liczba slotów i metadane

Bez dopełnienia nagłówek pokazywałby, ile osób może otworzyć pakiet i w przybliżeniu, jak długa jest nazwa pliku. v3 ukrywa jedno i drugie za ustalonymi stopniami.

**Liczba slotów.** Liczba slotów jest zaokrąglana w górę do 4, 8, 16, 32 lub 64, a potem do następnej wielokrotności 64, najwyżej do 1024. Dodatkowe sloty są pozorne: to sloty kind 2 zapieczętowane tym samym kodem dla jednorazowej pary kluczy ML-KEM-1024 i X25519 utworzonej z nowej losowości, z których każdy zamyka 32 losowe bajty. Mają ten sam rozmiar co prawdziwe sloty kind 2 i są zaprojektowane tak, aby wyglądały jak one. Następnie program zapisujący miesza sloty, prawdziwe i pozorne, algorytmem Fishera-Yatesa, który odrzuca losowania mogące wprowadzić skrzywienie, więc każda kolejność jest równie prawdopodobna, a pozycja slotu nic nie mówi. Czytnik próbuje slotów po kolei, aż któryś się otworzy; slot pozorny nigdy się nie otwiera. Czytnik odrzuca liczbę slotów, która nie jest jedną z dopełnionych liczb.

**Metadane.** Po JSON metadanych następuje jeden bajt 0x80 i bajty zerowe, do najmniejszego z rozmiarów 512, 1024, 2048, ... bajtów, który wystarcza (najwyżej 8 MiB). Czytnik odrzuca każde inne dopełnienie.

Czego dopełnienie nie ukrywa: bajt rodzaju slotu (kind) jest jawny, a sloty pozorne są zawsze kind 2, więc liczba slotów kind 1 pokazuje dokładnie, ilu odbiorców jest znanych tylko ze starej karty (ale nie którzy). Zob. sekcja 8.3.

### 4.4 Sloty kluczy

Każdy odbiorca, a także nadawca, otrzymuje jeden slot, który zawiera klucz pakietu (nazywany też DEK, kluczem szyfrowania danych: 32 losowe bajty) zamknięty dla tej osoby. Osoba wymieniona dwa razy otrzymuje jeden slot.

| Rozmiar | Pole |
|---|---|
| 1 | kind: 1 = X25519 + ML-KEM-768; 2 = X25519 + ML-KEM-1024 |
| 32 | efemeryczny klucz publiczny X25519 (nowy dla każdego slotu) |
| 1088 (kind 1) lub 1568 (kind 2) | szyfrogram ML-KEM |
| 48 | zamknięty klucz pakietu: 32 bajty + 16-bajtowy znacznik |

Slot ma 1169 bajtów (kind 1) lub 1649 bajtów (kind 2). Własny slot nadawcy jest zawsze kind 2. Kind 1 jest używany tylko dla kontaktu, którego aplikacja zna tylko ze starej karty (v1), i jest zapieczętowany dla kluczy X25519 i ML-KEM-768 w starym DID tego kontaktu; wobec komputera kwantowego albo klasycznego złamania Curve25519 przez kogoś, kto ma ten stary DID, nie daje żadnej ochrony (sekcja 3.2). „Efemeryczny” oznacza utworzony na nowo do tego jednego użycia, a potem wyrzucony.

**Kombinator.** Dla każdego slotu:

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

`kind` to pojedynczy bajt zarówno w info, jak i w AAD. `"VLT2" || engine || suite` w AAD to te same 8 bajtów, którymi zaczyna się preambuła (sekcja 4.1).

- Projekt jest wzorowany na X-Wing i ogólnym kombinatorze hybrydowym IETF, ale nie jest żadnym z nich (jego własnym kombinatorem jest HKDF-SHA256, więc ich dowody nie przenoszą się na niego wprost): klucz zamykający zależy od obu wspólnych sekretów i jest powiązany z oboma kluczami publicznymi X25519, kluczem publicznym ML-KEM i jego szyfrogramem, więc z założenia pozostaje tajny, jeśli X25519 albo ML-KEM pozostaje bezpieczny.
- Wynik X25519 złożony z samych zer (małego rzędu) jest odrzucany, przy pieczętowaniu i przy otwieraniu.
- Klucz publiczny ML-KEM odbiorcy musi przejść kontrolę danych wejściowych z FIPS 203, zanim cokolwiek zostanie dla niego zapieczętowane.
- Stały zerowy nonce jest tu bezpieczny, ponieważ każdy klucz zamykający szyfruje dokładnie jedną wiadomość.
- Sól pliku w HKDF i w danych powiązanych wiąże slot z tym pakietem: slot skopiowany do innego pakietu się nie otwiera.

### 4.5 Klucze pakietu i zobowiązanie klucza

Sam klucz pakietu nigdy niczego nie szyfruje. Powstają z niego cztery wartości, każda przez HKDF-SHA256 (salt = file_salt, dane wejściowe = klucz pakietu) z własną etykietą:

| Etykieta | Rozmiar | Zastosowanie |
|---|---|---|
| `doughnut-forge v3 commit` | 32 | zobowiązanie klucza, przechowywane w nagłówku |
| `doughnut-forge v3 meta` | 32 | K_meta: pieczętuje metadane (jedna wiadomość, zerowy nonce) |
| `doughnut-forge v3 chunk` | 32 | K_chunk: pieczętuje każdy fragment (nonce z licznika) |
| `doughnut-forge v3 trailer` | 32 | K_trailer: pieczętuje blok podpisującego (jedna wiadomość, zerowy nonce) |

**Dlaczego zobowiązanie.** Inaczej nadawca mógłby zbudować jeden pakiet, którego sloty dają różnym odbiorcom różne klucze pakietu, tak aby każdy widział inną treść pod tymi samymi podpisami. Czytnik porównuje zapisane zobowiązanie z tym, które oblicza z otwartego klucza, w stałym czasie (zajmującym tyle samo czasu niezależnie od bajtów, więc czas niczego nie zdradza), zanim otworzy cokolwiek innego; niezgodność powoduje odrzucenie pakietu. Zobowiązanie znajduje się wewnątrz nagłówka, który jest objęty skrótem i podpisany.

Poza zamkniętymi kopiami klucza pakietu w slotach kluczy zobowiązanie jest jedyną wartością w nagłówku obliczoną bezpośrednio z klucza pakietu. Można je bezpiecznie przechowywać: HKDF jest jednokierunkowy, etykieta oddziela zobowiązanie od każdego klucza utworzonego z tego samego klucza pakietu, a klucz pakietu jest nowy dla każdego pakietu. Test sprawdza, że zapisane bajty nie mają żadnego wspólnego ciągu 8 bajtów z kluczem pakietu ani z żadnym z trzech utworzonych z niego podkluczy (sekcja 11.6).

### 4.6 Część C: fragmenty

Zawartość to surowe bajty pliku; folder spakowany jako archiwum tar (format GNU) ze ścieżką względną, rozmiarem, czasem ostatniej modyfikacji i uprawnieniami każdego pliku, a na Macu, iPhonie, iPadzie i Androidzie także z liczbowymi identyfikatorami użytkownika i grupy (zero w Windows); albo tekst notatki w UTF-8. Jest kompresowana za pomocą Zstandard (czytnik akceptuje każdy poprawny strumień Zstandard; program zapisujący używa poziomu −3, wielowątkowo), a potem dzielona na fragmenty o rozmiarze najwyżej 1 MiB. Kompresja następuje przed szyfrowaniem, ponieważ zaszyfrowane dane wyglądają losowo i nie dają się potem skompresować; co to oznacza dla rozmiaru, który widzi obserwator, opisuje ostrzeżenie o metadanych w sekcji 8.2.

| Rozmiar | Pole |
|---|---|
| 1 | flag: 0x01 = są kolejne, 0x02 = ostatni |
| 4 | len: długość szyfrogramu, najwyżej 1 MiB |
| len | szyfrogram |
| 16 | znacznik GCM |

```
H_hdr   = SHA-512(Part A || Part B)
nonce_i = 4 zero bytes || i (u64 BE)
AAD_i   = H_hdr || i (u64 BE) || flag || len (u32, as on the wire)
T       = SHA-512 over every chunk's bytes (flag || len || ciphertext || tag), in order
```

`i` liczy się od 0. `chunk_count` (sekcja 4.7) to liczba fragmentów, wliczając ostatni. Program zapisujący wypełnia każdy fragment oprócz ostatniego dokładnie 1 MiB skompresowanych danych; ostatni zawiera resztę i może być pusty (gdy skompresowane dane mają rozmiar będący dokładną wielokrotnością 1 MiB). Czytnik akceptuje każdą długość do 1 MiB.

- Indeks fragmentu, flaga ostatniego fragmentu i długość są objęte sprawdzeniem każdego fragmentu, a każdy fragment jest powiązany z dokładnie tym nagłówkiem. Fragment z przestawioną kolejnością, fragment błędnie oznaczony jako ostatni, zmieniona długość lub fragment przeniesiony z innego pakietu nie daje się otworzyć.
- Indeks to 64-bitowy licznik ze sprawdzanym zwiększaniem: odmawia przekręcenia się, zamiast ponownie użyć nonce.
- Ostatni fragment zawsze ma flagę ostatniego fragmentu (może być pusty). Czytnik odrzuca każdą inną wartość flagi, fragment po ostatnim, długość powyżej 1 MiB (zanim fragment zostanie odczytany) oraz pakiet, który kończy się przed swoim ostatnim fragmentem. Pakiet ucięty na dowolnej granicy fragmentów jest więc odrzucany.

### 4.7 Część D: stopka i podpisy (7331 bajtów)

```
M        = "doughnut-forge v3 package" || 0x00 || H_hdr || T || chunk_count (u64 BE)
ed_sig   = Ed25519.Sign(sender's Ed25519 key, M)
dsa_sig  = ML-DSA-87.Sign(sender's ML-DSA-87 key, M, context "doughnut-forge v3 package", hedged)
block    = Ed25519 public key (32) || ML-DSA-87 public key (2,592)
           || ed_sig (64) || dsa_sig (4,627)                                  = 7,315 bytes
trailer  = AES-256-GCM(K_trailer, 12 zero bytes, block,
                       AAD = H_hdr || T || chunk_count (u64 BE))              = 7,331 bytes
```

- **Podpisy obejmują treść.** M zawiera skrót nagłówka (a więc każdy slot, zobowiązanie i zapieczętowane metadane), transkrypt każdego fragmentu i liczbę fragmentów. Każdy odbiorca zna klucz pakietu, więc odbiorca mógłby odbudować fragmenty; ale bez kluczy prywatnych nadawcy nie może złożyć podpisów, które będą poprawne. (W engine 2 podpis obejmował tylko nagłówek).
- **Oba podpisy muszą być poprawne.** Ed25519 jest sprawdzany w trybie ścisłym; ML-DSA-87 ze swoim kontekstem.
- **Tylko odbiorcy widzą, kto podpisał.** Blok podpisującego jest zapieczętowany kluczem utworzonym z klucza pakietu, więc klucze publiczne nadawcy są ukryte przed każdym, kto nie może otworzyć pakietu.
- **Po stopce nic nie może następować.** Każdy bajt po niej powoduje odrzucenie pakietu.

### 4.8 Kolejność sprawdzeń w czytniku

<figure class="diagram">
<svg viewBox="0 0 900 586" role="img" aria-labelledby="reader-title">
<title id="reader-title">Kolejność, w jakiej aplikacja sprawdza plik v3, zanim cokolwiek z niego zachowa</title>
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
<text x="200" y="37">1. Odczytaj magiczne bajty i engine</text>
<text x="200" y="95">2. Zestaw znany? Nagłówek najwyżej 10 MiB?</text>
<text x="200" y="145">3. Podziel nagłówek dokładnie: dopełniona liczba slotów,</text>
<text x="200" y="161">dokładne długości slotów, metadane kończą się na header_len</text>
<text x="200" y="211">4. Próbuj slotów z tożsamością osoby, aż któryś się otworzy</text>
<text x="200" y="269">5. Sprawdź zobowiązanie klucza w stałym czasie</text>
<text x="200" y="327">6. Utwórz podklucze; otwórz metadane; sprawdź dopełnienie</text>
<text x="200" y="385">7. Otwórz fragmenty do wyjścia tymczasowego, jeszcze bez nazwy końcowej</text>
<text x="200" y="435">8. Wymagaj ostatniego fragmentu, 7331-bajtowej stopki,</text>
<text x="200" y="451">a potem końca pliku</text>
<text x="200" y="501">9. Otwórz stopkę; oba podpisy muszą być poprawne</text>
<text x="200" y="559">10. Dopiero teraz nazwij wyjście, potem wybierz, jak pokazać nadawcę</text>
<text x="10" y="62" font-size="12" fill="#64748b">nieznany zestaw</text>
<text x="20" y="87">Utworzono w</text>
<text x="20" y="103">nowszej wersji</text>
<text x="10" y="178" font-size="12" fill="#64748b">nie otwarto slotu</text>
<text x="20" y="203">Nie udało się</text>
<text x="20" y="219">otworzyć tego pliku</text>
<text x="720" y="270" font-size="12" fill="#64748b">każdy błąd</text>
<text x="730" y="302">Odrzucono: wyjście</text>
<text x="730" y="320">tymczasowe usunięte,</text>
<text x="730" y="338">nic nie zachowano</text>
</g></svg>
</figure>

1. Odczytaj magiczne bajty i engine; przekaż engine 3 czytnikowi v3.
2. Sprawdź, czy zestaw (suite) jest znany (w przeciwnym razie „Utworzono w nowszej wersji”) i czy header_len wynosi najwyżej 10 MiB.
3. Odczytaj cały nagłówek i podziel go dokładnie: liczba slotów musi być dopełnioną liczbą; rodzaj (kind) każdego slotu musi wynosić 1 lub 2, a jego długość musi być dokładna; zapieczętowane metadane muszą kończyć się dokładnie na header_len.
4. Próbuj slotów po kolei z tożsamością osoby, najpierw z jej kluczem X25519 z v3, potem z jej kluczem sprzed v3 (tylko w pamięci), zatrzymując się na pierwszym, który się otworzy. Ten slot daje klucz pakietu; jeśli żaden się nie otworzy, pakiet jest odrzucany („Nie udało się otworzyć tego pliku”).
5. Sprawdź zobowiązanie klucza, w stałym czasie. Niezgodność powoduje odrzucenie pakietu.
6. Utwórz podklucze. Otwórz metadane z ich danymi powiązanymi; dokładnie sprawdź ich dopełnienie.
7. Przetwarzaj fragmenty strumieniowo, sprawdzając flagę, długość i znacznik każdego z nich, do **tymczasowego** pliku lub folderu o nazwie `.forge-partial-…` w folderze docelowym na Macu i w Windows (ukrytego na Macu dzięki kropce na początku nazwy; widocznego w Eksploratorze Windows podczas otwierania) albo we własnym prywatnym folderze aplikacji na iPhonie, iPadzie i Androidzie, którego aplikacja nie pokazuje ani nie nazywa. Notatka jest natomiast otwierana w pamięci.
8. Po zawartości odczytaj i sprawdź wszystkie pozostałe fragmenty; wymagaj ostatniego fragmentu; odczytaj 7331-bajtową stopkę; wymagaj końca pliku.
9. Otwórz stopkę i sprawdź oba podpisy.
10. Dopiero teraz nadaj wyjściu nazwę (lub zwróć tekst notatki), a potem wybierz, jak pokazać nadawcę (sekcja 7).

Każdy błąd na dowolnym etapie usuwa tymczasowe wyjście; nic nie zostaje zachowane. Jednym celowo wybranym wyjątkiem jest folder, którego otwieranie osoba zatrzyma w trakcie (sekcja 7.4). Normalne zamknięcie aplikacji na Macu lub w Windows podczas otwierania pliku również usuwa tymczasowe wyjście. Na iPhonie, iPadzie i Androidzie zamknięcie aplikacji z przełącznika aplikacji albo zakończenie jej przez system w tle kończy ją natychmiast; tymczasowe wyjście pozostaje wtedy we własnym prywatnym folderze aplikacji do jej następnego uruchomienia, kiedy folder jest opróżniany.

Na Macu i w Windows, jeśli sama aplikacja zostanie zatrzymana podczas otwierania (awaria lub wymuszone zamknięcie), w folderze docelowym może pozostać tymczasowy plik lub folder o nazwie `.forge-partial-…` (ukryty na Macu, widoczny w Windows), zawierający już odszyfrowaną część, sprzed sprawdzenia podpisów. Zanim aplikacja utworzy tymczasowe wyjście, zapisuje mały rekord o nim we własnym folderze danych aplikacji: folder docelowy, nazwę tymczasową, informację, czy jest to plik, czy folder, oraz, na Macu, dostęp, jaki system przyznał do tego folderu. Rekord nie zawiera żadnego sekretu ani nazwy tego, co jest otwierane; jeśli nie da się go zapisać, nic nie jest otwierane. Gdy zadanie kończy się w jakikolwiek sposób albo aplikacja zostaje normalnie zamknięta, rekord znika razem z tymczasowym wyjściem. Przy następnym uruchomieniu aplikacja, w tle i bez potrzeby odblokowania tożsamości, usuwa każde tymczasowe wyjście zapisane w rekordzie przez wcześniejsze uruchomienie, które się zakończyło, a potem jego rekord; nowe zadania zapisują rekordy tylko w folderze własnego uruchomienia, więc to czyszczenie nigdy ich nie dotyka. Usuwa tylko to, co wskazuje rekord, wewnątrz zapisanego folderu, nigdy przez dowiązanie; element `.forge-partial-…` bez rekordu (na przykład pozostawiony przez starszą wersję) zostaje nietknięty. Jeśli nie można dotrzeć do folderu (odłączony dysk, odmowa dostępu) lub nie można usunąć elementu, rekord zostaje zachowany i próba jest ponawiana przy każdym uruchomieniu, a na Macu i w Windows osoba dowiaduje się, w którym folderze jest element, po odblokowaniu, gdy skończy się czyszczenie przy uruchomieniu, przy każdym uruchomieniu, dopóki element nie zniknie; tego komunikatu nie można wyłączyć. Szyfrowanie zapisuje rekord swojego tymczasowego wyjścia w ten sam sposób; to wyjście zawiera tylko zaszyfrowane bajty, więc jest usuwane, albo próba jest ponawiana przy następnym uruchomieniu, bez komunikatu, i nigdy nie jest pokazywane. Na iPhonie, iPadzie i Androidzie tymczasowe wyjście znajduje się we własnym prywatnym folderze aplikacji, który aplikacja opróżnia przy każdym uruchomieniu.

Pakiet może po dekompresji zajmować znacznie więcej niż on sam, dlatego otwieranie obserwuje samo urządzenie, a nie pakiet. Podczas zapisywania pliku oraz przed każdym plikiem wewnątrz folderu (liczonym z pełnym rozmiarem, co najmniej jeden blok dysku) aplikacja sprawdza wolne miejsce tam, gdzie zapisuje; zatrzymuje się z komunikatem „Za mało miejsca”, zanim zostałoby mniej niż 500 MiB lub 5% woluminu, zależnie od tego, która wartość jest mniejsza, i usuwa wszystko, co zapisała dla tego pakietu. Notatka jest otwierana w pamięci: w nowym formacie jej stopka i oba podpisy są sprawdzane, zanim jakakolwiek jej część zostanie zdekompresowana, a w każdym formacie aplikacja sprawdza wolną pamięć w miarę, jak zdekompresowana notatka rośnie, i zatrzymuje się z komunikatem „Za mało pamięci”, zanim notatka wraz z kopią pokazywaną na ekranie pozostawiłaby mniej niż 256 MiB (na iPhonie i iPadzie: pamięci, na którą iOS pozwala aplikacji); pamięć, z której notatka wyrosła, jest wymazywana. Wolne miejsce jest odczytywane ponownie po zapisaniu najwyżej 64 MiB, więc margines jest zachowany z dokładnością do mniej więcej tej ilości, i nie obejmuje sytuacji, w której inna aplikacja zapełnia dysk w tym samym momencie; na urządzeniu, które nie potrafi podać swojego wolnego miejsca lub wolnej pamięci, nic nie jest odrzucane. Te marginesy są takie same dla każdego pakietu i zależą tylko od urządzenia: nie ma limitu rozmiaru pliku, folderu ani notatki, a plik, folder lub notatka dowolnego rozmiaru otwierają się na urządzeniu, na którym jest na nie miejsce.

<details class="checked">
<summary>Jak to jest sprawdzane</summary>

Testy automatyczne sprawdzają układ pakietu bajt po bajcie z tym opisem oraz sprawdzają zasady dopełniania, sloty pozorne i mieszanie (w 60 000 przemieszań trzech elementów każda z sześciu możliwych kolejności musi wystąpić z dokładnością do wąskiego marginesu równie często). Dwa pakiety zapieczętowane z tego samego pliku nie mogą mieć ze sobą nic wspólnego poza układem.

Inne testy automatyczne celowo uszkadzają pakiety i wymagają, aby każdy uszkodzony pakiet został odrzucony bez zachowania czegokolwiek: ucinają pakiety na każdej granicy fragmentów, wewnątrz fragmentu, na stopce i o jeden bajt za wcześnie; dodają jeden bajt po końcu; próbują każdej innej wartości flagi każdego fragmentu; zmieniają pojedyncze bajty w soli, w każdym slocie, w zobowiązaniu, w metadanych, w długości, treści i znaczniku każdego fragmentu oraz w stopce; przestawiają fragmenty; przenoszą fragment lub slot z innego pakietu; podają nieznany zestaw i spreparowane długości; oraz używają liczby slotów, która nie jest dopełnioną liczbą. Mieszają też drugi klucz (pakiet zbudowany tak, że różne sloty dają różne klucze), pozwalają odbiorcy odbudować treść pod podpisami nadawcy i podrabiają słaby klucz X25519 (małego rzędu). Każdy taki pakiet jest odrzucany. Licznik, który odmawia przekręcenia się, oraz odrzucanie zbyt długiego fragmentu przed jego odczytaniem mają własne testy, a jeden test odczytuje kod aplikacji, aby sprawdzić, że zobowiązanie jest porównywane funkcją biblioteczną działającą w stałym czasie, a nigdy zwykłym porównaniem.

</details>

---

## 5. Ochrona tożsamości: blob tożsamości v2

**W skrócie.** Na urządzeniu sekret tożsamości jest przechowywany tylko w postaci zaszyfrowanej, zamknięty kluczem utworzonym z hasła osoby. v3 sprawia, że każda próba zgadnięcia hasła jest znacznie droższa, i przechowuje te ustawienia razem z tożsamością, aby można je było później znowu podnieść. Istniejące tożsamości są uaktualniane przy następnym odblokowaniu, bez nowego kroku.

Tożsamość jest przechowywana w pliku ustawień aplikacji (`.forge-settings.dat`) jako blob: ziarno zapieczętowane za pomocą AES-256-GCM kluczem utworzonym z hasła osoby. DID i nazwa wyświetlana znajdują się obok niego w postaci jawnej. Żaden klucz prywatny ani hasło nie są przechowywane w postaci jawnej.

### 5.1 Wersja 1 (każde wcześniejsze wydanie)

Argon2id, 19 MiB (19 456 KiB), 2 przebiegi, 1 tor; losowa 16-bajtowa sól; losowy 12-bajtowy nonce; brak danych powiązanych. Ustawienia są zapisane na stałe w kodzie i nie są przechowywane w blobie, więc nigdy nie można było ich podnieść.

### 5.2 Wersja 2 (v3)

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

- Tożsamość jest przechowywana pod kluczem `master_identity` pliku `.forge-settings.dat` jako obiekt JSON z polami `did`, nazwą wyświetlaną (`alias`) i `vault` (blob opisany powyżej) obok siebie. DID powiązany w AAD to ten zapisany ciąg `did`, w UTF-8.
- `salt` to 16 bajtów w standardowym Base64 bez dopełnienia (postać „B64” z PHC); Argon2 przyjmuje zdekodowane 16 bajtów. `nonce` i `ciphertext` to tablice JSON liczb, po jednej na bajt. Wersja 1 używa tych samych kształtów pól, bez `v` i `kdf`.

| Ustawienie | Wersja 1 | Wersja 2 (nowa wartość domyślna) |
|---|---|---|
| Pamięć | 19 MiB | 256 MiB |
| Przebiegi | 2 | 3 |
| Tory | 1 | 1 |
| Sól | 16 bajtów, losowa | 16 bajtów, losowa, nowa przy każdym zamknięciu |
| Powiązanie z | niczym | wersją, ustawieniami Argon2, DID |

- **Ustawienia są przenoszone razem z blobem.** Czytnik zawsze używa własnych ustawień blobu, więc wartość domyślną można później podnieść dla nowych blobów bez kolejnej wersji.
- **Granice.** Czytnik akceptuje tylko Argon2id w wersji 0x13 (19, jak zapisano w `ver`) z pamięcią od 64 do 512 MiB, od 3 do 10 przebiegami i od 1 do 8 torami i sprawdza to, zanim wykona jakąkolwiek pracę. Spreparowany plik ustawień nie może ani obniżyć kosztu poniżej 64 MiB i 3 przebiegów (niższego z dwóch zalecanych ustawień RFC 9106, które podaje też 4 tory; aplikacja używa 1), ani podnieść go powyżej 512 MiB i 10 przebiegów; na górze tego zakresu powolny telefon lub telefon z małą ilością pamięci może potrzebować wielu sekund albo może mu zabraknąć pamięci.
- **Powiązany ze swoją tożsamością.** Dane powiązane wiążą blob z jego wersją, jego ustawieniami i jego DID, więc blobu nie można przenieść do innej tożsamości ani obniżyć jego ustawień tak, aby nadal dał się otworzyć.
- **Nowsze wersje są nazywane.** Blob z wersją nowszą niż 2 jest zgłaszany jako utworzony w nowszej wersji; blob bez wersji to wersja 1.

### 5.3 Uaktualnienie przy następnym odblokowaniu, bez nowego kroku

1. Osoba odblokowuje aplikację jak zwykle, hasłem albo odciskiem palca, twarzą, Face ID lub Touch ID tam, gdzie są dostępne (zwracają one to samo hasło z chronionego magazynu platformy; ten magazyn nie jest zmieniany).
2. Rdzeń w Rust sam odczytuje zapisaną tożsamość z pliku ustawień; ignoruje wszystko, co przesyłają ekrany.
3. Przy każdym odblokowaniu rdzeń sprawdza zapisany DID względem ziarna. Jeśli blob jest w wersji 1 albo zapisany DID nie jest DID ziarna z v3 (jest jego DID sprzed v3, sekcja 2.3, albo DID, którego ziarno nie tworzy, jak w edytowanym lub uszkodzonym pliku), rdzeń zamyka go ponownie jako wersję 2 powiązaną z DID ziarna z v3, z nową solą i nowym nonce, otwiera nowy blob w pamięci i sprawdza, że daje on to samo ziarno (w stałym czasie). Zapisany DID jest zastępowany DID z v3 w tym samym zapisie; DID nigdy nie jest brany z pliku.
4. Dopiero wtedy nowy blob jest zapisywany, przez atomowe zastąpienie pliku ustawień (nowy plik w całości zastępuje stary albo nic się nie zmienia), pod blokadą ustawień i tylko wtedy, gdy zapisana tożsamość jest nadal tą, która została otwarta.
5. Jeśli cokolwiek się nie uda, zapisany blob pozostaje taki, jaki był, a odblokowanie i tak się udaje, z DID z v3 na ekranie; następne odblokowanie próbuje ponownie.

Utworzenie tożsamości, przywrócenie jej ze słów odzyskiwania i zresetowanie hasła tworzą blob w wersji 2, który rdzeń zapisuje sam; ekrany nigdy nie przesyłają tożsamości do zapisania.

Jednorazowym kosztem są dwa dodatkowe uruchomienia Argon2 podczas tego pierwszego odblokowania.

### 5.4 Co to zmienia, a czego nie zmienia

- Blob w wersji 1 pozostaje na urządzeniu aż do pierwszego odblokowania tożsamości w nowej wersji.
- Na Macu, iPhonie i iPadzie plik ustawień jest oznaczony jako wyłączony z kopii zapasowych urządzenia, a Android nie pozwala na kopię zapasową aplikacji. Kopia pliku ustawień wykonana w inny sposób przed uaktualnieniem nadal zawiera blob w wersji 1.
- Argon2id podnosi koszt każdej próby zgadnięcia; nie uratuje słabego hasła. Każdy, kto ma plik ustawień, może zgadywać hasła offline.

<details class="checked">
<summary>Jak to jest sprawdzane</summary>

Testy automatyczne odblokowują tożsamość w wersji 1 i sprawdzają, że zostaje zapisana jako wersja 2; celowo powodują niepowodzenie uaktualnienia i sprawdzają, że tożsamość w wersji 1 pozostaje, a odblokowanie i tak się udaje; sprawdzają, że zapis jest atomowym zastąpieniem; oraz zmieniają zapisaną tożsamość między odblokowaniem a zapisem i sprawdzają, że nic nie zostaje nadpisane. Pliki ustawień z ustawieniami Argon2 poniżej dolnej granicy lub powyżej górnej granicy są odrzucane, zanim zostanie wykonana jakakolwiek praca, a blob, którego ustawienia obniżono, się nie otwiera. Każde zamknięcie pobiera nową sól i nowy nonce. Ustawienia wersji 1 są przypięte, a zamrożona tożsamość w wersji 1 z wydanej wersji nadal się odblokowuje. Na Macu, iPhonie i iPadzie testy sprawdzają, że plik ustawień jest oznaczony jako wyłączony z kopii zapasowych po pierwszym zapisaniu, po zresetowaniu hasła i po wyczyszczeniu. Kolejne testy zapisują tożsamość w wersji 1 pod DID, którego jej ziarno nie tworzy, i sprawdzają, że odblokowanie przepisuje ją jako wersję 2 pod własnym DID ziarna, że tożsamość w wersji 2, która już jest pod własnym DID, pozostaje nietknięta, oraz że tożsamość w wersji 2 zapisana pod innym DID się nie odblokowuje.

</details>

---

## 6. Karty kontaktowe i kody kontaktu

**W skrócie.** Karta kontaktowa to mały plik, który osoba udostępnia, aby inni mogli wysyłać jej pliki. Nowa karta zawiera nowe klucze postkwantowe i jest podpisana dwukrotnie. Kod kontaktu, 16 znaków do porównania osobiście lub podczas rozmowy, obejmuje teraz klucze podpisu osoby, a nie tylko jej tożsamość, więc kod każdej osoby zmienia się jeden raz.

Karta kontaktowa to mały plik (`.vltc2`). Jest podpisana, ale nie zaszyfrowana: zawiera tylko nazwę wyświetlaną i klucze publiczne. Karta v1 to to, co aplikacja nazywa starą kartą; karta v2 to nowa karta.

### 6.1 Karta v1 i kod kontaktu v1 (wcześniejsze wydania)

```
"VLTC" || 0x01 || name length (u16 BE) || name || DID length (u16 BE) || DID
       || Ed25519 public key (32) || Ed25519 signature (64)
```

Podpis obejmuje każdy bajt przed nim, bez etykiety, i jest sprawdzany zwykłym sprawdzeniem Ed25519 (nie ścisłym).

Kod kontaktu v1 to `SHA-256("doughnut-forge contact-code v1" || DID)`, pierwsze 10 bajtów (80 bitów), zapisane jako 16 znaków Crockford base32 w czterech grupach po cztery (bez I, L, O i U, aby żadnych dwóch znaków nie dało się łatwo pomylić).

**Jego ograniczenie.** Kod v1 obejmuje tylko DID, a nie klucz podpisu. Ktoś mógłby utworzyć kartę z DID innej osoby i własnym kluczem podpisu, a pokazywałaby ona ten sam kod. W v3 klucz podpisu z karty v1 nigdy nie sprawia, że ktokolwiek zostaje wskazany jako nadawca (sekcja 7).

### 6.2 Karta v2

| Rozmiar | Pole |
|---|---|
| 4 | `VLTC` |
| 1 | wersja 0x02 |
| 2 | suite (BE) = 1 |
| 2 + n | długość nazwy (BE) i nazwa w UTF-8 |
| 2 + n | długość DID (BE) i DID |
| 32 | klucz publiczny Ed25519 |
| 2592 | klucz publiczny ML-DSA-87 |
| 1568 | klucz publiczny ML-KEM-1024 |
| 64 | podpis Ed25519 |
| 4627 | podpis ML-DSA-87 |

Karta v2 ma około 10,6 KB.

- Oba podpisy obejmują `"doughnut-forge contact card v2" || 0x00 ||` każdy bajt od magicznych bajtów do końca klucza ML-KEM-1024. Ed25519 jest sprawdzany w trybie ścisłym; ML-DSA-87 używa kontekstu `doughnut-forge card v2` i podpisywania w trybie hedged. Oba podpisy muszą być poprawne.
- Odczytywanie karty odrzuca: wszystko poza wersją 2 i suite 1; uciętą kartę lub bajty po niej; niepoprawny którykolwiek z podpisów; DID, którego nie da się przetworzyć; klucz ML-KEM-1024, który nie przechodzi kontroli danych wejściowych z FIPS 203.
- Klucz ML-KEM-1024 jest objęty podpisami: zmieniony klucz sprawia, że podpisy nie są poprawne.
- Aplikacja tworzy kartę v2 tylko dla własnej tożsamości osoby, podpisaną jej własnymi dwoma kluczami podpisu. Karta, którą tworzy dla DID kogokolwiek innego, pozostaje kartą v1.

**Co pokazuje poprawna karta v2.** Że karta jest kompletna i została podpisana dwoma kluczami podpisu, które zawiera. Nie pokazuje, czyja to karta: DID nie obejmuje kluczy podpisu, więc karta z DID jednej osoby i kluczami innej osoby również może być poprawna. Do tego służy kod kontaktu.

### 6.3 Kod kontaktu v2

```
SHA-256("doughnut-forge contact-code v2" || DID length (u16 BE) || DID
        || Ed25519 public key || ML-DSA-87 public key)
first 10 bytes, as 16 Crockford base32 characters
```

W obu wersjach kodu pierwsze 80 bitów skrótu jest odczytywane w kolejności big-endian i dzielone na 16 grup po 5 bitów, od najbardziej znaczącej; każda grupa wybiera znak z `0123456789ABCDEFGHJKMNPQRSTVWXYZ`. Kod jest pokazywany jako cztery grupy po cztery znaki, oddzielone spacjami.

Kod v2 obejmuje DID i oba klucze podpisu. Karta z czyimś DID, ale kluczami innej osoby, pokazuje inny kod. Utworzenie innej karty, która pokazuje ten sam kod, oznacza znalezienie drugiego wejścia dla skróconego do 80 bitów SHA-256, co wymaga około 2^80 operacji na komputerze klasycznym. Wyszukiwanie kwantowe obniżyłoby to do około 2^40, więc na razie kod jest pomocą przy porównywaniu kart, a nie mocnym dowodem wobec takiego atakującego. Klucza ML-KEM-1024 nie ma w kodzie; jest on powiązany z kartą przez dwa podpisy, których klucze obejmuje kod.

Kod jest przydatny tylko wtedy, gdy dwie osoby porównają go kanałem, któremu ufają (osobiście albo podczas rozmowy, w której znają nawzajem swoje głosy). Aplikacja go pokazuje; nie może go porównać za nie.

### 6.4 W aplikacji

- Import karty v2 sprawdza ją tak jak powyżej i zapisuje nowe klucze jako pola opcjonalne w zaszyfrowanym magazynie kontaktów; format pliku magazynu kontaktów się nie zmienia.
- Własny ekran Tożsamość osoby pokazuje tylko kod v2. Kontakt znany tylko ze starej karty pokazuje swój stary kod z napisem „Stara karta: poproś o nową”.
- Nowa karta z DID kontaktu, której klucze różnią się od kluczy już zapisanych dla tego kontaktu, jest odrzucana, tak jak we wcześniejszych wersjach. Kontakt znany z nowej karty nigdy nie zostaje cofnięty do starej karty, niezależnie od tego, jaką drogą karta dotrze.
- Karta kontaktu z wersji 3.0.0 ma nowy DID. Okno „Zaktualizuj kartę kontaktową”, otwierane z etykiety „Stara karta: poproś o nową” przy kontakcie znanym tylko ze starej karty, przyjmuje nową kartę i zastępuje nią kontakt, zachowując nazwę kontaktu i jego miejsce na liście. Okno nie potrafi stwierdzić, czyja to karta, więc następnie pokazuje kod kontaktu nowej karty z dwoma wierszami, które pozwalają go porównać, tak jak przy dodawaniu karty. Jeśli nowa karta ma własny DID kontaktu, okno zamiast tego dodaje klucze karty do kontaktu i pokazuje jej kod kontaktu z tymi samymi dwoma wierszami. Odrzuca starą kartę komunikatem „Stara karta: poproś o nową”. Jeśli nowa karta została już dodana jako osobny kontakt, okno wyświetla: „Ta karta jest już w Twoich Kontaktach jako osobny kontakt. Usuń ten kontakt, aby zostawić tylko nowy.” Nową kartę można też dodać przez „Dodaj kontakt”, jako osobny kontakt.
- Okno „Udostępnij kartę kontaktową” wyświetla: „Osoby ze starszą wersją Doughnut Forge muszą zaktualizować aplikację, zanim będą mogły dodać tę kartę.”
- Karty v1 nadal są importowane dokładnie tak jak wcześniej.
- Gdy dodawana jest nowa karta, potwierdzenie pokazuje nazwę kontaktu i kod kontaktu, prosi osobę o porównanie go z kodem na własnym ekranie Tożsamość kontaktu i informuje, że jeśli kody się różnią, należy usunąć kontakt. Gdy dodawanych jest kilka kart naraz, kod każdej karty jest pokazywany przed ich dodaniem. Stara karta nie pokazuje kodu. Dodawanie nigdy nie jest blokowane.
- Każda osoba udostępnia swoją kartę jeszcze raz, aby jej kontakty otrzymały nowe klucze. Do tego czasu jej pliki v3 pokazują „Nadawcy nie ma w Twoich Kontaktach albo jego karta kontaktowa jest nieaktualna.” Dzieje się tak dlatego, że stara karta zawiera klucz podpisu sprzed v3, którego v3 już nie używa, więc ta osoba nie jest wskazywana.

**Magazyn kontaktów.** Kontakty każdej tożsamości są przechowywane w jednym pliku, `contacts-<16 hex characters>.vlts`, którego nazwa pochodzi z klucza nazwy pliku magazynu kontaktów (sekcja 2.2):

```
"VLTS" || version (u16 LE) = 1 || nonce (12 random bytes, fresh on every save)
       || AES-256-GCM(contact-store key, nonce, JSON list of contacts) with its 16-byte tag
AAD = "VLTS" || version (u16 LE)
```

Klucz magazynu kontaktów to 32-bajtowy klucz HKDF opisany w sekcji 2.2.

<details class="checked">
<summary>Jak to jest sprawdzane</summary>

Testy automatyczne budują karty, a potem po kolei zmieniają każdy klucz i każdy podpis, ucinają karty, dodają bajty po końcu, podają niewłaściwą wersję lub suite, DID, którego nie da się przetworzyć, oraz klucz ML-KEM, który nie przechodzi kontroli danych wejściowych ze standardu; każda taka karta jest odrzucana. Inne testy sprawdzają, że oba podpisy obejmują dokładnie opisaną tu wiadomość z jej kontekstem, że sprawdzenie Ed25519 jest ścisłe i że podpisywanie ML-DSA jest w trybie hedged. Testy kodu kontaktu sprawdzają jego format (cztery grupy po cztery, tylko łatwe do odczytania znaki), że ta sama tożsamość zawsze daje ten sam kod, że różne tożsamości dają różne kody i że kod v2 zmienia się, gdy zmienia się którykolwiek klucz podpisu. Zamrożona karta v2 jest odczytywana z powrotem z nazwą, DID i kluczami, a zamrożona karta v1 z wydanej wersji nadal się importuje.

</details>

---

## 7. Kto to wysłał: nadawca i ograniczenia

**W skrócie.** Aplikacja wskazuje kontakt jako nadawcę tylko wtedy, gdy plik jest podpisany kluczami z nowej karty tego kontaktu. W przeciwnym razie pokazuje, że nadawca jest nieznany, a pliki w starszych formatach zawsze pokazują nieznanego nadawcę. Nazwa jest tylko tak wiarygodna jak karta: porównaj kod kontaktu.

### 7.1 Kto może zostać wskazany jako nadawca

Gdy pakiet v3 przejdzie wszystkie sprawdzenia z sekcji 4.8, w tym oba podpisy, aplikacja wybiera, jak pokazać nadawcę:

| Pakiet | Podpisujący | Pokazywany jako | Co wyświetla ekran |
|---|---|---|---|
| v3 | oba klucze należą do samej osoby | sama osoba | „Od Ciebie” |
| v3 | własny klucz Ed25519 osoby z innym kluczem ML-DSA-87 | nieznany nadawca | „Nadawcy nie ma w Twoich Kontaktach albo jego karta kontaktowa jest nieaktualna.” oraz „Jeśli się tego nie spodziewasz, przed otwarciem lub użyciem sprawdź to u osoby, która to wysłała.” |
| v3 | oba klucze pasują do kluczy z karty v2 kontaktu | wskazany jako ten kontakt | „Od:” i nazwa kontaktu |
| v3 | klucz Ed25519 kontaktu znanego tylko ze starej karty (w praktyce tylko plik utworzony przez testową kompilację v3 sprzed poprawki opisanej w sekcji 8, a ta kompilacja podpisywała kluczem sprzed v3: pliki z 3.0.0 są podpisywane nowym kluczem, którego nie ma żadna stara karta, więc trafiają do wiersza „ktokolwiek inny”) | nieznany nadawca; nigdy nie wskazany | „Nadawca nie jest pokazany” oraz „Karta kontaktowa nadawcy jest nieaktualna. Poproś o nową kartę, aby pliki od tej osoby mogły pokazywać jej imię.” |
| v3 | ktokolwiek inny | nieznany nadawca | „Nadawcy nie ma w Twoich Kontaktach albo jego karta kontaktowa jest nieaktualna.” oraz „Jeśli się tego nie spodziewasz, przed otwarciem lub użyciem sprawdź to u osoby, która to wysłała.” |
| engine 1, engine 2 | ktokolwiek | nieznany nadawca | „Nadawca nie jest pokazany” oraz „Ten plik utworzono w starszej wersji Doughnut Forge, więc nie zawiera informacji, kto go wysłał.” |

Rdzeń wybiera wiersz i przekazuje go ekranowi; ekran jedynie wyszukuje nazwę kontaktu na podstawie DID podanego przez rdzeń i pokazuje „Nadawca nie jest pokazany”, jeśli tego kontaktu nie ma już na liście. Przewodnik na iPhonie, iPadzie i Androidzie mówi to samo: tylko pliki utworzone w Doughnut Forge 3.0 lub nowszym mogą pokazywać, kto je wysłał, i tylko wtedy, gdy karta kontaktowa nadawcy jest aktualna. File Inspector informuje, że nadawcę można zobaczyć tylko w przypadku plików utworzonych w Doughnut Forge 3.0 lub nowszym.

Tylko v3 może wskazać nadawcę i tylko wtedy, gdy karta v2 wiąże oba klucze podpisu z kontaktem.

### 7.2 Co oznacza „wskazany jako kontakt”, a czego nie oznacza

Oznacza to: ten pakiet, jego nagłówek i każdy bajt jego treści zostały podpisane dwoma kluczami podpisu, które były na karcie zaimportowanej przez osobę dla tego kontaktu, i od tego czasu nic się nie zmieniło.

Nie oznacza to:

- **Że karta należy do tej osoby.** Jest to tylko tak pewne, jak porównanie kodu kontaktu z karty z kodem na własnym ekranie Tożsamość tej osoby; aplikacja pokazuje kod przy dodawaniu lub aktualizowaniu karty oraz w wierszu kontaktu (sekcja 6.4).
- **Że urządzenie nadawcy nie zostało przejęte.** Każdy, kto ma ziarno, słowa odzyskiwania lub odblokowane urządzenie nadawcy, może podpisywać jako on.
- **Kiedy to wysłano.** Pakiety v3 nie zawierają podpisanej daty.
- **Że nadawca przeznaczył to dla tej osoby.** Podpis obejmuje pakiet jako całość, łącznie ze wszystkimi jego slotami, a nie jednego odbiorcę.

### 7.3 Co oznacza „nieznany nadawca”

Pakiet się otworzył i oba podpisy są poprawne, ale klucze podpisu nie należą do osoby ani do żadnego kontaktu znanego z karty v2; albo pakiet jest w starszym formacie, który nie może wskazać nadawcy; albo nie doszło do sprawdzenia podpisów (sekcja 7.4). Pakiet od nieznanego nadawcy jest pokazywany z ostrzeżeniem, a nie odrzucany: treść jest nienaruszona w zakresie, w jakim sięgają własne sprawdzenia pakietu, ale nic nie mówi, kto go utworzył.

W v3 ostrzeżenie pojawia się na końcu otwierania, gdy podpisy są już sprawdzone, a nie na początku.

### 7.4 Folder zatrzymany w trakcie

Gdy osoba zatrzyma otwieranie dużego folderu w trakcie, pliki już ukończone zostają zachowane, reszta pakietu nie jest odczytywana, a stopka i podpisy nigdy nie są sprawdzane. Nadawca jest wtedy pokazywany jako nieznany („Nadawca nie jest pokazany”), a ekran dodaje: „Ponieważ odszyfrowywanie zostało zatrzymane, aplikacja nie mogła sprawdzić, kto wysłał ten folder.”

Zachowane pliki przeszły sprawdzenia AES-GCM swoich fragmentów, więc są dokładnie tym, co zapisał ktoś, kto ma klucz pakietu. Mógł to być nadawca albo dowolny inny odbiorca tego samego pakietu. Podpisy są sprawdzane tylko w całkowicie otwartym pakiecie.

(Zatrzymanie *szyfrowania* folderu to co innego: pakiet zostaje dokończony i podpisany i zawiera tylko pliki ukończone przed zatrzymaniem).

### 7.5 Niezaprzeczalność: odbiorcy mogą pokazać innym, kto podpisał

Podpisy v3 to zwykłe podpisy cyfrowe złożone na pakiecie. Odbiorca może pokazać pakiet, razem z jego kluczem pakietu lub otwartą stopką, komukolwiek innemu, a ta osoba może sprawdzić, że klucze podpisującego podpisały dokładnie ten nagłówek i tę treść. Podpis pozostaje możliwy do sprawdzenia przez każdego, kto ma pakiet lub otwarty blok podpisującego; dowodzi, które klucze podpisały, i wiąże je z osobą tylko w takim zakresie, w jakim robi to karta kontaktowa podpisującego (sekcja 7.2). Taka jest cena podpisu obejmującego treść; v3 go wybiera, aby odbiorca nie mógł zmienić tego, co powiedział podpisujący. Osoby, które potrzebują wiadomości, których później mogłyby się wyprzeć, nie powinny w tym zakresie polegać na Doughnut Forge.

Osoby z zewnątrz, które nie mogą otworzyć pakietu, nie mogą zobaczyć, kto go podpisał: blok podpisującego jest zaszyfrowany (sekcja 4.7).

<details class="checked">
<summary>Jak to jest sprawdzane</summary>

Testy automatyczne sprawdzają każdy wiersz tabeli z sekcji 7.1: własny pakiet osoby; wymóg zgodności obu kluczy (jeden zgodny klucz nie wystarcza); kontakt znany tylko ze starej karty pokazywany jako nieznany, z prośbą o nową kartę; obcą osobę pokazywaną jako nieznaną; oraz każdy starszy format zawsze pokazywany jako nieznany. Inny test każe odbiorcy odbudować treść pakietu pod oryginalnymi podpisami, a pakiet zostaje odrzucony. Folder zatrzymany w trakcie zachowuje ukończone pliki i pokazuje nadawcę jako nieznanego. Pakiet ze zmienioną stopką niczego nie zachowuje. Kolejne testy sprawdzają, co rdzeń przekazuje ekranom dla każdego wiersza (przekazywana jest tylko tożsamość wskazanego kontaktu, a w przypadku pliku, który się nie otworzył, nic), i renderują okna na komputer i na telefon dla każdego wiersza, sprawdzając powyższe słowa oraz to, że żaden ekran nie twierdzi, że nadawca został potwierdzony.

</details>

---

## 8. Model zagrożeń

**W skrócie.** Model zagrożeń wymienia, kto mógłby zaatakować, co mógłby zrobić i co go powstrzymuje. v3 jest zaprojektowana przeciwko osobom, które zdobywają pliki, zmieniają je lub zapisują je teraz, aby zaatakować je później komputerem kwantowym. Nie może chronić urządzenia, które już zostało przejęte, plików, gdy mają je już odbiorcy, ani niczego przed kimś, kto ma zarówno urządzenie, jak i jego hasło. Sekcja zaczyna się od słabości, którą znaleziono i naprawiono przed wydaniem, oraz od tego, co ona nadal oznacza dla tożsamości utworzonych wcześniej.

### Słabość znaleziona i naprawiona przed wydaniem

**Wada, prostymi słowami.** W Doughnut Forge 2.0.0 i wcześniejszych samo ziarno (sekret, który zapisują 24 słowa odzyskiwania) było używane bezpośrednio jako klucz X25519 tożsamości. Odpowiadający mu klucz publiczny jest częścią DID tożsamości, który jest na każdej karcie kontaktowej udostępnianej przez osobę. Wystarczająco duży komputer kwantowy, jeśli kiedykolwiek powstanie, mógłby na podstawie tego jednego klucza publicznego dojść do krótkiej listy możliwych ziaren i ustalić, które jest właściwe. Z ziarna mógłby wtedy odtworzyć każdy klucz tożsamości, łącznie z kluczami postkwantowymi: mógłby otworzyć każdy plik zapieczętowany dla tej tożsamości i podpisywać jako ta osoba. W przypadku tożsamości postkwantowa połowa projektu nie dodawała więc żadnej ochrony przed komputerem kwantowym.

**Dokładne szczegóły.** Przed v3 sekretem X25519 było samo 32-bajtowe ziarno (biblioteka X25519 przycina je (clamping) przy użyciu), a jego klucz publiczny, X25519(ziarno), jest pierwszym kluczem w każdym DID (sekcja 2.2). Algorytm Shora na komputerze kwantowym albo dowolny inny sposób obliczania logarytmów dyskretnych na Curve25519 daje przycięty skalar, ale tylko modulo rząd grupy. Przycinanie nadpisuje 5 bitów ziarna (bity 0, 1, 2, 254 i 255). Ponieważ przycięty skalar jest wielokrotnością 8 i leży między 2^254 a 2^255, każdej wartości modulo rząd grupy odpowiada najwyżej jeden możliwy skalar. Klucz publiczny X25519 nie pokazuje swojego znaku, więc jeden klucz publiczny pozostawia najwyżej 64 kandydujące ziarna. Każdego kandydata można tanio sprawdzić z wartościami publicznymi: kluczem publicznym ML-KEM-768 w tym samym DID, który powstaje z ziarna przez HKDF, oraz kluczami Ed25519, ML-DSA-87 i ML-KEM-1024 na karcie v2. Właściwe ziarno zostaje znalezione z pewnością. Z niego wynikają, przez ich etykiety HKDF, klucze prywatne ML-KEM-768, ML-KEM-1024 i ML-DSA-87 oraz klucz magazynu kontaktów, a także klucz Ed25519, który również używał ziarna bezpośrednio jako tajnego klucza w rozumieniu RFC 8032. (Sam klucz publiczny Ed25519 nie zdradzał ziarna, ponieważ skalar podpisu Ed25519 powstaje z SHA-512 ziarna). To samo dotyczy każdego, kto znajdzie klasyczny sposób obliczania logarytmów dyskretnych na Curve25519.

**Jak ją znaleziono.** Wadę znalazł niezależny wewnętrzny przegląd przeprowadzony przez recenzentów AI, którzy nie widzieli prac projektowych, podczas porównywania tego dokumentu z kodem aplikacji, a potwierdził ją drugi recenzent AI, któremu nie powiedziano o pierwszym znalezisku. Zewnętrzny audyt przeprowadzony przez ludzkich kryptografów jeszcze się nie odbył.

**Poprawka.** W v3 każdy klucz powstaje z ziarna przez HKDF-SHA256 z własną etykietą, a ziarno nigdy nie jest używane bezpośrednio jako klucz do niczego nowego; tylko w pamięci, aby otworzyć to, co zapieczętowano dla starego klucza. Dwa klucze, które używały go bezpośrednio, mają teraz własne etykiety: `doughnut-forge v3 x25519 secret` dla sekretu X25519 i `doughnut-forge v3 ed25519 seed` dla tajnego klucza Ed25519, każdy po 32 bajty z HKDF-SHA256 bez soli (sekcja 2.2). Każdy klucz publiczny, który publikuje aplikacja, powstaje teraz z ziarna przez HKDF, więc żadna publiczna wartość nie zdradza ziarna. Logarytm dyskretny z nowego klucza publicznego X25519 lub Ed25519 daje tylko wynik HKDF tego klucza; przejście od niego do ziarna oznaczałoby także odwrócenie HKDF-SHA256, więc nie ma kandydujących ziaren do sprawdzenia. Złamanie X25519 otwiera wtedy tylko połowę X25519 slotu klucza, a połowa ML-KEM jest nadal potrzebna, tak jak zakłada projekt hybrydowy. Słowa odzyskiwania się nie zmieniają, więc nikt nie robi nowej kopii zapasowej. DID i kod kontaktu każdej tożsamości zmieniają się jeden raz (sekcja 2.3). Aby otwierać pliki zapieczętowane dla starego klucza (pliki utworzone przed v3 oraz nowe pliki od osób, które nadal mają starą kartę), aplikacja nadal tworzy stary klucz X25519 z ziarna, tylko w pamięci, i nigdy go nie publikuje.

**Kogo to dotyczy.** Kluczy opublikowanych przez Doughnut Forge 2.0.0 i wcześniejsze wydania oraz przez testowe kompilacje v3 sprzed poprawki. v3 to pierwsze wydanie z naprawionymi kluczami. Wszystko, co opublikowano pod starymi kluczami, pozostaje narażone. Wszędzie tam, gdzie zapisano stary DID tożsamości, ktoś z wystarczająco dużym komputerem kwantowym mógłby w przyszłości odzyskać ziarno tej tożsamości, a wraz z nim każdy klucz, stary i nowy. Stary DID jest zawarty w następujących elementach lub je chroni:

- każda karta kontaktowa udostępniona przed poprawką (karty v1 oraz karty v2 z testowych kompilacji) oraz każdy DID pokazany, skopiowany lub uwieczniony na zrzucie ekranu;
- nagłówek każdego pliku w starszym formacie (engine 1), który wymienia DID każdego odbiorcy w postaci jawnej;
- każdy plik wysłany do kontaktu, którego aplikacja zna tylko ze starej karty (v1), łącznie z plikami wysłanymi w v3: slot klucza takiego pliku jest zapieczętowany dla klucza X25519 w starym DID tego kontaktu, więc pozostaje narażony w ten sam sposób; nowa karta od tej samej tożsamości tego nie zmienia, zmienia to tylko utworzenie przez ten kontakt nowej tożsamości.

W przypadku takiej tożsamości pozwoliłoby to otworzyć każdy plik zapieczętowany dla niej, w dowolnym formacie, łącznie z plikami zapieczętowanymi dla jej nowych kluczy po v3, i pozwoliłoby atakującemu podpisywać jako ta osoba. Aplikacja nie może odwołać DID, który już wyszedł na zewnątrz. Dla tych tożsamości jedynym sposobem naprawy są nowe słowa odzyskiwania (nowa tożsamość, której nowa karta zostanie ponownie udostępniona). Nie dotyczy to tożsamości utworzonych w v3 ani tożsamości, których stary DID nigdy nie opuścił urządzenia.

### 8.1 Przed czym v3 ma chronić

| Atakujący | Ochrona |
|---|---|
| Ktoś, kto zdobędzie pakiet (zgubiony pendrive, skopiowany e-mail, folder w chmurze) | Nie może odczytać treści ani nazwy, stwierdzić, czy to plik, czy folder (notatka jest przesyłana jako tekst, więc widać, że to notatka), zobaczyć, dla kogo jest pakiet ani kto go podpisał, ani stwierdzić, dla ilu osób jest, ponad dopełniony stopień, z wyjątkiem dokładnej liczby odbiorców znanych tylko ze starej karty (sekcja 8.3) |
| Ktoś, kto zapisuje pakiety teraz, aby złamać je później komputerem kwantowym | Każda wymiana kluczy obejmuje ML-KEM; każdy podpis v3 obejmuje ML-DSA-87; od v3 złamanie klucza X25519 lub Ed25519 nie zdradza ziarna. Nie dotyczy to tożsamości, której DID sprzed v3 został udostępniony, plików engine 1, których nagłówek wymienia ten stary DID, ani slotu zapieczętowanego dla kontaktu znanego tylko ze starej karty (sekcja 3.2): zob. „Słabość znaleziona i naprawiona przed wydaniem” |
| Ktoś, kto zmienia, ucina, przestawia, rozszerza lub skleja pakiet | Odrzucony, bez zachowania czegokolwiek (sekcja 4.8; zatrzymanie aplikacji podczas otwierania opisuje sekcja 8.2) |
| Odbiorca, który przepisuje treść pod podpisami podpisującego | Odrzucony: podpisy obejmują treść |
| Ktoś, kto buduje jeden pakiet, który otwiera się inaczej dla różnych odbiorców | Odrzucony dzięki zobowiązaniu klucza |
| Ktoś, kto fałszuje kartę kontaktową w imieniu znajomego | Karta pokazuje inny kod kontaktu v2, a aplikacja pokazuje go przy dodawaniu karty. Fałszywa karta zostaje wykryta tylko wtedy, gdy osoba porówna kody (sekcja 6.3). Przypadki w chwili premiery 3.0.0 są wymienione pod tą tabelą. |
| Ktoś z plikiem ustawień, kto zgaduje hasła | Każda próba kosztuje jedno uruchomienie Argon2id z 256 MiB i 3 przebiegami, gdy tożsamość zostanie odblokowana w 3.0.0; plik ustawień lub jego kopia sprzed tego momentu nadal kosztuje 19 MiB i 2 przebiegi na próbę (sekcja 5.4) |
| Spreparowany plik, który ma spowodować awarię aplikacji lub wyczerpać pamięć | Długości nagłówka, fragmentów i metadanych oraz ustawienia Argon2 są sprawdzane z ustalonymi limitami przed użyciem. Otwieranie zatrzymuje się, zanim urządzeniu zabraknie miejsca lub pamięci, i usuwa to, co zapisało (sekcja 4.8); ile to nadal kosztuje, opisuje sekcja 8.2. |

Fałszywe karty kontaktowe w chwili premiery 3.0.0:

1. Każdy DID zmienia się jeden raz, więc pierwsza nowa karta każdego znajomego jest albo dodawana jako nowy kontakt, albo zastępuje jego stary kontakt przez „Zaktualizuj kartę kontaktową”; w obu przypadkach jej kod kontaktu jest pokazywany.
2. Fałszywa nowa karta może w ten sam sposób zastąpić kontakt znany tylko ze starej karty i zostaje wykryta dopiero wtedy, gdy kody zostaną porównane.
3. Dopóki fałszywa karta nie zostanie znaleziona i usunięta, pliki podpisane przez jej twórcę pokazują imię znajomego, a pliki wysyłane do tego kontaktu są zapieczętowane dla kluczy z fałszywej karty: jeśli zawiera ona własny DID twórcy, twórca może je otworzyć, a znajomy nie; jeśli kopiuje DID znajomego, nie może ich otworzyć żaden z nich.
4. Karta, która powtarza DID już zapisany dla kontaktu, jest odrzucana, jeśli ten kontakt został zapisany z kluczem podpisu. Nie pomaga to w chwili premiery 3.0.0: każdy znajomy jest nadal zapisany pod swoim starym DID, więc fałszywa karta, która kopiuje nowy DID znajomego, zostaje przyjęta, jako nowy kontakt przez „Dodaj kontakt” albo jako zastępstwo przez „Zaktualizuj kartę kontaktową”. To samo dotyczy karty, która powtarza zapisany DID znajomego, gdy ten kontakt został zapisany bez klucza podpisu (ze starej karty, która nie zawierała własnego klucza podpisu). W każdym przypadku aplikacja pokazuje kod kontaktu karty; pliki wysyłane do tego kontaktu nie otwierają się wtedy u żadnej z tych osób.

### 8.2 Przed czym NIE chroni

- **Przejęte urządzenie.** Złośliwe oprogramowanie lub ktokolwiek z pełną kontrolą nad urządzeniem, gdy aplikacja jest odblokowana, może odczytać ziarno, hasło, otwarte pliki i wszystko, co jest na ekranie. Żadna aplikacja nie może chronić przed własną platformą.
- **Ktoś, kto ma hasło i urządzenie albo 24 słowa odzyskiwania.** Każda z tych rzeczy daje dostęp do tożsamości.
- **Kod urządzenia na iPhonie i iPadzie**, gdy włączone jest odblokowywanie przez Face ID lub Touch ID: iOS akceptuje kod urządzenia zamiast Face ID lub Touch ID.
- **Odbiorcy.** Każdy, kto może otworzyć pakiet, może zapisać, skopiować, przekazać dalej lub opublikować jego zawartość i może pokazać innym, kto go podpisał (sekcja 7.5).
- **Metadane poza pakietem.** Rozmiar pliku: łączny rozmiar jest widoczny, a ponieważ nagłówek, obramowanie każdego fragmentu (21 bajtów: flaga, długość i znacznik) i 7331-bajtowa stopka mają znany rozmiar, można z niego dokładnie obliczyć skompresowany rozmiar treści; jego nazwa na dysku (domyślnie oryginalna nazwa bez rozszerzenia, z dodanym `.vlt2`, na przykład `report.vlt2`; zmień ją, jeśli nazwa jest prywatna), daty, które nadaje mu system plików, miejsce, w którym jest przechowywany, i to, do kogo jest wysyłany przez inne aplikacje. Kompresja oznacza, że tam, gdzie atakujący może wybrać część treści, różnice rozmiaru mogą coś zdradzić o reszcie.
- **Kanały boczne, które kontroluje platforma.** Kanał boczny to informacja, która wycieka ze sposobu działania urządzenia, a nie z tego, co ono zwraca: czas, pobór mocy, zachowanie pamięci podręcznej i pamięci, plik wymiany i zrzuty pamięci po awarii systemu operacyjnego, zrzuty ekranu wykonywane przez system oraz to, co mogą widzieć inne aplikacje. Aplikacja używa bibliotek, które mają działać w stałym czasie, i wymazuje większość sekretów, które przechowuje, gdy przestają być potrzebne. Niektóre krótkotrwałe kopie, tworzone wewnątrz bibliotek i w częściach własnego kodu aplikacji (na przykład podczas otwierania pliku albo podczas tworzenia nowej tożsamości), nie są wymazywane. Rdzeń aplikacji wymazuje odczytane słowa odzyskiwania (przy przywracaniu, resetowaniu hasła lub sprawdzaniu słów), gdy ich użyje; słowa nowej tożsamości, utworzone po to, aby je pokazać, nie są wymazywane. Wymazuje hasło, gdy go użyje, z tym wyjątkiem, że po odblokowaniu przechowuje hasło, dopóki aplikacja się nie zablokuje (sekcja 9.1). Słowa odzyskiwania i hasło przechodzą też przez ekrany aplikacji, gdy są pokazywane lub wpisywane; tą pamięcią zarządza systemowy web view i aplikacja nie może jej zablokować ani wymazać.
- **Utracone hasło bez słów odzyskiwania.** Nie ma serwera ani resetu, który nie wymaga słów odzyskiwania. Tożsamości i żadnego pakietu zapieczętowanego tylko dla niej nie da się już otworzyć.
- **Niezaszyfrowane kopie.** Oryginalny plik po zaszyfrowaniu pozostaje tam, gdzie był, a otwarte pliki są zwykłymi plikami. Ich usunięcie zależy od osoby. Na dyskach SSD usunięcie lub nadpisanie nie gwarantuje, że stare dane zniknęły.
- **Stare formaty.** Pliki utworzone przed v3 zachowują swoje starsze zabezpieczenia: ich podpisy nie obejmują treści, a pliki te zawsze są pokazywane jako pochodzące od nieznanego nadawcy.
- **Zatrzymanie aplikacji podczas otwierania pliku.**
  Na Macu i w Windows, jeśli sama aplikacja zostanie zatrzymana podczas otwierania (awaria lub wymuszone zamknięcie), tymczasowy plik lub folder o nazwie `.forge-partial-…` (ukryty na Macu, widoczny w Windows) pozostaje w folderze docelowym, dopóki aplikacja nie uruchomi się ponownie i go nie usunie (sekcja 4.8). Zawiera już odszyfrowaną część, sprzed sprawdzenia podpisów. Do tego czasu każdy, kto może odczytać ten folder, może go odczytać; jeśli przy tym uruchomieniu nie można dotrzeć do folderu, element pozostaje, a aplikacja informuje, gdzie się znajduje. Normalne zamknięcie aplikacji usuwa go natychmiast. Na iPhonie, iPadzie i Androidzie aplikacja otwiera pliki do własnego prywatnego folderu i opróżnia go przy każdym uruchomieniu, więc nic nie zostaje w folderze, który osoba może zobaczyć.
- **Spreparowany pakiet, który zużywa pamięć lub miejsce na dysku.**
    Spreparowany pakiet może po dekompresji zajmować znacznie więcej niż on sam. Aplikacja zatrzymuje go, zanim urządzeniu zabraknie zasobów (sekcja 4.8), i usuwa to, co zapisała, ale do tego czasu pakiet zajmuje miejsce lub pamięć urządzenia, a inne aplikacje mogą przez chwilę mieć ich mniej. Notatki w nowym formacie są sprawdzane z ich podpisami, zanim zostaną zdekompresowane. Pliki i foldery w nowym formacie są zapisywane w miarę odczytywania i sprawdzane na końcu; pakiety w starszych formatach (engine 1 i engine 2) mają podpis obejmujący tylko nagłówek, a nie ich treść. Każdy może utworzyć taki pakiet dla każdego, czyj DID lub czyją kartę kontaktową ma.
- **Przyszły komputer kwantowy, w przypadku tożsamości, których stary DID został udostępniony.** W przypadku tożsamości, której DID lub karta kontaktowa sprzed v3 zostały udostępnione, oraz w przypadku każdego pliku engine 1, którego nagłówek wymienia ten DID, wystarczająco duży komputer kwantowy mógłby odzyskać ziarno i każdy klucz oraz otworzyć to, co zapieczętowano dla tej tożsamości. Nowe słowa odzyskiwania (nowa tożsamość) to jedyny sposób naprawy („Słabość znaleziona i naprawiona przed wydaniem”, powyżej). To samo dotyczy pliku wysłanego do kontaktu, którego aplikacja zna tylko ze starej karty, nawet przez nadawcę używającego v3: ten slot jest zapieczętowany dla starego DID kontaktu (sekcja 3.2). Zaktualizowanie kontaktu jego nową kartą tego nie usuwa, ponieważ ziarno tego kontaktu, a wraz z nim jego nowe klucze, można odzyskać z tego starego DID; usuwa to dla późniejszych plików tylko utworzenie przez ten kontakt nowej tożsamości i udostępnienie jej karty.
- **Brak forward secrecy i brak unieważniania.** Pliki są zamykane dla długotrwałych kluczy każdego odbiorcy, utworzonych z ziarna (świeża jest tylko strona nadawcy w każdym slocie), więc każdy, kto później zdobędzie 24 słowa odzyskiwania lub ziarno, może otworzyć każdy zarejestrowany plik wysłany do tej tożsamości. Wyciekłej tożsamości nie można unieważnić ani wymienić inaczej niż przez utworzenie nowej tożsamości, a stare pliki pozostają czytelne przy użyciu starej.
- **Słabości jeszcze nieznane** w używanych algorytmach lub bibliotekach. Projekt hybrydowy ogranicza szkody wynikające ze złamania jednego algorytmu, w przypadku tożsamości nieobjętych powyższym ograniczeniem; nie może wykluczyć wad w obu.

### 8.3 Co widać bez klucza (pakiet v3)

| | Bez klucza |
|---|---|
| Zawartość pliku i oryginalna nazwa | Ukryte |
| Plik czy folder | Ukryte (notatka jest przesyłana jako tekst, więc widać, że to notatka) |
| Dla kogo jest, kto go podpisał | Ukryte |
| Ile osób może go otworzyć | Tylko dopełniony stopień: 4, 8, 16, 32, 64, potem wielokrotności 64 |
| Ilu odbiorców ma starą kartę | Widoczne, dokładnie (ale nie którzy): dopełnienie nigdy nie dodaje slotów starej karty, więc ta liczba nie jest ukryta. Maleje, gdy ludzie udostępniają swoją nową kartę |
| Długość oryginalnej nazwy | Tylko dopełniony stopień metadanych (512 bajtów, 1 KiB, 2 KiB, ...) |
| Rozmiar | Widoczny: łączny rozmiar pliku, z którego można dokładnie obliczyć skompresowany rozmiar treści (nagłówek, 21 bajtów obramowania każdego fragmentu i 7331-bajtowa stopka mają znany rozmiar) |
| To, że jest to plik Doughnut Forge, engine 3, suite 1 | Widoczne |
| Daty | Brak w środku, z wyjątkiem wnętrza folderu (czas ostatniej modyfikacji każdego pliku, czytelny tylko dla odbiorców) |

<details class="checked">
<summary>Jak to jest sprawdzane</summary>

Zabezpieczenia z sekcji 8.1 są testowane w sekcjach wskazanych obok nich. Ponadto testy automatyczne przeglądają zapisane bajty całego pakietu v3, jego slotów, zobowiązania i stopki, karty v2 oraz blobu tożsamości w wersji 2 i sprawdzają, że żadne z nich nie mają żadnego wspólnego ciągu 8 bajtów z sekretem. W przypadku całego pakietu tymi sekretami są: klucz pakietu, trzy utworzone z niego podklucze, ziarno nadawcy i utworzone z niego sekrety Ed25519, ML-DSA-87, ML-KEM-768 i ML-KEM-1024 oraz ziarno odbiorcy i jego sekrety ML-KEM; w przypadku karty v2: ziarno i jego sekrety Ed25519, ML-DSA-87 i ML-KEM-1024; w przypadku blobu tożsamości: ziarno i klucz utworzony z hasła. Spreparowane długości i ustawienia Argon2 spoza zakresu są odrzucane, zanim zostanie wykonana jakakolwiek praca, bez awarii aplikacji.

</details>

---

## 9. Różnice między platformami

**W skrócie.** Kryptografia jest taka sama na każdej platformie: jeden wspólny rdzeń, te same formaty i te same bajty. Różni się to, jak każda platforma chroni pliki aplikacji i jak działa odblokowywanie odciskiem palca lub twarzą. Android chroni pliki aplikacji inaczej niż iPhone, a ten dokument nie przypisuje Androidowi ochrony plików z iPhone’a.

### 9.1 Wszędzie tak samo

- Jeden rdzeń w Rust wykonuje całą kryptografię na każdej platformie: ten sam kod, te same formaty, te same bajty. Pakiet, karta lub tożsamość utworzone na jednej platformie otwierają się na każdej innej.
- Blob tożsamości, zaszyfrowany magazyn kontaktów i plik ustawień mają wszędzie ten sam format.
- Gdy aplikacja jest odblokowana, ziarno jest przechowywane w pamięci chronionej przez libsodium i wymazywane, gdy aplikacja się blokuje. Rdzeń przechowuje też hasło, w zwykłej pamięci, i wymazuje je, gdy aplikacja się blokuje.
- Słowa odzyskiwania przywracają tę samą tożsamość na dowolnej platformie.

### 9.2 Gdzie przechowywana jest tożsamość i jak działa odblokowanie

| Platforma | Blob tożsamości | Odblokowanie | Dodatkowa ochrona ze strony platformy |
|---|---|---|---|
| **iPhone i iPad** | W pliku ustawień aplikacji | Hasło albo Face ID / Touch ID, jeśli są włączone. Hasło (nie ziarno) jest wtedy przechowywane w pęku kluczy iOS, tylko na tym urządzeniu, i jest czytelne tylko wtedy, gdy urządzenie jest odblokowane; iOS udostępnia je po użyciu Face ID, Touch ID lub kodu urządzenia. | Każdy plik aplikacji korzysta z ochrony danych iOS „Complete”: jest nieczytelny, gdy urządzenie jest zablokowane. Plik ustawień wyłączony z kopii zapasowych. Osłona prywatności w przełączniku aplikacji. |
| **Android** | W pliku ustawień aplikacji, w prywatnym folderze aplikacji | Hasło albo odblokowywanie odciskiem palca lub twarzą, gdy w telefonie zarejestrowana jest silna biometria. Hasło jest przechowywane w postaci zaszyfrowanej kluczem z Android Keystore, który przy każdym użyciu wymaga silnej biometrii (odcisku palca lub twarzy), bez możliwości użycia zamiast niej kodu PIN telefonu. Dodanie nowego odcisku palca lub nowej twarzy sprawia, że tego klucza nie da się już użyć, a aplikacja prosi wtedy o hasło i wyjaśnia dlaczego. | Pamięć szyfrowana danymi uwierzytelniającymi (credential-encrypted): nieczytelna po ponownym uruchomieniu aż do pierwszego odblokowania telefonu, ale potem czytelna także wtedy, gdy telefon jest zablokowany. Brak kopii zapasowej aplikacji i przenoszenia między urządzeniami. Wersje wydawnicze blokują zrzuty ekranu i nagrania. |
| **Mac** | W pliku ustawień aplikacji | Tylko hasło | macOS App Sandbox. Plik ustawień wyłączony z kopii zapasowych Time Machine. |
| **Windows** | W pliku ustawień aplikacji | Tylko hasło | Brak ochrony właściwej dla aplikacji. |
| **Linux** | Linux nie jest jeszcze obsługiwaną platformą; nic nie jest dla niego deklarowane. | | |

### 9.3 Android to nie iOS

Android nie ma odpowiednika klasy ochrony danych iOS, której iPhone używa dla plików aplikacji. Na telefonie z Androidem, który jest zablokowany, ale był odblokowany od ostatniego ponownego uruchomienia, atakujący, który potrafi obejść separację aplikacji w samym Androidzie (telefon zrootowany lub wykorzystany przez exploit), może odczytać pliki aplikacji. Pakiety, blob tożsamości i magazyn kontaktów są nadal zaszyfrowane przez aplikację i wymagają kluczy lub hasła osoby. DID i nazwa wyświetlana w pliku ustawień nie są zaszyfrowane, a plik, który aplikacja właśnie otworzyła, można odczytać w jej prywatnym folderze, dopóki aplikacja go nie opróżni (gdy okno odszyfrowywania zostanie zamknięte, po udostępnieniu lub zapisaniu pliku albo przy następnym uruchomieniu). Nic w tekstach aplikacji nie przypisuje Androidowi ochrony danych w stylu iOS.

Na Androidzie, jeśli systemowy WebView telefonu jest starszy niż wersja 111, aplikacja pokazuje tylko ekran z prośbą o zaktualizowanie go z Google Play; jego przycisk otwiera Google Play, a sama aplikacja nie nawiązuje żadnego połączenia.

### 9.4 Biometria na komputerach

Kod do odblokowywania biometrią (odciskiem palca lub twarzą) na komputerach istnieje, ale jest wyłączony: rdzeń w Rust odmawia wydania zapisanego hasła na komputerze, a ekrany nie oferują tej opcji na Macu ani w Windows.

### 9.5 Te same bajty na każdym procesorze

Biblioteka może w rzadkich przypadkach obliczać różne wyniki na różnych procesorach. Dlatego testy postkwantowe (sekcja 11) są uruchamiane na każdej rodzinie procesorów, dla której wydawana jest aplikacja: Mac arm64 (wszystkie testy), Mac x86_64 i symulator iOS (dane testowe NIST, porównanie krzyżowe z libcrux, testy kluczy, formatu i zmian; zamrożone pliki testowe v3), Android arm64 i armv7 (te same testy, uruchomione na Pixel 6a, przy czym dane testowe są przed uruchomieniem porównywane plik po pliku z kopią na maszynie budującej, a liczba sprawdzonych wektorów testowych i plików jest porównywana) oraz Windows x86_64 (te same testy, uruchamiane w wersji wydawniczej w systemie Windows, zanim powstanie aplikacja na Windows). Sprzęt iPhone’a i iPada jest sprawdzany przez samą aplikację: w wersji 3.0.0 pliki zaszyfrowane na Macu i na telefonie z Androidem otwierają się na iPhonie i iPadzie, a pliki zaszyfrowane na iPhonie i iPadzie otwierają się na Macu i na telefonie z Androidem.

### 9.6 Czas odblokowania

Mediana czasu jednego uruchomienia Argon2id przy ustawieniu v2 (256 MiB, 3 przebiegi, 1 tor), po pięć uruchomień: Mac arm64 355 ms; emulator Androida (arm64) 440 ms; symulator iOS 793 ms; Pixel 6a 597 ms z kompilacją 64-bitową, której używa telefon, i 2304 ms z kompilacją 32-bitową, której używają tylko telefony bez obsługi 64 bitów. Czasu na prawdziwym iPhonie nie mierzono osobno. Wolniejsze telefony potrzebują więcej czasu; ustawienie jest zapisane w blobie, więc nic się nie psuje.

<details class="checked">
<summary>Jak to jest sprawdzane</summary>

Testy automatyczne odczytują ustawienia i kod aplikacji na Androida. Sprawdzają, że wersje wydawnicze blokują zrzuty ekranu i nagrania oraz wyłączają kopię zapasową aplikacji i przenoszenie między urządzeniami. Sprawdzają też, że wersje wydawnicze nie zawierają uprawnień do korzystania z internetu i do wyświetlania połączeń sieciowych. Dla odblokowywania odciskiem palca lub twarzą sprawdzane jest, że wymaga ono silnej biometrii przy każdym użyciu. Na Macu, iPhonie i iPadzie testy sprawdzają, że plik ustawień jest oznaczony jako wyłączony z kopii zapasowych. Sprawdzane jest, czy ścieżka biometrii na komputerach jest odrzucana w rdzeniu. Czasy odblokowania zmierzono ręcznie, po pięć przebiegów na każdej platformie, i podano medianę.

</details>

---

## 10. Losowość

**W skrócie.** Każda losowa wartość, której aplikacja używa w v3, na przykład klucze, pochodzi bezpośrednio z bezpiecznego generatora liczb losowych systemu operacyjnego, przez jedną małą część aplikacji. Jeśli system operacyjny nie może dostarczyć losowych bajtów, operacja zostaje przerwana; aplikacja nigdy nie przechodzi na nic słabszego.

### 10.1 Jedno źródło

Każda losowa wartość, której używa kod v3, pochodzi z bezpiecznego generatora liczb losowych systemu operacyjnego, przez jeden mały moduł zbudowany na bibliotece `getrandom`. Każde losowanie trafia bezpośrednio do systemu operacyjnego; nic nie jest inicjowane ziarnem, nic nie jest buforowane i żadne losowanie nie jest używane do dwóch celów. Jeśli źródło systemu operacyjnego zawiedzie, operacja się nie udaje; nigdy nie przechodzi na słabsze bajty. Moduł sprawdza też, czy źródło odpowiada, zanim zadanie się rozpocznie, więc zadanie kończy się niepowodzeniem, zanim się zacznie, a nie w trakcie.

### 10.2 Co jest losowane

| Wartość | Bajty | Kiedy |
|---|---|---|
| Klucz pakietu (DEK) | 32 | każdy pakiet |
| file_salt | 32 | każdy pakiet |
| Identyfikator postępu (nieprzechowywany) | 16 | każdy pakiet |
| Efemeryczny sekret X25519 | 32 | każdy slot, prawdziwy lub pozorny |
| Losowość enkapsulacji ML-KEM m | 32 | każdy slot, prawdziwy lub pozorny |
| Ziarno jednorazowego klucza ML-KEM-1024 | 64 | każdy slot pozorny |
| Jednorazowy sekret X25519 | 32 | każdy slot pozorny |
| Pozorna zamknięta wartość | 32 | każdy slot pozorny |
| Losowania do mieszania | po 4, więcej przy odrzuceniu | każdy pakiet |
| Losowość ML-DSA w trybie hedged | 32 | każdy podpis pakietu i każda karta |
| Sól i nonce blobu tożsamości v2 | 16 + 12 | każde zamknięcie |
| Ziarno nowej tożsamości | 32 | każda nowa tożsamość |
| Nonce magazynu kontaktów | 12 | każdy zapis magazynu kontaktów |
| Pozycje do sprawdzenia słów odzyskiwania | 1 na pozycję, więcej przy odrzuceniu | każde sprawdzenie słów odzyskiwania |
| Nazwa tymczasowego wyjścia (`.forge-partial-…`) | 8 | każdy tymczasowy plik lub folder |
| Folder rekordów każdego uruchomienia aplikacji | 8 | każde uruchomienie |
| Nazwa folderu skrzynki odbiorczej dla pliku udostępnionego do aplikacji (Android) | 16 | każdy plik udostępniony do aplikacji lub wybrany |

<details class="checked">
<summary>Jak to jest sprawdzane</summary>

Testy automatyczne pieczętują wiele slotów kluczy i blobów tożsamości i sprawdzają, że każda losowa wartość jest za każdym razem nowa oraz że wartości losowane do różnych celów nie mają wspólnych bajtów. Źródło losowości jest sprawdzane pod kątem tego, czy odpowiada i czy za każdym razem daje inny wynik.

</details>

---

## 11. Testy

**W skrócie.** Każdą zmianę w kryptografii pisano, zaczynając od testów. Algorytmy postkwantowe są sprawdzane z danymi testowymi samego NIST i z drugą, niezależną implementacją. Przykładowe pliki w każdym wcześniejszym formacie, który aplikacja nadal odczytuje, są przechowywane razem z testami i każda nowa wersja musi je otwierać.

### 11.1 Dane testowe NIST

Podzbiór wektorów testowych ACVP z NIST (opublikowanych znanych odpowiedzi, pobranych 13 listopada 2026 r., z zapisanym źródłem i skrótem pełnego pliku NIST) jest uruchamiany dla ML-KEM-768 i ML-KEM-1024 (generowanie kluczy, enkapsulacja, dekapsulacja) oraz ML-DSA-87 (generowanie kluczy, podpisywanie, sprawdzanie podpisów). Pliki danych testowych są przypięte przez skrót.

### 11.2 Porównanie krzyżowe z libcrux

Kod RustCrypto aplikacji jest porównywany z libcrux, niezależną implementacją używaną tylko w testach. Dla 3 ustalonych i 200 nowych losowych ziaren w każdym przypadku obie muszą dawać identyczne klucze publiczne, szyfrogramy i wspólne sekrety ML-KEM-768 i ML-KEM-1024, otwierać nawzajem swoje szyfrogramy i zgadzać się co do wyniku niejawnego odrzucenia (implicit rejection) z FIPS 203 dla zmienionego szyfrogramu; oraz dawać identyczne klucze publiczne i podpisy ML-DSA-87 z tego samego ziarna i tej samej losowości, przy czym każda akceptuje podpisy drugiej, a RustCrypto odrzuca je dla innej wiadomości. libcrux, samodzielnie wyprowadzając nowe klucze tożsamości, również musi otrzymać te same klucze.

### 11.3 Zamrożone pliki testowe, przypięte przez skrót

Każdy wcześniejszy format, który aplikacja nadal odczytuje, ma zamrożone pliki testowe utworzone raz przez generator i nigdy nie generowane ponownie: pakiety engine 1 i engine 2, bloby tożsamości, słowa odzyskiwania, magazyny kontaktów, pliki ustawień i kartę v1. v3 dodaje zamrożone pakiety (notatkę, plik z jednym odbiorcą ze starą kartą, folder obejmujący dwa fragmenty), kartę v2, blob tożsamości v2 i pakiet zapieczętowany dla karty v2 drugiej osoby, a w związku z poprawką kluczy z sekcji 8 kartę v2 utworzoną z nowymi kluczami, pakiety (engine 2 i v3) zapieczętowane dla nowych kluczy oraz oczekiwane nowe klucze i DID testowych tożsamości. SHA-256 każdego zamrożonego pliku jest przypięty, a testy kończą się niepowodzeniem, jeśli któryś plik nie jest przypięty lub został zmieniony. Każda późniejsza wersja musi nadal otwierać je wszystkie.

### 11.4 Testy zmian

Każdy z poniższych przypadków jest odrzucany i nic nie zostaje zachowane: pakiet ucięty na każdej granicy fragmentów, wewnątrz fragmentu, na stopce i o jeden bajt za wcześnie; jeden bajt po stopce; każda inna wartość flagi każdego fragmentu; jeden zmieniony bajt w soli, w slocie, w zobowiązaniu, w metadanych, w długości, szyfrogramie i znaczniku fragmentu oraz w stopce; nieznany zestaw; spreparowane długości; liczba slotów, która nie jest dopełnioną liczbą; odbiorca odbudowujący treść pod podpisami podpisującego; pakiet zawierający dwa klucze; slot przeniesiony do innego pliku; podrobiony klucz X25519 małego rzędu; zmieniony klucz odbiorcy.

### 11.5 Testy formatu i pełnego cyklu

Układ jest sprawdzany bajt po bajcie, razem z zasadami dopełniania, slotami pozornymi, równomiernością mieszania, tym, że dwa zapieczętowania tego samego pliku nie mają nic wspólnego poza układem, oraz tym, że pakiety otwierają się tylko dla swojego nadawcy i swoich odbiorców.

### 11.6 Testy wycieków

Zapisane bajty pakietu v3 (nagłówek, sloty, zobowiązanie, stopka), karty v2 i blobu tożsamości v2 są sprawdzane pod kątem tego, czy nie mają żadnego wspólnego ciągu 8 bajtów z sekretem: w przypadku całego pakietu z kluczem pakietu, trzema utworzonymi z niego podkluczami, ziarnem nadawcy i utworzonymi z niego sekretami Ed25519, ML-DSA-87, ML-KEM-768 i ML-KEM-1024 oraz ziarnem odbiorcy i jego sekretami ML-KEM; w przypadku karty v2 z ziarnem i jego sekretami Ed25519, ML-DSA-87 i ML-KEM-1024; w przypadku blobu tożsamości z ziarnem i kluczem utworzonym z hasła.

### 11.7 Przeglądy

Każdą część pracy przejrzał recenzent AI, który wcześniej tej pracy nie widział, a każdy problem znaleziony w tych przeglądach został naprawiony lub zgłoszony programiście, zanim praca została scalona. Przed wydaniem nowy recenzent AI przejrzał całe wydanie, przy czym w drugiej rundzie przeglądu przeczytano w całości kod odczytujący i zapisujący pliki v3, a kolejny przegląd AI szukał wszystkiego, co mogły zepsuć ostatnie zmiany przed wydaniem. Są to wewnętrzne przeglądy przeprowadzone przez recenzentów AI, a nie zewnętrzny audyt: audyt przeprowadzony przez ludzkich kryptografów jeszcze się nie odbył.

### 11.8 Pełne sprawdzenia

Pełne sprawdzenia zakończyły się powodzeniem dla wersji 3.0.0 na Macu, razem z testami na Androida. W systemie Windows te same testy są uruchamiane w wersji wydawniczej, zanim powstanie aplikacja na Windows.

<details class="checked">
<summary>Jak to jest sprawdzane</summary>

Opisane tu testy są przechowywane razem z kodem aplikacji. Testy obejmujące daną zmianę są uruchamiane razem z tą zmianą, a pełny zestaw jest uruchamiany przed wydaniem na platformach wymienionych w sekcji 9.5. Zamrożone pliki testowe są przypięte przez swoje skróty, więc zmieniony lub ponownie wygenerowany plik powoduje niepowodzenie testów.

</details>

---

## 12. Zgodność ze starszymi formatami

**W skrócie.** Każdy plik `.vlt2` oraz każda tożsamość, każde słowo odzyskiwania i każdy kontakt utworzone we wcześniejszej wersji nadal działają, bez nowego kroku. Jedna widoczna zmiana: DID i kod kontaktu każdej tożsamości zmieniają się jeden raz (sekcja 2.3), więc kontakty potrzebują nowej karty, aby pliki pokazywały imię nadawcy. Stare pliki nigdy nie są zmieniane. Nowe pliki nie otwierają się w starszych wersjach aplikacji, które pokazują błąd (w 2.0.0 „Nie można dokończyć”) i niczego nie zmieniają; wystarczy zaktualizować aplikację do v3, gdy tylko v3 będzie dostępna w sklepie z aplikacjami danej osoby.

### 12.1 Co nadal działa

| Co ma osoba | Po v3 |
|---|---|
| Pakiety utworzone przed v3 (engine 1 i engine 2; ich nazwy kończą się na `.vlt2`, tak jak pliki v3) | Otwierają się jak wcześniej, na zawsze. Pokazywane jako „Nadawca nie jest pokazany”, z komunikatem „Ten plik utworzono w starszej wersji Doughnut Forge, więc nie zawiera informacji, kto go wysłał.”, nawet jeśli pochodzą od kontaktu lub od samej osoby. |
| Blob tożsamości v1 | Odblokowuje się jak wcześniej; przy następnym odblokowaniu jest ponownie zamykany jako v2, powiązany z nowym DID, bez nowego kroku |
| 24 słowa odzyskiwania | Bez zmian; przywrócenie daje to samo ziarno, nowy DID i każdy klucz |
| Własny DID, karta kontaktowa i kod kontaktu osoby | Zmieniają się jeden raz, przy pierwszym odblokowaniu w v3 (sekcja 2.3). Pliki zapieczętowane dla starej karty nadal się otwierają. Kontakty, które mają starą kartę, potrzebują nowej, zanim pliki od tej osoby będą mogły pokazywać jej imię |
| Magazyn kontaktów | Otwiera się jak wcześniej; tylko nowe pola opcjonalne |
| Karty kontaktowe v1 | Importują się jak wcześniej; pliki od tych kontaktów są pokazywane jako od nieznanego nadawcy, dopóki nie udostępnią one karty v2 |
| Zapisane kontakty | Zachowane i nadal można do nich wysyłać (slot ML-KEM-768 zapieczętowany dla starego DID). Wybranie karty v2 z nowym DID w „Zaktualizuj kartę kontaktową” zastępuje kontakt, zachowując jego nazwę; porównaj jej kod kontaktu. |
| Ustawienia odcisku palca, twarzy, Face ID i Touch ID | Bez zmian |

### 12.2 Co się dzieje przy zapisie

Aplikacja nigdy nie przepisuje istniejącego pakietu. Każdy pakiet, który tworzy od v3, jest pakietem v3, także wtedy, gdy osoba otwiera stary plik i szyfruje go ponownie. Stare pliki na dysku nigdy nie są zmieniane.

### 12.3 Starsze aplikacje i nowe pliki

- Starsza aplikacja nie może otworzyć pakietów v3 ani blobu tożsamości v2 i odrzuca kartę v2 jako nieobsługiwaną wersję (sprawdzone w kodzie wydania produkcyjnego; sprawdzenie starszych wersji z nowymi plikami nie testuje kart). Nic nie jest zapisywane i nic nie ginie.
- Cztery sprawdzone wydane wersje, 2.0.0 (wydanie produkcyjne), 0.4.44, 0.4.42 i 0.4.41, każda odrzuca pakiet v3 i niczego nie zapisuje. (Sprawdzone przez uruchomienie silnika każdej z nich na Macu na każdym zamrożonym pakiecie v3: każda kończy się błędem wskazującym nieobsługiwany engine i niczego nie zapisuje w miejscu docelowym ani obok pliku). Od tego wydania plik z jeszcze nowszej wersji jest zgłaszany jako „Utworzono w nowszej wersji”.
- Blob tożsamości v2 w starszej aplikacji (możliwy tylko po cofnięciu wersji na maszynie testowej) kończy się błędem jak przy niewłaściwym haśle; słowa odzyskiwania nadal przywracają tożsamość.
- v3 trafia do każdego sklepu z aplikacjami osobno, gdy dany sklep ją udostępni. Dopóki v3 nie trafi do sklepu danej osoby, aplikacja tej osoby nie może otwierać plików v3, jak opisano wyżej, i nic nie ginie; po aktualizacji te same pliki się otwierają.

<details class="checked">
<summary>Jak to jest sprawdzane</summary>

Zamrożone pliki w każdym wcześniejszym formacie, który jest nadal odczytywany (pakiety engine 1 i engine 2, bloby tożsamości w wersji 1, słowa odzyskiwania, magazyny kontaktów, pliki ustawień i karta v1), są przechowywane bez zmian i otwierane przez testy każdej nowej wersji. Pliki utworzone przez kod poprzedniego wydania również są przechowywane i otwierane, łącznie z folderami. Testy sprawdzają, że pakiet, karta lub tożsamość z nowszej wersji jest zgłaszana jako „Utworzono w nowszej wersji” oraz że starsza aplikacja odczytuje nazwę tożsamości w wersji 2, a potem nie potrafi jej odblokować, tak jak przy niewłaściwym haśle. Wydanie produkcyjne 2.0.0 i trzy wcześniejsze, 0.4.44, 0.4.42 i 0.4.41, są każde sprawdzane pod kątem tego, czy odrzucają każdy zamrożony plik testowy v3 z błędem wskazującym nieobsługiwany engine, nie zapisując niczego w miejscu docelowym ani obok pliku, a jednocześnie nadal otwierają pliki utworzone przez obecny kod w znanych sobie formatach.

</details>

---

## 13. Biblioteki

**W skrócie.** Doughnut Forge używa znanych bibliotek open source dla każdego algorytmu i nie pisze własnych szyfrów. Sposób ich połączenia (sekcje od 4 do 6) to własny kod aplikacji.

Na podstawie zablokowanej listy wersji bibliotek aplikacji dla wydania 3.0.0.

| Cel | Biblioteka | Wersja |
|---|---|---|
| AES-256-GCM | aes-gcm (RustCrypto) | 0.10.3 |
| Argon2id | argon2 (RustCrypto) | 0.5.3 |
| ML-KEM-768 i ML-KEM-1024 | ml-kem (RustCrypto) | 0.3.2 |
| ML-DSA-87 | ml-dsa (RustCrypto) | 0.1.2 |
| X25519 | x25519-dalek | 2.0.1 |
| Ed25519 | ed25519-dalek | 2.2.0 |
| Curve25519 | curve25519-dalek | 4.1.3 |
| HKDF | hkdf (RustCrypto) | 0.12.4 |
| SHA-256 i SHA-512 | sha2 (RustCrypto) | 0.10.9 |
| Porównywanie w stałym czasie | subtle | 2.6.1 |
| Źródło losowości systemu operacyjnego | getrandom | 0.2.17 (własny moduł losowości aplikacji; inne biblioteki wnoszą do kompilacji także 0.3.4 i 0.4.3) |
| Słowa odzyskiwania | bip39 | 2.2.2 |
| Sekrety w pamięci | secrets (libsodium) | 1.3.0 |
| Wymazywanie sekretów z pamięci | zeroize | 1.9.0 |
| Kompresja | zstd | 0.13.4 |
| Tylko do porównania krzyżowego w testach, nigdy w aplikacji | libcrux-ml-kem, libcrux-ml-dsa | 0.0.11 |

<details class="checked">
<summary>Jak to jest sprawdzane</summary>

Powyższe wersje są odczytywane z zablokowanej listy bibliotek aplikacji, która ustala dokładną wersję każdej biblioteki w każdej kompilacji. Test automatyczny sprawdza, że biblioteki kompresji pozostają w wersjach nie niższych niż te, które naprawiają opublikowane dla nich ostrzeżenia bezpieczeństwa. Biblioteki postkwantowe są sprawdzane z danymi testowymi NIST i z libcrux, jak opisano w sekcji 11.

</details>

---

## Słowniczek

- **AES-256-GCM.** Szeroko stosowany szyfr, który szyfruje dane i dodaje 16-bajtowy znacznik, więc każda zmiana zaszyfrowanych danych sprawia, że nie dają się one otworzyć. „256” to długość klucza w bitach.
- **Argon2id.** Funkcja rozciągająca hasło, przez którą każda próba zgadnięcia hasła kosztuje ustaloną ilość czasu i pamięci.
- **Dane powiązane (AAD).** Dodatkowe dane, które nie są szyfrowane, ale są powiązane z zaszyfrowaną wiadomością, więc ich zmiana sprawia, że wiadomość nie daje się otworzyć.
- **BIP-39.** Opublikowany standard zapisywania sekretu jako listy słów.
- **Karta kontaktowa.** Mały plik (`.vltc2`) zawierający imię lub nazwę osoby i jej klucze publiczne, który osoba udostępnia, aby inni mogli wysyłać jej pliki.
- **Kod kontaktu.** 16 znaków utworzonych z DID tożsamości oraz, w przypadku nowej karty, z jej dwóch kluczy podpisu. Dwie osoby porównują go osobiście lub podczas rozmowy, aby upewnić się, że karta jest właściwa.
- **DEK, klucz pakietu.** Losowy klucz, który chroni jeden plik. Jest zamykany osobno dla każdej osoby, dla której jest plik.
- **DID.** Zdecentralizowany identyfikator (decentralised identifier): publiczna nazwa tożsamości, która wskazuje jej klucze publiczne X25519 i ML-KEM-768.
- **Ed25519.** Szeroko stosowany klasyczny schemat podpisu.
- **Klucz efemeryczny.** Klucz utworzony na nowo do jednego użycia, a potem wyrzucony.
- **Skrót (SHA-256, SHA-512).** Funkcja, która zamienia dowolne dane wejściowe w krótki odcisk o stałej długości; zmiana dowolnego bajtu wejścia całkowicie zmienia odcisk.
- **HKDF.** Standardowa funkcja, która zamienia jeden sekret w kilka niezależnych kluczy, z których każdy jest powiązany z własną etykietą.
- **Hybrydowy.** Metoda klasyczna i metoda postkwantowa użyte razem, więc atakujący musi złamać obie. Sekcja 8 podaje jedno ograniczenie, dotyczące tożsamości, których DID sprzed v3 został udostępniony.
- **Zobowiązanie klucza.** Wartość zapisana w pliku, która wiąże go z dokładnie jednym kluczem, więc jednego pliku nie da się zbudować tak, aby otwierał się inaczej dla różnych osób.
- **Slot klucza.** Część nagłówka pliku, która zawiera klucz pliku zamknięty dla jednej osoby.
- **ML-DSA-87.** Postkwantowy schemat podpisu ustandaryzowany przez NIST w FIPS 204, w najsilniejszym ustawieniu.
- **ML-KEM-768, ML-KEM-1024.** Postkwantowa wymiana kluczy ustandaryzowana przez NIST w FIPS 203. 1024 to najsilniejsze ustawienie.
- **NIST.** Amerykański Narodowy Instytut Standaryzacji i Technologii (National Institute of Standards and Technology), który publikuje używane tu standardy postkwantowe.
- **Nonce.** „Liczba użyta raz”: wartość, która nigdy nie może się powtórzyć przy tym samym kluczu.
- **Postkwantowy.** Zaprojektowany tak, aby opierał się atakom przyszłych komputerów kwantowych.
- **Słowa odzyskiwania.** 24 słowa, które są zapisanym ziarnem.
- **Sól.** Losowa wartość dodawana przy tworzeniu klucza, dzięki której to samo hasło lub ten sam sekret za każdym razem daje inny klucz.
- **Ziarno (seed).** Jeden 32-bajtowy sekret, z którego powstaje każdy klucz tożsamości.
- **Kanał boczny.** Informacja, która wycieka ze sposobu działania urządzenia (czas, pobór mocy, pamięć), a nie z tego, co ono zwraca.
- **Podpis.** Wartość utworzona kluczem prywatnym, którą każdy, kto ma odpowiadający mu klucz publiczny, może sprawdzić; pokazuje, że podpisane dane nie zmieniły się od chwili podpisania.
- **X25519.** Szeroko stosowana klasyczna wymiana kluczy oparta na krzywych eliptycznych.
- **Zstandard.** Metoda kompresji, używana przed szyfrowaniem, aby pliki były mniejsze.
