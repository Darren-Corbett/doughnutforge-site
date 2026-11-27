---
title: Doughnut Forge security white paper
description: How Doughnut Forge protects files, keys and identities, in plain words first and in full technical detail after, with how each part is checked.
lead: How Doughnut Forge protects files, keys and identities. Each section starts in plain words, then gives the full detail.
pdf: Download the white paper (PDF)
lang: en
---

## Overview

**What Doughnut Forge protects.** Doughnut Forge encrypts files, folders and notes so that only the people they are meant for can open them. It runs on Android, iPhone and iPad, Mac and Windows. It has no servers, no accounts and no cloud storage. Keys are made on the device, files are encrypted on the device, and nothing leaves the device unless the person shares it.

**How.** Each person has one identity: a secret made of 32 random bytes, written down as 24 recovery words. All of that person's keys are made from it. When a file is encrypted, it is locked with a fresh key of its own, and that key is then locked separately for each person who may open it. Each of those locks uses two methods at once: a long-trusted classical one, and a post-quantum one designed to resist attacks by future quantum computers. The post-quantum methods are NIST standards (NIST is the US National Institute of Standards and Technology). An attacker would have to break both, with one limit: for an identity whose public name (its DID) from before v3 was shared, a future quantum computer could still rebuild every key (section 8, "A weakness found and fixed before release"). Every new file is also signed twice by the person who made it, again with one classical and one post-quantum method, and the signatures cover the whole file. On the device, the identity is kept locked under the person's password, stretched with a deliberately slow and memory-hungry function so that guessing passwords is expensive.

**What a person sees.** A file in the new format that has been changed, cut short, reordered or mixed with another file does not open, and nothing from it is kept, unless the person stops opening a folder part-way: then the files already finished are kept (section 7.4).

On a Mac or Windows computer, if the app itself is stopped while a file is opening (by a crash or a force-quit), a temporary copy of the part already opened can be left in the folder it was opening into until the app next starts. The app records each such copy before making it and removes it at its next start; where it cannot reach the folder, it tells the person where the copy is, after unlocking, at every start until the copy is gone (sections 4.8 and 8.2). On iPhone, iPad and Android the app opens files into its own private folder, which it empties every time it starts.

The app names a contact as the sender only when the file is signed with the keys on that contact's new card. Otherwise it shows that the sender is unknown. The name is only as reliable as the card: compare the contact code.

**What it does not protect against.**

- A device that is already compromised (malware, or someone with control of the device while the app is unlocked).
- Anyone who has the 24 recovery words, or the password together with the device; on iPhone and iPad with Face ID or Touch ID on, also anyone with the device and its passcode.
- What recipients do with a file once they have opened it. Recipients can also show others who signed a file.
- What can be seen from outside a file: its size, its name on disk, its dates, where it is kept and how it is sent.
- A lost password when the recovery words are lost too. There is no server and no other way back.
- A future quantum computer, for an identity whose DID or contact card from before v3 was shared, for every older-format file (engine 1) whose header names that DID, and for a file sent to a contact known only by an old card, because that file's key is locked to that contact's old DID (section 3.2). New recovery words (a new identity) are the only fix for an exposed identity. Updating a contact with their new card does not help: their old DID was on the old card, so their seed, and with it their new keys, stays exposed. Only the contact making a new identity and sharing its card protects later files (section 8).
- Anyone who later gets an identity's recovery words or seed. There is no forward secrecy and no revocation: files are sealed to each recipient's long-lived keys made from the seed (only the sender's side of each slot is fresh), so anyone who later gets the 24 recovery words or the seed can open every recorded file sent to that identity. A leaked identity cannot be revoked or rotated except by making a new identity, and old files stay readable under the old one.
- Weaknesses in the algorithms that nobody has found yet. Using two methods at once limits the damage if one is broken (for identities not caught by the limit above); it cannot rule out flaws in both.

**What is new in crypto format v3.** v3 is a new file format, a new contact card, a new contact code and a new way of storing the identity under a password. It adds ML-KEM-1024 and ML-DSA-87 (the strongest settings of NIST's ML-KEM and ML-DSA standards) to every identity, signs the whole file with both a classical and a post-quantum signature, ties every part of a file to every other part, shows only a rough range for how many people a file is for and how long its name is (the number of recipients known only by an old card still shows exactly), and stores the identity under much stronger password settings. It also makes each identity's X25519 and Ed25519 keys from the seed through labels of their own, so each identity's DID and contact code change once (section 2.3). Every `.vlt2` file made by an earlier version keeps opening.

**About this paper.** It describes Doughnut Forge 3.0.0, the release that introduces crypto format v3. Doughnut Forge has not had an outside security audit: no audit by human cryptographers has taken place yet. The reviews described in section 11.7 were carried out by AI reviewers. Each section opens with a short summary in plain words, then gives the full technical detail, and ends with "How this is checked": what was tested, and how. A glossary is at the end. In this paper, opening a file means what the app's Decrypt does.

---

## 1. Design principles

**In short.** Doughnut Forge works entirely on the device, makes every key from one secret, and uses a long-established ("classical") method and a post-quantum method together for every new file and contact card. It is built from published, widely used standards, and refuses any file, card or identity whose layout does not match its format exactly.

1. **Offline, always.** The app makes no network connections of its own: no account, no sign-in, no analytics, no crash reports, no update checks. (Apple, Google and Microsoft can collect crash reports through the operating system when the person allows it in the system's own settings; the app sends nothing itself. So that such reports can be read, each iPhone and iPad build comes with the names of the app's own functions, which go only to Apple, with the upload. The 3.0.0 Mac build does not include them.) There is no server that could hold keys, see who talks to whom, or be forced to hand anything over. On iPhone, iPad and Android, Doughnut Forge is free to download and use, including text encryption and opening anything sent to you. Encrypting files, photos and videos is a one-time purchase. The purchase is handled entirely by the App Store or Google Play: the store's own app and the operating system talk to the store. The app asks the system for the price, for the store's purchase sheet and for whether the purchase is owned; on Android it also confirms the purchase. On iPhone and iPad, the app counts only purchases that the App Store has signed and StoreKit has checked on the device. On Android, the app checks every purchase on the device against Google Play's signature, using the app's public key from Google Play. It does this before file encryption is turned on or the purchase is confirmed to Google Play. A purchase that fails the check counts for nothing. On iPhone, iPad and Android, the saved purchase is sealed with a key kept in the device's secure storage. If the seal does not match, file encryption waits until the store confirms the purchase. Encrypting text and opening anything sent to the person still work. Apple or Google sees that the store account bought it, as with any purchase; neither sees files, keys, contacts or identities, and the app sends nothing to either. On iPhone and iPad, the App Store's checked record of a first download before 3.0.0 also counts as the purchase. File encryption locks again only when the store itself reports that the purchase was refunded or is no longer owned; when the store cannot be reached, nothing changes. Encrypting text and opening anything sent to the person are never locked. Mac and Windows are paid apps, bought once in their stores, with no in-app purchase. What shows this differs by platform. On every platform, the app's own code contains no network calls and uses no networking plugin, and its content policy lets its screens connect only to the app's own core. On Android, release builds also leave out the permissions to use the internet and to view network connections. So Android itself blocks any connection from the app, the purchase library included. On Mac, iPhone, iPad and Windows the system does not block connections (the Mac app's sandbox settings allow outgoing connections), so there it rests on the app's code alone.
2. **One identity, from one secret.** A person's identity is one 256-bit random secret, called the seed. Every private key is made from it, so the 24 recovery words bring back every key, on any device.
3. **Hybrid by default.** "Hybrid" means two methods used together. Every key exchange (the step that lets a recipient, and only that recipient, recover a file's key) uses a classical algorithm and a post-quantum algorithm together, and every v3 signature is made twice, once with each kind. An attacker has to break both, except for an identity whose DID from before v3 was shared: section 8 gives that limit.
4. **Standard parts, no new primitives.** A primitive is a basic cryptographic building block, such as a cipher. Doughnut Forge uses AES-256-GCM, X25519, Ed25519, ML-KEM (FIPS 203), ML-DSA (FIPS 204), SHA-2, HKDF and Argon2id, from maintained open-source Rust libraries. It combines them; it does not invent ciphers.
5. **One key per job.** Every key is used for one purpose, kept apart from every other by its own label in HKDF (a standard function that turns one secret into several independent keys).
6. **Refuse, do not guess.** A v3 package, v2 card or identity whose layout does not match its format exactly is refused. (The sealed metadata and the stored identity are JSON: their readers require their fields and ignore any others; sections 4.2 and 5.2.) Nothing from a file is shown on screen, named or kept until every check has passed (section 4.8 gives the exceptions).
7. **Files made with earlier versions open for ever.** Every format the app has written in a `.vlt2` file, v3 included, stays readable. No recovery word ever changes. v3 makes one exception for keys: the X25519 and Ed25519 keys, and with them the DID and contact code, change once to fix a weakness (section 8); files sealed to the old keys still open.
8. **The core checks everything itself.** The app's core, written in Rust, does not trust what the app's screens send: it reads the stored identity itself when unlocking, and checks every path, key and signature. It saves an identity it made itself at four moments: when an identity is created (after the recovery word check, or when the person skips it), restored, given a new password, or rewritten at unlock (section 5.3). Apart from erasing it when the person deletes the identity (Delete identity, which the core allows only while that identity is unlocked), the only other change it saves is a new name for the stored identity. The name is the one part of a stored identity that comes from the screens; the core checks it against the name rules when an identity is created, restored or renamed. It never saves an identity the screens send, and never saves over a different stored identity.

<details class="checked">
<summary>How this is checked</summary>

Automated tests read the Android app's settings to check that release builds leave out the permissions to use the internet and to view network connections. The purchase library would add both. The app's content policy, set in its configuration, lets its screens connect only to the app's own core; no automated test reads it. Automated tests check that the unlock commands take no identity from the screens and read the stored one instead. Other tests check that no command saves an identity sent by the screens, that creating saves exactly the identity the core made, and only after the recovery word check or after the person chooses to skip it, that restoring over a different stored identity is refused and opens nothing, and that creating and restoring refuse a name the app's name rules refuse (ignoring spaces, tabs and line breaks at either end: more than 64 characters, nothing visible, or a control or direction character) before any key is made or any recovery word is used. Automated tests check that file encryption is refused in the app's core while it is locked, whatever the screens send, that text is never locked, and that Mac and Windows never lock. On iPhone and iPad, tests check that a checked App Store record of a first download before 3.0.0 counts as the purchase. Tests also check that file encryption locks again only on the store's own clear answer (on Android only when Google Play answers and the purchase is not listed; never on an error, offline or an unclear answer), and that a purchase is acknowledged only once Google Play reports it as paid. Other tests check that the saved purchase and its sealed copy are always written together. A key that cannot be read for a moment never locks anything. If the key is missing or the saved purchase was changed outside the app, file encryption waits for the store's answer. Other tests check that every Android purchase is checked against Google Play's signature before it counts or is acknowledged. A purchase that fails the check never turns file encryption on, and never turns it off again. On iPhone and iPad the check is StoreKit's own; tests cover how the app's core applies its answer, not the Swift code that reads it. Each of the other principles is checked in the section that describes it.

</details>

---

## 2. Keys from the recovery words

**In short.** A person's identity is one secret of 32 random bytes. The 24 recovery words are that same secret written as words, so they bring back every key. v3 adds two new keys made from the same secret, and now makes the two classical keys from it through labels of their own instead of using the secret itself as a key. Nobody needs a new backup. The identity's public name (its DID) and its contact code change once, in v3.

### 2.1 The seed

An identity is one 32-byte seed drawn from the operating system's secure random source when the identity is created. The 24 recovery words are that seed written in the English BIP-39 word list (a published standard list of 2,048 words): the words encode the seed itself, with BIP-39's checksum, so restoring from the words gives back the exact same 32 bytes.

The seed is never stored in the clear. On the device it is kept only inside the identity blob, sealed under the person's password (section 5). While the app is unlocked it is held in locked, guarded memory (provided by the libsodium library) and is wiped when the app locks.

### 2.2 What is made from the seed

<figure class="diagram">
<svg viewBox="0 0 810 515" role="img" aria-labelledby="keys-title">
<title id="keys-title">Every key is made from the seed, and the seed is the 24 recovery words</title>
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
<text x="110" y="35" text-anchor="middle">24 recovery words</text>
<text x="122" y="80" font-size="12" fill="#64748b">BIP-39: the same 32 bytes</text>
<text x="110" y="125" text-anchor="middle">Seed (32 bytes)</text>
<text x="122" y="170" font-size="12" fill="#64748b">HKDF, label: doughnut-forge v3 x25519 secret</text>
<text x="480" y="181">X25519 key pair (changed in v3)</text>
<text x="122" y="214" font-size="12" fill="#64748b">HKDF, label: doughnut-forge v3 ed25519 seed</text>
<text x="480" y="225">Ed25519 signing key (changed in v3)</text>
<text x="122" y="258" font-size="12" fill="#64748b">HKDF, label: doughnut-forge ml-kem-768 seed</text>
<text x="480" y="269">ML-KEM-768 key pair</text>
<text x="122" y="302" font-size="12" fill="#64748b">HKDF, label: doughnut-forge v3 ml-kem-1024 seed</text>
<text x="480" y="313">ML-KEM-1024 key pair (new in v3)</text>
<text x="122" y="346" font-size="12" fill="#64748b">HKDF, label: doughnut-forge v3 ml-dsa-87 seed</text>
<text x="480" y="357">ML-DSA-87 key pair (new in v3)</text>
<text x="122" y="390" font-size="12" fill="#64748b">HKDF, label: doughnut-forge contact-store v1</text>
<text x="480" y="401">Contact-store key</text>
<text x="122" y="434" font-size="12" fill="#64748b">HKDF, label: doughnut-forge contact-store id v1</text>
<text x="480" y="445">Contact-store file name</text>
<text x="480" y="491">DID (the identity&#39;s public name)</text>
</g></svg>
</figure>

| Key | How it is made | Since | Changes in v3? |
|---|---|---|---|
| **X25519 key pair** | HKDF-SHA256 (no salt, the seed, label `doughnut-forge v3 x25519 secret`) to 32 bytes, used as the X25519 secret (the X25519 library clamps it, as RFC 7748 says). Before v3: the seed itself was the X25519 secret | **v3** | Changed |
| **Ed25519 signing key** | HKDF-SHA256 (no salt, the seed, label `doughnut-forge v3 ed25519 seed`) to 32 bytes, used as the Ed25519 secret key (RFC 8032). Before v3: the seed itself was the Ed25519 secret key | **v3** | Changed |
| ML-KEM-768 key pair | HKDF-SHA256 (no salt, the seed, label `doughnut-forge ml-kem-768 seed`) to 64 bytes, used as the FIPS 203 seed (d, then z) | first release | No |
| DID | `did:forge:z` + base58 (Bitcoin alphabet) of the 1,218 bytes (0x12 0x01, X25519 public key, ML-KEM-768 public key) | first release | Same layout; changed once in v3, because its X25519 public key is the new one |
| Contact-store key | HKDF-SHA256 (no salt, the seed, label `doughnut-forge contact-store v1`) to 32 bytes | 0.4.x | No |
| Contact-store file name | 8 bytes of HKDF-SHA256 (no salt, the seed, label `doughnut-forge contact-store id v1`) | 0.4.x | No |
| **ML-KEM-1024 key pair** | HKDF-SHA256 (no salt, the seed, label `doughnut-forge v3 ml-kem-1024 seed`) to 64 bytes, used as the FIPS 203 seed (d, then z) | **v3** | New |
| **ML-DSA-87 key pair** | HKDF-SHA256 (no salt, the seed, label `doughnut-forge v3 ml-dsa-87 seed`) to 32 bytes, used as the FIPS 204 seed (ξ) | **v3** | New |

A DID (decentralised identifier) is the identity's public name: a string anyone can hold that names two of the person's public keys (X25519 and ML-KEM-768). A key pair is a private key, kept secret, and its public key, which can be shared.

### 2.3 What this means

- **What stays.** The ML-KEM-768 key, the contact-store key and the contact-store file name are byte for byte what every released version that has them makes.
- **No key v3 publishes or uses for new files is the seed itself.** Before v3, the seed itself was the X25519 secret and the Ed25519 secret key. In v3 every key is made from the seed through HKDF with a label of its own. Section 8 explains why ("A weakness found and fixed before release").
- **Nobody makes a new backup.** The new X25519, Ed25519, ML-KEM-1024 and ML-DSA-87 keys come from the same seed through labels of their own, so the recovery words people already have restore them.
- **The new labels are used once.** Each new label appears exactly once in the app and differs from every other label.
- **Fixed for ever.** The four new labels, the 64-byte ML-KEM seed form, and the 32-byte ML-DSA seed form cannot change once v3 ships, because changing them would change every identity's keys.
- **DIDs and contact codes change once.** A DID still names an X25519 public key and the ML-KEM-768 public key only, in the same layout. In v3 its X25519 public key is the new one, made through HKDF, and its ML-KEM-768 key is unchanged, so every identity's DID, and with it its contact code, changes once, in v3. At the first unlock in v3, the stored identity is rewritten to name the new DID (section 5.3). The ML-KEM-1024 and ML-DSA-87 keys travel on the v2 contact card (section 6), not in the DID.
- **Old files still open.** Files made before v3 were sealed to the old X25519 key. The app still makes the old key from the seed (the seed itself, used as the X25519 secret), only in memory, to open files sealed to it (files made before v3, and new files from people who still have the old card) and to recognise the old DID, and drops it afterwards. It is never published: it is never put in a DID, a contact card, a contact code or a file, and the app refuses to make a card or contact code for the old DID.
- **The limit.** A DID or card shared before v3 cannot be called back. For an identity whose old DID was shared, the fix does not remove the weakness; only new recovery words (a new identity) do (section 8).

<details class="checked">
<summary>How this is checked</summary>

Test identities made by earlier releases are kept as frozen files, and automated tests check that every key that did not change is still exactly the same and that the old DID is still recognised as the identity's own. The new X25519 and Ed25519 public keys and the new DID are compared with values computed separately, by a generator that runs HKDF itself rather than through the app's code. Further tests check that no published value (the DID, the v2 card, the keys the contact code covers, a package) shares any run of 8 bytes with the seed, the new secrets or the old public keys; that the app's code uses the seed directly as a key in one module only, the one that opens and recognises what was made before v3; and they simulate the attack described in section 8: from an old DID, the candidate seeds find the real seed, and from a new DID, none of them does. The two new post-quantum keys are pinned to fixed expected values. A second, independent implementation of ML-KEM and ML-DSA (used only for testing, never in the app) makes the new keys from the same seeds on its own, and must get identical keys. A test also reads the app's code to check that each new label is used exactly once and differs from every other label.

</details>

---

## 3. Algorithms, and why each was chosen

**In short.** Files are locked with AES-256, the most widely used modern cipher. The key to each file is protected twice, once with a long-trusted method and once with a newer one designed to resist future quantum computers, and every file is signed the same two ways. Passwords are stretched with a function that makes every guess cost time and memory. The exact names are in the table below.

| Job | Algorithm | Parameters |
|---|---|---|
| Encrypting content, metadata, key slots, the trailer and the identity | AES-256-GCM | 256-bit key, 96-bit nonce, 128-bit tag |
| Key exchange to a recipient | X25519 + ML-KEM-1024 (ML-KEM-768 for contacts known by an old card) | ML-KEM-1024: NIST category 5 (ML-KEM-768: category 3); X25519 about 128-bit classical |
| Signatures on files and cards | Ed25519 + ML-DSA-87, both required | NIST category 5 for ML-DSA-87 |
| Password to key | Argon2id | 256 MiB, 3 passes, 1 lane (new identities, and every identity after its first unlock in 3.0.0) |
| Key derivation and labelling | HKDF-SHA256 | RFC 5869 |
| Hashes | SHA-512 (header hash, content transcript), SHA-256 (inside HKDF, the slot binding, contact codes) | |

NIST's security categories run from 1 to 5; category 5 is the highest, comparable in strength to AES-256.

### 3.1 AES-256-GCM

AES-GCM is the most widely implemented cipher of its kind, fast on every platform the app runs on, and it checks its own output: every encrypted message carries a 16-byte tag, and any change to the encrypted bytes or to the extra data bound to them (the associated data) makes decryption fail. The 256-bit key leaves a wide margin, including against a quantum computer running Grover's search, the best known quantum attack on ciphers like AES.

AES-GCM has two known weak points, and v3 closes both by design:

- **A repeated nonce is fatal.** A nonce is a "number used once": a value that must never repeat under the same key. In v3 every key that uses a fixed nonce encrypts exactly one message (each key slot, the metadata and the trailer); the identity blob uses a fresh random nonce and a fresh salt on every wrap; the contact store uses a fresh random 96-bit nonce on every save under one long-lived key, where the chance of a repeat is negligible at the number of saves a person makes; and the chunk key uses a 64-bit counter that refuses to wrap round (section 4.6).
- **AES-GCM does not commit to its key.** One ciphertext can be built to decrypt under two different keys. v3 stores a commitment to the file's key in the header, inside the signed part, and the reader checks it before trusting anything decrypted (section 4.5).

### 3.2 X25519 + ML-KEM-1024 (and ML-KEM-768)

Each recipient's copy of the file's key is protected by two key exchanges at once: X25519 (elliptic-curve Diffie-Hellman, well studied and widely deployed) and ML-KEM (the lattice-based key encapsulation mechanism NIST standardised in FIPS 203). The two shared secrets are combined so that the result is designed to stay secret as long as either one stays secure (section 4.4). X25519 protects against a flaw found later in a young post-quantum algorithm; ML-KEM protects against a future quantum computer able to break X25519. Since v3 that holds because breaking an identity's X25519 key gives only that key, which is made from the seed through HKDF, not the seed itself. It does not hold for an identity whose DID from before v3 was shared, or for engine 1 files whose header names that old DID: there a quantum computer could recover the seed, and with it the ML-KEM keys (section 8, "A weakness found and fixed before release").

v3 uses **ML-KEM-1024** (NIST security category 5, the set named by the US NSA's CNSA 2.0 suite) for every identity. **ML-KEM-768** (category 3) stays in use for one case only: sending to a contact the app knows only from an old (v1) card, whose ML-KEM-1024 key it does not have. That contact's ML-KEM-768 key comes from their DID. When they share a v2 card, "Update contact card" replaces the old contact with it, keeping the contact's name, and files sent to that contact then use ML-KEM-1024. If the card is instead added with "Add contact" as a separate contact, the old contact stays, marked "Old card: ask for a new one", and files sent to it still use this kind of slot until it is removed. A slot of this kind has a limit of its own: it is sealed to the X25519 key in the contact's old DID, which is that contact's seed used directly (section 8, "A weakness found and fixed before release"). A large enough quantum computer, or a classical break of Curve25519, could recover that contact's seed from the old DID and open the slot, so for that slot the hybrid gives no protection against such an attacker, even when the sender uses v3. Updating the contact with their new card does not remove this: their old DID was on the old card, so their seed, and with it their new keys, stays exposed. Only the contact making a new identity (new recovery words) and sharing its card removes it for later files.

### 3.3 Ed25519 + ML-DSA-87

Every v3 file and every v2 contact card carries two signatures over the same message: Ed25519 (RFC 8032) and ML-DSA-87 (FIPS 204, NIST category 5, the CNSA 2.0 set). ML-DSA-87 is used as pure ML-DSA (the FIPS 204 external interface with a context string), not HashML-DSA. Both must pass; if either fails, the file or card is refused. A forger therefore has to break both a classical and a post-quantum scheme, with the same limit: for an identity whose DID from before v3 was shared, a quantum computer that recovers the seed also has both signing keys (section 8).

- Ed25519 signatures are checked in strict mode, which refuses signatures written in a non-standard form and public keys of small order (weak keys that can make a signature pass for more than one message).
- ML-DSA-87 signs and checks with a context string of its own for each use (`doughnut-forge v3 package`, `doughnut-forge card v2`), so a signature made for one purpose cannot be reused for another.

### 3.4 Hedged ML-DSA signing

ML-DSA can sign deterministically, or "hedged", mixing 32 fresh random bytes into each signature. v3 always signs hedged, with the random bytes drawn from the app's one randomness source (section 10), never from a library's own generator. Hedged signing is the FIPS 204 default and makes fault and side-channel attacks on signing harder. Ed25519 signing is deterministic, as RFC 8032 defines it.

### 3.5 Argon2id

The password that protects the identity is stretched with Argon2id (RFC 9106), the recommended variant of Argon2, the memory-hard function that won the Password Hashing Competition. Memory-hard means each password guess needs a large block of memory, which limits how much faster specialised hardware can guess. New identities, and every identity after its first unlock in 3.0.0, use **256 MiB of memory, 3 passes and 1 lane**, with a fresh 16-byte salt (a random value that makes each stored identity's key different, even for the same password) and a 32-byte output (section 5). The setting was chosen for strength over speed, and measured on the Mac, the Android emulator, a Pixel 6a and the iOS Simulator (section 9.6).

### 3.6 SHA-256, SHA-512 and HKDF

A hash function turns any input into a short, fixed-length fingerprint; changing any input byte changes the fingerprint completely.

- **HKDF-SHA256** turns one secret into several independent keys, each tied to its own label. v3 uses it for the new identity keys, the file's subkeys, the commitment and each slot's wrap key.
- **SHA-512** hashes the whole header (`H_hdr`) and the stream of encrypted chunks (the transcript `T`), which the signatures cover. Its 64-byte output gives a wide collision margin.
- **SHA-256** hashes the recipient's ML-KEM public key and ciphertext inside the slot binding, and makes contact codes.

### 3.7 A note on the libraries

The post-quantum code comes from the RustCrypto `ml-kem` and `ml-dsa` libraries. Both are young: neither has reached version 1.0 (`ml-kem` 0.3.x, `ml-dsa` 0.1.x). For that reason both are checked against NIST's own test data and against a second, independent implementation (libcrux) on every test platform (section 11). libcrux is used only in tests and never ships in the app.

<details class="checked">
<summary>How this is checked</summary>

ML-KEM-768, ML-KEM-1024 and ML-DSA-87 are checked against NIST's published test data: key generation, encapsulation and decapsulation, signing and signature checking must all give NIST's exact answers. They are also cross-checked against libcrux, a second, independent implementation: for 3 fixed and 200 fresh random seeds, both must give identical keys, ciphertexts, shared secrets and signatures, and each must accept the other's output. Automated tests check that an Ed25519 signature made with a weak (small-order) public key, which a plain check would accept for any message, is refused, that an ML-DSA-87 signature made without its context string is refused, and that two signatures of the same message differ (because signing is hedged) while both pass.

</details>

---

## 4. The v3 file format

**In short.** A v3 file has four parts: a short opening, a header that holds the locked copies of the file's key, the encrypted content in pieces, and a closing block with the signatures. Every part is tied to every other part, so a piece cannot be changed, moved, removed or borrowed from another file without the file being refused. The header is padded so it shows only a rough range for how many people the file is for and how long its name is. One exception: the number of recipients known only by an old card shows exactly (section 4.3).

A v3 file (called a package below) is one file or, for a note, the same bytes as text: standard Base64 with padding (RFC 4648), on its own line between `-----BEGIN FORGE ENCLAVE-----` and `-----END FORGE ENCLAVE-----`. The payload inside is the file's raw bytes, a folder packed as a tar archive, or a note's UTF-8 text (section 4.6). It keeps the `VLT2` magic (the four bytes that mark the file type) and the `.vlt2` extension, so the file registrations on every platform stay as they are, and says "engine 3" in its preamble.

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

Integers are little-endian unless marked BE (big-endian). `||` means joined.

### 4.1 Part A: preamble (12 bytes)

| Offset | Size | Field | Value |
|---|---|---|---|
| 0 | 4 | magic | `VLT2` |
| 4 | 2 | engine | 3 |
| 6 | 2 | suite | 1 |
| 8 | 4 | header_len | length of Part B, at most 10 MiB |

**Suite 1** is: key slots X25519 + ML-KEM-1024 (kind 2) or X25519 + ML-KEM-768 (kind 1), AES-256-GCM, HKDF-SHA256, a SHA-512 header hash and transcript, and Ed25519 + ML-DSA-87 signatures. The reader accepts only suites it knows (today, suite 1) and reports any other as "Made by a newer version", before it tries any key. A later suite (for example a backup key exchange) can be added without another engine version.

### 4.2 Part B: header

| Size | Field | Notes |
|---|---|---|
| 32 | file_salt | fresh random; the salt for every HKDF below |
| 2 | slot_count | a padded count (section 4.3), 4 to 1,024 |
| slot_count × 1,169 or 1,649 | slots | shuffled; see 4.4 |
| 32 | commitment | HKDF(package key, file_salt, `doughnut-forge v3 commit`) |
| 4 | meta_len | length of meta_ct (padded metadata + 16-byte tag) |
| meta_len | meta_ct | AES-256-GCM(K_meta, nonce of 12 zero bytes, padded metadata): ciphertext \|\| 16-byte tag |

The metadata is sealed with the whole of Part A and Part B up to and including the commitment as its associated data, so a changed salt, slot, count or commitment makes it fail to open.

The metadata itself is a small UTF-8 JSON object with these fields:

| Field | Value |
|---|---|
| `real_name` | the original name (string) |
| `original_extension` | its extension (string), or `null` |
| `mime_type` | a fixed media type (string): `application/octet-stream` for a file, `application/x-tar` for a folder, `text/plain` for a note |
| `lucide_icon` | an icon name (string) |
| `payload_type` | `"text"` (note), `"file"` or `"directory"` (folder) |

The reader requires these fields (`original_extension` may be `null` or left out) and ignores any others; key order and whitespace do not matter. There is no stored ID: the progress ID the app uses while working is a separate random value kept in memory only.

### 4.3 Padding: slot count and metadata

Without padding, the header would show how many people can open a package and roughly how long the file's name is. v3 hides both behind fixed steps.

**Slot count.** The number of slots is rounded up to 4, 8, 16, 32 or 64, then to the next multiple of 64, at most 1,024. The extra slots are dummies: kind 2 slots sealed by the same code to a throwaway ML-KEM-1024 and X25519 key pair made from fresh randomness, each wrapping 32 random bytes. They are the same size as real kind 2 slots and are designed to look like them. The writer then shuffles the slots, real and dummy, with a Fisher-Yates shuffle that rejects draws which would bias it, so every order is equally likely and a slot's position says nothing. The reader tries the slots in order until one opens; a dummy never opens. The reader refuses a slot count that is not one of the padded counts.

**Metadata.** The metadata JSON is followed by one 0x80 byte and zero bytes, up to the smallest of 512, 1,024, 2,048, ... bytes that fits (at most 8 MiB). The reader refuses any other padding.

What padding does not hide: the slot kind byte is in the clear, and the dummies are always kind 2, so the number of kind 1 slots shows exactly how many recipients are known only by an old card (not who). See section 8.3.

### 4.4 Key slots

Each recipient, and the sender, gets one slot holding the package key (also called the DEK, the data encryption key: 32 random bytes) wrapped for them. A person listed twice gets one slot.

| Size | Field |
|---|---|
| 1 | kind: 1 = X25519 + ML-KEM-768; 2 = X25519 + ML-KEM-1024 |
| 32 | ephemeral X25519 public key (fresh for each slot) |
| 1,088 (kind 1) or 1,568 (kind 2) | ML-KEM ciphertext |
| 48 | wrapped package key: 32 bytes + 16-byte tag |

A slot is 1,169 bytes (kind 1) or 1,649 bytes (kind 2). The sender's own slot is always kind 2. Kind 1 is used only for a contact the app knows only from an old (v1) card, and is sealed to the X25519 and ML-KEM-768 keys in that contact's old DID; against a quantum computer, or a classical break of Curve25519, by someone who has that old DID, it gives no protection (section 3.2). "Ephemeral" means made fresh for this one use and then thrown away.

**The combiner.** For each slot:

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

`kind` is a single byte in both the info and the AAD. `"VLT2" || engine || suite` in the AAD are the same 8 bytes that open the preamble (section 4.1).

- The design is modelled on X-Wing and the IETF generic hybrid combiner, without being either (its own combiner is HKDF-SHA256, so their proofs do not carry over directly): the wrap key depends on both shared secrets and is bound to both X25519 public keys, the ML-KEM public key and its ciphertext, so it is designed to stay secret if either X25519 or ML-KEM stays secure.
- An all-zero (low-order) X25519 result is refused, on sealing and on opening.
- The recipient's ML-KEM public key must pass FIPS 203's input check before anything is sealed to it.
- A fixed zero nonce is safe here because each wrap key encrypts exactly one message.
- The file salt in the HKDF and in the associated data binds the slot to this package: a slot copied into another package does not open.

### 4.5 Package keys and the key commitment

The package key itself never encrypts anything. Four values are made from it, each with HKDF-SHA256 (salt = file_salt, input = the package key) and its own label:

| Label | Size | Use |
|---|---|---|
| `doughnut-forge v3 commit` | 32 | the key commitment, stored in the header |
| `doughnut-forge v3 meta` | 32 | K_meta: seals the metadata (one message, zero nonce) |
| `doughnut-forge v3 chunk` | 32 | K_chunk: seals every chunk (counter nonces) |
| `doughnut-forge v3 trailer` | 32 | K_trailer: seals the signer block (one message, zero nonce) |

**Why a commitment.** A sender could otherwise build one package whose slots give different recipients different package keys, so that each sees different content under the same signatures. The reader compares the stored commitment with the one it computes from the key it opened, in constant time (taking the same time whatever the bytes, so the timing reveals nothing), before it opens anything else; a mismatch refuses the package. The commitment sits inside the hashed and signed header.

Apart from the locked copies of the package key in the key slots, the commitment is the one value in the header computed directly from the package key. It is safe to store: HKDF is one-way, its label keeps it apart from every key made from the same package key, and the package key is fresh for every package. A test checks that the stored bytes share no 8-byte run with the package key or any of the three subkeys made from it (section 11.6).

### 4.6 Part C: chunks

The payload is a file's raw bytes; a folder packed as a tar archive (GNU format) with each file's relative path, size, last-modified time and permissions, and on Mac, iPhone, iPad and Android its numeric user and group IDs (zero on Windows); or a note's UTF-8 text. It is compressed with Zstandard (the reader accepts any valid Zstandard stream; the writer uses level −3, multithreaded), then cut into chunks of at most 1 MiB. Compression comes before encryption because encrypted data looks random and cannot be compressed afterwards; what this means for the size an observer sees is in the warning on metadata in section 8.2.

| Size | Field |
|---|---|
| 1 | flag: 0x01 = more follow, 0x02 = final |
| 4 | len: ciphertext length, at most 1 MiB |
| len | ciphertext |
| 16 | GCM tag |

```
H_hdr   = SHA-512(Part A || Part B)
nonce_i = 4 zero bytes || i (u64 BE)
AAD_i   = H_hdr || i (u64 BE) || flag || len (u32, as on the wire)
T       = SHA-512 over every chunk's bytes (flag || len || ciphertext || tag), in order
```

`i` counts from 0. `chunk_count` (section 4.7) is the number of chunks, the final one included. The writer fills every chunk but the last with exactly 1 MiB of compressed data; the last holds the rest and may be empty (when the compressed data is an exact multiple of 1 MiB). The reader accepts any length up to 1 MiB.

- The chunk index, the final flag and the length are all inside each chunk's check, and every chunk is bound to the exact header. A reordered chunk, a chunk relabelled as final, a changed length or a chunk moved from another package fails to open.
- The index is a 64-bit counter with a checked increment: it refuses to wrap round instead of reusing a nonce.
- The last chunk always carries the final flag (it may be empty). The reader refuses any other flag value, a chunk after the final one, a length over 1 MiB (before reading it), and a package that ends before its final chunk. A package cut at any chunk boundary is therefore refused.

### 4.7 Part D: trailer and signatures (7,331 bytes)

```
M        = "doughnut-forge v3 package" || 0x00 || H_hdr || T || chunk_count (u64 BE)
ed_sig   = Ed25519.Sign(sender's Ed25519 key, M)
dsa_sig  = ML-DSA-87.Sign(sender's ML-DSA-87 key, M, context "doughnut-forge v3 package", hedged)
block    = Ed25519 public key (32) || ML-DSA-87 public key (2,592)
           || ed_sig (64) || dsa_sig (4,627)                                  = 7,315 bytes
trailer  = AES-256-GCM(K_trailer, 12 zero bytes, block,
                       AAD = H_hdr || T || chunk_count (u64 BE))              = 7,331 bytes
```

- **The signatures cover the content.** M includes the header hash (so every slot, the commitment and the sealed metadata), the transcript of every chunk, and the chunk count. Every recipient knows the package key, so a recipient could rebuild the chunks; but without the sender's private keys they cannot make signatures that pass. (In engine 2 the signature covered only the header.)
- **Both signatures must pass.** Ed25519 is checked in strict mode; ML-DSA-87 with its context.
- **Only recipients see who signed.** The signer block is sealed with a key made from the package key, so the sender's public keys are hidden from anyone who cannot open the package.
- **Nothing may follow the trailer.** Any byte after it refuses the package.

### 4.8 The reader's order of checks

<figure class="diagram">
<svg viewBox="0 0 900 586" role="img" aria-labelledby="reader-title">
<title id="reader-title">The order in which the app checks a v3 file before keeping anything from it</title>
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
<text x="200" y="37">1. Read magic and engine</text>
<text x="200" y="95">2. Suite known? Header at most 10 MiB?</text>
<text x="200" y="145">3. Split the header exactly: padded slot count, exact slot lengths,</text>
<text x="200" y="161">metadata ends at header_len</text>
<text x="200" y="211">4. Try the slots with the person&#39;s identity until one opens</text>
<text x="200" y="269">5. Check the key commitment, in constant time</text>
<text x="200" y="327">6. Make the subkeys; open the metadata; check its padding</text>
<text x="200" y="385">7. Open each chunk into a temporary output, not yet given its final name</text>
<text x="200" y="435">8. Require the final chunk, the 7,331-byte trailer,</text>
<text x="200" y="451">then the end of the file</text>
<text x="200" y="501">9. Open the trailer; both signatures must pass</text>
<text x="200" y="559">10. Only now name the output, then decide how to show the sender</text>
<text x="10" y="62" font-size="12" fill="#64748b">unknown suite</text>
<text x="20" y="87">Made by a</text>
<text x="20" y="103">newer version</text>
<text x="10" y="178" font-size="12" fill="#64748b">no slot opens</text>
<text x="20" y="203">Could not open</text>
<text x="20" y="219">this file</text>
<text x="720" y="270" font-size="12" fill="#64748b">any failure</text>
<text x="730" y="302">Refused: temporary</text>
<text x="730" y="320">output removed,</text>
<text x="730" y="338">nothing kept</text>
</g></svg>
</figure>

1. Read the magic and engine; hand engine 3 to the v3 reader.
2. Check the suite is known (else "Made by a newer version"), and that header_len is at most 10 MiB.
3. Read the whole header and split it exactly: the slot count must be a padded count; each slot's kind must be 1 or 2 and its length exact; the sealed metadata must end exactly at header_len.
4. Try the slots in order with the person's identity, first with its v3 X25519 key, then with its key from before v3 (in memory only), stopping at the first that opens. That slot gives the package key; if none opens, the package is refused ("Could not open this file").
5. Check the key commitment, in constant time. A mismatch refuses the package.
6. Make the subkeys. Open the metadata with its associated data; check its padding exactly.
7. Stream the chunks, checking each one's flag, length and tag, into a **temporary** file or folder named `.forge-partial-…` in the destination folder on Mac and Windows (hidden on the Mac by its leading dot; visible in Windows Explorer while opening), or in the app's own private folder on iPhone, iPad and Android, which the app does not show or name. A note is opened in memory instead.
8. After the payload, read and check any remaining chunks; require the final chunk; read the 7,331-byte trailer; require the end of the file.
9. Open the trailer and check both signatures.
10. Only now give the output its name (or return the note's text), then decide how to show the sender (section 7).

Any failure at any step removes the temporary output; nothing is kept. One exception, chosen on purpose, is a folder whose opening the person stops part-way (section 7.4). Quitting the app normally on Mac or Windows while a file is opening also removes the temporary output. On iPhone, iPad and Android, closing the app from the app switcher, or the system ending it in the background, ends it at once; the temporary output then stays in the app's own private folder until the app next starts, when it is emptied.

On Mac and Windows, if the app itself is stopped while opening (a crash or a force-quit), a temporary file or folder named `.forge-partial-…` (hidden on the Mac, visible on Windows) can be left in the destination folder, holding the part already decrypted, before the signatures were checked. Before it makes the temporary output, the app saves a small record of it in the app's own data folder: the destination folder, the temporary name, whether it is a file or a folder and, on the Mac, the access the system granted to that folder. The record holds no secret and not the name of what is being opened; if it cannot be saved, nothing is opened. When the job ends in any way, or the app quits normally, the record goes with the temporary output. At the next start the app, in the background and without needing the identity unlocked, removes each temporary output recorded by an earlier run that has ended, then its record; new jobs record only into their own run's folder, so this never touches them. It removes only what a record names, inside the recorded folder, never through a link; a `.forge-partial-…` item with no record (for example one left by an older version) is left alone. If the folder cannot be reached (a removed drive, access refused) or the item cannot be removed, the record is kept and tried again at each start, and on Mac and Windows the person is told in which folder the item is, after an unlock once the start-up clean-up has finished, at every start until it is gone; this message cannot be turned off. Encrypting records its temporary output in the same way; that output holds only encrypted bytes, so it is removed, or tried again at the next start, without a message, and is never shown. On iPhone, iPad and Android the temporary output is in the app's own private folder, which the app empties every time it starts.

A package can decompress to far more than its own size, so opening watches the device itself, not the package. As it writes a file, and before each file inside a folder (counted at its full size, at least one disk block), the app checks the free space where it writes; it stops with "Not enough space" before less than 500 MiB or 5% of the volume, whichever is smaller, would be left, and removes everything it wrote for that package. A note is opened in memory: in the new format its trailer and both signatures are checked before any of it is decompressed, and in every format the app checks free memory as the decompressed note grows and stops with "Not enough memory" before the note, and the copy shown on screen, would leave less than 256 MiB (on iPhone and iPad, the memory iOS allows the app); the memory the note grew out of is wiped. The free space is read again after at most 64 MiB written, so the margin holds to within about that much, and it does not cover another app filling the disk at the same moment; on a device that cannot report its free space or memory, nothing is refused. These margins are the same for every package and depend only on the device: there is no limit on the size of a file, folder or note, and one of any size opens on a device with room for it.

<details class="checked">
<summary>How this is checked</summary>

Automated tests check the layout of a package byte by byte against this description, and check the padding rules, the dummy slots and the shuffle (in 60,000 shuffles of three items, each of the six possible orders must come up within a narrow margin of equally often). Two packages sealed from the same file must share nothing but their layout.

Other automated tests deliberately damage packages and require every damaged package to be refused with nothing kept: they cut packages short at every chunk boundary, inside a chunk, at the trailer and one byte short; add one byte after the end; try every other value of every chunk's flag; change single bytes in the salt, each slot, the commitment, the metadata, each chunk's length, content and tag, and the trailer; reorder chunks; move a chunk or a slot from another package; give an unknown suite and crafted lengths; and use a slot count that is not a padded count. They also mix in a second key (a package built so that different slots give different keys), let a recipient rebuild the content under the sender's signatures, and forge a weak X25519 key. Every such package is refused. The counter that refuses to wrap round and the refusal of an over-long chunk before it is read each have tests of their own, and a test reads the app's code to check that the commitment is compared with a constant-time library function and never with an ordinary comparison.

</details>

---

## 5. Identity protection: identity blob v2

**In short.** On the device, the identity's secret is stored only in encrypted form, locked under a key made from the person's password. v3 makes each password guess far more expensive, and stores those settings with the identity so they can be raised again later. Existing identities are upgraded at the next unlock, with no new step.

The identity is stored in the app's settings file (`.forge-settings.dat`) as a blob: the seed sealed with AES-256-GCM under a key made from the person's password. The DID and display name sit next to it in the clear. No private key or password is stored in the clear.

### 5.1 Version 1 (every earlier release)

Argon2id, 19 MiB (19,456 KiB), 2 passes, 1 lane; a random 16-byte salt; a random 12-byte nonce; no associated data. The settings are fixed in the code and not stored in the blob, so they could never be raised.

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

- The identity is stored under the `master_identity` key of `.forge-settings.dat`, as a JSON object with `did`, the display name (`alias`) and `vault` (the blob above) side by side. The DID bound in the AAD is that stored `did` string, as UTF-8.
- `salt` is the 16 bytes in standard Base64 without padding (the PHC "B64" form); Argon2 takes the decoded 16 bytes. `nonce` and `ciphertext` are JSON arrays of numbers, one per byte. Version 1 uses the same field shapes, without `v` and `kdf`.

| Setting | Version 1 | Version 2 (new default) |
|---|---|---|
| Memory | 19 MiB | 256 MiB |
| Passes | 2 | 3 |
| Lanes | 1 | 1 |
| Salt | 16 bytes, random | 16 bytes, random, fresh on every wrap |
| Bound to | nothing | version, Argon2 settings, DID |

- **The settings travel with the blob.** The reader always uses the blob's own settings, so the default can be raised later for new blobs without another version.
- **Bounds.** The reader accepts only Argon2id version 0x13 (19, as stored in `ver`) with 64 to 512 MiB of memory, 3 to 10 passes and 1 to 8 lanes, and checks this before doing any work. A crafted settings file can neither lower the cost below 64 MiB and 3 passes (the lower of RFC 9106's two recommended settings, which also names 4 lanes; the app uses 1) nor raise it above 512 MiB and 10 passes; at the top of that range a slow or low-memory phone can take many seconds, or run short of memory.
- **Bound to its identity.** The associated data ties the blob to its version, its settings and its DID, so a blob cannot be moved to another identity or have its settings lowered without failing to open.
- **Newer versions are named.** A blob with a version newer than 2 is reported as made by a newer version; a blob with no version is version 1.

### 5.3 Upgrade at the next unlock, with no new step

1. The person unlocks as usual, with the password or with fingerprint, face, Face ID or Touch ID where offered (these return the same password from the platform's protected storage; that storage is not changed).
2. The Rust core reads the stored identity from the settings file itself; it ignores anything the screens send.
3. At every unlock the core checks the stored DID against the seed. If the blob is version 1, or the stored DID is not the seed's v3 DID (its DID from before v3, section 2.3; or a DID the seed does not make, as in an edited or damaged file), the core wraps it again as version 2 bound to the seed's v3 DID with a new salt and nonce, opens the new blob in memory, and checks it gives the same seed (in constant time). The stored DID is replaced by the v3 DID in the same save; a DID is never taken from the file.
4. Only then is the new blob saved, by an atomic replace of the settings file (the new file fully replaces the old one, or nothing changes), under the settings lock, and only if the stored identity is still the one that was opened.
5. If anything fails, the stored blob stays as it was and the unlock still succeeds, with the v3 DID on screen; the next unlock tries again.

Creating an identity, restoring it from the recovery words and resetting the password make a version 2 blob, which the core saves itself; the screens never send an identity to be saved.

The one-time cost is two extra Argon2 runs during that first unlock.

### 5.4 What this does and does not change

- A version 1 blob stays on the device until its first unlock in the new version.
- On Mac, iPhone and iPad the settings file is marked to be left out of device backups, and Android allows no app backup. A copy of the settings file made by other means before the upgrade still holds the version 1 blob.
- Argon2id raises the cost of each guess; it cannot save a weak password. Anyone who has the settings file can guess passwords offline.

<details class="checked">
<summary>How this is checked</summary>

Automated tests unlock a version 1 identity and check it is saved as version 2; make the upgrade fail on purpose and check the version 1 identity stays and the unlock still succeeds; check the save is an atomic replace; and change the stored identity between the unlock and the save, and check nothing is overwritten. Settings files with Argon2 settings below the floor or above the ceiling are refused before any work is done, and a blob whose settings were lowered does not open. Every wrap draws a fresh salt and nonce. The version 1 settings are pinned, and a frozen version 1 identity from a released version still unlocks. On Mac, iPhone and iPad, tests check that the settings file is marked to be left out of backups after it is first stored, after a password reset and after it is cleared. Further tests store a version 1 identity under a DID its seed does not make and check that the unlock rewrites it as version 2 under the seed's own DID, that a version 2 identity already under its own DID is left alone, and that a version 2 identity stored under another DID does not unlock.

</details>

---

## 6. Contact cards and contact codes

**In short.** A contact card is a small file a person shares so others can send files to them. The new card carries the new post-quantum keys and is signed twice. The contact code, 16 characters to compare in person or on a call, now covers the person's signing keys as well as their identity, so everyone's code changes once.

A contact card is a small file (`.vltc2`). It is signed but not encrypted: it holds a display name and public keys only. A v1 card is what the app calls an old card; a v2 card is a new card.

### 6.1 Card v1 and contact code v1 (earlier releases)

```
"VLTC" || 0x01 || name length (u16 BE) || name || DID length (u16 BE) || DID
       || Ed25519 public key (32) || Ed25519 signature (64)
```

The signature covers every byte before it, with no label, and is checked with the plain Ed25519 check (not the strict one).

Contact code v1 is `SHA-256("doughnut-forge contact-code v1" || DID)`, first 10 bytes (80 bits), written as 16 Crockford base32 characters in four groups of four (no I, L, O or U, so that no two characters are easily confused).

**Its limit.** Code v1 covers the DID only, not the signing key. Someone could make a card with another person's DID and their own signing key, and it would show the same code. In v3, a v1 card's signing key never makes anyone a named sender (section 7).

### 6.2 Card v2

| Size | Field |
|---|---|
| 4 | `VLTC` |
| 1 | version 0x02 |
| 2 | suite (BE) = 1 |
| 2 + n | name length (BE) and UTF-8 name |
| 2 + n | DID length (BE) and DID |
| 32 | Ed25519 public key |
| 2,592 | ML-DSA-87 public key |
| 1,568 | ML-KEM-1024 public key |
| 64 | Ed25519 signature |
| 4,627 | ML-DSA-87 signature |

A v2 card is about 10.6 KB.

- Both signatures cover `"doughnut-forge contact card v2" || 0x00 ||` every byte from the magic to the end of the ML-KEM-1024 key. Ed25519 is checked in strict mode; ML-DSA-87 uses the context `doughnut-forge card v2` and hedged signing. Both must pass.
- Reading a card refuses: anything but version 2, suite 1; a cut-off card or bytes after it; either signature failing; a DID that does not parse; an ML-KEM-1024 key that fails FIPS 203's input check.
- The ML-KEM-1024 key is covered by the signatures: a changed key fails them.
- The app makes a v2 card only for the person's own identity, signed with their own two signing keys. A card it makes for anyone else's DID stays v1.

**What a valid v2 card shows.** That the card is whole and was signed by the two signing keys it contains. It does not show whose card it is: the DID does not cover the signing keys, so a card with one person's DID and another person's keys can also be valid. That is what the contact code is for.

### 6.3 Contact code v2

```
SHA-256("doughnut-forge contact-code v2" || DID length (u16 BE) || DID
        || Ed25519 public key || ML-DSA-87 public key)
first 10 bytes, as 16 Crockford base32 characters
```

For both code versions, the first 80 bits of the digest are read big-endian and split into 16 groups of 5 bits, most significant first; each group picks a character from `0123456789ABCDEFGHJKMNPQRSTVWXYZ`. The code is shown as four groups of four characters, separated by spaces.

Code v2 covers the DID and both signing keys. A card with someone's DID but another person's keys shows a different code. Making a different card that shows the same code means finding a second input for an 80-bit shortened SHA-256, about 2^80 work for a classical computer. A quantum search would lower that to about 2^40, so for now the code is an aid for comparing cards, not a strong proof against such an attacker. The ML-KEM-1024 key is not in the code; it is bound to the card by the two signatures, whose keys the code covers.

The code is only useful when two people compare it over a channel they trust (in person, or on a call where they know each other's voice). The app shows it; it cannot compare it for them.

### 6.4 In the app

- Importing a v2 card checks it as above and stores the new keys as optional fields in the encrypted contact store; the contact store's file format does not change.
- The person's own Identity screen shows only the v2 code. A contact known only by an old card shows its old code with "Old card: ask for a new one".
- A new card with a contact's DID whose keys differ from the keys already stored for that contact is refused, as in earlier versions. A contact known by a new card is never changed back to an old card, whatever path a card arrives by.
- A contact's 3.0.0 card has a new DID. The "Update contact card" window, opened from the "Old card: ask for a new one" label on a contact known only by an old card, takes a new card and replaces the contact with it, keeping the contact's name and its place in the list. It cannot tell whose card it is, so the window then shows the new card's contact code with the two lines to compare it, as when a card is added. If the new card has the contact's own DID, the window adds the card's keys to the contact instead, and shows its contact code with the same two lines. It refuses an old card with "Old card: ask for a new one". If the new card was already added as a separate contact, it says: "This card is already in your Contacts as a separate contact. Remove this contact to keep only the new one." A new card can also be added with "Add contact", as a separate contact.
- The "Share contact card" window says: "People with an older version of Doughnut Forge need to update before they can add this card."
- v1 cards still import exactly as before.
- When a new card is added, the confirmation shows the contact's name and contact code, asks the person to check it against the one on the contact's own Identity screen, and says to remove the contact if the codes are different. When several cards are added at once, each card's code is shown before they are added. An old card shows no code. Adding is never blocked.
- Each person shares their card once more, so their contacts get the new keys. Until then, their v3 files show "The sender is not in your Contacts, or their contact card is out of date." This is because the old card holds the signing key from before v3, which v3 no longer uses, so they are not named.

**Contact store.** Each identity's contacts are kept in one file, `contacts-<16 hex characters>.vlts`, whose name comes from the contact-store file name key (section 2.2):

```
"VLTS" || version (u16 LE) = 1 || nonce (12 random bytes, fresh on every save)
       || AES-256-GCM(contact-store key, nonce, JSON list of contacts) with its 16-byte tag
AAD = "VLTS" || version (u16 LE)
```

The contact-store key is the 32-byte HKDF key in section 2.2.

<details class="checked">
<summary>How this is checked</summary>

Automated tests build cards and then change each key and each signature in turn, cut cards short, add bytes after the end, give a wrong version or suite, a DID that does not parse and an ML-KEM key that fails the standard's input check; every such card is refused. Other tests check that both signatures cover exactly the message described here with its context, that the Ed25519 check is strict, and that ML-DSA signing is hedged. The contact code tests check its format (four groups of four, easy-to-read characters only), that the same identity always gives the same code, that different identities give different codes, and that code v2 changes when either signing key changes. A frozen v2 card is read back with its name, DID and keys, and a frozen v1 card from a released version still imports.

</details>

---

## 7. Who sent it: the sender, and its limits

**In short.** The app names a contact as the sender only when the file is signed with the keys on that contact's new card. Otherwise it shows that the sender is unknown, and files in older formats always show an unknown sender. The name is only as reliable as the card: compare the contact code.

### 7.1 Who can be named as the sender

After a v3 package has passed every check in section 4.8, including both signatures, the app decides how to show the sender:

| Package | Signer | Shown as | What the screen says |
|---|---|---|---|
| v3 | both keys are the person's own | the person | "From you" |
| v3 | the person's own Ed25519 key with a different ML-DSA-87 key | unknown sender | "The sender is not in your Contacts, or their contact card is out of date." and "If you were not expecting this, check with the person who sent it before you open or use it." |
| v3 | both keys match a contact's v2-card keys | named as that contact | "From" and the contact's name |
| v3 | the Ed25519 key of a contact known only by an old card (in practice only a file made by a test build of v3 before the fix in section 8, which signed with the key from before v3: files from 3.0.0 are signed with the new key, which no old card holds, so they fall in the row "anyone else") | unknown sender; never named | "Sender not shown" and "The sender's contact card is out of date. Ask them for their new card so their files can show their name." |
| v3 | anyone else | unknown sender | "The sender is not in your Contacts, or their contact card is out of date." and "If you were not expecting this, check with the person who sent it before you open or use it." |
| engine 1, engine 2 | anyone | unknown sender | "Sender not shown" and "This file was made by an older version of Doughnut Forge, so it does not say who sent it." |

The core decides the row and tells the screen; the screen only looks up the contact's name from the DID the core gives, and shows "Sender not shown" if that contact is no longer in the list. The guide on iPhone, iPad and Android says the same: only files made with Doughnut Forge 3.0 or later can show who sent them, and only when the sender's contact card is up to date. The File Inspector says the sender can be seen only for files made with Doughnut Forge 3.0 or later.

Only v3 can name a sender, and only when a v2 card binds both signing keys to a contact.

### 7.2 What "named as a contact" means, and what it does not

It means: this package, its header and every byte of its content were signed by the two signing keys that came on the card the person imported for that contact, and nothing has changed since.

It does not mean:

- **That the card belongs to that person.** That is only as good as comparing the card's contact code with the one on the person's own Identity screen; the app shows the code when the card is added or updated, and on the contact's row (section 6.4).
- **That the sender's device was not compromised.** Anyone with the sender's seed, recovery words or unlocked device can sign as them.
- **When it was sent.** v3 packages carry no signed date.
- **That the sender meant it for this person.** The signature covers the package as a whole, including all of its slots, not one recipient.

### 7.3 What "unknown sender" means

The package opened and both signatures passed, but the signing keys do not belong to the person or to any contact known by a v2 card; or the package is in an older format, which cannot name its sender; or the signatures were not reached (section 7.4). An unknown-sender package is shown with a warning, not refused: the content is intact as far as the package's own checks go, but nothing says who made it.

In v3 the warning comes at the end of opening, once the signatures are checked, not at the start.

### 7.4 A folder stopped part-way

When the person stops opening a large folder part-way, the files already finished are kept, the rest of the package is not read, and the trailer and signatures are never checked. The sender is then shown as unknown ("Sender not shown"), and the screen adds: "Because decrypting was stopped, the app could not check who sent this folder."

The kept files did pass their chunks' AES-GCM checks, so they are exactly what someone holding the package key wrote. That could be the sender, or any other recipient of the same package. Only a fully opened package has its signatures checked.

(Stopping while *encrypting* a folder is different: the package is finished and signed, and holds only the files done before the stop.)

### 7.5 Non-deniability: recipients can show others who signed

v3 signatures are ordinary digital signatures over the package. A recipient can show the package, together with its package key or the opened trailer, to anyone else, and that person can check that the signer's keys signed exactly that header and content. The signature stays checkable by anyone who holds the package or the opened signer block; it proves which keys signed, and ties them to a person only as far as that person's contact card does (section 7.2). This is the cost of a signature that covers the content; v3 chooses it so that a recipient cannot change what a signer said. People who need messages they can later deny should not rely on Doughnut Forge for that.

Outsiders who cannot open the package cannot see who signed it: the signer block is encrypted (section 4.7).

<details class="checked">
<summary>How this is checked</summary>

Automated tests check each row of the table in section 7.1: the person's own package; both keys required to match (one matching key is not enough); a contact known only by an old card shown as unknown with a request for the new card; a stranger shown as unknown; and every older format always shown as unknown. Another test has a recipient rebuild a package's content under the original signatures, and the package is refused. A folder stopped part-way keeps its finished files and shows the sender as unknown. A package with a changed trailer keeps nothing. Further tests check what the core tells the screens for each row (only a named contact's identity is passed on, and nothing at all for a file that did not open), and render both the desktop and the phone windows for each row, checking the words above and that no screen claims the sender was confirmed.

</details>

---

## 8. Threat model

**In short.** A threat model lists who might attack, what they could do, and what stops them. v3 is designed against people who get hold of files, change them, or record them now to attack later with a quantum computer. It cannot protect a device that is already compromised, files once recipients have them, or anything from someone who has both the device and its password. The section starts with a weakness that was found and fixed before release, and what it still means for identities made earlier.

### A weakness found and fixed before release

**The flaw, in plain words.** In Doughnut Forge 2.0.0 and earlier, the seed itself (the secret the 24 recovery words write down) was used directly as the identity's X25519 key. The matching public key is part of the identity's DID, which is on every contact card the person shares. A large enough quantum computer, if one is ever built, could work back from that one public key to a short list of possible seeds and tell which one is right. From the seed it could then rebuild every key of the identity, the post-quantum keys included: it could open every file sealed to that identity and sign as that person. For identities, the post-quantum half of the design therefore added no protection against a quantum computer.

**The exact detail.** Before v3, the X25519 secret was the 32-byte seed itself (the X25519 library clamps it when it is used), and its public key, X25519(seed), is the first key in every DID (section 2.2). Shor's algorithm on a quantum computer, or any other way of taking discrete logarithms on Curve25519, gives the clamped scalar, but only modulo the group order. Clamping overwrites 5 bits of the seed (bits 0, 1, 2, 254 and 255). Because a clamped scalar is a multiple of 8 and lies between 2^254 and 2^255, each value modulo the group order has at most one possible scalar. An X25519 public key does not show its sign, so one public key leaves at most 64 candidate seeds. Each candidate can be checked cheaply against public values: the ML-KEM-768 public key in the same DID, which is made from the seed through HKDF, and the Ed25519, ML-DSA-87 and ML-KEM-1024 keys on a v2 card. The right seed is found with certainty. From it follow, through their HKDF labels, the ML-KEM-768, ML-KEM-1024 and ML-DSA-87 private keys and the contact-store key, and the Ed25519 key, which also used the seed directly as its RFC 8032 secret key. (The Ed25519 public key alone did not reveal the seed, because Ed25519's signing scalar is made from SHA-512 of the seed.) The same holds for anyone who finds a classical way to take discrete logarithms on Curve25519.

**How it was found.** The flaw was found by an independent internal review carried out by AI reviewers that had not seen the design work, while checking this paper against the app's code, and it was confirmed by a second AI reviewer that was not told the first finding. No outside audit by human cryptographers has taken place yet.

**The fix.** In v3, every key is made from the seed through HKDF-SHA256 with a label of its own, and the seed is never used directly as a key for anything new; only in memory, to open what was sealed to the old key. The two keys that used it directly now have their own labels: `doughnut-forge v3 x25519 secret` for the X25519 secret and `doughnut-forge v3 ed25519 seed` for the Ed25519 secret key, each 32 bytes from HKDF-SHA256 with no salt (section 2.2). Every public key the app publishes is now made from the seed through HKDF, so no public value reveals the seed. A discrete logarithm on the new X25519 or Ed25519 public key gives only that key's HKDF output; getting from there to the seed would also mean reversing HKDF-SHA256, so there are no candidate seeds to check. Breaking X25519 then opens only the X25519 half of a key slot, and the ML-KEM half is still needed, as the hybrid design intends. The recovery words do not change, so nobody makes a new backup. Each identity's DID and contact code change once (section 2.3). To open files sealed to the old key (files made before v3, and new files from people who still have the old card), the app still makes the old X25519 key from the seed, only in memory, and never publishes it.

**Who is affected.** Keys published by Doughnut Forge 2.0.0 and earlier releases, and by test builds of v3 made before the fix. v3 is the first release with these keys fixed. Anything published under the old keys stays exposed. Wherever an identity's old DID was written down, someone with a large enough quantum computer could in future recover that identity's seed, and with it every key, old and new. The old DID is in, or protects:

- every contact card shared before the fix (v1 cards, and v2 cards from test builds), and any DID shown, copied or screenshotted;
- the header of every older-format file (engine 1), which names each recipient's DID in the clear;
- every file sent to a contact the app knows only from an old (v1) card, including files sent with v3: its key slot is sealed to the X25519 key in that contact's old DID, so it stays exposed in the same way; a new card from the same identity does not change that, only the contact making a new identity does.

For such an identity this would open every file sealed to it, in any format, including files sealed to its new keys after v3, and would let the attacker sign as that person. The app cannot call back a DID that has gone out. For these identities, new recovery words (a new identity, with its new card shared again) are the only fix. Identities made with v3, and identities whose old DID never left the device, are not affected.

### 8.1 What v3 is designed to protect against

| Attacker | Protection |
|---|---|
| Someone who gets a package (a lost USB stick, a copied email, a cloud folder) | Cannot read the content or the name, tell whether it is a file or a folder (a note travels as text, so it shows that it is a note), see who it is for or who signed it, or tell how many people it is for beyond the padded step, except the exact number of recipients known only by an old card (section 8.3) |
| Someone who records packages now to break later with a quantum computer | Every key exchange includes ML-KEM; every v3 signature includes ML-DSA-87; since v3, breaking an X25519 or Ed25519 key does not reveal the seed. Not for an identity whose DID from before v3 was shared, for engine 1 files whose header names that old DID, or for a slot sealed to a contact known only by an old card (section 3.2): see "A weakness found and fixed before release" |
| Someone who changes, cuts, reorders, extends or splices a package | Refused, with nothing kept (section 4.8; see section 8.2 for the app being stopped while opening) |
| A recipient who rewrites content under the signer's signatures | Refused: the signatures cover the content |
| Someone who builds one package that opens differently for different recipients | Refused by the key commitment |
| Someone who forges a contact card in a friend's name | The card shows a different contact code v2, and the app shows it when the card is added. The forged card is caught only when the person compares the codes (section 6.3). The cases at the 3.0.0 launch are listed under this table. |
| Someone with the settings file who guesses passwords | Each guess costs a 256 MiB, 3-pass Argon2id run once the identity has been unlocked in 3.0.0; a settings file or copy from before that still costs 19 MiB and 2 passes per guess (section 5.4) |
| A crafted file meant to crash the app or exhaust memory | Header, chunk and metadata lengths and the Argon2 settings are checked against fixed limits before use. Opening stops before the device runs short of storage or memory, and removes what it wrote (section 4.8); see section 8.2 for what it still costs. |

Forged contact cards at the 3.0.0 launch:

1. Every DID changes once, so each friend's first new card is either added as a new contact or replaces their old contact through "Update contact card"; either way its contact code is shown.
2. A forged new card can replace a contact known only by an old card in the same way, and is only caught when the codes are compared.
3. Until a forged card is found and removed, files signed by its maker show the friend's name, and files sent to that contact are sealed to the keys on the forged card: if it carries the maker's own DID, the maker can open them and the friend cannot; if it copies the friend's DID, neither can.
4. A card that repeats a DID already saved for a contact is refused if that contact was saved with a signing key. This does not help at the 3.0.0 launch: every friend is still saved under their old DID, so a forged card that copies the friend's new DID is accepted, as a new contact through "Add contact" or as a replacement through "Update contact card". The same holds for a card that repeats the friend's saved DID when that contact was saved without a signing key (an old card that carried no signing key of its own). In each case the app shows the card's contact code; files sent to that contact then open for neither of them.

### 8.2 What it does NOT protect against

- **A compromised device.** Malware or anyone with full control of the device while the app is unlocked can read the seed, the password, opened files and anything on the screen. No app can protect against its own platform.
- **Someone with the password and the device, or the 24 recovery words.** Each of these gives the identity.
- **The device passcode on iPhone and iPad**, where Face ID or Touch ID unlock is on: iOS accepts the passcode in place of Face ID or Touch ID.
- **Recipients.** Anyone who can open a package can save, copy, forward or publish what is in it, and can show others who signed it (section 7.5).
- **Metadata outside the package.** The file's size: the total size is visible, and because the header, each chunk's framing (21 bytes: the flag, the length and the tag) and the 7,331-byte trailer are of known size, the compressed size of the content can be worked out from it exactly; its name on disk (by default the original name without its extension, plus `.vlt2`, for example `report.vlt2`; rename it if the name is private), the dates the file system gives it, where it is stored and who it is sent to through other apps. Compression means that, where an attacker can choose part of the content, size differences can reveal something about the rest.
- **Side channels the platform controls.** A side channel is information that leaks from how a device works rather than from what it outputs: timing, power, cache and memory behaviour, the operating system's swap and crash dumps, screenshots by the system, and what other apps can see. The app uses libraries that aim to run in constant time, and wipes most secrets it holds when they are dropped. Some short-lived copies, made inside libraries and in parts of the app's own code (for example while a file is opened, or while a new identity is made), are not wiped. The app's core wipes recovery words it reads (when restoring, resetting the password or checking the words) once it has used them; the words of a new identity, made to be shown, are not wiped. It wipes the password once it has used it, except that after an unlock it keeps the password until the app locks (section 9.1). The recovery words and password also pass through the app's screens when they are shown or typed; that memory is managed by the system's web view and cannot be locked or wiped by the app.
- **A lost password with no recovery words.** There is no server and no reset that does not need the recovery words. The identity, and every package sealed only to it, cannot be opened again.
- **Unencrypted copies.** The original file stays where it was after encrypting, and opened files are normal files. Deleting them is up to the person. On SSDs, deleting or overwriting does not guarantee the old data is gone.
- **Old formats.** Files made before v3 keep their older protections: their signatures do not cover the content, and they always show as from an unknown sender.
- **The app being stopped while opening a file.**
  On Mac and Windows, if the app itself is stopped while opening (a crash or a force-quit), a temporary file or folder named `.forge-partial-…` (hidden on the Mac, visible on Windows) stays in the destination folder until the app next starts and removes it (section 4.8). It holds the part already decrypted, before the signatures were checked. Until then, anyone who can read that folder can read it; if the folder cannot be reached at that start, the item stays and the app says where it is. A normal quit removes it at once. On iPhone, iPad and Android the app opens files into its own private folder and empties it every time it starts, so nothing is left in a folder the person can see.
- **A crafted package that uses up memory or storage.**
    A crafted package can decompress to far more than its own size. The app stops it before the device runs short (section 4.8) and removes what it wrote, but until then it takes up the device's storage or memory, and other apps may briefly have less. New-format notes are checked against their signatures before they are decompressed. New-format files and folders are written as they are read and checked at the end; packages in older formats (engine 1 and engine 2) have a signature over the header only, not over their content. Anyone can make such a package for anyone whose DID or contact card they have.
- **A future quantum computer, for identities whose old DID was shared.** For an identity whose DID or contact card from before v3 was shared, and for every engine 1 file whose header names that DID, a large enough quantum computer could recover the seed and every key, and open what was sealed to that identity. New recovery words (a new identity) are the only fix ("A weakness found and fixed before release", above). The same holds for a file sent to a contact the app knows only from an old card, even by a v3 sender: that slot is sealed to the contact's old DID (section 3.2). Updating the contact with their new card does not remove this, because their seed, and with it their new keys, can be recovered from that old DID; only the contact making a new identity and sharing its card removes it for later files.
- **No forward secrecy and no revocation.** Files are sealed to each recipient's long-lived keys made from the seed (only the sender's side of each slot is fresh), so anyone who later gets the 24 recovery words or the seed can open every recorded file sent to that identity. A leaked identity cannot be revoked or rotated except by making a new identity, and old files stay readable under the old one.
- **Weaknesses not yet known** in the algorithms or libraries used. The hybrid design limits the damage of one broken algorithm, for identities not caught by the limit above; it cannot rule out flaws in both.

### 8.3 What can be seen without the key (a v3 package)

| | Without the key |
|---|---|
| File contents and original name | Hidden |
| File or folder | Hidden (a note travels as text, so it shows that it is a note) |
| Who it is for, who signed it | Hidden |
| How many people can open it | Only the padded step: 4, 8, 16, 32, 64, then multiples of 64 |
| How many recipients are on an old card | Visible, exactly (not who): padding never adds old-card slots, so this number is not hidden. It goes down as people share their new card |
| Length of the original name | Only the padded step of the metadata (512 bytes, 1 KiB, 2 KiB, ...) |
| Size | Visible: the total file size, from which the compressed size of the content can be worked out exactly (the header, each chunk's 21 bytes of framing and the 7,331-byte trailer are of known size) |
| That it is a Doughnut Forge file, engine 3, suite 1 | Visible |
| Dates | None inside, except within a folder (each file's last-modified time, readable only by recipients) |

<details class="checked">
<summary>How this is checked</summary>

The protections in section 8.1 are each tested in the section named beside them. In addition, automated tests look through the stored bytes of a whole v3 package, its slots, commitment and trailer, a v2 card and a version 2 identity blob, and check that none of them shares any run of 8 bytes with a secret. For the whole package these secrets are the package key, the three subkeys made from it, the sender's seed and the Ed25519, ML-DSA-87, ML-KEM-768 and ML-KEM-1024 secrets made from it, and the recipient's seed and ML-KEM secrets; for the v2 card, the seed and its Ed25519, ML-DSA-87 and ML-KEM-1024 secrets; for the identity blob, the seed and the key made from the password. Crafted lengths and out-of-range Argon2 settings are refused before any work is done, without the app crashing.

</details>

---

## 9. Platform differences

**In short.** The cryptography is the same on every platform: one shared core, the same formats and the same bytes. What differs is how each platform guards the app's files and how unlocking with a fingerprint or face works. Android protects the app's files differently from iPhone, and this paper does not claim iPhone's file protection for Android.

### 9.1 The same everywhere

- One Rust core does all the cryptography on every platform: the same code, the same formats, the same bytes. A package, card or identity made on one platform opens on every other.
- The identity blob, the encrypted contact store and the settings file have the same format everywhere.
- While unlocked, the seed is held in libsodium-guarded memory and wiped when the app locks. The core also keeps the password, in ordinary memory, and wipes it when the app locks.
- Recovery words restore the same identity on any platform.

### 9.2 Where the identity is kept, and how unlock works

| Platform | Identity blob | Unlock | Extra protection from the platform |
|---|---|---|---|
| **iPhone and iPad** | In the app's settings file | Password, or Face ID / Touch ID if turned on. The password (not the seed) is then kept in the iOS Keychain, on this device only, readable only while the device is unlocked; iOS releases it after Face ID, Touch ID or the device passcode. | Every app file uses iOS "Complete" data protection: unreadable while the device is locked. Settings file left out of backups. App-switcher privacy cover. |
| **Android** | In the app's settings file, in the app's private folder | Password, or fingerprint or face unlock where the phone has a strong biometric enrolled. The password is kept encrypted under an Android Keystore key that needs a strong fingerprint or face for every use, with no phone PIN fallback. Adding a new fingerprint or face makes that key unusable, and the app then asks for the password and says why. | Credential-encrypted storage: unreadable after a restart until the phone's first unlock, but readable while locked after that. No app backup or device-to-device transfer. Release builds block screenshots and recordings. |
| **Mac** | In the app's settings file | Password only | macOS App Sandbox. Settings file left out of Time Machine backups. |
| **Windows** | In the app's settings file | Password only | None specific to the app. |
| **Linux** | Linux is not a supported platform yet; nothing is claimed for it. | | |

### 9.3 Android is not iOS

Android has no equivalent of the iOS data protection class that iPhone uses for the app's files. On an Android phone that is locked but has been unlocked since its last restart, an attacker who can get past Android's own app separation (a rooted or exploited phone) can read the app's files. The packages, the identity blob and the contact store are still encrypted by the app and need the person's keys or password. The DID and display name in the settings file are not, and a file the app has just opened can be read in its private folder until the app empties it (when the decrypt window closes, after the file is shared or saved, or at the next start). Nothing in the app's text claims iOS-style data protection for Android.

On Android, if the phone's System WebView is older than version 111, the app shows only a screen asking the person to update it from Google Play; its button opens Google Play, and the app itself makes no connection.

### 9.4 Desktop biometrics

Code for unlocking with biometrics (fingerprint or face) on desktop exists but is switched off: the Rust core refuses to release a saved password on desktop, and the screens do not offer it on Mac or Windows.

### 9.5 Same bytes on every processor

A library can, in rare cases, compute different results on different processors. The post-quantum tests (section 11) therefore run on each processor family the app ships on: Mac arm64 (all tests), Mac x86_64 and the iOS Simulator (the NIST test data, the libcrux cross-check, the key, format and alteration tests; the frozen v3 test files), Android arm64 and armv7 (the same tests, run on a Pixel 6a, with the test data checked file by file against the build machine's copy before the run, and the number of test vectors and files checked compared), and Windows x86_64 (the same tests, run in the release build on Windows before the Windows app is made). iPhone and iPad hardware is checked through the app itself: with 3.0.0, files encrypted on a Mac and on an Android phone open on an iPhone and an iPad, and files encrypted there open on the others.

### 9.6 Unlock time

Median time for one Argon2id run at the v2 setting (256 MiB, 3 passes, 1 lane), five runs each: Mac arm64 355 ms; Android emulator (arm64) 440 ms; iOS Simulator 793 ms; Pixel 6a 597 ms with the 64-bit build the phone runs, and 2,304 ms with the 32-bit build, which only phones without 64-bit support run. Timing on a real iPhone was not measured separately. Slower phones take longer; the setting is stored in the blob, so nothing breaks.

<details class="checked">
<summary>How this is checked</summary>

Automated tests read the Android app's settings and code. They check that release builds block screenshots and recordings and turn off app backup and device-to-device transfer. They also check that release builds leave out the permissions to use the internet and to view network connections. Fingerprint or face unlock is checked to need a strong biometric for every use. On Mac, iPhone and iPad, tests check that the settings file is marked to be left out of backups. The desktop biometric path is checked to be refused in the core. The unlock times were measured by hand, five runs on each platform, with the median reported.

</details>

---

## 10. Randomness

**In short.** Every random value the app uses for v3, such as keys, comes straight from the operating system's secure random generator, through one small part of the app. If the operating system cannot supply random bytes, the operation stops; the app never falls back to anything weaker.

### 10.1 One source

Every random value the v3 code uses comes from the operating system's secure random generator, through one small module built on the `getrandom` library. Each draw goes straight to the operating system; nothing is seeded, nothing is cached, and no draw is reused for two purposes. If the operating system's source fails, the operation fails; it never falls back to weaker bytes. The module also checks that the source answers before a job starts, so a job fails before it begins rather than part-way.

### 10.2 What is drawn

| Value | Bytes | When |
|---|---|---|
| Package key (DEK) | 32 | each package |
| file_salt | 32 | each package |
| Progress ID (not stored) | 16 | each package |
| Ephemeral X25519 secret | 32 | each slot, real or dummy |
| ML-KEM encapsulation randomness m | 32 | each slot, real or dummy |
| Throwaway ML-KEM-1024 key seed | 64 | each dummy slot |
| Throwaway X25519 secret | 32 | each dummy slot |
| Dummy wrapped value | 32 | each dummy slot |
| Shuffle draws | 4 each, more on rejection | each package |
| ML-DSA hedging randomness | 32 | each package signature and each card |
| Identity blob v2 salt and nonce | 16 + 12 | each wrap |
| New identity seed | 32 | each new identity |
| Contact store nonce | 12 | each save of the contact store |
| Recovery word check positions | 1 per position, more on rejection | each recovery word check |
| Temporary output name (`.forge-partial-…`) | 8 | each temporary file or folder |
| Record folder of each run of the app | 8 | each start |
| Inbox folder name for a file shared into the app (Android) | 16 | each file shared in or picked |

<details class="checked">
<summary>How this is checked</summary>

Automated tests seal many key slots and identity blobs and check that every random value is new each time and that values drawn for different purposes share no bytes. The randomness source is checked to answer, and to give different output every time.

</details>

---

## 11. Testing

**In short.** Every change to the cryptography was written test-first. The post-quantum algorithms are checked against NIST's own test data and against a second, independent implementation. Sample files in every earlier format the app still reads are kept with the tests, and every new version must open them.

### 11.1 NIST test data

A subset of NIST's ACVP test vectors (published known answers, taken on 13 November 2026, with their source and the hash of the full NIST file recorded) is run for ML-KEM-768 and ML-KEM-1024 (key generation, encapsulation, decapsulation) and ML-DSA-87 (key generation, signing, signature checking). The test data files are pinned by hash.

### 11.2 The libcrux cross-check

The app's RustCrypto code is compared with libcrux, an independent implementation used only in tests. For 3 fixed and 200 fresh random seeds each, both must give identical ML-KEM-768 and ML-KEM-1024 public keys, ciphertexts and shared secrets, open each other's ciphertexts, and agree on FIPS 203's implicit-rejection result for a changed ciphertext; and identical ML-DSA-87 public keys and signatures from the same seed and randomness, each accepting the other's signatures, and RustCrypto refusing them for another message. libcrux, deriving the identity's new keys on its own, must also get the same keys.

### 11.3 Frozen test files, pinned by hash

Every earlier format the app still reads has frozen test files made once by a generator and never regenerated: engine 1 and engine 2 packages, identity blobs, recovery words, contact stores, settings files and a v1 card. v3 adds frozen packages (a note, a file with one old-card recipient, a folder spanning two chunks), a v2 card, a v2 identity blob and a package sealed to a second person's v2 card, and, for the key fix in section 8, a v2 card made with the new keys, packages (engine 2 and v3) sealed to the new keys, and the expected new keys and DIDs of the test identities. The SHA-256 of every frozen file is pinned, and the tests fail if any file is unpinned or changed. Every later version must keep opening all of them.

### 11.4 Alteration tests

Each of these is refused, and nothing is kept: a package cut at every chunk boundary, inside a chunk, at the trailer and one byte short; one byte after the trailer; every other value of every chunk's flag; one changed byte in the salt, a slot, the commitment, the metadata, a chunk's length, ciphertext and tag, and the trailer; an unknown suite; crafted lengths; a slot count that is not a padded count; a recipient rebuilding the content under the signer's signatures; a package holding two keys; a slot moved to another file; a forged low-order X25519 key; a changed recipient key.

### 11.5 Format and round-trip tests

The layout is checked byte by byte, with the padding rules, the dummy slots, the fairness of the shuffle, that two seals of the same file share nothing but the layout, and that packages open for their sender and recipients only.

### 11.6 Leak tests

The stored bytes of a v3 package (header, slots, commitment, trailer), a v2 card and a v2 identity blob are checked to share no 8-byte run with a secret: for the whole package, the package key, the three subkeys made from it, the sender's seed and the Ed25519, ML-DSA-87, ML-KEM-768 and ML-KEM-1024 secrets made from it, and the recipient's seed and ML-KEM secrets; for the v2 card, the seed and its Ed25519, ML-DSA-87 and ML-KEM-1024 secrets; for the identity blob, the seed and the key made from the password.

### 11.7 Reviews

Each part of the work was reviewed by an AI reviewer that had not seen the work, and every problem those reviews found was fixed or raised with the developer before the work was merged. Before release, a fresh AI reviewer reviewed the whole release, with a second pass that read the v3 file reader and writer in full, and a further AI review looked for anything the last changes before release had broken. These are internal reviews, carried out by AI reviewers, not an outside audit: no audit by human cryptographers has taken place yet.

### 11.8 Full checks

The full checks passed for 3.0.0 on the Mac, with the Android tests. On Windows, the same tests run in the release build before the Windows app is made.

<details class="checked">
<summary>How this is checked</summary>

The tests described here are kept with the app's code. The tests that cover a change run with that change, and the full set runs on the platforms listed in section 9.5 before release. The frozen test files are pinned by their hashes, so a changed or regenerated file makes the tests fail.

</details>

---

## 12. Compatibility with older formats

**In short.** Every `.vlt2` file, and every identity, recovery word and contact made by an earlier version, keeps working, with no new step. The one visible change: each identity's DID and contact code change once (section 2.3), so contacts need the new card for files to show the sender's name. Old files are never changed. New files do not open in older versions of the app, which show an error (in 2.0.0, "Could not finish") and change nothing; updating to v3 is enough, once it is available in the person's app store.

### 12.1 What keeps working

| What a person has | After v3 |
|---|---|
| Packages made before v3 (engine 1 and engine 2; they end in `.vlt2`, as v3 files do) | Open as before, for ever. Shown as "Sender not shown", with "This file was made by an older version of Doughnut Forge, so it does not say who sent it.", even from a contact or from the person. |
| Identity blob v1 | Unlocks as before; re-wrapped as v2, bound to the new DID, at the next unlock, with no new step |
| 24 recovery words | Unchanged; restoring gives the same seed, the new DID and every key |
| The person's own DID, contact card and contact code | Change once, at the first unlock in v3 (section 2.3). Files sealed to the old card still open. Contacts holding the old card need the new one before files from the person can show the person's name |
| Contact store | Opens as before; new optional fields only |
| v1 contact cards | Import as before; files from those contacts show as unknown sender until they share a v2 card |
| Saved contacts | Kept, and can still be sent to (an ML-KEM-768 slot sealed to the old DID). Choosing a v2 card with a new DID in "Update contact card" replaces the contact, keeping its name; compare its contact code. |
| Fingerprint, face, Face ID and Touch ID settings | Unchanged |

### 12.2 What happens on save

The app never rewrites an existing package. Every package it makes from v3 on is a v3 package, including when a person opens an old file and encrypts it again. Old files on disk are never changed.

### 12.3 Older apps and new files

- An older app cannot open v3 packages or a v2 identity blob, and refuses a v2 card as an unsupported version (checked in the production release's code; the forward check does not test cards). Nothing is written and nothing is lost.
- The four released versions checked, 2.0.0 (the production release), 0.4.44, 0.4.42 and 0.4.41, each refuse a v3 package and write nothing. (Checked by running each one's engine on the Mac against every frozen v3 package: each fails with an error naming the unsupported engine and writes nothing in the destination or beside the file.) From this release on, a file from a still newer version is reported as "Made by a newer version".
- A v2 identity blob in an older app (possible only by downgrading on a test machine) fails as a wrong password; the recovery words still restore the identity.
- v3 reaches each app store separately, as each store makes it available. Until it reaches a person's store, that person's app cannot open v3 files, as described above, and nothing is lost; after updating, the same files open.

<details class="checked">
<summary>How this is checked</summary>

Frozen files from every earlier format still read (engine 1 and engine 2 packages, version 1 identity blobs, recovery words, contact stores, settings files and a v1 card) are kept unchanged and opened by every new version's tests. Files made by the previous release's code are also kept and opened, folders included. Tests check that a package, card or identity from a newer version is reported as "Made by a newer version", and that an older app reads a version 2 identity's name and then fails to unlock it, as a wrong password would. The production release, 2.0.0, and three earlier ones, 0.4.44, 0.4.42 and 0.4.41, are each checked to refuse every frozen v3 test file with an error naming the unsupported engine, writing nothing in the destination or beside the file, while still opening files made by the current code in the formats they know.

</details>

---

## 13. Libraries

**In short.** Doughnut Forge uses well-known open-source libraries for every algorithm and does not write its own ciphers. The way they are combined (sections 4 to 6) is the app's own code.

From the app's locked list of library versions for the 3.0.0 release.

| Purpose | Library | Version |
|---|---|---|
| AES-256-GCM | aes-gcm (RustCrypto) | 0.10.3 |
| Argon2id | argon2 (RustCrypto) | 0.5.3 |
| ML-KEM-768 and ML-KEM-1024 | ml-kem (RustCrypto) | 0.3.2 |
| ML-DSA-87 | ml-dsa (RustCrypto) | 0.1.2 |
| X25519 | x25519-dalek | 2.0.1 |
| Ed25519 | ed25519-dalek | 2.2.0 |
| Curve25519 | curve25519-dalek | 4.1.3 |
| HKDF | hkdf (RustCrypto) | 0.12.4 |
| SHA-256 and SHA-512 | sha2 (RustCrypto) | 0.10.9 |
| Constant-time comparison | subtle | 2.6.1 |
| Operating system random source | getrandom | 0.2.17 (the app's own randomness module; other libraries also bring 0.3.4 and 0.4.3 into the build) |
| Recovery words | bip39 | 2.2.2 |
| Secrets in memory | secrets (libsodium) | 1.3.0 |
| Wiping secrets from memory | zeroize | 1.9.0 |
| Compression | zstd | 0.13.4 |
| Test cross-check only, never in the app | libcrux-ml-kem, libcrux-ml-dsa | 0.0.11 |

<details class="checked">
<summary>How this is checked</summary>

The versions above are read from the app's locked list of libraries, which fixes the exact version of every library in each build. An automated test checks that the compression libraries stay at or above the versions that fix their published advisories. The post-quantum libraries are checked against NIST's test data and libcrux as described in section 11.

</details>

---

## Glossary

- **AES-256-GCM.** A widely used cipher that encrypts data and adds a 16-byte tag, so any change to the encrypted data makes it fail to open. "256" is the key length in bits.
- **Argon2id.** A password-stretching function that makes each password guess cost a fixed amount of time and memory.
- **Associated data (AAD).** Extra data that is not encrypted but is bound to an encrypted message, so changing it makes the message fail to open.
- **BIP-39.** A published standard for writing a secret as a list of words.
- **Contact card.** A small file (`.vltc2`) holding a person's name and public keys, which they share so others can send files to them.
- **Contact code.** 16 characters made from an identity's DID and, for a new card, its two signing keys. Two people compare it in person or on a call to make sure a card is the right one.
- **DEK, package key.** The random key that protects one file. It is locked separately for each person the file is for.
- **DID.** Decentralised identifier: the public name of an identity, naming its X25519 and ML-KEM-768 public keys.
- **Ed25519.** A widely used classical signature scheme.
- **Ephemeral key.** A key made fresh for one use and then thrown away.
- **Hash (SHA-256, SHA-512).** A function that turns any input into a short, fixed-length fingerprint; changing any byte of the input changes the fingerprint completely.
- **HKDF.** A standard function that turns one secret into several independent keys, each tied to its own label.
- **Hybrid.** A classical method and a post-quantum method used together, so an attacker has to break both. Section 8 gives one limit, for identities whose DID from before v3 was shared.
- **Key commitment.** A value stored in a file that ties it to exactly one key, so one file cannot be made to open differently for different people.
- **Key slot.** The part of a file's header that holds the file's key, locked for one person.
- **ML-DSA-87.** The post-quantum signature scheme standardised by NIST in FIPS 204, at its highest strength setting.
- **ML-KEM-768, ML-KEM-1024.** The post-quantum key exchange standardised by NIST in FIPS 203. 1024 is the highest strength setting.
- **NIST.** The US National Institute of Standards and Technology, which publishes the post-quantum standards used here.
- **Nonce.** A "number used once": a value that must never repeat under the same key.
- **Post-quantum.** Designed to resist attacks by future quantum computers.
- **Recovery words.** The 24 words that are the seed, written down.
- **Salt.** A random value mixed in when a key is made, so the same password or secret gives a different key each time.
- **Seed.** The one 32-byte secret every key of an identity is made from.
- **Side channel.** Information that leaks from how a device works (timing, power, memory) rather than from what it outputs.
- **Signature.** A value made with a private key that anyone with the matching public key can check, showing the signed data has not changed since it was signed.
- **X25519.** A widely used classical key exchange based on elliptic curves.
- **Zstandard.** A compression method, used before encryption to make files smaller.
