// Strings that change at a launch stage (src/data/stages.ts). Until its stage is
// reached, a key that already had text keeps it, in every language, from
// src/i18n/before/<code>.json; a new key has none, and its page leaves it out.
// After the last stage, this file, src/i18n/before/ and src/data/release.json go.
import type { Stage } from "../data/stages";
import type { UiKey } from "./index";

export const gated: Partial<Record<UiKey, Stage>> = {
  // Android on sale: the platform lists, Google Play and the Android unlock row
  "meta.home.title": "android",
  "home.summary": "android",
  "pricing.where.text": "android",
  "meta.download.title": "android",
  "meta.download.description": "android",
  "faq.platforms.a": "android",
  "faq.restore.a": "android",
  "faq.data.a": "android",
  "press.about.shortText": "android",
  "legal.trademarks.other": "android",
  "meta.roadmap.description": "android",
  "technical.unlock.android.label": "android",
  "technical.unlock.android.text": "android",
  // Android encrypts text and shares it too (owner, 19 November 2026)
  "meta.home.description": "v31",
  "home.lead": "v31",
  "home.what.text": "v31",
  "meta.features.description": "v31",
  "features.lead": "v31",
  "blog.cta.text": "v31",
  // The Support answer for an old Android System WebView (owner, 24 November 2026)
  "faq.webview.q": "android",
  "faq.webview.a": "android",

  // A phone store sells 3.0: free to download and use, and encrypting files, photos
  // and videos is a one-time in-app purchase (pricing-and-unlock.md v2, 21 November 2026)
  "home.pricing.title": "mobileFree",
  "home.pricing.text": "v31",
  "meta.pricing.title": "mobileFree",
  "meta.pricing.description": "v31",
  "pricing.where.textFree": "mobileFree",
  "pricing.free": "mobileFree",
  "pricing.free.googlePlay": "mobileFree",
  "faq.subscription.a": "v31",
  "faq.free.q": "mobileFree",
  "faq.free.a": "v31",
  "faq.unlock.q": "mobileFree",
  "faq.unlock.a": "mobileFree",
  "faq.restorePurchase.q": "mobileFree",
  "faq.restorePurchase.a": "mobileFree",
  "faq.refund.q": "mobileFree",
  "faq.refund.a": "v31",
  "faq.desktop.q": "mobileFree",
  "faq.desktop.a": "mobileFree",
  "faq.platforms.aFree": "mobileFree",
  "faq.offline.a": "mobileFree",
  "press.facts.priceValue": "v31",
  "home.freeLine": "mobileFree",

  // The first store with 3.0: what people meet first in the new version
  "faq.code.q": "first3",
  "faq.code.a": "v31",
  "faq.older.q": "first3",
  "faq.older.a": "first3",
  "faq.share.a": "first3",
  "roadmap.small.text": "first3",
  "home.phones.title": "first3",
  "home.phones.text": "first3",
  "features.cta.text": "v31",

  // Every store with 3.0: the new format's copy and the white paper
  "technical.visible.size.text": "all3",
  "technical.encryption.auth.text": "all3",
  "technical.limits.recipients.text": "all3",
  "security.quantum.title": "v31",
  "security.quantum.text": "v31",
  "faq.quantum.a": "v31",
  "meta.technical.description": "all3",
  "technical.glance.exchange": "all3",
  "technical.keys.exchange.text": "all3",
  "technical.keys.signatures.text": "all3",
  "technical.stored.text": "all3",
  "technical.stored.memory.text": "all3",
  "technical.stored.passes.text": "all3",
  "technical.visible.count.text": "all3",
  "technical.limits.sender.label": "all3",
  "technical.limits.sender.text": "all3",
  "technical.limits.visible.label": "all3",
  "technical.limits.forward.label": "all3",
  "technical.limits.forward.text": "all3",
  "roadmap.format.title": "all3",
  "roadmap.format.text": "all3",
  "security.whitePaper.title": "all3",
  "security.whitePaper.text": "all3",
  "security.whitePaper.link": "all3",
  "technical.whitePaper": "all3",
  "footer.whitePaper": "all3",

  // 3.0 is live: the security review replaces the planned audit (Darren, 23 November 2026)
  "security.audit.text": "live3",
  "security.audit.title": "live3",

  // The first-contact page /hello, built only once its switch is on (src/views/HelloPage.astro)
  "hello.title": "hello",
  "hello.card": "hello",
  "hello.next": "hello",

  // 3.1: messages are sent as files; copied text from an earlier version still opens; "message", not "note" (Darren, 7 December 2026)
  "technical.text.title": "v31",
  "technical.text.intro": "v31",
  "home.specimen.cipherLabel": "v31",

  // The roadmap on release day (Darren: 3.1 and 3.2 of 3 December, 3.3 of 6 December 2026; the old 3.3 becomes 3.4)
  "roadmap.v31.check": "v31",
  "roadmap.v31.layer": "v31",
  "roadmap.v32.text": "v31",
  "roadmap.v32.messages": "v31",
  "roadmap.v32.files": "v31",
  "roadmap.v32.keys": "v31",
  "roadmap.v32.proof": "v31",
  "roadmap.v32.forget": "v31",
  "roadmap.v33.text": "v31",
  "roadmap.v33.list": "v31",
  "roadmap.v33.storage": "v31",
  "roadmap.v33.cloud": "v31",
  "roadmap.v33.shareSheet": "v31",
  "roadmap.v34.title": "v31",
  "roadmap.v34.text": "v31",

  // 3.1, the approved everyday lines (Darren, 3 December 2026; the warning without the identity backup, 7 December)
  "features.longTerm.text": "v31",
  "support.ask.warning": "v31",
  "faq.storage.q": "v31",
  "faq.storage.a": "v31",
  "faq.recipient.a": "v31",
  "meta.privacy.description": "v31",
  "security.keys.title": "v31",
  "security.keys.text": "v31",

  // 3.1: files and messages (Darren, 3 December 2026)
  "meta.features.title": "v31",

  // 3.1: the tab is named as the app names it (app side, 7 December 2026, final)
  "tabs.text": "v31",

  // The white paper's earlier versions, listed from release day (step 10)
  "whitePaper.earlier.title": "v31",
  "whitePaper.earlier.link": "v31",

  // Step 7b (Darren, 3 Dec): pricing lines and the WhatsApp answer, PROVISIONAL until the app's final 3.1 words
  "faq.messaging.a": "v31",
  // Step 7b: five new FAQ entries on messages and checking (PROVISIONAL until the app's final 3.1 words)
  "faq.send.q": "v31",
  "faq.send.a": "v31",
  "faq.tick.q": "v31",
  "faq.tick.a": "v31",
  "faq.oneTimeCode.q": "v31",
  "faq.oneTimeCode.a": "v31",
  "faq.fileCards.q": "v31",
  "faq.fileCards.a": "v31",
  "faq.photoDetails.q": "v31",
  "faq.photoDetails.a": "v31",

  // offline.text (Darren, 8 Dec): "Your identity and contacts stay with you" (mum test: no "keys")
  "offline.text": "v31",
};
