// scripts/check-sender-claims.mjs on small built sites of its own: no page, in
// any language, may say a sender or contact is verified, that the app verifies
// or proves who sent a file, or that a file was not tampered with. Doughnut
// Forge does not prove who sent anything. Telling people to check or compare
// the contact code is fine (in Spanish, "verifique" means "check"), and so is
// the Technical details line that says proof of who sent an item is not yet offered.
import { expect, test } from "@playwright/test";
import { execFile } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";
// The sender check's approved lines (scripts/sender-claims-approved.json), read when the tests run
const senderApproved: { keys: string[]; lines: Record<string, string[]>; v31: { lines: Record<string, string[]> } } = JSON.parse(readFileSync(new URL("../../scripts/sender-claims-approved.json", import.meta.url), "utf8"));

const root = new URL("../../", import.meta.url).pathname;
const run = promisify(execFile);

// The 3.1 switch (src/data/release.json) decides which roadmap lines are set aside
const check = async (files: Record<string, string>, release: { v31: boolean } = { v31: false }) => {
  const dist = mkdtempSync(join(tmpdir(), "dist-"));
  for (const [path, body] of Object.entries(files)) {
    mkdirSync(join(dist, path, ".."), { recursive: true });
    writeFileSync(join(dist, path), body);
  }
  const releaseFile = join(dist, "..", `release-${Date.now()}-${Math.random()}.json`);
  writeFileSync(releaseFile, JSON.stringify(release));
  try {
    const { stdout, stderr } = await run(process.execPath, [`${root}scripts/check-sender-claims.mjs`, "--dist", dist, "--release", releaseFile]);
    return { code: 0, output: stdout + stderr };
  } catch (e) {
    const err = e as { code?: number; stdout?: string; stderr?: string };
    return { code: err.code ?? 1, output: `${err.stdout ?? ""}${err.stderr ?? ""}` };
  }
};
const page = (lang: string, body: string, head = "") =>
  `<!doctype html><html lang="${lang}"><head><title>Doughnut Forge</title>${head}</head><body><main>${body}</main></body></html>`;

// The Technical details denial, as the site builds it: a bold label, then the text
const denial = (label: string, text: string, signatures: string) =>
  `<ul><li><strong>Signatures:</strong> ${signatures}</li><li><strong>${label}</strong> ${text}</li></ul>`;

test("passes on clean pages, the denial lines and telling people to check the contact code", async () => {
  const result = await check({
    "index.html": page(
      "en-GB",
      `<p>The app checks each card as you add it, but only comparing the contact code tells you it is the right person's card.</p>
       <p>“Unknown Sender Detected”: the file still opens. Ask the sender to check they chose the right contact.</p>
       <p>Not audited yet. Cryptomator was audited in 2017.</p>` +
        denial("Proof of who sent an item.", "Doughnut Forge does not yet prove who sent an item.", "Ed25519, used to sign contact cards. Proof of who sent an item is not yet offered."),
      '<meta name="description" content="Encrypt files on your own device.">',
    ),
    "es/index.html": page(
      "es-ES",
      "<p>Verifique el código de contacto con la otra persona.</p><p>Compare el código de contacto en persona.</p>" +
        denial("La prueba de quién envió un elemento.", "Doughnut Forge todavía no demuestra quién envió un elemento.", "Ed25519, que se usa para firmar las tarjetas de contacto. Todavía no se ofrece una prueba de quién envió un elemento."),
    ),
    "de/index.html": page(
      "de",
      "<p>Überprüfen Sie den Kontaktcode. Die App prüft jede Karte, wenn Sie sie hinzufügen.</p>" +
        denial("Nachweis, wer ein Element gesendet hat.", "Doughnut Forge weist noch nicht nach, wer ein Element gesendet hat.", "Ed25519, verwendet zum Signieren von Kontaktkarten. Ein Nachweis, wer ein Element gesendet hat, wird noch nicht angeboten."),
    ),
    "ja/index.html": page(
      "ja",
      "<p>連絡先コードを確認してください。</p>" +
        denial("アイテムを誰が送ったかの証明。", "Doughnut Forgeは、アイテムを誰が送ったかをまだ証明しません。", "Ed25519。連絡先カードの署名に使用されます。アイテムを誰が送ったかの証明は、まだ提供されていません。"),
    ),
    "ru/index.html": page(
      "ru",
      "<p>Проверьте код контакта вместе с собеседником.</p>" +
        denial("Подтверждение того, кто отправил элемент.", "Doughnut Forge пока не подтверждает, кто отправил элемент.", "Ed25519, для подписи карточек контакта. Подтверждение того, кто отправил элемент, пока не предлагается."),
    ),
    "zh-cn/index.html": page(
      "zh-CN",
      "<p>请与对方核对联系人代码。</p>" +
        denial("证明某项内容由谁发送。", "Doughnut Forge 目前尚不能证明某项内容由谁发送。", "Ed25519，用于对联系人卡片签名。目前尚不提供证明某项内容由谁发送的功能。"),
    ),
    "th/index.html": page(
      "th",
      denial("การพิสูจน์ว่าใครเป็นผู้ส่งรายการ", "Doughnut Forge ยังไม่ได้พิสูจน์ว่าใครเป็นผู้ส่งรายการ", "Ed25519 ใช้สำหรับลงนามนามบัตร การพิสูจน์ว่าใครเป็นผู้ส่งรายการยังไม่มีให้ใช้"),
    ),
  });
  expect(result.output).toContain("check-sender-claims: 7 pages in 7 languages");
  expect(result.code).toBe(0);
});

for (const [what, lang, body, words] of [
  ["English: verified sender", "en-GB", "<p>Every file shows a verified sender.</p>", "verified"],
  ["English: Verified Identity", "en-US", "<h2>Verified Identity</h2>", "Verified"],
  ["English: the app verifies who sent it", "en-GB", "<p>When a file arrives, the app verifies who sent it.</p>", "verifies"],
  ["English: has not been tampered with", "en-GB", "<p>The app shows the file has not been tampered with.</p>", "tampered"],
  ["English: tamper-proof", "en-GB", "<p>Your files are tamper-proof.</p>", "tamper"],
  // The app's own translations of "Verified Links" (contacts.verifiedLinks), with "contact"
  ["German: verified contact", "de", "<p>Verifizierter Kontakt</p>", "Verifizierter"],
  ["Spanish: verified contact", "es-ES", "<p>Contacto verificado</p>", "verificado"],
  ["Mexican Spanish: verified contacts", "es-MX", "<p>Contactos verificados</p>", "verificados"],
  ["Japanese: verified contact", "ja", "<p>検証済みの連絡先</p>", "検証済み"],
  ["Russian: verified contact", "ru", "<p>Проверенный контакт</p>", "Проверенный"],
  ["Chinese (Simplified): verified contact", "zh-CN", "<p>已验证的联系人</p>", "已验证"],
  ["French: verified contact", "fr", "<p>Contact vérifié</p>", "vérifié"],
  ["Korean: verified contact", "ko", "<p>확인된 연락처</p>", "확인된"],
  ["Spanish: the app verifies who sent it", "es-ES", "<p>La app verifica quién envió el archivo.</p>", "verifica"],
  ["German: not tampered with", "de", "<p>Die Datei wurde nicht manipuliert.</p>", "manipuliert"],
  ["Japanese: tampering", "ja", "<p>ファイルの改ざんを検出します。</p>", "改ざん"],
] as const) {
  test(`fails on ${what}`, async () => {
    const result = await check({ "index.html": page(lang, body) });
    expect(result.code).not.toBe(0);
    expect(result.output).toContain("index.html");
    expect(result.output).toContain(words);
  });
}

test("fails when the claim is only in an image's alt text", async () => {
  const result = await check({ "features/index.html": page("en-GB", '<img src="/a.png" alt="A verified contact in the app">') });
  expect(result.code).not.toBe(0);
  expect(result.output).toContain("features/index.html");
  expect(result.output).toContain("verified");
});

test("fails when the claim is only in the meta description", async () => {
  const result = await check({ "de/index.html": page("de", "<p>Dateien verschlüsseln.</p>", '<meta name="description" content="Verifizierte Absender, auf Ihrem Gerät.">') });
  expect(result.code).not.toBe(0);
  expect(result.output).toContain("Verifizierte");
});

test("fails on a page in a language it has no patterns for", async () => {
  const result = await check({ "xx/index.html": page("xx", "<p>Hello</p>") });
  expect(result.code).not.toBe(0);
  expect(result.output).toContain("xx");
});

// The v1 app's guide sentences, in all 30 languages, that the Features page
// showed until 9 November 2026: they say the app verifies who someone is, verifies
// trusted contacts and confirms their true identity. Each must fail on its own.
const v1 = JSON.parse(readFileSync(`${root}tests/fixtures/v1-identity-claims.json`, "utf8")).sentences as Record<string, string[]>;
const htmlLang: Record<string, string> = { en: "en-GB", es: "es-ES" };
for (const [lang, sentences] of Object.entries(v1)) {
  test(`fails on each of the v1 identity claims in ${lang}`, async () => {
    const files = Object.fromEntries(sentences.map((s, i) => [`${lang}/claim-${i + 1}/index.html`, page(htmlLang[lang] ?? lang, `<p>${s}</p>`)]));
    const result = await check(files);
    expect(result.code).not.toBe(0);
    for (const file of Object.keys(files)) expect(result.output).toContain(file);
  });
}

// Three app screen texts the white paper quotes word for word (owner, 19 November
// 2026): each tells the reader the sender was NOT confirmed, but a "proves" word
// sits beside "sender" in the same table cell or sentence. Only these exact texts
// are allowed; the same words anywhere else still fail.
const IT_WARNING = "Il mittente non è nei tuoi Contatti, oppure la sua scheda contatto non è aggiornata.";
const IT_DETAIL = "Se non te lo aspettavi, chiedi conferma alla persona che l'ha inviato prima di aprirlo o usarlo.";
const JA_FOLDER = "復号が停止されたため、アプリはこのフォルダの送信者を確認できませんでした。";
const RO_WARNING = "Expeditorul nu este în Contactele tale sau cardul lui de contact nu este actualizat.";
const RO_DETAIL = "Dacă nu te așteptai la asta, verifică cu persoana care l-a trimis înainte să îl deschizi sau să îl folosești.";

test("passes the app's own exact unknown-sender texts that the white paper quotes", async () => {
  const result = await check({
    "it/index.html": page("it", `<table><tr><td>«${IT_WARNING}» e «${IT_DETAIL}»</td></tr></table>`),
    "ja/index.html": page("ja", `<p>その場合、送信者は不明と示され、画面にはさらに「${JA_FOLDER}」と表示されます。</p>`),
    "ro/index.html": page("ro", `<table><tr><td>„${RO_WARNING}” și „${RO_DETAIL}”</td></tr></table>`),
  });
  expect(result.output).toContain("no claim");
  expect(result.code).toBe(0);
});

// The site's typesetting turns the straight apostrophe into a curly one, so the
// quoted warning is matched with either; nothing else about the check changes (owner, 26 November 2026)
test("passes the quoted Italian warning with a curly apostrophe, as the built page prints it", async () => {
  const result = await check({ "it/index.html": page("it", `<table><tr><td>«${IT_WARNING}» e «${IT_DETAIL.replace("'", "\u2019")}»</td></tr></table>`) });
  expect(result.output).toContain("no claim");
  expect(result.code).toBe(0);
});

// "Verify a contact", "verified contact", "really them" and "who sent them" are allowed in
// the roadmap's contact lines only, in exactly the approved lines, in every language
// (Darren, 30 Nov 14:40, fixed wording). A sender is still never called verified.
test("passes the approved roadmap contact lines, in every language", async () => {
  const pages = Object.fromEntries(
    Object.entries(senderApproved.lines).map(([lang, lines]) => [`${lang}/index.html`, page(lang, `<ul>${lines.map((line) => `<li>${line}</li>`).join("")}</ul>`)]),
  );
  const result = await check(pages);
  expect(result.output).toContain("no claim");
  expect(result.code).toBe(0);
});

// From release day (v31) the roadmap's contact lines are Darren's of 3 December 2026:
// "checked", not "verified". "Verify a contact", "verified contact" and "really them" leave
// the allowance then; "who sent them" stays, for the 3.2 proof line only.
test("from v31, passes the 3.1 and 3.2 contact lines, in every language", async () => {
  const pages = Object.fromEntries(
    Object.entries(senderApproved.v31.lines).map(([lang, lines]) => [`${lang}/index.html`, page(lang, `<ul>${lines.map((line) => `<li>${line}</li>`).join("")}</ul>`)]),
  );
  const result = await check(pages, { v31: true });
  expect(result.output).toContain("no claim");
  expect(result.code).toBe(0);
});

test("from v31, the lines of 30 November are no longer set aside", async () => {
  const old = senderApproved.lines.en.find((line) => line.includes("verified contact"))!;
  expect((await check({ "roadmap/index.html": page("en-GB", `<ul><li>${old}</li></ul>`) }, { v31: false })).code).toBe(0);
  const result = await check({ "roadmap/index.html": page("en-GB", `<ul><li>${old}</li></ul>`) }, { v31: true });
  expect(result.code).not.toBe(0);
  expect(result.output).toContain("verified");
});

test("from v31, the proof words are set aside in the 3.2 proof line only", async () => {
  const result = await check({ "index.html": page("en-GB", "<p>The app proves who sent them.</p>") }, { v31: true });
  expect(result.code).not.toBe(0);
  expect(result.output).toContain("proves");
});

const [EN_VERIFY, , EN_PROOF] = senderApproved.lines.en;
for (const [name, body, word] of [
  ["the same words in other text", "<p>Files from verified contacts open at once.</p>", "verified"],
  ["the approved line changed by one word", `<li>${EN_PROOF.replace("a verified contact", "a verified sender")}</li>`, "verified"],
  ["another claim beside the approved line", `<p>${EN_VERIFY} The sender is verified.</p>`, "verified"],
  ["the proof words in other text", "<p>Doughnut Forge proves who sent them.</p>", "proves"],
] as const)
  test(`fails when ${name}`, async () => {
    const result = await check({ "index.html": page("en", body) });
    expect(result.code).not.toBe(0);
    expect(result.output).toContain(word);
  });

for (const [name, lang, body, word] of [
  ["it: the same words in other text", "it", `<p>Il mittente: chiedi conferma alla persona prima di aprirlo.</p>`, "conferma"],
  ["it: the app text changed by one word", "it", `<td>«${IT_WARNING}» e «${IT_DETAIL.replace("chiedi", "ottieni")}»</td>`, "conferma"],
  ["it: the same words with a curly apostrophe in other text", "it", `<p>Il mittente: chiedi conferma alla persona che l\u2019ha inviato.</p>`, "conferma"],
  ["it: another claim beside the allowed text", "it", `<td>«${IT_DETAIL}» Il mittente è verificato.</td>`, "verificato"],
  ["ja: the same words in other text", "ja", `<p>アプリはこのフォルダの送信者を確認できます。</p>`, "確認でき"],
  ["ro: the same words in other text", "ro", `<td>Expeditorul: verifică cu persoana care l-a trimis.</td>`, "verifică"],
] as const)
  test(`fails when ${name}`, async () => {
    const result = await check({ [`${lang}/index.html`]: page(lang, body) });
    expect(result.code).not.toBe(0);
    expect(result.output).toContain(word);
  });

// Arabic, Hebrew, Persian and Urdu (from 3.1). The app's own words: "checked" (the tick,
// contacts.json verify.checked) and "check with the person who sent it"
// (decryptModal.unknownSignerDetail) pass; its words for "Verified"
// (shell.createPassword.verified, metrics.verifiedLinks) fail, and so do tamper words.
const RTL_APP_TEXTS = {
  ar: ["لقد فحصت بطاقة جهة الاتصال هذه برمز.", "إذا لم تكن تتوقع هذا، فتحقق مع الشخص الذي أرسله قبل أن تفتحه أو تستخدمه.", "تم الفحص مرة أخرى برمز جديد."],
  he: ["בדקת את כרטיס איש הקשר הזה עם קוד.", "אם זה לא היה צפוי, יש לברר עם האדם ששלח את זה לפני הפתיחה או השימוש.", "נבדק שוב עם קוד חדש."],
  fa: ["این کارت مخاطب را با یک کد بررسی کردید.", "اگر منتظر این نبودید، پیش از باز کردن یا استفاده از آن با کسی که آن را فرستاده بررسی کنید.", "دوباره با کد تازه بررسی شد."],
  ur: ["آپ نے اس رابطہ کارڈ کو ایک کوڈ سے چیک کیا۔", "اگر آپ اس کی توقع نہیں کر رہے تھے تو اسے کھولنے یا استعمال کرنے سے پہلے بھیجنے والے سے تصدیق کر لیں۔", "نئے کوڈ سے دوبارہ چیک کیا گیا۔"],
};
test("passes the app's own checked and check-with-the-sender texts in Arabic, Hebrew, Persian and Urdu", async () => {
  const files = Object.fromEntries(Object.entries(RTL_APP_TEXTS).map(([lang, texts]) => [`${lang}/index.html`, page(lang, texts.map((t) => `<p>${t}</p>`).join(""))]));
  const result = await check(files, { v31: true });
  expect(result.output).toContain("4 pages in 4 languages");
  expect(result.code).toBe(0);
});

for (const [what, lang, body, words] of [
  ["Arabic: verified contact", "ar", "<p>جهة اتصال تم التحقق منها</p>", "تم التحقق"],
  ["Hebrew: verified contact", "he", "<p>איש קשר מאומת</p>", "מאומת"],
  ["Persian: verified contact", "fa", "<p>مخاطب تأییدشده</p>", "تأییدشده"],
  ["Urdu: verified contact", "ur", "<p>تصدیق شدہ رابطہ</p>", "تصدیق شدہ"],
  ["Arabic: not tampered with", "ar", "<p>لم يتم التلاعب بالملف.</p>", "التلاعب"],
  ["Hebrew: not tampered with", "he", "<p>הקובץ לא שובש.</p>", "שובש"],
  ["Persian: not tampered with", "fa", "<p>فایل دستکاری نشده است.</p>", "دستکاری"],
  ["Urdu: not tampered with", "ur", "<p>فائل میں چھیڑ چھاڑ نہیں ہوئی۔</p>", "چھیڑ چھاڑ"],
  ["Arabic: the app proves who sent it", "ar", "<p>يثبت التطبيق من أرسل الملف.</p>", "يثبت"],
  ["Hebrew: verify who you are", "he", "<p>האפליקציה מאמתת את הזהות שלך.</p>", "מאמתת"],
  ["Persian: the app proves who sent it", "fa", "<p>برنامه ثابت می‌کند چه کسی فایل را فرستاده است.</p>", "ثابت می‌کند"],
  ["Urdu: true identity", "ur", "<p>اپنے رابطوں کی اصل شناخت جانیں۔</p>", "اصل شناخت"],
] as const) {
  test(`fails on ${what}`, async () => {
    const result = await check({ [`${lang}/index.html`]: page(lang, body) }, { v31: true });
    expect(result.code).not.toBe(0);
    expect(result.output).toContain(words);
  });
}
