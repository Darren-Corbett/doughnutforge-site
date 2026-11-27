---
title: Sicherheits-Whitepaper von Doughnut Forge
description: Wie Doughnut Forge Dateien, Schlüssel und Identitäten schützt, zuerst in einfachen Worten, dann im technischen Detail, und wie jeder Teil geprüft wird.
lead: Wie Doughnut Forge Dateien, Schlüssel und Identitäten schützt. Jeder Abschnitt beginnt in einfachen Worten und gibt danach alle Details.
pdf: Whitepaper herunterladen (PDF)
lang: de
reference: Dies ist eine Übersetzung. Maßgeblich ist die englische Fassung.
---

## Überblick

**Was Doughnut Forge schützt.** Doughnut Forge verschlüsselt Dateien, Ordner und Notizen so, dass nur die Personen sie öffnen können, für die sie bestimmt sind. Die App läuft auf Android, iPhone und iPad, Mac und Windows. Sie hat keine Server, keine Konten und keinen Cloud-Speicher. Schlüssel werden auf dem Gerät erzeugt, Dateien werden auf dem Gerät verschlüsselt, und nichts verlässt das Gerät, außer die Person teilt es.

**Wie.** Jede Person hat eine Identität: ein Geheimnis aus 32 zufälligen Bytes, aufgeschrieben als 24 Wiederherstellungswörter. Alle Schlüssel dieser Person werden daraus gebildet. Wenn eine Datei verschlüsselt wird, wird sie mit einem eigenen, neuen Schlüssel verschlossen, und dieser Schlüssel wird dann für jede Person, die sie öffnen darf, einzeln verschlossen. Jedes dieser Schlösser verwendet zwei Verfahren zugleich: ein seit Langem bewährtes klassisches und ein Post-Quanten-Verfahren, das Angriffen künftiger Quantencomputer standhalten soll. Die Post-Quanten-Verfahren sind NIST-Standards (NIST ist das US-amerikanische National Institute of Standards and Technology). Ein Angreifer müsste beide brechen, mit einer Einschränkung: Bei einer Identität, deren öffentlicher Name (ihre DID) aus der Zeit vor v3 geteilt wurde, könnte ein künftiger Quantencomputer trotzdem jeden Schlüssel rekonstruieren (Abschnitt 8, „Eine vor der Veröffentlichung gefundene und behobene Schwachstelle“). Jede neue Datei wird außerdem von der Person, die sie erstellt hat, zweimal signiert, wieder mit einem klassischen und einem Post-Quanten-Verfahren, und die Signaturen decken die ganze Datei ab. Auf dem Gerät bleibt die Identität unter dem Passwort der Person verschlossen. Das Passwort wird mit einer absichtlich langsamen und speicherhungrigen Funktion gestreckt, damit das Erraten von Passwörtern teuer ist.

**Was eine Person sieht.** Eine Datei im neuen Format, die verändert, gekürzt, umsortiert oder mit einer anderen Datei vermischt wurde, öffnet sich nicht, und nichts daraus wird behalten, außer die Person stoppt das Öffnen eines Ordners mittendrin: Dann werden die bereits fertigen Dateien behalten (Abschnitt 7.4).

Auf einem Mac- oder Windows-Computer kann, wenn die App selbst angehalten wird, während eine Datei geöffnet wird (durch einen Absturz oder ein erzwungenes Beenden), eine temporäre Kopie des bereits geöffneten Teils in dem Ordner liegen bleiben, in den geöffnet wurde, bis die App das nächste Mal startet. Die App vermerkt jede solche Kopie, bevor sie sie anlegt, und entfernt sie beim nächsten Start. Wo sie den Ordner nicht erreichen kann, sagt sie der Person nach dem Entsperren bei jedem Start, wo die Kopie liegt, bis die Kopie entfernt ist (Abschnitte 4.8 und 8.2). Auf iPhone, iPad und Android öffnet die App Dateien in ihren eigenen privaten Ordner, den sie bei jedem Start leert.

Die App nennt einen Kontakt nur dann als Absender, wenn die Datei mit den Schlüsseln auf der neuen Karte dieses Kontakts signiert ist. Andernfalls zeigt sie an, dass der Absender unbekannt ist. Der Name ist nur so zuverlässig wie die Karte: Vergleichen Sie den Kontaktcode.

**Wogegen sie nicht schützt.**

- Ein Gerät, das bereits kompromittiert ist (Schadsoftware oder jemand, der das Gerät kontrolliert, während die App entsperrt ist).
- Jeden, der die 24 Wiederherstellungswörter hat oder das Passwort zusammen mit dem Gerät; auf iPhone und iPad mit eingeschaltetem Face ID oder Touch ID auch jeden, der das Gerät und seinen Gerätecode hat.
- Was Empfänger mit einer Datei tun, nachdem sie sie geöffnet haben. Empfänger können anderen auch zeigen, wer eine Datei signiert hat.
- Was von außen an einer Datei zu sehen ist: ihre Größe, ihr Name auf dem Datenträger, ihre Datumsangaben, wo sie aufbewahrt und wie sie gesendet wird.
- Ein verlorenes Passwort, wenn auch die Wiederherstellungswörter verloren sind. Es gibt keinen Server und keinen anderen Weg zurück.
- Einen künftigen Quantencomputer, bei einer Identität, deren DID oder Kontaktkarte aus der Zeit vor v3 geteilt wurde, bei jeder Datei im älteren Format (Engine 1), deren Header diese DID nennt, und bei einer Datei an einen nur über eine alte Karte bekannten Kontakt, weil der Schlüssel dieser Datei für die alte DID des Kontakts verschlossen ist (Abschnitt 3.2). Neue Wiederherstellungswörter (eine neue Identität) sind die einzige Abhilfe für eine offengelegte Identität. Den Kontakt mit seiner neuen Karte zu aktualisieren, hilft nicht: Seine alte DID stand auf der alten Karte, sodass sein Seed und mit ihm seine neuen Schlüssel offengelegt bleiben. Nur wenn der Kontakt eine neue Identität erstellt und deren Karte teilt, sind spätere Dateien geschützt (Abschnitt 8).
- Jeden, der später die Wiederherstellungswörter oder den Seed einer Identität bekommt. Es gibt keine Forward Secrecy und keinen Widerruf: Dateien werden an die langlebigen, aus dem Seed gebildeten Schlüssel jedes Empfängers versiegelt (nur die Seite des Absenders in jedem Fach ist neu), sodass jeder, der später die 24 Wiederherstellungswörter oder den Seed bekommt, jede aufgezeichnete Datei öffnen kann, die an diese Identität gesendet wurde. Eine durchgesickerte Identität kann nur widerrufen oder ausgetauscht werden, indem eine neue Identität erstellt wird, und alte Dateien bleiben unter der alten lesbar.
- Schwachstellen in den Algorithmen, die noch niemand gefunden hat. Zwei Verfahren zugleich zu verwenden begrenzt den Schaden, wenn eines gebrochen wird (bei Identitäten, die nicht unter die obige Einschränkung fallen); Fehler in beiden kann es nicht ausschließen.

**Was im Kryptoformat v3 neu ist.** v3 ist ein neues Dateiformat, eine neue Kontaktkarte, ein neuer Kontaktcode und eine neue Art, die Identität unter einem Passwort zu speichern. Es fügt jeder Identität ML-KEM-1024 und ML-DSA-87 hinzu (die stärksten Stufen der NIST-Standards ML-KEM und ML-DSA), signiert die ganze Datei sowohl mit einer klassischen als auch mit einer Post-Quanten-Signatur, verbindet jeden Teil einer Datei mit jedem anderen Teil, zeigt nur einen groben Bereich dafür, für wie viele Personen eine Datei bestimmt ist und wie lang ihr Name ist (die Zahl der nur über eine alte Karte bekannten Empfänger ist weiterhin genau sichtbar), und speichert die Identität mit viel stärkeren Passworteinstellungen. Außerdem bildet es die X25519- und Ed25519-Schlüssel jeder Identität über eigene Labels aus dem Seed, sodass sich DID und Kontaktcode jeder Identität einmal ändern (Abschnitt 2.3). Jede `.vlt2`-Datei, die mit einer früheren Version erstellt wurde, lässt sich weiterhin öffnen.

**Über dieses Papier.** Es beschreibt Doughnut Forge 3.0.0, die Version, mit der das Kryptoformat v3 eingeführt wird. Doughnut Forge hatte kein externes Sicherheitsaudit: Ein Audit durch menschliche Kryptografen hat noch nicht stattgefunden. Die in Abschnitt 11.7 beschriebenen Reviews wurden von KI-Reviewern durchgeführt. Jeder Abschnitt beginnt mit einer kurzen Zusammenfassung in einfachen Worten, gibt dann alle technischen Details und endet mit „Wie das geprüft wird“: was getestet wurde und wie. Am Ende steht ein Glossar. Eine Datei zu öffnen bedeutet in diesem Papier das, was „Entschlüsseln“ in der App tut.

---

## 1. Gestaltungsgrundsätze

**Kurz gesagt.** Doughnut Forge arbeitet vollständig auf dem Gerät, bildet jeden Schlüssel aus einem einzigen Geheimnis und verwendet für jede neue Datei und Kontaktkarte ein seit Langem etabliertes („klassisches“) Verfahren und ein Post-Quanten-Verfahren zusammen. Die App ist aus veröffentlichten, weit verbreiteten Standards aufgebaut und lehnt jede Datei, Karte oder Identität ab, deren Aufbau nicht genau zu ihrem Format passt.

1. **Immer offline.** Die App baut von sich aus keine Netzwerkverbindungen auf: kein Konto, keine Anmeldung, keine Analysen, keine Absturzberichte, keine Suche nach Updates. (Apple, Google und Microsoft können Absturzberichte über das Betriebssystem sammeln, wenn die Person es in den eigenen Einstellungen des Systems erlaubt; die App selbst sendet nichts. Damit solche Berichte lesbar sind, enthält jeder iPhone- und iPad-Build die Namen der eigenen Funktionen der App; sie gehen mit dem Hochladen nur an Apple. Der Mac-Build von 3.0.0 enthält sie nicht.) Es gibt keinen Server, der Schlüssel halten, sehen könnte, wer mit wem kommuniziert, oder gezwungen werden könnte, etwas herauszugeben. Auf iPhone, iPad und Android ist Doughnut Forge kostenlos zum Herunterladen und Verwenden, einschließlich der Textverschlüsselung und des Öffnens von allem, was Ihnen gesendet wird. Das Verschlüsseln von Dateien, Fotos und Videos ist ein einmaliger Kauf. Den Kauf wickeln vollständig der App Store oder Google Play ab: Die eigene App des Stores und das Betriebssystem kommunizieren mit dem Store. Die App fragt das System nach dem Preis, nach dem Kaufdialog des Stores und danach, ob der Kauf besessen wird; auf Android bestätigt sie den Kauf außerdem. Auf iPhone und iPad zählt die App nur Käufe, die der App Store signiert und StoreKit auf dem Gerät geprüft hat. Auf Android prüft die App jeden Kauf auf dem Gerät anhand der Signatur von Google Play, mit dem öffentlichen Schlüssel der App aus Google Play. Das geschieht, bevor die Dateiverschlüsselung eingeschaltet oder der Kauf gegenüber Google Play bestätigt wird. Ein Kauf, der die Prüfung nicht besteht, zählt nicht. Auf iPhone, iPad und Android wird der gespeicherte Kauf mit einem Schlüssel versiegelt, der im sicheren Speicher des Geräts liegt. Passt das Siegel nicht, wartet die Dateiverschlüsselung, bis der Store den Kauf bestätigt. Das Verschlüsseln von Text und das Öffnen von allem, was der Person gesendet wird, funktionieren weiterhin. Apple oder Google sieht, dass das Store-Konto den Kauf getätigt hat, wie bei jedem Kauf; keiner von beiden sieht Dateien, Schlüssel, Kontakte oder Identitäten, und die App sendet keinem von beiden etwas. Auf iPhone und iPad zählt auch ein Nachweis des App Store über einen ersten Download vor 3.0.0 als Kauf, wenn er die Prüfung besteht. Die Dateiverschlüsselung wird nur dann wieder blockiert, wenn der Store selbst meldet, dass der Kauf erstattet wurde oder nicht mehr besessen wird; ist der Store nicht erreichbar, ändert sich nichts. Das Verschlüsseln von Text und das Öffnen von allem, was der Person gesendet wird, werden nie blockiert. Mac und Windows sind kostenpflichtige Apps, einmal in ihren Stores gekauft, ohne In-App-Kauf. Was dies zeigt, unterscheidet sich je nach Plattform. Auf jeder Plattform enthält der eigene Code der App keine Netzwerkaufrufe und kein Netzwerk-Plug-in, und ihre Inhaltsrichtlinie erlaubt ihren Bildschirmen nur Verbindungen zum eigenen Kern der App. Auf Android lassen Release-Builds außerdem die Berechtigungen zur Nutzung des Internets und zum Anzeigen von Netzwerkverbindungen weg. So blockiert Android selbst jede Verbindung der App, auch die der Kaufbibliothek. Auf Mac, iPhone, iPad und Windows blockiert das System keine Verbindungen (die Sandbox-Einstellungen der Mac-App erlauben ausgehende Verbindungen), dort beruht es also allein auf dem Code der App.
2. **Eine Identität aus einem Geheimnis.** Die Identität einer Person ist ein einziges zufälliges 256-Bit-Geheimnis, der Seed. Jeder private Schlüssel wird daraus gebildet, sodass die 24 Wiederherstellungswörter auf jedem Gerät jeden Schlüssel zurückbringen.
3. **Standardmäßig hybrid.** „Hybrid“ bedeutet zwei Verfahren zusammen. Jeder Schlüsselaustausch (der Schritt, mit dem ein Empfänger, und nur dieser Empfänger, den Schlüssel einer Datei zurückgewinnt) verwendet einen klassischen und einen Post-Quanten-Algorithmus zusammen, und jede v3-Signatur wird zweimal erzeugt, einmal mit jeder Art. Ein Angreifer muss beide brechen, außer bei einer Identität, deren DID aus der Zeit vor v3 geteilt wurde: Abschnitt 8 nennt diese Einschränkung.
4. **Standardbausteine, keine neuen Primitive.** Ein Primitiv ist ein kryptografischer Grundbaustein, etwa eine Chiffre. Doughnut Forge verwendet AES-256-GCM, X25519, Ed25519, ML-KEM (FIPS 203), ML-DSA (FIPS 204), SHA-2, HKDF und Argon2id aus gepflegten Open-Source-Bibliotheken in Rust. Die App kombiniert sie; sie erfindet keine Chiffren.
5. **Ein Schlüssel pro Aufgabe.** Jeder Schlüssel dient einem einzigen Zweck und ist durch ein eigenes Label in HKDF (einer Standardfunktion, die aus einem Geheimnis mehrere unabhängige Schlüssel macht) von jedem anderen getrennt.
6. **Ablehnen statt raten.** Ein v3-Paket, eine v2-Karte oder eine Identität, deren Aufbau nicht genau zu ihrem Format passt, wird abgelehnt. (Die versiegelten Metadaten und die gespeicherte Identität sind JSON: Ihre Lesefunktionen verlangen ihre Felder und ignorieren alle anderen; Abschnitte 4.2 und 5.2.) Nichts aus einer Datei wird auf dem Bildschirm gezeigt, benannt oder behalten, bevor nicht jede Prüfung bestanden ist (Abschnitt 4.8 nennt die Ausnahmen).
7. **Mit früheren Versionen erstellte Dateien öffnen sich für immer.** Jedes Format, das die App in eine `.vlt2`-Datei geschrieben hat, v3 eingeschlossen, bleibt lesbar. Kein Wiederherstellungswort ändert sich je. v3 macht eine Ausnahme bei den Schlüsseln: Die X25519- und Ed25519-Schlüssel und mit ihnen DID und Kontaktcode ändern sich einmal, um eine Schwachstelle zu beheben (Abschnitt 8); Dateien, die an die alten Schlüssel versiegelt sind, öffnen sich weiterhin.
8. **Der Kern prüft alles selbst.** Der in Rust geschriebene Kern der App vertraut nicht dem, was die Bildschirme der App senden: Beim Entsperren liest er die gespeicherte Identität selbst. Er prüft jeden Pfad, jeden Schlüssel und jede Signatur. Er speichert eine Identität, die er selbst erzeugt hat, zu vier Zeitpunkten: wenn eine Identität erstellt wird (nach der Abfrage der Wiederherstellungswörter oder wenn die Person sie überspringt), wiederhergestellt wird, ein neues Passwort bekommt oder beim Entsperren neu geschrieben wird (Abschnitt 5.3). Abgesehen vom Löschen, wenn die Person die Identität löscht („Identität löschen“, was der Kern nur erlaubt, solange diese Identität entsperrt ist), ist die einzige andere Änderung, die er speichert, ein neuer Name für die gespeicherte Identität. Der Name ist der einzige Teil einer gespeicherten Identität, der von den Bildschirmen kommt; der Kern gleicht ihn mit den Namensregeln ab, wenn eine Identität erstellt, wiederhergestellt oder umbenannt wird. Er speichert nie eine Identität, die die Bildschirme senden, und speichert nie über eine andere gespeicherte Identität.

<details class="checked">
<summary>Wie das geprüft wird</summary>

Automatisierte Tests lesen die Einstellungen der Android-App, um zu prüfen, dass Release-Builds die Berechtigungen zur Nutzung des Internets und zum Anzeigen von Netzwerkverbindungen weglassen. Die Kaufbibliothek würde beide hinzufügen. Die Inhaltsrichtlinie der App, festgelegt in ihrer Konfiguration, erlaubt ihren Bildschirmen nur Verbindungen zum eigenen Kern der App; kein automatisierter Test liest sie. Automatisierte Tests stellen sicher, dass die Entsperrbefehle keine Identität von den Bildschirmen übernehmen, sondern stattdessen die gespeicherte lesen. Andere Tests stellen sicher, dass kein Befehl eine von den Bildschirmen gesendete Identität speichert, dass beim Erstellen genau die Identität gespeichert wird, die der Kern erzeugt hat, und erst nach der Abfrage der Wiederherstellungswörter oder nachdem die Person sie überspringt, dass eine Wiederherstellung über eine andere gespeicherte Identität abgelehnt wird und nichts öffnet, und dass Erstellen und Wiederherstellen einen Namen ablehnen, den die Namensregeln der App ablehnen (Leerzeichen, Tabulatoren und Zeilenumbrüche an beiden Enden nicht mitgerechnet: mehr als 64 Zeichen, nichts Sichtbares oder ein Steuer- oder Richtungszeichen), bevor ein Schlüssel erzeugt oder ein Wiederherstellungswort verwendet wird. Automatisierte Tests stellen sicher, dass die Dateiverschlüsselung im Kern der App abgelehnt wird, solange sie blockiert ist, egal was die Bildschirme senden, dass Text nie blockiert wird und dass auf Mac und Windows nie etwas blockiert wird. Auf iPhone und iPad stellen Tests sicher, dass ein Nachweis des App Store über einen ersten Download vor 3.0.0, der die Prüfung besteht, als Kauf zählt. Tests stellen außerdem sicher, dass die Dateiverschlüsselung nur auf eine eigene, eindeutige Antwort des Stores hin wieder blockiert wird (auf Android nur, wenn Google Play antwortet und der Kauf nicht aufgeführt ist; nie bei einem Fehler, offline oder bei einer unklaren Antwort), und dass ein Kauf erst bestätigt wird, wenn Google Play ihn als bezahlt meldet. Andere Tests stellen sicher, dass der gespeicherte Kauf und seine versiegelte Kopie immer zusammen geschrieben werden. Ein Schlüssel, der einen Moment lang nicht gelesen werden kann, blockiert nie etwas. Fehlt der Schlüssel oder wurde der gespeicherte Kauf außerhalb der App geändert, wartet die Dateiverschlüsselung auf die Antwort des Stores. Andere Tests stellen sicher, dass jeder Android-Kauf anhand der Signatur von Google Play geprüft wird, bevor er zählt oder bestätigt wird. Ein Kauf, der die Prüfung nicht besteht, schaltet die Dateiverschlüsselung nie ein und schaltet sie auch nie wieder aus. Auf iPhone und iPad ist die Prüfung die von StoreKit selbst; Tests decken ab, wie der Kern der App deren Antwort anwendet, nicht den Swift-Code, der sie liest. Jeder der übrigen Grundsätze wird in dem Abschnitt geprüft, der ihn beschreibt.

</details>

---

## 2. Schlüssel aus den Wiederherstellungswörtern

**Kurz gesagt.** Die Identität einer Person ist ein Geheimnis aus 32 zufälligen Bytes. Die 24 Wiederherstellungswörter sind dasselbe Geheimnis, als Wörter geschrieben, und bringen deshalb jeden Schlüssel zurück. v3 fügt zwei neue Schlüssel hinzu, die aus demselben Geheimnis gebildet werden, und bildet die beiden klassischen Schlüssel jetzt über eigene Labels daraus, statt das Geheimnis selbst als Schlüssel zu verwenden. Niemand braucht eine neue Sicherung. Der öffentliche Name der Identität (ihre DID) und ihr Kontaktcode ändern sich einmal, in v3.

### 2.1 Der Seed

Eine Identität ist ein einziger 32-Byte-Seed, der beim Erstellen der Identität aus der sicheren Zufallsquelle des Betriebssystems gezogen wird. Die 24 Wiederherstellungswörter sind dieser Seed, geschrieben mit der englischen BIP-39-Wortliste (einer veröffentlichten Standardliste mit 2.048 Wörtern): Die Wörter codieren den Seed selbst, mit der Prüfsumme von BIP-39, sodass die Wiederherstellung aus den Wörtern genau dieselben 32 Bytes zurückgibt.

Der Seed wird nie im Klartext gespeichert. Auf dem Gerät liegt er nur im Identitäts-Blob, versiegelt unter dem Passwort der Person (Abschnitt 5). Solange die App entsperrt ist, wird er in gesperrtem, geschütztem Speicher gehalten (bereitgestellt von der Bibliothek libsodium) und beim Sperren der App gelöscht.

### 2.2 Was aus dem Seed gebildet wird

<figure class="diagram">
<svg viewBox="0 0 810 515" role="img" aria-labelledby="keys-title">
<title id="keys-title">Jeder Schlüssel wird aus dem Seed gebildet, und der Seed sind die 24 Wiederherstellungswörter</title>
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
<text x="110" y="35" text-anchor="middle">24 Wörter</text>
<text x="122" y="80" font-size="12" fill="#64748b">BIP-39: dieselben 32 Bytes</text>
<text x="110" y="125" text-anchor="middle">Seed (32 Bytes)</text>
<text x="122" y="170" font-size="12" fill="#64748b">HKDF, Label: doughnut-forge v3 x25519 secret</text>
<text x="480" y="181">X25519-Schlüsselpaar (in v3 geändert)</text>
<text x="122" y="214" font-size="12" fill="#64748b">HKDF, Label: doughnut-forge v3 ed25519 seed</text>
<text x="480" y="225">Ed25519-Signierschlüssel (in v3 geändert)</text>
<text x="122" y="258" font-size="12" fill="#64748b">HKDF, Label: doughnut-forge ml-kem-768 seed</text>
<text x="480" y="269">ML-KEM-768-Schlüsselpaar</text>
<text x="122" y="302" font-size="12" fill="#64748b">HKDF, Label: doughnut-forge v3 ml-kem-1024 seed</text>
<text x="480" y="313">ML-KEM-1024-Schlüsselpaar (neu in v3)</text>
<text x="122" y="346" font-size="12" fill="#64748b">HKDF, Label: doughnut-forge v3 ml-dsa-87 seed</text>
<text x="480" y="357">ML-DSA-87-Schlüsselpaar (neu in v3)</text>
<text x="122" y="390" font-size="12" fill="#64748b">HKDF, Label: doughnut-forge contact-store v1</text>
<text x="480" y="401">Kontaktspeicher-Schlüssel</text>
<text x="122" y="434" font-size="12" fill="#64748b">HKDF, Label: doughnut-forge contact-store id v1</text>
<text x="480" y="445">Dateiname des Kontaktspeichers</text>
<text x="480" y="491">DID (öffentlicher Name der Identität)</text>
</g></svg>
</figure>

| Schlüssel | Wie er gebildet wird | Seit | Änderung in v3? |
|---|---|---|---|
| **X25519-Schlüsselpaar** | HKDF-SHA256 (ohne Salt, der Seed, Label `doughnut-forge v3 x25519 secret`) zu 32 Bytes, verwendet als X25519-Geheimnis (die X25519-Bibliothek führt das Clamping durch, wie RFC 7748 es vorsieht). Vor v3: Der Seed selbst war das X25519-Geheimnis | **v3** | Geändert |
| **Ed25519-Signierschlüssel** | HKDF-SHA256 (ohne Salt, der Seed, Label `doughnut-forge v3 ed25519 seed`) zu 32 Bytes, verwendet als geheimer Ed25519-Schlüssel (RFC 8032). Vor v3: Der Seed selbst war der geheime Ed25519-Schlüssel | **v3** | Geändert |
| ML-KEM-768-Schlüsselpaar | HKDF-SHA256 (ohne Salt, der Seed, Label `doughnut-forge ml-kem-768 seed`) zu 64 Bytes, verwendet als FIPS-203-Seed (d, dann z) | erste Version | Nein |
| DID | `did:forge:z` + base58 (Bitcoin-Alphabet) der 1.218 Bytes (0x12 0x01, öffentlicher X25519-Schlüssel, öffentlicher ML-KEM-768-Schlüssel) | erste Version | Gleicher Aufbau; in v3 einmal geändert, weil ihr öffentlicher X25519-Schlüssel der neue ist |
| Kontaktspeicher-Schlüssel | HKDF-SHA256 (ohne Salt, der Seed, Label `doughnut-forge contact-store v1`) zu 32 Bytes | 0.4.x | Nein |
| Dateiname des Kontaktspeichers | 8 Bytes aus HKDF-SHA256 (ohne Salt, der Seed, Label `doughnut-forge contact-store id v1`) | 0.4.x | Nein |
| **ML-KEM-1024-Schlüsselpaar** | HKDF-SHA256 (ohne Salt, der Seed, Label `doughnut-forge v3 ml-kem-1024 seed`) zu 64 Bytes, verwendet als FIPS-203-Seed (d, dann z) | **v3** | Neu |
| **ML-DSA-87-Schlüsselpaar** | HKDF-SHA256 (ohne Salt, der Seed, Label `doughnut-forge v3 ml-dsa-87 seed`) zu 32 Bytes, verwendet als FIPS-204-Seed (ξ) | **v3** | Neu |

Eine DID (Decentralised Identifier, dezentrale Kennung) ist der öffentliche Name der Identität: eine Zeichenfolge, die jeder haben darf und die zwei der öffentlichen Schlüssel der Person nennt (X25519 und ML-KEM-768). Ein Schlüsselpaar besteht aus einem privaten Schlüssel, der geheim bleibt, und seinem öffentlichen Schlüssel, der geteilt werden kann.

### 2.3 Was das bedeutet

- **Was bleibt.** Der ML-KEM-768-Schlüssel, der Kontaktspeicher-Schlüssel und der Dateiname des Kontaktspeichers sind Byte für Byte das, was jede veröffentlichte Version erzeugt, die sie hat.
- **Kein Schlüssel, den v3 veröffentlicht oder für neue Dateien verwendet, ist der Seed selbst.** Vor v3 war der Seed selbst das X25519-Geheimnis und der geheime Ed25519-Schlüssel. In v3 wird jeder Schlüssel über HKDF mit einem eigenen Label aus dem Seed gebildet. Abschnitt 8 erklärt, warum („Eine vor der Veröffentlichung gefundene und behobene Schwachstelle“).
- **Niemand legt eine neue Sicherung an.** Die neuen X25519-, Ed25519-, ML-KEM-1024- und ML-DSA-87-Schlüssel entstehen über eigene Labels aus demselben Seed, sodass die Wiederherstellungswörter, die die Leute bereits haben, sie wiederherstellen.
- **Die neuen Labels werden einmal verwendet.** Jedes neue Label kommt in der App genau einmal vor und unterscheidet sich von jedem anderen Label.
- **Für immer festgelegt.** Die vier neuen Labels, die 64-Byte-Seed-Form von ML-KEM und die 32-Byte-Seed-Form von ML-DSA können sich nach dem Erscheinen von v3 nicht mehr ändern, weil eine Änderung die Schlüssel jeder Identität ändern würde.
- **DIDs und Kontaktcodes ändern sich einmal.** Eine DID nennt weiterhin nur einen öffentlichen X25519-Schlüssel und den öffentlichen ML-KEM-768-Schlüssel, im selben Aufbau. In v3 ist ihr öffentlicher X25519-Schlüssel der neue, über HKDF gebildete, und ihr ML-KEM-768-Schlüssel ist unverändert, sodass sich die DID jeder Identität und mit ihr der Kontaktcode einmal ändert, in v3. Beim ersten Entsperren in v3 wird die gespeicherte Identität neu geschrieben, sodass sie die neue DID nennt (Abschnitt 5.3). Die ML-KEM-1024- und ML-DSA-87-Schlüssel reisen auf der v2-Kontaktkarte mit (Abschnitt 6), nicht in der DID.
- **Alte Dateien öffnen sich weiterhin.** Dateien, die vor v3 erstellt wurden, sind an den alten X25519-Schlüssel versiegelt. Die App bildet den alten Schlüssel weiterhin aus dem Seed (den Seed selbst, verwendet als X25519-Geheimnis), nur im Arbeitsspeicher, um an ihn versiegelte Dateien zu öffnen (Dateien von vor v3 und neue Dateien von Personen, die noch die alte Karte haben) und um die alte DID zu erkennen, und verwirft ihn danach. Er wird nie veröffentlicht: Er kommt nie in eine DID, eine Kontaktkarte, einen Kontaktcode oder eine Datei, und die App weigert sich, für die alte DID eine Karte oder einen Kontaktcode zu erstellen.
- **Die Einschränkung.** Eine vor v3 geteilte DID oder Karte lässt sich nicht zurückrufen. Bei einer Identität, deren alte DID geteilt wurde, beseitigt die Behebung die Schwachstelle nicht; das tun nur neue Wiederherstellungswörter (eine neue Identität) (Abschnitt 8).

<details class="checked">
<summary>Wie das geprüft wird</summary>

Test-Identitäten, die mit früheren Versionen erstellt wurden, werden als eingefrorene Dateien aufbewahrt, und automatisierte Tests stellen sicher, dass jeder Schlüssel, der sich nicht geändert hat, noch genau derselbe ist und dass die alte DID weiterhin als die eigene der Identität erkannt wird. Die neuen öffentlichen X25519- und Ed25519-Schlüssel und die neue DID werden mit getrennt berechneten Werten verglichen, von einem Generator, der HKDF selbst ausführt statt über den Code der App. Weitere Tests stellen sicher, dass kein veröffentlichter Wert (die DID, die v2-Karte, die Schlüssel, die der Kontaktcode abdeckt, ein Paket) eine Folge von 8 Bytes mit dem Seed, den neuen Geheimnissen oder den alten öffentlichen Schlüsseln teilt; dass der Code der App den Seed nur in einem einzigen Modul direkt als Schlüssel verwendet, dem, das vor v3 Erstelltes öffnet und erkennt; und sie simulieren den in Abschnitt 8 beschriebenen Angriff: Aus einer alten DID finden die Kandidaten-Seeds den echten Seed, aus einer neuen DID findet ihn keiner. Die beiden neuen Post-Quanten-Schlüssel sind auf feste erwartete Werte festgelegt. Eine zweite, unabhängige Implementierung von ML-KEM und ML-DSA (nur für Tests verwendet, nie in der App) bildet die neuen Schlüssel eigenständig aus denselben Seeds und muss identische Schlüssel erhalten. Ein Test liest außerdem den Code der App, um zu prüfen, dass jedes neue Label genau einmal verwendet wird und sich von jedem anderen Label unterscheidet.

</details>

---

## 3. Algorithmen und warum jeder gewählt wurde

**Kurz gesagt.** Dateien werden mit AES-256 verschlossen, der am weitesten verbreiteten modernen Chiffre. Der Schlüssel jeder Datei wird zweimal geschützt, einmal mit einem seit Langem bewährten Verfahren und einmal mit einem neueren, das künftigen Quantencomputern standhalten soll, und jede Datei wird auf dieselben zwei Arten signiert. Passwörter werden mit einer Funktion gestreckt, die jeden Rateversuch Zeit und Speicher kosten lässt. Die genauen Namen stehen in der Tabelle unten.

| Aufgabe | Algorithmus | Parameter |
|---|---|---|
| Verschlüsseln von Inhalt, Metadaten, Schlüsselfächern, Trailer und Identität | AES-256-GCM | 256-Bit-Schlüssel, 96-Bit-Nonce, 128-Bit-Tag |
| Schlüsselaustausch mit einem Empfänger | X25519 + ML-KEM-1024 (ML-KEM-768 für Kontakte, die über eine alte Karte bekannt sind) | ML-KEM-1024: NIST-Kategorie 5 (ML-KEM-768: Kategorie 3); X25519 etwa 128 Bit klassisch |
| Signaturen auf Dateien und Karten | Ed25519 + ML-DSA-87, beide erforderlich | NIST-Kategorie 5 für ML-DSA-87 |
| Passwort zu Schlüssel | Argon2id | 256 MiB, 3 Durchläufe, 1 Spur (neue Identitäten und jede Identität nach ihrem ersten Entsperren in 3.0.0) |
| Schlüsselableitung und Labels | HKDF-SHA256 | RFC 5869 |
| Hashes | SHA-512 (Header-Hash, Inhaltstranskript), SHA-256 (innerhalb von HKDF, die Fachbindung, Kontaktcodes) | |

Die Sicherheitskategorien des NIST reichen von 1 bis 5; Kategorie 5 ist die höchste, in ihrer Stärke vergleichbar mit AES-256.

### 3.1 AES-256-GCM

AES-GCM ist die am häufigsten implementierte Chiffre ihrer Art, schnell auf jeder Plattform, auf der die App läuft, und sie prüft ihre eigene Ausgabe: Jede verschlüsselte Nachricht trägt ein 16-Byte-Tag, und jede Änderung an den verschlüsselten Bytes oder an den damit verbundenen Zusatzdaten (den Associated Data) lässt die Entschlüsselung fehlschlagen. Der 256-Bit-Schlüssel lässt einen großen Spielraum, auch gegenüber einem Quantencomputer, der Grovers Suche ausführt, den besten bekannten Quantenangriff auf Chiffren wie AES.

AES-GCM hat zwei bekannte Schwachpunkte, und v3 schließt beide durch seinen Aufbau:

- **Eine wiederholte Nonce ist fatal.** Eine Nonce ist eine „nur einmal verwendete Zahl“ (number used once): ein Wert, der sich unter demselben Schlüssel nie wiederholen darf. In v3 verschlüsselt jeder Schlüssel, der eine feste Nonce verwendet, genau eine Nachricht (jedes Schlüsselfach, die Metadaten und den Trailer); der Identitäts-Blob verwendet bei jedem Verpacken eine neue zufällige Nonce und ein neues Salt; der Kontaktspeicher verwendet bei jedem Speichern unter einem langlebigen Schlüssel eine neue zufällige 96-Bit-Nonce, wobei die Wahrscheinlichkeit einer Wiederholung bei der Zahl von Speichervorgängen, die eine Person ausführt, vernachlässigbar ist; und der Chunk-Schlüssel verwendet einen 64-Bit-Zähler, der sich weigert überzulaufen (Abschnitt 4.6).
- **AES-GCM legt sich nicht auf seinen Schlüssel fest.** Ein Geheimtext lässt sich so bauen, dass er sich unter zwei verschiedenen Schlüsseln entschlüsseln lässt. v3 speichert im Header, innerhalb des signierten Teils, ein Commitment auf den Schlüssel der Datei, und die Lesefunktion prüft es, bevor sie irgendetwas Entschlüsseltem vertraut (Abschnitt 4.5).

### 3.2 X25519 + ML-KEM-1024 (und ML-KEM-768)

Die Kopie des Dateischlüssels für jeden Empfänger ist durch zwei Schlüsselaustausche zugleich geschützt: X25519 (Diffie-Hellman auf elliptischen Kurven, gut erforscht und weit verbreitet) und ML-KEM (der gitterbasierte Mechanismus zur Schlüsselkapselung, den das NIST in FIPS 203 standardisiert hat). Die beiden gemeinsamen Geheimnisse werden so kombiniert, dass das Ergebnis geheim bleiben soll, solange eines der beiden sicher bleibt (Abschnitt 4.4). X25519 schützt vor einem später gefundenen Fehler in einem jungen Post-Quanten-Algorithmus; ML-KEM schützt vor einem künftigen Quantencomputer, der X25519 brechen kann. Seit v3 gilt das, weil das Brechen des X25519-Schlüssels einer Identität nur diesen Schlüssel liefert, der über HKDF aus dem Seed gebildet wird, nicht den Seed selbst. Es gilt nicht für eine Identität, deren DID aus der Zeit vor v3 geteilt wurde, und nicht für Engine-1-Dateien, deren Header diese alte DID nennt: Dort könnte ein Quantencomputer den Seed zurückgewinnen und mit ihm die ML-KEM-Schlüssel (Abschnitt 8, „Eine vor der Veröffentlichung gefundene und behobene Schwachstelle“).

v3 verwendet für jede Identität **ML-KEM-1024** (NIST-Sicherheitskategorie 5, die Stufe, die in der CNSA-2.0-Suite der US-amerikanischen NSA genannt wird). **ML-KEM-768** (Kategorie 3) bleibt nur für einen Fall in Gebrauch: das Senden an einen Kontakt, den die App nur von einer alten (v1-)Karte kennt und dessen ML-KEM-1024-Schlüssel sie nicht hat. Der ML-KEM-768-Schlüssel dieses Kontakts stammt aus seiner DID. Wenn der Kontakt eine v2-Karte teilt, ersetzt „Kontaktkarte aktualisieren“ den alten Kontakt durch sie, wobei der Name des Kontakts erhalten bleibt, und Dateien an diesen Kontakt verwenden dann ML-KEM-1024. Wird die Karte stattdessen mit „Kontakt hinzufügen“ als separater Kontakt hinzugefügt, bleibt der alte Kontakt bestehen, markiert mit „Alte Karte: Bitten Sie um eine neue“, und Dateien an ihn verwenden weiterhin diese Art von Fach, bis er entfernt wird. Ein solches Fach hat eine eigene Einschränkung: Es ist an den X25519-Schlüssel in der alten DID des Kontakts versiegelt, also an den direkt verwendeten Seed dieses Kontakts (Abschnitt 8, „Eine vor der Veröffentlichung gefundene und behobene Schwachstelle“). Ein ausreichend großer Quantencomputer oder ein klassischer Bruch von Curve25519 könnte den Seed dieses Kontakts aus der alten DID zurückgewinnen und das Fach öffnen. Für dieses Fach bietet das hybride Verfahren gegen einen solchen Angreifer also keinen Schutz, selbst wenn der Absender v3 verwendet. Den Kontakt mit seiner neuen Karte zu aktualisieren, beseitigt das nicht: Seine alte DID stand auf der alten Karte, sodass sein Seed und mit ihm seine neuen Schlüssel offengelegt bleiben. Nur wenn der Kontakt eine neue Identität erstellt (neue Wiederherstellungswörter) und deren Karte teilt, ist das für spätere Dateien beseitigt.

### 3.3 Ed25519 + ML-DSA-87

Jede v3-Datei und jede v2-Kontaktkarte trägt zwei Signaturen über dieselbe Nachricht: Ed25519 (RFC 8032) und ML-DSA-87 (FIPS 204, NIST-Kategorie 5, die CNSA-2.0-Stufe). ML-DSA-87 wird als reines ML-DSA verwendet (die externe Schnittstelle von FIPS 204 mit einem Kontext-String), nicht als HashML-DSA. Beide müssen gültig sein; schlägt eine fehl, wird die Datei oder Karte abgelehnt. Ein Fälscher muss deshalb sowohl ein klassisches als auch ein Post-Quanten-Verfahren brechen, mit derselben Einschränkung: Bei einer Identität, deren DID aus der Zeit vor v3 geteilt wurde, hat ein Quantencomputer, der den Seed zurückgewinnt, auch beide Signierschlüssel (Abschnitt 8).

- Ed25519-Signaturen werden im strikten Modus geprüft, der Signaturen in nicht standardgemäßer Form und öffentliche Schlüssel kleiner Ordnung ablehnt (schwache Schlüssel, mit denen eine Signatur für mehr als eine Nachricht gültig sein kann).
- ML-DSA-87 signiert und prüft mit einem eigenen Kontext-String für jede Verwendung (`doughnut-forge v3 package`, `doughnut-forge card v2`), sodass eine für einen Zweck erstellte Signatur nicht für einen anderen wiederverwendet werden kann.

### 3.4 Hedged ML-DSA-Signieren

ML-DSA kann deterministisch signieren oder „hedged“, wobei in jede Signatur 32 neue Zufallsbytes eingemischt werden. v3 signiert immer hedged, mit Zufallsbytes aus der einen Zufallsquelle der App (Abschnitt 10), nie aus dem eigenen Generator einer Bibliothek. Hedged-Signieren ist die Voreinstellung von FIPS 204 und erschwert Fehler- und Seitenkanalangriffe auf das Signieren. Ed25519-Signieren ist deterministisch, wie RFC 8032 es festlegt.

### 3.5 Argon2id

Das Passwort, das die Identität schützt, wird mit Argon2id (RFC 9106) gestreckt, der empfohlenen Variante von Argon2, der speicherintensiven Funktion, die die Password Hashing Competition gewonnen hat. Speicherintensiv bedeutet, dass jeder Rateversuch für ein Passwort einen großen Speicherblock braucht, was begrenzt, wie viel schneller spezialisierte Hardware raten kann. Neue Identitäten und jede Identität nach ihrem ersten Entsperren in 3.0.0 verwenden **256 MiB Speicher, 3 Durchläufe und 1 Spur**, mit einem neuen 16-Byte-Salt (einem Zufallswert, der den Schlüssel jeder gespeicherten Identität verschieden macht, selbst bei gleichem Passwort) und einer 32-Byte-Ausgabe (Abschnitt 5). Die Einstellung wurde zugunsten der Stärke statt der Geschwindigkeit gewählt und auf dem Mac, dem Android-Emulator, einem Pixel 6a und dem iOS Simulator gemessen (Abschnitt 9.6).

### 3.6 SHA-256, SHA-512 und HKDF

Eine Hashfunktion macht aus jeder Eingabe einen kurzen Fingerabdruck fester Länge; ändert sich auch nur ein Byte der Eingabe, ändert sich der Fingerabdruck vollständig.

- **HKDF-SHA256** macht aus einem Geheimnis mehrere unabhängige Schlüssel, jeder an sein eigenes Label gebunden. v3 verwendet es für die neuen Identitätsschlüssel, die Unterschlüssel der Datei, das Commitment und den Verpackungsschlüssel jedes Fachs.
- **SHA-512** hasht den ganzen Header (`H_hdr`) und den Strom verschlüsselter Chunks (das Transkript `T`), die von den Signaturen abgedeckt werden. Seine 64-Byte-Ausgabe lässt einen großen Spielraum gegen Kollisionen.
- **SHA-256** hasht den öffentlichen ML-KEM-Schlüssel und den Geheimtext des Empfängers innerhalb der Fachbindung und bildet Kontaktcodes.

### 3.7 Eine Anmerkung zu den Bibliotheken

Der Post-Quanten-Code stammt aus den RustCrypto-Bibliotheken `ml-kem` und `ml-dsa`. Beide sind jung: Keine hat Version 1.0 erreicht (`ml-kem` 0.3.x, `ml-dsa` 0.1.x). Deshalb werden beide auf jeder Testplattform mit den eigenen Testdaten des NIST und mit einer zweiten, unabhängigen Implementierung (libcrux) abgeglichen (Abschnitt 11). libcrux wird nur in Tests verwendet und ist nie in der ausgelieferten App enthalten.

<details class="checked">
<summary>Wie das geprüft wird</summary>

ML-KEM-768, ML-KEM-1024 und ML-DSA-87 werden mit den veröffentlichten Testdaten des NIST geprüft: Schlüsselerzeugung, Kapselung und Entkapselung, Signieren und Signaturprüfung müssen alle genau die Antworten des NIST ergeben. Sie werden außerdem mit libcrux abgeglichen, einer zweiten, unabhängigen Implementierung: Für 3 feste und 200 neue zufällige Seeds müssen beide identische Schlüssel, Geheimtexte, gemeinsame Geheimnisse und Signaturen liefern, und jede muss die Ausgabe der anderen annehmen. Automatisierte Tests stellen sicher, dass eine Ed25519-Signatur mit einem schwachen öffentlichen Schlüssel (kleiner Ordnung), die eine einfache Prüfung für jede Nachricht annehmen würde, abgelehnt wird, dass eine ML-DSA-87-Signatur ohne ihren Kontext-String abgelehnt wird und dass zwei Signaturen derselben Nachricht sich unterscheiden (weil hedged signiert wird) und dennoch beide gültig sind.

</details>

---

## 4. Das v3-Dateiformat

**Kurz gesagt.** Eine v3-Datei hat vier Teile: einen kurzen Anfang, einen Header mit den verschlossenen Kopien des Dateischlüssels, den verschlüsselten Inhalt in Stücken und einen Abschlussblock mit den Signaturen. Jeder Teil ist mit jedem anderen Teil verbunden, sodass ein Stück nicht geändert, verschoben, entfernt oder aus einer anderen Datei übernommen werden kann, ohne dass die Datei abgelehnt wird. Der Header ist aufgefüllt, sodass er nur einen groben Bereich dafür zeigt, für wie viele Personen die Datei bestimmt ist und wie lang ihr Name ist. Eine Ausnahme: Die Zahl der nur über eine alte Karte bekannten Empfänger ist genau sichtbar (Abschnitt 4.3).

Eine v3-Datei (unten Paket genannt) ist eine Datei oder, bei einer Notiz, dieselben Bytes als Text: Standard-Base64 mit Padding (RFC 4648), in einer eigenen Zeile zwischen `-----BEGIN FORGE ENCLAVE-----` und `-----END FORGE ENCLAVE-----`. Die Nutzlast darin sind die rohen Bytes der Datei, ein als tar-Archiv gepackter Ordner oder der UTF-8-Text einer Notiz (Abschnitt 4.6). Sie behält die Magic `VLT2` (die vier Bytes, die den Dateityp kennzeichnen) und die Endung `.vlt2`, sodass die Dateizuordnungen auf jeder Plattform bleiben, wie sie sind, und nennt in ihrer Präambel „Engine 3“.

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

Ganzzahlen sind Little-Endian, sofern nicht als BE (Big-Endian) gekennzeichnet. `||` bedeutet aneinandergefügt.

### 4.1 Teil A: Präambel (12 Bytes)

| Offset | Größe | Feld | Wert |
|---|---|---|---|
| 0 | 4 | magic | `VLT2` |
| 4 | 2 | engine | 3 |
| 6 | 2 | suite | 1 |
| 8 | 4 | header_len | Länge von Teil B, höchstens 10 MiB |

**Suite 1** ist: Schlüsselfächer X25519 + ML-KEM-1024 (kind 2) oder X25519 + ML-KEM-768 (kind 1), AES-256-GCM, HKDF-SHA256, ein SHA-512-Header-Hash und -Transkript sowie Ed25519- + ML-DSA-87-Signaturen. Die Lesefunktion akzeptiert nur Suites, die sie kennt (heute suite 1), und meldet jede andere als „Mit neuerer Version erstellt“, bevor sie irgendeinen Schlüssel ausprobiert. Eine spätere Suite (zum Beispiel ein Ersatz-Schlüsselaustausch) kann ohne neue Engine-Version hinzukommen.

### 4.2 Teil B: Header

| Größe | Feld | Anmerkungen |
|---|---|---|
| 32 | file_salt | neu und zufällig; das Salt für jedes HKDF unten |
| 2 | slot_count | eine aufgefüllte Anzahl (Abschnitt 4.3), 4 bis 1.024 |
| slot_count × 1.169 oder 1.649 | slots | gemischt; siehe 4.4 |
| 32 | commitment | HKDF(Paketschlüssel, file_salt, `doughnut-forge v3 commit`) |
| 4 | meta_len | Länge von meta_ct (aufgefüllte Metadaten + 16-Byte-Tag) |
| meta_len | meta_ct | AES-256-GCM(K_meta, Nonce aus 12 Null-Bytes, aufgefüllte Metadaten): Geheimtext \|\| 16-Byte-Tag |

Die Metadaten werden mit dem ganzen Teil A und Teil B bis einschließlich des Commitments als Associated Data versiegelt, sodass ein geändertes Salt, Fach, eine geänderte Anzahl oder ein geändertes Commitment dazu führt, dass sie sich nicht öffnen lassen.

Die Metadaten selbst sind ein kleines UTF-8-JSON-Objekt mit diesen Feldern:

| Feld | Wert |
|---|---|
| `real_name` | der ursprüngliche Name (String) |
| `original_extension` | seine Endung (String) oder `null` |
| `mime_type` | ein fester Medientyp (String): `application/octet-stream` für eine Datei, `application/x-tar` für einen Ordner, `text/plain` für eine Notiz |
| `lucide_icon` | ein Symbolname (String) |
| `payload_type` | `"text"` (Notiz), `"file"` oder `"directory"` (Ordner) |

Die Lesefunktion verlangt diese Felder (`original_extension` darf `null` sein oder fehlen) und ignoriert alle anderen; Reihenfolge der Schlüssel und Leerraum spielen keine Rolle. Es gibt keine gespeicherte ID: Die Fortschritts-ID, die die App während der Arbeit verwendet, ist ein separater Zufallswert, der nur im Arbeitsspeicher gehalten wird.

### 4.3 Auffüllen: Anzahl der Fächer und Metadaten

Ohne Auffüllen würde der Header zeigen, wie viele Personen ein Paket öffnen können und ungefähr wie lang der Name der Datei ist. v3 verbirgt beides hinter festen Stufen.

**Anzahl der Fächer.** Die Zahl der Fächer wird auf 4, 8, 16, 32 oder 64 aufgerundet, danach auf das nächste Vielfache von 64, höchstens 1.024. Die zusätzlichen Fächer sind Dummys: kind-2-Fächer, die vom selben Code an ein Wegwerf-Schlüsselpaar aus ML-KEM-1024 und X25519 versiegelt werden, das aus neuem Zufall gebildet wird, und die jeweils 32 Zufallsbytes verpacken. Sie sind so groß wie echte kind-2-Fächer und sollen wie diese aussehen. Die Schreibfunktion mischt die Fächer, echte und Dummys, dann mit einem Fisher-Yates-Mischverfahren, das Ziehungen verwirft, die es verzerren würden, sodass jede Reihenfolge gleich wahrscheinlich ist und die Position eines Fachs nichts verrät. Die Lesefunktion probiert die Fächer der Reihe nach, bis sich eines öffnet; ein Dummy öffnet sich nie. Die Lesefunktion lehnt eine Fächeranzahl ab, die keine der aufgefüllten Anzahlen ist.

**Metadaten.** Auf das Metadaten-JSON folgen ein 0x80-Byte und Null-Bytes, bis zur kleinsten von 512, 1.024, 2.048, ... Bytes, in die es passt (höchstens 8 MiB). Die Lesefunktion lehnt jedes andere Padding ab.

Was das Auffüllen nicht verbirgt: Das Byte für die Art des Fachs (kind) steht im Klartext, und die Dummys sind immer kind 2, sodass die Zahl der kind-1-Fächer genau zeigt, wie viele Empfänger nur über eine alte Karte bekannt sind (nicht welche). Siehe Abschnitt 8.3.

### 4.4 Schlüsselfächer

Jeder Empfänger und der Absender bekommt ein Fach, das den Paketschlüssel (auch DEK genannt, Data Encryption Key, Datenschlüssel: 32 Zufallsbytes) für ihn verpackt enthält. Eine Person, die zweimal aufgeführt ist, bekommt ein Fach.

| Größe | Feld |
|---|---|
| 1 | kind: 1 = X25519 + ML-KEM-768; 2 = X25519 + ML-KEM-1024 |
| 32 | ephemerer öffentlicher X25519-Schlüssel (neu für jedes Fach) |
| 1.088 (kind 1) oder 1.568 (kind 2) | ML-KEM-Geheimtext |
| 48 | verpackter Paketschlüssel: 32 Bytes + 16-Byte-Tag |

Ein Fach ist 1.169 Bytes (kind 1) oder 1.649 Bytes (kind 2) groß. Das eigene Fach des Absenders ist immer kind 2. Kind 1 wird nur für einen Kontakt verwendet, den die App nur von einer alten (v1-)Karte kennt, und ist an die X25519- und ML-KEM-768-Schlüssel in der alten DID dieses Kontakts versiegelt; gegen einen Quantencomputer oder einen klassischen Bruch von Curve25519 durch jemanden, der diese alte DID hat, bietet es keinen Schutz (Abschnitt 3.2). „Ephemer“ bedeutet für diese eine Verwendung neu erzeugt und danach weggeworfen.

**Der Kombinierer.** Für jedes Fach:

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

`kind` ist ein einzelnes Byte, sowohl in info als auch in den AAD. `"VLT2" || engine || suite` in den AAD sind dieselben 8 Bytes, mit denen die Präambel beginnt (Abschnitt 4.1).

- Der Aufbau ist an X-Wing und den generischen Hybrid-Kombinierer der IETF angelehnt, ohne einer von beiden zu sein (sein eigener Kombinierer ist HKDF-SHA256, daher lassen sich deren Beweise nicht direkt übertragen): Der Verpackungsschlüssel hängt von beiden gemeinsamen Geheimnissen ab und ist an beide öffentlichen X25519-Schlüssel, den öffentlichen ML-KEM-Schlüssel und dessen Geheimtext gebunden, sodass er geheim bleiben soll, wenn entweder X25519 oder ML-KEM sicher bleibt.
- Ein X25519-Ergebnis aus lauter Nullen (niedrige Ordnung) wird abgelehnt, beim Versiegeln und beim Öffnen.
- Der öffentliche ML-KEM-Schlüssel des Empfängers muss die Eingabeprüfung von FIPS 203 bestehen, bevor irgendetwas an ihn versiegelt wird.
- Eine feste Null-Nonce ist hier sicher, weil jeder Verpackungsschlüssel genau eine Nachricht verschlüsselt.
- Das Datei-Salt im HKDF und in den Associated Data bindet das Fach an dieses Paket: Ein in ein anderes Paket kopiertes Fach öffnet sich nicht.

### 4.5 Paketschlüssel und das Schlüssel-Commitment

Der Paketschlüssel selbst verschlüsselt nie etwas. Vier Werte werden aus ihm gebildet, jeder mit HKDF-SHA256 (salt = file_salt, Eingabe = der Paketschlüssel) und einem eigenen Label:

| Label | Größe | Verwendung |
|---|---|---|
| `doughnut-forge v3 commit` | 32 | das Schlüssel-Commitment, im Header gespeichert |
| `doughnut-forge v3 meta` | 32 | K_meta: versiegelt die Metadaten (eine Nachricht, Null-Nonce) |
| `doughnut-forge v3 chunk` | 32 | K_chunk: versiegelt jeden Chunk (Zähler-Nonces) |
| `doughnut-forge v3 trailer` | 32 | K_trailer: versiegelt den Signiererblock (eine Nachricht, Null-Nonce) |

**Warum ein Commitment.** Ein Absender könnte sonst ein Paket bauen, dessen Fächer verschiedenen Empfängern verschiedene Paketschlüssel geben, sodass jeder unter denselben Signaturen einen anderen Inhalt sieht. Die Lesefunktion vergleicht das gespeicherte Commitment mit dem, das sie aus dem geöffneten Schlüssel berechnet, in konstanter Zeit (sie braucht gleich lange, egal wie die Bytes lauten, sodass die Zeitmessung nichts verrät), bevor sie irgendetwas anderes öffnet; bei einer Abweichung wird das Paket abgelehnt. Das Commitment liegt im gehashten und signierten Header.

Abgesehen von den verschlossenen Kopien des Paketschlüssels in den Schlüsselfächern ist das Commitment der einzige Wert im Header, der direkt aus dem Paketschlüssel berechnet wird. Es kann gefahrlos gespeichert werden: HKDF ist eine Einwegfunktion, sein Label hält es von jedem anderen aus demselben Paketschlüssel gebildeten Schlüssel getrennt, und der Paketschlüssel ist für jedes Paket neu. Ein Test stellt sicher, dass die gespeicherten Bytes keine 8-Byte-Folge mit dem Paketschlüssel oder einem der drei daraus gebildeten Unterschlüssel teilen (Abschnitt 11.6).

### 4.6 Teil C: Chunks

Die Nutzlast sind die rohen Bytes einer Datei; ein als tar-Archiv (GNU-Format) gepackter Ordner mit dem relativen Pfad, der Größe, dem Zeitpunkt der letzten Änderung und den Berechtigungen jeder Datei, und auf Mac, iPhone, iPad und Android mit deren numerischen Benutzer- und Gruppen-IDs (null unter Windows); oder der UTF-8-Text einer Notiz. Sie wird mit Zstandard komprimiert (die Lesefunktion akzeptiert jeden gültigen Zstandard-Strom; die Schreibfunktion verwendet Stufe −3, mit mehreren Threads) und dann in Chunks (Stücke) von höchstens 1 MiB geteilt. Die Komprimierung kommt vor der Verschlüsselung, weil verschlüsselte Daten zufällig aussehen und sich danach nicht mehr komprimieren lassen; was das für die Größe bedeutet, die ein Beobachter sieht, steht im Hinweis zu Metadaten in Abschnitt 8.2.

| Größe | Feld |
|---|---|
| 1 | flag: 0x01 = weitere folgen, 0x02 = letzter |
| 4 | len: Länge des Geheimtexts, höchstens 1 MiB |
| len | Geheimtext |
| 16 | GCM-Tag |

```
H_hdr   = SHA-512(Part A || Part B)
nonce_i = 4 zero bytes || i (u64 BE)
AAD_i   = H_hdr || i (u64 BE) || flag || len (u32, as on the wire)
T       = SHA-512 over every chunk's bytes (flag || len || ciphertext || tag), in order
```

`i` zählt ab 0. `chunk_count` (Abschnitt 4.7) ist die Zahl der Chunks, einschließlich des letzten. Die Schreibfunktion füllt jeden Chunk außer dem letzten mit genau 1 MiB komprimierter Daten; der letzte enthält den Rest und darf leer sein (wenn die komprimierten Daten ein genaues Vielfaches von 1 MiB sind). Die Lesefunktion akzeptiert jede Länge bis 1 MiB.

- Chunk-Index, Abschluss-Flag und Länge sind alle in der Prüfung jedes Chunks enthalten, und jeder Chunk ist an genau diesen Header gebunden. Ein umsortierter Chunk, ein fälschlich als letzter gekennzeichneter Chunk, eine geänderte Länge oder ein aus einem anderen Paket verschobener Chunk lässt sich nicht öffnen.
- Der Index ist ein 64-Bit-Zähler mit Überlaufprüfung beim Hochzählen: Er weigert sich überzulaufen, statt eine Nonce wiederzuverwenden.
- Der letzte Chunk trägt immer das Abschluss-Flag (er darf leer sein). Die Lesefunktion lehnt ab: jeden anderen Flag-Wert, einen Chunk nach dem letzten, eine Länge über 1 MiB (bevor sie ihn liest) und ein Paket, das vor seinem letzten Chunk endet. Ein an einer beliebigen Chunk-Grenze abgeschnittenes Paket wird deshalb abgelehnt.

### 4.7 Teil D: Trailer und Signaturen (7.331 Bytes)

```
M        = "doughnut-forge v3 package" || 0x00 || H_hdr || T || chunk_count (u64 BE)
ed_sig   = Ed25519.Sign(sender's Ed25519 key, M)
dsa_sig  = ML-DSA-87.Sign(sender's ML-DSA-87 key, M, context "doughnut-forge v3 package", hedged)
block    = Ed25519 public key (32) || ML-DSA-87 public key (2,592)
           || ed_sig (64) || dsa_sig (4,627)                                  = 7,315 bytes
trailer  = AES-256-GCM(K_trailer, 12 zero bytes, block,
                       AAD = H_hdr || T || chunk_count (u64 BE))              = 7,331 bytes
```

- **Die Signaturen decken den Inhalt ab.** M enthält den Header-Hash (also jedes Fach, das Commitment und die versiegelten Metadaten), das Transkript jedes Chunks und die Zahl der Chunks. Jeder Empfänger kennt den Paketschlüssel, ein Empfänger könnte also die Chunks neu bauen; aber ohne die privaten Schlüssel des Absenders kann er keine Signaturen erzeugen, die gültig sind. (In Engine 2 deckte die Signatur nur den Header ab.)
- **Beide Signaturen müssen gültig sein.** Ed25519 wird im strikten Modus geprüft, ML-DSA-87 mit seinem Kontext.
- **Nur Empfänger sehen, wer signiert hat.** Der Signiererblock ist mit einem aus dem Paketschlüssel gebildeten Schlüssel versiegelt, sodass die öffentlichen Schlüssel des Absenders vor jedem verborgen sind, der das Paket nicht öffnen kann.
- **Auf den Trailer darf nichts folgen.** Jedes Byte danach führt zur Ablehnung des Pakets.

### 4.8 Die Reihenfolge der Prüfungen beim Lesen

<figure class="diagram">
<svg viewBox="0 0 900 586" role="img" aria-labelledby="reader-title">
<title id="reader-title">Die Reihenfolge, in der die App eine v3-Datei prüft, bevor sie etwas daraus behält</title>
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
<text x="200" y="37">1. Magic und Engine lesen</text>
<text x="200" y="95">2. Suite bekannt? Header höchstens 10 MiB?</text>
<text x="200" y="145">3. Header genau zerlegen: aufgefüllte Fächeranzahl, genaue Fachlängen,</text>
<text x="200" y="161">Metadaten enden bei header_len</text>
<text x="200" y="211">4. Fächer mit der Identität der Person probieren, bis eines aufgeht</text>
<text x="200" y="269">5. Schlüssel-Commitment prüfen, in konstanter Zeit</text>
<text x="200" y="327">6. Unterschlüssel bilden; Metadaten öffnen; ihr Padding prüfen</text>
<text x="200" y="385">7. Jeden Chunk in eine temporäre Ausgabe ohne endgültigen Namen öffnen</text>
<text x="200" y="435">8. Letzten Chunk und den 7.331-Byte-Trailer verlangen,</text>
<text x="200" y="451">danach das Dateiende</text>
<text x="200" y="501">9. Trailer öffnen; beide Signaturen müssen gültig sein</text>
<text x="200" y="559">10. Erst jetzt die Ausgabe benennen, dann die Absenderanzeige wählen</text>
<text x="10" y="62" font-size="12" fill="#64748b">unbekannte Suite</text>
<text x="20" y="87">Mit neuerer</text>
<text x="20" y="103">Version erstellt</text>
<text x="10" y="178" font-size="12" fill="#64748b">kein Fach geht auf</text>
<text x="20" y="203">Diese Datei konnte</text>
<text x="20" y="219">nicht geöffnet werden</text>
<text x="720" y="270" font-size="12" fill="#64748b">jeder Fehler</text>
<text x="730" y="302">Abgelehnt: temporäre</text>
<text x="730" y="320">Ausgabe gelöscht,</text>
<text x="730" y="338">nichts behalten</text>
</g></svg>
</figure>

1. Magic und Engine lesen; Engine 3 an die v3-Lesefunktion übergeben.
2. Prüfen, dass die Suite bekannt ist (sonst „Mit neuerer Version erstellt“) und dass header_len höchstens 10 MiB beträgt.
3. Den ganzen Header lesen und genau zerlegen: Die Fächeranzahl muss eine aufgefüllte Anzahl sein; die Art (kind) jedes Fachs muss 1 oder 2 sein und seine Länge genau stimmen; die versiegelten Metadaten müssen genau bei header_len enden.
4. Die Fächer der Reihe nach mit der Identität der Person probieren, zuerst mit ihrem v3-X25519-Schlüssel, dann mit ihrem Schlüssel von vor v3 (nur im Arbeitsspeicher), und beim ersten aufhören, das sich öffnet. Dieses Fach liefert den Paketschlüssel; öffnet sich keines, wird das Paket abgelehnt („Diese Datei konnte nicht geöffnet werden“).
5. Das Schlüssel-Commitment in konstanter Zeit prüfen. Bei einer Abweichung wird das Paket abgelehnt.
6. Die Unterschlüssel bilden. Die Metadaten mit ihren Associated Data öffnen; ihr Padding genau prüfen.
7. Die Chunks als Strom verarbeiten, bei jedem Flag, Länge und Tag prüfen, und zwar in eine **temporäre** Datei oder einen temporären Ordner namens `.forge-partial-…` im Zielordner auf Mac und Windows (auf dem Mac durch den Punkt am Anfang verborgen; im Windows Explorer während des Öffnens sichtbar) oder in den eigenen privaten Ordner der App auf iPhone, iPad und Android, den die App weder anzeigt noch benennt. Eine Notiz wird stattdessen im Arbeitsspeicher geöffnet.
8. Nach der Nutzlast alle verbleibenden Chunks lesen und prüfen; den letzten Chunk verlangen; den 7.331 Bytes langen Trailer lesen; das Dateiende verlangen.
9. Den Trailer öffnen und beide Signaturen prüfen.
10. Erst jetzt der Ausgabe ihren Namen geben (oder den Text der Notiz zurückgeben) und dann entscheiden, wie der Absender angezeigt wird (Abschnitt 7).

Jeder Fehler bei jedem Schritt entfernt die temporäre Ausgabe; nichts wird behalten. Eine bewusst gewählte Ausnahme ist ein Ordner, dessen Öffnen die Person mittendrin stoppt (Abschnitt 7.4). Wird die App auf Mac oder Windows während des Öffnens einer Datei normal beendet, wird die temporäre Ausgabe ebenfalls entfernt. Auf iPhone, iPad und Android beendet das Schließen der App über den App-Umschalter, oder wenn das System sie im Hintergrund beendet, die App sofort; die temporäre Ausgabe bleibt dann im eigenen privaten Ordner der App, bis die App das nächste Mal startet und ihn leert.

Wenn die App selbst auf Mac und Windows während des Öffnens angehalten wird (ein Absturz oder ein erzwungenes Beenden), kann eine temporäre Datei oder ein temporärer Ordner namens `.forge-partial-…` (auf dem Mac verborgen, unter Windows sichtbar) im Zielordner liegen bleiben, mit dem bereits entschlüsselten Teil, bevor die Signaturen geprüft wurden. Bevor die App die temporäre Ausgabe anlegt, speichert sie einen kleinen Vermerk darüber im eigenen Datenordner der App: den Zielordner, den temporären Namen, ob es eine Datei oder ein Ordner ist und, auf dem Mac, den Zugriff, den das System auf diesen Ordner gewährt hat. Der Vermerk enthält kein Geheimnis und nicht den Namen dessen, was geöffnet wird; kann er nicht gespeichert werden, wird nichts geöffnet. Wenn der Vorgang auf irgendeine Weise endet oder die App normal beendet wird, verschwindet der Vermerk zusammen mit der temporären Ausgabe. Beim nächsten Start entfernt die App im Hintergrund und ohne dass die Identität entsperrt sein muss jede temporäre Ausgabe, die ein früherer, bereits beendeter Lauf vermerkt hat, und danach ihren Vermerk; neue Vorgänge vermerken nur im Ordner ihres eigenen Laufs, sodass dies sie nie berührt. Sie entfernt nur, was ein Vermerk nennt, innerhalb des vermerkten Ordners, nie über eine Verknüpfung; ein Element `.forge-partial-…` ohne Vermerk (zum Beispiel eines, das eine ältere Version hinterlassen hat) bleibt unberührt. Ist der Ordner nicht erreichbar (ein entferntes Laufwerk, verweigerter Zugriff) oder lässt sich das Element nicht entfernen, wird der Vermerk behalten und bei jedem Start erneut versucht, und auf Mac und Windows erfährt die Person, in welchem Ordner das Element liegt, nach einem Entsperren, sobald das Aufräumen beim Start abgeschlossen ist, bei jedem Start, bis es entfernt ist; diese Meldung lässt sich nicht abschalten. Das Verschlüsseln vermerkt seine temporäre Ausgabe auf dieselbe Weise; diese Ausgabe enthält nur verschlüsselte Bytes, daher wird sie ohne Meldung entfernt oder beim nächsten Start erneut versucht und wird nie angezeigt. Auf iPhone, iPad und Android liegt die temporäre Ausgabe im eigenen privaten Ordner der App, den die App bei jedem Start leert.

Ein Paket kann sich auf ein Vielfaches seiner eigenen Größe entpacken, deshalb achtet das Öffnen auf das Gerät selbst, nicht auf das Paket. Während die App eine Datei schreibt, und vor jeder Datei in einem Ordner (mit ihrer vollen Größe gezählt, mindestens ein Datenträgerblock), prüft sie den freien Platz dort, wo sie schreibt; sie stoppt mit „Nicht genug Speicherplatz“, bevor weniger als 500 MiB oder 5 % des Volumes übrig bleiben würden, je nachdem, was kleiner ist, und entfernt alles, was sie für dieses Paket geschrieben hat. Eine Notiz wird im Arbeitsspeicher geöffnet: Im neuen Format werden ihr Trailer und beide Signaturen geprüft, bevor irgendetwas davon entpackt wird, und in jedem Format prüft die App den freien Arbeitsspeicher, während die entpackte Notiz wächst, und stoppt mit „Nicht genug Arbeitsspeicher“, bevor die Notiz und die auf dem Bildschirm gezeigte Kopie weniger als 256 MiB übrig lassen würden (auf iPhone und iPad gemessen am Speicher, den iOS der App zugesteht); der Speicher, aus dem die Notiz herausgewachsen ist, wird gelöscht. Der freie Platz wird spätestens nach 64 MiB geschriebener Daten erneut gelesen, sodass der Spielraum bis auf etwa diese Menge genau eingehalten wird, und er berücksichtigt keine andere App, die im selben Moment den Datenträger füllt; auf einem Gerät, das seinen freien Platz oder Speicher nicht melden kann, wird nichts abgelehnt. Diese Spielräume sind für jedes Paket gleich und hängen nur vom Gerät ab: Es gibt keine Grenze für die Größe einer Datei, eines Ordners oder einer Notiz, und jede Größe lässt sich auf einem Gerät öffnen, das Platz dafür hat.

<details class="checked">
<summary>Wie das geprüft wird</summary>

Automatisierte Tests prüfen den Aufbau eines Pakets Byte für Byte gegen diese Beschreibung und prüfen die Regeln zum Auffüllen, die Dummy-Fächer und das Mischen (bei 60.000 Mischvorgängen mit drei Elementen muss jede der sechs möglichen Reihenfolgen innerhalb einer engen Spanne gleich oft vorkommen). Zwei Pakete, die aus derselben Datei versiegelt wurden, dürfen nichts außer ihrem Aufbau gemeinsam haben.

Andere automatisierte Tests beschädigen Pakete absichtlich und verlangen, dass jedes beschädigte Paket abgelehnt und nichts behalten wird: Sie schneiden Pakete an jeder Chunk-Grenze, innerhalb eines Chunks, am Trailer und um ein Byte zu kurz ab; fügen nach dem Ende ein Byte an; probieren jeden anderen Wert des Flags jedes Chunks; ändern einzelne Bytes im Salt, in jedem Fach, im Commitment, in den Metadaten, in Länge, Inhalt und Tag jedes Chunks und im Trailer; sortieren Chunks um; verschieben einen Chunk oder ein Fach aus einem anderen Paket; geben eine unbekannte Suite und präparierte Längen an; und verwenden eine Fächeranzahl, die keine aufgefüllte Anzahl ist. Außerdem mischen sie einen zweiten Schlüssel ein (ein Paket, das so gebaut ist, dass verschiedene Fächer verschiedene Schlüssel liefern), lassen einen Empfänger den Inhalt unter den Signaturen des Absenders neu bauen und fälschen einen schwachen X25519-Schlüssel. Jedes solche Paket wird abgelehnt. Der Zähler, der sich weigert überzulaufen, und die Ablehnung eines überlangen Chunks, bevor er gelesen wird, haben jeweils eigene Tests, und ein Test liest den Code der App, um zu prüfen, dass das Commitment mit einer Bibliotheksfunktion in konstanter Zeit verglichen wird und nie mit einem gewöhnlichen Vergleich.

</details>

---

## 5. Schutz der Identität: Identitäts-Blob v2

**Kurz gesagt.** Auf dem Gerät wird das Geheimnis der Identität nur verschlüsselt gespeichert, verschlossen unter einem Schlüssel, der aus dem Passwort der Person gebildet wird. v3 macht jeden Rateversuch für ein Passwort weit teurer und speichert diese Einstellungen mit der Identität, damit sie später wieder erhöht werden können. Bestehende Identitäten werden beim nächsten Entsperren aktualisiert, ohne zusätzlichen Schritt.

Die Identität wird in der Einstellungsdatei der App (`.forge-settings.dat`) als Blob gespeichert: der Seed, mit AES-256-GCM versiegelt unter einem Schlüssel, der aus dem Passwort der Person gebildet wird. Die DID und der Anzeigename liegen im Klartext daneben. Kein privater Schlüssel und kein Passwort wird im Klartext gespeichert.

### 5.1 Version 1 (jede frühere Version)

Argon2id, 19 MiB (19.456 KiB), 2 Durchläufe, 1 Spur; ein zufälliges 16-Byte-Salt; eine zufällige 12-Byte-Nonce; keine Associated Data. Die Einstellungen sind im Code festgelegt und nicht im Blob gespeichert, sodass sie nie erhöht werden konnten.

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

- Die Identität ist unter dem Schlüssel `master_identity` von `.forge-settings.dat` gespeichert, als JSON-Objekt mit `did`, dem Anzeigenamen (`alias`) und `vault` (dem Blob oben) nebeneinander. Die in den AAD gebundene DID ist dieser gespeicherte `did`-String, als UTF-8.
- `salt` sind die 16 Bytes in Standard-Base64 ohne Padding (die PHC-Form „B64“); Argon2 erhält die decodierten 16 Bytes. `nonce` und `ciphertext` sind JSON-Arrays aus Zahlen, eine pro Byte. Version 1 verwendet dieselben Feldformen, ohne `v` und `kdf`.

| Einstellung | Version 1 | Version 2 (neue Voreinstellung) |
|---|---|---|
| Speicher | 19 MiB | 256 MiB |
| Durchläufe | 2 | 3 |
| Spuren | 1 | 1 |
| Salt | 16 Bytes, zufällig | 16 Bytes, zufällig, bei jedem Verpacken neu |
| Gebunden an | nichts | Version, Argon2-Einstellungen, DID |

- **Die Einstellungen reisen mit dem Blob.** Die Lesefunktion verwendet immer die eigenen Einstellungen des Blobs, sodass die Voreinstellung für neue Blobs später ohne neue Version erhöht werden kann.
- **Grenzen.** Die Lesefunktion akzeptiert nur Argon2id-Version 0x13 (19, wie in `ver` gespeichert) mit 64 bis 512 MiB Speicher, 3 bis 10 Durchläufen und 1 bis 8 Spuren und prüft dies, bevor sie irgendeine Arbeit leistet. Eine präparierte Einstellungsdatei kann die Kosten weder unter 64 MiB und 3 Durchläufe senken (die niedrigere der beiden empfohlenen Einstellungen aus RFC 9106, die außerdem 4 Spuren nennt; die App verwendet 1) noch über 512 MiB und 10 Durchläufe anheben; am oberen Ende dieses Bereichs kann ein langsames Telefon oder eines mit wenig Speicher viele Sekunden brauchen oder zu wenig Speicher haben.
- **An seine Identität gebunden.** Die Associated Data binden den Blob an seine Version, seine Einstellungen und seine DID, sodass ein Blob weder zu einer anderen Identität verschoben noch in seinen Einstellungen gesenkt werden kann, ohne dass er sich nicht mehr öffnen lässt.
- **Neuere Versionen werden benannt.** Ein Blob mit einer höheren Version als 2 wird als mit einer neueren Version erstellt gemeldet; ein Blob ohne Version ist Version 1.

### 5.3 Aktualisierung beim nächsten Entsperren, ohne zusätzlichen Schritt

1. Die Person entsperrt wie gewohnt, mit dem Passwort oder, wo angeboten, mit Fingerabdruck, Gesicht, Face ID oder Touch ID (diese geben dasselbe Passwort aus dem geschützten Speicher der Plattform zurück; dieser Speicher wird nicht geändert).
2. Der Rust-Kern liest die gespeicherte Identität selbst aus der Einstellungsdatei; er ignoriert alles, was die Bildschirme senden.
3. Bei jedem Entsperren gleicht der Kern die gespeicherte DID mit dem Seed ab. Ist der Blob Version 1 oder ist die gespeicherte DID nicht die v3-DID des Seeds (ihre DID aus der Zeit vor v3, Abschnitt 2.3; oder eine DID, die der Seed nicht ergibt, wie in einer bearbeiteten oder beschädigten Datei), verpackt der Kern ihn erneut als Version 2, gebunden an die v3-DID des Seeds, mit neuem Salt und neuer Nonce, öffnet den neuen Blob im Arbeitsspeicher und stellt sicher, dass er denselben Seed ergibt (in konstanter Zeit). Die gespeicherte DID wird im selben Speichervorgang durch die v3-DID ersetzt; eine DID wird nie aus der Datei übernommen.
4. Erst dann wird der neue Blob gespeichert, durch ein atomares Ersetzen der Einstellungsdatei (die neue Datei ersetzt die alte vollständig, oder nichts ändert sich), unter der Sperre der Einstellungen, und nur wenn die gespeicherte Identität noch diejenige ist, die geöffnet wurde.
5. Schlägt etwas fehl, bleibt der gespeicherte Blob, wie er war, und das Entsperren gelingt trotzdem, mit der v3-DID auf dem Bildschirm; das nächste Entsperren versucht es erneut.

Das Erstellen einer Identität, ihr Wiederherstellen aus den Wiederherstellungswörtern und das Zurücksetzen des Passworts erzeugen einen Blob der Version 2, den der Kern selbst speichert; die Bildschirme senden nie eine Identität zum Speichern.

Die einmaligen Kosten sind zwei zusätzliche Argon2-Durchgänge beim ersten Entsperren.

### 5.4 Was das ändert und was nicht

- Ein Blob der Version 1 bleibt auf dem Gerät, bis die Identität in der neuen Version zum ersten Mal entsperrt wird.
- Auf Mac, iPhone und iPad ist die Einstellungsdatei so markiert, dass sie von Gerätesicherungen ausgenommen ist, und Android erlaubt keine App-Sicherung. Eine Kopie der Einstellungsdatei, die vor der Aktualisierung auf anderem Weg angefertigt wurde, enthält weiterhin den Blob der Version 1.
- Argon2id erhöht die Kosten jedes Rateversuchs; ein schwaches Passwort kann es nicht retten. Wer die Einstellungsdatei hat, kann Passwörter offline raten.

<details class="checked">
<summary>Wie das geprüft wird</summary>

Automatisierte Tests entsperren eine Identität der Version 1 und stellen sicher, dass sie als Version 2 gespeichert wird; lassen die Aktualisierung absichtlich fehlschlagen und stellen sicher, dass die Identität der Version 1 bleibt und das Entsperren trotzdem gelingt; stellen sicher, dass das Speichern ein atomares Ersetzen ist; und ändern die gespeicherte Identität zwischen dem Entsperren und dem Speichern und stellen sicher, dass nichts überschrieben wird. Einstellungsdateien mit Argon2-Einstellungen unter der Untergrenze oder über der Obergrenze werden abgelehnt, bevor irgendeine Arbeit geleistet wird, und ein Blob mit gesenkten Einstellungen öffnet sich nicht. Jedes Verpacken zieht ein neues Salt und eine neue Nonce. Die Einstellungen der Version 1 sind festgeschrieben, und eine eingefrorene Identität der Version 1 aus einer veröffentlichten Version lässt sich weiterhin entsperren. Auf Mac, iPhone und iPad stellen Tests sicher, dass die Einstellungsdatei nach dem ersten Speichern, nach dem Zurücksetzen eines Passworts und nach dem Löschen als von Sicherungen ausgenommen markiert ist. Weitere Tests speichern eine Identität der Version 1 unter einer DID, die ihr Seed nicht ergibt, und stellen sicher, dass das Entsperren sie als Version 2 unter der eigenen DID des Seeds neu schreibt, dass eine Identität der Version 2, die bereits unter ihrer eigenen DID liegt, unverändert bleibt und dass sich eine Identität der Version 2, die unter einer anderen DID gespeichert ist, nicht entsperren lässt.

</details>

---

## 6. Kontaktkarten und Kontaktcodes

**Kurz gesagt.** Eine Kontaktkarte ist eine kleine Datei, die eine Person teilt, damit andere ihr Dateien senden können. Die neue Karte trägt die neuen Post-Quanten-Schlüssel und ist zweimal signiert. Der Kontaktcode, 16 Zeichen zum Vergleichen persönlich oder bei einem Anruf, deckt jetzt neben der Identität auch die Signierschlüssel der Person ab, daher ändert sich der Code aller einmal.

Eine Kontaktkarte ist eine kleine Datei (`.vltc2`). Sie ist signiert, aber nicht verschlüsselt: Sie enthält nur einen Anzeigenamen und öffentliche Schlüssel. Eine v1-Karte nennt die App eine alte Karte, eine v2-Karte eine neue Karte.

### 6.1 Karte v1 und Kontaktcode v1 (frühere Versionen)

```
"VLTC" || 0x01 || name length (u16 BE) || name || DID length (u16 BE) || DID
       || Ed25519 public key (32) || Ed25519 signature (64)
```

Die Signatur deckt jedes Byte davor ab, ohne Label, und wird mit der einfachen Ed25519-Prüfung (nicht der strikten) geprüft.

Kontaktcode v1 ist `SHA-256("doughnut-forge contact-code v1" || DID)`, die ersten 10 Bytes (80 Bit), geschrieben als 16 Crockford-Base32-Zeichen in vier Gruppen zu vier (ohne I, L, O oder U, damit keine zwei Zeichen leicht zu verwechseln sind).

**Seine Grenze.** Code v1 deckt nur die DID ab, nicht den Signierschlüssel. Jemand könnte eine Karte mit der DID einer anderen Person und dem eigenen Signierschlüssel erstellen, und sie würde denselben Code zeigen. In v3 macht der Signierschlüssel einer v1-Karte niemanden zu einem genannten Absender (Abschnitt 7).

### 6.2 Karte v2

| Größe | Feld |
|---|---|
| 4 | `VLTC` |
| 1 | Version 0x02 |
| 2 | Suite (BE) = 1 |
| 2 + n | Namenslänge (BE) und UTF-8-Name |
| 2 + n | DID-Länge (BE) und DID |
| 32 | öffentlicher Ed25519-Schlüssel |
| 2.592 | öffentlicher ML-DSA-87-Schlüssel |
| 1.568 | öffentlicher ML-KEM-1024-Schlüssel |
| 64 | Ed25519-Signatur |
| 4.627 | ML-DSA-87-Signatur |

Eine v2-Karte ist etwa 10,6 KB groß.

- Beide Signaturen decken `"doughnut-forge contact card v2" || 0x00 ||` jedes Byte von der Magic bis zum Ende des ML-KEM-1024-Schlüssels ab. Ed25519 wird im strikten Modus geprüft; ML-DSA-87 verwendet den Kontext `doughnut-forge card v2` und Hedged-Signieren. Beide müssen gültig sein.
- Beim Lesen einer Karte wird abgelehnt: alles außer Version 2, suite 1; eine abgeschnittene Karte oder Bytes danach; das Fehlschlagen einer der beiden Signaturen; eine DID, die sich nicht auswerten lässt; ein ML-KEM-1024-Schlüssel, der die Eingabeprüfung von FIPS 203 nicht besteht.
- Der ML-KEM-1024-Schlüssel ist von den Signaturen abgedeckt: Ein geänderter Schlüssel lässt sie fehlschlagen.
- Die App erstellt eine v2-Karte nur für die eigene Identität der Person, signiert mit deren eigenen beiden Signierschlüsseln. Eine Karte, die sie für die DID einer anderen Person erstellt, bleibt v1.

**Was eine gültige v2-Karte zeigt.** Dass die Karte vollständig ist und mit den beiden Signierschlüsseln signiert wurde, die sie enthält. Sie zeigt nicht, wem die Karte gehört: Die DID deckt die Signierschlüssel nicht ab, daher kann auch eine Karte mit der DID einer Person und den Schlüsseln einer anderen gültig sein. Genau dafür ist der Kontaktcode da.

### 6.3 Kontaktcode v2

```
SHA-256("doughnut-forge contact-code v2" || DID length (u16 BE) || DID
        || Ed25519 public key || ML-DSA-87 public key)
first 10 bytes, as 16 Crockford base32 characters
```

Bei beiden Code-Versionen werden die ersten 80 Bit des Hashwerts als Big-Endian gelesen und in 16 Gruppen zu 5 Bit geteilt, die höchstwertige zuerst; jede Gruppe wählt ein Zeichen aus `0123456789ABCDEFGHJKMNPQRSTVWXYZ`. Der Code wird als vier Gruppen zu vier Zeichen angezeigt, durch Leerzeichen getrennt.

Code v2 deckt die DID und beide Signierschlüssel ab. Eine Karte mit der DID einer Person, aber den Schlüsseln einer anderen zeigt einen anderen Code. Eine andere Karte zu erstellen, die denselben Code zeigt, bedeutet, eine zweite Eingabe für ein auf 80 Bit gekürztes SHA-256 zu finden, für einen klassischen Computer etwa 2^80 Rechenschritte. Eine Quantensuche würde das auf etwa 2^40 senken, daher ist der Code vorerst eine Hilfe zum Vergleichen von Karten, kein starker Beweis gegenüber einem solchen Angreifer. Der ML-KEM-1024-Schlüssel ist nicht im Code enthalten; er ist durch die beiden Signaturen an die Karte gebunden, deren Schlüssel der Code abdeckt.

Der Code ist nur nützlich, wenn zwei Personen ihn über einen Weg vergleichen, dem sie vertrauen (persönlich oder bei einem Anruf, bei dem sie die Stimme des anderen kennen). Die App zeigt ihn an; vergleichen kann sie ihn nicht für sie.

### 6.4 In der App

- Beim Importieren einer v2-Karte wird sie wie oben beschrieben geprüft, und die neuen Schlüssel werden als optionale Felder im verschlüsselten Kontaktspeicher abgelegt; das Dateiformat des Kontaktspeichers ändert sich nicht.
- Der eigene Bildschirm „Identität“ der Person zeigt nur den v2-Code. Ein nur über eine alte Karte bekannter Kontakt zeigt seinen alten Code mit „Alte Karte: Bitten Sie um eine neue“.
- Eine neue Karte mit der DID eines Kontakts, deren Schlüssel sich von den für diesen Kontakt bereits gespeicherten Schlüsseln unterscheiden, wird abgelehnt, wie in früheren Versionen. Ein über eine neue Karte bekannter Kontakt wird nie auf eine alte Karte zurückgesetzt, egal auf welchem Weg eine Karte ankommt.
- Die 3.0.0-Karte eines Kontakts hat eine neue DID. Das Fenster „Kontaktkarte aktualisieren“, das sich über den Hinweis „Alte Karte: Bitten Sie um eine neue“ bei einem nur über eine alte Karte bekannten Kontakt öffnet, nimmt eine neue Karte an und ersetzt den Kontakt durch sie, wobei der Name des Kontakts und sein Platz in der Liste erhalten bleiben. Das Fenster kann nicht erkennen, wem die Karte gehört, daher zeigt es danach den Kontaktcode der neuen Karte mit den zwei Zeilen zum Vergleichen, wie beim Hinzufügen einer Karte. Hat die neue Karte die eigene DID des Kontakts, fügt das Fenster stattdessen die Schlüssel der Karte zum Kontakt hinzu und zeigt ihren Kontaktcode mit denselben zwei Zeilen. Eine alte Karte lehnt es mit „Alte Karte: Bitten Sie um eine neue“ ab. Wurde die neue Karte bereits als separater Kontakt hinzugefügt, sagt es: „Diese Karte ist bereits als eigener Kontakt in Ihren Kontakten. Entfernen Sie diesen Kontakt, um nur den neuen zu behalten.“ Eine neue Karte kann auch mit „Kontakt hinzufügen“ als separater Kontakt hinzugefügt werden.
- Das Fenster „Kontaktkarte teilen“ sagt: „Wer eine ältere Version von Doughnut Forge hat, muss die App aktualisieren, bevor diese Karte hinzugefügt werden kann.“
- v1-Karten lassen sich weiterhin genau wie bisher importieren.
- Wird eine neue Karte hinzugefügt, zeigt die Bestätigung den Namen und den Kontaktcode des Kontakts, bittet die Person, ihn mit dem Code auf dem eigenen Bildschirm „Identität“ des Kontakts zu vergleichen, und sagt, dass sie den Kontakt entfernen soll, wenn die Codes verschieden sind. Werden mehrere Karten auf einmal hinzugefügt, wird der Code jeder Karte gezeigt, bevor sie hinzugefügt werden. Eine alte Karte zeigt keinen Code. Das Hinzufügen wird nie blockiert.
- Jede Person teilt ihre Karte noch einmal, damit ihre Kontakte die neuen Schlüssel bekommen. Bis dahin zeigen ihre v3-Dateien „Der Absender ist nicht in Ihren Kontakten, oder seine Kontaktkarte ist veraltet.“ Das liegt daran, dass die alte Karte den Signierschlüssel aus der Zeit vor v3 enthält, den v3 nicht mehr verwendet; deshalb werden sie nicht genannt.

**Kontaktspeicher.** Die Kontakte jeder Identität liegen in einer Datei, `contacts-<16 hex characters>.vlts`, deren Name aus dem Schlüssel für den Dateinamen des Kontaktspeichers stammt (Abschnitt 2.2):

```
"VLTS" || version (u16 LE) = 1 || nonce (12 random bytes, fresh on every save)
       || AES-256-GCM(contact-store key, nonce, JSON list of contacts) with its 16-byte tag
AAD = "VLTS" || version (u16 LE)
```

Der Kontaktspeicher-Schlüssel ist der 32-Byte-HKDF-Schlüssel aus Abschnitt 2.2.

<details class="checked">
<summary>Wie das geprüft wird</summary>

Automatisierte Tests bauen Karten und ändern dann nacheinander jeden Schlüssel und jede Signatur, kürzen Karten, fügen Bytes nach dem Ende an, geben eine falsche Version oder Suite an, eine DID, die sich nicht auswerten lässt, und einen ML-KEM-Schlüssel, der die Eingabeprüfung des Standards nicht besteht; jede solche Karte wird abgelehnt. Andere Tests stellen sicher, dass beide Signaturen genau die hier beschriebene Nachricht mit ihrem Kontext abdecken, dass die Ed25519-Prüfung strikt ist und dass ML-DSA hedged signiert. Die Tests des Kontaktcodes prüfen sein Format (vier Gruppen zu vier, nur gut lesbare Zeichen), dass dieselbe Identität immer denselben Code ergibt, dass verschiedene Identitäten verschiedene Codes ergeben und dass sich Code v2 ändert, wenn sich einer der Signierschlüssel ändert. Eine eingefrorene v2-Karte wird mit Name, DID und Schlüsseln zurückgelesen, und eine eingefrorene v1-Karte aus einer veröffentlichten Version lässt sich weiterhin importieren.

</details>

---

## 7. Wer es gesendet hat: der Absender und seine Grenzen

**Kurz gesagt.** Die App nennt einen Kontakt nur dann als Absender, wenn die Datei mit den Schlüsseln auf der neuen Karte dieses Kontakts signiert ist. Andernfalls zeigt sie an, dass der Absender unbekannt ist, und Dateien in älteren Formaten zeigen immer einen unbekannten Absender. Der Name ist nur so zuverlässig wie die Karte: Vergleichen Sie den Kontaktcode.

### 7.1 Wer als Absender genannt werden kann

Nachdem ein v3-Paket jede Prüfung aus Abschnitt 4.8 bestanden hat, einschließlich beider Signaturen, entscheidet die App, wie der Absender angezeigt wird:

| Paket | Signierer | Angezeigt als | Was der Bildschirm sagt |
|---|---|---|---|
| v3 | beide Schlüssel sind die eigenen der Person | die Person | „Von Ihnen“ |
| v3 | der eigene Ed25519-Schlüssel der Person mit einem anderen ML-DSA-87-Schlüssel | unbekannter Absender | „Der Absender ist nicht in Ihren Kontakten, oder seine Kontaktkarte ist veraltet.“ und „Wenn Sie das nicht erwartet haben, fragen Sie bei der Person nach, die es gesendet hat, bevor Sie es öffnen oder verwenden.“ |
| v3 | beide Schlüssel stimmen mit den v2-Kartenschlüsseln eines Kontakts überein | als dieser Kontakt genannt | „Von“ und der Name des Kontakts |
| v3 | der Ed25519-Schlüssel eines nur über eine alte Karte bekannten Kontakts (in der Praxis nur eine Datei, die mit einem Test-Build von v3 vor der Behebung in Abschnitt 8 erstellt wurde, der mit dem Schlüssel aus der Zeit vor v3 signierte: Dateien aus 3.0.0 sind mit dem neuen Schlüssel signiert, den keine alte Karte enthält, und fallen daher unter die Zeile „jemand anderes“) | unbekannter Absender; nie genannt | „Absender wird nicht angezeigt“ und „Die Kontaktkarte des Absenders ist veraltet. Bitten Sie um die neue Karte, damit Dateien dieser Person ihren Namen zeigen können.“ |
| v3 | jemand anderes | unbekannter Absender | „Der Absender ist nicht in Ihren Kontakten, oder seine Kontaktkarte ist veraltet.“ und „Wenn Sie das nicht erwartet haben, fragen Sie bei der Person nach, die es gesendet hat, bevor Sie es öffnen oder verwenden.“ |
| Engine 1, Engine 2 | beliebig | unbekannter Absender | „Absender wird nicht angezeigt“ und „Diese Datei wurde mit einer älteren Version von Doughnut Forge erstellt und gibt daher nicht an, wer sie gesendet hat.“ |

Der Kern entscheidet über die Zeile und teilt sie dem Bildschirm mit; der Bildschirm sucht nur den Namen des Kontakts zu der DID heraus, die der Kern liefert, und zeigt „Absender wird nicht angezeigt“, wenn dieser Kontakt nicht mehr in der Liste ist. Die Anleitung auf iPhone, iPad und Android sagt dasselbe: Nur Dateien, die mit Doughnut Forge 3.0 oder später erstellt wurden, können zeigen, wer sie gesendet hat, und nur, wenn die Kontaktkarte des Absenders aktuell ist. Der Datei-Inspektor sagt, dass der Absender nur bei Dateien zu sehen ist, die mit Doughnut Forge 3.0 oder später erstellt wurden.

Nur v3 kann einen Absender nennen, und nur, wenn eine v2-Karte beide Signierschlüssel an einen Kontakt bindet.

### 7.2 Was „als Kontakt genannt“ bedeutet und was nicht

Es bedeutet: Dieses Paket, sein Header und jedes Byte seines Inhalts wurden mit den beiden Signierschlüsseln signiert, die auf der Karte standen, die die Person für diesen Kontakt importiert hat, und seitdem hat sich nichts geändert.

Es bedeutet nicht:

- **Dass die Karte dieser Person gehört.** Das ist nur so gut wie der Vergleich des Kontaktcodes der Karte mit dem auf dem eigenen Bildschirm „Identität“ der Person; die App zeigt den Code, wenn die Karte hinzugefügt oder aktualisiert wird, und in der Zeile des Kontakts (Abschnitt 6.4).
- **Dass das Gerät des Absenders nicht kompromittiert war.** Jeder mit dem Seed, den Wiederherstellungswörtern oder dem entsperrten Gerät des Absenders kann in dessen Namen signieren.
- **Wann es gesendet wurde.** v3-Pakete tragen kein signiertes Datum.
- **Dass der Absender es für diese Person bestimmt hat.** Die Signatur deckt das Paket als Ganzes ab, einschließlich aller seiner Fächer, nicht einen einzelnen Empfänger.

### 7.3 Was „unbekannter Absender“ bedeutet

Das Paket hat sich geöffnet und beide Signaturen sind gültig, aber die Signierschlüssel gehören weder der Person noch einem über eine v2-Karte bekannten Kontakt; oder das Paket ist in einem älteren Format, das seinen Absender nicht nennen kann; oder die Signaturen wurden nicht erreicht (Abschnitt 7.4). Ein Paket mit unbekanntem Absender wird mit einer Warnung angezeigt, nicht abgelehnt: Der Inhalt ist unversehrt, soweit die eigenen Prüfungen des Pakets reichen, aber nichts sagt, wer es erstellt hat.

In v3 kommt die Warnung am Ende des Öffnens, sobald die Signaturen geprüft sind, nicht am Anfang.

### 7.4 Ein mittendrin gestoppter Ordner

Wenn die Person das Öffnen eines großen Ordners mittendrin stoppt, werden die bereits fertigen Dateien behalten, der Rest des Pakets wird nicht gelesen, und Trailer und Signaturen werden nie geprüft. Der Absender wird dann als unbekannt angezeigt („Absender wird nicht angezeigt“), und der Bildschirm fügt hinzu: „Da das Entschlüsseln gestoppt wurde, konnte die App nicht prüfen, wer diesen Ordner gesendet hat.“

Die behaltenen Dateien haben die AES-GCM-Prüfungen ihrer Chunks bestanden, sie sind also genau das, was jemand mit dem Paketschlüssel geschrieben hat. Das könnte der Absender sein oder jeder andere Empfänger desselben Pakets. Nur bei einem vollständig geöffneten Paket werden die Signaturen geprüft.

(Das Stoppen beim *Verschlüsseln* eines Ordners ist etwas anderes: Das Paket ist fertig und signiert und enthält nur die Dateien, die vor dem Stopp fertig waren.)

### 7.5 Keine Abstreitbarkeit: Empfänger können anderen zeigen, wer signiert hat

v3-Signaturen sind gewöhnliche digitale Signaturen über das Paket. Ein Empfänger kann das Paket zusammen mit seinem Paketschlüssel oder dem geöffneten Trailer jedem anderen zeigen, und diese Person kann prüfen, dass die Schlüssel des Signierers genau diesen Header und Inhalt signiert haben. Die Signatur bleibt für jeden prüfbar, der das Paket oder den geöffneten Signiererblock hat; sie beweist, welche Schlüssel signiert haben, und verbindet sie mit einer Person nur so weit, wie die Kontaktkarte dieser Person das tut (Abschnitt 7.2). Das ist der Preis einer Signatur, die den Inhalt abdeckt; v3 nimmt ihn in Kauf, damit ein Empfänger nicht ändern kann, was ein Signierer gesagt hat. Wer Nachrichten braucht, die sich später abstreiten lassen, sollte sich dafür nicht auf Doughnut Forge verlassen.

Außenstehende, die das Paket nicht öffnen können, können nicht sehen, wer es signiert hat: Der Signiererblock ist verschlüsselt (Abschnitt 4.7).

<details class="checked">
<summary>Wie das geprüft wird</summary>

Automatisierte Tests prüfen jede Zeile der Tabelle in Abschnitt 7.1: das eigene Paket der Person; dass beide Schlüssel übereinstimmen müssen (ein übereinstimmender Schlüssel genügt nicht); einen nur über eine alte Karte bekannten Kontakt, der als unbekannt angezeigt wird, mit der Bitte um die neue Karte; einen Fremden, der als unbekannt angezeigt wird; und dass jedes ältere Format immer als unbekannt angezeigt wird. Ein weiterer Test lässt einen Empfänger den Inhalt eines Pakets unter den ursprünglichen Signaturen neu bauen, und das Paket wird abgelehnt. Ein mittendrin gestoppter Ordner behält seine fertigen Dateien und zeigt den Absender als unbekannt an. Ein Paket mit geändertem Trailer behält nichts. Weitere Tests prüfen, was der Kern den Bildschirmen für jede Zeile mitteilt (nur die Identität eines genannten Kontakts wird weitergegeben, und gar nichts bei einer Datei, die sich nicht geöffnet hat), und stellen sowohl das Desktop- als auch das Telefonfenster für jede Zeile dar, wobei sie die obigen Worte prüfen und dass kein Bildschirm behauptet, der Absender stehe fest.

</details>

---

## 8. Bedrohungsmodell

**Kurz gesagt.** Ein Bedrohungsmodell listet auf, wer angreifen könnte, was diese Angreifer tun könnten und was sie aufhält. v3 ist gegen Leute ausgelegt, die an Dateien gelangen, sie ändern oder sie jetzt aufzeichnen, um sie später mit einem Quantencomputer anzugreifen. Es kann kein Gerät schützen, das bereits kompromittiert ist, keine Dateien, sobald Empfänger sie haben, und nichts vor jemandem, der sowohl das Gerät als auch sein Passwort hat. Der Abschnitt beginnt mit einer Schwachstelle, die vor der Veröffentlichung gefunden und behoben wurde, und damit, was sie für früher erstellte Identitäten weiterhin bedeutet.

### Eine vor der Veröffentlichung gefundene und behobene Schwachstelle

**Der Fehler, in einfachen Worten.** In Doughnut Forge 2.0.0 und früher wurde der Seed selbst (das Geheimnis, das die 24 Wiederherstellungswörter aufschreiben) direkt als X25519-Schlüssel der Identität verwendet. Der zugehörige öffentliche Schlüssel ist Teil der DID der Identität, die auf jeder Kontaktkarte steht, die die Person teilt. Ein ausreichend großer Quantencomputer, falls je einer gebaut wird, könnte aus diesem einen öffentlichen Schlüssel auf eine kurze Liste möglicher Seeds zurückrechnen und erkennen, welcher der richtige ist. Aus dem Seed könnte er dann jeden Schlüssel der Identität rekonstruieren, die Post-Quanten-Schlüssel eingeschlossen: Er könnte jede an diese Identität versiegelte Datei öffnen und im Namen dieser Person signieren. Für Identitäten bot die Post-Quanten-Hälfte des Aufbaus deshalb keinen zusätzlichen Schutz gegen einen Quantencomputer.

**Das genaue Detail.** Vor v3 war das X25519-Geheimnis der 32-Byte-Seed selbst (die X25519-Bibliothek führt bei der Verwendung das Clamping durch), und sein öffentlicher Schlüssel, X25519(seed), ist der erste Schlüssel in jeder DID (Abschnitt 2.2). Shors Algorithmus auf einem Quantencomputer, oder jeder andere Weg, diskrete Logarithmen auf Curve25519 zu berechnen, liefert den geclampten Skalar, aber nur modulo der Gruppenordnung. Das Clamping überschreibt 5 Bit des Seeds (Bits 0, 1, 2, 254 und 255). Weil ein geclampter Skalar ein Vielfaches von 8 ist und zwischen 2^254 und 2^255 liegt, gibt es zu jedem Wert modulo der Gruppenordnung höchstens einen möglichen Skalar. Ein öffentlicher X25519-Schlüssel zeigt sein Vorzeichen nicht, sodass ein öffentlicher Schlüssel höchstens 64 Kandidaten-Seeds übrig lässt. Jeder Kandidat lässt sich günstig an öffentlichen Werten prüfen: am öffentlichen ML-KEM-768-Schlüssel in derselben DID, der über HKDF aus dem Seed gebildet wird, und an den Ed25519-, ML-DSA-87- und ML-KEM-1024-Schlüsseln auf einer v2-Karte. Der richtige Seed wird mit Sicherheit gefunden. Aus ihm folgen über ihre HKDF-Labels die privaten ML-KEM-768-, ML-KEM-1024- und ML-DSA-87-Schlüssel und der Kontaktspeicher-Schlüssel sowie der Ed25519-Schlüssel, der den Seed ebenfalls direkt als geheimen Schlüssel nach RFC 8032 verwendete. (Der öffentliche Ed25519-Schlüssel allein verriet den Seed nicht, weil der Signierskalar von Ed25519 aus SHA-512 des Seeds gebildet wird.) Dasselbe gilt für jeden, der einen klassischen Weg findet, diskrete Logarithmen auf Curve25519 zu berechnen.

**Wie er gefunden wurde.** Der Fehler wurde bei einem unabhängigen internen Review durch KI-Reviewer gefunden, die die Entwurfsarbeit nicht gesehen hatten, als sie dieses Papier mit dem Code der App abglichen, und er wurde von einem zweiten KI-Reviewer bestätigt, dem der erste Befund nicht mitgeteilt worden war. Ein externes Audit durch menschliche Kryptografen hat noch nicht stattgefunden.

**Die Behebung.** In v3 wird jeder Schlüssel über HKDF-SHA256 mit einem eigenen Label aus dem Seed gebildet, und der Seed wird nie direkt als Schlüssel für etwas Neues verwendet, nur im Arbeitsspeicher, um zu öffnen, was an den alten Schlüssel versiegelt wurde. Die beiden Schlüssel, die ihn direkt verwendeten, haben jetzt eigene Labels: `doughnut-forge v3 x25519 secret` für das X25519-Geheimnis und `doughnut-forge v3 ed25519 seed` für den geheimen Ed25519-Schlüssel, jeweils 32 Bytes aus HKDF-SHA256 ohne Salt (Abschnitt 2.2). Jeder öffentliche Schlüssel, den die App veröffentlicht, wird jetzt über HKDF aus dem Seed gebildet, sodass kein öffentlicher Wert den Seed verrät. Ein diskreter Logarithmus auf dem neuen öffentlichen X25519- oder Ed25519-Schlüssel liefert nur die HKDF-Ausgabe dieses Schlüssels; um von dort zum Seed zu gelangen, müsste man außerdem HKDF-SHA256 umkehren, daher gibt es keine Kandidaten-Seeds zu prüfen. Das Brechen von X25519 öffnet dann nur die X25519-Hälfte eines Schlüsselfachs, und die ML-KEM-Hälfte wird weiterhin gebraucht, wie es der hybride Aufbau vorsieht. Die Wiederherstellungswörter ändern sich nicht, daher legt niemand eine neue Sicherung an. DID und Kontaktcode jeder Identität ändern sich einmal (Abschnitt 2.3). Um an den alten Schlüssel versiegelte Dateien zu öffnen (Dateien von vor v3 und neue Dateien von Personen, die noch die alte Karte haben), bildet die App den alten X25519-Schlüssel weiterhin aus dem Seed, nur im Arbeitsspeicher, und veröffentlicht ihn nie.

**Wer betroffen ist.** Schlüssel, die von Doughnut Forge 2.0.0 und früheren Versionen veröffentlicht wurden, und von Testversionen von v3, die vor der Behebung erstellt wurden. v3 ist die erste Version, in der diese Schlüssel behoben sind. Alles, was unter den alten Schlüsseln veröffentlicht wurde, bleibt offengelegt. Überall, wo die alte DID einer Identität festgehalten wurde, könnte jemand mit einem ausreichend großen Quantencomputer künftig den Seed dieser Identität zurückgewinnen und mit ihm jeden Schlüssel, alt und neu. Die alte DID steht in Folgendem oder schützt es:

- in jeder vor der Behebung geteilten Kontaktkarte (v1-Karten und v2-Karten aus Testversionen) und in jeder DID, die angezeigt, kopiert oder per Bildschirmfoto festgehalten wurde;
- im Header jeder Datei im älteren Format (Engine 1), der die DID jedes Empfängers im Klartext nennt;
- in jeder Datei, die an einen Kontakt gesendet wurde, den die App nur von einer alten (v1-)Karte kennt, auch in Dateien, die mit v3 gesendet wurden: Ihr Schlüsselfach ist an den X25519-Schlüssel in der alten DID dieses Kontakts versiegelt und bleibt deshalb auf dieselbe Weise offengelegt; eine neue Karte derselben Identität ändert daran nichts, das tut nur eine neue Identität, die der Kontakt erstellt.

Bei einer solchen Identität würde das jede an sie versiegelte Datei öffnen, in jedem Format, einschließlich Dateien, die nach v3 an ihre neuen Schlüssel versiegelt wurden, und würde es dem Angreifer erlauben, im Namen dieser Person zu signieren. Die App kann eine DID, die hinausgegangen ist, nicht zurückrufen. Für diese Identitäten sind neue Wiederherstellungswörter (eine neue Identität, deren neue Karte erneut geteilt wird) die einzige Abhilfe. Mit v3 erstellte Identitäten und Identitäten, deren alte DID das Gerät nie verlassen hat, sind nicht betroffen.

### 8.1 Wogegen v3 schützen soll

| Angreifer | Schutz |
|---|---|
| Jemand, der an ein Paket gelangt (ein verlorener USB-Stick, eine kopierte E-Mail, ein Cloud-Ordner) | Kann weder den Inhalt oder den Namen lesen noch erkennen, ob es eine Datei oder ein Ordner ist (eine Notiz reist als Text, daher ist zu sehen, dass es eine Notiz ist), noch sehen, für wen es bestimmt ist oder wer es signiert hat, noch über die aufgefüllte Stufe hinaus erkennen, für wie viele Personen es bestimmt ist, außer der genauen Zahl der nur über eine alte Karte bekannten Empfänger (Abschnitt 8.3) |
| Jemand, der Pakete jetzt aufzeichnet, um sie später mit einem Quantencomputer zu brechen | Jeder Schlüsselaustausch enthält ML-KEM; jede v3-Signatur enthält ML-DSA-87; seit v3 verrät das Brechen eines X25519- oder Ed25519-Schlüssels den Seed nicht. Nicht bei einer Identität, deren DID aus der Zeit vor v3 geteilt wurde, nicht bei Engine-1-Dateien, deren Header diese alte DID nennt, und nicht bei einem Fach, das an einen nur über eine alte Karte bekannten Kontakt versiegelt ist (Abschnitt 3.2): siehe „Eine vor der Veröffentlichung gefundene und behobene Schwachstelle“ |
| Jemand, der ein Paket ändert, kürzt, umsortiert, verlängert oder zusammenstückelt | Abgelehnt, nichts wird behalten (Abschnitt 4.8; siehe Abschnitt 8.2 dazu, wenn die App beim Öffnen angehalten wird) |
| Ein Empfänger, der Inhalt unter den Signaturen des Signierers umschreibt | Abgelehnt: Die Signaturen decken den Inhalt ab |
| Jemand, der ein Paket baut, das sich für verschiedene Empfänger unterschiedlich öffnet | Durch das Schlüssel-Commitment abgelehnt |
| Jemand, der eine Kontaktkarte im Namen eines Freundes fälscht | Die Karte zeigt einen anderen Kontaktcode v2, und die App zeigt ihn an, wenn die Karte hinzugefügt wird. Die gefälschte Karte fällt erst auf, wenn die Person die Codes vergleicht (Abschnitt 6.3). Die Fälle beim Start von 3.0.0 stehen unter dieser Tabelle. |
| Jemand mit der Einstellungsdatei, der Passwörter rät | Jeder Versuch kostet einen Argon2id-Durchgang mit 256 MiB und 3 Durchläufen, sobald die Identität in 3.0.0 entsperrt wurde; eine Einstellungsdatei oder Kopie von davor kostet weiterhin 19 MiB und 2 Durchläufe pro Versuch (Abschnitt 5.4) |
| Eine präparierte Datei, die die App zum Absturz bringen oder den Speicher erschöpfen soll | Längen von Header, Chunks und Metadaten sowie die Argon2-Einstellungen werden vor der Verwendung mit festen Grenzen abgeglichen. Das Öffnen stoppt, bevor dem Gerät Speicherplatz oder Arbeitsspeicher ausgeht, und entfernt, was es geschrieben hat (Abschnitt 4.8); siehe Abschnitt 8.2 dazu, was es trotzdem kostet. |

Gefälschte Kontaktkarten beim Start von 3.0.0:

1. Jede DID ändert sich einmal, daher wird die erste neue Karte jedes Freundes entweder als neuer Kontakt hinzugefügt oder ersetzt über „Kontaktkarte aktualisieren“ seinen alten Kontakt; in beiden Fällen wird ihr Kontaktcode angezeigt.
2. Eine gefälschte neue Karte kann auf dieselbe Weise einen nur über eine alte Karte bekannten Kontakt ersetzen und fällt erst auf, wenn die Codes verglichen werden.
3. Bis eine gefälschte Karte entdeckt und entfernt ist, zeigen Dateien, die ihr Ersteller signiert, den Namen des Freundes, und Dateien an diesen Kontakt werden an die Schlüssel auf der gefälschten Karte versiegelt: Trägt sie die eigene DID des Erstellers, kann der Ersteller sie öffnen und der Freund nicht; kopiert sie die DID des Freundes, kann es keiner von beiden.
4. Eine Karte, die eine bereits für einen Kontakt gespeicherte DID wiederholt, wird abgelehnt, wenn dieser Kontakt mit einem Signierschlüssel gespeichert wurde. Das hilft beim Start von 3.0.0 nicht: Jeder Freund ist noch unter seiner alten DID gespeichert, daher wird eine gefälschte Karte, die die neue DID des Freundes kopiert, angenommen, als neuer Kontakt über „Kontakt hinzufügen“ oder als Ersatz über „Kontaktkarte aktualisieren“. Dasselbe gilt für eine Karte, die die gespeicherte DID des Freundes wiederholt, wenn dieser Kontakt ohne Signierschlüssel gespeichert wurde (eine alte Karte, die keinen eigenen Signierschlüssel trug). In jedem Fall zeigt die App den Kontaktcode der Karte; Dateien an diesen Kontakt lassen sich dann von keinem der beiden öffnen.

### 8.2 Wogegen es NICHT schützt

- **Ein kompromittiertes Gerät.** Schadsoftware oder jeder, der das Gerät vollständig kontrolliert, während die App entsperrt ist, kann den Seed, das Passwort, geöffnete Dateien und alles auf dem Bildschirm lesen. Keine App kann sich vor ihrer eigenen Plattform schützen.
- **Jemand mit dem Passwort und dem Gerät oder mit den 24 Wiederherstellungswörtern.** Jedes davon gibt die Identität preis.
- **Der Gerätecode auf iPhone und iPad**, wo das Entsperren mit Face ID oder Touch ID eingeschaltet ist: iOS akzeptiert den Gerätecode anstelle von Face ID oder Touch ID.
- **Empfänger.** Jeder, der ein Paket öffnen kann, kann seinen Inhalt speichern, kopieren, weiterleiten oder veröffentlichen und anderen zeigen, wer es signiert hat (Abschnitt 7.5).
- **Metadaten außerhalb des Pakets.** Die Größe der Datei: Die Gesamtgröße ist sichtbar, und weil der Header, die Rahmung jedes Chunks (21 Bytes: Flag, Länge und Tag) und der 7.331 Bytes lange Trailer eine bekannte Größe haben, lässt sich daraus die komprimierte Größe des Inhalts genau errechnen; ihr Name auf dem Datenträger (standardmäßig der ursprüngliche Name ohne seine Endung, plus `.vlt2`, zum Beispiel `report.vlt2`; benennen Sie die Datei um, wenn der Name privat ist), die Datumsangaben, die das Dateisystem ihr gibt, wo sie gespeichert ist und an wen sie über andere Apps gesendet wird. Die Komprimierung bedeutet, dass Größenunterschiede etwas über den Rest verraten können, wo ein Angreifer einen Teil des Inhalts wählen kann.
- **Seitenkanäle, die die Plattform kontrolliert.** Ein Seitenkanal ist eine Information, die daraus durchsickert, wie ein Gerät arbeitet, statt aus dem, was es ausgibt: Zeitverhalten, Stromverbrauch, Cache- und Speicherverhalten, die Auslagerungsdatei und Absturzabbilder des Betriebssystems, Bildschirmfotos durch das System und was andere Apps sehen können. Die App verwendet Bibliotheken, die in konstanter Zeit arbeiten sollen, und löscht die meisten Geheimnisse, die sie hält, sobald sie sie verwirft. Manche kurzlebigen Kopien, die innerhalb von Bibliotheken und in Teilen des eigenen Codes der App entstehen (zum Beispiel während eine Datei geöffnet oder eine neue Identität erzeugt wird), werden nicht gelöscht. Der Kern der App löscht Wiederherstellungswörter, die er liest (beim Wiederherstellen, beim Zurücksetzen des Passworts oder bei der Abfrage der Wörter), sobald er sie verwendet hat; die Wörter einer neuen Identität, die erzeugt werden, um angezeigt zu werden, werden nicht gelöscht. Er löscht das Passwort, sobald er es verwendet hat, außer dass er es nach einem Entsperren behält, bis die App sperrt (Abschnitt 9.1). Die Wiederherstellungswörter und das Passwort durchlaufen außerdem die Bildschirme der App, wenn sie angezeigt oder eingegeben werden; dieser Speicher wird von der Web-Ansicht des Systems verwaltet und kann von der App nicht gesperrt oder gelöscht werden.
- **Ein verlorenes Passwort ohne Wiederherstellungswörter.** Es gibt keinen Server und kein Zurücksetzen, das ohne die Wiederherstellungswörter auskommt. Die Identität und jedes Paket, das nur an sie versiegelt ist, lassen sich nicht wieder öffnen.
- **Unverschlüsselte Kopien.** Die Originaldatei bleibt nach dem Verschlüsseln, wo sie war, und geöffnete Dateien sind normale Dateien. Sie zu löschen ist Sache der Person. Auf SSDs garantiert Löschen oder Überschreiben nicht, dass die alten Daten verschwunden sind.
- **Alte Formate.** Dateien, die vor v3 erstellt wurden, behalten ihren älteren Schutz: Ihre Signaturen decken den Inhalt nicht ab, und sie werden immer als von einem unbekannten Absender angezeigt.
- **Das Anhalten der App beim Öffnen einer Datei.**
  Wenn die App selbst auf Mac und Windows beim Öffnen angehalten wird (ein Absturz oder ein erzwungenes Beenden), bleibt eine temporäre Datei oder ein temporärer Ordner namens `.forge-partial-…` (auf dem Mac verborgen, unter Windows sichtbar) im Zielordner, bis die App das nächste Mal startet und sie entfernt (Abschnitt 4.8). Sie enthält den bereits entschlüsselten Teil, bevor die Signaturen geprüft wurden. Bis dahin kann jeder sie lesen, der diesen Ordner lesen kann; ist der Ordner bei diesem Start nicht erreichbar, bleibt das Element, und die App sagt, wo es liegt. Ein normales Beenden entfernt es sofort. Auf iPhone, iPad und Android öffnet die App Dateien in ihren eigenen privaten Ordner und leert ihn bei jedem Start, sodass nichts in einem Ordner zurückbleibt, den die Person sehen kann.
- **Ein präpariertes Paket, das Speicher oder Speicherplatz aufbraucht.**
    Ein präpariertes Paket kann sich auf ein Vielfaches seiner eigenen Größe entpacken. Die App stoppt es, bevor dem Gerät der Platz ausgeht (Abschnitt 4.8), und entfernt, was sie geschrieben hat, aber bis dahin belegt es Speicherplatz oder Arbeitsspeicher des Geräts, und andere Apps haben vielleicht kurz weniger. Notizen im neuen Format werden an ihren Signaturen geprüft, bevor sie entpackt werden. Dateien und Ordner im neuen Format werden geschrieben, während sie gelesen werden, und am Ende geprüft; Pakete in älteren Formaten (Engine 1 und Engine 2) haben nur eine Signatur über den Header, nicht über ihren Inhalt. Jeder kann ein solches Paket für jeden erstellen, dessen DID oder Kontaktkarte er hat.
- **Ein künftiger Quantencomputer, bei Identitäten, deren alte DID geteilt wurde.** Bei einer Identität, deren DID oder Kontaktkarte aus der Zeit vor v3 geteilt wurde, und bei jeder Engine-1-Datei, deren Header diese DID nennt, könnte ein ausreichend großer Quantencomputer den Seed und jeden Schlüssel zurückgewinnen und öffnen, was an diese Identität versiegelt wurde. Neue Wiederherstellungswörter (eine neue Identität) sind die einzige Abhilfe („Eine vor der Veröffentlichung gefundene und behobene Schwachstelle“, oben). Dasselbe gilt für eine Datei, die an einen Kontakt gesendet wurde, den die App nur von einer alten Karte kennt, selbst von einem Absender mit v3: Dieses Fach ist an die alte DID des Kontakts versiegelt (Abschnitt 3.2). Den Kontakt mit seiner neuen Karte zu aktualisieren, beseitigt das nicht, weil sich sein Seed und mit ihm seine neuen Schlüssel aus dieser alten DID zurückgewinnen lassen; nur wenn der Kontakt eine neue Identität erstellt und deren Karte teilt, ist das für spätere Dateien beseitigt.
- **Keine Forward Secrecy und kein Widerruf.** Dateien werden an die langlebigen, aus dem Seed gebildeten Schlüssel jedes Empfängers versiegelt (nur die Seite des Absenders in jedem Fach ist neu), sodass jeder, der später die 24 Wiederherstellungswörter oder den Seed bekommt, jede aufgezeichnete Datei öffnen kann, die an diese Identität gesendet wurde. Eine durchgesickerte Identität kann nur widerrufen oder ausgetauscht werden, indem eine neue Identität erstellt wird, und alte Dateien bleiben unter der alten lesbar.
- **Noch unbekannte Schwachstellen** in den verwendeten Algorithmen oder Bibliotheken. Der hybride Aufbau begrenzt den Schaden durch einen gebrochenen Algorithmus, bei Identitäten, die nicht unter die obige Einschränkung fallen; Fehler in beiden kann er nicht ausschließen.

### 8.3 Was ohne den Schlüssel zu sehen ist (ein v3-Paket)

| | Ohne den Schlüssel |
|---|---|
| Dateiinhalt und ursprünglicher Name | Verborgen |
| Datei oder Ordner | Verborgen (eine Notiz reist als Text, daher ist zu sehen, dass es eine Notiz ist) |
| Für wen es bestimmt ist, wer es signiert hat | Verborgen |
| Wie viele Personen es öffnen können | Nur die aufgefüllte Stufe: 4, 8, 16, 32, 64, dann Vielfache von 64 |
| Wie viele Empfänger nur über eine alte Karte bekannt sind | Sichtbar, genau (nicht welche): Das Auffüllen fügt nie Fächer für alte Karten hinzu, daher ist diese Zahl nicht verborgen. Sie sinkt, wenn Personen ihre neue Karte teilen |
| Länge des ursprünglichen Namens | Nur die aufgefüllte Stufe der Metadaten (512 Bytes, 1 KiB, 2 KiB, ...) |
| Größe | Sichtbar: die gesamte Dateigröße, aus der sich die komprimierte Größe des Inhalts genau errechnen lässt (der Header, die 21 Bytes Rahmung jedes Chunks und der 7.331 Bytes lange Trailer haben eine bekannte Größe) |
| Dass es eine Doughnut-Forge-Datei ist, Engine 3, suite 1 | Sichtbar |
| Datumsangaben | Keine darin, außer innerhalb eines Ordners (der Zeitpunkt der letzten Änderung jeder Datei, nur für Empfänger lesbar) |

<details class="checked">
<summary>Wie das geprüft wird</summary>

Die Schutzmaßnahmen aus Abschnitt 8.1 werden jeweils in dem Abschnitt getestet, der daneben genannt ist. Zusätzlich durchsuchen automatisierte Tests die gespeicherten Bytes eines ganzen v3-Pakets, seiner Fächer, seines Commitments und seines Trailers, einer v2-Karte und eines Identitäts-Blobs der Version 2 und stellen sicher, dass keines davon eine Folge von 8 Bytes mit einem Geheimnis teilt. Für das ganze Paket sind diese Geheimnisse der Paketschlüssel, die drei daraus gebildeten Unterschlüssel, der Seed des Absenders und die daraus gebildeten geheimen Ed25519-, ML-DSA-87-, ML-KEM-768- und ML-KEM-1024-Schlüssel sowie der Seed und die geheimen ML-KEM-Schlüssel des Empfängers; für die v2-Karte der Seed und seine geheimen Ed25519-, ML-DSA-87- und ML-KEM-1024-Schlüssel; für den Identitäts-Blob der Seed und der aus dem Passwort gebildete Schlüssel. Präparierte Längen und Argon2-Einstellungen außerhalb des zulässigen Bereichs werden abgelehnt, bevor irgendeine Arbeit geleistet wird, ohne dass die App abstürzt.

</details>

---

## 9. Unterschiede zwischen den Plattformen

**Kurz gesagt.** Die Kryptografie ist auf jeder Plattform dieselbe: ein gemeinsamer Kern, dieselben Formate und dieselben Bytes. Unterschiedlich ist, wie jede Plattform die Dateien der App schützt und wie das Entsperren mit Fingerabdruck oder Gesicht funktioniert. Android schützt die Dateien der App anders als das iPhone, und dieses Papier beansprucht den Dateischutz des iPhone nicht für Android.

### 9.1 Überall gleich

- Ein Rust-Kern übernimmt auf jeder Plattform die gesamte Kryptografie: derselbe Code, dieselben Formate, dieselben Bytes. Ein Paket, eine Karte oder eine Identität, die auf einer Plattform erstellt wurde, öffnet sich auf jeder anderen.
- Der Identitäts-Blob, der verschlüsselte Kontaktspeicher und die Einstellungsdatei haben überall dasselbe Format.
- Im entsperrten Zustand wird der Seed in durch libsodium geschütztem Speicher gehalten und beim Sperren der App gelöscht. Der Kern hält außerdem das Passwort, in gewöhnlichem Arbeitsspeicher, und löscht es, wenn die App sperrt.
- Wiederherstellungswörter stellen auf jeder Plattform dieselbe Identität wieder her.

### 9.2 Wo die Identität liegt und wie das Entsperren funktioniert

| Plattform | Identitäts-Blob | Entsperren | Zusätzlicher Schutz durch die Plattform |
|---|---|---|---|
| **iPhone und iPad** | In der Einstellungsdatei der App | Passwort oder, falls eingeschaltet, Face ID / Touch ID. Das Passwort (nicht der Seed) wird dann im iOS-Schlüsselbund gehalten, nur auf diesem Gerät und nur lesbar, solange das Gerät entsperrt ist; iOS gibt es nach Face ID, Touch ID oder dem Gerätecode frei. | Jede App-Datei verwendet den iOS-Datenschutz „Complete“: unlesbar, solange das Gerät gesperrt ist. Einstellungsdatei von Sicherungen ausgenommen. Sichtschutz im App-Umschalter. |
| **Android** | In der Einstellungsdatei der App, im privaten Ordner der App | Passwort oder Entsperren per Fingerabdruck oder Gesicht, wo auf dem Telefon ein starkes biometrisches Merkmal eingerichtet ist. Das Passwort wird verschlüsselt unter einem Android-Keystore-Schlüssel gehalten, der bei jeder Verwendung eine starke biometrische Entsperrung per Fingerabdruck oder Gesicht verlangt, ohne Ausweichen auf die PIN des Telefons. Das Hinzufügen eines neuen Fingerabdrucks oder Gesichts macht diesen Schlüssel unbrauchbar, und die App fragt dann nach dem Passwort und sagt, warum. | Speicher mit Verschlüsselung über die Anmeldedaten (credential-encrypted): nach einem Neustart bis zum ersten Entsperren des Telefons unlesbar, danach aber auch im gesperrten Zustand lesbar. Keine App-Sicherung und keine Übertragung von Gerät zu Gerät. Release-Builds blockieren Bildschirmfotos und -aufnahmen. |
| **Mac** | In der Einstellungsdatei der App | Nur Passwort | macOS App Sandbox. Einstellungsdatei von Time-Machine-Sicherungen ausgenommen. |
| **Windows** | In der Einstellungsdatei der App | Nur Passwort | Keiner speziell für die App. |
| **Linux** | Linux ist noch keine unterstützte Plattform; dafür wird nichts beansprucht. | | |

### 9.3 Android ist nicht iOS

Android hat keine Entsprechung zur iOS-Datenschutzklasse, die das iPhone für die Dateien der App verwendet. Auf einem Android-Telefon, das gesperrt ist, aber seit dem letzten Neustart entsperrt wurde, kann ein Angreifer, der die App-Trennung von Android selbst überwinden kann (ein gerootetes oder ausgenutztes Telefon), die Dateien der App lesen. Die Pakete, der Identitäts-Blob und der Kontaktspeicher sind weiterhin von der App verschlüsselt und brauchen die Schlüssel oder das Passwort der Person. Die DID und der Anzeigename in der Einstellungsdatei sind es nicht, und eine Datei, die die App gerade geöffnet hat, lässt sich in ihrem privaten Ordner lesen, bis die App ihn leert (wenn das Fenster zum Entschlüsseln geschlossen wird, nachdem die Datei geteilt oder gespeichert wurde, oder beim nächsten Start). Nichts in den Texten der App beansprucht einen Datenschutz nach Art von iOS für Android.

Ist auf Android die System-WebView des Telefons älter als Version 111, zeigt die App nur einen Bildschirm, der die Person bittet, sie über Google Play zu aktualisieren; seine Schaltfläche öffnet Google Play, und die App selbst baut keine Verbindung auf.

### 9.4 Biometrie auf dem Desktop

Code zum Entsperren per Biometrie (Fingerabdruck oder Gesicht) auf dem Desktop ist vorhanden, aber abgeschaltet: Der Rust-Kern weigert sich, auf dem Desktop ein gespeichertes Passwort herauszugeben, und die Bildschirme bieten es auf Mac oder Windows nicht an.

### 9.5 Dieselben Bytes auf jedem Prozessor

Eine Bibliothek kann in seltenen Fällen auf verschiedenen Prozessoren verschiedene Ergebnisse berechnen. Die Post-Quanten-Tests (Abschnitt 11) laufen deshalb auf jeder Prozessorfamilie, für die die App ausgeliefert wird: Mac arm64 (alle Tests), Mac x86_64 und der iOS Simulator (die NIST-Testdaten, der Abgleich mit libcrux, die Schlüssel-, Format- und Veränderungstests; die eingefrorenen v3-Testdateien), Android arm64 und armv7 (dieselben Tests, ausgeführt auf einem Pixel 6a, wobei die Testdaten vor dem Lauf Datei für Datei mit der Kopie auf dem Build-Rechner abgeglichen und die Zahl der Testvektoren und Dateien, die geprüft wurden, verglichen wird) und Windows x86_64 (dieselben Tests, ausgeführt im Release-Build unter Windows, bevor die Windows-App erstellt wird). Die Hardware von iPhone und iPad wird über die App selbst geprüft: Mit 3.0.0 öffnen sich Dateien, die auf einem Mac und auf einem Android-Telefon verschlüsselt wurden, auf einem iPhone und einem iPad, und Dateien, die dort verschlüsselt wurden, öffnen sich auf den anderen.

### 9.6 Dauer des Entsperrens

Medianzeit für einen Argon2id-Durchgang mit der v2-Einstellung (256 MiB, 3 Durchläufe, 1 Spur), jeweils fünf Durchgänge: Mac arm64 355 ms; Android-Emulator (arm64) 440 ms; iOS Simulator 793 ms; Pixel 6a 597 ms mit dem 64-Bit-Build, den das Telefon ausführt, und 2.304 ms mit dem 32-Bit-Build, den nur Telefone ohne 64-Bit-Unterstützung ausführen. Die Zeit auf einem echten iPhone wurde nicht gesondert gemessen. Langsamere Telefone brauchen länger; die Einstellung ist im Blob gespeichert, daher geht nichts kaputt.

<details class="checked">
<summary>Wie das geprüft wird</summary>

Automatisierte Tests lesen die Einstellungen und den Code der Android-App. Sie prüfen, dass Release-Builds Bildschirmfotos und -aufnahmen blockieren und App-Sicherung und Übertragung von Gerät zu Gerät abschalten. Sie prüfen außerdem, dass Release-Builds die Berechtigungen zur Nutzung des Internets und zum Anzeigen von Netzwerkverbindungen weglassen. Für das Entsperren per Fingerabdruck oder Gesicht wird geprüft, dass es bei jeder Verwendung ein starkes biometrisches Merkmal verlangt. Auf Mac, iPhone und iPad stellen Tests sicher, dass die Einstellungsdatei als von Sicherungen ausgenommen markiert ist. Für den biometrischen Weg auf dem Desktop wird geprüft, dass der Kern ihn ablehnt. Die Entsperrzeiten wurden von Hand gemessen, fünf Durchgänge auf jeder Plattform, angegeben ist der Median.

</details>

---

## 10. Zufall

**Kurz gesagt.** Jeder Zufallswert, den die App für v3 verwendet, etwa für Schlüssel, kommt direkt aus dem sicheren Zufallsgenerator des Betriebssystems, über einen einzigen kleinen Teil der App. Kann das Betriebssystem keine Zufallsbytes liefern, wird der Vorgang abgebrochen; die App weicht nie auf etwas Schwächeres aus.

### 10.1 Eine Quelle

Jeder Zufallswert, den der v3-Code verwendet, kommt aus dem sicheren Zufallsgenerator des Betriebssystems, über ein kleines Modul, das auf der Bibliothek `getrandom` aufbaut. Jede Ziehung geht direkt an das Betriebssystem; nichts wird geseedet, nichts wird zwischengespeichert, und keine Ziehung wird für zwei Zwecke wiederverwendet. Fällt die Quelle des Betriebssystems aus, schlägt der Vorgang fehl; er weicht nie auf schwächere Bytes aus. Das Modul prüft außerdem, ob die Quelle antwortet, bevor ein Vorgang beginnt, sodass ein Vorgang fehlschlägt, bevor er anfängt, statt mittendrin.

### 10.2 Was gezogen wird

| Wert | Bytes | Wann |
|---|---|---|
| Paketschlüssel (DEK) | 32 | jedes Paket |
| file_salt | 32 | jedes Paket |
| Fortschritts-ID (nicht gespeichert) | 16 | jedes Paket |
| Ephemeres X25519-Geheimnis | 32 | jedes Fach, echt oder Dummy |
| ML-KEM-Zufall für die Kapselung m | 32 | jedes Fach, echt oder Dummy |
| Seed des Wegwerf-ML-KEM-1024-Schlüssels | 64 | jedes Dummy-Fach |
| Wegwerf-X25519-Geheimnis | 32 | jedes Dummy-Fach |
| Verpackter Dummy-Wert | 32 | jedes Dummy-Fach |
| Ziehungen für das Mischen | je 4, mehr bei Verwerfen | jedes Paket |
| Zufall für Hedged-ML-DSA | 32 | jede Paketsignatur und jede Karte |
| Salt und Nonce des Identitäts-Blobs v2 | 16 + 12 | jedes Verpacken |
| Seed einer neuen Identität | 32 | jede neue Identität |
| Nonce des Kontaktspeichers | 12 | jedes Speichern des Kontaktspeichers |
| Positionen für die Abfrage der Wiederherstellungswörter | 1 pro Position, mehr bei Verwerfen | jede Abfrage der Wiederherstellungswörter |
| Name der temporären Ausgabe (`.forge-partial-…`) | 8 | jede temporäre Datei und jeder temporäre Ordner |
| Vermerk-Ordner jedes Laufs der App | 8 | jeder Start |
| Name des Eingangsordners für eine in die App geteilte Datei (Android) | 16 | jede hereingeteilte oder ausgewählte Datei |

<details class="checked">
<summary>Wie das geprüft wird</summary>

Automatisierte Tests versiegeln viele Schlüsselfächer und Identitäts-Blobs und stellen sicher, dass jeder Zufallswert jedes Mal neu ist und dass für verschiedene Zwecke gezogene Werte keine Bytes gemeinsam haben. Für die Zufallsquelle wird geprüft, dass sie antwortet und jedes Mal eine andere Ausgabe liefert.

</details>

---

## 11. Tests

**Kurz gesagt.** Jede Änderung an der Kryptografie wurde testgetrieben geschrieben (der Test zuerst). Die Post-Quanten-Algorithmen werden mit den eigenen Testdaten des NIST und mit einer zweiten, unabhängigen Implementierung abgeglichen. Beispieldateien in jedem früheren Format, das die App noch liest, werden bei den Tests aufbewahrt, und jede neue Version muss sie öffnen.

### 11.1 NIST-Testdaten

Eine Auswahl der ACVP-Testvektoren des NIST (veröffentlichte bekannte Antworten, entnommen am 13. November 2026, mit ihrer Quelle und dem Hash der vollständigen NIST-Datei vermerkt) wird für ML-KEM-768 und ML-KEM-1024 (Schlüsselerzeugung, Kapselung, Entkapselung) und ML-DSA-87 (Schlüsselerzeugung, Signieren, Signaturprüfung) ausgeführt. Die Testdatendateien sind per Hash festgeschrieben.

### 11.2 Der Abgleich mit libcrux

Der RustCrypto-Code der App wird mit libcrux verglichen, einer unabhängigen Implementierung, die nur in Tests verwendet wird. Für jeweils 3 feste und 200 neue zufällige Seeds müssen beide identische öffentliche ML-KEM-768- und ML-KEM-1024-Schlüssel, Geheimtexte und gemeinsame Geheimnisse liefern, die Geheimtexte der jeweils anderen öffnen und beim Ergebnis der impliziten Zurückweisung nach FIPS 203 für einen geänderten Geheimtext übereinstimmen; und sie müssen aus demselben Seed und demselben Zufall identische öffentliche ML-DSA-87-Schlüssel und Signaturen liefern, wobei jede die Signaturen der anderen annimmt und RustCrypto sie für eine andere Nachricht ablehnt. libcrux muss außerdem, wenn es die neuen Schlüssel der Identität eigenständig ableitet, dieselben Schlüssel erhalten.

### 11.3 Eingefrorene Testdateien, per Hash festgeschrieben

Jedes frühere Format, das die App noch liest, hat eingefrorene Testdateien, die einmal von einem Generator erstellt und nie neu erzeugt wurden: Engine-1- und Engine-2-Pakete, Identitäts-Blobs, Wiederherstellungswörter, Kontaktspeicher, Einstellungsdateien und eine v1-Karte. v3 fügt eingefrorene Pakete hinzu (eine Notiz, eine Datei mit einem Empfänger mit alter Karte, einen Ordner über zwei Chunks), eine v2-Karte, einen v2-Identitäts-Blob und ein Paket, das an die v2-Karte einer zweiten Person versiegelt ist, sowie für die Schlüsselbehebung in Abschnitt 8 eine mit den neuen Schlüsseln erstellte v2-Karte, an die neuen Schlüssel versiegelte Pakete (Engine 2 und v3) und die erwarteten neuen Schlüssel und DIDs der Test-Identitäten. Der SHA-256-Wert jeder eingefrorenen Datei ist festgeschrieben, und die Tests schlagen fehl, wenn eine Datei nicht festgeschrieben oder geändert ist. Jede spätere Version muss sie alle weiterhin öffnen.

### 11.4 Veränderungstests

Jeder dieser Fälle wird abgelehnt, und nichts wird behalten: ein Paket, abgeschnitten an jeder Chunk-Grenze, innerhalb eines Chunks, am Trailer und um ein Byte zu kurz; ein Byte nach dem Trailer; jeder andere Wert des Flags jedes Chunks; ein geändertes Byte im Salt, in einem Fach, im Commitment, in den Metadaten, in Länge, Geheimtext und Tag eines Chunks und im Trailer; eine unbekannte Suite; präparierte Längen; eine Fächeranzahl, die keine aufgefüllte Anzahl ist; ein Empfänger, der den Inhalt unter den Signaturen des Signierers neu baut; ein Paket mit zwei Schlüsseln; ein in eine andere Datei verschobenes Fach; ein gefälschter X25519-Schlüssel niedriger Ordnung; ein geänderter Empfängerschlüssel.

### 11.5 Format- und Hin-und-zurück-Tests

Der Aufbau wird Byte für Byte geprüft, ebenso die Regeln zum Auffüllen, die Dummy-Fächer, die Fairness des Mischens, dass zwei Versiegelungen derselben Datei nichts außer dem Aufbau gemeinsam haben und dass Pakete sich nur für ihren Absender und ihre Empfänger öffnen.

### 11.6 Tests auf Lecks

Für die gespeicherten Bytes eines v3-Pakets (Header, Fächer, Commitment, Trailer), einer v2-Karte und eines v2-Identitäts-Blobs wird geprüft, dass sie keine 8-Byte-Folge mit einem Geheimnis teilen: für das ganze Paket mit dem Paketschlüssel, den drei daraus gebildeten Unterschlüsseln, dem Seed des Absenders und den daraus gebildeten geheimen Ed25519-, ML-DSA-87-, ML-KEM-768- und ML-KEM-1024-Schlüsseln sowie dem Seed und den geheimen ML-KEM-Schlüsseln des Empfängers; für die v2-Karte mit dem Seed und seinen geheimen Ed25519-, ML-DSA-87- und ML-KEM-1024-Schlüsseln; für den Identitäts-Blob mit dem Seed und dem aus dem Passwort gebildeten Schlüssel.

### 11.7 Reviews

Jeder Teil der Arbeit wurde von einem KI-Reviewer begutachtet, der die Arbeit nicht gesehen hatte, und jedes Problem, das diese Reviews fanden, wurde behoben oder dem Entwickler vorgelegt, bevor die Arbeit zusammengeführt wurde. Vor der Veröffentlichung begutachtete ein neuer KI-Reviewer die ganze Version, mit einer zweiten Durchsicht, die den Code zum Lesen und Schreiben von v3-Dateien vollständig las, und ein weiteres KI-Review suchte nach allem, was die letzten Änderungen vor der Veröffentlichung kaputt gemacht hatten. Das sind interne Reviews, durchgeführt von KI-Reviewern, kein externes Audit: Ein Audit durch menschliche Kryptografen hat noch nicht stattgefunden.

### 11.8 Vollständige Prüfungen

Die vollständigen Prüfungen für 3.0.0 waren auf dem Mac erfolgreich, zusammen mit den Android-Tests. Unter Windows laufen dieselben Tests im Release-Build, bevor die Windows-App erstellt wird.

<details class="checked">
<summary>Wie das geprüft wird</summary>

Die hier beschriebenen Tests werden zusammen mit dem Code der App aufbewahrt. Die Tests, die eine Änderung abdecken, laufen mit dieser Änderung, und der vollständige Satz läuft vor der Veröffentlichung auf den in Abschnitt 9.5 genannten Plattformen. Die eingefrorenen Testdateien sind per Hash festgeschrieben, sodass eine geänderte oder neu erzeugte Datei die Tests fehlschlagen lässt.

</details>

---

## 12. Kompatibilität mit älteren Formaten

**Kurz gesagt.** Jede `.vlt2`-Datei und jede Identität, jedes Wiederherstellungswort und jeder Kontakt aus einer früheren Version funktioniert weiter, ohne zusätzlichen Schritt. Die eine sichtbare Änderung: DID und Kontaktcode jeder Identität ändern sich einmal (Abschnitt 2.3), daher brauchen Kontakte die neue Karte, damit Dateien den Namen des Absenders zeigen können. Alte Dateien werden nie geändert. Neue Dateien öffnen sich nicht in älteren Versionen der App, die einen Fehler anzeigen (in 2.0.0 „Konnte nicht abgeschlossen werden“) und nichts ändern; ein Update auf v3 genügt, sobald es im App-Store der Person verfügbar ist.

### 12.1 Was weiter funktioniert

| Was eine Person hat | Nach v3 |
|---|---|
| Pakete, die vor v3 erstellt wurden (Engine 1 und Engine 2; sie enden auf `.vlt2`, wie v3-Dateien auch) | Öffnen sich wie bisher, für immer. Angezeigt als „Absender wird nicht angezeigt“, mit „Diese Datei wurde mit einer älteren Version von Doughnut Forge erstellt und gibt daher nicht an, wer sie gesendet hat.“, selbst wenn sie von einem Kontakt oder von der Person stammen. |
| Identitäts-Blob v1 | Lässt sich wie bisher entsperren; wird beim nächsten Entsperren als v2 neu verpackt, an die neue DID gebunden, ohne zusätzlichen Schritt |
| 24 Wiederherstellungswörter | Unverändert; die Wiederherstellung ergibt denselben Seed, die neue DID und jeden Schlüssel |
| Die eigene DID, Kontaktkarte und der eigene Kontaktcode der Person | Ändern sich einmal, beim ersten Entsperren in v3 (Abschnitt 2.3). Dateien, die an die alte Karte versiegelt sind, öffnen sich weiterhin. Kontakte mit der alten Karte brauchen die neue, bevor Dateien von der Person den Namen der Person zeigen können |
| Kontaktspeicher | Öffnet sich wie bisher; nur neue optionale Felder |
| v1-Kontaktkarten | Lassen sich wie bisher importieren; Dateien von diesen Kontakten werden mit unbekanntem Absender angezeigt, bis sie eine v2-Karte teilen |
| Gespeicherte Kontakte | Bleiben erhalten, und an sie kann weiterhin gesendet werden (ein ML-KEM-768-Fach, an die alte DID versiegelt). Wird in „Kontaktkarte aktualisieren“ eine v2-Karte mit einer neuen DID gewählt, ersetzt sie den Kontakt, wobei sein Name erhalten bleibt; vergleichen Sie ihren Kontaktcode. |
| Einstellungen für Fingerabdruck, Gesicht, Face ID und Touch ID | Unverändert |

### 12.2 Was beim Speichern passiert

Die App schreibt ein bestehendes Paket nie um. Jedes Paket, das sie ab v3 erstellt, ist ein v3-Paket, auch wenn eine Person eine alte Datei öffnet und erneut verschlüsselt. Alte Dateien auf dem Datenträger werden nie geändert.

### 12.3 Ältere Apps und neue Dateien

- Eine ältere App kann keine v3-Pakete und keinen v2-Identitäts-Blob öffnen und lehnt eine v2-Karte als nicht unterstützte Version ab (im Code der Produktionsversion geprüft; der Vorwärtstest prüft keine Karten). Nichts wird geschrieben und nichts geht verloren.
- Die vier veröffentlichten Versionen, die geprüft wurden, 2.0.0 (die Produktionsversion), 0.4.44, 0.4.42 und 0.4.41, lehnen jeweils ein v3-Paket ab und schreiben nichts. (Geprüft, indem die Engine jeder dieser Versionen auf dem Mac gegen jedes eingefrorene v3-Paket ausgeführt wurde: Jede schlägt mit einem Fehler fehl, der die nicht unterstützte Engine nennt, und schreibt nichts in das Ziel oder neben die Datei.) Ab dieser Version wird eine Datei aus einer noch neueren Version als „Mit neuerer Version erstellt“ gemeldet.
- Ein v2-Identitäts-Blob in einer älteren App (nur möglich durch ein Downgrade auf einem Testrechner) schlägt fehl wie ein falsches Passwort; die Wiederherstellungswörter stellen die Identität weiterhin wieder her.
- v3 erreicht jeden App-Store einzeln, so wie der jeweilige Store es verfügbar macht. Bis es den Store einer Person erreicht, kann die App dieser Person keine v3-Dateien öffnen, wie oben beschrieben, und nichts geht verloren; nach dem Update öffnen sich dieselben Dateien.

<details class="checked">
<summary>Wie das geprüft wird</summary>

Eingefrorene Dateien aus jedem früheren Format, das noch gelesen wird (Engine-1- und Engine-2-Pakete, Identitäts-Blobs der Version 1, Wiederherstellungswörter, Kontaktspeicher, Einstellungsdateien und eine v1-Karte) werden unverändert aufbewahrt und von den Tests jeder neuen Version geöffnet. Dateien, die mit dem Code der vorigen Version erstellt wurden, werden ebenfalls aufbewahrt und geöffnet, Ordner eingeschlossen. Tests stellen sicher, dass ein Paket, eine Karte oder eine Identität aus einer neueren Version als „Mit neuerer Version erstellt“ gemeldet wird und dass eine ältere App den Namen einer Identität der Version 2 liest und dann beim Entsperren fehlschlägt, wie bei einem falschen Passwort. Für die Produktionsversion 2.0.0 und drei frühere, 0.4.44, 0.4.42 und 0.4.41, wird jeweils geprüft, dass sie jede eingefrorene v3-Testdatei mit einem Fehler ablehnen, der die nicht unterstützte Engine nennt, nichts in das Ziel oder neben die Datei schreiben und dennoch Dateien öffnen, die der aktuelle Code in den ihnen bekannten Formaten erstellt.

</details>

---

## 13. Bibliotheken

**Kurz gesagt.** Doughnut Forge verwendet für jeden Algorithmus bekannte Open-Source-Bibliotheken und schreibt keine eigenen Chiffren. Die Art, wie sie kombiniert werden (Abschnitte 4 bis 6), ist eigener Code der App.

Aus der festgeschriebenen Liste der Bibliotheksversionen der App für die Version 3.0.0.

| Zweck | Bibliothek | Version |
|---|---|---|
| AES-256-GCM | aes-gcm (RustCrypto) | 0.10.3 |
| Argon2id | argon2 (RustCrypto) | 0.5.3 |
| ML-KEM-768 und ML-KEM-1024 | ml-kem (RustCrypto) | 0.3.2 |
| ML-DSA-87 | ml-dsa (RustCrypto) | 0.1.2 |
| X25519 | x25519-dalek | 2.0.1 |
| Ed25519 | ed25519-dalek | 2.2.0 |
| Curve25519 | curve25519-dalek | 4.1.3 |
| HKDF | hkdf (RustCrypto) | 0.12.4 |
| SHA-256 und SHA-512 | sha2 (RustCrypto) | 0.10.9 |
| Vergleich in konstanter Zeit | subtle | 2.6.1 |
| Zufallsquelle des Betriebssystems | getrandom | 0.2.17 (das eigene Zufallsmodul der App; andere Bibliotheken bringen auch 0.3.4 und 0.4.3 in den Build) |
| Wiederherstellungswörter | bip39 | 2.2.2 |
| Geheimnisse im Arbeitsspeicher | secrets (libsodium) | 1.3.0 |
| Löschen von Geheimnissen aus dem Arbeitsspeicher | zeroize | 1.9.0 |
| Komprimierung | zstd | 0.13.4 |
| Nur für den Abgleich in Tests, nie in der App | libcrux-ml-kem, libcrux-ml-dsa | 0.0.11 |

<details class="checked">
<summary>Wie das geprüft wird</summary>

Die obigen Versionen stammen aus der festgeschriebenen Bibliotheksliste der App, die die genaue Version jeder Bibliothek in jedem Build festlegt. Ein automatisierter Test stellt sicher, dass die Komprimierungsbibliotheken mindestens auf den Versionen bleiben, die ihre veröffentlichten Sicherheitshinweise beheben. Die Post-Quanten-Bibliotheken werden wie in Abschnitt 11 beschrieben mit den Testdaten des NIST und mit libcrux abgeglichen.

</details>

---

## Glossar

- **AES-256-GCM.** Eine weit verbreitete Chiffre, die Daten verschlüsselt und ein 16-Byte-Tag hinzufügt, sodass jede Änderung an den verschlüsselten Daten dazu führt, dass sie sich nicht öffnen lassen. „256“ ist die Schlüssellänge in Bit.
- **Argon2id.** Eine Funktion zum Strecken von Passwörtern, die jeden Rateversuch eine feste Menge an Zeit und Speicher kosten lässt.
- **Associated Data (AAD).** Zusatzdaten, die nicht verschlüsselt, aber an eine verschlüsselte Nachricht gebunden sind, sodass sich die Nachricht nicht öffnen lässt, wenn sie geändert werden.
- **BIP-39.** Ein veröffentlichter Standard, um ein Geheimnis als Liste von Wörtern aufzuschreiben.
- **Kontaktkarte.** Eine kleine Datei (`.vltc2`) mit dem Namen und den öffentlichen Schlüsseln einer Person, die sie teilt, damit andere ihr Dateien senden können.
- **Kontaktcode.** 16 Zeichen, gebildet aus der DID einer Identität und, bei einer neuen Karte, ihren beiden Signierschlüsseln. Zwei Personen vergleichen ihn persönlich oder bei einem Anruf, um sicherzugehen, dass eine Karte die richtige ist.
- **DEK, Paketschlüssel.** Der zufällige Schlüssel, der eine Datei schützt. Er wird für jede Person, für die die Datei bestimmt ist, einzeln verschlossen.
- **DID.** Decentralised Identifier (dezentrale Kennung): der öffentliche Name einer Identität, der ihre öffentlichen X25519- und ML-KEM-768-Schlüssel nennt.
- **Ed25519.** Ein weit verbreitetes klassisches Signaturverfahren.
- **Ephemerer Schlüssel.** Ein Schlüssel, der für eine Verwendung neu erzeugt und danach weggeworfen wird.
- **Hash (SHA-256, SHA-512).** Eine Funktion, die aus jeder Eingabe einen kurzen Fingerabdruck fester Länge macht; ändert sich auch nur ein Byte der Eingabe, ändert sich der Fingerabdruck vollständig.
- **HKDF.** Eine Standardfunktion, die aus einem Geheimnis mehrere unabhängige Schlüssel macht, jeder an sein eigenes Label gebunden.
- **Hybrid.** Ein klassisches und ein Post-Quanten-Verfahren zusammen, sodass ein Angreifer beide brechen muss. Abschnitt 8 nennt eine Einschränkung, für Identitäten, deren DID aus der Zeit vor v3 geteilt wurde.
- **Schlüssel-Commitment.** Ein in einer Datei gespeicherter Wert, der sie an genau einen Schlüssel bindet, sodass sich eine Datei nicht so bauen lässt, dass sie sich für verschiedene Personen unterschiedlich öffnet.
- **Schlüsselfach.** Der Teil des Headers einer Datei, der den Schlüssel der Datei enthält, verschlossen für eine Person.
- **ML-DSA-87.** Das vom NIST in FIPS 204 standardisierte Post-Quanten-Signaturverfahren, in seiner höchsten Stärkestufe.
- **ML-KEM-768, ML-KEM-1024.** Der vom NIST in FIPS 203 standardisierte Post-Quanten-Schlüsselaustausch. 1024 ist die höchste Stärkestufe.
- **NIST.** Das US-amerikanische National Institute of Standards and Technology, das die hier verwendeten Post-Quanten-Standards veröffentlicht.
- **Nonce.** Eine „nur einmal verwendete Zahl“ (number used once): ein Wert, der sich unter demselben Schlüssel nie wiederholen darf.
- **Post-Quanten.** So ausgelegt, dass es Angriffen künftiger Quantencomputer standhalten soll.
- **Wiederherstellungswörter.** Die 24 Wörter, die der Seed sind, aufgeschrieben.
- **Salt.** Ein Zufallswert, der beim Bilden eines Schlüssels eingemischt wird, sodass dasselbe Passwort oder Geheimnis jedes Mal einen anderen Schlüssel ergibt.
- **Seed.** Das eine 32-Byte-Geheimnis, aus dem jeder Schlüssel einer Identität gebildet wird.
- **Seitenkanal.** Eine Information, die daraus durchsickert, wie ein Gerät arbeitet (Zeitverhalten, Stromverbrauch, Speicher), statt aus dem, was es ausgibt.
- **Signatur.** Ein mit einem privaten Schlüssel erzeugter Wert, den jeder mit dem zugehörigen öffentlichen Schlüssel prüfen kann und der zeigt, dass sich die signierten Daten seit dem Signieren nicht geändert haben.
- **X25519.** Ein weit verbreiteter klassischer Schlüsselaustausch auf Basis elliptischer Kurven.
- **Zstandard.** Ein Komprimierungsverfahren, das vor der Verschlüsselung verwendet wird, um Dateien kleiner zu machen.
