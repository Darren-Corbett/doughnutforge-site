# Claims tables: Phase 4 draft posts

App sources are paths in `~/git/doughnut-forge` (app 0.4.42, `a036397`). "Store" means the en-GB fastlane listing (`fastlane/metadata/{mac,ios}/en-GB/`). External pages were checked live on 23 October 2026.

## Post 1: How to encrypt files on a Mac without using the cloud
`src/content/blog/en/encrypt-files-on-mac-without-cloud.mdx`, phrase "encrypt files on Mac without cloud"

| # | Claim in the post | Source |
|---|---|---|
| 1.1 | Doughnut Forge encrypts single files, whole folders and text on your Mac | Mac store `description.txt` ("locks your files, folders and text on your computer"); `secure-directory.json:29, 33` |
| 1.2 | It needs no account and works entirely on your computer, even without an internet connection | Mac store `description.txt`, second paragraph |
| 1.3 | It runs on macOS 12 Monterey or later | `src-tauri/tauri.conf.json` (macOS minimum 12.0); site `download.requires.mac` |
| 1.4 | On setup you choose a password that must be rated Strong | `src/components/lock-screen/unlock-create-password.tsx:47, 50`; `common.json:105` ("Strong") |
| 1.5 | Creating an identity shows a 24-word backup phrase | `identity.json:16` |
| 1.6 | The password cannot be reset | `mobile-views.json:118` |
| 1.7 | Losing both password and backup phrase means the identity and encrypted files cannot be recovered | `mobile-guides.json:25` |
| 1.8 | Your password and keys are never stored on a server | `mobile-guides.json:10` |
| 1.9 | Steps: Secure Directory, Add Folder, the item's ⋮ button or right-click, Encrypt File, "Who can open this?" with Just Me preselected, Encrypt Selection | `app.json:7`; `secure-directory.json:8, 13, 35, 37, 42`; `use-seal-enclave.ts:40-41`; `inner-directory.tsx:282, 437` |
| 1.10 | You can select contacts instead, to share | `secure-directory.json:36` ("Select Contacts") |
| 1.11 | A new `.vlt2` file appears in the same folder | `src-tauri/src/crypto/v2/writer.rs:286-290` |
| 1.12 | The original file is kept | `use-seal-enclave.ts:33` (`shredOriginal` defaults to false); the delete toggle is hidden behind `enableDayTwoFunctionality`, which is off (`seal-enclave-modal/index.tsx:237`, `theme-slice.ts:14`) |
| 1.13 | To open: the file's ⋮ button or right-click, Decrypt & Extract, Save Location, Decrypt File | `secure-directory.json:11, 51, 59` |
| 1.17 | The file menu opens from the ⋮ button or by right-clicking | confirmed by the owner in the current Mac build, 23 October 2026; the menu items are in `inner-directory.tsx:250-302` |
| 1.14 | Each file is locked on its own, so no password travels with it | files are encrypted for identities only: `src-tauri/src/commands/vault.rs:340`, `writer.rs:161-181` |
| 1.15 | You can choose exactly who can open each file | `secure-directory.json:35-37` |
| 1.16 | One-time purchase on each platform, never a subscription | site `home.pricing.*` |
| E1.0 | Disk Utility is in the Utilities folder of your Mac | Apple, [Intro to Disk Utility on Mac](https://support.apple.com/guide/disk-utility/intro-to-disk-utility-dskutl1029/mac) ("Disk Utility is located in the /Applications/Utilities folder.") |
| E1.1 | Disk Utility: File > New Image > Blank Image; name, size, APFS; Encryption menu; enter and re-enter a password, Choose; keep the other settings, Save | Apple Support, [Create a disk image using Disk Utility](https://support.apple.com/guide/disk-utility/create-a-disk-image-dskutl11888/mac) |
| E1.2 | If you forget the disk image password you cannot open it or see its files | same page ("WARNING: If you forget this password…") |
| E1.3 | Open the image, copy files in, eject when done | same page (the image mounts for files to be copied in; eject when finished) |
| E1.4 | FileVault protects the startup disk so data needs the login password | Apple Support, [Protect data on your Mac with FileVault](https://support.apple.com/guide/mac-help/protect-data-on-your-mac-with-filevault-mh11785/mac); Disk Utility page ("protect the contents of the system disk, turn on FileVault") |
| R1.1 | *Reasoning:* a copy on a USB stick or in an email is outside FileVault's protection | follows from E1.4 (FileVault covers the startup disk) |
| R1.2 | *Reasoning:* sharing a disk image means passing its password on | follows from E1.1 |

Not claimed: the "Delete Original File" toggle (hidden behind a feature flag that is off); drag and drop (the app has none).

## Post 2: Offline file encryption: how it works and what it protects
`src/content/blog/en/offline-encryption-privacy.mdx`, phrase "offline file encryption" (retitled 29 October 2026; first published as "Why offline encryption keeps your files private", phrase "offline encryption")

| # | Claim in the post | Source |
|---|---|---|
| 2.1 | Doughnut Forge encrypts files on your device | `mobile-views.json:41`; store `description.txt` |
| 2.2 | You can keep the locked file on your device, in cloud storage, or send it however you like; only the chosen people can open it | `mobile-guides.json:37`; store ("However you send them, only they can open them.") |
| 2.3 | iPhone screenshot: files are encrypted and decrypted on the device, nothing is uploaded | `mobile-views.json:41`; screenshot `fastlane/screenshots/ios/en-GB/iphone_01_secure_file.png`; App Store lookup `itunes.apple.com/lookup?id=6821344597` (iPhone and iPad app, live 27 October 2026) |
| 2.4 | Losing both password and 24-word backup phrase means identity and files cannot be recovered; no server copy | `mobile-guides.json:25`; `identity.json:16`; `mobile-guides.json:10` |
| 2.5 | No account, no servers, no tracking; works entirely on your device, even without an internet connection | store `description.txt`, second paragraph |
| 2.6 | Password and keys are never stored on a server or sent across the network | `mobile-guides.json:10`; from v31 (Darren, 3 Dec 2026): "password and identity … sent over the internet" (behind `<Stage>`) |
| 2.7 | It has a written backup phrase you control | `identity.json:16, 74` |
| 2.8 | This website has no analytics, cookies or tracking scripts | site `faq.data.a`; CLAUDE.md rule; privacy policy section 2 |
| E2.1 | Cloud providers typically manage the encryption keys, which "does not prevent cloud providers from accessing the data" | ICO, [Encryption scenarios](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/security/encryption/encryption-scenarios/) |
| E2.2 | With your own encryption, "the cloud provider only stores the ciphertext and has no access to the encryption keys or the original data" | same page |
| E2.3 | "You could encrypt the data yourself before you upload it", as long as you do not also store the key in the same cloud storage system | same page ("you could encrypt the data yourself before you upload it"; "provided you don’t also store the key in the same cloud storage system"; checked live 29 October 2026, wording matched to the page) |
| E2.4 | Loss of an unencrypted USB stick holding a case file led to enforcement action | same page (CPS enforcement notice) |
| R2.1 | *Reasoning:* if a service holds the key, someone with your stolen account password may be able to open the file | follows from E2.1 |
| R2.2 | *Reasoning:* an email provider or messaging app carrying a locked file cannot see inside; a lost USB stick gives a file that cannot be opened | follows from E2.2 |
| R2.0 | *Reasoning:* often the bigger risk is a readable file somewhere you do not control, not broken encryption | general reasoning, consistent with E2.1 and E2.4 |
| R2.3 | *Reasoning:* the three limits (an unlocked file, lost keys, a compromised device) | general reasoning, no external fact |

Not claimed: that the app cannot connect to the internet (the Mac app has the `network.client` permission; app backlog item 7).

## Post 3: What quantum-safe encryption means, in plain language
`src/content/blog/en/quantum-safe-encryption-explained.mdx`, phrase "quantum-safe encryption"

| # | Claim in the post | Source |
|---|---|---|
| 3.1 | Doughnut Forge is designed to resist attacks by future quantum computers, using NIST-standardised post-quantum algorithms alongside classical ones (owner-approved phrase, 14 November 2026; replaces "what you protect today stays protected", a promise no one can keep) | `docs/TECH-SPEC.md` "Key exchange (post-quantum hybrid)": X25519 (classical) with ML-KEM-768 (NIST FIPS 203); site `faq.quantum.a` |
| 3.2 | It uses a hybrid: the key to each file, folder or note is protected with a long-trusted method and a post-quantum one, and both are needed to open it | `src-tauri/src/crypto/key_slot.rs:20-62` (both secrets combined with SHA-256). No algorithm names, as instructed. |
| 3.3 | This applies to every person a file is encrypted for, including you | `src-tauri/src/crypto/v2/writer.rs:161` (every recipient key slot goes through `key_slot.rs`; the sender is always a recipient) |
| E3.1 | "Most traditional public key cryptography (PKC) algorithms in use today will be vulnerable to attack" | NCSC, [Next steps in preparing for post-quantum cryptography](https://www.ncsc.gov.uk/whitepaper/next-steps-preparing-for-post-quantum-cryptography) (v2.0, 14 August 2024) |
| E3.2 | Symmetric cryptography "is not significantly impacted"; AES with keys of at least 128 bits can continue to be used | same page |
| E3.3 | Today's quantum computers are still limited; when one able to do this will exist is "hard to predict", because "many engineering and physical challenges must be overcome first" | same page ("quantum computers today are still limited") |
| E3.4 | In theory, quantum computers can do certain calculations that are not feasible for ordinary computers | same page ("capable of performing certain computations that would not be feasible for classical computers") |
| E3.5 | The risk of "an attacker collecting and storing data today and decrypting it at some point in the future" | same page |
| E3.6 | Such an attack is "only likely to be worthwhile for very high-value information" | same page |
| E3.7 | A hybrid combines post-quantum and traditional methods | same page (PQ/T hybrid definition) |
| E3.8 | On 13 August 2024, NIST published its first three finalised post-quantum standards: one for general encryption and two for digital signatures | NIST, [first 3 finalized post-quantum encryption standards](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards) |
| E3.9 | NIST encourages starting the move now "because full integration will take time" | same page |
| R3.1 | *Reasoning:* the two-locks explanation and analogy (including "this kind is fast and very strong"), "quantum-safe" and "post-quantum" meaning the same thing, that public-key encryption relies on certain problems being hard, that a hybrid means both methods would have to be broken, and the advice to look for plain claims | general explanation, consistent with E3.1, E3.2 and E3.7 |

Not claimed: that signatures are post-quantum (they are not); "quantum-proof" or "unbreakable" (the word appears only as a warning to readers); any date for quantum computers; the in-app "Hybrid Post-Quantum" label (it sits in a file-details panel that nothing in the app opens, `openInspector` is never called).

## Post 4: How to share encrypted files with someone you trust
`src/content/blog/en/share-encrypted-files.mdx`, phrase "share encrypted files"

| # | Claim in the post | Source |
|---|---|---|
| 4.1 | Creating an identity makes a private key that stays on the device, and a 24-word backup phrase | `identity.json:16`; `mobile-guides.json:63` ("Your private keys and master password never leave your device") |
| 4.2 | Keep the backup phrase safe and never share it | `mobile-guides.json:25` |
| 4.3 | The contact card is a `.vltc2` file; on the Identity screen choose Share Identity, then Share Card or Save File | `identity.json:59`; `share-identity.json:3, 10, 13`; `export-identity-modal.tsx:87-88` |
| 4.4 | The card shows a public name you choose | `share-identity.json:8, 18` |
| 4.5 | The card is safe to share; it lets people encrypt files for you but cannot open anything sent to you | `share-identity.json:21`; `mobile-views.json:121-122` |
| 4.6 | Contacts, Add Contact, pick the card file; several at once | `contacts.json:9`; `share-identity.json:24-26`; `add-contact-modal.tsx:66-70`; Mac `release_notes.txt` |
| 4.7 | The app checks each card as you add it; only comparing the contact code tells you it is the right person's card (reworded 9 November 2026: "has not been tampered with" overstated the check) | `src-tauri/src/engine/contact.rs:213-214` (as recorded at launch; the app repo was not read tonight); v2 `TECH-SPEC-PUBLIC.md` (contact cards are signed; the app does not prove who sent an item); row 4.8 |
| 4.8 | Each contact has a short contact code; compare it with the code on the person's own Identity screen, in person or on a call | Mac `release_notes.txt`; `contact_code.rs:3-5`; `contacts.json:94-97` |
| 4.9 | Only add cards received directly; a card that does not match an existing contact is refused | `mobile-views.json:177`; `contact.rs:68-71`; `errors.json:66` |
| 4.10 | "Who can open this?": select one or several contacts; you are always included too | `secure-directory.json:35-37`; `writer.rs:161` (`let mut recipients = vec![Contact::from_keys(&my_keys)]`) |
| 4.11 | On a computer the locked `.vlt2` file appears next to the original; in the iPhone and iPad app the share sheet opens | `writer.rs:286-290`; `mobile_vault.rs:87-88`; `secure-file.json:24`; App Store lookup `itunes.apple.com/lookup?id=6821344597` (iPhone and iPad app, live 27 October 2026) |
| 4.12 | The locked file does not show who can open it; only those it was encrypted for can unlock it | Mac `release_notes.txt` ("Encrypted files now keep the sender and the recipients private."); `writer.rs` (key slots name nobody); `errors.json:21-22` |
| 4.13 | Send it any way (email, messaging app, cloud folder, USB stick); only the chosen people can open it | store ("However you send them, only they can open them"); `mobile-guides.json:37`; site `faq.share.a` |
| 4.14 | The recipient decrypts with their own identity; no file password | store ("They open them with their own identity"); `vault.rs:340` (no file passwords exist) |
| 4.15 | "Access Denied": not encrypted for this identity, or changed since it was encrypted | `errors.json:21-22` |
| 4.16 | "Unknown Sender Detected": the file still opens, but the app cannot match the sender to one of your contacts | `secure-directory.json:60`; `reader.rs:181-182` |
| 4.17 | Folders encrypted on a computer cannot be opened on iPhone, iPad or Android | `mobile_vault.rs:135, 162`; Android: `~/Desktop/review/android-live/app-answers.md` (Android launch: package, §3 files and text, no folders); `src/data/stores.ts` (android available) |
| 4.18 | Losing the backup phrase and password means files sent to you cannot be opened | `mobile-guides.json:25`; `mobile-views.json:126` |
| 4.19 | Screenshots of the Identity and Contacts screens are from the iPhone app | `fastlane/screenshots/ios/en-GB/iphone_05_identity.png`, `iphone_03_contacts.png`; App Store lookup `itunes.apple.com/lookup?id=6821344597` (iPhone and iPad app, live 27 October 2026) |
| 4.20 | A contact on an older card shows "Old card: ask for a new one" until they share their card again | Owner, 14 November 2026 (the app's words for the joint launch); exact string to be confirmed by the app side in `website-brief.md` |
| 4.21 | After the update to the new file format, everyone has a new contact code | `src/content/white-paper/en.md` section 6.3 (contact code v2); website brief section 1 |
| 4.22 | From stage 3 (every store sells 3.0, `src/data/stages.ts`): the 3.0 warning "The sender is not in your Contacts, or their contact card is out of date." with "If you were not expecting this, check with the person who sent it before you open or use it."; the app names a contact as the sender only when the file is signed with the keys on that contact's new card, otherwise it shows that the sender is unknown, and the name is only as reliable as the card (owner, 18 November 2026: replaces the earlier added sentence, which did not match the final app) | Final white paper (3.0.0, held until stage 3), section 7.1 table and 12.1; sender wording: `~/Desktop/review/website-handoff/v3/decisions.md` decision 4 |
| 4.23 | From stage 3: "Sender not shown" for files made with an older version of Doughnut Forge, which does not say who sent them | Final white paper, sections 7.1 (engine 1 and 2 row) and 12.1 |
| R4.1 | *Reasoning:* the usual advice to send a password separately, and why that is fragile | general advice, no external fact |

Not claimed: QR codes; pasting a contact ID; that the app shows who sent a file; password-only sharing; that a Mac-made file opens on Windows (no test found).

## Comparison posts (published 29 October 2026)

`src/content/blog/en/doughnut-forge-vs-cryptomator.mdx` (published 29 October 2026; phrase "Cryptomator alternative", secondary "encrypt files for cloud storage") and `src/content/blog/en/doughnut-forge-vs-veracrypt.mdx` (published 29 October 2026; phrase "VeraCrypt alternative", secondary "encrypted drive or encrypted files"). The owner approved this table on 29 October 2026 and both posts are live (`draft: false`). Every vendor quote was checked word for word on its live page on 29 October 2026. Independent sources: none used; vendor pages cover every row.

**Re-checked 2 November 2026 (owner's request, before the posts stay in the sitemap):** every Cryptomator row (C1 to C18) and VeraCrypt row (V1 to V12) still matches its source page. Two notes: the Cure53 PDF (C15) is titled "Pentest-Report Tresor Application Crypto" (an app by 1&1), and its scope lists the four Cryptomator crypto libraries, so the claim stands; Cryptomator's pricing page now lists Android full access as a one-time purchase (€29.99) while its Android docs still mention a yearly subscription or a lifetime licence, so C6 still says only "a paid upgrade". The Doughnut Forge rows (D1 to D10) were not re-checked. In the Cryptomator post, "You want to pay once. It is a one-time purchase on each platform, never a subscription." became "You want a one-time purchase on each platform. It is never a subscription." (owner's wording, 2 November 2026; CLAUDE.md bans "pay once").

Rules for both posts (owner): no logos; product names as plain words only; never say or imply the recipient can be sure who sent a file; the year next to every "audited"; no Linux for Doughnut Forge; no "we", no contractions.

### Cryptomator

| # | Claim in the post | Source (vendor) | Checked | Status |
|---|---|---|---|---|
| C1 | Desktop app for Windows, macOS and Linux | [docs: Desktop setup](https://docs.cryptomator.org/desktop/setup/) ("currently available for Windows, macOS, and Linux") | 2026-10-29 | verified |
| C2 | Apps for iPhone and Android | [docs: iOS setup](https://docs.cryptomator.org/ios/setup/), [docs: Android setup](https://docs.cryptomator.org/android/setup/) | 2026-10-29 | verified |
| C3 | On a Mac it recommends installing macFUSE or FUSE-T | [docs: Desktop setup](https://docs.cryptomator.org/desktop/setup/) | 2026-10-29 | verified |
| C4 | Free on desktop | [Pricing](https://cryptomator.org/pricing/) ("absolutely free to use on the desktop") | 2026-10-29 | verified |
| C5 | On iPhone, reading is free; writing needs a one-time in-app purchase | [Pricing](https://cryptomator.org/pricing/) ("read-only mode indefinitely"; "A one-time in-app purchase … will grant you write access") | 2026-10-29 | verified |
| C6 | On Android, write access is a paid upgrade (the model is not stated: the pricing page says one-time, the Android docs mention a subscription and a lifetime licence) | [Pricing](https://cryptomator.org/pricing/); [docs: Android setup](https://docs.cryptomator.org/android/setup/) | 2026-10-29 | verified |
| C7 | Open source, under GPLv3 (or a commercial licence) | [GitHub README](https://github.com/cryptomator/cryptomator) ("dual-licensed under the GPLv3") | 2026-10-29 | verified |
| C8 | No account needed | [cryptomator.org](https://cryptomator.org/) ("no registration") | 2026-10-29 | verified |
| C9 | A vault opens with its password; a recovery key can reset the password; no one else can reset it | [docs: Password and recovery key](https://docs.cryptomator.org/desktop/password-and-recovery-key/) ("We cannot reset the password of a vault for you in any way") | 2026-10-29 | verified |
| C10 | File names are encrypted and the folder structure is hidden | [GitHub README](https://github.com/cryptomator/cryptomator) ("File names get encrypted"; "Folder structure gets obfuscated") | 2026-10-29 | verified |
| C11 | Timestamps, the number of files and folders, and file sizes are not encrypted | [docs: Security target](https://docs.cryptomator.org/security/security-target/) | 2026-10-29 | verified |
| C12 | Built for cloud storage: Dropbox, Google Drive, OneDrive and any service that syncs a local folder | [GitHub README](https://github.com/cryptomator/cryptomator) ("any other cloud storage service which synchronizes with a local directory") | 2026-10-29 | verified |
| C13 | Protecting files on the computer itself is not its focus; it points to full-disk encryption for that | [docs: Security target](https://docs.cryptomator.org/security/security-target/) ("Protection of the files on the local computer is not the focus of Cryptomator") | 2026-10-29 | verified |
| C14 | To share a vault, share it with people you trust and pass the password safely; for teams, Cryptomator Hub unlocks vaults with each person's own account | [docs: Best practices](https://docs.cryptomator.org/security/best-practices/) | 2026-10-29 | verified |
| C16 | Keep the recovery key as safe as the password | [docs: Password and recovery key](https://docs.cryptomator.org/desktop/password-and-recovery-key/) ("Keep it as safe as your password") | 2026-10-29 | verified |
| C17 | An unlocked vault is a drive you work in like a USB stick | [GitHub README](https://github.com/cryptomator/cryptomator) ("Just work on the virtual drive as if it were a USB flash drive"); [docs: Accessing vaults](https://docs.cryptomator.org/desktop/accessing-vaults/) ("the virtual drive") | 2026-10-29 | verified |
| C15 | Its encryption libraries were audited by Cure53 in 2017 | [Cure53 report, 27 November 2017](https://cryptomator.org/audits/2017-11-27%20crypto%20cure53.pdf) | 2026-10-29 | verified |
| C18 | Cryptomator encrypts on your own device | [GitHub README](https://github.com/cryptomator/cryptomator) ("Secure client-side encryption for your cloud storage") | 2026-10-29 | verified |
| RC1 | *Reasoning:* the two do different jobs and do not compete for the same one; the "fits" lines in "In short" | follows from C12, C17, D5, D6 ("Two different jobs") | 2026-10-29 | verified |

### VeraCrypt

| # | Claim in the post | Source (vendor) | Checked | Status |
|---|---|---|---|---|
| V1 | Free and open source, for Windows, Mac and Linux | [veracrypt.io](https://veracrypt.io/en/Home.html) ("free open source disk encryption software for Windows, Mac OSX and Linux") | 2026-10-29 | verified |
| V2 | No official mobile app | [Android & iOS Support](https://veracrypt.io/en/Android%20%26%20iOS%20Support.html) ("no plans to develop an official VeraCrypt mobile app") | 2026-10-29 | verified |
| V3 | On a Mac: macOS 12 Monterey or later, in a build for macFUSE or one for FUSE-T | [Downloads](https://veracrypt.io/en/Downloads.html) | 2026-10-29 | verified |
| V4 | Licensed under Apache 2.0 and the TrueCrypt License 3.0 | [VeraCrypt License](https://veracrypt.io/en/VeraCrypt%20License.html) | 2026-10-29 | verified |
| V5 | Nothing can be decrypted without the correct password or key | [FAQ](https://veracrypt.io/en/FAQ.html) ("does not allow decryption of data without knowing the correct password or key") | 2026-10-29 | verified |
| V6 | Keyfiles can be combined with the password; a PIM, if set, must be entered every time | [Keyfiles](https://veracrypt.io/en/Keyfiles.html); [PIM](https://veracrypt.io/en/Personal%20Iterations%20Multiplier%20%28PIM%29.html) | 2026-10-29 | verified |
| V7 | A container is a normal file that can sit on any storage | [VeraCrypt Volume](https://veracrypt.io/en/VeraCrypt%20Volume.html) | 2026-10-29 | verified |
| V8 | It encrypts whole hard disks, USB drives and memory sticks | [VeraCrypt Volume](https://veracrypt.io/en/VeraCrypt%20Volume.html) | 2026-10-29 | verified |
| V9 | It encrypts the Windows drive the computer starts from | [System Encryption](https://veracrypt.io/en/System%20Encryption.html) | 2026-10-29 | verified |
| V10 | Hidden volumes inside another volume, and a hidden operating system "whose existence should be impossible to prove" | [Hidden Volume](https://veracrypt.io/en/Hidden%20Volume.html); [Hidden Operating System](https://veracrypt.io/en/Hidden%20Operating%20System.html) | 2026-10-29 | verified |
| V11 | To share, people share the container file and each mounts it on their own computer | [Sharing over Network](https://veracrypt.io/en/Sharing%20over%20Network.html) ("locally mount the shared file") | 2026-10-29 | verified |
| V12 | Audited by Quarkslab in 2016; the fixes shipped in version 1.19 in October 2016 | [veracrypt.io](https://veracrypt.io/en/Home.html); [FAQ](https://veracrypt.io/en/FAQ.html) | 2026-10-29 | verified |
| RV1 | *Reasoning:* everyone who opens a shared container needs its password | follows from V5 and V11 | 2026-10-29 | verified |
| RV2 | *Reasoning:* VeraCrypt encrypts on your own computer: it is software you install on Windows, Mac or Linux that encrypts drives and containers | follows from V1, V8; [veracrypt.io](https://veracrypt.io/en/Home.html) ("Encryption is automatic, real-time (on-the-fly)") | 2026-10-29 | verified |
| RV3 | *Reasoning:* the two do different jobs and do not compete for the same one; the "fits" lines in "In short" | follows from V7, V8, D5, D6 ("Two different jobs") | 2026-10-29 | verified |

### Doughnut Forge (existing sources, no new claims)

| # | Claim in the post | Source | Checked | Status |
|---|---|---|---|---|
| D1 | For iPhone and iPad, Android, Mac and Windows (Android from the joint launch) | `src/data/stores.ts`; site `faq.which.a` (Linux left out, owner) | 2026-10-29 | verified |
| D2 | One-time purchase on each platform, never a subscription | row 1.16; site `faq.platforms.a` | 2026-10-29 | verified |
| D3 | No account and no servers; works entirely on the device, even without an internet connection | rows 1.2, 2.5 | 2026-10-29 | verified |
| D4 | Encrypts files and text; whole folders on a computer only, not on iPhone, iPad or Android | rows 1.1, 4.17; `~/Desktop/review/android-live/app-answers.md` (Android launch: package, §3 files and text, no folders); `src/data/stores.ts` (android available); HANDOVER "Mobile first" | 2026-10-29 | verified |
| D5 | Each file or note is encrypted for the people you choose, who open it with their own identity; there is no file password | rows 1.14, 4.10, 4.14; from v31 (Darren, 7 Dec 2026): "each file or message" (behind `<Stage>`). | 2026-10-29 | verified |
| D6 | The locked file can be sent any way, including a cloud folder; the other person needs Doughnut Forge to open it | row 4.13; site `faq.recipient.a` | 2026-10-29 | verified |
| D7 | If you lose your password and every way to recover your identity (your 24-word backup phrase), your files cannot be opened | row 2.4; app `identity.json:16, 20` (24 words). Recovery shards are not named: the Security tab that makes them is hidden behind `enableDayTwoFunctionality`, which is off (`theme-slice.ts:14`, `common.ts` `ALMOST_ALL_TABS`) | 2026-10-29 | verified |
| D8 | Uses post-quantum encryption and signatures (from the joint launch) | row 3.1; `src/content/white-paper/en.md` section 3.3 (Ed25519 with ML-DSA-87) | 2026-11-14 | verified |
| D9 | Not open source | app `Cargo.toml` (`license = "Proprietary"`) | 2026-10-29 | verified |
| D10 | No independent security audit yet | site `security.audit.text` ("planned" dropped, owner) | 2026-10-29 | verified |

### Removed (no source found, so not claimed)
- VeraCrypt: cloud sync; file name encryption; system encryption on Mac or Linux; any account or server.
- Both: sharing with a per-person public key.
- Any Cryptomator audit after 2017 or VeraCrypt audit after 2016.
- The exact Android price model for Cryptomator (see C6).
- Any comparison of encryption strength, and anything about either product and post-quantum encryption.
- Recovery shards in Doughnut Forge (not available to users yet, see D7).

## Post 5: Breaches keep happening. Here is what you can still control
`src/content/blog/en/protect-personal-files-from-data-breaches.mdx`, phrase "protect personal files from data breaches". Topical post on the 28 October 2026 DHS personnel breach, approved by the owner on 29 October 2026. Every external quote re-checked live on 29 October 2026 before publishing (NPR, BBC, ICO). Guardrails (owner): no political stance or quotes; the group, leak site, database, publishers and sign-on company are not named or linked; hacker statements marked as claims; never suggests Doughnut Forge would have prevented it.

| # | Claim in the post | Source | Checked |
|---|---|---|---|
| 5.N1 | Names, phone numbers and work addresses of more than 40,000 DHS staff and contractors were published | [NPR](https://www.npr.org/2026/10/28/nx-s1-6021497/dhs-hack-ice) ("names, phone numbers and addresses of more than 40,000"; contractors named); [BBC](https://www.bbc.co.uk/news/articles/cq8jzkpjr28vo) ("names, work addresses and phone numbers"). The cautious figure (NPR) is used | 2026-10-29 |
| 5.N2 | The BBC puts the figure at more than 41,000 | [BBC](https://www.bbc.co.uk/news/articles/cq8jzkpjr28vo) | 2026-10-29 |
| 5.N3 | The group **claims** it got in through a single sign-on service | [BBC](https://www.bbc.co.uk/news/articles/cq8jzkpjr28vo) (the company is named there, not in the post) | 2026-10-29 |
| 5.N4 | Single sign-on is a tool organisations use to control who can log in to internal systems | [BBC](https://www.bbc.co.uk/news/articles/cq8jzkpjr28vo) ("a popular online security tool that organisations use to ensure that only people with access to internal platforms are logging on") | 2026-10-29 |
| 5.N5 | The company said it has "no evidence our data or systems were compromised" | [BBC](https://www.bbc.co.uk/news/articles/cq8jzkpjr28vo) | 2026-10-29 |
| 5.N6 | DHS said it is "aware of a potential breach" | [NPR](https://www.npr.org/2026/10/28/nx-s1-6021497/dhs-hack-ice); [BBC](https://www.bbc.co.uk/news/articles/cq8jzkpjr28vo) | 2026-10-29 |
| 5.N7 | "the third time in recent weeks that a government agency has been targeted by leaks or hacks" | [BBC](https://www.bbc.co.uk/news/articles/cq8jzkpjr28vo) | 2026-10-29 |
| 5.E1 | ICO: "you could encrypt the data yourself before you upload it"; it helps only if the key is not also stored in the same cloud storage | [ICO: Encryption scenarios](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/security/encryption/encryption-scenarios/) ("provided you don’t also store the key in the same cloud storage system") | 2026-10-29 |
| 5.D1 | Encrypts files and text on iPhone, iPad, Android phone, Mac or Windows PC; works entirely on the device, even without an internet connection; whole folders on a computer | rows D1, D3, D4, 1.1, 2.5; `src/data/stores.ts` | 2026-10-29 |
| 5.D2 | No servers, no account; password and keys never stored on a server or sent across the network | rows D3, 2.6; site `faq.storage.a`, `security.keys.text` | 2026-10-29 |
| 5.D3 | Encrypt a private message for your contacts and share it however you like | `src/i18n/store/en.json` ("Encrypt text" feature) | 2026-10-29 |
| 5.D4 | You choose who can open each file; each opens it with their own identity; no file password | rows D5, 4.10, 4.14 | 2026-10-29 |
| 5.D5 | The locked file can stay on the device, go in a cloud folder, or be sent by email, messaging app or USB stick; only the chosen people can open it | rows 2.2, 4.13 | 2026-10-29 |
| 5.D6 | Creating an identity gives a 24-word backup phrase | row 1.5 | 2026-10-29 |
| 5.D7 | Losing the password and every way to recover the identity (the 24-word backup phrase) means files cannot be opened; no server copy | rows D7, 2.4 | 2026-10-29 |
| 5.D8 | Screenshot: files are encrypted and decrypted on the device, nothing is uploaded | row 2.3 | 2026-10-29 |
| 5.D9 | One-time purchase on each platform, never a subscription | row D2 | 2026-10-29 |
| 5.R1 | *Reasoning:* it cannot protect data other organisations hold about you, or a file already unlocked | follows from 5.D1 and 5.D5 (it works only on files you encrypt) | 2026-10-29 |

Not claimed: that Doughnut Forge would have prevented the breach; any name of the group, company, leak site, database or publishers; any political statement; DHS statements beyond "aware of a potential breach".

## Download page requirements (19 November 2026)

| # | Claim on the page | Source |
|---|---|---|
| DL1 | `download.requires.android`: "Needs Android 10 or later, with Android System WebView 111 or later (updated from Google Play)." Shown only once Android is on sale (`src/data/stages.ts`, stage "android") | Android 10: `app-answers.md` §4 (minimum Android 10, API 29), owner's yes in `docs/android-release-plan.md` item 9. WebView 111 and the update from Google Play: final white paper (3.0.0, held until stage 3), section 9.3 ("if the phone's System WebView is older than version 111, the app shows only a screen asking the person to update it from Google Play"). Owner's yes to the wording, 19 November 2026 |
| DL3 | `download.requires.ios`: "Needs iOS or iPadOS 17 or later." | Owner, 24 November 2026: `minimumSystemVersion` "17.0" in the 3.0.0 release candidate; the App Store listing also says 17.0 for 2.x |
| DL4 | `download.requires.android` is now only "Needs Android 10 or later."; the WebView advice moved to the Support answer `faq.webview.q`/`faq.webview.a`: Android System WebView, a free part of Android, shows the app's screens; version 111 or later; older, and the app shows only a screen asking for the update from Google Play | Same sources as DL1 (white paper 9.3; owner's yes to the wording, 24 November 2026, REVIEW item 28) |
| DL5 | `home.freeLine`: "On {free}, Doughnut Forge is free to download and use." under the Home headline, naming only the phone stores that sell 3.0 | The approved sentence (pricing-and-unlock.md v2), cut after "and use" (owner, 24 November 2026, REVIEW item 28) |
| DL2 | From the Android stage, the platform lists that say files and text can be encrypted and shared name Android: `meta.home.description`, `home.lead`, `home.what.text`, `meta.features.description`, `features.lead`, `blog.cta.text` | Owner, 19 November 2026: Android 3.0.0 can encrypt text and share it through the phone's share sheet; approved Play listing: "Encrypt text: Encrypt a private message for your contacts and share it however you like." Files on Android: `app-answers.md` §3 (single files; no folders). Nothing is claimed about how shared text opens |

## Site FAQ and Technical details page (30 October 2026)

The Technical details page (`/security/technical-details/`, strings `technical.*` in `src/i18n/ui/en.ts`) states only what is in `docs/TECH-SPEC.md`, section by section. Two changes from that file: "password" in place of "passphrase" (the app's own word), and no library versions. The message length figures in TECH-SPEC.md are left out because they were calculated, not measured.

FAQ answer `faq.messaging.a` ("Why not just use WhatsApp or another encrypted messaging app?"). WhatsApp pages checked live on 30 October 2026.

| # | Claim in the answer | Source |
|---|---|---|
| F1 | WhatsApp encrypts messages end to end | [WhatsApp Privacy Policy](https://www.whatsapp.com/legal/privacy-policy), "Your Messages": "We offer end-to-end encryption for our Services. End-to-end encryption means that your messages are encrypted to protect against us and third parties from reading them." |
| F2 | You rely on the company's rules for backups | same policy: "if you use a data backup service integrated with our Services (like iCloud or Google Account), they will receive information you share with them, such as your WhatsApp messages." |
| F3 | ...and on what it can see about how you use it | same policy, "Usage and Log Information": "how you interact with others using our Services ... and the time, frequency, and duration of your activities and interactions" |
| F4 | Doughnut Forge encrypts the file or message itself, on your device | `docs/TECH-SPEC.md` opening paragraph |
| F5 | It can be pasted as text into a social media post, as long as the text arrives unchanged | `docs/TECH-SPEC.md` "Copying an encrypted message as text" ("It can be pasted into an email, a chat or a post"; changes inside it stop it opening; not tested with each app); from v31 (Darren, 7 Dec 2026): messages are sent as files; this sentence leaves the FAQ when faq.messaging.a is rewritten (step 7b). |
| F6 | Only the people you choose can open it | `docs/TECH-SPEC.md` "Keys and identity" (the item's key is sealed for each recipient and for you); site `faq.recipient.a` |
| F7 | The service can still see that something was sent or posted, when, and roughly how big it is | `docs/TECH-SPEC.md` "What can be seen without the key" (size visible, roughly); that a carrier sees when something passes through it follows from carrying it (WhatsApp's own policy, F3, records time) |

## Post 6: Can WhatsApp read my messages? Encryption, trust and what to check
`src/content/blog/en/can-whatsapp-read-my-messages.mdx`, phrase "can WhatsApp read my messages". Topical post on the 2026 US investigation into claims about WhatsApp. Every claim checked against its source again, live, on 30 October 2026. Guardrails: the claims are allegations; the agency's own wording and Meta's denial are given; nothing says or implies that anyone reads WhatsApp messages; no political stance; WhatsApp is never called insecure.

| # | Claim in the post | Source | Checked |
|---|---|---|---|
| 6.1 | WhatsApp messages are end-to-end encrypted; quoted definition | [WhatsApp Privacy Policy](https://www.whatsapp.com/legal/privacy-policy) ("End-to-end encryption means that your messages are encrypted to protect against us and third parties from reading them.") | 2026-10-30 |
| 6.2 | Messages are deleted from WhatsApp's servers once delivered | same ("Once your messages are delivered, they are deleted from our servers.") | 2026-10-30 |
| 6.3 | In January 2026 Bloomberg reported that an agent in the Office of Export Enforcement, part of the Bureau of Industry and Security, had investigated claims that Meta can access encrypted WhatsApp messages | [The Star (Bloomberg), 30 January 2026](https://www.thestar.com.my/tech/tech-news/2026/01/30/us-has-investigated-claims-whatsapp-chats-arent-private); [The Guardian, Aisha Down, 31 January 2026](https://www.theguardian.com/technology/2026/jan/31/us-authorities-reportedly-investigate-claims-that-meta-can-read-encrypted-whatsapp-messages) (reports the investigation and the lawsuit; Meta called the claim "categorically false and absurd") | The Star 2026-10-30; the Guardian checked by owner in browser, 30 Oct 2026 |
| 6.4 | In April 2026 Bloomberg reported that the investigation had been closed; no official reason given | [The Star (Bloomberg), 29 April 2026](https://www.thestar.com.my/tech/tech-news/2026/04/29/us-ends-investigation-into-claims-whatsapp-chats-arent-private) (no reason from the agency on the page) | 2026-10-30 |
| 6.5 | The agent looked into the claims through much of 2025, and in January 2026 emailed officials at other agencies | same ("Through much of 2025"; "In January, the agent sent more than a dozen officials at other agencies an email") | 2026-10-30 |
| 6.6 | The agent's words: "Meta can and does view and store all the text messages, photographs, audio and video recordings" | same | 2026-10-30 |
| 6.7 | A bureau spokesperson: "unsubstantiated and outside the scope of his authority as an export enforcement agent" | The Star, 30 January and 29 April 2026 | 2026-10-30 |
| 6.8 | Meta later repeated that the bureau had called the allegations unsubstantiated | The Star, 29 April 2026 (Meta spokesperson: "calling its own employee's allegations unsubstantiated") | 2026-10-30 |
| 6.9 | Meta: "The claim that WhatsApp can access people's encrypted communications is patently false." | The Star, 29 April 2026 | 2026-10-30 |
| 6.10 | WhatsApp collects how you interact with others, the time, frequency and duration of activity, "last seen" and connection details such as your IP address | WhatsApp Privacy Policy, "Usage and Log Information" and "Device and Connection Information" | 2026-10-30 |
| 6.11 | A backup service such as iCloud or a Google Account receives your WhatsApp messages | same ("they will receive information you share with them, such as your WhatsApp messages") | 2026-10-30 |
| 6.12 | In 2017 UK officials asked WhatsApp for "technical solutions" to hand over messages; WhatsApp refused, saying it cannot hand over what it does not store | [Sky News, Tom Cheshire, 19 September 2017: "WhatsApp rejected Government request to access encrypted messages"](https://news.sky.com/story/whatsapp-denies-government-access-to-encrypted-messages-11043069); [IBTimes UK, 20 September 2017](https://www.ibtimes.co.uk/whatsapp-rejects-british-government-demand-backdoor-access-encryped-messages-1640133) ("technical solutions"; "cannot hand over what it doesn't store") | IBTimes 2026-10-30; Sky News checked by owner in browser, 30 Oct 2026 |
| 6.13 | In 2025 Apple stopped offering Advanced Data Protection to new UK users; iMessage and FaceTime stay end-to-end encrypted | [Apple Support 122234](https://support.apple.com/en-gb/122234) (published 23 September 2025) | 2026-10-30 |
| 6.14 | Doughnut Forge encrypts files and short messages on your device; no account; no Doughnut Forge servers | `docs/TECH-SPEC.md` opening; site `security.servers.text` | repo |
| 6.15 | An encrypted message is plain text and can be pasted into an email, chat or post if the text arrives unchanged; not tested with every app | `docs/TECH-SPEC.md` "Copying an encrypted message as text"; from v31 (Darren, 7 Dec 2026): the sentence leaves the post (behind `<Stage>`); messages are sent as files. | repo |
| 6.16 | Each person needs Doughnut Forge and their own identity, added once from their contact card | site `faq.recipient.a`, `faq.share.a` | repo |
| 6.17 | The carrier can see that something was sent or posted, when, and roughly how big; recipients can copy what is inside | `docs/TECH-SPEC.md` "What can be seen without the key" and "What Doughnut Forge does not protect against" | repo |
| 6.18 | One-time purchase on each platform, never a subscription; iPhone and iPad, Mac, Windows | site `home.pricing.*`; `src/data/stores.ts` | repo |
| 6.19 | Section "Is WhatsApp private?" (added 16 November 2026): rows 6.1, 6.2, 6.10 and 6.11, quoted word for word, plus: groups you create, join or are added to "get associated with your account information" | WhatsApp Privacy Policy, "Your Connections" ("You can create, join, or get added to groups and broadcast lists, and such groups and lists get associated with your account information."); rows 6.1, 6.2, 6.10 and 6.11 re-checked on the same page | 2026-11-16 |

## Post 7: Harvest now, decrypt later: what it means for files you keep for years
`src/content/blog/en/harvest-now-decrypt-later.mdx`, phrase "harvest now decrypt later". Topical post on the 4 November 2026 NSA, ASD's ACSC and CISA guidance on post-quantum questions to ask vendors; also backlog row 10. Every external quote re-checked live on 9 November 2026 against the page text (the NSA release in a WebKit browser, because it refuses plain downloads). The guidance PDF itself was not opened, so none of its own questions are quoted; the post's six questions are its own and say so. Guardrails: no algorithm names; NIST 2024 only in general; no date for quantum computers; never says the app protects copies already taken; "unbreakable" appears only as a warning to readers, as in post 3.

| # | Claim in the post | Source | Checked |
|---|---|---|---|
| 7.1 | On 4 November 2026 the NSA, the Australian Signals Directorate's Australian Cyber Security Centre (ASD's ACSC) and the US Cybersecurity and Infrastructure Security Agency (CISA) released "Post-quantum questions to ask your vendors: Evaluating third-party readiness for post-quantum cryptography" | [NSA press release](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4641375/nsa-joins-asds-acsc-and-cisa-to-provide-practical-questions-to-evaluate-third-p/) ("Nov. 4, 2026"; agency names and title as given) | 2026-11-09 |
| 7.2 | It is for organisations: buying, contract renewals and checking existing suppliers | same ("for use during procurement activities, contract renewals, or ongoing vendor assurance processes") | 2026-11-09 |
| 7.3 | "will depend on its vendors' readiness, transparency, and roadmaps." | same | 2026-11-09 |
| 7.4 | The release warns that leaving the questions too late risks "discovering a critical product, service, or dependency cannot support PQC within required timeframes." | same ("Early, structured engagement also reduces the likelihood of late-stage surprises, such as …") | 2026-11-09 |
| 7.5 | "an attacker collecting and storing data today and decrypting it at some point in the future" | [NCSC: Next steps in preparing for post-quantum cryptography](https://www.ncsc.gov.uk/whitepaper/next-steps-preparing-for-post-quantum-cryptography) (version 2, published 14 August 2024); also E3.5 | 2026-11-09 |
| 7.6 | "most traditional public key cryptography (PKC) algorithms in use today will be vulnerable to attack." | same; E3.1 | 2026-11-09 |
| 7.7 | "hard to predict when this may happen as many engineering and physical challenges must be overcome first." | same; E3.3 | 2026-11-09 |
| 7.8 | "is only likely to be worthwhile for very high-value information." Storing data for years costs money | same ("Given the cost of storing vast amounts of old data for decades, such an attack is only likely to be worthwhile for very high-value information."); E3.6 | 2026-11-09 |
| 7.9 | Stronger protection for "particularly sensitive data that needs to be kept secure for a long period of time." | same | 2026-11-09 |
| 7.10 | On 13 August 2024 NIST published its first finalised post-quantum standards and encouraged system administrators "to begin transitioning to the new standards as soon as possible" | [NIST release](https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards) ("August 13, 2024"; "NIST is encouraging computer system administrators to begin transitioning to the new standards as soon as possible."); E3.8 | 2026-11-09 |
| 7.11 | NCSC milestones: by 2028 "Build an initial plan for migration"; by 2031 "Carry out your early, highest-priority PQC migration activities"; by 2035 "Complete migration to PQC of all your systems, services and products" | [NCSC: Timelines for migration to post-quantum cryptography](https://www.ncsc.gov.uk/guidance/pqc-migration-timelines). No page date given in the post | 2026-11-09 |
| 7.12 | These dates are aimed mainly at large organisations and operators of critical systems | same ("primarily aimed at technical decision-makers and risk owners of large organisations, operators of critical national infrastructure systems …") | 2026-11-09 |
| 7.13 | Doughnut Forge is designed to resist attacks by future quantum computers, using NIST-standardised post-quantum algorithms alongside classical ones | site `faq.quantum.a`, `security.quantum.text`; row 3.1 | 2026-11-14 |
| 7.14 | It uses a hybrid: the key to each file, folder or note is protected with a long-trusted method and a post-quantum one, both needed; this applies to every person a file is encrypted for, including you | rows 3.2, 3.3; `docs/TECH-SPEC.md` "Key exchange (post-quantum hybrid)" | repo |
| 7.15 | Files are encrypted on your own device; password and keys are never stored on a server or sent across the network | site `security.device.text`, `faq.storage.a`, `security.keys.text`; row 2.6; from v31 (Darren, 3 Dec 2026): "password and identity … sent over the internet" (behind `<Stage>`) | repo |
| 7.16 | The technical details page names the exact methods and lists what Doughnut Forge does not protect against, including a compromised device and anyone who can open a file copying what is inside | site `security.technical.text`; `docs/TECH-SPEC.md` "What Doughnut Forge does not protect against"; row 6.17 | repo |
| 7.17 | Screenshot caption: files are encrypted and decrypted on the device, and nothing is uploaded | row 2.3; same image, alt text and caption as post 5 | repo |
| 7.18 | No independent security audit yet; one is planned | site `security.audit.text` ("One is planned."); `src/data/roadmap.ts` (`roadmap.audit`, later) | repo |
| 7.19 | Available for iPhone and iPad, Android, Mac and Windows; one-time purchase on each platform, never a subscription | `src/data/stores.ts` (ios, android, mac, windows available); site `home.pricing.title`, `faq.platforms.a` | repo |
| 7.20 | Losing your password and your 24-word backup phrase means your files cannot be opened | rows D7, 2.4; site `faq.backup.a` | repo |
| 7.21 | Reasoning, not a sourced fact: the two clocks; protecting long-lived files as if the second clock might run out first; examples of long-lived files; the six questions; locking a new copy does not change old ones | consistent with 7.5 to 7.9 | n/a |

## v2 changes to the posts (release/v2-site, 9 November 2026)
Posts changed for Doughnut Forge 2: `encrypt-files-on-mac-without-cloud`, `share-encrypted-files`, `offline-encryption-privacy`, `protect-personal-files-from-data-breaches`, `doughnut-forge-vs-cryptomator`, `doughnut-forge-vs-veracrypt`, `harvest-now-decrypt-later`, `can-whatsapp-read-my-messages` (image only). Sources are the v2 website pack only (`~/website-pack-v2/`, made from tag v2.0.0): its release notes, `features.md`, `roadmap-status.md` and store screenshots. These rows replace the v1 wording of rows 1.5, 1.7, 1.9, 2.3, 2.4, 2.7, 4.1, 4.2, 4.18, 5.D6, 5.D7, 6.14 (image), D7 and 7.17, 7.20 where they say "backup phrase", "Secure Directory", "Secure File", "Share Identity", "Just Me", "Encrypt Selection", "Decrypt & Extract" or that the password cannot be reset.

| # | Claim in the posts | Source | Checked |
|---|---|---|---|
| V2.1 | The 24-word backup phrase is now called your recovery words | release notes, iOS, Mac and Windows (`en-GB`, `en`): "Your 24-word backup phrase is now called your recovery words." | 2026-11-09 |
| V2.2 | After you write them down, the app asks for two of them, to help you catch a mistake | same | 2026-11-09 |
| V2.3 | Forgot your password: "Trouble unlocking?" on the lock screen sets a new one with your recovery words; identity, contacts and encrypted files stay the same | same | 2026-11-09 |
| V2.4 | First open: one short welcome, then one choice, create your identity or restore it | same ("Setting up is one short welcome, then one choice") | 2026-11-09 |
| V2.5 | Your identity is stored only on this device and protected by your password | v2 Mac and iPhone Identity screenshots ("Your identity stays here. It is stored only on this device and protected by your password.") | 2026-11-09 |
| V2.6 | Mac: open Files, click Add folder; a file's ⋮ button, Encrypt file; under "Who can open this?" you are always included; click Encrypt file; the locked copy is saved next to the original, which stays unchanged | v2 Mac screenshots `light-01-files`, `light-02-encrypt` ("Only you and the people you pick can open the encrypted copy. It is saved next to the original"; "The original stays where it is, unchanged.") | 2026-11-09 |
| V2.7 | Mac: Encrypt File and Decrypt File are in the File menu | Mac release notes ("Encrypt File, Decrypt File and Lock are in the File menu, with keyboard shortcuts.") | 2026-11-09 |
| V2.8 | Encrypting and decrypting show progress, then say where the file was saved and who can open it | Mac release notes | 2026-11-09 |
| V2.9 | Identity screen: Share contact card; Contacts: Add contact | v2 iPhone Identity and iPad Contacts screenshots | 2026-11-09 |
| V2.10 | Screenshots: the v2 Files, Identity and "Who can open this?" screens on iPhone; "Everything happens on this device. Nothing is uploaded." | v2 iPhone store screenshots, cropped by `scripts/images-from-pack.mjs` | 2026-11-09 |
| V2.11 | Mac decrypt: find the `.vlt2` file in the app's list in Files (Add folder first if needed); Decrypt & Extract from its ⋮ button; in the Decrypt file window, under Save to, Choose… a folder; Decrypt file; progress, then where it was saved. The post never mentions Finder or drag and drop: neither opens a file in the app yet | app repo `main` a7f5efa4 (read 10 November 2026; also `~/website-pack-v2/app-answers-2026-11-10.md`): `src/locales/en/secure-directory.json` (`contextMenu.decrypt`, `decryptModal.destinationLabel`, `browse`, `decryptPayload`, `unpackedDir`); `src/views/secure-directory-view/inner-directory.tsx:285`; `src/hooks/use-decrypt-enclave.ts:128-143`; `src/locales/en/app.json` (`menu.decryptFile`). There is no file picker for decrypting | 2026-11-10 |
| V2.12 | Share contact card: check your name, then Share card (the system share menu) or Save file (a `.vltc2` file) | app repo: `src/locales/en/share-identity.json` (`exportModal`); `src/components/my-identity-card/export-identity-modal` | 2026-11-10 |
| V2.13 | Messages: "Could not open this file" (not encrypted for your identity, or damaged; ask the sender to encrypt it for you again) and "Encrypted by someone not in your Contacts" (the file still opens; check with the sender if unexpected) | app repo: `src/locales/en/errors.json` (`errors.vault.DECAPSULATION_FAILED`); `secure-directory.json` (`decryptModal.unknownSignerWarning`, `unknownSignerDetail`) | 2026-11-10 |
| V2.14 | Restoring from recovery words does not bring back contacts; restoring an iPhone, iPad or Mac backup first and then entering the recovery words does | app repo: `src-tauri/src/commands/identity.rs:66-108`, `src-tauri/src/engine/contact_store.rs:1-12`, `docs/plans/identity-not-in-backups.md:24, 50` (site FAQ `faq.restore.a`) | 2026-11-10 |

## Post 8: Is my Synology NAS at risk from ransomware? What to do now
`src/content/blog/en/synology-nas-ransomware.mdx`, phrase "Synology NAS ransomware". News: Synology's notice of 29 October 2026. Every external claim was re-checked live on 11 November 2026 against: SY = [Synology notice, 29 October 2026](https://www.synology.com/en-global/company/news/article/C3RB3R/Synology%20urges%20users%20to%20update%20DSM%20following%20ransomware%20attacks%20on%20outdated%20DSM%20versions); SA = [Synology-SA-24:20](https://www.synology.com/en-global/security/advisory/Synology_SA_24_20) (published 5 November 2024, updated 28 March 2025); KA = [Kaspersky, 9 November 2026](https://www.kaspersky.co.uk/blog/synology-c3rb3r-attack/31044/); BC = [BleepingComputer, 2 November 2026, updated 3 November](https://bleepingcomputer.com/news/security/synology-warns-customers-of-ongoing-c3rb3r-ransomware-attacks). The thehackerwire.com article was not used (it is about Synergy).

| # | Claim in the post | Source | Checked |
|---|---|---|---|
| 8.1 | C3RB3R has locked files on Synology drives since October 2026 | KA ("In October 2026, attackers began infecting Synology NAS devices"); BC (first reports "more than two weeks" before 2 November) | 2026-11-11 |
| 8.2 | Attackers use a flaw Synology fixed in December 2024, against outdated DSM | SY ("exploiting a vulnerability patched in December 2024 to target devices running outdated versions of DSM") | 2026-11-11 |
| 8.3 | Synology "strongly urges all users running vulnerable versions to update DSM immediately" | SY | 2026-11-11 |
| 8.4 | Researchers have seen newer flaws in some attacks, fixed in Synology's September update | KA (360.cn; CVE-2026-13639, CVE-2026-13684; "Synology hasn't confirmed that these vulnerabilities have been used in this campaign") | 2026-11-11 |
| 8.5 | Synology recommends automatic updates "to keep DSM up to date at all times" | SY | 2026-11-11 |
| 8.6 | Turn off QuickConnect; remove port forwarding and DMZ rules; check UPnP; test from mobile data | KA (prevention and before-reconnecting steps). Not claimed: that QuickConnect was the way in | 2026-11-11 |
| 8.7 | Never leave ports 139 and 445 open to the internet | KA | 2026-11-11 |
| 8.8 | Block the management interface from the internet (as "instead of opening the NAS itself") | BC ("access to the management web interface from the Internet") | 2026-11-11 |
| 8.9 | For remote access, connect to the home network first, for example by VPN | KA | 2026-11-11 |
| 8.10 | Never keep the only copy on the NAS; snapshots help | KA (only copy; 3-2-1; snapshots) | 2026-11-11 |
| 8.11 | Unique password, two-factor and auto-blocking will not stop C3RB3R, which needs no password, but help if a password is stolen | KA ("won't protect you from the current C3RB3R attack"; "doesn't need your password") | 2026-11-11 |
| 8.12 | "These attacks aim to encrypt data and extort ransom"; the flaw is not named; the notice links SA-24:20, rated critical | SY; SA ("Critical"); BC (spokesperson pointed to "the same 2024 advisory") | 2026-11-11 |
| 8.13 | Most infections need no owner action and no password; scanners probably find drives by DSM version | KA ("the vast majority of C3RB3R infections happen without any user interaction at all"; scanners "likely") | 2026-11-11 |
| 8.14 | It locks photos, documents, archives, videos and music in every folder it can reach | KA ("traversing every accessible folder containing user data") | 2026-11-11 |
| 8.15 | `.L0CK3D` ending; renaming does not help; `read-me3.txt` in each folder | KA ("simply renaming the file won't remove the encryption"); BC | 2026-11-11 |
| 8.16 | The note asks for payment through a hidden website; no guarantee | KA (Tor; "there's no guarantee you'll get your files back intact"); BC (dark web portal) | 2026-11-11 |
| 8.17 | Victims were asked for thousands of dollars | BC | 2026-11-11 |
| 8.18 | Two conditions: not updated for a long time; DSM reachable from the internet or local network | KA ("accessible from the internet (or the local network)") | 2026-11-11 |
| 8.19 | Fixed versions table | SA (DSM Affected Products: 7.2.2-72806-1, 7.2.1-69057-6, 7.2-64570-4, 7.1.1-42962-7, 6.2.4-25556-8 "or above") | 2026-11-11 |
| 8.20 | Self-built NAS with Arc, RR or M-Shell: check compatibility; cut outside access; local access only from needed devices; separate network segment | KA | 2026-11-11 |
| 8.21 | If locked, steps 1 to 7 (disconnect but keep powered, memory may hold a key, shut down normally; copy to an empty drive; snapshots; change passwords, revoke tokens, end sessions, two-factor; reinstalling does not cancel stolen passwords; reset after saving, no settings from after infection, consider waiting for a free decryptor; trust only genuine researchers) | KA (incident steps; "reinstalling DSM doesn't invalidate stolen passwords, sessions, or other secrets") | 2026-11-11 |
| 8.22 | Attackers often threaten to publish passwords, private photos and work documents, by email or social media; some are scams; theft cannot be ruled out if the NAS was locked | KA ("often blackmail victims"; "you can't rule out data theft"). SY and BC do not mention theft | 2026-11-11 |
| R8.1 | *Reasoning:* a backup drive left plugged in, or a folder the NAS can write to, can be locked too | follows from 8.14 and KA's advice not to connect backup drives to an infected NAS | 2026-11-11 |
| R8.2 | *Reasoning:* the best defence is a backup not on the NAS; encrypting before copying to cloud keeps it private | follows from 8.10 and row E2.3 | 2026-11-11 |
| R8.3 | *Reasoning:* encrypting a file already on the NAS may leave the readable original in a snapshot or backup | follows from 8.10 (snapshots) and V2.6 (encrypting makes a separate copy) | 2026-11-11 |
| 8.D1 | Doughnut Forge does not stop ransomware and cannot unlock files ransomware has locked | no such feature anywhere in `src/i18n/`, this file or HANDOVER | repo |
| 8.D2 | Encrypted files can go into any cloud folder; only you and the people you choose can open them | rows 2.2, 4.13, D6 | repo |
| 8.D3 | A file encrypted before it goes on the NAS cannot be read by whoever takes it; ransomware can still lock it | rows 2.2, 4.13; the second half is reasoning | repo |
| 8.D4 | Recovery words | row V2.1 | repo |

Not claimed: any CVE number; that QuickConnect was the way in; that the app would have prevented an attack; the 3-2-1 rule's definition; Shadowserver's count of exposed drives.

## Post 9: Does encryption protect against hackers? What it can and cannot do
`src/content/blog/en/does-encryption-protect-against-hackers.mdx`, phrase "does encryption protect against hackers" (also answers "what does encryption not protect against"). Owner's brief, 11 November 2026; publish date 16 November 2026 (moved from 13 November by the owner on 12 November). Every external page was opened and checked on 11 November 2026, and every CISA quote was matched word for word on the page. CT = [CISA training: How to protect the data stored on your devices](https://www.cisa.gov/resources-tools/training/how-protect-data-stored-your-devices); CB = [CISA: Encrypt business data](https://www.cisa.gov/audiences/small-and-medium-businesses/secure-your-business/encrypt-business-data); N10 = [NCSC 10 Steps: data security](https://www.ncsc.gov.uk/collection/10-steps/data-security).

| # | Claim in the post | Source | Checked |
|---|---|---|---|
| 9.1 | Encryption "prevents people from accessing or manipulating your data without authorization" | CT (exact) | 2026-11-11; re-checked live 2026-11-16 |
| 9.2 | "disk encryption should be used where there is a risk of physical theft, such as laptop computers and removable media" | N10 (exact) | 2026-11-11; re-checked live 2026-11-16 |
| 9.3 | Use "secure, encrypted and authenticated" connections wherever possible | N10 ("secure, encrypted and authenticated, application protocols") | 2026-11-11; re-checked live 2026-11-16 |
| 9.4 | End-to-end encryption: locked on one phone, unlocked on the other; you still trust the app at each end | post 6 rows (WhatsApp privacy policy) | repo |
| 9.5 | Providers typically manage the keys; "does not prevent cloud providers from accessing the data"; "encrypt the data yourself before you upload it" | [ICO: Encryption scenarios](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/security/encryption/encryption-scenarios/) | 2026-11-11; re-checked live 2026-11-16 |
| 9.6 | Stolen encrypted copies cannot be read without the key; attackers often threaten to publish what they take | row 9.5; row 8.22 (Kaspersky) | 2026-11-11; re-checked live 2026-11-16 |
| 9.7 | CISA lists encryption among defences against "attacks like ransomware and malware" | CB ("It's a critical defense against attacks like ransomware and malware.") | 2026-11-11; re-checked live 2026-11-16 |
| R9.1 | *Reasoning:* ransomware encrypts files with the attacker's key; an encrypted file can be locked again; a backup, not encryption, gets files back | rows 8.14, 8.10; CT ("Start the encryption process only after backing up your data") | 2026-11-11; re-checked live 2026-11-16 |
| 9.8 | Phishing: criminals "use scam emails, text messages or phone calls to trick their victims" | [NCSC: Phishing scams](https://www.ncsc.gov.uk/collection/phishing-scams) | 2026-11-11; re-checked live 2026-11-16 |
| R9.2 | *Reasoning:* a password typed into a fake page lets the attacker sign in as you; encryption cannot tell the difference | rows 9.8, 9.1 | 2026-11-11; re-checked live 2026-11-16 |
| 9.9 | Disk encryption "does not protect data on running systems" | N10 (exact) | 2026-11-11; re-checked live 2026-11-16 |
| 9.10 | CISA advises a password that is "long, random, and unique" | CT ("Make sure to use a password that is long, random, and unique.") | 2026-11-11; re-checked live 2026-11-16 |
| 9.11 | Losing a recovery key or password can mean losing the data for good (paraphrase) | CT ("Losing this information can lead to permanent data loss.") | 2026-11-11; re-checked live 2026-11-16 |
| 9.12 | File encryption protects contents; author and creation date can stay visible (paraphrase) | CT and CB ("metadata like the file's author and the time and date it was created will still be visible") | 2026-11-11; re-checked live 2026-11-16 |
| R9.3 | *Reasoning:* breaking well-made modern encryption by force is not practical today; attackers go around it | consistent with 9.13 and E3.2 | 2026-11-11; re-checked live 2026-11-16 |
| 9.13 | "most traditional public key cryptography (PKC) algorithms in use today will be vulnerable to attack"; symmetric "not significantly impacted"; "hard to predict when this may happen" | [NCSC: Next steps in preparing for PQC](https://www.ncsc.gov.uk/whitepaper/next-steps-preparing-for-post-quantum-cryptography) | 2026-11-11; re-checked live 2026-11-16 |
| 9.14 | Updates "contain vital security updates to help protect your devices from cyber criminals"; back up to an external drive or cloud; two-step verification; three random words; password managers | [NCSC Cyber Aware](https://www.ncsc.gov.uk/cyberaware/home) | 2026-11-11; re-checked live 2026-11-16 |
| 9.15 | Ransomware can reach a backup drive that stays connected; unplug it (paraphrase) | CT ("the connection could be used by ransomware to gain access to the drive and delete or corrupt your backups") | 2026-11-11; re-checked live 2026-11-16 |
| R9.4 | *Reasoning:* pause before you click; go to the website yourself | general advice, consistent with 9.8 | 2026-11-11; re-checked live 2026-11-16 |
| R9.5 | *Reasoning:* device encryption is the first step; file encryption covers a file once it leaves the device | rows 9.2, 9.5 | 2026-11-11; re-checked live 2026-11-16 |
| 9.D1 | Doughnut Forge encrypts files on your own device; only you and the people you choose can open them, wherever the file goes | rows 2.2, 4.13, D6 | repo |
| 9.D2 | It does not stop ransomware or phishing, and cannot protect a device that is already compromised | row 8.D1; site `technical.limits` | repo |
| 9.L1 | In `offline-encryption-privacy` (limits list, added 16 November 2026): offline encryption cannot stop ransomware locking your files, or phishing; link to this guide | rows R9.1, R9.2 | 2026-11-16 |
| 9.L2 | In `protect-personal-files-from-data-breaches` (limits list, added 16 November 2026): it cannot stop someone getting into your accounts; a stolen password or a fake sign-in page gets around encryption; link to this guide | rows 9.8, R9.2, 9.14 | 2026-11-16 |
| 9.L3 | In `harvest-now-decrypt-later` (limits list, added 16 November 2026): encryption of any kind, quantum-safe or not, cannot stop ransomware locking your files, a phishing message, or someone using a device that has been hacked; link to this guide | rows R9.1, R9.2, 9.9 | 2026-11-16 |

Not claimed: that CISA says device encryption fails once a device is unlocked (not on its page; the point rests on 9.9); any algorithm name; "install apps only from the official store" (no source opened). No FAQPage markup (owner).

## Post 10: Should I delete apps for privacy? Which ones to worry about
`src/content/blog/en/should-i-delete-apps-for-privacy.mdx`, phrase "should I delete apps for privacy". Owner's brief, 12 November 2026; published 12 November 2026 (brought forward from 16 November by the owner). Every external page was opened on 12 November 2026 and every quote below was matched word for word on the live page the same day, just before this file was written. AP = [Apple Support 102188: About App Privacy Report](https://support.apple.com/en-gb/102188); GD = [Google Play Help 11416267: Data safety section](https://support.google.com/googleplay/answer/11416267?hl=en-GB); NS = [NCSC: Small organisations guide, protecting your devices](https://www.ncsc.gov.uk/collection/small-organisations-guide-to-cyber-security/protecting-your-devices) (reviewed 21 July 2026); BC = [BleepingComputer, 10 November 2026: Binance warns of iOS flaw that could leak crypto wallet secrets](https://www.bleepingcomputer.com/news/security/binance-warns-of-ios-flaw-that-could-leak-crypto-wallet-secrets/); PC = [PCMag UK, Kim Key, 5 September 2026](https://uk.pcmag.com/security/167109/check-your-phone-now-these-10-data-hungry-apps-are-secretly-tracking-you).

| # | Claim in the post | Source | Checked |
|---|---|---|---|
| 10.1 | App Store pages show an App Privacy label with groups such as "Data Linked to You" and "Data Not Linked to You"; See Details gives the full list | [Apple: privacy labels](https://www.apple.com/uk/privacy/labels/) (headings); the App Store listing [id6821344597](https://apps.apple.com/gb/app/id6821344597) ("App Privacy"); PC ("Tap See Details") | 2026-11-12 |
| 10.2 | App Privacy Report: Settings > Privacy & Security > App Privacy Report > Turn on App Privacy Report; iOS or iPadOS 15.2 or later | AP | 2026-11-12 |
| 10.3 | It shows how often apps used location, camera, microphone and more "in the past seven days", and the web domains they contacted | AP ("the web domains that all apps contact most frequently") | 2026-11-12 |
| 10.4 | The report is "encrypted and stored only on your device"; it starts empty | AP ("will only start gathering information after you've turned it on") | 2026-11-12 |
| 10.5 | Data safety shows which data an app collects, why, and whether it shares it | GD | 2026-11-12 |
| 10.6 | Privacy dashboard: Settings > Security and Privacy or Privacy > Privacy dashboard; last 7 days on Android 13, last 24 hours on Android 12 | [Android Help 13530434](https://support.google.com/android/answer/13530434?hl=en-GB) | 2026-11-12 |
| 10.7 | "You're responsible for keeping your responses accurate and up to date." | [Apple Developer: App privacy details](https://developer.apple.com/app-store/app-privacy-details/) (exact) | 2026-11-12 |
| 10.8 | The information "is self-reported by the developer" | [Apple Support 102399](https://support.apple.com/en-gb/102399) (published 3 October 2024; exact) | 2026-11-12 |
| 10.9 | Data safety "is based on information declared by app developers" and differs from permissions | GD (exact) | 2026-11-12 |
| 10.10 | Data used only on the phone and never sent off it need not be listed as collected | GD ("An app accesses the data only on your device and it is not sent off your device") | 2026-11-12 |
| 10.11 | Doughnut Forge shows "Data Not Collected" on the App Store | App Store listings [id6821344597](https://apps.apple.com/gb/app/id6821344597) (iPhone and iPad) and [id6812778888](https://apps.apple.com/gb/app/id6812778888) (Mac) | 2026-11-12 |
| 10.12 | "Only download apps from official stores or websites"; built-in store apps "are vetted before they're released" | NS (exact) | 2026-11-12 |
| 10.13 | On 10 November 2026 Binance warned of an iOS flaw that could let a malicious app read other apps' files; the app "must be installed on an iPhone for the attack to work" and could be sideloaded outside the App Store | BC | 2026-11-12 |
| 10.14 | Binance advised deleting unneeded and untrusted apps and updating; no losses confirmed | BC ("delete any unnecessary and untrusted apps"; "no cryptocurrency losses have been confirmed") | 2026-11-12 |
| 10.15 | "If there are apps or software on your devices that you no longer use, you should delete them." | NS (exact) | 2026-11-12 |
| 10.16 | Deleting an app stops future collection, not what the company already holds | GD ("Delete apps to stop future data collection"; the section covers how users can request data deletion) | 2026-11-12 |
| 10.17 | iPhone: Settings > Privacy & Security, pick a data type; Tracking > Allow Apps to Request to Track | [Apple Personal Safety: App privacy features](https://support.apple.com/en-gb/guide/personal-safety/ipsd4dac4a2c/web) | 2026-11-12 |
| 10.18 | Android: Settings > Apps > the app > Permissions > Allow or Don't allow; Pause app activity if unused, under Unused app settings | [Google Play Help 9431959](https://support.google.com/googleplay/answer/9431959?hl=en-GB) | 2026-11-12 |
| 10.19 | An app using data "in a way or at a time you didn't expect": change the setting or revoke permission | AP (exact) | 2026-11-12 |
| 10.20 | PCMag, September 2026: research analysing privacy policies of "more than 5,000 apps" in the App Store; "companies self-report all of this information to Apple" | PC (exact) | 2026-11-12 |
| 10.21 | Delivery, map and weather apps need location to work | PC ("Delivery, map, and weather apps all require your location to function properly") | 2026-11-12 |
| 10.22 | "Applying security updates promptly will help protect your devices and accounts from cyber criminals"; automatic updates "if available"; avoid phones no longer supported | [NCSC: Install the latest software and app updates](https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online/install-the-latest-software-and-app-updates) (reviewed 21 December 2021) | 2026-11-12 |
| 10.23 | No antivirus needed on a phone or tablet "provided that you only install apps and software from official stores" | [NCSC: What is an antivirus product?](https://www.ncsc.gov.uk/guidance/what-is-an-antivirus-product) (exact) | 2026-11-12 |
| R10.1 | *Reasoning:* a maps app needs location; a photo editor does not need contacts; collecting is not misusing | consistent with 10.21 | 2026-11-12 |
| R10.2 | *Reasoning:* a viral list can be old by the time it reaches you; check its date and source | general advice; PC is two months old at publication | 2026-11-12 |
| 10.D1 | Doughnut Forge is an app for encrypting files on your own device | site `security.device.text`; row 7.15 | repo |

Not claimed: any app named as dangerous (PCMag's ten apps are in a chart image and were not confirmed from its text); any iOS version affected by the Binance flaw, or whether Apple has fixed it (BC: "unclear"); anything from Forbes (403 to automated reading) or The Sun (2023); that people are deleting apps in large numbers (no source opened).

## Mobile pricing from 3.0.0 (20 November 2026, behind the "mobileFree" stage)

Source for every row: the owner's decisions of 20 November 2026 (night-mode message, items 1 to 3: mobile pricing, desktop unchanged, approved store wording). Each phone platform switches when its own store sells 3.0 (`src/data/pricing.ts`); Mac and Windows never change.

| # | Claim on the site | Source |
|---|---|---|
| P1 | iPhone, iPad and Android: free to download; one in-app purchase, paid once, unlocks encrypting files, photos and videos (`home.pricing.text`, `meta.pricing.description`, `pricing.free`, `faq.subscription.a`, `press.facts.priceValue`) | owner item 1; approved description paragraph (item 3) |
| P2 | Free: encrypting text, opening what is sent to you (files, photos, videos), saving received items, contacts, identity, settings; no ads (`faq.free.a`) | owner item 1 ("Free: …"; "No subscription, account, servers or ads") |
| P3 | The purchase is called "Encrypt files" in the store; in the app "Unlock file encryption", "Restore purchase"; the store shows the price in your own currency (`faq.unlock.a`, `faq.restorePurchase.a`) | owner items 1 and 3 (app wording) |
| P4 | Withdrawn (owner, 22 November 2026): there were no iOS sales before 3.0, so the site has no answer for earlier buyers (`faq.earlier` removed) | owner, 22 Nov |
| P5 | The purchase restores on other devices on the same App Store or Google Play account; not across stores (`pricing.where.textFree`, `faq.platforms.aFree`, `faq.restorePurchase.a`). Family Sharing is not mentioned | owner item 1 |
| P6 | A refund locks file encryption again; opening anything stays free (`faq.refund.a`) | owner item 1 |
| P7 | Mac and Windows: still a one-time purchase, nothing locked (`faq.desktop.a`, `pricing.oneTime`) | owner item 2 |
| P8 | A connection is needed to buy or restore the in-app purchase (`faq.offline.a`) | follows from P1 and P5: the stores sell and restore it |
| P9 | Privacy policy `sec2Purchase`: Apple or Google keeps a record of the purchase under its own privacy policy; the developer does not receive files, keys or contacts | owner's answer 1, 20 November 2026 (wording) |
| P10 | Posts: "never a subscription: pricing shows how it is bought on each platform" (rows 1.16, D2, 5.D9, 6.18, 7.19 until the stage); the Mac post now says "On Mac, … a one-time purchase" (row 1.16) | rows P1, P7 |

Not claimed: any price amount; Family Sharing; anything about what Apple or Google see beyond P9 (the white paper's buying section is [PENDING-WHITEPAPER-PDF]: `technical.network.none` carries the marker, so the stage cannot go live without it); any Android internet or permission claim ([PENDING-ANDROID-PERMISSION]).

## Post 11: Is a password-protected ZIP file secure?
`src/content/blog/en/is-a-password-protected-zip-file-secure.mdx`, phrase "is a password protected zip file secure". Backlog row Q1; publish date 23 November 2026. Sources: WZ = [WinZip Knowledge Base: How strong is WinZip's encryption?](https://kb.corel.com/125902) (WinZip's knowledge base, now at Corel; the old kb.winzip.com address no longer loads); IC = [ICO: Encryption scenarios](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/security/encryption/encryption-scenarios/) (dated 2 September 2025; under review).

| # | Claim in the post | Source | Checked |
|---|---|---|---|
| 11.1 | WinZip describes "strong AES encryption and weak Zip 2.0 (Legacy) encryption" | WZ (exact) | 2026-11-23, by hand (the page blocks automated reading) |
| 11.2 | Zip 2.0 protects against a casual user but "cannot be expected to provide protection from individuals with access to specialized password recovery tools" | WZ (exact) | as 11.1 |
| 11.3 | "Do not rely on Zip 2.0 encryption to provide strong data security." | WZ (exact, caution box; the page starts it with a small "d") | as 11.1 |
| 11.4 | AES comes as 128-bit or 256-bit; 256-bit is the stronger | WZ ("128-bit AES and 256-bit AES") | as 11.1 |
| 11.5 | 7-Zip lists "Strong AES-256 encryption in 7z and ZIP formats" | [7-Zip](https://www.7-zip.org/) (exact, features list) | 2026-11-23 |
| 11.6 | Zip 2.0 is supported by "nearly all other Zip file utilities"; AES by "some other Zip file utilities (but not all)" | WZ (exact) | as 11.1 |
| 11.7 | Security depends on "the strength of your password, including factors such as length and composition" | WZ (exact) | as 11.1 |
| 11.8 | "weak passwords can be cracked in seconds"; three random words make a password "long enough and strong enough" | [NCSC: Three random words](https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online/three-random-words) (reviewed 21 December 2021; exact) | 2026-11-23 |
| 11.9 | "The NCSC encourages people to use password managers" | [NCSC: Use a strong and separate password for email](https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online/use-a-strong-and-separate-password-for-email) (reviewed 21 December 2021; exact) | 2026-11-23 |
| 11.10 | "Do not include the password within the same email as the encrypted file attachment."; "communicate the key to the recipient over a separate communication channel", for example by phone once delivered | IC (exact; "eg by disclosing the password over the telephone when you receive confirmation that the email has been delivered") | 2026-11-23 |
| R11.1 | *Reasoning:* a website can lock out wrong guesses; someone with a copy of the file can keep guessing on their own computer | consistent with 11.2 | repo |
| R11.2 | *Reasoning:* a new password per file; once opened the files are ordinary files; anyone with the password can open it; a sent file cannot be withdrawn | general advice, consistent with 11.7 and row R4.1 | repo |
| 11.D1 | Public-key sharing: a private key stays on the device, a public card is shared; nothing secret travels with the file | rows 4.1, 4.14, R4.1 | repo |
| 11.D2 | Doughnut Forge has no password-protected files and no file password; files are encrypted for chosen people, who open them with their own identity | rows D5, 1.14, 4.14; HANDOVER "Facts found for Phase 4" | repo |
| 11.D3 | Both people need the app and swap contact cards first | HANDOVER (contacts only by `.vltc2` card); rows V2.9, V2.12 | repo |
| 11.D4 | Screenshot: choosing who can open a file on iPhone | row V2.10; `src/assets/app/v2/en/iphone-encrypt-light.webp` | repo |

Not claimed: whether ZIP encryption hides file names; which method any tool uses by default; anything about the ZIP tools built into Windows or macOS; any cracking time beyond the NCSC quote. PDFs left out (Adobe's pages not opened by hand). No illustration: the post uses only the existing iPhone screenshot.

## Post 12: TfL Oyster photocard data breach: what to do now
`src/content/blog/en/oyster-photocard-data-breach.mdx`, phrase "Oyster photocard data breach". News story: the TfL Oyster photocard breach, found 16 November 2026, reported 19 November 2026; publish date 23 November 2026. Sources: TF = [TfL: Information for Oyster photocard account holders](https://tfl.gov.uk/contact-us/we-re-doing-maintenance-on-our-photocard-website) (the photocard site redirects there while it is offline; read 23 November 2026); BC = [BleepingComputer, 19 November 2026](https://www.bleepingcomputer.com/news/security/transport-for-london-breach-exposes-265-000-oyster-card-users-data/); IV = [ianVisits, 19 November 2026](https://www.ianvisits.co.uk/articles/tfl-cyber-attack-may-have-exposed-data-of-265000-oyster-photocard-users-94247/); IB = [IBTimes UK](https://www.ibtimes.co.uk/tfl-oyster-photocard-data-breach-265000-customers-1833421); ND = [NCSC: Data breaches](https://www.ncsc.gov.uk/guidance/data-breaches) (published and reviewed 28 January 2021). ITV News was in the draft but did not load on 23 November 2026, so every claim rests on the sources above.

| # | Claim in the post | Source | Checked |
|---|---|---|---|
| 12.1 | "around 265,000 photocard account holders may have had their details" compromised | TF (exact); BC (up from about 250,000, "the figure may increase further") | 2026-11-23 |
| 12.2 | Suspicious activity found 16 November 2026; emails asked customers to create an account; from TfL's own system but unauthorised | IV ("The emails came from TfL's own system"); TF (16 November 2026) | 2026-11-23 |
| 12.3 | Exposed, per the customer notices: full name, email, phone, home address, date of birth, security question and answer | BC (the notices' list, "Full names" included); TF lists all but the name | 2026-11-23 |
| 12.4 | "no passwords, bank or payment card details, customer journey information, names and dates of birth of any children with a Zip Oyster card, photographs and copies of any supporting documentation have been compromised" | TF (exact, "Our current assessment") | 2026-11-23 |
| 12.5 | No evidence so far of misuse | BC ("found no evidence so far that the affected data has been misused") | 2026-11-23 |
| 12.6 | TfL told the ICO; photocard website offline; photocards still work ("can continue to travel"); the number may change | BC, IB (ICO); TF (offline, "you can continue to travel"); BC ("the investigation is not yet complete") | 2026-11-23 |
| 12.7 | Cards: Zip Oyster, 18+ Student, 18-25 Care Leaver, 60+ London, Apprentice, Veterans | IV (exact list) | 2026-11-23 |
| 12.8 | Security answers leak "is particularly concerning, as those may be used in account access restoration" | BC (exact) | 2026-11-23 |
| 12.9 | NIST: "SHALL NOT prompt subscribers to use knowledge-based authentication (KBA)" | [NIST SP 800-63B, Authenticators](https://pages.nist.gov/800-63-4/sp800-63b/authenticators/) (exact) | 2026-11-23 |
| 12.10 | Ignore the earlier email ("should ignore it") | BC (exact) | 2026-11-23 |
| 12.11 | Website still offline on 23 November 2026; TfL will email affected customers once restored, then ask them "to change your password, security question and answer" | TF (exact; photocard.tfl.gov.uk redirected to the maintenance page on 23 November 2026) | 2026-11-23 |
| 12.12 | "if any of your other accounts use the same password, you should change them as well"; look for "logins or attempted logins from strange locations or at unusual times" | ND (exact); TF also advises changing a reused password or security answer | 2026-11-23 |
| 12.13 | 2SV "helps to keep cyber criminals out of your accounts, even if they know your passwords" | [NCSC: Turn on 2SV](https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online/activate-2-step-verification-on-your-email) (exact; reviewed 21 December 2021) | 2026-11-23 |
| 12.14 | Recovering a hacked account, step by step | [NCSC: Recovering a hacked account](https://www.ncsc.gov.uk/guidance/recovering-a-hacked-account) | 2026-11-23 |
| 12.15 | Customer Services on 0343 222 1234 for renewals and journey history | TF (exact number) | 2026-11-23 |
| 12.16 | "your bank (or any other official organisation) will never ask you to supply personal information"; "being urged to act immediately or within a limited timeframe"; do not use links or contact details in messages; texts to 7726; "tell your bank and report it as a crime to Report Fraud" | ND (exact) | 2026-11-23 |
| 12.17 | Scam emails go to the NCSC, address on its Report a scam email page | [NCSC: Report a scam email](https://www.ncsc.gov.uk/collection/phishing-scams/report-scam-email) (the address is shown only in protected form, so not quoted) | 2026-11-23 |
| R12.1 | *Reasoning:* email matters most for 2SV because password resets go there | follows from the NCSC 2SV page's focus on email | repo |
| 12.D1 | Doughnut Forge encrypts files and text on your device; only you and the people you choose can open them | rows 1.2, 2.5, 6.14 | repo |
| 12.D2 | No Doughnut Forge servers and no account; none of your files or details stored anywhere else | site `security.servers.text` | repo |
| 12.D3 | The app collects nothing | site `faq.data.a`; privacy policy | repo |
| 12.D4 | It does not stop phishing | row 9.L2 | repo |
| 12.D5 | Screenshot: the iPhone Identity screen | `src/assets/app/v2/en/iphone-identity-light.webp`; alt text as in post 4 | repo |

Not claimed: any link to TfL's September 2024 incident; who did it; any number beyond TfL's; the NCSC scam-email address.

## Post 13: What should you never paste into an AI chatbot?
`src/content/blog/en/what-not-to-share-with-ai-chatbots.mdx`, phrase "what not to share with AI chatbots". Backlog row S-AI1 (series "AI and your personal data"); publish date 26 November 2026. Personal accounts only. Every source re-checked live on 26 November 2026; four OpenAI quotes had changed since the draft and were corrected in the post (rows 13.7, 13.9, 13.10), and Gemini's "never" became "indefinitely" (13.12). Sources: NB = [NCSC blog: ChatGPT and large language models: what's the risk?](https://www.ncsc.gov.uk/blog-post/chatgpt-and-large-language-models-whats-the-risk) (14 March 2023); NG = [NCSC: AI and cyber security: what you need to know](https://www.ncsc.gov.uk/guidance/ai-and-cyber-security-what-you-need-to-know) (13 February 2024, edited 31 July 2026); OA = [OpenAI: Data Controls FAQ](https://help.openai.com/en/articles/7730893-data-controls-faq); GH = [Gemini Apps Privacy Hub](https://support.google.com/gemini/answer/13594961?hl=en-GB) (last updated 17 November 2026); AS = [Anthropic: How long do you store my data?](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data); AT = [Anthropic: Is my data used for model training?](https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training); AM = [Anthropic: How do I change my model improvement privacy settings?](https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings); AD = [Anthropic: How can I delete or rename a conversation?](https://privacy.claude.com/en/articles/10023670-how-can-i-delete-or-rename-a-conversation); MO = [Microsoft Copilot privacy overview](https://support.microsoft.com/en-us/privacy/microsoft-copilot/overview); MC = [Microsoft Copilot privacy controls](https://support.microsoft.com/en-us/privacy/microsoft-copilot/privacy-controls); MH = [Copilot activity history](https://support.microsoft.com/en-us/privacy/microsoft-copilot/activity-history).

| # | Claim in the post | Source | Checked |
|---|---|---|---|
| 13.1 | A query "will be visible to the organisation providing" the service | NB (exact) | 2026-11-26 |
| 13.2 | Do not "include sensitive information in queries"; nothing "that would lead to issues were they made public" | NB (exact) | 2026-11-26 |
| 13.3 | AI "can get things wrong and present incorrect statements as facts" | NG (exact) | 2026-11-26 |
| 13.4 | Some Gemini chats are reviewed by people "to help improve Google services"; "Please don't enter confidential information that you wouldn't want a reviewer to see." | GH (exact; the page says "human reviewers (including trained service providers)") | 2026-11-26 |
| 13.5 | ChatGPT chats stay in history with training off | OA ("Turning off Improve the model for everyone does not delete or hide saved chats"; "Regular chats remain in history") | 2026-11-26 |
| 13.6 | OpenAI's page gives no retention period for ordinary chats | OA (none given) | 2026-11-26 |
| 13.7 | Temporary Chats "may be retained for up to 30 days for safety purposes" and "are not used to improve OpenAI models" | OA (exact; corrected from the draft's "within 30 days" and "won't be used for model training", no longer on the page) | 2026-11-26 |
| 13.8 | Setting **Improve the model for everyone** in **Settings > Data controls** | OA ("Open Settings and select Data controls"; "Select Improve the model for everyone, turn it off") | 2026-11-26 |
| 13.9 | Signed in, the setting applies to the account "across web and mobile devices" | OA (exact; corrected from the draft's "not tied to a specific device") | 2026-11-26 |
| 13.10 | ChatGPT temporary chats may be kept for up to 30 days (habit 2) | OA, as 13.7 | 2026-11-26 |
| 13.11 | Gemini chats saved in **Gemini History**, where they can be reviewed and deleted | GH | 2026-11-26 |
| 13.12 | Auto-delete after 18 months by default; 3 months, 36 months or indefinitely | GH ("3 months, 36 months or indefinite") | 2026-11-26 |
| 13.13 | Reviewed Gemini chats kept for up to three years, not deleted with the history | GH ("retained for up to three years"; "not deleted when you delete your history") | 2026-11-26 |
| 13.14 | With History off, and for temporary chats, Gemini keeps chats "around two months" | GH (exact) | 2026-11-26 |
| 13.15 | **Chat content** setting, reached from Gemini History; off, future chats "won't be used to train generative AI models, unless you provide feedback" | GH (exact; a link name on the page) | 2026-11-26 |
| 13.16 | Claude chats can be deleted | AD | 2026-11-26 |
| 13.17 | A deleted Claude chat leaves the history at once and storage "within 30 days" | AS (exact) | 2026-11-26 |
| 13.18 | With training allowed, data may be kept "in a de-identified format for up to 5 years" | AS (exact) | 2026-11-26 |
| 13.19 | Toggle **Help Improve our AI models** in **Settings > Privacy** | AM (exact label) | 2026-11-26 |
| 13.20 | Incognito chats "are not used to improve Claude" | AT (exact; also on AS) | 2026-11-26 |
| 13.21 | Copilot (current app): chats in the **Chats** list; delete with **More > Delete**; delete all from the Microsoft privacy dashboard | MC; MH | 2026-11-26 |
| 13.22 | Copilot (current app): no retention period given | MO, MC, MH (none gives one) | 2026-11-26 |
| 13.23 | Copilot prompts, responses and files "aren't used to train foundation models" | MH (exact) | 2026-11-26 |
| 13.24 | Work and school accounts often follow different rules | OA, GH, AS, MO (each points business, work or school accounts to separate terms) | 2026-11-26 |
| 13.25 | Every service lets you delete your chats; each either lets you switch training off or says it does not train its main AI on your chats | Rows 13.5, 13.8, 13.11, 13.15, 13.16, 13.19, 13.21, 13.23 (OA: "Delete a chat or your account separately") | 2026-11-26 |
| 13.26 | Rating a reply with a thumbs up or down can send that chat to be used for training, even with the setting off (habit 2) | OA (FAQ "What happens if I submit feedback after opting out of training?": "If you choose to provide feedback, such as selecting thumbs up or thumbs down on a response, the entire conversation associated with that feedback may be used to train OpenAI models."); GH ("won't be used to train generative AI models, unless you provide feedback") | 2026-11-26 |
| 13.D1 | No claim about Doughnut Forge in the text; the closing box only | `blog.cta.*` in `src/i18n/ui/en.ts` | repo |

Not claimed: any ranking of the services; that any chatbot "reads" or "steals" data; the older Copilot app's figures (its FAQ covers only the app superseded on 18 August 2026); anything about OpenAI's Trusted Access (Daybreak) sessions.
## Post 14: What is new in Doughnut Forge 3.0 (3.0 launch, held for the "live3" stage)

Approved by the owner on 1 December 2026, with four changes. Sources: the white paper (`src/content/white-paper/en.md`, abbreviated WP), the site's strings (`src/i18n/ui/en.ts`), and the 3.0 hand-over files in `~/Desktop/review/website-handoff/v3/`. Every row was checked against its source on 2026-12-01.

| # | Claim | Source | Checked |
|---|---|---|---|
| 14.1 | Now on Android, as well as iPhone, iPad, Mac and Windows; Android from Google Play | `roadmap.v3.android`; WP overview; `src/data/stores.ts` (google-play) | 2026-12-01 |
| 14.2 | The same core on every platform; a file made on one opens on the others | WP 9.1, 9.5 | 2026-12-01 |
| 14.3 | Phones encrypt and open files, photos and videos; folders on Mac and Windows | facts-a2-16-a2-17.md (approved sentence, 21 Nov) | 2026-12-01 |
| 14.4 | No account, no servers, no cloud storage; keys and encryption on the device; nothing leaves it unless shared | WP overview | 2026-12-01 |
| 14.5 | The free sentence and the purchase sentence | pricing-and-unlock.md (approved words); `roadmap.v3.free` | 2026-12-01 |
| 14.6 | Bought in the app through the App Store or Google Play; no subscription; the store shows the price in your currency | pricing-and-unlock.md, "The facts" | 2026-12-01 |
| 14.7 | The Encrypt file card on the Files screen leads to the purchase | purchase-screen-words.md (the same on Android) | 2026-12-01 |
| 14.8 | Works on other devices with the same App Store or Google Play account; not between Apple and Google | pricing-and-unlock.md, "The facts" | 2026-12-01 |
| 14.9 | Mac and Windows are paid apps, bought once in their stores; unchanged in 3.0 | pricing-and-unlock.md; copy-style.md | 2026-12-01 |
| 14.10 | New files use post-quantum encryption and signatures | `roadmap.v3.format` | 2026-12-01 |
| 14.11 | Each person's lock uses a long-established and a post-quantum method at once; NIST standards; an attacker must break both | WP overview ("How"); WP 1, principle 3; row E3.8 | 2026-12-01 |
| 14.12 | Every new file signed twice; signatures cover the whole file; a changed, cut-short or mixed file does not open and nothing is kept | WP overview ("How", "What a person sees") | 2026-12-01 |
| 14.13 | Sender's name with an up-to-date card; the sender sealed inside | `roadmap.v3.sender`, `roadmap.v3.sealed` | 2026-12-01 |
| 14.14 | The old-card quantum limit | `technical.limits.quantum.text` (word for word); WP 8.2 | 2026-12-01 |
| 14.15 | New contact card version; share cards again | `roadmap.v3.cards` | 2026-12-01 |
| 14.16 | Everyone's contact code changes once | WP 2.3, 12.1 | 2026-12-01 |
| 14.17 | Recovery words do not change; no new backup | WP 8 ("The recovery words do not change, so nobody makes a new backup"); WP 12.1 | 2026-12-01 |
| 14.18 | Recipients need 3.0 or later; older files open as before | `roadmap.v3.older` | 2026-12-01 |
| 14.19 | Until someone updates, their app cannot open the new files; nothing is lost; the files open after updating | WP 12 ("In short"), 12.3 | 2026-12-01 |
| 14.20 | The white paper: plain words first, then full detail and how it is checked; what it does not protect against; no outside audit | WP front matter `lead`; WP overview ("About this paper") | 2026-12-01 |
| 14.21 | Next is 3.1: four new languages, private messages, extra protection; plans can change, no dates | `roadmap.v31.text`, `roadmap.lead` | 2026-12-01 |

Not claimed (owner, 1 December 2026): any purchase from before 3.0 on iPhone or iPad (there were no iOS sales before 3.0); "yet" after the missing audit (a security review is planned, not an audit); that opening the app takes longer (not measured on a real iPhone, WP 9.6). Also left out: prices, dates in the text, algorithm names, Android's file protection (WP 9.3), P = NP and hardening.

## Post 15: How to encrypt a file on your phone (3.0 launch, held for the "live3" stage)

Approved by the owner on 1 December 2026, with one change. Sources as for post 14 (WP = `src/content/white-paper/en.md`; strings in `src/i18n/ui/en.ts`; hand-over files in `~/Desktop/review/website-handoff/v3/`; glossary = translation-glossary.md, the app's own strings). Every row was checked against its source on 2026-12-01.

| # | Claim | Source | Checked |
|---|---|---|---|
| 15.1 | Someone else who gets the encrypted copy sees nothing useful | WP 8.1 (cannot read the content or the name) | 2026-12-01 |
| 15.2 | Size, name on disk (by default the original name plus `.vlt2`), dates, where it is kept and how it is sent stay visible; rename a private name | WP 8.2 ("Metadata outside the package"), 8.3 | 2026-12-01 |
| 15.3 | No protection for a phone someone else controls, or against recipients sharing | WP 8.2 ("A compromised device", "Recipients") | 2026-12-01 |
| 15.4 | App Store (iOS or iPadOS 17 or later); Google Play (Android 10 or later) | `download.requires.ios`, `download.requires.android`; `src/data/stores.ts` | 2026-12-01 |
| 15.5 | The free sentence and the purchase sentence | pricing-and-unlock.md (approved words) | 2026-12-01 |
| 15.6 | One short welcome, one choice; Create my identity; 24 recovery words, the only way to restore or reset; the app asks for two of them | `download.start.text`, `faq.backup.a`, `roadmap.v2.words` | 2026-12-01 |
| 15.7 | The recovery words PDF is not encrypted: print it, delete it, keep it out of synced folders | `faq.backup.a` | 2026-12-01 |
| 15.8 | The identity is stored only on the device, protected by the password | `features` identity text (`en.ts`) | 2026-12-01 |
| 15.9 | Face ID or Touch ID on iPhone and iPad; fingerprint or face unlock on Android | WP 9.2 (no "strong" qualifier: the app currently also accepts weaker biometrics, B6-1, owner 1 Dec) | 2026-12-01 |
| 15.10 | Files screen, Encrypt file; first the "Encrypt files, photos and videos" screen, "Buy for …" with the store's price; no subscription; Restore purchase on the same account | purchase-screen-words.md; `faq.unlock.a`, `faq.restorePurchase.a` | 2026-12-01 |
| 15.11 | One file, or one photo or video; folders on Mac and Windows | facts-a2-16-a2-17.md | 2026-12-01 |
| 15.12 | Who can open this?; you always included; one or several contacts; cards and contact codes | rows 4.10, D5; glossary (You) | 2026-12-01 |
| 15.13 | Getting ready, Encrypting, Saving file; "Keep the app open until this is finished." | glossary (`mobileSteps.*`, `status.keepOpen`) | 2026-12-01 |
| 15.14 | The share sheet opens to save or send (iPhone, iPad and Android) | glossary (`secure-file.json:sealModal.sendHint`); row 4.11; facts-a2-16-a2-17.md (one mobile screen on iOS and Android); kept by the owner, 1 Dec | 2026-12-01 |
| 15.15 | The original stays where it is, unchanged | glossary (`sealModal.originalStays`); WP 8.2 ("Unencrypted copies") | 2026-12-01 |
| 15.16 | Decrypt file on the Files screen; opening works for files, photos and videos | `home.phones.altFile`; `faq.free.a` | 2026-12-01 |
| 15.17 | Opened files go into the app's private folder, emptied at every start | WP overview ("What a person sees") | 2026-12-01 |
| 15.18 | No way back without the password and the recovery words; phone backups do not include the identity | WP 8.2; `faq.restore.a` | 2026-12-01 |

Not claimed: prices, dates in the text, algorithm names, Android's file protection (WP 9.3), "strong" biometrics on Android, outside sources.

## Post 16: What post-quantum encryption means for your files (3.0 launch, held for the "live3" stage)

Written 1 December 2026. The owner asked for an independent review in place of a yes first; an independent subagent checked it against the white paper and the copy rules (4 blocking, 7 should, 4 nits, all fixed) before it was built in. The owner may change or remove it before launch. WP = `src/content/white-paper/en.md`. Every row was checked against its source on 2026-12-01.

| # | Claim | Source | Checked |
|---|---|---|---|
| 16.1 | Doughnut Forge locks a file in two steps: the file with its own key, then that key for each person | WP overview ("How") | 2026-12-01 |
| 16.2 | A large enough quantum computer, if one is ever built, could break the per-person step of methods in wide use; record now, open later | WP 8 (plain words; "In short"); WP 8.1 | 2026-12-01 |
| 16.3 | Post-quantum methods are newer methods designed to resist future quantum computers; NIST has published standards; a design aim, not a promise | WP overview; WP 1, principle 4; copy-style.md; row E3.8 | 2026-12-01 |
| 16.4 | The file is locked with a widely used modern cipher; its long key leaves a wide margin, even against the strongest quantum attack known today | WP 3 "In short", 3.1 (Grover's search) | 2026-12-01 |
| 16.5 | Each person's key is locked with a long-established and a post-quantum method; an attacker must break both, with one limit | WP overview; WP 1, principle 3 | 2026-12-01 |
| 16.6 | Signed twice; a changed, cut-short or mixed file does not open | WP overview | 2026-12-01 |
| 16.7 | A hybrid helps if one method has a flaw, except in the old-card limit; not if both do | WP overview; WP 8.2 ("Weaknesses not yet known") | 2026-12-01 |
| 16.8 | Checked against NIST's published test answers and a second, independently written implementation | WP 11 "In short", 11.1, 11.2 | 2026-12-01 |
| 16.9 | New files use post-quantum encryption and signatures; recipients need 3.0 or later | `roadmap.v3.format`, `roadmap.v3.older` | 2026-12-01 |
| 16.10 | Older files open as before with their older protections; never rewritten; encrypting again makes a new-format copy; copies already sent stay as they were | WP 12.1, 12.2; WP 8.2 ("Old formats") | 2026-12-01 |
| 16.11 | A weakness was found and fixed before release | WP 8 | 2026-12-01 |
| 16.12 | The old-card limit, word for word; an attacker could also sign as that person | `technical.limits.quantum.text`; WP 8 ("sign as that person") | 2026-12-01 |
| 16.13 | Swapping new cards brings names back but does not remove the limit; a contact with a shared old card needs a new identity too | WP 12.1; WP 8.2 and overview | 2026-12-01 |
| 16.14 | A new identity with new recovery words is the only fix; files to the old identity open only with the old one | WP 8 ("Who is affected"); WP 8.2 ("No forward secrecy and no revocation") | 2026-12-01 |
| 16.15 | Identities made with 3.0 are not affected, nor older ones whose card or contact details never left the device | WP 8 ("Who is affected") | 2026-12-01 |
| 16.16 | Not protected: a compromised device; the recovery words, or the password with the device (with Face ID or Touch ID on, the device and its passcode); recipients; what is visible outside a file; unknown flaws | WP overview; WP 8.2 | 2026-12-01 |
| 16.17 | No outside security audit | WP overview ("About this paper") | 2026-12-01 |

Not claimed: algorithm names, how hard the maths is, prices, dates in the text, P = NP, hardening.

## Post 17: Scam emails no longer have spelling mistakes. How to spot them now
`src/content/blog/en/how-to-spot-phishing-emails.mdx`, phrase "how to spot phishing emails". Backlog row S-AI3 (series "AI and your personal data"). Drafted 7 December 2026; published 8 December 2026 (owner's yes); every source opened live on that day. The backlog's first link (`/guidance/suspicious-email-actions`) now holds only links; the steps are on the collection's own pages. Sources: PC = [NCSC: Phishing collection](https://www.ncsc.gov.uk/collection/phishing-scams); SS = [NCSC: Spotting scams](https://www.ncsc.gov.uk/collection/phishing-scams/spot-scams) (reviewed 5 September 2022); WD = [NCSC: What to do if you have shared personal information](https://www.ncsc.gov.uk/collection/phishing-scams/what-to-do); RE = [NCSC: Report a scam email](https://www.ncsc.gov.uk/collection/phishing-scams/report-scam-email); RT = [NCSC: Report a scam text message](https://www.ncsc.gov.uk/collection/phishing-scams/report-scam-text-message); RW = [NCSC: Report a scam website](https://www.ncsc.gov.uk/collection/phishing-scams/report-scam-website); RC = [NCSC: Report a scam call](https://www.ncsc.gov.uk/collection/phishing-scams/report-scam-call); AI = [NCSC: The near-term impact of AI on the cyber threat](https://www.ncsc.gov.uk/report/impact-of-ai-on-cyber-threat) (24 January 2024); EP = [NCSC: Use a strong and separate password for email](https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online/use-a-strong-and-separate-password-for-email) (1 December 2026); TS = [NCSC: Setting up 2-Step Verification (2SV)](https://www.ncsc.gov.uk/guidance/setting-2-step-verification-2sv).

| # | Claim in the post | Source | Checked |
|---|---|---|---|
| 17.1 | Phishing is scam emails, texts and calls that trick people | PC ("criminals use scam emails, text messages or phone calls to trick their victims") | 2026-12-07 |
| 17.2 | AI helps criminals write messages "without the translation, spelling and grammatical mistakes that often reveal phishing" | AI (exact) | 2026-12-07 |
| 17.3 | The NCSC expects AI to make it harder for everyone to tell real from fake | AI ("will make it difficult for everyone ... to identify phishing, spoofing or social engineering attempts") | 2026-12-07 |
| 17.4 | The five signs: official, act fast ("within 24 hours", "immediately"), strong feelings (panic, fear, hope, curiosity), short supply (tickets, money, a cure), not expected | SS (authority, urgency, emotion, scarcity, current events; the post's examples follow the page's) | 2026-12-07 |
| 17.5 | Your bank "will never ask you to supply personal information via email" | SS (exact) | 2026-12-07 |
| 17.6 | If in doubt, "contact the organisation directly", using the details from its official website, not the message | SS (exact; "Don't use the numbers or address in the message") | 2026-12-07 |
| 17.7 | Reporting is free and takes a minute | PC ("Reporting a scam is free and only takes a minute") | 2026-12-07 |
| 17.8 | Forward scam emails to the NCSC; the address is on its page | RE (the address is on the page; not written in the post, as in the Oyster post, row 12) | 2026-12-07 |
| 17.9 | Forward scam texts to 7726; most UK phone companies accept it for free | RT ("forwarding it to 7726"; most providers, free) | 2026-12-07 |
| 17.10 | Report a fake website on the NCSC's page | RW; RE ("you can report a scam website or link to us") | 2026-12-07 |
| 17.11 | Gave bank details: contact your bank. Gave a password: change it, and wherever the same one is used. Opened a link or installed something: run a full antivirus scan | WD ("Contact your bank and let them know"; "change the passwords on any of your accounts which use the same password"; "run a full scan") | 2026-12-07 |
| 17.12 | Lost money: Report Fraud (England, Wales and Northern Ireland), Police Scotland on 101 | WD; RC (reportfraud.police.uk; Police Scotland on 101) | 2026-12-07 |
| 17.13 | Email is "often used to reset passwords and recover access to your other accounts" | EP (exact) | 2026-12-07 |
| 17.14 | With two-step sign-in, even a criminal who knows your password cannot get in | TS ("even if a criminal knows your password, they won't be able to access your accounts") | 2026-12-07 |
| R17.1 | *Reasoning:* a scam must still ask for something, and the request gives it away; a sudden request from a known person may be a taken-over account; checking costs nothing | general reasoning, consistent with SS | 2026-12-07 |
| 17.D1 | No claim about Doughnut Forge in the text; the closing box only; links to the hackers post (not repeating its phishing part) | `blog.cta.*`; backlog limits | repo |

Not claimed: the NCSC's email reporting address in the text; how many scams use AI; any figures; Action Fraud (renamed Report Fraud on the NCSC's pages).

## Post 18: How to talk to your parents about online scams
`src/content/blog/en/how-to-talk-to-your-parents-about-scams.mdx`, phrase "how to protect elderly parents from scams". Backlog row S-AI7 (series "AI and your personal data"). Drafted 7 December 2026; published 8 December 2026 (owner's yes); every source opened live on that day (Take Five's page opened in full this time). Published 8 December 2026 with S-AI2 and S-AI3 (owner's yes), so it links to both (backlog limit). Sources: AU = [Age UK: Scams and fraud](https://www.ageuk.org.uk/information-advice/money-legal/scams-fraud/); AP = [Age UK: Phone scams](https://www.ageuk.org.uk/information-advice/money-legal/scams-fraud/phone-scams/) (last updated 5 November 2026); AV = [Age UK: Support for scam victims](https://www.ageuk.org.uk/information-advice/money-legal/scams-fraud/support-for-scam-victims/) (last updated 3 November 2026); TF = [Take Five to Stop Fraud](https://www.takefive-stopfraud.org.uk/); RT, RE, RC as in post 17.

| # | Claim in the post | Source | Checked |
|---|---|---|---|
| 18.1 | "anyone can be scammed" | AV (exact) | 2026-12-07 |
| 18.2 | "Take a moment to stop and think before parting with your money or information." | TF (exact) | 2026-12-07 |
| 18.3 | "It's OK to pause, hang up and call the person back on a number you already have for them." | AP (exact) | 2026-12-07 |
| 18.4 | Call back on a different phone or wait 10 to 15 minutes; "scammers can keep your phone line open even after you've hung up" | AP (exact) | 2026-12-07 |
| 18.5 | Banks and police never ask for your PIN, to hand your card to a courier, or to move money; "A genuine organisation will never ask you for these details over the phone." | AP ("Your bank would never do this"; "The police would never ask you to take part in an investigation like this"; exact quote) | 2026-12-07 |
| 18.6 | Use the official website or the number on the back of the card, not the message; reach your bank on 159 | AP ("calling the centralised number 159" or the number on the back of your card); SS (post 17) | 2026-12-07 |
| 18.7 | Being "rude" "might be the safest thing you can do" | TF (exact) | 2026-12-07 |
| 18.8 | "some phones have call-blocking features to stop unwanted calls" | AP (exact) | 2026-12-07 |
| 18.9 | The Telephone Preference Service is free and cuts cold calls; it "won't necessarily block all scammers" | AP (exact) | 2026-12-07 |
| 18.10 | Forward scam texts to 7726 (most UK phone companies, free); report scam emails on the NCSC's page | RT; RE | 2026-12-07 |
| 18.11 | "nothing to feel embarrassed about"; talking about it helps | AV ("It's nothing to feel embarrassed about"; "it's important to reach out and talk about what's happened") | 2026-12-07 |
| 18.12 | Contact your bank "immediately" if you think you have been scammed | TF ("Contact your bank immediately if you think you've been scammed") | 2026-12-07 |
| 18.13 | Report Fraud at reportfraud.police.uk or 0300 123 2040 (England, Wales and Northern Ireland); Police Scotland on 101 | TF; AV; RC | 2026-12-07 |
| 18.14 | Age UK Advice Line 0800 678 1602, 8am to 7pm, every day of the year | AU; AV ("open 8am-7pm, 365 days a year") | 2026-12-07 |
| 18.15 | Victim Support: free, confidential support in England and Wales | AV ("24/7 free and confidential support to victims and witnesses of crime in England and Wales") | 2026-12-07 |
| R18.1 | *Reasoning:* the conversation advice (two-way, short and often, the trick not the person, "ring me first"), the FAQ answers, and acting quickly | general advice, consistent with AV and TF | 2026-12-07 |
| 18.16 | A family safe phrase, agreed in person, which anyone calling for money must know | as 19.3 and 19.4 (post 19), linked | 2026-12-08 |
| 18.D1 | No claim about Doughnut Forge in the text; the closing box only; links to the hackers post, S-AI2 and S-AI3 | `blog.cta.*`; backlog row S-AI7 | repo |

Not claimed: who is targeted most; any figures; any product or service beyond the free ones named.

## Post 19: Can AI copy your voice from a phone call?
`src/content/blog/en/ai-voice-cloning-scams.mdx`, phrase "AI voice cloning scam". Backlog row S-AI2 (series "AI and your personal data"). Drafted 7 December 2026; published 8 December 2026 (owner's yes); every source opened live on that day. The "3 seconds" figure is allowed by the backlog limit only because a source opened that day says it (Age UK; Starling Bank says the same); it is quoted, not stated as the site's own. Sources: FB = [FBI IC3: Criminals Use Generative Artificial Intelligence to Facilitate Financial Fraud](https://www.ic3.gov/PSA/2024/PSA241203) (3 December 2024); AA = [Age UK: AI scams](https://www.ageuk.org.uk/information-advice/money-legal/scams-fraud/ai-scams/) (last updated 19 August 2026); SB = [Starling Bank: Safe Phrases campaign](https://www.starlingbank.com/news/starling-bank-launches-safe-phrases-campaign/) (18 September 2024); TF as in post 18; RC as in post 17.

| # | Claim in the post | Source | Checked |
|---|---|---|---|
| 19.1 | Clips in a loved one's voice "to impersonate a close relative in a crisis situation, asking for immediate financial assistance or demanding a ransom" | FB (exact) | 2026-12-07 |
| 19.2 | AI "can now copy someone's voice from as little as 3 seconds of audio, perhaps taken from a video online" | AA (exact); SB ("from as little as three seconds of audio") | 2026-12-07 |
| 19.3 | The FBI and Age UK both recommend a family safe phrase | FB ("Create a secret word or phrase with your family"); AA ("agree a 'safe phrase' with close family, a word only you know") | 2026-12-07 |
| 19.4 | "never share that phrase by text or online, where a fraudster could find it" | AA (exact) | 2026-12-07 |
| 19.5 | Starling Bank runs a Safe Phrases campaign; a phrase "you never share digitally"; without it you "can immediately be alerted to the fact that it is likely a scam" | SB (exact) | 2026-12-07 |
| 19.6 | "If a call like this comes, take a breath." | AA (exact) | 2026-12-07 |
| 19.7 | Hang up and call back on a number you already have | AA ("hang up and call the person back on a number you already have"); FB (hang up, research the organisation's contact, call directly) | 2026-12-07 |
| 19.8 | "don't let anyone rush you, however upset they sound." | AA (exact) | 2026-12-07 |
| 19.9 | Do not send money, gift cards or cryptocurrency to people you cannot check | FB ("Do not send money, gift cards, cryptocurrency, or other assets to people you do not know") | 2026-12-07 |
| 19.10 | If you paid: your bank straight away; Report Fraud 0300 123 2040; Police Scotland 101 | TF; RC | 2026-12-07 |
| 19.11 | Limit public voice and image content; private accounts; followers you know | FB (exact advice) | 2026-12-07 |
| 19.12 | Listen closely to tone and word choice | FB ("Listen closely to the tone and word choice") | 2026-12-07 |
| R19.1 | *Reasoning:* the pressure is the trick; a copied voice cannot know an unwritten phrase; the call-back rule as a fallback; no need to stop answering unknown numbers | general reasoning, consistent with FB and AA | 2026-12-07 |
| 19.D1 | No claim about Doughnut Forge in the text; the closing box only; links to the hackers post | `blog.cta.*`; backlog row S-AI2 | repo |

Not claimed: Starling's survey figures (one bank's poll); any victims' stories; that a fake can always be heard.

## Post 20: What is new in Doughnut Forge 3.1 (draft, held for the "v31" stage)
`src/content/blog/en/whats-new-in-doughnut-forge-3-1.mdx`, phrase "Doughnut Forge 3.1". Written 7 December 2026 at the owner's request, `draft: true` until the owner's yes and `stage: v31` either way. The mum test applies (not exempt). Sources: the agreed roadmap lines (`roadmap.v31.*`, `roadmap.v32.text`, in `src/i18n/ui/en.ts`); P = the 3.1 prompt's "Facts for 3.1 copy" (7 December 2026); the app's strings on `chore/messages-notes-sweep` (5351eef2c, read only).

| # | Claim in the post | Source | Checked |
|---|---|---|---|
| 20.1 | Four new languages, private messages, and extra protection for the people you trust | `roadmap.v31.text` (exact) | 2026-12-07 |
| 20.2 | Write a message, add photos, videos or files, send it as a small file; only you and the people you choose can open it | `roadmap.v31.messages` (exact) | 2026-12-07 |
| 20.3 | Conversations are in the Chats tab | P ("private messages, in a tab called Chats"); `tabs.text` | 2026-12-07 |
| 20.4 | Send it by email, a chat app or any other way | P ("Messages are sent as files"); R: a file goes any way a file goes | 2026-12-07 |
| 20.5 | Never saved unlocked; shows only while open | `roadmap.v31.unlocked` (exact) | 2026-12-07 |
| 20.6 | Camera from a message on iPhone and iPad | P ("photos and videos can be taken with the camera on iPhone and iPad") | 2026-12-07 |
| 20.7 | Messages and replies free; photos, videos or files in a message need the one-off Encrypt files unlock on iPhone, iPad and Android; opening always free; Mac and Windows paid apps | P, Pricing | 2026-12-07 |
| 20.8 | The photos fact, exactly | P, Photos in messages | 2026-12-07 |
| 20.9 | File cards on Android and Windows, opening in another app | P | 2026-12-07 |
| 20.10 | Messages always sent as files; older copied text opens with Open a copied message | P; app `messages.json` ("Open a copied message") | 2026-12-07 |
| 20.11 | Check a contact with a short code you pass on yourself; swap cards, send codes, each types the other's | `roadmap.v31.check` (exact); app `contacts.json` ("Now send your one-time code", "Type the code {{alias}} sent you") | 2026-12-07 |
| 20.12 | Once both have typed each other's code, extra protection, set up automatically | `roadmap.v31.layer` (exact) | 2026-12-07 |
| 20.13 | A checked contact shows a tick; the (i) explains it | P ("The tick on a checked contact is the only sign. The (i) ...") | 2026-12-07 |
| 20.14 | Arabic, Hebrew, Persian and Urdu on iPhone, iPad and Android, right to left; the website too | `roadmap.v31.rtl` (exact); the site's four languages at v31 | 2026-12-07 |
| 20.15 | A shared contact card links to a short page about the app | P, step 3 (/hello; the card's words are DRAFT) | 2026-12-07 |
| 20.16 | Next is 3.2: more ways to keep your messages private | `roadmap.v32.text` (exact) | 2026-12-07 |

Not claimed: which platforms write messages (a question for the app); the keyboard (left to the white paper); permissions; any 3.2 detail beyond its summary (its lines say "keys", a mum-test word); dates; prices.

## 3.1 lines in two live posts (held for the "v31" stage; step 7b, PROVISIONAL until the app's final 3.1 words)
Written 7 December 2026 behind `<Stage from="v31">`; today's text stays behind `<Stage until="v31">`. App = strings on `chore/messages-notes-sweep` (5351eef2c, read only); P = the 3.1 prompt's facts.

| # | Post | Claim at v31 | Source | Checked |
|---|---|---|---|---|
| V31.1 | share-encrypted-files | Swap contact cards once, check the card with a one-time code; then send files and messages only the other person can open | `roadmap.v31.check`, `roadmap.v31.messages`; App `contacts.json` verify.share.body | 2026-12-07 |
| V31.2 | share-encrypted-files | The card is safe to share; others use it to lock files and messages for you, and only you can open them | the live post's own step 2; `roadmap.v31.messages` | 2026-12-07 |
| V31.3 | share-encrypted-files | The one-time code is shown only once; send it a different way, like a text or a call; keep it private even after it is typed | App verify.code.once, verify.share.hint, verify.share.private | 2026-12-07 |
| V31.4 | share-encrypted-files | Type their code when adding the card; it checks the card is theirs; the contact shows a tick; a code can be typed later under Contact code | App verify.enter.label, verify.share.body, verify.skipped; P (the tick) | 2026-12-07 |
| V31.5 | share-encrypted-files | Both typed: extra protection, set up automatically | `roadmap.v31.layer` (exact) | 2026-12-07 |
| V31.6 | share-encrypted-files | The sender is named only when the file matches that contact's new card (replaces "signed with the keys on", a mum-test word) | row 4.22 (the live text and its sources), reworded only to drop "keys" | 2026-12-07 |
| V31.7 | can-whatsapp-read-my-messages | In the Chats tab: write a message, add photos, videos or files, send it as a small file through WhatsApp or any app; only you and the people you choose can open it; never saved unlocked | `roadmap.v31.messages`, `roadmap.v31.unlocked` (exact); App messages.json explainer.file.detail ("Send it with any app you already use, like email or WhatsApp") | 2026-12-07 |
| V31.8 | can-whatsapp-read-my-messages | Check each contact with a one-time code you pass on yourself; a checked contact shows a tick | `roadmap.v31.check`; P | 2026-12-07 |
| V31.9 | share-encrypted-files | A contact on an older card shows “Old card: ask for a new one” until they share their card again (kept at v31) | the app's contacts.json `legacyBadge` on chore/messages-9b-prep (read only) | 2026-12-08 |

Not claimed: the app's 3.1 menu names for sharing a card (unchanged from the live post until the app's final words); new pictures (step 9).

## Post 21: Is it safe to email a copy of your passport? (draft)
`src/content/blog/en/email-a-copy-of-your-passport.mdx`, phrase "is it safe to email a copy of my passport". Backlog row Q5. Drafted 8 December 2026, `draft: true` until the owner's yes; every source opened live on that day. No UK government page answers the question (backlog limit), so the copy advice is the Dutch government's and is credited to it; its Dutch is translated in the post. Sources: NL = [Rijksoverheid: Hoe maak ik een veilige kopie van mijn identiteitsbewijs?](https://www.rijksoverheid.nl/onderwerpen/identiteitsfraude/vraag-en-antwoord/veilige-kopie-identiteitsbewijs) (no date on the page); RW = [GOV.UK: Prove your right to work to an employer](https://www.gov.uk/prove-right-to-work); IT = [ICO: Identity theft](https://ico.org.uk/for-the-public/identity-theft/) (no date on the page).

| # | Claim in the post | Source | Checked |
|---|---|---|---|
| 21.1 | Identity theft is when your personal information, "such as your name, date of birth", is used by someone else | IT (exact) | 2026-12-08 |
| 21.2 | Not a British or Irish citizen: prove your right to work with "a share code", got online | RW ("you can use ... a share code - you can get a share code online") | 2026-12-08 |
| 21.3 | British or Irish passport: some employers use an online identity service; "Ask your employer if they offer this." | RW (exact) | 2026-12-08 |
| 21.4 | The Dutch government's app is KopieID; its steps: cross out what is not needed, watermark with who and why plus the date | NL ("Met de KopieID-app maakt u ... een veilige kopie"; the steps) | 2026-12-08 |
| 21.5 | "cross out details that are not needed by the recipient"; examples: citizen service number, passport photo | NL ("Streep gegevens door die niet noodzakelijk zijn voor de ontvanger"; "Bijvoorbeeld het burgerservicenummer (bsn) of de pasfoto") | 2026-12-08 |
| 21.6 | With the watermark, a copy that reaches a fraudster is "harder to commit fraud with" | NL ("Dan is het dankzij de KopieID-app moeilijker om ermee te frauderen") | 2026-12-08 |
| 21.7 | KopieID only saves a copy if the phone or tablet has a password set | NL ("Opslaan kan alleen als u een wachtwoord heeft ingesteld op uw telefoon of tablet") | 2026-12-08 |
| 21.8 | Doughnut Forge: encrypt for the people you choose, only they can open it; both need the app; swap contact cards once before the first file | as row 11 (ZIP post) and the share-encrypted-files post; today's wording (the 3.1 one-time code is not mentioned) | repo |
| 21.9 | Report a lost or stolen passport to the issuer; Cifas protective registration ("carry out extra checks"); bank, credit file, police crime reference number | IT (exact and steps) | 2026-12-08 |
| 21.10 | WhatsApp messages travel encrypted; chat backups are stored elsewhere | the WhatsApp post's rows (post 6) | repo |
| R21.1 | *Reasoning:* email copies stay in sent folders, inboxes and backups; ask what it is for and how long they keep it; send to a checked address; delete your own copies; a photo and a scan show the same details; any photo editor can draw over a detail and add text | general reasoning | 2026-12-08 |

Not claimed: legal advice on who may ask for ID; right-to-rent rules; that KopieID reads UK passports; any figures.

## Post 22: Does deleting a file really delete it? (draft)
`src/content/blog/en/does-deleting-a-file-really-delete-it.mdx`, phrase "does deleting a file really delete it". Backlog row Q3. Drafted 8 December 2026, `draft: true` until the owner's yes; every source opened live on that day. Helpful only: no claim that the app deletes or shreds anything (backlog limit). Microsoft's recovery tool is named only as evidence that emptied files can come back, not recommended (backlog limit: no data-recovery product advice). Sources: SD = [NCSC: Buying, selling and donating second-hand devices](https://www.ncsc.gov.uk/guidance/buying-selling-second-hand-devices) (reviewed 7 November 2022); SS = [NCSC: Secure sanitisation of storage media](https://www.ncsc.gov.uk/guidance/secure-sanitisation-storage-media) (reviewed 5 February 2025); AM = [Apple: Delete files and folders on Mac](https://support.apple.com/en-gb/guide/mac-help/mchlp1093/mac); AP = [Apple: Delete or hide photos and videos on iPhone](https://support.apple.com/en-gb/guide/iphone/iphb4defbde9/ios); OD = [Microsoft: Restore deleted files or folders in OneDrive](https://support.microsoft.com/en-us/onedrive/restore-deleted-files-or-folders-in-onedrive); WR = [Microsoft: Windows File Recovery](https://support.microsoft.com/en-us/windows/experience/backup-recovery/windows-file-recovery).

| # | Claim in the post | Source | Checked |
|---|---|---|---|
| 22.1 | Mac: items in the Bin "remain until you empty" it; File > Put Back | AM ("remain until you empty the Trash"; "choose File > Put Back") | 2026-12-08 |
| 22.2 | Windows: open the Recycle Bin, select, right-click, Restore | OD (exact steps) | 2026-12-08 |
| 22.3 | iPhone photos "kept in the Recently Deleted collection for 30 days"; recover or delete permanently any time in those 30 days | AP (exact) | 2026-12-08 |
| 22.4 | Personal OneDrive: restore files "deleted within the last 30 days" | OD (exact) | 2026-12-08 |
| 22.5 | Emptied items "are permanently deleted and are no longer available" | AM (exact) | 2026-12-08 |
| 22.6 | Pressing Delete "isn't enough" | SS ("Simply hitting the 'Delete' key isn't enough") | 2026-12-08 |
| 22.7 | Microsoft's tool tries to recover files no longer in the Recycle Bin; may fail if the space was used, "especially on a solid-state drive (SSD)" | WR (exact) | 2026-12-08 |
| 22.8 | A determined expert "using specialist tools" may still recover data | SD (exact) | 2026-12-08 |
| 22.9 | Before selling: back up ("Make sure you have a backup copy ..."); know your accounts and passwords; move sign-in codes to another device | SD (exact and steps) | 2026-12-08 |
| 22.10 | Best way: "Erase all Content and Settings or Factory reset"; removes "messages, contacts, photographs, browsing history, Wi-Fi codes, passwords, and any apps you've installed" | SD (exact) | 2026-12-08 |
| 22.11 | Do not keep personal files: "Make sure you don't choose this option ..." | SD (exact) | 2026-12-08 |
| 22.12 | The NCSC links to the makers' instructions for Android, iPhone and iPad, Chromebook, Windows and Mac | SD | 2026-12-08 |
| 22.13 | With FileVault or BitLocker, a factory reset makes the data unreadable; "a satisfactory level of assurance" for most devices | SS ("deletes the encryption keys, making the data unreadable"; exact) | 2026-12-08 |
| R22.1 | *Reasoning:* deleting on one device may leave a copy in the cloud bin; deleting is fine for tidying, not for making sure nobody sees a file; a backup is the reliable way back; a reset does not remove copies in the cloud or backups | general reasoning, consistent with OD and SD | 2026-12-08 |
| 22.D1 | No claim about Doughnut Forge in the text; the closing box only; links to the apps post | `blog.cta.*`; backlog row Q3 | repo |

Not claimed: anything about SSD internals; SIM or memory cards (not on the NCSC page); any recovery product advice.
