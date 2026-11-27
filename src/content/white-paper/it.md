---
title: White paper sulla sicurezza di Doughnut Forge
description: "Come Doughnut Forge protegge file, chiavi e identità: prima in parole semplici, poi nei dettagli tecnici, con il modo in cui ogni parte è controllata."
lead: Come Doughnut Forge protegge file, chiavi e identità. Ogni sezione inizia in parole semplici, poi dà tutti i dettagli.
pdf: Scarica il white paper (PDF)
lang: it
reference: Questa è una traduzione. La versione inglese è quella di riferimento.
---

## Panoramica

**Che cosa protegge Doughnut Forge.** Doughnut Forge crittografa file, cartelle e note in modo che solo le persone a cui sono destinati possano aprirli. Funziona su Android, iPhone e iPad, Mac e Windows. Non ha server, account né archiviazione nel cloud. Le chiavi vengono create sul dispositivo, i file vengono crittografati sul dispositivo e nulla lascia il dispositivo a meno che la persona non lo condivida.

**Come.** Ogni persona ha una sola identità: un segreto fatto di 32 byte casuali, scritto come 24 parole di recupero. Tutte le chiavi di quella persona vengono create da questo segreto. Quando un file viene crittografato, viene chiuso con una chiave nuova tutta sua, e quella chiave viene poi chiusa separatamente per ogni persona che può aprirlo. Ognuna di queste chiusure usa due metodi insieme: uno classico, di cui ci si fida da tempo, e uno post-quantistico, progettato per resistere agli attacchi dei futuri computer quantistici. I metodi post-quantistici sono standard del NIST (il NIST è il National Institute of Standards and Technology degli Stati Uniti). Un attaccante dovrebbe violarli entrambi, con un limite: per un'identità il cui nome pubblico (il suo DID) di prima della v3 è stato condiviso, un futuro computer quantistico potrebbe comunque ricostruire ogni chiave (sezione 8, «Una debolezza trovata e corretta prima del rilascio»). Ogni nuovo file viene anche firmato due volte dalla persona che lo ha creato, di nuovo con un metodo classico e uno post-quantistico, e le firme coprono l'intero file. Sul dispositivo, l'identità resta chiusa sotto la password della persona, rafforzata con una funzione volutamente lenta e che richiede molta memoria, così che indovinare le password costi caro.

**Che cosa vede la persona.** Un file nel nuovo formato che è stato modificato, troncato, riordinato o mescolato con un altro file non si apre e non se ne conserva nulla, a meno che la persona non interrompa l'apertura di una cartella a metà: in quel caso i file già completati vengono conservati (sezione 7.4).

Su un computer Mac o Windows, se l'app stessa viene fermata mentre un file si sta aprendo (per un arresto anomalo o un'uscita forzata), una copia temporanea della parte già aperta può restare nella cartella in cui il file veniva aperto, fino al successivo avvio dell'app. L'app registra ogni copia di questo tipo prima di crearla e la rimuove all'avvio successivo; se non riesce a raggiungere la cartella, dopo lo sblocco indica alla persona dove si trova la copia, a ogni avvio, finché la copia non è sparita (sezioni 4.8 e 8.2). Su iPhone, iPad e Android l'app apre i file nella propria cartella privata, che svuota a ogni avvio.

L'app indica un contatto come mittente solo quando il file è firmato con le chiavi della nuova scheda di quel contatto. Altrimenti mostra che il mittente è sconosciuto. Il nome è affidabile solo quanto la scheda: confronta il codice contatto.

**Da che cosa non protegge.**

- Un dispositivo già compromesso (malware, o qualcuno che controlla il dispositivo mentre l'app è sbloccata).
- Chiunque abbia le 24 parole di recupero, oppure la password insieme al dispositivo; su iPhone e iPad con Face ID o Touch ID attivi, anche chiunque abbia il dispositivo e il suo codice.
- Che cosa fanno i destinatari con un file dopo averlo aperto. I destinatari possono anche mostrare ad altri chi ha firmato un file.
- Che cosa si vede dall'esterno di un file: la sua dimensione, il suo nome sul disco, le sue date, dove è conservato e come viene inviato.
- Una password persa quando sono perse anche le parole di recupero. Non c'è un server né un altro modo per rientrare.
- Un futuro computer quantistico, per un'identità il cui DID o la cui scheda contatto di prima della v3 sono stati condivisi, per ogni file in un formato precedente (engine 1) la cui intestazione indica quel DID, e per un file inviato a un contatto noto solo tramite una scheda vecchia, perché la chiave di quel file è chiusa per il vecchio DID di quel contatto (sezione 3.2). Nuove parole di recupero (una nuova identità) sono l'unico rimedio per un'identità esposta. Aggiornare un contatto con la sua nuova scheda non aiuta: il suo vecchio DID era sulla scheda vecchia, quindi il suo seme, e con esso le sue nuove chiavi, resta esposto. Solo se il contatto crea una nuova identità e ne condivide la scheda i file successivi sono protetti (sezione 8).
- Chiunque ottenga in seguito le parole di recupero o il seme di un'identità. Non c'è segretezza futura (forward secrecy) né revoca: i file sono sigillati per le chiavi di lunga durata di ogni destinatario, create dal seme (solo la parte del mittente in ogni slot è nuova), quindi chiunque ottenga in seguito le 24 parole di recupero o il seme può aprire ogni file registrato inviato a quell'identità. Un'identità finita in mani altrui non può essere revocata né sostituita se non creando una nuova identità, e i vecchi file restano leggibili con quella vecchia.
- Debolezze negli algoritmi che nessuno ha ancora trovato. Usare due metodi insieme limita il danno se uno dei due viene violato (per le identità non toccate dal limite descritto sopra); non può escludere difetti in entrambi.

**Che cosa c'è di nuovo nel formato crittografico v3.** La v3 è un nuovo formato di file, una nuova scheda contatto, un nuovo codice contatto e un nuovo modo di conservare l'identità sotto una password. Aggiunge ML-KEM-1024 e ML-DSA-87 (le impostazioni più forti degli standard ML-KEM e ML-DSA del NIST) a ogni identità, firma l'intero file sia con una firma classica sia con una post-quantistica, lega ogni parte di un file a ogni altra parte, mostra solo un intervallo approssimativo di quante persone possono aprire un file e di quanto è lungo il suo nome (il numero dei destinatari noti solo tramite una scheda vecchia si vede ancora con esattezza), e conserva l'identità con impostazioni della password molto più forti. Inoltre crea le chiavi X25519 ed Ed25519 di ogni identità dal seme tramite etichette proprie, quindi il DID e il codice contatto di ogni identità cambiano una volta (sezione 2.3). Ogni file `.vlt2` creato da una versione precedente continua ad aprirsi.

**Su questo documento.** Descrive Doughnut Forge 3.0.0, la versione che introduce il formato crittografico v3. Doughnut Forge non ha avuto un audit di sicurezza esterno: nessun audit da parte di crittografi umani è stato ancora svolto. Le revisioni descritte nella sezione 11.7 sono state svolte da revisori IA. Ogni sezione si apre con un breve riassunto in parole semplici, poi dà tutti i dettagli tecnici e termina con «Come viene controllato»: che cosa è stato testato e come. Alla fine c'è un glossario. In questo documento, aprire un file significa ciò che fa la funzione Decrittografa dell'app.

---

## 1. Principi di progettazione

**In breve.** Doughnut Forge funziona interamente sul dispositivo, crea ogni chiave da un solo segreto e usa insieme un metodo affermato da tempo («classico») e un metodo post-quantistico per ogni nuovo file e ogni nuova scheda contatto. È costruito con standard pubblicati e largamente usati, e rifiuta qualsiasi file, scheda o identità la cui struttura non corrisponda esattamente al suo formato.

1. **Sempre offline.** L'app non apre connessioni di rete per conto proprio: nessun account, nessun accesso, nessuna analisi, nessuna segnalazione degli arresti anomali, nessun controllo degli aggiornamenti. (Apple, Google e Microsoft possono raccogliere segnalazioni degli arresti anomali tramite il sistema operativo quando la persona lo permette nelle impostazioni del sistema stesso; l'app di suo non invia nulla. Perché queste segnalazioni si possano leggere, ogni versione per iPhone e iPad include i nomi delle funzioni proprie dell'app, che vanno solo ad Apple, insieme al caricamento. La versione 3.0.0 per Mac non li include.) Non c'è un server che possa conservare chiavi, vedere chi parla con chi o essere costretto a consegnare qualcosa. Su iPhone, iPad e Android, Doughnut Forge è gratuito da scaricare e usare, inclusa la crittografia del testo e l'apertura di qualsiasi cosa ti venga inviata. Crittografare file, foto e video è un acquisto unico. L'acquisto è gestito interamente dall'App Store o da Google Play: sono l'app dello store e il sistema operativo a comunicare con lo store. L'app chiede al sistema il prezzo, la schermata di acquisto dello store e se l'acquisto è posseduto; su Android, inoltre, conferma l'acquisto. Su iPhone e iPad, l'app conta solo gli acquisti che l'App Store ha firmato e che StoreKit ha controllato sul dispositivo. Su Android, l'app controlla sul dispositivo ogni acquisto con la firma di Google Play, usando la chiave pubblica dell'app fornita da Google Play. Lo fa prima che la crittografia dei file venga attivata o che l'acquisto venga confermato a Google Play. Un acquisto che non supera il controllo non conta nulla. Su iPhone, iPad e Android, l'acquisto salvato viene sigillato con una chiave conservata nell'archivio sicuro del dispositivo. Se il sigillo non corrisponde, la crittografia dei file attende finché lo store non conferma l'acquisto. Crittografare il testo e aprire qualsiasi cosa venga inviata alla persona continuano a funzionare. Apple o Google vede che l'account dello store ha fatto l'acquisto, come per qualsiasi acquisto; nessuno dei due vede file, chiavi, contatti o identità, e l'app non invia nulla a nessuno dei due. Su iPhone e iPad, conta come acquisto anche la registrazione controllata dell'App Store di un primo download precedente alla 3.0.0. La crittografia dei file viene bloccata di nuovo solo quando lo store stesso segnala che l'acquisto è stato rimborsato o non è più posseduto; quando lo store non è raggiungibile, non cambia nulla. Crittografare il testo e aprire qualsiasi cosa venga inviata alla persona non vengono mai bloccati. Mac e Windows sono app a pagamento, acquistate una sola volta nei rispettivi store, senza acquisti in-app. Che cosa lo mostra cambia da piattaforma a piattaforma. Su ogni piattaforma, il codice dell'app non contiene chiamate di rete e non usa alcun plugin di rete, e la sua politica dei contenuti permette alle sue schermate di collegarsi solo al nucleo dell'app stessa. Su Android, inoltre, le versioni di rilascio non includono i permessi di usare Internet e di vedere le connessioni di rete. Così è Android stesso a bloccare qualsiasi connessione dell'app, compresa quella della libreria degli acquisti. Su Mac, iPhone, iPad e Windows il sistema non blocca le connessioni (le impostazioni della sandbox dell'app per Mac permettono le connessioni in uscita), quindi lì ci si affida solo al codice dell'app.
2. **Un'identità, da un solo segreto.** L'identità di una persona è un unico segreto casuale di 256 bit, chiamato seme. Ogni chiave privata viene creata da esso, quindi le 24 parole di recupero riportano indietro ogni chiave, su qualsiasi dispositivo.
3. **Ibrido per impostazione predefinita.** «Ibrido» significa due metodi usati insieme. Ogni scambio di chiavi (il passaggio che permette a un destinatario, e solo a quel destinatario, di recuperare la chiave di un file) usa insieme un algoritmo classico e uno post-quantistico, e ogni firma v3 viene fatta due volte, una con ciascun tipo. Un attaccante deve violarli entrambi, tranne per un'identità il cui DID di prima della v3 è stato condiviso: la sezione 8 descrive questo limite.
4. **Componenti standard, nessuna primitiva nuova.** Una primitiva è un mattone di base della crittografia, come un cifrario. Doughnut Forge usa AES-256-GCM, X25519, Ed25519, ML-KEM (FIPS 203), ML-DSA (FIPS 204), SHA-2, HKDF e Argon2id, da librerie Rust open source mantenute. Li combina; non inventa cifrari.
5. **Una chiave per ogni compito.** Ogni chiave è usata per un solo scopo, tenuta separata da ogni altra con una propria etichetta in HKDF (una funzione standard che trasforma un segreto in più chiavi indipendenti).
6. **Rifiutare, non indovinare.** Un pacchetto v3, una scheda v2 o un'identità la cui struttura non corrisponde esattamente al proprio formato viene rifiutato. (I metadati sigillati e l'identità conservata sono in JSON: chi li legge esige i loro campi e ignora tutti gli altri; sezioni 4.2 e 5.2.) Nulla di un file viene mostrato sullo schermo, nominato o conservato finché ogni controllo non è stato superato (la sezione 4.8 indica le eccezioni).
7. **I file creati con versioni precedenti si aprono per sempre.** Ogni formato che l'app ha scritto in un file `.vlt2`, v3 compresa, resta leggibile. Nessuna parola di recupero cambia mai. La v3 fa un'eccezione per le chiavi: le chiavi X25519 ed Ed25519, e con esse il DID e il codice contatto, cambiano una volta per correggere una debolezza (sezione 8); i file sigillati per le vecchie chiavi si aprono ancora.
8. **Il nucleo controlla tutto da solo.** Il nucleo dell'app, scritto in Rust, non si fida di ciò che inviano le schermate dell'app: legge da solo l'identità conservata durante lo sblocco e controlla ogni percorso, chiave e firma. Salva un'identità creata da sé in quattro momenti: quando un'identità viene creata (dopo il controllo delle parole di recupero, o quando la persona lo salta), ripristinata, dotata di una nuova password o riscritta allo sblocco (sezione 5.3). A parte cancellarla quando la persona elimina l'identità («Elimina identità», che il nucleo permette solo mentre quell'identità è sbloccata), l'unica altra modifica che salva è un nuovo nome per l'identità conservata. Il nome è l'unica parte di un'identità conservata che arriva dalle schermate; il nucleo lo controlla in base alle regole sui nomi quando un'identità viene creata, ripristinata o rinominata. Non salva mai un'identità inviata dalle schermate, e non salva mai sopra un'identità conservata diversa.

<details class="checked">
<summary>Come viene controllato</summary>

Test automatici leggono le impostazioni dell'app Android per controllare che le versioni di rilascio non includano i permessi di usare Internet e di vedere le connessioni di rete. La libreria degli acquisti li aggiungerebbe entrambi. La politica dei contenuti dell'app, impostata nella sua configurazione, permette alle sue schermate di collegarsi solo al nucleo dell'app stessa; nessun test automatico la legge. Test automatici controllano che i comandi di sblocco non prendano alcuna identità dalle schermate e leggano invece quella conservata. Altri test controllano che nessun comando salvi un'identità inviata dalle schermate, che la creazione salvi esattamente l'identità creata dal nucleo, e solo dopo il controllo delle parole di recupero o dopo che la persona sceglie di saltarlo, che un ripristino sopra un'identità conservata diversa venga rifiutato e non apra nulla, e che la creazione e il ripristino rifiutino un nome che le regole sui nomi dell'app rifiutano (senza contare spazi, tabulazioni e a capo alle due estremità: più di 64 caratteri, niente di visibile, o un carattere di controllo o di direzione) prima che venga creata qualsiasi chiave o usata qualsiasi parola di recupero. Test automatici controllano che la crittografia dei file venga rifiutata nel nucleo dell'app finché è bloccata, qualunque cosa inviino le schermate, che il testo non venga mai bloccato e che su Mac e Windows non venga mai bloccato nulla. Su iPhone e iPad, i test controllano che una registrazione controllata dell'App Store di un primo download precedente alla 3.0.0 conti come acquisto. I test controllano anche che la crittografia dei file venga bloccata di nuovo solo su una risposta chiara dello store stesso (su Android solo quando Google Play risponde e l'acquisto non è nell'elenco; mai in caso di errore, offline o di risposta poco chiara), e che un acquisto venga confermato solo quando Google Play lo segnala come pagato. Altri test controllano che l'acquisto salvato e la sua copia sigillata vengano sempre scritti insieme. Una chiave che per un momento non si può leggere non blocca mai nulla. Se la chiave manca o l'acquisto salvato è stato modificato fuori dall'app, la crittografia dei file attende la risposta dello store. Altri test controllano che ogni acquisto su Android venga controllato con la firma di Google Play prima che conti o venga confermato. Un acquisto che non supera il controllo non attiva mai la crittografia dei file, e non la disattiva mai di nuovo. Su iPhone e iPad il controllo è quello di StoreKit stesso; i test coprono il modo in cui il nucleo dell'app applica la sua risposta, non il codice Swift che la legge. Ciascuno degli altri principi è controllato nella sezione che lo descrive.

</details>

---

## 2. Chiavi dalle parole di recupero

**In breve.** L'identità di una persona è un unico segreto di 32 byte casuali. Le 24 parole di recupero sono quello stesso segreto scritto come parole, quindi riportano indietro ogni chiave. La v3 aggiunge due nuove chiavi create dallo stesso segreto, e ora crea da esso le due chiavi classiche tramite etichette proprie, invece di usare il segreto stesso come chiave. Nessuno deve fare un nuovo backup. Il nome pubblico dell'identità (il suo DID) e il suo codice contatto cambiano una volta, nella v3.

### 2.1 Il seme

Un'identità è un unico seme di 32 byte, preso dalla fonte casuale sicura del sistema operativo quando l'identità viene creata. Le 24 parole di recupero sono quel seme scritto con l'elenco di parole inglese di BIP-39 (un elenco standard pubblicato di 2.048 parole): le parole codificano il seme stesso, con il checksum di BIP-39, quindi il ripristino dalle parole restituisce esattamente gli stessi 32 byte.

Il seme non viene mai conservato in chiaro. Sul dispositivo si trova solo dentro il blob dell'identità, sigillato sotto la password della persona (sezione 5). Mentre l'app è sbloccata, è tenuto in memoria bloccata e protetta (fornita dalla libreria libsodium) e viene cancellato quando l'app si blocca.

### 2.2 Che cosa viene creato dal seme

<figure class="diagram">
<svg viewBox="0 0 810 515" role="img" aria-labelledby="keys-title">
<title id="keys-title">Ogni chiave viene creata dal seme, e il seme sono le 24 parole di recupero</title>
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
<text x="110" y="35" text-anchor="middle">24 parole di recupero</text>
<text x="122" y="80" font-size="12" fill="#64748b">BIP-39: gli stessi 32 byte</text>
<text x="110" y="125" text-anchor="middle">Seme (32 byte)</text>
<text x="122" y="170" font-size="12" fill="#64748b">HKDF, etichetta: doughnut-forge v3 x25519 secret</text>
<text x="480" y="181">Chiavi X25519 (cambiate in v3)</text>
<text x="122" y="214" font-size="12" fill="#64748b">HKDF, etichetta: doughnut-forge v3 ed25519 seed</text>
<text x="480" y="225">Chiave di firma Ed25519 (cambiata in v3)</text>
<text x="122" y="258" font-size="12" fill="#64748b">HKDF, etichetta: doughnut-forge ml-kem-768 seed</text>
<text x="480" y="269">Chiavi ML-KEM-768</text>
<text x="122" y="302" font-size="12" fill="#64748b">HKDF, etichetta: doughnut-forge v3 ml-kem-1024 seed</text>
<text x="480" y="313">Chiavi ML-KEM-1024 (nuove in v3)</text>
<text x="122" y="346" font-size="12" fill="#64748b">HKDF, etichetta: doughnut-forge v3 ml-dsa-87 seed</text>
<text x="480" y="357">Chiavi ML-DSA-87 (nuove in v3)</text>
<text x="122" y="390" font-size="12" fill="#64748b">HKDF, etichetta: doughnut-forge contact-store v1</text>
<text x="480" y="401">Chiave dell&#39;archivio contatti</text>
<text x="122" y="434" font-size="12" fill="#64748b">HKDF, etichetta: doughnut-forge contact-store id v1</text>
<text x="480" y="445">Nome file dell&#39;archivio contatti</text>
<text x="480" y="491">DID (il nome pubblico dell&#39;identità)</text>
</g></svg>
</figure>

| Chiave | Come viene creata | Da quando | Cambia nella v3? |
|---|---|---|---|
| **Coppia di chiavi X25519** | HKDF-SHA256 (senza sale, il seme, etichetta `doughnut-forge v3 x25519 secret`) su 32 byte, usati come segreto X25519 (la libreria X25519 vi applica il clamping, come prevede la RFC 7748). Prima della v3: il seme stesso era il segreto X25519 | **v3** | Cambiata |
| **Chiave di firma Ed25519** | HKDF-SHA256 (senza sale, il seme, etichetta `doughnut-forge v3 ed25519 seed`) su 32 byte, usati come chiave segreta Ed25519 (RFC 8032). Prima della v3: il seme stesso era la chiave segreta Ed25519 | **v3** | Cambiata |
| Coppia di chiavi ML-KEM-768 | HKDF-SHA256 (senza sale, il seme, etichetta `doughnut-forge ml-kem-768 seed`) su 64 byte, usati come seme FIPS 203 (d, poi z) | prima versione | No |
| DID | `did:forge:z` + base58 (alfabeto Bitcoin) dei 1.218 byte (0x12 0x01, chiave pubblica X25519, chiave pubblica ML-KEM-768) | prima versione | Stessa struttura; cambiato una volta nella v3, perché la sua chiave pubblica X25519 è quella nuova |
| Chiave dell'archivio contatti | HKDF-SHA256 (senza sale, il seme, etichetta `doughnut-forge contact-store v1`) su 32 byte | 0.4.x | No |
| Nome file dell'archivio contatti | 8 byte di HKDF-SHA256 (senza sale, il seme, etichetta `doughnut-forge contact-store id v1`) | 0.4.x | No |
| **Coppia di chiavi ML-KEM-1024** | HKDF-SHA256 (senza sale, il seme, etichetta `doughnut-forge v3 ml-kem-1024 seed`) su 64 byte, usati come seme FIPS 203 (d, poi z) | **v3** | Nuova |
| **Coppia di chiavi ML-DSA-87** | HKDF-SHA256 (senza sale, il seme, etichetta `doughnut-forge v3 ml-dsa-87 seed`) su 32 byte, usati come seme FIPS 204 (ξ) | **v3** | Nuova |

Un DID (identificatore decentralizzato) è il nome pubblico dell'identità: una stringa che chiunque può tenere e che indica due delle chiavi pubbliche della persona (X25519 e ML-KEM-768). Una coppia di chiavi è una chiave privata, tenuta segreta, e la sua chiave pubblica, che può essere condivisa.

### 2.3 Che cosa significa

- **Che cosa resta.** La chiave ML-KEM-768, la chiave dell'archivio contatti e il nome file dell'archivio contatti sono identici, byte per byte, a quelli che crea ogni versione rilasciata che li prevede.
- **Nessuna chiave che la v3 pubblica o usa per i nuovi file è il seme stesso.** Prima della v3, il seme stesso era il segreto X25519 e la chiave segreta Ed25519. Nella v3 ogni chiave viene creata dal seme tramite HKDF con un'etichetta propria. La sezione 8 spiega perché («Una debolezza trovata e corretta prima del rilascio»).
- **Nessuno fa un nuovo backup.** Le nuove chiavi X25519, Ed25519, ML-KEM-1024 e ML-DSA-87 vengono dallo stesso seme tramite etichette proprie, quindi le parole di recupero che le persone hanno già le ripristinano.
- **Le nuove etichette sono usate una volta.** Ogni nuova etichetta compare esattamente una volta nell'app ed è diversa da ogni altra etichetta.
- **Fisse per sempre.** Le quattro nuove etichette, la forma del seme ML-KEM a 64 byte e la forma del seme ML-DSA a 32 byte non possono cambiare una volta rilasciata la v3, perché cambiarle cambierebbe le chiavi di ogni identità.
- **DID e codici contatto cambiano una volta.** Un DID indica ancora solo una chiave pubblica X25519 e la chiave pubblica ML-KEM-768, con la stessa struttura. Nella v3 la sua chiave pubblica X25519 è quella nuova, creata tramite HKDF, e la sua chiave ML-KEM-768 è invariata, quindi il DID di ogni identità, e con esso il suo codice contatto, cambia una volta, nella v3. Al primo sblocco nella v3, l'identità conservata viene riscritta con il nuovo DID (sezione 5.3). Le chiavi ML-KEM-1024 e ML-DSA-87 viaggiano sulla scheda contatto v2 (sezione 6), non nel DID.
- **I vecchi file si aprono ancora.** I file creati prima della v3 erano sigillati per la vecchia chiave X25519. L'app crea ancora la vecchia chiave dal seme (il seme stesso, usato come segreto X25519), solo in memoria, per aprire i file sigillati per essa (i file creati prima della v3, e i nuovi file di chi ha ancora la scheda vecchia) e per riconoscere il vecchio DID, e poi la scarta. Non viene mai pubblicata: non viene mai messa in un DID, in una scheda contatto, in un codice contatto o in un file, e l'app si rifiuta di creare una scheda o un codice contatto per il vecchio DID.
- **Il limite.** Un DID o una scheda condivisi prima della v3 non si possono richiamare. Per un'identità il cui vecchio DID è stato condiviso, la correzione non elimina la debolezza; solo nuove parole di recupero (una nuova identità) lo fanno (sezione 8).

<details class="checked">
<summary>Come viene controllato</summary>

Identità di prova create da versioni precedenti sono conservate come file congelati, e test automatici controllano che ogni chiave che non è cambiata sia ancora esattamente la stessa e che il vecchio DID sia ancora riconosciuto come quello dell'identità. Le nuove chiavi pubbliche X25519 ed Ed25519 e il nuovo DID sono confrontati con valori calcolati a parte, da un generatore che esegue HKDF da sé invece che tramite il codice dell'app. Altri test controllano che nessun valore pubblicato (il DID, la scheda v2, le chiavi coperte dal codice contatto, un pacchetto) condivida una sequenza di 8 byte con il seme, con i nuovi segreti o con le vecchie chiavi pubbliche; che il codice dell'app usi il seme direttamente come chiave in un solo modulo, quello che apre e riconosce ciò che è stato creato prima della v3; e simulano l'attacco descritto nella sezione 8: da un vecchio DID, i semi candidati trovano il seme vero, e da un nuovo DID nessuno di loro lo trova. Le due nuove chiavi post-quantistiche sono fissate a valori attesi stabiliti. Una seconda implementazione indipendente di ML-KEM e ML-DSA (usata solo nei test, mai nell'app) crea da sola le nuove chiavi dagli stessi semi e deve ottenere chiavi identiche. Un test legge anche il codice dell'app per controllare che ogni nuova etichetta sia usata esattamente una volta e sia diversa da ogni altra etichetta.

</details>

---

## 3. Algoritmi, e perché ognuno è stato scelto

**In breve.** I file vengono chiusi con AES-256, il cifrario moderno più usato. La chiave di ogni file è protetta due volte, una con un metodo di cui ci si fida da tempo e una con un metodo più nuovo, progettato per resistere ai futuri computer quantistici, e ogni file è firmato negli stessi due modi. Le password vengono rafforzate con una funzione che fa costare tempo e memoria a ogni tentativo. I nomi esatti sono nella tabella qui sotto.

| Compito | Algoritmo | Parametri |
|---|---|---|
| Crittografia di contenuto, metadati, slot di chiave, trailer e identità | AES-256-GCM | chiave a 256 bit, nonce a 96 bit, tag a 128 bit |
| Scambio di chiavi verso un destinatario | X25519 + ML-KEM-1024 (ML-KEM-768 per i contatti noti tramite una scheda vecchia) | ML-KEM-1024: categoria NIST 5 (ML-KEM-768: categoria 3); X25519 circa 128 bit classici |
| Firme su file e schede | Ed25519 + ML-DSA-87, entrambe obbligatorie | categoria NIST 5 per ML-DSA-87 |
| Da password a chiave | Argon2id | 256 MiB, 3 passaggi, 1 corsia (nuove identità, e ogni identità dopo il suo primo sblocco nella 3.0.0) |
| Derivazione ed etichettatura delle chiavi | HKDF-SHA256 | RFC 5869 |
| Hash | SHA-512 (hash dell'intestazione, trascrizione del contenuto), SHA-256 (dentro HKDF, il legame dello slot, i codici contatto) | |

Le categorie di sicurezza del NIST vanno da 1 a 5; la categoria 5 è la più alta, paragonabile per forza ad AES-256.

### 3.1 AES-256-GCM

AES-GCM è il cifrario del suo tipo più implementato, veloce su ogni piattaforma su cui gira l'app, e controlla il proprio risultato: ogni messaggio crittografato porta un tag di 16 byte, e qualsiasi modifica ai byte crittografati o ai dati aggiuntivi legati a essi (i dati associati) fa fallire la decrittografia. La chiave a 256 bit lascia un ampio margine, anche contro un computer quantistico che esegua la ricerca di Grover, il miglior attacco quantistico noto contro cifrari come AES.

AES-GCM ha due punti deboli noti, e la v3 li chiude entrambi già nella progettazione:

- **Un nonce ripetuto è fatale.** Un nonce è un «numero usato una volta»: un valore che non deve mai ripetersi con la stessa chiave. Nella v3 ogni chiave che usa un nonce fisso crittografa esattamente un messaggio (ogni slot di chiave, i metadati e il trailer); il blob dell'identità usa un nonce casuale nuovo e un sale nuovo a ogni avvolgimento; l'archivio contatti usa un nonce casuale nuovo di 96 bit a ogni salvataggio, sotto un'unica chiave di lunga durata, dove la probabilità di una ripetizione è trascurabile per il numero di salvataggi che una persona fa; e la chiave dei segmenti usa un contatore a 64 bit che si rifiuta di ricominciare da capo (sezione 4.6).
- **AES-GCM non si impegna sulla propria chiave.** Un testo cifrato può essere costruito in modo da decrittografarsi con due chiavi diverse. La v3 conserva nell'intestazione, dentro la parte firmata, un impegno sulla chiave del file, e chi legge lo controlla prima di fidarsi di qualsiasi cosa decrittografata (sezione 4.5).

### 3.2 X25519 + ML-KEM-1024 (e ML-KEM-768)

La copia della chiave del file di ogni destinatario è protetta da due scambi di chiavi insieme: X25519 (Diffie-Hellman su curve ellittiche, ben studiato e largamente diffuso) e ML-KEM (il meccanismo di incapsulamento di chiavi basato su reticoli che il NIST ha standardizzato nella FIPS 203). I due segreti condivisi vengono combinati in modo che il risultato sia progettato per restare segreto finché almeno uno dei due resta sicuro (sezione 4.4). X25519 protegge da un difetto scoperto in seguito in un algoritmo post-quantistico giovane; ML-KEM protegge da un futuro computer quantistico in grado di violare X25519. Dalla v3 questo vale perché violare la chiave X25519 di un'identità dà solo quella chiave, che è creata dal seme tramite HKDF, non il seme stesso. Non vale per un'identità il cui DID di prima della v3 è stato condiviso, né per i file engine 1 la cui intestazione indica quel vecchio DID: lì un computer quantistico potrebbe recuperare il seme, e con esso le chiavi ML-KEM (sezione 8, «Una debolezza trovata e corretta prima del rilascio»).

La v3 usa **ML-KEM-1024** (categoria di sicurezza NIST 5, il set indicato dalla suite CNSA 2.0 della NSA statunitense) per ogni identità. **ML-KEM-768** (categoria 3) resta in uso per un solo caso: l'invio a un contatto che l'app conosce solo da una scheda vecchia (v1), di cui non ha la chiave ML-KEM-1024. La chiave ML-KEM-768 di quel contatto viene dal suo DID. Quando quel contatto condivide una scheda v2, «Aggiorna scheda contatto» sostituisce con essa il vecchio contatto, mantenendo il nome del contatto, e i file inviati a quel contatto usano poi ML-KEM-1024. Se invece la scheda viene aggiunta con «Aggiungi contatto» come contatto separato, il vecchio contatto resta, contrassegnato con «Scheda vecchia: chiedine una nuova», e i file inviati a esso usano ancora questo tipo di slot finché non viene rimosso. Uno slot di questo tipo ha un limite proprio: è sigillato per la chiave X25519 nel vecchio DID del contatto, che è il seme di quel contatto usato direttamente (sezione 8, «Una debolezza trovata e corretta prima del rilascio»). Un computer quantistico abbastanza grande, o una violazione classica di Curve25519, potrebbe recuperare il seme di quel contatto dal vecchio DID e aprire lo slot, quindi per quello slot l'ibrido non dà alcuna protezione contro un attaccante del genere, anche quando il mittente usa la v3. Aggiornare il contatto con la sua nuova scheda non elimina questo problema: il suo vecchio DID era sulla scheda vecchia, quindi il suo seme, e con esso le sue nuove chiavi, resta esposto. Solo se il contatto crea una nuova identità (nuove parole di recupero) e ne condivide la scheda il problema viene eliminato per i file successivi.

### 3.3 Ed25519 + ML-DSA-87

Ogni file v3 e ogni scheda contatto v2 porta due firme sullo stesso messaggio: Ed25519 (RFC 8032) e ML-DSA-87 (FIPS 204, categoria NIST 5, il set di CNSA 2.0). ML-DSA-87 è usato come ML-DSA puro (l'interfaccia esterna della FIPS 204 con una stringa di contesto), non come HashML-DSA. Entrambe devono essere valide; se una delle due non lo è, il file o la scheda viene rifiutato. Un falsario deve quindi violare sia uno schema classico sia uno post-quantistico, con lo stesso limite: per un'identità il cui DID di prima della v3 è stato condiviso, un computer quantistico che recupera il seme ha anche entrambe le chiavi di firma (sezione 8).

- Le firme Ed25519 sono controllate in modalità rigorosa, che rifiuta le firme scritte in una forma non standard e le chiavi pubbliche di ordine piccolo (small-order: chiavi deboli che possono far passare una firma come valida per più di un messaggio).
- ML-DSA-87 firma e controlla con una stringa di contesto propria per ogni uso (`doughnut-forge v3 package`, `doughnut-forge card v2`), così una firma fatta per uno scopo non può essere riutilizzata per un altro.

### 3.4 Firma ML-DSA «hedged»

ML-DSA può firmare in modo deterministico, oppure «hedged», mescolando 32 byte casuali nuovi in ogni firma. La v3 firma sempre in modo hedged, con i byte casuali presi dall'unica fonte di casualità dell'app (sezione 10), mai dal generatore proprio di una libreria. La firma hedged è l'impostazione predefinita della FIPS 204 e rende più difficili gli attacchi per guasto (fault) e a canale laterale contro la firma. La firma Ed25519 è deterministica, come la definisce la RFC 8032.

### 3.5 Argon2id

La password che protegge l'identità viene rafforzata con Argon2id (RFC 9106), la variante raccomandata di Argon2, la funzione «memory-hard» che ha vinto la Password Hashing Competition. «Memory-hard» significa che ogni tentativo di indovinare la password richiede un grande blocco di memoria, il che limita quanto più velocemente un hardware specializzato possa tentare. Le nuove identità, e ogni identità dopo il suo primo sblocco nella 3.0.0, usano **256 MiB di memoria, 3 passaggi e 1 corsia**, con un sale nuovo di 16 byte (un valore casuale che rende diversa la chiave di ogni identità conservata, anche con la stessa password) e un risultato di 32 byte (sezione 5). L'impostazione è stata scelta privilegiando la forza rispetto alla velocità, e misurata su Mac, sull'emulatore Android, su un Pixel 6a e sul Simulatore iOS (sezione 9.6).

### 3.6 SHA-256, SHA-512 e HKDF

Una funzione di hash trasforma qualsiasi input in un'impronta breve e di lunghezza fissa; cambiare un qualsiasi byte dell'input cambia completamente l'impronta.

- **HKDF-SHA256** trasforma un segreto in più chiavi indipendenti, ognuna legata alla propria etichetta. La v3 la usa per le nuove chiavi dell'identità, le sottochiavi del file, l'impegno e la chiave di avvolgimento di ogni slot.
- **SHA-512** calcola l'hash dell'intera intestazione (`H_hdr`) e del flusso dei segmenti crittografati (la trascrizione `T`), che le firme coprono. Il suo risultato di 64 byte dà un ampio margine contro le collisioni.
- **SHA-256** calcola l'hash della chiave pubblica ML-KEM del destinatario e del testo cifrato dentro il legame dello slot, e crea i codici contatto.

### 3.7 Una nota sulle librerie

Il codice post-quantistico viene dalle librerie RustCrypto `ml-kem` e `ml-dsa`. Entrambe sono giovani: nessuna delle due ha raggiunto la versione 1.0 (`ml-kem` 0.3.x, `ml-dsa` 0.1.x). Per questo motivo entrambe vengono controllate con i dati di test del NIST e confrontate con una seconda implementazione indipendente (libcrux) su ogni piattaforma di test (sezione 11). libcrux è usata solo nei test e non viene mai distribuita nell'app.

<details class="checked">
<summary>Come viene controllato</summary>

ML-KEM-768, ML-KEM-1024 e ML-DSA-87 sono controllati con i dati di test pubblicati dal NIST: la generazione delle chiavi, l'incapsulamento e il decapsulamento, la firma e il controllo delle firme devono dare tutti esattamente le risposte del NIST. Sono anche confrontati con libcrux, una seconda implementazione indipendente: per 3 semi fissi e 200 semi casuali nuovi, entrambe devono dare chiavi, testi cifrati, segreti condivisi e firme identici, e ciascuna deve accettare il risultato dell'altra. Test automatici controllano che una firma Ed25519 fatta con una chiave pubblica debole (di ordine piccolo), che un controllo semplice accetterebbe per qualsiasi messaggio, venga rifiutata, che una firma ML-DSA-87 fatta senza la sua stringa di contesto venga rifiutata, e che due firme dello stesso messaggio siano diverse (perché la firma è hedged) pur essendo entrambe valide.

</details>

---

## 4. Il formato di file v3

**In breve.** Un file v3 ha quattro parti: una breve apertura, un'intestazione che contiene le copie chiuse della chiave del file, il contenuto crittografato in segmenti e un blocco di chiusura con le firme. Ogni parte è legata a ogni altra, quindi un segmento non può essere modificato, spostato, rimosso o preso da un altro file senza che il file venga rifiutato. L'intestazione è riempita in modo da mostrare solo un intervallo approssimativo di quante persone possono aprire il file e di quanto è lungo il suo nome. Un'eccezione: il numero dei destinatari noti solo tramite una scheda vecchia si vede con esattezza (sezione 4.3).

Un file v3 (chiamato pacchetto qui sotto) è un unico file oppure, per una nota, gli stessi byte come testo: Base64 standard con riempimento (RFC 4648), su una riga a sé tra `-----BEGIN FORGE ENCLAVE-----` e `-----END FORGE ENCLAVE-----`. Il carico utile al suo interno sono i byte grezzi del file, una cartella impacchettata come archivio tar, oppure il testo UTF-8 di una nota (sezione 4.6). Mantiene il magic `VLT2` (i quattro byte che indicano il tipo di file) e l'estensione `.vlt2`, così le associazioni dei file su ogni piattaforma restano come sono, e indica «engine 3» nel suo preambolo.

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

Gli interi sono little-endian, salvo dove indicato BE (big-endian). `||` significa concatenato.

### 4.1 Parte A: preambolo (12 byte)

| Offset | Dimensione | Campo | Valore |
|---|---|---|---|
| 0 | 4 | magic | `VLT2` |
| 4 | 2 | engine | 3 |
| 6 | 2 | suite | 1 |
| 8 | 4 | header_len | lunghezza della Parte B, al massimo 10 MiB |

**La suite 1** è: slot di chiave X25519 + ML-KEM-1024 (kind 2) o X25519 + ML-KEM-768 (kind 1), AES-256-GCM, HKDF-SHA256, un hash dell'intestazione e una trascrizione, entrambi SHA-512, e firme Ed25519 + ML-DSA-87. Chi legge accetta solo le suite che conosce (oggi, la suite 1) e segnala qualsiasi altra come «Creato con una versione più recente», prima di provare qualsiasi chiave. Una suite successiva (per esempio uno scambio di chiavi di riserva) può essere aggiunta senza un'altra versione dell'engine.

### 4.2 Parte B: intestazione

| Dimensione | Campo | Note |
|---|---|---|
| 32 | file_salt | casuale e nuovo; il sale per ogni HKDF qui sotto |
| 2 | slot_count | un numero arrotondato (sezione 4.3), da 4 a 1.024 |
| slot_count × 1.169 o 1.649 | slots | mescolati; vedi 4.4 |
| 32 | commitment | HKDF(chiave del pacchetto, file_salt, `doughnut-forge v3 commit`) |
| 4 | meta_len | lunghezza di meta_ct (metadati riempiti + tag di 16 byte) |
| meta_len | meta_ct | AES-256-GCM(K_meta, nonce di 12 byte a zero, metadati riempiti): testo cifrato \|\| tag di 16 byte |

I metadati sono sigillati con tutta la Parte A e la Parte B fino all'impegno compreso come dati associati, quindi un sale, uno slot, un conteggio o un impegno modificato li fa fallire all'apertura.

I metadati stessi sono un piccolo oggetto JSON in UTF-8 con questi campi:

| Campo | Valore |
|---|---|
| `real_name` | il nome originale (stringa) |
| `original_extension` | la sua estensione (stringa), oppure `null` |
| `mime_type` | un tipo di media fisso (stringa): `application/octet-stream` per un file, `application/x-tar` per una cartella, `text/plain` per una nota |
| `lucide_icon` | il nome di un'icona (stringa) |
| `payload_type` | `"text"` (nota), `"file"` o `"directory"` (cartella) |

Chi legge esige questi campi (`original_extension` può essere `null` o mancare) e ignora tutti gli altri; l'ordine delle chiavi e gli spazi non contano. Non c'è un ID conservato: l'ID di avanzamento che l'app usa mentre lavora è un valore casuale separato, tenuto solo in memoria.

### 4.3 Riempimento: numero di slot e metadati

Senza riempimento, l'intestazione mostrerebbe quante persone possono aprire un pacchetto e quanto è lungo, più o meno, il nome del file. La v3 nasconde entrambe le cose dietro gradini fissi.

**Numero di slot.** Il numero di slot viene arrotondato per eccesso a 4, 8, 16, 32 o 64, poi al multiplo di 64 successivo, al massimo 1.024. Gli slot in più sono fittizi: slot kind 2 sigillati dallo stesso codice per una coppia di chiavi ML-KEM-1024 e X25519 usa e getta, creata da casualità nuova, ciascuno dei quali avvolge 32 byte casuali. Hanno la stessa dimensione degli slot kind 2 veri e sono progettati per sembrare uguali a essi. Chi scrive poi mescola gli slot, veri e fittizi, con un mescolamento di Fisher-Yates che scarta le estrazioni che lo renderebbero sbilanciato, così ogni ordine è ugualmente probabile e la posizione di uno slot non dice nulla. Chi legge prova gli slot in ordine finché uno non si apre; uno slot fittizio non si apre mai. Chi legge rifiuta un numero di slot che non sia uno dei numeri arrotondati.

**Metadati.** Il JSON dei metadati è seguito da un byte 0x80 e da byte a zero, fino alla più piccola tra le dimensioni 512, 1.024, 2.048, ... byte che lo contiene (al massimo 8 MiB). Chi legge rifiuta qualsiasi altro riempimento.

Che cosa il riempimento non nasconde: il byte del kind dello slot è in chiaro e gli slot fittizi sono sempre kind 2, quindi il numero di slot kind 1 mostra con esattezza quanti destinatari sono noti solo tramite una scheda vecchia (non chi sono). Vedi la sezione 8.3.

### 4.4 Slot di chiave

Ogni destinatario, e il mittente, riceve uno slot che contiene la chiave del pacchetto (detta anche DEK, la chiave di crittografia dei dati: 32 byte casuali) avvolta per lui. Una persona indicata due volte riceve un solo slot.

| Dimensione | Campo |
|---|---|
| 1 | kind: 1 = X25519 + ML-KEM-768; 2 = X25519 + ML-KEM-1024 |
| 32 | chiave pubblica X25519 effimera (nuova per ogni slot) |
| 1.088 (kind 1) o 1.568 (kind 2) | testo cifrato ML-KEM |
| 48 | chiave del pacchetto avvolta: 32 byte + tag di 16 byte |

Uno slot è di 1.169 byte (kind 1) o 1.649 byte (kind 2). Lo slot del mittente stesso è sempre kind 2. Il kind 1 è usato solo per un contatto che l'app conosce solo da una scheda vecchia (v1), ed è sigillato per le chiavi X25519 e ML-KEM-768 nel vecchio DID di quel contatto; contro un computer quantistico, o una violazione classica di Curve25519, da parte di qualcuno che ha quel vecchio DID, non dà alcuna protezione (sezione 3.2). «Effimera» significa creata nuova per questo solo uso e poi gettata via.

**Il combinatore.** Per ogni slot:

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

`kind` è un singolo byte sia nell'info sia nell'AAD. `"VLT2" || engine || suite` nell'AAD sono gli stessi 8 byte che aprono il preambolo (sezione 4.1).

- Il progetto si ispira a X-Wing e al combinatore ibrido generico dell'IETF, senza essere né l'uno né l'altro (il suo combinatore è HKDF-SHA256, quindi le loro dimostrazioni non si applicano direttamente): la chiave di avvolgimento dipende da entrambi i segreti condivisi ed è legata a entrambe le chiavi pubbliche X25519, alla chiave pubblica ML-KEM e al suo testo cifrato, quindi è progettata per restare segreta se X25519 o ML-KEM resta sicuro.
- Un risultato X25519 tutto a zero (di ordine basso) viene rifiutato, sia in sigillatura sia in apertura.
- La chiave pubblica ML-KEM del destinatario deve superare il controllo degli input della FIPS 203 prima che qualcosa venga sigillato per essa.
- Un nonce fisso a zero è sicuro qui perché ogni chiave di avvolgimento crittografa esattamente un messaggio.
- Il sale del file nell'HKDF e nei dati associati lega lo slot a questo pacchetto: uno slot copiato in un altro pacchetto non si apre.

### 4.5 Chiavi del pacchetto e impegno della chiave

La chiave del pacchetto in sé non crittografa mai nulla. Da essa vengono creati quattro valori, ognuno con HKDF-SHA256 (sale = file_salt, input = la chiave del pacchetto) e una propria etichetta:

| Etichetta | Dimensione | Uso |
|---|---|---|
| `doughnut-forge v3 commit` | 32 | l'impegno della chiave, conservato nell'intestazione |
| `doughnut-forge v3 meta` | 32 | K_meta: sigilla i metadati (un messaggio, nonce a zero) |
| `doughnut-forge v3 chunk` | 32 | K_chunk: sigilla ogni segmento (nonce a contatore) |
| `doughnut-forge v3 trailer` | 32 | K_trailer: sigilla il blocco del firmatario (un messaggio, nonce a zero) |

**Perché un impegno.** Altrimenti un mittente potrebbe costruire un pacchetto i cui slot danno a destinatari diversi chiavi del pacchetto diverse, così che ognuno veda un contenuto diverso sotto le stesse firme. Chi legge confronta l'impegno conservato con quello che calcola dalla chiave che ha aperto, in tempo costante (impiegando lo stesso tempo qualunque siano i byte, così i tempi non rivelano nulla), prima di aprire qualsiasi altra cosa; una mancata corrispondenza fa rifiutare il pacchetto. L'impegno si trova dentro l'intestazione, di cui viene calcolato l'hash e che viene firmata.

A parte le copie chiuse della chiave del pacchetto negli slot di chiave, l'impegno è l'unico valore dell'intestazione calcolato direttamente dalla chiave del pacchetto. Conservarlo è sicuro: HKDF è a senso unico, la sua etichetta lo tiene separato da ogni chiave creata dalla stessa chiave del pacchetto, e la chiave del pacchetto è nuova per ogni pacchetto. Un test controlla che i byte conservati non condividano alcuna sequenza di 8 byte con la chiave del pacchetto o con una qualsiasi delle tre sottochiavi create da essa (sezione 11.6).

### 4.6 Parte C: segmenti

Il carico utile è: i byte grezzi di un file; una cartella impacchettata come archivio tar (formato GNU) con il percorso relativo, la dimensione, l'ora dell'ultima modifica e i permessi di ogni file, e su Mac, iPhone, iPad e Android i suoi ID numerici di utente e gruppo (zero su Windows); oppure il testo UTF-8 di una nota. Viene compresso con Zstandard (chi legge accetta qualsiasi flusso Zstandard valido; chi scrive usa il livello −3, multithread), poi diviso in segmenti di al massimo 1 MiB. La compressione viene prima della crittografia perché i dati crittografati sembrano casuali e non si possono comprimere dopo; che cosa significhi questo per la dimensione che un osservatore vede è nell'avvertenza sui metadati nella sezione 8.2.

| Dimensione | Campo |
|---|---|
| 1 | flag: 0x01 = ne seguono altri, 0x02 = finale |
| 4 | len: lunghezza del testo cifrato, al massimo 1 MiB |
| len | testo cifrato |
| 16 | tag GCM |

```
H_hdr   = SHA-512(Part A || Part B)
nonce_i = 4 zero bytes || i (u64 BE)
AAD_i   = H_hdr || i (u64 BE) || flag || len (u32, as on the wire)
T       = SHA-512 over every chunk's bytes (flag || len || ciphertext || tag), in order
```

`i` conta da 0. `chunk_count` (sezione 4.7) è il numero dei segmenti, compreso quello finale. Chi scrive riempie ogni segmento tranne l'ultimo con esattamente 1 MiB di dati compressi; l'ultimo contiene il resto e può essere vuoto (quando i dati compressi sono un multiplo esatto di 1 MiB). Chi legge accetta qualsiasi lunghezza fino a 1 MiB.

- L'indice del segmento, il flag finale e la lunghezza sono tutti dentro il controllo di ogni segmento, e ogni segmento è legato all'intestazione esatta. Un segmento riordinato, un segmento contrassegnato a torto come finale, una lunghezza modificata o un segmento spostato da un altro pacchetto non si apre.
- L'indice è un contatore a 64 bit con un incremento controllato: si rifiuta di ricominciare da capo invece di riusare un nonce.
- L'ultimo segmento porta sempre il flag finale (può essere vuoto). Chi legge rifiuta qualsiasi altro valore del flag, un segmento dopo quello finale, una lunghezza oltre 1 MiB (prima di leggerlo) e un pacchetto che finisce prima del suo segmento finale. Un pacchetto troncato al confine di un qualsiasi segmento viene quindi rifiutato.

### 4.7 Parte D: trailer e firme (7.331 byte)

```
M        = "doughnut-forge v3 package" || 0x00 || H_hdr || T || chunk_count (u64 BE)
ed_sig   = Ed25519.Sign(sender's Ed25519 key, M)
dsa_sig  = ML-DSA-87.Sign(sender's ML-DSA-87 key, M, context "doughnut-forge v3 package", hedged)
block    = Ed25519 public key (32) || ML-DSA-87 public key (2,592)
           || ed_sig (64) || dsa_sig (4,627)                                  = 7,315 bytes
trailer  = AES-256-GCM(K_trailer, 12 zero bytes, block,
                       AAD = H_hdr || T || chunk_count (u64 BE))              = 7,331 bytes
```

- **Le firme coprono il contenuto.** M include l'hash dell'intestazione (quindi ogni slot, l'impegno e i metadati sigillati), la trascrizione di ogni segmento e il numero dei segmenti. Ogni destinatario conosce la chiave del pacchetto, quindi un destinatario potrebbe ricostruire i segmenti; ma senza le chiavi private del mittente non può creare firme valide. (Nell'engine 2 la firma copriva solo l'intestazione.)
- **Entrambe le firme devono essere valide.** Ed25519 è controllata in modalità rigorosa; ML-DSA-87 con il suo contesto.
- **Solo i destinatari vedono chi ha firmato.** Il blocco del firmatario è sigillato con una chiave creata dalla chiave del pacchetto, quindi le chiavi pubbliche del mittente restano nascoste a chiunque non possa aprire il pacchetto.
- **Nulla può seguire il trailer.** Qualsiasi byte dopo di esso fa rifiutare il pacchetto.

### 4.8 L'ordine dei controlli di chi legge

<figure class="diagram">
<svg viewBox="0 0 900 586" role="img" aria-labelledby="reader-title">
<title id="reader-title">L&#39;ordine in cui l&#39;app controlla un file v3 prima di conservarne qualcosa</title>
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
<text x="200" y="37">1. Leggere il magic e l&#39;engine</text>
<text x="200" y="95">2. Suite nota? Intestazione fino a 10 MiB?</text>
<text x="200" y="145">3. Dividere l&#39;intestazione con esattezza: numero di slot arrotondato,</text>
<text x="200" y="161">lunghezze esatte degli slot, metadati che finiscono a header_len</text>
<text x="200" y="211">4. Provare gli slot con l&#39;identità della persona finché uno si apre</text>
<text x="200" y="269">5. Controllare l&#39;impegno della chiave, in tempo costante</text>
<text x="200" y="327">6. Creare sottochiavi, aprire metadati, controllare il riempimento</text>
<text x="200" y="385">7. Aprire ogni segmento in un output temporaneo, non ancora nominato</text>
<text x="200" y="435">8. Esigere il segmento finale, il trailer di 7.331 byte,</text>
<text x="200" y="451">poi la fine del file</text>
<text x="200" y="501">9. Aprire il trailer; entrambe le firme devono essere valide</text>
<text x="200" y="559">10. Solo ora nominare l&#39;output, poi decidere come mostrare il mittente</text>
<text x="10" y="62" font-size="12" fill="#64748b">suite sconosciuta</text>
<text x="20" y="87">Creato con una</text>
<text x="20" y="103">versione più recente</text>
<text x="10" y="178" font-size="12" fill="#64748b">nessuno slot si apre</text>
<text x="20" y="203">Impossibile</text>
<text x="20" y="219">aprire questo file</text>
<text x="720" y="270" font-size="12" fill="#64748b">qualsiasi errore</text>
<text x="730" y="302">Rifiutato: output</text>
<text x="730" y="320">temporaneo rimosso,</text>
<text x="730" y="338">nulla conservato</text>
</g></svg>
</figure>

1. Leggere il magic e l'engine; passare l'engine 3 al lettore v3.
2. Controllare che la suite sia nota (altrimenti «Creato con una versione più recente») e che header_len sia al massimo 10 MiB.
3. Leggere l'intera intestazione e dividerla con esattezza: il numero di slot deve essere un numero arrotondato; il kind di ogni slot deve essere 1 o 2 e la sua lunghezza esatta; i metadati sigillati devono finire esattamente a header_len.
4. Provare gli slot in ordine con l'identità della persona, prima con la sua chiave X25519 v3, poi con la sua chiave di prima della v3 (solo in memoria), fermandosi al primo che si apre. Quello slot dà la chiave del pacchetto; se nessuno si apre, il pacchetto viene rifiutato («Impossibile aprire questo file»).
5. Controllare l'impegno della chiave, in tempo costante. Una mancata corrispondenza fa rifiutare il pacchetto.
6. Creare le sottochiavi. Aprire i metadati con i loro dati associati; controllarne esattamente il riempimento.
7. Leggere i segmenti in flusso, controllando di ognuno flag, lunghezza e tag, in un file o una cartella **temporanei** chiamati `.forge-partial-…` nella cartella di destinazione su Mac e Windows (nascosti su Mac dal punto iniziale; visibili in Esplora file di Windows durante l'apertura), oppure nella cartella privata dell'app su iPhone, iPad e Android, che l'app non mostra né nomina. Una nota viene invece aperta in memoria.
8. Dopo il carico utile, leggere e controllare gli eventuali segmenti rimanenti; esigere il segmento finale; leggere il trailer di 7.331 byte; esigere la fine del file.
9. Aprire il trailer e controllare entrambe le firme.
10. Solo ora dare all'output il suo nome (o restituire il testo della nota), poi decidere come mostrare il mittente (sezione 7).

Qualsiasi errore in qualsiasi passaggio rimuove l'output temporaneo; non si conserva nulla. Un'eccezione, scelta di proposito, è una cartella la cui apertura la persona interrompe a metà (sezione 7.4). Anche uscire normalmente dall'app su Mac o Windows mentre un file si sta aprendo rimuove l'output temporaneo. Su iPhone, iPad e Android, chiudere l'app dal selettore delle app, o la chiusura dell'app da parte del sistema in background, la termina all'istante; l'output temporaneo resta allora nella cartella privata dell'app fino al successivo avvio dell'app, quando la cartella viene svuotata.

Su Mac e Windows, se l'app stessa viene fermata durante l'apertura (un arresto anomalo o un'uscita forzata), nella cartella di destinazione può restare un file o una cartella temporanei chiamati `.forge-partial-…` (nascosti su Mac, visibili su Windows), che contengono la parte già decrittografata, prima che le firme fossero controllate. Prima di creare l'output temporaneo, l'app salva una piccola registrazione di esso nella propria cartella dei dati: la cartella di destinazione, il nome temporaneo, se si tratta di un file o di una cartella e, su Mac, l'accesso che il sistema ha concesso a quella cartella. La registrazione non contiene alcun segreto né il nome di ciò che si sta aprendo; se non può essere salvata, non si apre nulla. Quando il lavoro finisce in qualsiasi modo, o l'app esce normalmente, la registrazione se ne va insieme all'output temporaneo. All'avvio successivo l'app, in background e senza bisogno che l'identità sia sbloccata, rimuove ogni output temporaneo registrato da un'esecuzione precedente ormai terminata, poi la sua registrazione; i nuovi lavori registrano solo nella cartella della propria esecuzione, quindi questa pulizia non li tocca mai. Rimuove solo ciò che una registrazione indica, dentro la cartella registrata, mai attraverso un collegamento; un elemento `.forge-partial-…` senza registrazione (per esempio uno lasciato da una versione più vecchia) viene lasciato stare. Se la cartella non è raggiungibile (un'unità rimossa, un accesso negato) o l'elemento non può essere rimosso, la registrazione viene conservata e si riprova a ogni avvio, e su Mac e Windows la persona viene informata della cartella in cui si trova l'elemento, dopo uno sblocco, una volta terminata la pulizia all'avvio, a ogni avvio finché l'elemento non è sparito; questo messaggio non si può disattivare. La crittografia registra il proprio output temporaneo nello stesso modo; quell'output contiene solo byte crittografati, quindi viene rimosso, o si riprova all'avvio successivo, senza alcun messaggio, e non viene mai mostrato. Su iPhone, iPad e Android l'output temporaneo si trova nella cartella privata dell'app, che l'app svuota a ogni avvio.

Un pacchetto può decomprimersi in qualcosa di molto più grande di sé, quindi durante l'apertura si tiene d'occhio il dispositivo stesso, non il pacchetto. Mentre scrive un file, e prima di ogni file dentro una cartella (contato alla sua dimensione intera, almeno un blocco del disco), l'app controlla lo spazio libero dove scrive; si ferma con «Spazio insufficiente» prima che rimangano meno di 500 MiB o del 5% del volume, a seconda di quale valore sia più piccolo, e rimuove tutto ciò che ha scritto per quel pacchetto. Una nota viene aperta in memoria: nel nuovo formato il suo trailer ed entrambe le firme vengono controllati prima che una qualsiasi parte di essa venga decompressa, e in ogni formato l'app controlla la memoria libera man mano che la nota decompressa cresce, e si ferma con «Memoria insufficiente» prima che la nota, e la copia mostrata sullo schermo, lascino meno di 256 MiB (su iPhone e iPad, la memoria che iOS concede all'app); la memoria da cui la nota è cresciuta viene cancellata. Lo spazio libero viene letto di nuovo dopo al massimo 64 MiB scritti, quindi il margine vale con una tolleranza di circa quella quantità, e non tiene conto di un'altra app che riempia il disco nello stesso momento; su un dispositivo che non sa indicare lo spazio o la memoria liberi, non si rifiuta nulla. Questi margini sono uguali per ogni pacchetto e dipendono solo dal dispositivo: non c'è alcun limite alla dimensione di un file, di una cartella o di una nota, e uno di qualsiasi dimensione si apre su un dispositivo che ha spazio sufficiente.

<details class="checked">
<summary>Come viene controllato</summary>

Test automatici controllano la struttura di un pacchetto byte per byte rispetto a questa descrizione, e controllano le regole di riempimento, gli slot fittizi e il mescolamento (in 60.000 mescolamenti di tre elementi, ognuno dei sei ordini possibili deve comparire con frequenza uguale entro un margine stretto). Due pacchetti sigillati dallo stesso file non devono avere nulla in comune tranne la struttura.

Altri test automatici danneggiano di proposito dei pacchetti ed esigono che ogni pacchetto danneggiato venga rifiutato senza conservare nulla: troncano i pacchetti al confine di ogni segmento, dentro un segmento, al trailer e un byte prima della fine; aggiungono un byte dopo la fine; provano ogni altro valore del flag di ogni segmento; cambiano singoli byte nel sale, in ogni slot, nell'impegno, nei metadati, nella lunghezza, nel contenuto e nel tag di ogni segmento, e nel trailer; riordinano i segmenti; spostano un segmento o uno slot da un altro pacchetto; indicano una suite sconosciuta e lunghezze costruite ad arte; e usano un numero di slot che non è un numero arrotondato. Inoltre mescolano una seconda chiave (un pacchetto costruito in modo che slot diversi diano chiavi diverse), fanno ricostruire a un destinatario il contenuto sotto le firme del mittente e falsificano una chiave X25519 debole. Ognuno di questi pacchetti viene rifiutato. Il contatore che si rifiuta di ricominciare da capo e il rifiuto di un segmento troppo lungo prima che venga letto hanno ciascuno i propri test, e un test legge il codice dell'app per controllare che l'impegno venga confrontato con una funzione di libreria a tempo costante e mai con un confronto ordinario.

</details>

---

## 5. Protezione dell'identità: blob dell'identità v2

**In breve.** Sul dispositivo, il segreto dell'identità è conservato solo in forma crittografata, chiuso sotto una chiave creata dalla password della persona. La v3 rende ogni tentativo di indovinare la password molto più costoso, e conserva quelle impostazioni insieme all'identità, così che in futuro possano essere alzate di nuovo. Le identità esistenti vengono aggiornate al successivo sblocco, senza alcun passaggio nuovo.

L'identità è conservata nel file delle impostazioni dell'app (`.forge-settings.dat`) come blob: il seme sigillato con AES-256-GCM sotto una chiave creata dalla password della persona. Il DID e il nome visualizzato stanno accanto a esso, in chiaro. Nessuna chiave privata o password è conservata in chiaro.

### 5.1 Versione 1 (ogni versione precedente)

Argon2id, 19 MiB (19.456 KiB), 2 passaggi, 1 corsia; un sale casuale di 16 byte; un nonce casuale di 12 byte; nessun dato associato. Le impostazioni sono fisse nel codice e non conservate nel blob, quindi non si sarebbero mai potute alzare.

### 5.2 Versione 2 (v3)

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

- L'identità è conservata sotto la chiave `master_identity` di `.forge-settings.dat`, come oggetto JSON con `did`, il nome visualizzato (`alias`) e `vault` (il blob qui sopra) uno accanto all'altro. Il DID legato nell'AAD è quella stringa `did` conservata, in UTF-8.
- `salt` sono i 16 byte in Base64 standard senza riempimento (la forma «B64» di PHC); Argon2 riceve i 16 byte decodificati. `nonce` e `ciphertext` sono array JSON di numeri, uno per byte. La versione 1 usa gli stessi formati dei campi, senza `v` e `kdf`.

| Impostazione | Versione 1 | Versione 2 (nuova impostazione predefinita) |
|---|---|---|
| Memoria | 19 MiB | 256 MiB |
| Passaggi | 2 | 3 |
| Corsie | 1 | 1 |
| Sale | 16 byte, casuale | 16 byte, casuale, nuovo a ogni avvolgimento |
| Legato a | nulla | versione, impostazioni di Argon2, DID |

- **Le impostazioni viaggiano con il blob.** Chi legge usa sempre le impostazioni del blob stesso, quindi l'impostazione predefinita può essere alzata in futuro per i nuovi blob senza un'altra versione.
- **Limiti.** Chi legge accetta solo Argon2id versione 0x13 (19, come conservato in `ver`) con da 64 a 512 MiB di memoria, da 3 a 10 passaggi e da 1 a 8 corsie, e lo controlla prima di fare qualsiasi lavoro. Un file delle impostazioni costruito ad arte non può né abbassare il costo sotto 64 MiB e 3 passaggi (la più bassa delle due impostazioni raccomandate dalla RFC 9106, che indica anche 4 corsie; l'app ne usa 1) né alzarlo sopra 512 MiB e 10 passaggi; al limite superiore di questo intervallo un telefono lento o con poca memoria può impiegare molti secondi, o restare a corto di memoria.
- **Legato alla propria identità.** I dati associati legano il blob alla sua versione, alle sue impostazioni e al suo DID, quindi un blob spostato su un'altra identità, o con le impostazioni abbassate, non si apre più.
- **Le versioni più recenti vengono indicate.** Un blob con una versione più recente della 2 viene segnalato come creato da una versione più recente; un blob senza versione è la versione 1.

### 5.3 Aggiornamento al successivo sblocco, senza alcun passaggio nuovo

1. La persona sblocca come al solito, con la password oppure con l'impronta digitale, il volto, Face ID o Touch ID dove disponibili (questi restituiscono la stessa password dall'archivio protetto della piattaforma; quell'archivio non viene modificato).
2. Il nucleo Rust legge da solo l'identità conservata nel file delle impostazioni; ignora qualsiasi cosa inviino le schermate.
3. A ogni sblocco il nucleo controlla il DID conservato rispetto al seme. Se il blob è la versione 1, oppure il DID conservato non è il DID v3 del seme (il suo DID di prima della v3, sezione 2.3; oppure un DID che il seme non crea, come in un file modificato o danneggiato), il nucleo lo avvolge di nuovo come versione 2 legata al DID v3 del seme con un sale e un nonce nuovi, apre il nuovo blob in memoria e controlla che dia lo stesso seme (in tempo costante). Il DID conservato viene sostituito dal DID v3 nello stesso salvataggio; un DID non viene mai preso dal file.
4. Solo allora il nuovo blob viene salvato, con una sostituzione atomica del file delle impostazioni (il nuovo file sostituisce del tutto quello vecchio, oppure non cambia nulla), sotto il blocco delle impostazioni, e solo se l'identità conservata è ancora quella che è stata aperta.
5. Se qualcosa non riesce, il blob conservato resta com'era e lo sblocco riesce comunque, con il DID v3 sullo schermo; lo sblocco successivo riprova.

Creare un'identità, ripristinarla dalle parole di recupero e reimpostare la password producono un blob versione 2, che il nucleo salva da sé; le schermate non inviano mai un'identità da salvare.

Il costo, una sola volta, è di due esecuzioni di Argon2 in più durante quel primo sblocco.

### 5.4 Che cosa cambia e che cosa non cambia

- Un blob versione 1 resta sul dispositivo finché l'identità non viene sbloccata per la prima volta nella nuova versione.
- Su Mac, iPhone e iPad il file delle impostazioni è contrassegnato per essere escluso dai backup del dispositivo, e Android non permette alcun backup dell'app. Una copia del file delle impostazioni fatta con altri mezzi prima dell'aggiornamento contiene ancora il blob versione 1.
- Argon2id alza il costo di ogni tentativo; non può salvare una password debole. Chiunque abbia il file delle impostazioni può tentare di indovinare le password offline.

<details class="checked">
<summary>Come viene controllato</summary>

Test automatici sbloccano un'identità versione 1 e controllano che venga salvata come versione 2; fanno fallire l'aggiornamento di proposito e controllano che l'identità versione 1 resti e che lo sblocco riesca comunque; controllano che il salvataggio sia una sostituzione atomica; e cambiano l'identità conservata tra lo sblocco e il salvataggio, controllando che nulla venga sovrascritto. I file delle impostazioni con impostazioni di Argon2 sotto il minimo o sopra il massimo vengono rifiutati prima di fare qualsiasi lavoro, e un blob le cui impostazioni sono state abbassate non si apre. Ogni avvolgimento prende un sale e un nonce nuovi. Le impostazioni della versione 1 sono fissate nei test, e un'identità versione 1 congelata, presa da una versione rilasciata, si sblocca ancora. Su Mac, iPhone e iPad, i test controllano che il file delle impostazioni sia contrassegnato per essere escluso dai backup dopo la sua prima memorizzazione, dopo una reimpostazione della password e dopo essere stato svuotato. Altri test conservano un'identità versione 1 sotto un DID che il suo seme non crea e controllano che lo sblocco la riscriva come versione 2 sotto il DID proprio del seme, che un'identità versione 2 già sotto il proprio DID venga lasciata com'è, e che un'identità versione 2 conservata sotto un altro DID non si sblocchi.

</details>

---

## 6. Schede contatto e codici contatto

**In breve.** Una scheda contatto è un piccolo file che una persona condivide perché altri possano inviarle file. La nuova scheda porta le nuove chiavi post-quantistiche ed è firmata due volte. Il codice contatto, 16 caratteri da confrontare di persona o durante una chiamata, ora copre le chiavi di firma della persona oltre alla sua identità, quindi il codice di tutti cambia una volta.

Una scheda contatto è un piccolo file (`.vltc2`). È firmata ma non crittografata: contiene solo un nome visualizzato e chiavi pubbliche. Una scheda v1 è ciò che l'app chiama scheda vecchia; una scheda v2 è una nuova scheda.

### 6.1 Scheda v1 e codice contatto v1 (versioni precedenti)

```
"VLTC" || 0x01 || name length (u16 BE) || name || DID length (u16 BE) || DID
       || Ed25519 public key (32) || Ed25519 signature (64)
```

La firma copre ogni byte che la precede, senza etichetta, ed è controllata con il controllo Ed25519 semplice (non quello rigoroso).

Il codice contatto v1 è `SHA-256("doughnut-forge contact-code v1" || DID)`, primi 10 byte (80 bit), scritti come 16 caratteri base32 di Crockford in quattro gruppi di quattro (senza I, L, O o U, così che nessuna coppia di caratteri si confonda facilmente).

**Il suo limite.** Il codice v1 copre solo il DID, non la chiave di firma. Qualcuno potrebbe creare una scheda con il DID di un'altra persona e la propria chiave di firma, e questa mostrerebbe lo stesso codice. Nella v3, la chiave di firma di una scheda v1 non fa mai di nessuno un mittente indicato per nome (sezione 7).

### 6.2 Scheda v2

| Dimensione | Campo |
|---|---|
| 4 | `VLTC` |
| 1 | versione 0x02 |
| 2 | suite (BE) = 1 |
| 2 + n | lunghezza del nome (BE) e nome in UTF-8 |
| 2 + n | lunghezza del DID (BE) e DID |
| 32 | chiave pubblica Ed25519 |
| 2.592 | chiave pubblica ML-DSA-87 |
| 1.568 | chiave pubblica ML-KEM-1024 |
| 64 | firma Ed25519 |
| 4.627 | firma ML-DSA-87 |

Una scheda v2 occupa circa 10,6 KB.

- Entrambe le firme coprono `"doughnut-forge contact card v2" || 0x00 ||` ogni byte dal magic alla fine della chiave ML-KEM-1024. Ed25519 è controllata in modalità rigorosa; ML-DSA-87 usa il contesto `doughnut-forge card v2` e la firma hedged. Entrambe devono essere valide.
- La lettura di una scheda rifiuta: qualsiasi cosa che non sia versione 2, suite 1; una scheda troncata o byte dopo di essa; una delle due firme non valida; un DID che non si riesce ad analizzare; una chiave ML-KEM-1024 che non supera il controllo degli input della FIPS 203.
- La chiave ML-KEM-1024 è coperta dalle firme: una chiave modificata le fa fallire.
- L'app crea una scheda v2 solo per l'identità della persona stessa, firmata con le sue due chiavi di firma. Una scheda che crea per il DID di chiunque altro resta v1.

**Che cosa mostra una scheda v2 valida.** Che la scheda è integra ed è stata firmata dalle due chiavi di firma che contiene. Non mostra di chi sia la scheda: il DID non copre le chiavi di firma, quindi anche una scheda con il DID di una persona e le chiavi di un'altra può essere valida. È a questo che serve il codice contatto.

### 6.3 Codice contatto v2

```
SHA-256("doughnut-forge contact-code v2" || DID length (u16 BE) || DID
        || Ed25519 public key || ML-DSA-87 public key)
first 10 bytes, as 16 Crockford base32 characters
```

Per entrambe le versioni del codice, i primi 80 bit del digest vengono letti come big-endian e divisi in 16 gruppi di 5 bit, dal più significativo; ogni gruppo sceglie un carattere da `0123456789ABCDEFGHJKMNPQRSTVWXYZ`. Il codice viene mostrato come quattro gruppi di quattro caratteri, separati da spazi.

Il codice v2 copre il DID ed entrambe le chiavi di firma. Una scheda con il DID di qualcuno ma le chiavi di un'altra persona mostra un codice diverso. Creare una scheda diversa che mostri lo stesso codice significa trovare un secondo input per uno SHA-256 accorciato a 80 bit, circa 2^80 operazioni per un computer classico. Una ricerca quantistica abbasserebbe questo valore a circa 2^40, quindi per ora il codice è un aiuto per confrontare le schede, non una prova solida contro un attaccante del genere. La chiave ML-KEM-1024 non è nel codice; è legata alla scheda dalle due firme, le cui chiavi il codice copre.

Il codice è utile solo quando due persone lo confrontano attraverso un canale di cui si fidano (di persona, o durante una chiamata in cui si riconoscono dalla voce). L'app lo mostra; non può confrontarlo al posto loro.

### 6.4 Nell'app

- L'importazione di una scheda v2 la controlla come descritto sopra e conserva le nuove chiavi come campi facoltativi nell'archivio contatti crittografato; il formato del file dell'archivio contatti non cambia.
- La schermata Identità della persona mostra solo il codice v2. Un contatto noto solo tramite una scheda vecchia mostra il suo vecchio codice con «Scheda vecchia: chiedine una nuova».
- Una nuova scheda con il DID di un contatto, ma con chiavi diverse da quelle già conservate per quel contatto, viene rifiutata, come nelle versioni precedenti. Un contatto noto tramite una nuova scheda non viene mai riportato a una scheda vecchia, qualunque sia la strada da cui arriva una scheda.
- La scheda 3.0.0 di un contatto ha un nuovo DID. La finestra «Aggiorna scheda contatto», aperta dall'etichetta «Scheda vecchia: chiedine una nuova» di un contatto noto solo tramite una scheda vecchia, accetta una nuova scheda e sostituisce con essa il contatto, mantenendo il nome del contatto e il suo posto nell'elenco. Non può sapere di chi sia la scheda, quindi la finestra mostra poi il codice contatto della nuova scheda con le due righe per confrontarlo, come quando si aggiunge una scheda. Se la nuova scheda ha il DID del contatto stesso, la finestra aggiunge invece le chiavi della scheda al contatto, e ne mostra il codice contatto con le stesse due righe. Rifiuta una scheda vecchia con «Scheda vecchia: chiedine una nuova». Se la nuova scheda è già stata aggiunta come contatto separato, dice: «Questa scheda è già nei tuoi Contatti come contatto separato. Rimuovi questo contatto per tenere solo quello nuovo.» Una nuova scheda si può anche aggiungere con «Aggiungi contatto», come contatto separato.
- La finestra «Condividi scheda contatto» dice: «Chi ha una versione precedente di Doughnut Forge deve aggiornarla prima di poter aggiungere questa scheda.»
- Le schede v1 si importano ancora esattamente come prima.
- Quando viene aggiunta una nuova scheda, la conferma mostra il nome e il codice contatto del contatto, chiede alla persona di controllarlo rispetto a quello sulla schermata Identità del contatto stesso, e dice di rimuovere il contatto se i codici sono diversi. Quando si aggiungono più schede insieme, il codice di ogni scheda viene mostrato prima che vengano aggiunte. Una scheda vecchia non mostra alcun codice. L'aggiunta non viene mai bloccata.
- Ogni persona condivide la propria scheda ancora una volta, così i suoi contatti ricevono le nuove chiavi. Fino ad allora, i suoi file v3 mostrano «Il mittente non è nei tuoi Contatti, oppure la sua scheda contatto non è aggiornata.» Questo perché la scheda vecchia contiene la chiave di firma di prima della v3, che la v3 non usa più, quindi la persona non viene indicata per nome.

**Archivio contatti.** I contatti di ogni identità sono conservati in un unico file, `contacts-<16 hex characters>.vlts`, il cui nome viene dalla chiave per il nome file dell'archivio contatti (sezione 2.2):

```
"VLTS" || version (u16 LE) = 1 || nonce (12 random bytes, fresh on every save)
       || AES-256-GCM(contact-store key, nonce, JSON list of contacts) with its 16-byte tag
AAD = "VLTS" || version (u16 LE)
```

La chiave dell'archivio contatti è la chiave HKDF di 32 byte della sezione 2.2.

<details class="checked">
<summary>Come viene controllato</summary>

Test automatici costruiscono schede e poi cambiano a turno ogni chiave e ogni firma, troncano le schede, aggiungono byte dopo la fine, indicano una versione o una suite sbagliata, un DID che non si riesce ad analizzare e una chiave ML-KEM che non supera il controllo degli input dello standard; ognuna di queste schede viene rifiutata. Altri test controllano che entrambe le firme coprano esattamente il messaggio descritto qui con il suo contesto, che il controllo Ed25519 sia rigoroso e che la firma ML-DSA sia hedged. I test del codice contatto controllano il suo formato (quattro gruppi di quattro, solo caratteri facili da leggere), che la stessa identità dia sempre lo stesso codice, che identità diverse diano codici diversi e che il codice v2 cambi quando cambia una delle due chiavi di firma. Una scheda v2 congelata viene riletta con nome, DID e chiavi, e una scheda v1 congelata, presa da una versione rilasciata, si importa ancora.

</details>

---

## 7. Chi lo ha inviato: il mittente e i suoi limiti

**In breve.** L'app indica un contatto come mittente solo quando il file è firmato con le chiavi della nuova scheda di quel contatto. Altrimenti mostra che il mittente è sconosciuto, e i file nei formati precedenti mostrano sempre un mittente sconosciuto. Il nome è affidabile solo quanto la scheda: confronta il codice contatto.

### 7.1 Chi può essere indicato come mittente

Dopo che un pacchetto v3 ha superato ogni controllo della sezione 4.8, comprese entrambe le firme, l'app decide come mostrare il mittente:

| Pacchetto | Firmatario | Mostrato come | Che cosa dice lo schermo |
|---|---|---|---|
| v3 | entrambe le chiavi sono della persona stessa | la persona | «Da te» |
| v3 | la chiave Ed25519 della persona stessa con una chiave ML-DSA-87 diversa | mittente sconosciuto | «Il mittente non è nei tuoi Contatti, oppure la sua scheda contatto non è aggiornata.» e «Se non te lo aspettavi, chiedi conferma alla persona che l'ha inviato prima di aprirlo o usarlo.» |
| v3 | entrambe le chiavi corrispondono alle chiavi della scheda v2 di un contatto | indicato come quel contatto | «Da» e il nome del contatto |
| v3 | la chiave Ed25519 di un contatto noto solo tramite una scheda vecchia (in pratica solo un file creato da una versione di prova della v3 prima della correzione della sezione 8, che firmava con la chiave di prima della v3: i file della 3.0.0 sono firmati con la nuova chiave, che nessuna scheda vecchia contiene, quindi rientrano nella riga «chiunque altro») | mittente sconosciuto; mai indicato per nome | «Mittente non mostrato» e «La scheda contatto del mittente non è aggiornata. Chiedigli la nuova scheda, così i suoi file potranno mostrarne il nome.» |
| v3 | chiunque altro | mittente sconosciuto | «Il mittente non è nei tuoi Contatti, oppure la sua scheda contatto non è aggiornata.» e «Se non te lo aspettavi, chiedi conferma alla persona che l'ha inviato prima di aprirlo o usarlo.» |
| engine 1, engine 2 | chiunque | mittente sconosciuto | «Mittente non mostrato» e «Questo file è stato creato con una versione precedente di Doughnut Forge, quindi non indica chi lo ha inviato.» |

Il nucleo decide la riga e la comunica alla schermata; la schermata cerca soltanto il nome del contatto a partire dal DID che il nucleo le dà, e mostra «Mittente non mostrato» se quel contatto non è più nell'elenco. La guida su iPhone, iPad e Android dice la stessa cosa: solo i file creati con Doughnut Forge 3.0 o versioni successive possono mostrare chi li ha inviati, e solo quando la scheda contatto del mittente è aggiornata. L'Ispettore file dice che il mittente si può vedere solo per i file creati con Doughnut Forge 3.0 o versioni successive.

Solo la v3 può indicare un mittente per nome, e solo quando una scheda v2 lega entrambe le chiavi di firma a un contatto.

### 7.2 Che cosa significa «indicato come contatto», e che cosa non significa

Significa: questo pacchetto, la sua intestazione e ogni byte del suo contenuto sono stati firmati dalle due chiavi di firma arrivate con la scheda che la persona ha importato per quel contatto, e da allora nulla è cambiato.

Non significa:

- **Che la scheda appartenga a quella persona.** Questo vale solo quanto il confronto tra il codice contatto della scheda e quello sulla schermata Identità della persona stessa; l'app mostra il codice quando la scheda viene aggiunta o aggiornata, e nella riga del contatto (sezione 6.4).
- **Che il dispositivo del mittente non fosse compromesso.** Chiunque abbia il seme, le parole di recupero o il dispositivo sbloccato del mittente può firmare al suo posto.
- **Quando è stato inviato.** I pacchetti v3 non portano alcuna data firmata.
- **Che il mittente lo intendesse per questa persona.** La firma copre il pacchetto nel suo insieme, compresi tutti i suoi slot, non un singolo destinatario.

### 7.3 Che cosa significa «mittente sconosciuto»

Il pacchetto si è aperto ed entrambe le firme sono risultate valide, ma le chiavi di firma non appartengono alla persona né ad alcun contatto noto tramite una scheda v2; oppure il pacchetto è in un formato precedente, che non può indicare il proprio mittente; oppure le firme non sono state raggiunte (sezione 7.4). Un pacchetto da mittente sconosciuto viene mostrato con un avviso, non rifiutato: il contenuto è integro per quanto riguarda i controlli propri del pacchetto, ma nulla dice chi lo ha creato.

Nella v3 l'avviso arriva alla fine dell'apertura, una volta controllate le firme, non all'inizio.

### 7.4 Una cartella interrotta a metà

Quando la persona interrompe a metà l'apertura di una cartella grande, i file già completati vengono conservati, il resto del pacchetto non viene letto e il trailer e le firme non vengono mai controllati. Il mittente viene allora mostrato come sconosciuto («Mittente non mostrato»), e lo schermo aggiunge: «Poiché la decrittografia è stata interrotta, l'app non ha potuto controllare chi ha inviato questa cartella.»

I file conservati hanno superato i controlli AES-GCM dei loro segmenti, quindi sono esattamente ciò che ha scritto qualcuno in possesso della chiave del pacchetto. Potrebbe essere il mittente, o qualsiasi altro destinatario dello stesso pacchetto. Solo un pacchetto aperto per intero ha le firme controllate.

(Interrompere la *crittografia* di una cartella è diverso: il pacchetto viene completato e firmato, e contiene solo i file fatti prima dell'interruzione.)

### 7.5 Non ripudiabilità: i destinatari possono mostrare agli altri chi ha firmato

Le firme v3 sono normali firme digitali sul pacchetto. Un destinatario può mostrare il pacchetto, insieme alla sua chiave del pacchetto o al trailer aperto, a chiunque altro, e quella persona può controllare che le chiavi del firmatario abbiano firmato esattamente quell'intestazione e quel contenuto. La firma resta controllabile da chiunque abbia il pacchetto o il blocco del firmatario aperto; prova quali chiavi hanno firmato, e le collega a una persona solo nella misura in cui lo fa la scheda contatto di quella persona (sezione 7.2). È il prezzo di una firma che copre il contenuto; la v3 lo sceglie perché un destinatario non possa cambiare ciò che un firmatario ha detto. Chi ha bisogno di messaggi che possa negare in seguito non dovrebbe affidarsi a Doughnut Forge per questo.

Gli estranei che non possono aprire il pacchetto non possono vedere chi lo ha firmato: il blocco del firmatario è crittografato (sezione 4.7).

<details class="checked">
<summary>Come viene controllato</summary>

Test automatici controllano ogni riga della tabella della sezione 7.1: il pacchetto della persona stessa; entrambe le chiavi devono corrispondere (una sola chiave corrispondente non basta); un contatto noto solo tramite una scheda vecchia mostrato come sconosciuto, con la richiesta della nuova scheda; un estraneo mostrato come sconosciuto; e ogni formato precedente mostrato sempre come sconosciuto. Un altro test fa ricostruire a un destinatario il contenuto di un pacchetto sotto le firme originali, e il pacchetto viene rifiutato. Una cartella interrotta a metà conserva i file completati e mostra il mittente come sconosciuto. Un pacchetto con un trailer modificato non conserva nulla. Altri test controllano che cosa il nucleo comunica alle schermate per ogni riga (viene trasmessa solo l'identità di un contatto indicato per nome, e nulla per un file che non si è aperto), e mostrano sia le finestre desktop sia quelle del telefono per ogni riga, controllando le parole qui sopra e che nessuna schermata dichiari il mittente come accertato.

</details>

---

## 8. Modello delle minacce

**In breve.** Un modello delle minacce elenca chi potrebbe attaccare, che cosa potrebbe fare e che cosa lo ferma. La v3 è progettata contro chi entra in possesso di file, li modifica, o li registra ora per attaccarli in futuro con un computer quantistico. Non può proteggere un dispositivo già compromesso, i file una volta che i destinatari li hanno, né qualsiasi cosa da chi ha sia il dispositivo sia la sua password. La sezione inizia con una debolezza che è stata trovata e corretta prima del rilascio, e con ciò che essa significa ancora per le identità create in precedenza.

### Una debolezza trovata e corretta prima del rilascio

**Il difetto, in parole semplici.** In Doughnut Forge 2.0.0 e nelle versioni precedenti, il seme stesso (il segreto che le 24 parole di recupero mettono per iscritto) era usato direttamente come chiave X25519 dell'identità. La chiave pubblica corrispondente fa parte del DID dell'identità, che si trova su ogni scheda contatto che la persona condivide. Un computer quantistico abbastanza grande, se mai ne verrà costruito uno, potrebbe risalire da quell'unica chiave pubblica a un breve elenco di semi possibili e capire quale sia quello giusto. Dal seme potrebbe poi ricostruire ogni chiave dell'identità, comprese le chiavi post-quantistiche: potrebbe aprire ogni file sigillato per quell'identità e firmare al posto di quella persona. Per le identità, quindi, la metà post-quantistica del progetto non aggiungeva alcuna protezione contro un computer quantistico.

**Il dettaglio esatto.** Prima della v3, il segreto X25519 era il seme stesso di 32 byte (la libreria X25519 vi applica il clamping quando lo usa), e la sua chiave pubblica, X25519(seed), è la prima chiave di ogni DID (sezione 2.2). L'algoritmo di Shor (Shor's algorithm) su un computer quantistico, o qualsiasi altro modo di calcolare logaritmi discreti su Curve25519, dà lo scalare dopo il clamping, ma solo modulo l'ordine del gruppo. Il clamping sovrascrive 5 bit del seme (i bit 0, 1, 2, 254 e 255). Poiché uno scalare dopo il clamping è un multiplo di 8 e si trova tra 2^254 e 2^255, ogni valore modulo l'ordine del gruppo ha al massimo uno scalare possibile. Una chiave pubblica X25519 non mostra il proprio segno, quindi una chiave pubblica lascia al massimo 64 semi candidati. Ogni candidato si può controllare a basso costo con valori pubblici: la chiave pubblica ML-KEM-768 nello stesso DID, che è creata dal seme tramite HKDF, e le chiavi Ed25519, ML-DSA-87 e ML-KEM-1024 su una scheda v2. Il seme giusto viene trovato con certezza. Da esso derivano, tramite le loro etichette HKDF, le chiavi private ML-KEM-768, ML-KEM-1024 e ML-DSA-87 e la chiave dell'archivio contatti, oltre alla chiave Ed25519, che usava anch'essa il seme direttamente come chiave segreta RFC 8032. (La chiave pubblica Ed25519 da sola non rivelava il seme, perché lo scalare di firma di Ed25519 è creato dallo SHA-512 del seme.) Lo stesso vale per chiunque trovi un modo classico di calcolare logaritmi discreti su Curve25519.

**Come è stato trovato.** Il difetto è stato trovato da una revisione interna indipendente, svolta da revisori IA che non avevano visto il lavoro di progettazione, mentre controllavano questo documento rispetto al codice dell'app, ed è stato ritenuto fondato anche da un secondo revisore IA a cui non era stata comunicata la prima scoperta. Nessun audit esterno da parte di crittografi umani è stato ancora svolto.

**La correzione.** Nella v3, ogni chiave viene creata dal seme tramite HKDF-SHA256 con un'etichetta propria, e il seme non viene mai usato direttamente come chiave per nulla di nuovo; solo in memoria, per aprire ciò che era sigillato per la vecchia chiave. Le due chiavi che lo usavano direttamente ora hanno etichette proprie: `doughnut-forge v3 x25519 secret` per il segreto X25519 e `doughnut-forge v3 ed25519 seed` per la chiave segreta Ed25519, ognuna di 32 byte da HKDF-SHA256 senza sale (sezione 2.2). Ogni chiave pubblica che l'app pubblica è ora creata dal seme tramite HKDF, quindi nessun valore pubblico rivela il seme. Un logaritmo discreto sulla nuova chiave pubblica X25519 o Ed25519 dà solo il risultato HKDF di quella chiave; arrivare da lì al seme vorrebbe dire anche invertire HKDF-SHA256, quindi non ci sono semi candidati da controllare. Violare X25519 apre allora solo la metà X25519 di uno slot di chiave, e serve ancora la metà ML-KEM, come prevede il progetto ibrido. Le parole di recupero non cambiano, quindi nessuno fa un nuovo backup. Il DID e il codice contatto di ogni identità cambiano una volta (sezione 2.3). Per aprire i file sigillati per la vecchia chiave (i file creati prima della v3, e i nuovi file di chi ha ancora la scheda vecchia), l'app crea ancora la vecchia chiave X25519 dal seme, solo in memoria, e non la pubblica mai.

**Chi è coinvolto.** Le chiavi pubblicate da Doughnut Forge 2.0.0 e dalle versioni precedenti, e dalle versioni di prova della v3 create prima della correzione. La v3 è la prima versione con queste chiavi corrette. Tutto ciò che è stato pubblicato con le vecchie chiavi resta esposto. Ovunque il vecchio DID di un'identità sia stato scritto, qualcuno con un computer quantistico abbastanza grande potrebbe in futuro recuperare il seme di quell'identità, e con esso ogni chiave, vecchia e nuova. Il vecchio DID si trova, o fa da protezione:

- in ogni scheda contatto condivisa prima della correzione (schede v1, e schede v2 delle versioni di prova), e in qualsiasi DID mostrato, copiato o catturato in uno screenshot;
- nell'intestazione di ogni file in un formato precedente (engine 1), che indica in chiaro il DID di ogni destinatario;
- in ogni file inviato a un contatto che l'app conosce solo da una scheda vecchia (v1), compresi i file inviati con la v3: il suo slot di chiave è sigillato per la chiave X25519 nel vecchio DID di quel contatto, quindi resta esposto allo stesso modo; una nuova scheda della stessa identità non cambia questa situazione, la cambia solo il fatto che il contatto crei una nuova identità.

Per un'identità del genere, ciò aprirebbe ogni file sigillato per essa, in qualsiasi formato, compresi i file sigillati per le sue nuove chiavi dopo la v3, e permetterebbe all'attaccante di firmare al posto di quella persona. L'app non può richiamare un DID che è già uscito. Per queste identità, nuove parole di recupero (una nuova identità, con la sua nuova scheda condivisa di nuovo) sono l'unico rimedio. Le identità create con la v3, e le identità il cui vecchio DID non ha mai lasciato il dispositivo, non sono coinvolte.

### 8.1 Da che cosa la v3 è progettata per proteggere

| Attaccante | Protezione |
|---|---|
| Qualcuno che entra in possesso di un pacchetto (una chiavetta USB persa, un'email copiata, una cartella nel cloud) | Non può leggere il contenuto o il nome, capire se è un file o una cartella (una nota viaggia come testo, quindi mostra di essere una nota), vedere per chi è o chi lo ha firmato, né capire per quante persone è oltre il gradino arrotondato, tranne il numero esatto dei destinatari noti solo tramite una scheda vecchia (sezione 8.3) |
| Qualcuno che registra pacchetti ora per violarli in futuro con un computer quantistico | Ogni scambio di chiavi include ML-KEM; ogni firma v3 include ML-DSA-87; dalla v3, violare una chiave X25519 o Ed25519 non rivela il seme. Non per un'identità il cui DID di prima della v3 è stato condiviso, per i file engine 1 la cui intestazione indica quel vecchio DID, né per uno slot sigillato per un contatto noto solo tramite una scheda vecchia (sezione 3.2): vedi «Una debolezza trovata e corretta prima del rilascio» |
| Qualcuno che modifica, tronca, riordina, allunga o unisce pezzi di un pacchetto | Rifiutato, senza conservare nulla (sezione 4.8; vedi la sezione 8.2 per l'app fermata durante l'apertura) |
| Un destinatario che riscrive il contenuto sotto le firme del firmatario | Rifiutato: le firme coprono il contenuto |
| Qualcuno che costruisce un pacchetto che si apre in modo diverso per destinatari diversi | Rifiutato grazie all'impegno della chiave |
| Qualcuno che falsifica una scheda contatto a nome di un amico | La scheda mostra un codice contatto v2 diverso, e l'app lo mostra quando la scheda viene aggiunta. La scheda falsificata viene scoperta solo quando la persona confronta i codici (sezione 6.3). I casi al lancio della 3.0.0 sono elencati sotto questa tabella. |
| Qualcuno con il file delle impostazioni che tenta di indovinare le password | Ogni tentativo costa un'esecuzione di Argon2id da 256 MiB e 3 passaggi una volta che l'identità è stata sbloccata nella 3.0.0; un file delle impostazioni, o una sua copia, di prima di allora costa ancora 19 MiB e 2 passaggi per tentativo (sezione 5.4) |
| Un file costruito ad arte per bloccare l'app o esaurire la memoria | Le lunghezze di intestazione, segmenti e metadati e le impostazioni di Argon2 vengono controllate rispetto a limiti fissi prima dell'uso. L'apertura si ferma prima che il dispositivo resti a corto di spazio o di memoria, e rimuove ciò che ha scritto (sezione 4.8); vedi la sezione 8.2 per ciò che costa comunque. |

Schede contatto falsificate al lancio della 3.0.0:

1. Ogni DID cambia una volta, quindi la prima nuova scheda di ogni amico viene aggiunta come nuovo contatto oppure sostituisce il suo vecchio contatto tramite «Aggiorna scheda contatto»; in entrambi i casi il suo codice contatto viene mostrato.
2. Una nuova scheda falsificata può sostituire nello stesso modo un contatto noto solo tramite una scheda vecchia, e viene scoperta solo quando si confrontano i codici.
3. Finché una scheda falsificata non viene scoperta e rimossa, i file firmati da chi l'ha creata mostrano il nome dell'amico, e i file inviati a quel contatto sono sigillati per le chiavi della scheda falsificata: se porta il DID di chi l'ha creata, quella persona può aprirli e l'amico no; se copia il DID dell'amico, nessuno dei due può aprirli.
4. Una scheda che ripete un DID già salvato per un contatto viene rifiutata se quel contatto è stato salvato con una chiave di firma. Questo non aiuta al lancio della 3.0.0: ogni amico è ancora salvato con il suo vecchio DID, quindi una scheda falsificata che copia il nuovo DID dell'amico viene accettata, come nuovo contatto tramite «Aggiungi contatto» o come sostituzione tramite «Aggiorna scheda contatto». Lo stesso vale per una scheda che ripete il DID salvato dell'amico quando quel contatto è stato salvato senza una chiave di firma (una scheda vecchia che non portava una propria chiave di firma). In ogni caso l'app mostra il codice contatto della scheda; i file inviati a quel contatto poi non si aprono per nessuno dei due.

### 8.2 Da che cosa NON protegge

- **Un dispositivo compromesso.** Un malware o chiunque abbia il pieno controllo del dispositivo mentre l'app è sbloccata può leggere il seme, la password, i file aperti e qualsiasi cosa sullo schermo. Nessuna app può proteggersi dalla propria piattaforma.
- **Qualcuno con la password e il dispositivo, o con le 24 parole di recupero.** Ognuna di queste cose dà accesso all'identità.
- **Il codice del dispositivo su iPhone e iPad**, dove lo sblocco con Face ID o Touch ID è attivo: iOS accetta il codice al posto di Face ID o Touch ID.
- **I destinatari.** Chiunque possa aprire un pacchetto può salvare, copiare, inoltrare o pubblicare ciò che contiene, e può mostrare ad altri chi lo ha firmato (sezione 7.5).
- **I metadati fuori dal pacchetto.** La dimensione del file: la dimensione totale è visibile e, poiché l'intestazione, l'incorniciatura di ogni segmento (21 byte: il flag, la lunghezza e il tag) e il trailer di 7.331 byte hanno dimensioni note, da essa si può ricavare con esattezza la dimensione compressa del contenuto; il suo nome sul disco (per impostazione predefinita il nome originale senza estensione, più `.vlt2`, per esempio `report.vlt2`; rinominalo se il nome è privato), le date che gli dà il file system, dove è conservato e a chi viene inviato tramite altre app. La compressione fa sì che, dove un attaccante può scegliere una parte del contenuto, le differenze di dimensione possano rivelare qualcosa sul resto.
- **I canali laterali che controlla la piattaforma.** Un canale laterale è un'informazione che trapela dal modo in cui un dispositivo funziona invece che da ciò che produce: tempi, consumo, comportamento della cache e della memoria, lo swap e i crash dump del sistema operativo, gli screenshot fatti dal sistema e ciò che possono vedere le altre app. L'app usa librerie che cercano di funzionare in tempo costante, e cancella la maggior parte dei segreti che tiene quando non servono più. Alcune copie di breve durata, fatte all'interno delle librerie e in parti del codice dell'app stessa (per esempio mentre un file viene aperto, o mentre viene creata una nuova identità), non vengono cancellate. Il nucleo dell'app cancella le parole di recupero che legge (durante il ripristino, la reimpostazione della password o il controllo delle parole) una volta che le ha usate; le parole di una nuova identità, create per essere mostrate, non vengono cancellate. Cancella la password una volta che l'ha usata, tranne che dopo uno sblocco tiene la password finché l'app non si blocca (sezione 9.1). Anche le parole di recupero e la password passano per le schermate dell'app quando vengono mostrate o digitate; quella memoria è gestita dalla web view del sistema e non può essere bloccata né cancellata dall'app.
- **Una password persa senza parole di recupero.** Non c'è un server né una reimpostazione che non richieda le parole di recupero. L'identità, e ogni pacchetto sigillato solo per essa, non possono più essere aperti.
- **Copie non crittografate.** Il file originale resta dov'era dopo la crittografia, e i file aperti sono file normali. Eliminarli spetta alla persona. Sulle unità SSD, eliminare o sovrascrivere non assicura che i vecchi dati siano spariti.
- **I formati precedenti.** I file creati prima della v3 mantengono le loro protezioni più vecchie: le loro firme non coprono il contenuto, e risultano sempre da un mittente sconosciuto.
- **L'app fermata durante l'apertura di un file.**
  Su Mac e Windows, se l'app stessa viene fermata durante l'apertura (un arresto anomalo o un'uscita forzata), un file o una cartella temporanei chiamati `.forge-partial-…` (nascosti su Mac, visibili su Windows) restano nella cartella di destinazione finché l'app non si avvia di nuovo e li rimuove (sezione 4.8). Contengono la parte già decrittografata, prima che le firme fossero controllate. Fino ad allora, chiunque possa leggere quella cartella può leggerli; se a quell'avvio la cartella non è raggiungibile, l'elemento resta e l'app dice dove si trova. Un'uscita normale lo rimuove subito. Su iPhone, iPad e Android l'app apre i file nella propria cartella privata e la svuota a ogni avvio, quindi non resta nulla in una cartella che la persona può vedere.
- **Un pacchetto costruito ad arte che consuma memoria o spazio.**
    Un pacchetto costruito ad arte può decomprimersi in qualcosa di molto più grande di sé. L'app lo ferma prima che il dispositivo resti a corto di risorse (sezione 4.8) e rimuove ciò che ha scritto, ma fino ad allora occupa spazio o memoria del dispositivo, e le altre app possono averne per breve tempo di meno. Le note nel nuovo formato vengono controllate rispetto alle loro firme prima di essere decompresse. I file e le cartelle nel nuovo formato vengono scritti man mano che vengono letti e controllati alla fine; i pacchetti nei formati precedenti (engine 1 ed engine 2) hanno una firma solo sull'intestazione, non sul loro contenuto. Chiunque può creare un pacchetto del genere per chiunque di cui abbia il DID o la scheda contatto.
- **Un futuro computer quantistico, per le identità il cui vecchio DID è stato condiviso.** Per un'identità il cui DID o la cui scheda contatto di prima della v3 sono stati condivisi, e per ogni file engine 1 la cui intestazione indica quel DID, un computer quantistico abbastanza grande potrebbe recuperare il seme e ogni chiave, e aprire ciò che è stato sigillato per quell'identità. Nuove parole di recupero (una nuova identità) sono l'unico rimedio («Una debolezza trovata e corretta prima del rilascio», sopra). Lo stesso vale per un file inviato a un contatto che l'app conosce solo da una scheda vecchia, anche da un mittente con la v3: quello slot è sigillato per il vecchio DID del contatto (sezione 3.2). Aggiornare il contatto con la sua nuova scheda non elimina questo problema, perché il suo seme, e con esso le sue nuove chiavi, si può recuperare da quel vecchio DID; solo se il contatto crea una nuova identità e ne condivide la scheda il problema viene eliminato per i file successivi.
- **Nessuna segretezza futura (forward secrecy) e nessuna revoca.** I file sono sigillati per le chiavi di lunga durata di ogni destinatario, create dal seme (solo la parte del mittente in ogni slot è nuova), quindi chiunque ottenga in seguito le 24 parole di recupero o il seme può aprire ogni file registrato inviato a quell'identità. Un'identità finita in mani altrui non può essere revocata né sostituita se non creando una nuova identità, e i vecchi file restano leggibili con quella vecchia.
- **Debolezze non ancora note** negli algoritmi o nelle librerie usati. Il progetto ibrido limita il danno di un algoritmo violato, per le identità non toccate dal limite descritto sopra; non può escludere difetti in entrambi.

### 8.3 Che cosa si vede senza la chiave (un pacchetto v3)

| | Senza la chiave |
|---|---|
| Contenuto del file e nome originale | Nascosti |
| File o cartella | Nascosto (una nota viaggia come testo, quindi mostra di essere una nota) |
| Per chi è, chi lo ha firmato | Nascosti |
| Quante persone possono aprirlo | Solo il gradino arrotondato: 4, 8, 16, 32, 64, poi multipli di 64 |
| Quanti destinatari sono su una scheda vecchia | Visibile, con esattezza (non chi sono): il riempimento non aggiunge mai slot per schede vecchie, quindi questo numero non è nascosto. Diminuisce man mano che le persone condividono la loro nuova scheda |
| Lunghezza del nome originale | Solo il gradino arrotondato dei metadati (512 byte, 1 KiB, 2 KiB, ...) |
| Dimensione | Visibile: la dimensione totale del file, da cui si può ricavare con esattezza la dimensione compressa del contenuto (l'intestazione, i 21 byte di incorniciatura di ogni segmento e il trailer di 7.331 byte hanno dimensioni note) |
| Che è un file Doughnut Forge, engine 3, suite 1 | Visibile |
| Date | Nessuna all'interno, tranne dentro una cartella (l'ora dell'ultima modifica di ogni file, leggibile solo dai destinatari) |

<details class="checked">
<summary>Come viene controllato</summary>

Le protezioni della sezione 8.1 sono ciascuna testate nella sezione indicata accanto. Inoltre, test automatici esaminano i byte conservati di un intero pacchetto v3, dei suoi slot, del suo impegno e del suo trailer, di una scheda v2 e di un blob dell'identità versione 2, e controllano che nessuno di essi condivida una sequenza di 8 byte con un segreto. Per l'intero pacchetto questi segreti sono la chiave del pacchetto, le tre sottochiavi create da essa, il seme del mittente e i segreti Ed25519, ML-DSA-87, ML-KEM-768 e ML-KEM-1024 creati da esso, e il seme del destinatario e i suoi segreti ML-KEM; per la scheda v2, il seme e i suoi segreti Ed25519, ML-DSA-87 e ML-KEM-1024; per il blob dell'identità, il seme e la chiave creata dalla password. Le lunghezze costruite ad arte e le impostazioni di Argon2 fuori intervallo vengono rifiutate prima di fare qualsiasi lavoro, senza che l'app si blocchi.

</details>

---

## 9. Differenze tra piattaforme

**In breve.** La crittografia è la stessa su ogni piattaforma: un unico nucleo condiviso, gli stessi formati e gli stessi byte. Cambia il modo in cui ogni piattaforma protegge i file dell'app e come funziona lo sblocco con l'impronta digitale o il volto. Android protegge i file dell'app in modo diverso da iPhone, e questo documento non attribuisce ad Android la protezione dei file di iPhone.

### 9.1 Uguale ovunque

- Un unico nucleo Rust fa tutta la crittografia su ogni piattaforma: lo stesso codice, gli stessi formati, gli stessi byte. Un pacchetto, una scheda o un'identità creati su una piattaforma si aprono su ogni altra.
- Il blob dell'identità, l'archivio contatti crittografato e il file delle impostazioni hanno lo stesso formato ovunque.
- Mentre l'app è sbloccata, il seme è tenuto in memoria protetta da libsodium e cancellato quando l'app si blocca. Il nucleo tiene anche la password, in memoria ordinaria, e la cancella quando l'app si blocca.
- Le parole di recupero ripristinano la stessa identità su qualsiasi piattaforma.

### 9.2 Dove è conservata l'identità e come funziona lo sblocco

| Piattaforma | Blob dell'identità | Sblocco | Protezione in più dalla piattaforma |
|---|---|---|---|
| **iPhone e iPad** | Nel file delle impostazioni dell'app | Password, oppure Face ID / Touch ID se attivati. La password (non il seme) viene allora conservata nel Portachiavi di iOS, solo su questo dispositivo, leggibile solo mentre il dispositivo è sbloccato; iOS la rilascia dopo Face ID, Touch ID o il codice del dispositivo. | Ogni file dell'app usa la protezione dei dati «Complete» di iOS: illeggibile mentre il dispositivo è bloccato. File delle impostazioni escluso dai backup. Copertura per la privacy nel selettore delle app. |
| **Android** | Nel file delle impostazioni dell'app, nella cartella privata dell'app | Password, oppure sblocco con impronta digitale o volto dove il telefono ha una biometria forte registrata. La password è conservata crittografata sotto una chiave dell'Android Keystore che richiede una biometria forte (impronta digitale o volto) a ogni uso, senza ripiego sul PIN del telefono. Aggiungere una nuova impronta digitale o un nuovo volto rende quella chiave inutilizzabile, e l'app allora chiede la password e spiega perché. | Archiviazione crittografata con le credenziali: illeggibile dopo un riavvio fino al primo sblocco del telefono, ma leggibile mentre è bloccato dopo di esso. Nessun backup dell'app né trasferimento da dispositivo a dispositivo. Le versioni di rilascio bloccano screenshot e registrazioni dello schermo. |
| **Mac** | Nel file delle impostazioni dell'app | Solo password | macOS App Sandbox. File delle impostazioni escluso dai backup di Time Machine. |
| **Windows** | Nel file delle impostazioni dell'app | Solo password | Nessuna specifica per l'app. |
| **Linux** | Linux non è ancora una piattaforma supportata; per esso non si afferma nulla. | | |

### 9.3 Android non è iOS

Android non ha un equivalente della classe di protezione dei dati di iOS che iPhone usa per i file dell'app. Su un telefono Android bloccato ma sbloccato almeno una volta dall'ultimo riavvio, un attaccante in grado di superare la separazione tra app di Android stesso (un telefono con root o violato con un exploit) può leggere i file dell'app. I pacchetti, il blob dell'identità e l'archivio contatti sono comunque crittografati dall'app e richiedono le chiavi o la password della persona. Il DID e il nome visualizzato nel file delle impostazioni non lo sono, e un file che l'app ha appena aperto si può leggere nella sua cartella privata finché l'app non la svuota (quando la finestra di decrittografia si chiude, dopo che il file è stato condiviso o salvato, o all'avvio successivo). Nulla nei testi dell'app attribuisce ad Android una protezione dei dati come quella di iOS.

Su Android, se la System WebView del telefono è più vecchia della versione 111, l'app mostra solo una schermata che chiede alla persona di aggiornarla da Google Play; il suo pulsante apre Google Play, e l'app stessa non apre alcuna connessione.

### 9.4 Biometria su desktop

Il codice per sbloccare con la biometria (impronta digitale o volto) su desktop esiste ma è disattivato: il nucleo Rust si rifiuta di rilasciare una password salvata su desktop, e le schermate non lo offrono su Mac o Windows.

### 9.5 Gli stessi byte su ogni processore

Una libreria può, in rari casi, calcolare risultati diversi su processori diversi. I test post-quantistici (sezione 11) vengono quindi eseguiti su ogni famiglia di processori per cui l'app viene distribuita: Mac arm64 (tutti i test), Mac x86_64 e il Simulatore iOS (i dati di test del NIST, il confronto con libcrux, i test sulle chiavi, sul formato e di modifica; i file di prova v3 congelati), Android arm64 e armv7 (gli stessi test, eseguiti su un Pixel 6a, con i dati di test controllati file per file rispetto alla copia della macchina di build prima dell'esecuzione, e con il confronto del numero di vettori di test e di file controllati), e Windows x86_64 (gli stessi test, eseguiti nella versione di rilascio su Windows prima che venga creata l'app per Windows). L'hardware di iPhone e iPad viene controllato attraverso l'app stessa: con la 3.0.0, i file crittografati su un Mac e su un telefono Android si aprono su un iPhone e su un iPad, e i file crittografati su questi ultimi si aprono sugli altri.

### 9.6 Tempo di sblocco

Tempo mediano di un'esecuzione di Argon2id con l'impostazione v2 (256 MiB, 3 passaggi, 1 corsia), cinque esecuzioni ciascuno: Mac arm64 355 ms; emulatore Android (arm64) 440 ms; Simulatore iOS 793 ms; Pixel 6a 597 ms con la build a 64 bit che il telefono usa, e 2.304 ms con la build a 32 bit, che usano solo i telefoni senza supporto a 64 bit. Il tempo su un iPhone reale non è stato misurato a parte. I telefoni più lenti impiegano di più; l'impostazione è conservata nel blob, quindi nulla si rompe.

<details class="checked">
<summary>Come viene controllato</summary>

Test automatici leggono le impostazioni e il codice dell'app Android. Controllano che le versioni di rilascio blocchino screenshot e registrazioni dello schermo e disattivino il backup dell'app e il trasferimento da dispositivo a dispositivo. Controllano anche che le versioni di rilascio non includano i permessi di usare Internet e di vedere le connessioni di rete. Per lo sblocco con impronta digitale o volto si controlla che richieda una biometria forte a ogni uso. Su Mac, iPhone e iPad, i test controllano che il file delle impostazioni sia contrassegnato per essere escluso dai backup. Si controlla che il percorso biometrico su desktop venga rifiutato nel nucleo. I tempi di sblocco sono stati misurati a mano, cinque esecuzioni su ogni piattaforma, riportando la mediana.

</details>

---

## 10. Casualità

**In breve.** Ogni valore casuale che l'app usa per la v3, come le chiavi, arriva direttamente dal generatore casuale sicuro del sistema operativo, attraverso una piccola parte dell'app. Se il sistema operativo non riesce a fornire byte casuali, l'operazione si ferma; l'app non ripiega mai su qualcosa di più debole.

### 10.1 Un'unica fonte

Ogni valore casuale che il codice v3 usa arriva dal generatore casuale sicuro del sistema operativo, attraverso un piccolo modulo costruito sulla libreria `getrandom`. Ogni estrazione va direttamente al sistema operativo; nulla viene inizializzato con un seme, nulla viene tenuto in cache e nessuna estrazione viene riusata per due scopi. Se la fonte del sistema operativo non funziona, l'operazione non riesce; non ripiega mai su byte più deboli. Il modulo controlla anche che la fonte risponda prima che un lavoro inizi, così un lavoro fallisce prima di cominciare invece che a metà.

### 10.2 Che cosa viene estratto

| Valore | Byte | Quando |
|---|---|---|
| Chiave del pacchetto (DEK) | 32 | ogni pacchetto |
| file_salt | 32 | ogni pacchetto |
| ID di avanzamento (non conservato) | 16 | ogni pacchetto |
| Segreto X25519 effimero | 32 | ogni slot, vero o fittizio |
| Casualità di incapsulamento ML-KEM m | 32 | ogni slot, vero o fittizio |
| Seme della chiave ML-KEM-1024 usa e getta | 64 | ogni slot fittizio |
| Segreto X25519 usa e getta | 32 | ogni slot fittizio |
| Valore avvolto fittizio | 32 | ogni slot fittizio |
| Estrazioni per il mescolamento | 4 ciascuna, di più in caso di scarto | ogni pacchetto |
| Casualità hedged di ML-DSA | 32 | ogni firma di pacchetto e ogni scheda |
| Sale e nonce del blob dell'identità v2 | 16 + 12 | ogni avvolgimento |
| Seme di una nuova identità | 32 | ogni nuova identità |
| Nonce dell'archivio contatti | 12 | ogni salvataggio dell'archivio contatti |
| Posizioni per il controllo delle parole di recupero | 1 per posizione, di più in caso di scarto | ogni controllo delle parole di recupero |
| Nome dell'output temporaneo (`.forge-partial-…`) | 8 | ogni file o cartella temporanei |
| Cartella delle registrazioni di ogni esecuzione dell'app | 8 | ogni avvio |
| Nome della cartella di arrivo per un file condiviso con l'app (Android) | 16 | ogni file condiviso con l'app o scelto |

<details class="checked">
<summary>Come viene controllato</summary>

Test automatici sigillano molti slot di chiave e blob dell'identità e controllano che ogni valore casuale sia nuovo ogni volta e che i valori estratti per scopi diversi non abbiano byte in comune. Si controlla che la fonte di casualità risponda e che dia un risultato diverso ogni volta.

</details>

---

## 11. Test

**In breve.** Ogni modifica alla crittografia è stata scritta partendo dai test. Gli algoritmi post-quantistici vengono controllati con i dati di test del NIST e confrontati con una seconda implementazione indipendente. File di esempio in ogni formato precedente che l'app legge ancora sono conservati insieme ai test, e ogni nuova versione deve aprirli.

### 11.1 Dati di test del NIST

Un sottoinsieme dei vettori di test ACVP del NIST (risposte note pubblicate, prese il 13 novembre 2026, con la loro fonte e l'hash del file NIST completo registrati) viene eseguito per ML-KEM-768 e ML-KEM-1024 (generazione delle chiavi, incapsulamento, decapsulamento) e ML-DSA-87 (generazione delle chiavi, firma, controllo delle firme). I file dei dati di test sono fissati tramite hash.

### 11.2 Il confronto con libcrux

Il codice RustCrypto dell'app viene confrontato con libcrux, un'implementazione indipendente usata solo nei test. Per 3 semi fissi e 200 semi casuali nuovi ciascuno, entrambe devono dare chiavi pubbliche, testi cifrati e segreti condivisi ML-KEM-768 e ML-KEM-1024 identici, aprire i testi cifrati l'una dell'altra e concordare sul risultato del rifiuto implicito della FIPS 203 per un testo cifrato modificato; e devono dare chiavi pubbliche e firme ML-DSA-87 identiche dallo stesso seme e dalla stessa casualità, accettando ciascuna le firme dell'altra, con RustCrypto che le rifiuta per un altro messaggio. Anche libcrux, ricavando da sola le nuove chiavi dell'identità, deve ottenere le stesse chiavi.

### 11.3 File di prova congelati, fissati tramite hash

Ogni formato precedente che l'app legge ancora ha file di prova congelati, creati una volta da un generatore e mai rigenerati: pacchetti engine 1 ed engine 2, blob dell'identità, parole di recupero, archivi contatti, file delle impostazioni e una scheda v1. La v3 aggiunge pacchetti congelati (una nota, un file con un destinatario su scheda vecchia, una cartella che occupa due segmenti), una scheda v2, un blob dell'identità v2 e un pacchetto sigillato per la scheda v2 di una seconda persona e, per la correzione delle chiavi della sezione 8, una scheda v2 creata con le nuove chiavi, pacchetti (engine 2 e v3) sigillati per le nuove chiavi, e le nuove chiavi e i nuovi DID attesi delle identità di prova. Lo SHA-256 di ogni file congelato è fissato, e i test falliscono se un file non è fissato o è cambiato. Ogni versione successiva deve continuare ad aprirli tutti.

### 11.4 Test di modifica

Ognuno di questi casi viene rifiutato, e non si conserva nulla: un pacchetto troncato al confine di ogni segmento, dentro un segmento, al trailer e un byte prima della fine; un byte dopo il trailer; ogni altro valore del flag di ogni segmento; un byte cambiato nel sale, in uno slot, nell'impegno, nei metadati, nella lunghezza, nel testo cifrato e nel tag di un segmento, e nel trailer; una suite sconosciuta; lunghezze costruite ad arte; un numero di slot che non è un numero arrotondato; un destinatario che ricostruisce il contenuto sotto le firme del firmatario; un pacchetto che contiene due chiavi; uno slot spostato in un altro file; una chiave X25519 di ordine basso falsificata; una chiave del destinatario cambiata.

### 11.5 Test del formato e di andata e ritorno

La struttura viene controllata byte per byte, insieme alle regole di riempimento, agli slot fittizi, all'equità del mescolamento, al fatto che due sigillature dello stesso file non abbiano nulla in comune tranne la struttura, e al fatto che i pacchetti si aprano solo per il loro mittente e i loro destinatari.

### 11.6 Test sulle fughe di dati

Si controlla che i byte conservati di un pacchetto v3 (intestazione, slot, impegno, trailer), di una scheda v2 e di un blob dell'identità v2 non condividano alcuna sequenza di 8 byte con un segreto: per l'intero pacchetto, la chiave del pacchetto, le tre sottochiavi create da essa, il seme del mittente e i segreti Ed25519, ML-DSA-87, ML-KEM-768 e ML-KEM-1024 creati da esso, e il seme del destinatario e i suoi segreti ML-KEM; per la scheda v2, il seme e i suoi segreti Ed25519, ML-DSA-87 e ML-KEM-1024; per il blob dell'identità, il seme e la chiave creata dalla password.

### 11.7 Revisioni

Ogni parte del lavoro è stata esaminata da un revisore IA che non aveva visto il lavoro, e ogni problema trovato da quelle revisioni è stato corretto o segnalato allo sviluppatore prima che il lavoro venisse integrato. Prima del rilascio, un nuovo revisore IA ha esaminato l'intera versione, con un secondo giro che ha letto per intero il codice che legge e scrive i file v3, e un'ulteriore revisione IA ha cercato qualsiasi cosa che le ultime modifiche prima del rilascio avessero rotto. Si tratta di revisioni interne, svolte da revisori IA, non di un audit esterno: nessun audit da parte di crittografi umani è stato ancora svolto.

### 11.8 Controlli completi

I controlli completi sono stati superati per la 3.0.0 sul Mac, insieme ai test Android. Su Windows, gli stessi test vengono eseguiti nella versione di rilascio prima che venga creata l'app per Windows.

<details class="checked">
<summary>Come viene controllato</summary>

I test descritti qui sono conservati insieme al codice dell'app. I test che riguardano una modifica vengono eseguiti con quella modifica, e l'intera serie viene eseguita sulle piattaforme elencate nella sezione 9.5 prima del rilascio. I file di prova congelati sono fissati tramite i loro hash, quindi un file cambiato o rigenerato fa fallire i test.

</details>

---

## 12. Compatibilità con i formati precedenti

**In breve.** Ogni file `.vlt2`, e ogni identità, parola di recupero e contatto creato da una versione precedente, continua a funzionare, senza alcun passaggio nuovo. L'unico cambiamento visibile: il DID e il codice contatto di ogni identità cambiano una volta (sezione 2.3), quindi i contatti hanno bisogno della nuova scheda perché i file mostrino il nome del mittente. I vecchi file non vengono mai modificati. I nuovi file non si aprono nelle versioni precedenti dell'app, che mostrano un errore (nella 2.0.0, «Impossibile completare») e non modificano nulla; basta aggiornare alla v3, appena è disponibile nello store di app della persona.

### 12.1 Che cosa continua a funzionare

| Che cosa ha una persona | Dopo la v3 |
|---|---|
| Pacchetti creati prima della v3 (engine 1 ed engine 2; terminano in `.vlt2`, come i file v3) | Si aprono come prima, per sempre. Mostrati come «Mittente non mostrato», con «Questo file è stato creato con una versione precedente di Doughnut Forge, quindi non indica chi lo ha inviato.», anche se provengono da un contatto o dalla persona. |
| Blob dell'identità v1 | Si sblocca come prima; viene avvolto di nuovo come v2, legato al nuovo DID, al successivo sblocco, senza alcun passaggio nuovo |
| 24 parole di recupero | Invariate; il ripristino dà lo stesso seme, il nuovo DID e ogni chiave |
| Il DID, la scheda contatto e il codice contatto della persona | Cambiano una volta, al primo sblocco nella v3 (sezione 2.3). I file sigillati per la vecchia scheda si aprono ancora. I contatti che hanno la vecchia scheda hanno bisogno di quella nuova prima che i file della persona possano mostrare il suo nome |
| Archivio contatti | Si apre come prima; solo nuovi campi facoltativi |
| Schede contatto v1 | Si importano come prima; i file di quei contatti risultano da mittente sconosciuto finché non condividono una scheda v2 |
| Contatti salvati | Conservati, e si possono ancora usare come destinatari (uno slot ML-KEM-768 sigillato per il vecchio DID). Scegliere una scheda v2 con un nuovo DID in «Aggiorna scheda contatto» sostituisce il contatto, mantenendone il nome; confronta il suo codice contatto. |
| Impostazioni di impronta digitale, volto, Face ID e Touch ID | Invariate |

### 12.2 Che cosa succede al salvataggio

L'app non riscrive mai un pacchetto esistente. Ogni pacchetto che crea dalla v3 in poi è un pacchetto v3, anche quando una persona apre un vecchio file e lo crittografa di nuovo. I vecchi file sul disco non vengono mai modificati.

### 12.3 App precedenti e nuovi file

- Un'app precedente non può aprire i pacchetti v3 né un blob dell'identità v2, e rifiuta una scheda v2 come versione non supportata (controllato nel codice della versione di produzione; il controllo di compatibilità in avanti non prova le schede). Non viene scritto nulla e non si perde nulla.
- Le quattro versioni rilasciate controllate, 2.0.0 (la versione di produzione), 0.4.44, 0.4.42 e 0.4.41, rifiutano ciascuna un pacchetto v3 e non scrivono nulla. (Controllato eseguendo l'engine di ciascuna su Mac con ogni pacchetto v3 congelato: ognuna fallisce con un errore che indica l'engine non supportato e non scrive nulla nella destinazione né accanto al file.) Da questa versione in poi, un file di una versione ancora più recente viene segnalato come «Creato con una versione più recente».
- Un blob dell'identità v2 in un'app precedente (possibile solo tornando a una versione precedente su una macchina di prova) fallisce come una password sbagliata; le parole di recupero ripristinano comunque l'identità.
- La v3 arriva in ogni store di app separatamente, man mano che ciascuno store la rende disponibile. Finché non arriva nello store di una persona, l'app di quella persona non può aprire i file v3, come descritto sopra, e non si perde nulla; dopo l'aggiornamento, gli stessi file si aprono.

<details class="checked">
<summary>Come viene controllato</summary>

File congelati di ogni formato precedente ancora letto (pacchetti engine 1 ed engine 2, blob dell'identità versione 1, parole di recupero, archivi contatti, file delle impostazioni e una scheda v1) sono conservati senza modifiche e aperti dai test di ogni nuova versione. Anche i file creati dal codice della versione precedente sono conservati e aperti, cartelle comprese. I test controllano che un pacchetto, una scheda o un'identità di una versione più recente venga segnalato come «Creato con una versione più recente», e che un'app precedente legga il nome di un'identità versione 2 e poi non riesca a sbloccarla, come farebbe con una password sbagliata. La versione di produzione, 2.0.0, e tre versioni precedenti, 0.4.44, 0.4.42 e 0.4.41, vengono controllate ciascuna per assicurarsi che rifiutino ogni file di prova v3 congelato con un errore che indica l'engine non supportato, senza scrivere nulla nella destinazione né accanto al file, e che aprano ancora i file creati dal codice attuale nei formati che conoscono.

</details>

---

## 13. Librerie

**In breve.** Doughnut Forge usa librerie open source ben note per ogni algoritmo e non scrive cifrari propri. Il modo in cui vengono combinate (sezioni da 4 a 6) è codice proprio dell'app.

Dall'elenco bloccato delle versioni delle librerie dell'app per la versione 3.0.0.

| Scopo | Libreria | Versione |
|---|---|---|
| AES-256-GCM | aes-gcm (RustCrypto) | 0.10.3 |
| Argon2id | argon2 (RustCrypto) | 0.5.3 |
| ML-KEM-768 e ML-KEM-1024 | ml-kem (RustCrypto) | 0.3.2 |
| ML-DSA-87 | ml-dsa (RustCrypto) | 0.1.2 |
| X25519 | x25519-dalek | 2.0.1 |
| Ed25519 | ed25519-dalek | 2.2.0 |
| Curve25519 | curve25519-dalek | 4.1.3 |
| HKDF | hkdf (RustCrypto) | 0.12.4 |
| SHA-256 e SHA-512 | sha2 (RustCrypto) | 0.10.9 |
| Confronto a tempo costante | subtle | 2.6.1 |
| Fonte casuale del sistema operativo | getrandom | 0.2.17 (il modulo di casualità proprio dell'app; altre librerie portano nella build anche la 0.3.4 e la 0.4.3) |
| Parole di recupero | bip39 | 2.2.2 |
| Segreti in memoria | secrets (libsodium) | 1.3.0 |
| Cancellazione dei segreti dalla memoria | zeroize | 1.9.0 |
| Compressione | zstd | 0.13.4 |
| Solo per il confronto nei test, mai nell'app | libcrux-ml-kem, libcrux-ml-dsa | 0.0.11 |

<details class="checked">
<summary>Come viene controllato</summary>

Le versioni qui sopra sono lette dall'elenco bloccato delle librerie dell'app, che fissa la versione esatta di ogni libreria in ogni build. Un test automatico controlla che le librerie di compressione restino alle versioni che correggono le loro vulnerabilità pubblicate, o a versioni successive. Le librerie post-quantistiche vengono controllate con i dati di test del NIST e con libcrux come descritto nella sezione 11.

</details>

---

## Glossario

- **AES-256-GCM.** Un cifrario largamente usato che crittografa i dati e aggiunge un tag di 16 byte, così qualsiasi modifica ai dati crittografati li fa fallire all'apertura. «256» è la lunghezza della chiave in bit.
- **Argon2id.** Una funzione per rafforzare le password che fa costare a ogni tentativo una quantità fissa di tempo e di memoria.
- **Dati associati (AAD).** Dati aggiuntivi che non vengono crittografati ma sono legati a un messaggio crittografato, così modificarli fa fallire l'apertura del messaggio.
- **BIP-39.** Uno standard pubblicato per scrivere un segreto come elenco di parole.
- **Scheda contatto.** Un piccolo file (`.vltc2`) che contiene il nome e le chiavi pubbliche di una persona, e che la persona condivide perché altri possano inviarle file.
- **Codice contatto.** 16 caratteri creati dal DID di un'identità e, per una nuova scheda, dalle sue due chiavi di firma. Due persone lo confrontano di persona o durante una chiamata per assicurarsi che una scheda sia quella giusta.
- **DEK, chiave del pacchetto.** La chiave casuale che protegge un file. Viene chiusa separatamente per ogni persona a cui il file è destinato.
- **DID.** Identificatore decentralizzato: il nome pubblico di un'identità, che indica le sue chiavi pubbliche X25519 e ML-KEM-768.
- **Ed25519.** Uno schema di firma classico largamente usato.
- **Chiave effimera.** Una chiave creata nuova per un solo uso e poi gettata via.
- **Hash (SHA-256, SHA-512).** Una funzione che trasforma qualsiasi input in un'impronta breve e di lunghezza fissa; cambiare un qualsiasi byte dell'input cambia completamente l'impronta.
- **HKDF.** Una funzione standard che trasforma un segreto in più chiavi indipendenti, ognuna legata alla propria etichetta.
- **Ibrido.** Un metodo classico e un metodo post-quantistico usati insieme, così un attaccante deve violarli entrambi. La sezione 8 indica un limite, per le identità il cui DID di prima della v3 è stato condiviso.
- **Impegno della chiave.** Un valore conservato in un file che lo lega esattamente a una chiave, così un file non può essere fatto aprire in modo diverso per persone diverse.
- **Slot di chiave.** La parte dell'intestazione di un file che contiene la chiave del file, chiusa per una persona.
- **ML-DSA-87.** Lo schema di firma post-quantistico standardizzato dal NIST nella FIPS 204, alla sua impostazione di forza più alta.
- **ML-KEM-768, ML-KEM-1024.** Lo scambio di chiavi post-quantistico standardizzato dal NIST nella FIPS 203. 1024 è l'impostazione di forza più alta.
- **NIST.** Il National Institute of Standards and Technology degli Stati Uniti, che pubblica gli standard post-quantistici usati qui.
- **Nonce.** Un «numero usato una volta»: un valore che non deve mai ripetersi con la stessa chiave.
- **Post-quantistico.** Progettato per resistere agli attacchi dei futuri computer quantistici.
- **Parole di recupero.** Le 24 parole che sono il seme, messo per iscritto.
- **Sale.** Un valore casuale mescolato quando viene creata una chiave, così la stessa password o lo stesso segreto dà ogni volta una chiave diversa.
- **Seme.** L'unico segreto di 32 byte da cui viene creata ogni chiave di un'identità.
- **Canale laterale.** Un'informazione che trapela dal modo in cui un dispositivo funziona (tempi, consumo, memoria) invece che da ciò che produce.
- **Firma.** Un valore creato con una chiave privata che chiunque abbia la chiave pubblica corrispondente può controllare, e che mostra che i dati firmati non sono cambiati da quando sono stati firmati.
- **X25519.** Uno scambio di chiavi classico largamente usato, basato sulle curve ellittiche.
- **Zstandard.** Un metodo di compressione, usato prima della crittografia per rendere i file più piccoli.
