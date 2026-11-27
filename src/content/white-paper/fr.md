---
title: Livre blanc sur la sécurité de Doughnut Forge
description: "Comment Doughnut Forge protège fichiers, clés et identités : en termes simples, puis en détail technique, avec la façon dont chaque partie est contrôlée."
lead: Comment Doughnut Forge protège les fichiers, les clés et les identités. Chaque section commence en termes simples, puis donne tous les détails.
pdf: Télécharger le livre blanc (PDF)
lang: fr
reference: Ceci est une traduction. La version anglaise est la version de référence.
---

## Vue d'ensemble

**Ce que Doughnut Forge protège.** Doughnut Forge chiffre des fichiers, des dossiers et des notes pour que seules les personnes à qui ils sont destinés puissent les ouvrir. L'app fonctionne sur Android, iPhone et iPad, Mac et Windows. Elle n'a ni serveur, ni compte, ni stockage cloud. Les clés sont créées sur l'appareil, les fichiers sont chiffrés sur l'appareil, et rien ne quitte l'appareil à moins que la personne ne le partage.

**Comment.** Chaque personne a une seule identité : un secret de 32 octets aléatoires, noté sous la forme de 24 mots de récupération. Toutes les clés de cette personne sont créées à partir de lui. Quand un fichier est chiffré, il est verrouillé avec une nouvelle clé qui lui est propre, puis cette clé est verrouillée séparément pour chaque personne qui peut l'ouvrir. Chacun de ces verrous utilise deux méthodes à la fois : une méthode classique, éprouvée depuis longtemps, et une méthode post-quantique, conçue pour résister aux attaques des futurs ordinateurs quantiques. Les méthodes post-quantiques sont des normes du NIST (le National Institute of Standards and Technology, l'institut américain des normes et de la technologie). Un attaquant devrait casser les deux, avec une limite : pour une identité dont le nom public d'avant la v3 (son DID) a été partagé, un futur ordinateur quantique pourrait quand même reconstruire toutes les clés (section 8, « Une faiblesse trouvée et corrigée avant la sortie »). Chaque nouveau fichier est aussi signé deux fois par la personne qui l'a créé, là encore avec une méthode classique et une méthode post-quantique, et les signatures couvrent tout le fichier. Sur l'appareil, l'identité est gardée verrouillée sous le mot de passe de la personne, étiré par une fonction volontairement lente et gourmande en mémoire, pour que deviner des mots de passe coûte cher.

**Ce que voit la personne.** Un fichier au nouveau format qui a été modifié, tronqué, réordonné ou mélangé avec un autre fichier ne s'ouvre pas, et rien n'en est gardé, sauf si la personne arrête l'ouverture d'un dossier en cours de route : les fichiers déjà terminés sont alors gardés (section 7.4).

Sur un ordinateur Mac ou Windows, si l'app elle-même est arrêtée pendant l'ouverture d'un fichier (par un plantage ou un arrêt forcé), une copie temporaire de la partie déjà ouverte peut rester dans le dossier où elle s'ouvrait, jusqu'au prochain démarrage de l'app. L'app enregistre chacune de ces copies avant de la créer et la supprime à son démarrage suivant ; quand elle ne peut pas atteindre le dossier, elle indique à la personne où se trouve la copie, après le déverrouillage, à chaque démarrage, jusqu'à ce que la copie ait disparu (sections 4.8 et 8.2). Sur iPhone, iPad et Android, l'app ouvre les fichiers dans son propre dossier privé, qu'elle vide à chaque démarrage.

L'app ne nomme un contact comme expéditeur que si le fichier est signé avec les clés figurant sur la nouvelle carte de ce contact. Sinon, elle indique que l'expéditeur est inconnu. Le nom n'est fiable que dans la mesure où la carte l'est : comparez le code de contact.

**Ce contre quoi elle ne protège pas.**

- Un appareil déjà compromis (un logiciel malveillant, ou quelqu'un qui contrôle l'appareil pendant que l'app est déverrouillée).
- Toute personne qui possède les 24 mots de récupération, ou le mot de passe avec l'appareil ; sur iPhone et iPad avec Face ID ou Touch ID activé, aussi toute personne qui a l'appareil et son code.
- Ce que les destinataires font d'un fichier une fois qu'ils l'ont ouvert. Les destinataires peuvent aussi montrer à d'autres qui a signé un fichier.
- Ce qui se voit de l'extérieur d'un fichier : sa taille, son nom sur le disque, ses dates, l'endroit où il est gardé et la façon dont il est envoyé.
- Un mot de passe perdu quand les mots de récupération sont perdus aussi. Il n'y a pas de serveur et aucun autre moyen de revenir.
- Un futur ordinateur quantique, pour une identité dont le DID ou la carte de contact d'avant la v3 a été partagé, pour chaque fichier d'ancien format (engine 1) dont l'en-tête nomme ce DID, et pour un fichier envoyé à un contact connu seulement par une ancienne carte, car la clé de ce fichier est verrouillée vers l'ancien DID de ce contact (section 3.2). De nouveaux mots de récupération (une nouvelle identité) sont la seule solution pour une identité exposée. Mettre à jour un contact avec sa nouvelle carte n'aide pas : son ancien DID figurait sur l'ancienne carte, donc sa graine, et avec elle ses nouvelles clés, reste exposée. Seul le contact, en créant une nouvelle identité et en partageant sa carte, protège les fichiers suivants (section 8).
- Toute personne qui obtient plus tard les mots de récupération ou la graine d'une identité. Il n'y a ni confidentialité persistante (forward secrecy) ni révocation : les fichiers sont scellés vers les clés de longue durée de chaque destinataire, créées à partir de la graine (seul le côté expéditeur de chaque emplacement est nouveau), donc toute personne qui obtient plus tard les 24 mots de récupération ou la graine peut ouvrir chaque fichier enregistré envoyé à cette identité. Une identité divulguée ne peut être ni révoquée ni renouvelée, sauf en créant une nouvelle identité, et les anciens fichiers restent lisibles avec l'ancienne.
- Des faiblesses dans les algorithmes que personne n'a encore trouvées. Utiliser deux méthodes à la fois limite les dégâts si l'une est cassée (pour les identités non concernées par la limite ci-dessus) ; cela ne peut pas exclure des failles dans les deux.

**Les nouveautés du format cryptographique v3.** La v3 est un nouveau format de fichier, une nouvelle carte de contact, un nouveau code de contact et une nouvelle façon de stocker l'identité sous un mot de passe. Elle ajoute ML-KEM-1024 et ML-DSA-87 (les réglages les plus forts des normes ML-KEM et ML-DSA du NIST) à chaque identité, signe tout le fichier avec une signature classique et une signature post-quantique, lie chaque partie d'un fichier à toutes les autres, ne montre qu'une fourchette approximative du nombre de personnes à qui un fichier est destiné et de la longueur de son nom (le nombre de destinataires connus seulement par une ancienne carte se voit toujours exactement), et stocke l'identité avec des réglages de mot de passe bien plus forts. Elle crée aussi les clés X25519 et Ed25519 de chaque identité à partir de la graine avec des étiquettes qui leur sont propres, si bien que le DID et le code de contact de chaque identité changent une fois (section 2.3). Tout fichier `.vlt2` créé par une version antérieure continue de s'ouvrir.

**À propos de ce document.** Il décrit Doughnut Forge 3.0.0, la version qui introduit le format cryptographique v3. Doughnut Forge n'a pas fait l'objet d'un audit de sécurité externe : aucun audit par des cryptographes humains n'a encore eu lieu. Les revues décrites à la section 11.7 ont été menées par des relecteurs IA. Chaque section commence par un court résumé en termes simples, puis donne tous les détails techniques, et se termine par « Comment cela est contrôlé » : ce qui a été testé, et comment. Un glossaire se trouve à la fin. Dans ce document, ouvrir un fichier désigne ce que fait la commande « Déchiffrer » de l'app.

---

## 1. Principes de conception

**En bref.** Doughnut Forge fonctionne entièrement sur l'appareil, crée chaque clé à partir d'un seul secret et utilise ensemble une méthode établie de longue date (« classique ») et une méthode post-quantique pour chaque nouveau fichier et chaque nouvelle carte de contact. L'app est construite à partir de normes publiées et largement utilisées, et refuse tout fichier, toute carte ou toute identité dont la structure ne correspond pas exactement à son format.

1. **Hors ligne, toujours.** L'app n'établit aucune connexion réseau de sa propre initiative : pas de compte, pas de connexion à un compte, pas de statistiques d'usage, pas de rapports de plantage, pas de recherche de mises à jour. (Apple, Google et Microsoft peuvent recueillir des rapports de plantage par le système d'exploitation lorsque la personne l'autorise dans les réglages du système lui-même ; l'app n'envoie rien elle-même. Pour que ces rapports puissent être lus, chaque version pour iPhone et iPad est accompagnée des noms des fonctions propres à l'app, qui ne vont qu'à Apple, avec l'envoi. La version 3.0.0 pour Mac ne les inclut pas.) Il n'existe aucun serveur qui pourrait détenir des clés, voir qui communique avec qui ou être contraint de remettre quoi que ce soit. Sur iPhone, iPad et Android, Doughnut Forge est gratuit à télécharger et à utiliser, y compris pour chiffrer du texte et ouvrir tout ce qui vous est envoyé. Chiffrer des fichiers, des photos et des vidéos est un achat unique. L'achat est entièrement géré par l'App Store ou Google Play : c'est l'app de la boutique et le système d'exploitation qui communiquent avec la boutique. L'app demande au système le prix, la fenêtre d'achat de la boutique et si l'achat est possédé ; sur Android, elle confirme aussi l'achat. Sur iPhone et iPad, l'app ne tient compte que des achats que l'App Store a signés et que StoreKit a contrôlés sur l'appareil. Sur Android, l'app contrôle chaque achat sur l'appareil à l'aide de la signature de Google Play, avec la clé publique de l'app fournie par Google Play. Elle le fait avant que le chiffrement de fichiers soit activé ou que l'achat soit confirmé à Google Play. Un achat qui échoue à ce contrôle ne compte pas. Sur iPhone, iPad et Android, l'achat enregistré est scellé avec une clé conservée dans le stockage sécurisé de l'appareil. Si le sceau ne correspond pas, le chiffrement de fichiers attend que la boutique confirme l'achat. Chiffrer du texte et ouvrir tout ce qui est envoyé à la personne fonctionnent toujours. Apple ou Google voit que le compte de la boutique a fait l'achat, comme pour tout achat ; aucun des deux ne voit les fichiers, les clés, les contacts ou les identités, et l'app n'envoie rien ni à l'un ni à l'autre. Sur iPhone et iPad, l'enregistrement contrôlé de l'App Store d'un premier téléchargement antérieur à la 3.0.0 compte aussi comme l'achat. Le chiffrement de fichiers n'est bloqué de nouveau que lorsque la boutique elle-même signale que l'achat a été remboursé ou n'est plus possédé ; lorsque la boutique est injoignable, rien ne change. Chiffrer du texte et ouvrir tout ce qui est envoyé à la personne ne sont jamais bloqués. Sur Mac et Windows, les apps sont payantes, achetées une seule fois dans leurs boutiques, sans achat intégré. Ce qui le montre diffère selon la plateforme. Sur toutes les plateformes, le code de l'app ne contient aucun appel réseau et n'utilise aucun module réseau, et sa politique de contenu ne permet à ses écrans de se connecter qu'au cœur de l'app. Sur Android, les versions de production omettent en plus les autorisations d'utiliser Internet et de voir les connexions réseau. Android lui-même bloque donc toute connexion de l'app, y compris celles de la bibliothèque d'achat. Sur Mac, iPhone, iPad et Windows, le système ne bloque pas les connexions (les réglages de bac à sable de l'app Mac autorisent les connexions sortantes) : là, cela repose uniquement sur le code de l'app.
2. **Une identité, à partir d'un seul secret.** L'identité d'une personne est un seul secret aléatoire de 256 bits, appelé la graine. Chaque clé privée est créée à partir d'elle, donc les 24 mots de récupération rendent toutes les clés, sur n'importe quel appareil.
3. **Hybride par défaut.** « Hybride » veut dire deux méthodes utilisées ensemble. Chaque échange de clés (l'étape qui permet à un destinataire, et à lui seul, de retrouver la clé d'un fichier) utilise ensemble un algorithme classique et un algorithme post-quantique, et chaque signature v3 est faite deux fois, une fois avec chaque type. Un attaquant doit casser les deux, sauf pour une identité dont le DID d'avant la v3 a été partagé : la section 8 donne cette limite.
4. **Des composants standard, aucune nouvelle primitive.** Une primitive est un élément cryptographique de base, comme un algorithme de chiffrement. Doughnut Forge utilise AES-256-GCM, X25519, Ed25519, ML-KEM (FIPS 203), ML-DSA (FIPS 204), SHA-2, HKDF et Argon2id, issus de bibliothèques Rust open source maintenues. Il les combine ; il n'invente pas d'algorithmes de chiffrement.
5. **Une clé par tâche.** Chaque clé sert à un seul usage, séparée de toutes les autres par sa propre étiquette dans HKDF (une fonction standard qui transforme un secret en plusieurs clés indépendantes).
6. **Refuser, ne pas deviner.** Un paquet v3, une carte v2 ou une identité dont la structure ne correspond pas exactement à son format est refusé. (Les métadonnées scellées et l'identité stockée sont en JSON : leurs lecteurs exigent leurs champs et ignorent tous les autres ; sections 4.2 et 5.2.) Rien d'un fichier n'est affiché à l'écran, nommé ou gardé tant que tous les contrôles n'ont pas réussi (la section 4.8 donne les exceptions).
7. **Les fichiers créés avec des versions antérieures s'ouvrent pour toujours.** Chaque format que l'app a écrit dans un fichier `.vlt2`, v3 comprise, reste lisible. Aucun mot de récupération ne change jamais. La v3 fait une exception pour les clés : les clés X25519 et Ed25519, et avec elles le DID et le code de contact, changent une fois pour corriger une faiblesse (section 8) ; les fichiers scellés vers les anciennes clés s'ouvrent toujours.
8. **Le cœur contrôle tout lui-même.** Le cœur de l'app, écrit en Rust, ne fait pas confiance à ce que les écrans de l'app lui envoient : il lit lui-même l'identité stockée lors du déverrouillage, et contrôle chaque chemin, chaque clé et chaque signature. Il enregistre une identité qu'il a créée lui-même à quatre moments : quand une identité est créée (après le contrôle des mots de récupération, ou quand la personne le passe), restaurée, dotée d'un nouveau mot de passe ou réécrite au déverrouillage (section 5.3). En dehors de son effacement quand la personne supprime l'identité (« Supprimer l'identité », que le cœur n'autorise que pendant que cette identité est déverrouillée), la seule autre modification qu'il enregistre est un nouveau nom pour l'identité stockée. Le nom est la seule partie d'une identité stockée qui vient des écrans ; le cœur le contrôle selon les règles de nom lorsqu'une identité est créée, restaurée ou renommée. Il n'enregistre jamais une identité envoyée par les écrans, et n'enregistre jamais par-dessus une autre identité stockée.

<details class="checked">
<summary>Comment cela est contrôlé</summary>

Des tests automatisés lisent les réglages de l'app Android pour contrôler que les versions de production omettent les autorisations d'utiliser Internet et de voir les connexions réseau. La bibliothèque d'achat ajouterait les deux. La politique de contenu de l'app, définie dans sa configuration, ne permet à ses écrans de se connecter qu'au cœur de l'app ; aucun test automatisé ne la lit. Des tests automatisés contrôlent que les commandes de déverrouillage ne prennent aucune identité venant des écrans et lisent à la place celle qui est stockée. D'autres tests contrôlent qu'aucune commande n'enregistre une identité envoyée par les écrans, que la création enregistre exactement l'identité créée par le cœur, et seulement après le contrôle des mots de récupération ou après que la personne a choisi de le passer, qu'une restauration par-dessus une autre identité stockée est refusée et n'ouvre rien, et que la création et la restauration refusent un nom que les règles de nom de l'app refusent (sans compter les espaces, tabulations et sauts de ligne aux deux extrémités : plus de 64 caractères, rien de visible, ou un caractère de contrôle ou de direction) avant qu'aucune clé ne soit créée ou qu'aucun mot de récupération ne soit utilisé. Des tests automatisés contrôlent que le chiffrement de fichiers est refusé dans le cœur de l'app tant qu'il est bloqué, quoi que les écrans envoient, que le texte n'est jamais bloqué, et que rien n'est jamais bloqué sur Mac et Windows. Sur iPhone et iPad, des tests contrôlent qu'un enregistrement contrôlé de l'App Store d'un premier téléchargement antérieur à la 3.0.0 compte comme l'achat. Des tests contrôlent aussi que le chiffrement de fichiers n'est bloqué de nouveau que sur une réponse claire de la boutique elle-même (sur Android, seulement lorsque Google Play répond et que l'achat ne figure pas dans la liste ; jamais en cas d'erreur, hors ligne ou de réponse peu claire), et qu'un achat n'est confirmé qu'une fois que Google Play le signale comme payé. D'autres tests contrôlent que l'achat enregistré et sa copie scellée sont toujours écrits ensemble. Une clé momentanément illisible ne bloque jamais rien. Si la clé manque ou si l'achat enregistré a été modifié en dehors de l'app, le chiffrement de fichiers attend la réponse de la boutique. D'autres tests contrôlent que chaque achat Android est contrôlé à l'aide de la signature de Google Play avant de compter ou d'être confirmé. Un achat qui échoue à ce contrôle n'active jamais le chiffrement de fichiers, et ne le désactive jamais non plus. Sur iPhone et iPad, le contrôle est celui de StoreKit lui-même ; les tests portent sur la façon dont le cœur de l'app applique sa réponse, pas sur le code Swift qui la lit. Chacun des autres principes est contrôlé dans la section qui le décrit.

</details>

---

## 2. Les clés issues des mots de récupération

**En bref.** L'identité d'une personne est un seul secret de 32 octets aléatoires. Les 24 mots de récupération sont ce même secret écrit en mots, donc ils rendent toutes les clés. La v3 ajoute deux nouvelles clés créées à partir du même secret, et crée désormais les deux clés classiques à partir de lui avec des étiquettes qui leur sont propres, au lieu d'utiliser le secret lui-même comme clé. Personne n'a besoin d'une nouvelle sauvegarde. Le nom public de l'identité (son DID) et son code de contact changent une fois, en v3.

### 2.1 La graine

Une identité est une graine de 32 octets tirée de la source aléatoire sécurisée du système d'exploitation au moment où l'identité est créée. Les 24 mots de récupération sont cette graine écrite avec la liste de mots anglaise BIP-39 (une liste standard publiée de 2 048 mots) : les mots codent la graine elle-même, avec la somme de contrôle de BIP-39, donc une restauration à partir des mots rend exactement les mêmes 32 octets.

La graine n'est jamais stockée en clair. Sur l'appareil, elle n'est gardée qu'à l'intérieur du blob d'identité, scellé sous le mot de passe de la personne (section 5). Tant que l'app est déverrouillée, elle est conservée dans une mémoire verrouillée et protégée (fournie par la bibliothèque libsodium) et elle est effacée quand l'app se verrouille.

### 2.2 Ce qui est créé à partir de la graine

<figure class="diagram">
<svg viewBox="0 0 810 515" role="img" aria-labelledby="keys-title">
<title id="keys-title">Chaque clé est créée à partir de la graine, et la graine, ce sont les 24 mots de récupération</title>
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
<text x="110" y="35" text-anchor="middle">24 mots de récupération</text>
<text x="122" y="80" font-size="12" fill="#64748b">BIP-39 : les mêmes 32 octets</text>
<text x="110" y="125" text-anchor="middle">Graine (32 octets)</text>
<text x="122" y="170" font-size="12" fill="#64748b">HKDF, étiquette : doughnut-forge v3 x25519 secret</text>
<text x="480" y="181">Paire de clés X25519 (changée en v3)</text>
<text x="122" y="214" font-size="12" fill="#64748b">HKDF, étiquette : doughnut-forge v3 ed25519 seed</text>
<text x="480" y="225">Clé de signature Ed25519 (changée en v3)</text>
<text x="122" y="258" font-size="12" fill="#64748b">HKDF, étiquette : doughnut-forge ml-kem-768 seed</text>
<text x="480" y="269">Paire de clés ML-KEM-768</text>
<text x="122" y="302" font-size="12" fill="#64748b">HKDF, étiquette : doughnut-forge v3 ml-kem-1024 seed</text>
<text x="480" y="313">Clés ML-KEM-1024 (nouvelles en v3)</text>
<text x="122" y="346" font-size="12" fill="#64748b">HKDF, étiquette : doughnut-forge v3 ml-dsa-87 seed</text>
<text x="480" y="357">Clés ML-DSA-87 (nouvelles en v3)</text>
<text x="122" y="390" font-size="12" fill="#64748b">HKDF, étiquette : doughnut-forge contact-store v1</text>
<text x="480" y="401">Clé du carnet de contacts</text>
<text x="122" y="434" font-size="12" fill="#64748b">HKDF, étiquette : doughnut-forge contact-store id v1</text>
<text x="480" y="445">Nom de fichier du carnet de contacts</text>
<text x="480" y="491">DID (le nom public de l&#39;identité)</text>
</g></svg>
</figure>

| Clé | Comment elle est créée | Depuis | Change en v3 ? |
|---|---|---|---|
| **Paire de clés X25519** | HKDF-SHA256 (sans sel, la graine, étiquette `doughnut-forge v3 x25519 secret`) vers 32 octets, utilisés comme secret X25519 (la bibliothèque X25519 le « clampe », comme le prévoit la RFC 7748). Avant la v3 : la graine elle-même était le secret X25519 | **v3** | Changée |
| **Clé de signature Ed25519** | HKDF-SHA256 (sans sel, la graine, étiquette `doughnut-forge v3 ed25519 seed`) vers 32 octets, utilisés comme clé secrète Ed25519 (RFC 8032). Avant la v3 : la graine elle-même était la clé secrète Ed25519 | **v3** | Changée |
| Paire de clés ML-KEM-768 | HKDF-SHA256 (sans sel, la graine, étiquette `doughnut-forge ml-kem-768 seed`) vers 64 octets, utilisés comme graine FIPS 203 (d, puis z) | première version | Non |
| DID | `did:forge:z` + base58 (alphabet Bitcoin) des 1 218 octets (0x12 0x01, clé publique X25519, clé publique ML-KEM-768) | première version | Même structure ; changé une fois en v3, car sa clé publique X25519 est la nouvelle |
| Clé du carnet de contacts | HKDF-SHA256 (sans sel, la graine, étiquette `doughnut-forge contact-store v1`) vers 32 octets | 0.4.x | Non |
| Nom de fichier du carnet de contacts | 8 octets de HKDF-SHA256 (sans sel, la graine, étiquette `doughnut-forge contact-store id v1`) | 0.4.x | Non |
| **Paire de clés ML-KEM-1024** | HKDF-SHA256 (sans sel, la graine, étiquette `doughnut-forge v3 ml-kem-1024 seed`) vers 64 octets, utilisés comme graine FIPS 203 (d, puis z) | **v3** | Nouvelle |
| **Paire de clés ML-DSA-87** | HKDF-SHA256 (sans sel, la graine, étiquette `doughnut-forge v3 ml-dsa-87 seed`) vers 32 octets, utilisés comme graine FIPS 204 (ξ) | **v3** | Nouvelle |

Un DID (identifiant décentralisé, decentralised identifier) est le nom public de l'identité : une chaîne que tout le monde peut détenir et qui nomme deux des clés publiques de la personne (X25519 et ML-KEM-768). Une paire de clés est une clé privée, gardée secrète, et sa clé publique, qui peut être partagée.

### 2.3 Ce que cela signifie

- **Ce qui reste.** La clé ML-KEM-768, la clé du carnet de contacts et le nom de fichier du carnet de contacts sont, octet pour octet, ceux que crée chaque version publiée qui les possède.
- **Aucune clé que la v3 publie ou utilise pour de nouveaux fichiers n'est la graine elle-même.** Avant la v3, la graine elle-même était le secret X25519 et la clé secrète Ed25519. En v3, chaque clé est créée à partir de la graine par HKDF, avec une étiquette qui lui est propre. La section 8 explique pourquoi (« Une faiblesse trouvée et corrigée avant la sortie »).
- **Personne ne fait de nouvelle sauvegarde.** Les nouvelles clés X25519, Ed25519, ML-KEM-1024 et ML-DSA-87 viennent de la même graine, avec des étiquettes qui leur sont propres, donc les mots de récupération que les gens ont déjà les restaurent.
- **Les nouvelles étiquettes sont utilisées une seule fois.** Chaque nouvelle étiquette apparaît exactement une fois dans l'app et diffère de toutes les autres étiquettes.
- **Fixé pour toujours.** Les quatre nouvelles étiquettes, la forme de graine ML-KEM de 64 octets et la forme de graine ML-DSA de 32 octets ne peuvent plus changer une fois la v3 publiée, car les changer changerait les clés de toutes les identités.
- **Les DID et les codes de contact changent une fois.** Un DID nomme toujours une clé publique X25519 et la clé publique ML-KEM-768 seulement, avec la même structure. En v3, sa clé publique X25519 est la nouvelle, créée par HKDF, et sa clé ML-KEM-768 ne change pas, donc le DID de chaque identité, et avec lui son code de contact, change une fois, en v3. Au premier déverrouillage en v3, l'identité stockée est réécrite pour nommer le nouveau DID (section 5.3). Les clés ML-KEM-1024 et ML-DSA-87 voyagent sur la carte de contact v2 (section 6), pas dans le DID.
- **Les anciens fichiers s'ouvrent toujours.** Les fichiers créés avant la v3 ont été scellés vers l'ancienne clé X25519. L'app crée toujours l'ancienne clé à partir de la graine (la graine elle-même, utilisée comme secret X25519), uniquement en mémoire, pour ouvrir les fichiers scellés vers elle (les fichiers créés avant la v3, et les nouveaux fichiers venant de personnes qui ont encore l'ancienne carte) et pour reconnaître l'ancien DID, puis l'abandonne. Elle n'est jamais publiée : elle n'est jamais mise dans un DID, une carte de contact, un code de contact ou un fichier, et l'app refuse de créer une carte ou un code de contact pour l'ancien DID.
- **La limite.** Un DID ou une carte partagés avant la v3 ne peuvent pas être rappelés. Pour une identité dont l'ancien DID a été partagé, la correction ne supprime pas la faiblesse ; seuls de nouveaux mots de récupération (une nouvelle identité) le font (section 8).

<details class="checked">
<summary>Comment cela est contrôlé</summary>

Des identités de test créées par des versions antérieures sont gardées sous forme de fichiers figés, et des tests automatisés contrôlent que chaque clé qui n'a pas changé est toujours exactement la même et que l'ancien DID est toujours reconnu comme celui de l'identité. Les nouvelles clés publiques X25519 et Ed25519 et le nouveau DID sont comparés à des valeurs calculées séparément, par un générateur qui exécute HKDF lui-même plutôt que par le code de l'app. D'autres tests contrôlent qu'aucune valeur publiée (le DID, la carte v2, les clés que couvre le code de contact, un paquet) ne partage une suite de 8 octets avec la graine, les nouveaux secrets ou les anciennes clés publiques ; que le code de l'app n'utilise la graine directement comme clé que dans un seul module, celui qui ouvre et reconnaît ce qui a été créé avant la v3 ; et ils simulent l'attaque décrite à la section 8 : à partir d'un ancien DID, les graines candidates trouvent la vraie graine, et à partir d'un nouveau DID, aucune ne la trouve. Les deux nouvelles clés post-quantiques sont épinglées à des valeurs attendues fixes. Une seconde implémentation indépendante de ML-KEM et ML-DSA (utilisée uniquement pour les tests, jamais dans l'app) crée de son côté les nouvelles clés à partir des mêmes graines, et doit obtenir des clés identiques. Un test lit aussi le code de l'app pour contrôler que chaque nouvelle étiquette est utilisée exactement une fois et diffère de toutes les autres étiquettes.

</details>

---

## 3. Les algorithmes, et pourquoi chacun a été choisi

**En bref.** Les fichiers sont verrouillés avec AES-256, l'algorithme de chiffrement moderne le plus utilisé. La clé de chaque fichier est protégée deux fois, une fois avec une méthode éprouvée depuis longtemps et une fois avec une méthode plus récente conçue pour résister aux futurs ordinateurs quantiques, et chaque fichier est signé de ces deux mêmes façons. Les mots de passe sont étirés par une fonction qui fait coûter du temps et de la mémoire à chaque tentative. Les noms exacts figurent dans le tableau ci-dessous.

| Tâche | Algorithme | Paramètres |
|---|---|---|
| Chiffrer le contenu, les métadonnées, les emplacements de clé, le bloc de fin et l'identité | AES-256-GCM | clé de 256 bits, nonce de 96 bits, tag de 128 bits |
| Échange de clés vers un destinataire | X25519 + ML-KEM-1024 (ML-KEM-768 pour les contacts connus par une ancienne carte) | ML-KEM-1024 : catégorie 5 du NIST (ML-KEM-768 : catégorie 3) ; X25519 environ 128 bits en classique |
| Signatures des fichiers et des cartes | Ed25519 + ML-DSA-87, les deux exigées | catégorie 5 du NIST pour ML-DSA-87 |
| Du mot de passe à la clé | Argon2id | 256 MiB, 3 passes, 1 voie (nouvelles identités, et chaque identité après son premier déverrouillage en 3.0.0) |
| Dérivation et étiquetage des clés | HKDF-SHA256 | RFC 5869 |
| Hachages | SHA-512 (hachage de l'en-tête, transcription du contenu), SHA-256 (dans HKDF, la liaison des emplacements, les codes de contact) | |

Les catégories de sécurité du NIST vont de 1 à 5 ; la catégorie 5 est la plus élevée, comparable en force à AES-256.

### 3.1 AES-256-GCM

AES-GCM est l'algorithme de chiffrement de son genre le plus largement implémenté, rapide sur toutes les plateformes où l'app fonctionne, et il contrôle sa propre sortie : chaque message chiffré porte une étiquette d'authentification (tag) de 16 octets, et toute modification des octets chiffrés ou des données supplémentaires qui leur sont liées (les données associées) fait échouer le déchiffrement. La clé de 256 bits laisse une large marge, y compris face à un ordinateur quantique exécutant la recherche de Grover, la meilleure attaque quantique connue contre les algorithmes de chiffrement comme AES.

AES-GCM a deux points faibles connus, et la v3 ferme les deux par conception :

- **Un nonce répété est fatal.** Un nonce est un « nombre utilisé une seule fois » : une valeur qui ne doit jamais se répéter sous la même clé. En v3, chaque clé qui utilise un nonce fixe chiffre exactement un message (chaque emplacement de clé, les métadonnées et le bloc de fin) ; le blob d'identité utilise un nouveau nonce aléatoire et un nouveau sel à chaque enveloppement ; le carnet de contacts utilise un nouveau nonce aléatoire de 96 bits à chaque enregistrement sous une seule clé de longue durée, où le risque de répétition est négligeable au vu du nombre d'enregistrements qu'une personne effectue ; et la clé des fragments utilise un compteur de 64 bits qui refuse de revenir à zéro (section 4.6).
- **AES-GCM ne s'engage pas sur sa clé.** Un même texte chiffré peut être construit pour se déchiffrer sous deux clés différentes. La v3 stocke un engagement sur la clé du fichier dans l'en-tête, dans la partie signée, et le lecteur le contrôle avant de faire confiance à quoi que ce soit de déchiffré (section 4.5).

### 3.2 X25519 + ML-KEM-1024 (et ML-KEM-768)

La copie de la clé du fichier destinée à chaque destinataire est protégée par deux échanges de clés à la fois : X25519 (Diffie-Hellman sur courbe elliptique, bien étudié et largement déployé) et ML-KEM (le mécanisme d'encapsulation de clé fondé sur les réseaux euclidiens que le NIST a normalisé dans FIPS 203). Les deux secrets partagés sont combinés de façon que le résultat soit conçu pour rester secret tant que l'un des deux reste sûr (section 4.4). X25519 protège contre une faille découverte plus tard dans un jeune algorithme post-quantique ; ML-KEM protège contre un futur ordinateur quantique capable de casser X25519. Depuis la v3, cela tient parce que casser la clé X25519 d'une identité ne donne que cette clé, qui est créée à partir de la graine par HKDF, et non la graine elle-même. Cela ne tient pas pour une identité dont le DID d'avant la v3 a été partagé, ni pour les fichiers engine 1 dont l'en-tête nomme cet ancien DID : là, un ordinateur quantique pourrait retrouver la graine, et avec elle les clés ML-KEM (section 8, « Une faiblesse trouvée et corrigée avant la sortie »).

La v3 utilise **ML-KEM-1024** (catégorie de sécurité 5 du NIST, le jeu désigné par la suite CNSA 2.0 de la NSA américaine) pour chaque identité. **ML-KEM-768** (catégorie 3) reste utilisé dans un seul cas : l'envoi à un contact que l'app ne connaît que par une ancienne carte (v1), dont elle n'a pas la clé ML-KEM-1024. La clé ML-KEM-768 de ce contact vient de son DID. Quand ce contact partage une carte v2, « Mettre à jour la carte de contact » remplace l'ancien contact par cette carte, en gardant le nom du contact, et les fichiers envoyés à ce contact utilisent alors ML-KEM-1024. Si la carte est plutôt ajoutée avec « Ajouter un contact » comme contact séparé, l'ancien contact reste, marqué « Ancienne carte : demandez-en une nouvelle », et les fichiers qui lui sont envoyés utilisent toujours ce type d'emplacement jusqu'à ce qu'il soit supprimé. Un emplacement de ce type a une limite qui lui est propre : il est scellé vers la clé X25519 figurant dans l'ancien DID du contact, qui est la graine de ce contact utilisée directement (section 8, « Une faiblesse trouvée et corrigée avant la sortie »). Un ordinateur quantique assez puissant, ou une attaque classique contre Curve25519, pourrait retrouver la graine de ce contact à partir de l'ancien DID et ouvrir l'emplacement : pour cet emplacement, l'hybride n'offre donc aucune protection contre un tel attaquant, même quand l'expéditeur utilise la v3. Mettre à jour le contact avec sa nouvelle carte ne supprime pas ce risque : son ancien DID figurait sur l'ancienne carte, donc sa graine, et avec elle ses nouvelles clés, reste exposée. Seul le contact, en créant une nouvelle identité (de nouveaux mots de récupération) et en partageant sa carte, le supprime pour les fichiers suivants.

### 3.3 Ed25519 + ML-DSA-87

Chaque fichier v3 et chaque carte de contact v2 porte deux signatures sur le même message : Ed25519 (RFC 8032) et ML-DSA-87 (FIPS 204, catégorie 5 du NIST, le jeu de CNSA 2.0). ML-DSA-87 est utilisé en ML-DSA pur (l'interface externe de FIPS 204 avec une chaîne de contexte), pas en HashML-DSA. Les deux doivent être valides ; si l'une échoue, le fichier ou la carte est refusé. Un faussaire doit donc casser à la fois un schéma classique et un schéma post-quantique, avec la même limite : pour une identité dont le DID d'avant la v3 a été partagé, un ordinateur quantique qui retrouve la graine possède aussi les deux clés de signature (section 8).

- Les signatures Ed25519 sont contrôlées en mode strict, qui refuse les signatures écrites sous une forme non standard et les clés publiques de petit ordre (des clés faibles qui peuvent faire passer une signature pour plus d'un message).
- ML-DSA-87 signe et contrôle avec une chaîne de contexte propre à chaque usage (`doughnut-forge v3 package`, `doughnut-forge card v2`), donc une signature faite pour un usage ne peut pas être réutilisée pour un autre.

### 3.4 Signature ML-DSA « hedged »

ML-DSA peut signer de façon déterministe, ou en mode « hedged », en mêlant 32 octets aléatoires nouveaux à chaque signature. La v3 signe toujours en mode hedged, avec des octets aléatoires tirés de la source d'aléa unique de l'app (section 10), jamais du générateur propre à une bibliothèque. La signature hedged est le comportement par défaut de FIPS 204 et rend plus difficiles les attaques par injection de fautes et par canal auxiliaire contre la signature. La signature Ed25519 est déterministe, comme la définit la RFC 8032.

### 3.5 Argon2id

Le mot de passe qui protège l'identité est étiré avec Argon2id (RFC 9106), la variante recommandée d'Argon2, la fonction à mémoire coûteuse qui a remporté la Password Hashing Competition. « À mémoire coûteuse » veut dire que chaque tentative de mot de passe demande un grand bloc de mémoire, ce qui limite l'avance que du matériel spécialisé peut prendre pour deviner. Les nouvelles identités, et chaque identité après son premier déverrouillage en 3.0.0, utilisent **256 MiB de mémoire, 3 passes et 1 voie**, avec un nouveau sel de 16 octets (une valeur aléatoire qui rend différente la clé de chaque identité stockée, même pour le même mot de passe) et une sortie de 32 octets (section 5). Ce réglage a été choisi pour la force plutôt que pour la vitesse, et mesuré sur le Mac, l'émulateur Android, un Pixel 6a et l'iOS Simulator (section 9.6).

### 3.6 SHA-256, SHA-512 et HKDF

Une fonction de hachage transforme n'importe quelle entrée en une empreinte courte, de longueur fixe ; changer un seul octet de l'entrée change complètement l'empreinte.

- **HKDF-SHA256** transforme un secret en plusieurs clés indépendantes, chacune liée à sa propre étiquette. La v3 l'utilise pour les nouvelles clés d'identité, les sous-clés du fichier, l'engagement et la clé d'enveloppement de chaque emplacement.
- **SHA-512** hache tout l'en-tête (`H_hdr`) et le flux des fragments chiffrés (la transcription `T`), que couvrent les signatures. Sa sortie de 64 octets donne une large marge contre les collisions.
- **SHA-256** hache la clé publique ML-KEM du destinataire et le texte chiffré dans la liaison de l'emplacement, et crée les codes de contact.

### 3.7 Une remarque sur les bibliothèques

Le code post-quantique vient des bibliothèques RustCrypto `ml-kem` et `ml-dsa`. Les deux sont jeunes : aucune n'a atteint la version 1.0 (`ml-kem` 0.3.x, `ml-dsa` 0.1.x). C'est pourquoi les deux sont contrôlées avec les données de test du NIST lui-même et comparées à une seconde implémentation indépendante (libcrux) sur chaque plateforme de test (section 11). libcrux n'est utilisée que dans les tests et n'est jamais livrée dans l'app.

<details class="checked">
<summary>Comment cela est contrôlé</summary>

ML-KEM-768, ML-KEM-1024 et ML-DSA-87 sont contrôlés avec les données de test publiées par le NIST : la génération de clés, l'encapsulation et la décapsulation, la signature et le contrôle des signatures doivent tous donner exactement les réponses du NIST. Ils sont aussi comparés à libcrux, une seconde implémentation indépendante : pour 3 graines fixes et 200 nouvelles graines aléatoires, les deux doivent donner des clés, des textes chiffrés, des secrets partagés et des signatures identiques, et chacune doit accepter la sortie de l'autre. Des tests automatisés contrôlent qu'une signature Ed25519 faite avec une clé publique faible (de petit ordre), qu'un contrôle simple accepterait pour n'importe quel message, est refusée, qu'une signature ML-DSA-87 faite sans sa chaîne de contexte est refusée, et que deux signatures du même message diffèrent (parce que la signature est hedged) tout en étant valides toutes les deux.

</details>

---

## 4. Le format de fichier v3

**En bref.** Un fichier v3 a quatre parties : une courte ouverture, un en-tête qui contient les copies verrouillées de la clé du fichier, le contenu chiffré en morceaux, et un bloc de clôture avec les signatures. Chaque partie est liée à toutes les autres, donc un morceau ne peut pas être modifié, déplacé, supprimé ou emprunté à un autre fichier sans que le fichier soit refusé. L'en-tête est complété (bourrage) pour ne montrer qu'une fourchette approximative du nombre de personnes à qui le fichier est destiné et de la longueur de son nom. Une exception : le nombre de destinataires connus seulement par une ancienne carte se voit exactement (section 4.3).

Un fichier v3 (appelé paquet ci-dessous) est un fichier ou, pour une note, les mêmes octets sous forme de texte : du Base64 standard avec bourrage (RFC 4648), sur sa propre ligne entre `-----BEGIN FORGE ENCLAVE-----` et `-----END FORGE ENCLAVE-----`. La charge utile à l'intérieur est constituée des octets bruts du fichier, d'un dossier empaqueté dans une archive tar, ou du texte UTF-8 d'une note (section 4.6). Il garde le nombre magique `VLT2` (les quatre octets qui marquent le type de fichier) et l'extension `.vlt2`, donc les associations de fichiers sur chaque plateforme restent les mêmes, et il indique « engine 3 » dans son préambule.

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

Les entiers sont en little-endian sauf mention BE (big-endian). `||` signifie concaténé.

### 4.1 Partie A : préambule (12 octets)

| Décalage | Taille | Champ | Valeur |
|---|---|---|---|
| 0 | 4 | magic | `VLT2` |
| 4 | 2 | engine | 3 |
| 6 | 2 | suite | 1 |
| 8 | 4 | header_len | longueur de la partie B, au plus 10 MiB |

**La suite 1** comprend : des emplacements de clé X25519 + ML-KEM-1024 (kind 2) ou X25519 + ML-KEM-768 (kind 1), AES-256-GCM, HKDF-SHA256, un hachage d'en-tête et une transcription SHA-512, et des signatures Ed25519 + ML-DSA-87. Le lecteur n'accepte que les suites qu'il connaît (aujourd'hui, la suite 1) et signale toute autre suite comme « Créé avec une version plus récente », avant d'essayer la moindre clé. Une suite ultérieure (par exemple un échange de clés de secours) peut être ajoutée sans nouvelle version d'engine.

### 4.2 Partie B : en-tête

| Taille | Champ | Remarques |
|---|---|---|
| 32 | file_salt | nouveau, aléatoire ; le sel de chaque HKDF ci-dessous |
| 2 | slot_count | un nombre arrondi (section 4.3), de 4 à 1 024 |
| slot_count × 1 169 ou 1 649 | slots | mélangés ; voir 4.4 |
| 32 | commitment | HKDF(clé du paquet, file_salt, `doughnut-forge v3 commit`) |
| 4 | meta_len | longueur de meta_ct (métadonnées avec bourrage + tag de 16 octets) |
| meta_len | meta_ct | AES-256-GCM(K_meta, nonce de 12 octets à zéro, métadonnées avec bourrage) : texte chiffré \|\| tag de 16 octets |

Les métadonnées sont scellées avec, comme données associées, l'ensemble de la partie A et la partie B jusqu'à l'engagement inclus, donc un sel, un emplacement, un nombre ou un engagement modifié les empêche de s'ouvrir.

Les métadonnées elles-mêmes sont un petit objet JSON en UTF-8 avec ces champs :

| Champ | Valeur |
|---|---|
| `real_name` | le nom d'origine (chaîne) |
| `original_extension` | son extension (chaîne), ou `null` |
| `mime_type` | un type de média fixe (chaîne) : `application/octet-stream` pour un fichier, `application/x-tar` pour un dossier, `text/plain` pour une note |
| `lucide_icon` | un nom d'icône (chaîne) |
| `payload_type` | `"text"` (note), `"file"` ou `"directory"` (dossier) |

Le lecteur exige ces champs (`original_extension` peut valoir `null` ou être omis) et ignore tous les autres ; l'ordre des clés et les espaces n'ont pas d'importance. Aucun identifiant n'est stocké : l'identifiant de progression que l'app utilise pendant le travail est une valeur aléatoire distincte, gardée uniquement en mémoire.

### 4.3 Bourrage : nombre d'emplacements et métadonnées

Sans bourrage, l'en-tête montrerait combien de personnes peuvent ouvrir un paquet et à peu près la longueur du nom du fichier. La v3 cache les deux derrière des paliers fixes.

**Nombre d'emplacements.** Le nombre d'emplacements est arrondi vers le haut à 4, 8, 16, 32 ou 64, puis au multiple de 64 suivant, au plus 1 024. Les emplacements en plus sont factices : des emplacements kind 2 scellés par le même code vers une paire de clés ML-KEM-1024 et X25519 jetable, créée à partir d'aléa nouveau, chacun enveloppant 32 octets aléatoires. Ils ont la même taille que les vrais emplacements kind 2 et sont conçus pour leur ressembler. L'écrivain mélange ensuite les emplacements, vrais et factices, avec un mélange de Fisher-Yates qui rejette les tirages qui le biaiseraient, si bien que chaque ordre est également probable et que la position d'un emplacement ne révèle rien. Le lecteur essaie les emplacements dans l'ordre jusqu'à ce que l'un s'ouvre ; un emplacement factice ne s'ouvre jamais. Le lecteur refuse un nombre d'emplacements qui ne fait pas partie des nombres arrondis.

**Métadonnées.** Le JSON des métadonnées est suivi d'un octet 0x80 et d'octets à zéro, jusqu'à la plus petite des tailles 512, 1 024, 2 048, ... octets qui convient (au plus 8 MiB). Le lecteur refuse tout autre bourrage.

Ce que le bourrage ne cache pas : l'octet du kind de l'emplacement est en clair, et les emplacements factices sont toujours kind 2, donc le nombre d'emplacements kind 1 montre exactement combien de destinataires ne sont connus que par une ancienne carte (pas lesquels). Voir la section 8.3.

### 4.4 Emplacements de clé

Chaque destinataire, et l'expéditeur, reçoit un emplacement qui contient la clé du paquet (aussi appelée DEK, la clé de chiffrement des données, data encryption key : 32 octets aléatoires) enveloppée pour lui. Une personne listée deux fois reçoit un seul emplacement.

| Taille | Champ |
|---|---|
| 1 | kind : 1 = X25519 + ML-KEM-768 ; 2 = X25519 + ML-KEM-1024 |
| 32 | clé publique X25519 éphémère (nouvelle pour chaque emplacement) |
| 1 088 (kind 1) ou 1 568 (kind 2) | texte chiffré ML-KEM |
| 48 | clé du paquet enveloppée : 32 octets + tag de 16 octets |

Un emplacement fait 1 169 octets (kind 1) ou 1 649 octets (kind 2). L'emplacement de l'expéditeur lui-même est toujours kind 2. Le kind 1 n'est utilisé que pour un contact que l'app ne connaît que par une ancienne carte (v1), et il est scellé vers les clés X25519 et ML-KEM-768 figurant dans l'ancien DID de ce contact ; face à un ordinateur quantique, ou à une attaque classique contre Curve25519, menés par quelqu'un qui a cet ancien DID, il n'offre aucune protection (section 3.2). « Éphémère » veut dire créé spécialement pour cet usage unique, puis jeté.

**Le combineur.** Pour chaque emplacement :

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

`kind` est un seul octet, à la fois dans l'info et dans l'AAD. `"VLT2" || engine || suite` dans l'AAD sont les 8 mêmes octets qui ouvrent le préambule (section 4.1).

- La conception s'inspire de X-Wing et du combineur hybride générique de l'IETF, sans être ni l'un ni l'autre (son propre combineur est HKDF-SHA256, donc leurs preuves ne s'appliquent pas directement) : la clé d'enveloppement dépend des deux secrets partagés et elle est liée aux deux clés publiques X25519, à la clé publique ML-KEM et à son texte chiffré, si bien qu'elle est conçue pour rester secrète si X25519 ou ML-KEM reste sûr.
- Un résultat X25519 entièrement à zéro (de petit ordre) est refusé, au scellement comme à l'ouverture.
- La clé publique ML-KEM du destinataire doit passer le contrôle des entrées de FIPS 203 avant que quoi que ce soit soit scellé vers elle.
- Un nonce fixe à zéro est sûr ici, car chaque clé d'enveloppement chiffre exactement un message.
- Le sel du fichier, dans HKDF et dans les données associées, lie l'emplacement à ce paquet : un emplacement copié dans un autre paquet ne s'ouvre pas.

### 4.5 Clés du paquet et engagement de clé

La clé du paquet elle-même ne chiffre jamais rien. Quatre valeurs sont créées à partir d'elle, chacune avec HKDF-SHA256 (sel = file_salt, entrée = la clé du paquet) et sa propre étiquette :

| Étiquette | Taille | Usage |
|---|---|---|
| `doughnut-forge v3 commit` | 32 | l'engagement de clé, stocké dans l'en-tête |
| `doughnut-forge v3 meta` | 32 | K_meta : scelle les métadonnées (un message, nonce à zéro) |
| `doughnut-forge v3 chunk` | 32 | K_chunk : scelle chaque fragment (nonces à compteur) |
| `doughnut-forge v3 trailer` | 32 | K_trailer : scelle le bloc du signataire (un message, nonce à zéro) |

**Pourquoi un engagement.** Sans lui, un expéditeur pourrait construire un paquet dont les emplacements donnent des clés de paquet différentes à des destinataires différents, de sorte que chacun voie un contenu différent sous les mêmes signatures. Le lecteur compare l'engagement stocké à celui qu'il calcule à partir de la clé qu'il a ouverte, en temps constant (en prenant le même temps quels que soient les octets, pour que la durée ne révèle rien), avant d'ouvrir quoi que ce soit d'autre ; une différence fait refuser le paquet. L'engagement se trouve dans l'en-tête haché et signé.

En dehors des copies verrouillées de la clé de paquet dans les emplacements de clé, l'engagement est la seule valeur de l'en-tête calculée directement à partir de la clé de paquet. Il peut être stocké sans risque : HKDF est à sens unique, son étiquette le sépare de toute clé créée à partir de la même clé de paquet, et la clé de paquet est nouvelle pour chaque paquet. Un test contrôle que les octets stockés ne partagent aucune suite de 8 octets avec la clé du paquet ou l'une des trois sous-clés créées à partir d'elle (section 11.6).

### 4.6 Partie C : fragments

La charge utile est constituée des octets bruts d'un fichier ; d'un dossier empaqueté dans une archive tar (format GNU) avec, pour chaque fichier, son chemin relatif, sa taille, sa date de dernière modification et ses permissions, et sur Mac, iPhone, iPad et Android ses identifiants numériques d'utilisateur et de groupe (zéro sur Windows) ; ou du texte UTF-8 d'une note. Elle est compressée avec Zstandard (le lecteur accepte tout flux Zstandard valide ; l'écrivain utilise le niveau −3, en multithread), puis découpée en fragments d'au plus 1 MiB. La compression vient avant le chiffrement, car les données chiffrées semblent aléatoires et ne peuvent plus être compressées ensuite ; ce que cela signifie pour la taille que voit un observateur figure dans l'avertissement sur les métadonnées, à la section 8.2.

| Taille | Champ |
|---|---|
| 1 | drapeau : 0x01 = d'autres suivent, 0x02 = final |
| 4 | len : longueur du texte chiffré, au plus 1 MiB |
| len | texte chiffré |
| 16 | tag GCM |

```
H_hdr   = SHA-512(Part A || Part B)
nonce_i = 4 zero bytes || i (u64 BE)
AAD_i   = H_hdr || i (u64 BE) || flag || len (u32, as on the wire)
T       = SHA-512 over every chunk's bytes (flag || len || ciphertext || tag), in order
```

`i` compte à partir de 0. `chunk_count` (section 4.7) est le nombre de fragments, le dernier compris. L'écrivain remplit chaque fragment sauf le dernier avec exactement 1 MiB de données compressées ; le dernier contient le reste et peut être vide (quand les données compressées font exactement un multiple de 1 MiB). Le lecteur accepte toute longueur jusqu'à 1 MiB.

- L'indice du fragment, le drapeau final et la longueur sont tous inclus dans le contrôle de chaque fragment, et chaque fragment est lié à l'en-tête exact. Un fragment réordonné, un fragment marqué à tort comme final, une longueur modifiée ou un fragment déplacé depuis un autre paquet ne s'ouvre pas.
- L'indice est un compteur de 64 bits avec un incrément contrôlé : il refuse de revenir à zéro au lieu de réutiliser un nonce.
- Le dernier fragment porte toujours le drapeau final (il peut être vide). Le lecteur refuse toute autre valeur de drapeau, un fragment après le fragment final, une longueur supérieure à 1 MiB (avant de la lire) et un paquet qui se termine avant son fragment final. Un paquet coupé à n'importe quelle limite de fragment est donc refusé.

### 4.7 Partie D : bloc de fin et signatures (7 331 octets)

```
M        = "doughnut-forge v3 package" || 0x00 || H_hdr || T || chunk_count (u64 BE)
ed_sig   = Ed25519.Sign(sender's Ed25519 key, M)
dsa_sig  = ML-DSA-87.Sign(sender's ML-DSA-87 key, M, context "doughnut-forge v3 package", hedged)
block    = Ed25519 public key (32) || ML-DSA-87 public key (2,592)
           || ed_sig (64) || dsa_sig (4,627)                                  = 7,315 bytes
trailer  = AES-256-GCM(K_trailer, 12 zero bytes, block,
                       AAD = H_hdr || T || chunk_count (u64 BE))              = 7,331 bytes
```

- **Les signatures couvrent le contenu.** M inclut le hachage de l'en-tête (donc chaque emplacement, l'engagement et les métadonnées scellées), la transcription de chaque fragment et le nombre de fragments. Chaque destinataire connaît la clé du paquet, donc un destinataire pourrait reconstruire les fragments ; mais sans les clés privées de l'expéditeur, il ne peut pas produire de signatures valides. (Dans l'engine 2, la signature ne couvrait que l'en-tête.)
- **Les deux signatures doivent être valides.** Ed25519 est contrôlée en mode strict ; ML-DSA-87 avec son contexte.
- **Seuls les destinataires voient qui a signé.** Le bloc du signataire est scellé avec une clé créée à partir de la clé du paquet, donc les clés publiques de l'expéditeur sont cachées à quiconque ne peut pas ouvrir le paquet.
- **Rien ne peut suivre le bloc de fin.** Tout octet après lui fait refuser le paquet.

### 4.8 L'ordre des contrôles du lecteur

<figure class="diagram">
<svg viewBox="0 0 900 586" role="img" aria-labelledby="reader-title">
<title id="reader-title">L&#39;ordre dans lequel l&#39;app contrôle un fichier v3 avant d&#39;en garder quoi que ce soit</title>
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
<text x="200" y="37">1. Lire le nombre magique et l&#39;engine</text>
<text x="200" y="95">2. Suite connue ? En-tête d&#39;au plus 10 MiB ?</text>
<text x="200" y="145">3. Découper l&#39;en-tête exactement : nombre d&#39;emplacements arrondi,</text>
<text x="200" y="161">longueurs exactes, fin des métadonnées à header_len</text>
<text x="200" y="211">4. Essayer les emplacements avec l&#39;identité jusqu&#39;à ouverture</text>
<text x="200" y="269">5. Contrôler l&#39;engagement de clé, en temps constant</text>
<text x="200" y="327">6. Créer les sous-clés, ouvrir les métadonnées, contrôler le bourrage</text>
<text x="200" y="385">7. Ouvrir chaque fragment dans une sortie temporaire, pas encore nommée</text>
<text x="200" y="435">8. Exiger le fragment final, le bloc de fin de 7 331 octets,</text>
<text x="200" y="451">puis la fin du fichier</text>
<text x="200" y="501">9. Ouvrir le bloc de fin ; les deux signatures doivent être valides</text>
<text x="200" y="559">10. Alors seulement : nom de la sortie, puis affichage de l&#39;expéditeur</text>
<text x="10" y="62" font-size="12" fill="#64748b">suite inconnue</text>
<text x="20" y="87">Créé avec une</text>
<text x="20" y="103">version plus récente</text>
<text x="10" y="178" font-size="12" fill="#64748b">rien ne s&#39;ouvre</text>
<text x="20" y="203">Impossible</text>
<text x="20" y="219">d&#39;ouvrir ce fichier</text>
<text x="720" y="270" font-size="12" fill="#64748b">tout échec</text>
<text x="730" y="302">Refusé : sortie</text>
<text x="730" y="320">temporaire effacée,</text>
<text x="730" y="338">rien n&#39;est gardé</text>
</g></svg>
</figure>

1. Lire le nombre magique et l'engine ; confier l'engine 3 au lecteur v3.
2. Contrôler que la suite est connue (sinon « Créé avec une version plus récente ») et que header_len fait au plus 10 MiB.
3. Lire tout l'en-tête et le découper exactement : le nombre d'emplacements doit être un nombre arrondi ; le kind de chaque emplacement doit être 1 ou 2 et sa longueur exacte ; les métadonnées scellées doivent se terminer exactement à header_len.
4. Essayer les emplacements dans l'ordre avec l'identité de la personne, d'abord avec sa clé X25519 v3, puis avec sa clé d'avant la v3 (en mémoire uniquement), en s'arrêtant au premier qui s'ouvre. Cet emplacement donne la clé du paquet ; si aucun ne s'ouvre, le paquet est refusé (« Impossible d'ouvrir ce fichier »).
5. Contrôler l'engagement de clé, en temps constant. Une différence fait refuser le paquet.
6. Créer les sous-clés. Ouvrir les métadonnées avec leurs données associées ; contrôler exactement leur bourrage.
7. Lire les fragments en flux, en contrôlant le drapeau, la longueur et le tag de chacun, vers un fichier ou un dossier **temporaire** nommé `.forge-partial-…` dans le dossier de destination sur Mac et Windows (caché sur Mac par son point initial ; visible dans l'Explorateur Windows pendant l'ouverture), ou dans le dossier privé de l'app sur iPhone, iPad et Android, que l'app ne montre pas et ne nomme pas. Une note est ouverte en mémoire à la place.
8. Après la charge utile, lire et contrôler les fragments restants ; exiger le fragment final ; lire le bloc de fin de 7 331 octets ; exiger la fin du fichier.
9. Ouvrir le bloc de fin et contrôler les deux signatures.
10. Seulement alors, donner son nom à la sortie (ou renvoyer le texte de la note), puis décider comment montrer l'expéditeur (section 7).

Tout échec, à n'importe quelle étape, supprime la sortie temporaire ; rien n'est gardé. Une exception, choisie volontairement : un dossier dont la personne arrête l'ouverture en cours de route (section 7.4). Quitter normalement l'app sur Mac ou Windows pendant l'ouverture d'un fichier supprime aussi la sortie temporaire. Sur iPhone, iPad et Android, fermer l'app depuis le sélecteur d'apps, ou l'arrêt de l'app par le système en arrière-plan, la termine immédiatement ; la sortie temporaire reste alors dans le dossier privé de l'app jusqu'au prochain démarrage de l'app, où ce dossier est vidé.

Sur Mac et Windows, si l'app elle-même est arrêtée pendant une ouverture (un plantage ou un arrêt forcé), un fichier ou un dossier temporaire nommé `.forge-partial-…` (caché sur Mac, visible sur Windows) peut rester dans le dossier de destination ; il contient la partie déjà déchiffrée, avant le contrôle des signatures. Avant de créer la sortie temporaire, l'app enregistre une petite fiche à son sujet dans le dossier de données de l'app : le dossier de destination, le nom temporaire, s'il s'agit d'un fichier ou d'un dossier et, sur Mac, l'accès que le système a accordé à ce dossier. La fiche ne contient aucun secret, ni le nom de ce qui est ouvert ; si elle ne peut pas être enregistrée, rien n'est ouvert. Quand la tâche se termine, de quelque façon que ce soit, ou quand l'app quitte normalement, la fiche disparaît avec la sortie temporaire. Au démarrage suivant, l'app, en arrière-plan et sans avoir besoin que l'identité soit déverrouillée, supprime chaque sortie temporaire enregistrée par une exécution précédente qui s'est terminée, puis sa fiche ; les nouvelles tâches n'enregistrent que dans le dossier de leur propre exécution, donc ce nettoyage ne les touche jamais. Elle ne supprime que ce qu'une fiche nomme, à l'intérieur du dossier enregistré, jamais en suivant un lien ; un élément `.forge-partial-…` sans fiche (par exemple laissé par une ancienne version) n'est pas touché. Si le dossier ne peut pas être atteint (un disque retiré, un accès refusé) ou si l'élément ne peut pas être supprimé, la fiche est gardée et l'opération est retentée à chaque démarrage, et sur Mac et Windows la personne est informée du dossier où se trouve l'élément, après un déverrouillage une fois le nettoyage de démarrage terminé, à chaque démarrage jusqu'à ce qu'il ait disparu ; ce message ne peut pas être désactivé. Le chiffrement enregistre sa sortie temporaire de la même façon ; cette sortie ne contient que des octets chiffrés, donc elle est supprimée, ou l'opération est retentée au démarrage suivant, sans message, et elle n'est jamais montrée. Sur iPhone, iPad et Android, la sortie temporaire se trouve dans le dossier privé de l'app, que l'app vide à chaque démarrage.

Un paquet peut se décompresser en bien plus que sa propre taille, donc l'ouverture surveille l'appareil lui-même, pas le paquet. Pendant qu'elle écrit un fichier, et avant chaque fichier d'un dossier (compté à sa taille complète, au moins un bloc de disque), l'app contrôle l'espace libre là où elle écrit ; elle s'arrête avec « Espace insuffisant » avant qu'il ne reste moins de 500 MiB ou de 5 % du volume, selon la plus petite des deux valeurs, et supprime tout ce qu'elle a écrit pour ce paquet. Une note est ouverte en mémoire : au nouveau format, son bloc de fin et ses deux signatures sont contrôlés avant qu'aucune partie n'en soit décompressée, et quel que soit le format, l'app contrôle la mémoire libre à mesure que la note décompressée grandit et s'arrête avec « Mémoire insuffisante » avant que la note, et la copie affichée à l'écran, ne laissent moins de 256 MiB (sur iPhone et iPad, la mémoire qu'iOS accorde à l'app) ; la mémoire à partir de laquelle la note a grandi est effacée. L'espace libre est relu après au plus 64 MiB écrits, donc la marge tient à cette quantité près environ, et elle ne couvre pas une autre app qui remplirait le disque au même moment ; sur un appareil qui ne peut pas indiquer son espace libre ou sa mémoire, rien n'est refusé. Ces marges sont les mêmes pour tous les paquets et ne dépendent que de l'appareil : il n'y a aucune limite à la taille d'un fichier, d'un dossier ou d'une note, et un élément de n'importe quelle taille s'ouvre sur un appareil qui a la place nécessaire.

<details class="checked">
<summary>Comment cela est contrôlé</summary>

Des tests automatisés contrôlent la structure d'un paquet octet par octet par rapport à cette description, et contrôlent les règles de bourrage, les emplacements factices et le mélange (sur 60 000 mélanges de trois éléments, chacun des six ordres possibles doit apparaître aussi souvent que les autres, à une faible marge près). Deux paquets scellés à partir du même fichier ne doivent rien partager d'autre que leur structure.

D'autres tests automatisés endommagent volontairement des paquets et exigent que chaque paquet endommagé soit refusé sans que rien ne soit gardé : ils coupent des paquets à chaque limite de fragment, à l'intérieur d'un fragment, au bloc de fin et un octet avant la fin ; ajoutent un octet après la fin ; essaient toutes les autres valeurs du drapeau de chaque fragment ; changent des octets isolés dans le sel, chaque emplacement, l'engagement, les métadonnées, la longueur, le contenu et le tag de chaque fragment, et le bloc de fin ; réordonnent des fragments ; déplacent un fragment ou un emplacement depuis un autre paquet ; donnent une suite inconnue et des longueurs fabriquées ; et utilisent un nombre d'emplacements qui n'est pas un nombre arrondi. Ils mêlent aussi une seconde clé (un paquet construit pour que des emplacements différents donnent des clés différentes), laissent un destinataire reconstruire le contenu sous les signatures de l'expéditeur, et fabriquent une fausse clé X25519 faible. Chacun de ces paquets est refusé. Le compteur qui refuse de revenir à zéro et le refus d'un fragment trop long avant sa lecture ont chacun leurs propres tests, et un test lit le code de l'app pour contrôler que l'engagement est comparé avec une fonction de bibliothèque en temps constant, et jamais avec une comparaison ordinaire.

</details>

---

## 5. Protection de l'identité : blob d'identité v2

**En bref.** Sur l'appareil, le secret de l'identité n'est stocké que sous forme chiffrée, verrouillé sous une clé créée à partir du mot de passe de la personne. La v3 rend chaque tentative de mot de passe bien plus coûteuse, et stocke ces réglages avec l'identité pour qu'ils puissent être relevés plus tard. Les identités existantes sont mises à niveau au déverrouillage suivant, sans nouvelle étape.

L'identité est stockée dans le fichier de réglages de l'app (`.forge-settings.dat`) sous forme de blob : la graine scellée avec AES-256-GCM sous une clé créée à partir du mot de passe de la personne. Le DID et le nom affiché sont à côté, en clair. Aucune clé privée ni aucun mot de passe n'est stocké en clair.

### 5.1 Version 1 (toutes les versions antérieures)

Argon2id, 19 MiB (19 456 KiB), 2 passes, 1 voie ; un sel aléatoire de 16 octets ; un nonce aléatoire de 12 octets ; aucune donnée associée. Les réglages sont fixés dans le code et ne sont pas stockés dans le blob, donc ils ne pouvaient jamais être relevés.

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

- L'identité est stockée sous la clé `master_identity` de `.forge-settings.dat`, sous forme d'objet JSON contenant côte à côte `did`, le nom affiché (`alias`) et `vault` (le blob ci-dessus). Le DID lié dans l'AAD est cette chaîne `did` stockée, en UTF-8.
- `salt` est constitué des 16 octets en Base64 standard sans bourrage (la forme « B64 » du PHC) ; Argon2 prend les 16 octets décodés. `nonce` et `ciphertext` sont des tableaux JSON de nombres, un par octet. La version 1 utilise les mêmes formes de champs, sans `v` ni `kdf`.

| Réglage | Version 1 | Version 2 (nouveau défaut) |
|---|---|---|
| Mémoire | 19 MiB | 256 MiB |
| Passes | 2 | 3 |
| Voies | 1 | 1 |
| Sel | 16 octets, aléatoire | 16 octets, aléatoire, nouveau à chaque enveloppement |
| Lié à | rien | version, réglages Argon2, DID |

- **Les réglages voyagent avec le blob.** Le lecteur utilise toujours les réglages du blob lui-même, donc le réglage par défaut peut être relevé plus tard pour les nouveaux blobs sans nouvelle version.
- **Limites.** Le lecteur n'accepte qu'Argon2id version 0x13 (19, tel que stocké dans `ver`), avec 64 à 512 MiB de mémoire, 3 à 10 passes et 1 à 8 voies, et le contrôle avant tout travail. Un fichier de réglages fabriqué ne peut ni abaisser le coût en dessous de 64 MiB et 3 passes (le plus bas des deux réglages recommandés par la RFC 9106, qui indique aussi 4 voies ; l'app en utilise 1), ni l'élever au-dessus de 512 MiB et 10 passes ; en haut de cette plage, un téléphone lent ou avec peu de mémoire peut mettre de nombreuses secondes, ou manquer de mémoire.
- **Lié à son identité.** Les données associées lient le blob à sa version, à ses réglages et à son DID, donc un blob ne peut pas être déplacé vers une autre identité, ni voir ses réglages abaissés, sans échouer à s'ouvrir.
- **Les versions plus récentes sont signalées.** Un blob dont la version est plus récente que 2 est signalé comme créé par une version plus récente ; un blob sans version est en version 1.

### 5.3 Mise à niveau au déverrouillage suivant, sans nouvelle étape

1. La personne déverrouille comme d'habitude, avec le mot de passe ou, là où c'est proposé, avec l'empreinte digitale, le visage, Face ID ou Touch ID (ceux-ci rendent le même mot de passe depuis le stockage protégé de la plateforme ; ce stockage n'est pas modifié).
2. Le cœur Rust lit lui-même l'identité stockée dans le fichier de réglages ; il ignore tout ce que les écrans envoient.
3. À chaque déverrouillage, le cœur contrôle le DID stocké par rapport à la graine. Si le blob est en version 1, ou si le DID stocké n'est pas le DID v3 de la graine (son DID d'avant la v3, section 2.3 ; ou un DID que la graine ne produit pas, comme dans un fichier modifié ou endommagé), le cœur l'enveloppe de nouveau en version 2, lié au DID v3 de la graine, avec un nouveau sel et un nouveau nonce, ouvre le nouveau blob en mémoire et contrôle qu'il donne la même graine (en temps constant). Le DID stocké est remplacé par le DID v3 dans le même enregistrement ; un DID n'est jamais repris du fichier.
4. Seulement alors, le nouveau blob est enregistré, par un remplacement atomique du fichier de réglages (le nouveau fichier remplace entièrement l'ancien, ou rien ne change), sous le verrou des réglages, et seulement si l'identité stockée est toujours celle qui a été ouverte.
5. Si quoi que ce soit échoue, le blob stocké reste tel qu'il était et le déverrouillage réussit quand même, avec le DID v3 à l'écran ; le déverrouillage suivant réessaie.

Créer une identité, la restaurer à partir des mots de récupération et réinitialiser le mot de passe produisent un blob en version 2, que le cœur enregistre lui-même ; les écrans n'envoient jamais une identité à enregistrer.

Le coût unique est de deux exécutions supplémentaires d'Argon2 pendant ce premier déverrouillage.

### 5.4 Ce que cela change et ne change pas

- Un blob en version 1 reste sur l'appareil jusqu'à son premier déverrouillage dans la nouvelle version.
- Sur Mac, iPhone et iPad, le fichier de réglages est marqué pour être exclu des sauvegardes de l'appareil, et Android ne permet aucune sauvegarde de l'app. Une copie du fichier de réglages faite par d'autres moyens avant la mise à niveau contient toujours le blob en version 1.
- Argon2id augmente le coût de chaque tentative ; il ne peut pas sauver un mot de passe faible. Toute personne qui a le fichier de réglages peut essayer de deviner des mots de passe hors ligne.

<details class="checked">
<summary>Comment cela est contrôlé</summary>

Des tests automatisés déverrouillent une identité en version 1 et contrôlent qu'elle est enregistrée en version 2 ; font échouer volontairement la mise à niveau et contrôlent que l'identité en version 1 reste et que le déverrouillage réussit quand même ; contrôlent que l'enregistrement est un remplacement atomique ; et modifient l'identité stockée entre le déverrouillage et l'enregistrement, puis contrôlent que rien n'est écrasé. Les fichiers de réglages dont les réglages Argon2 sont sous le plancher ou au-dessus du plafond sont refusés avant tout travail, et un blob dont les réglages ont été abaissés ne s'ouvre pas. Chaque enveloppement tire un nouveau sel et un nouveau nonce. Les réglages de la version 1 sont épinglés, et une identité figée en version 1 issue d'une version publiée se déverrouille toujours. Sur Mac, iPhone et iPad, des tests contrôlent que le fichier de réglages est marqué pour être exclu des sauvegardes après son premier stockage, après une réinitialisation du mot de passe et après son effacement. D'autres tests stockent une identité en version 1 sous un DID que sa graine ne produit pas et contrôlent que le déverrouillage la réécrit en version 2 sous le DID propre de la graine, qu'une identité en version 2 déjà stockée sous son propre DID n'est pas modifiée, et qu'une identité en version 2 stockée sous un autre DID ne se déverrouille pas.

</details>

---

## 6. Cartes de contact et codes de contact

**En bref.** Une carte de contact est un petit fichier qu'une personne partage pour que d'autres puissent lui envoyer des fichiers. La nouvelle carte porte les nouvelles clés post-quantiques et elle est signée deux fois. Le code de contact, 16 caractères à comparer en personne ou lors d'un appel, couvre désormais les clés de signature de la personne en plus de son identité, donc le code de chacun change une fois.

Une carte de contact est un petit fichier (`.vltc2`). Elle est signée mais pas chiffrée : elle ne contient qu'un nom affiché et des clés publiques. Une carte v1 est ce que l'app appelle une ancienne carte ; une carte v2 est une nouvelle carte.

### 6.1 Carte v1 et code de contact v1 (versions antérieures)

```
"VLTC" || 0x01 || name length (u16 BE) || name || DID length (u16 BE) || DID
       || Ed25519 public key (32) || Ed25519 signature (64)
```

La signature couvre chaque octet qui la précède, sans étiquette, et elle est contrôlée avec le contrôle Ed25519 simple (pas le contrôle strict).

Le code de contact v1 est `SHA-256("doughnut-forge contact-code v1" || DID)`, ses 10 premiers octets (80 bits), écrits sous forme de 16 caractères en base32 de Crockford, en quatre groupes de quatre (sans I, L, O ni U, pour que deux caractères ne puissent pas être facilement confondus).

**Sa limite.** Le code v1 ne couvre que le DID, pas la clé de signature. Quelqu'un pourrait créer une carte avec le DID d'une autre personne et sa propre clé de signature, et elle afficherait le même code. En v3, la clé de signature d'une carte v1 ne fait jamais de qui que ce soit un expéditeur nommé (section 7).

### 6.2 Carte v2

| Taille | Champ |
|---|---|
| 4 | `VLTC` |
| 1 | version 0x02 |
| 2 | suite (BE) = 1 |
| 2 + n | longueur du nom (BE) et nom en UTF-8 |
| 2 + n | longueur du DID (BE) et DID |
| 32 | clé publique Ed25519 |
| 2 592 | clé publique ML-DSA-87 |
| 1 568 | clé publique ML-KEM-1024 |
| 64 | signature Ed25519 |
| 4 627 | signature ML-DSA-87 |

Une carte v2 fait environ 10,6 Ko.

- Les deux signatures couvrent `"doughnut-forge contact card v2" || 0x00 ||` chaque octet, du nombre magique à la fin de la clé ML-KEM-1024. Ed25519 est contrôlée en mode strict ; ML-DSA-87 utilise le contexte `doughnut-forge card v2` et la signature hedged. Les deux doivent être valides.
- La lecture d'une carte refuse : tout ce qui n'est pas la version 2, suite 1 ; une carte tronquée ou des octets après elle ; l'échec de l'une des deux signatures ; un DID qui ne peut pas être analysé ; une clé ML-KEM-1024 qui échoue au contrôle des entrées de FIPS 203.
- La clé ML-KEM-1024 est couverte par les signatures : une clé modifiée les fait échouer.
- L'app ne crée une carte v2 que pour l'identité de la personne elle-même, signée avec ses deux propres clés de signature. Une carte qu'elle crée pour le DID de quelqu'un d'autre reste en v1.

**Ce que montre une carte v2 valide.** Que la carte est complète et qu'elle a été signée par les deux clés de signature qu'elle contient. Elle ne montre pas à qui appartient la carte : le DID ne couvre pas les clés de signature, donc une carte avec le DID d'une personne et les clés d'une autre personne peut aussi être valide. C'est à cela que sert le code de contact.

### 6.3 Code de contact v2

```
SHA-256("doughnut-forge contact-code v2" || DID length (u16 BE) || DID
        || Ed25519 public key || ML-DSA-87 public key)
first 10 bytes, as 16 Crockford base32 characters
```

Pour les deux versions du code, les 80 premiers bits de l'empreinte sont lus en big-endian et découpés en 16 groupes de 5 bits, le plus significatif en premier ; chaque groupe choisit un caractère dans `0123456789ABCDEFGHJKMNPQRSTVWXYZ`. Le code est affiché en quatre groupes de quatre caractères, séparés par des espaces.

Le code v2 couvre le DID et les deux clés de signature. Une carte avec le DID de quelqu'un mais les clés d'une autre personne affiche un code différent. Créer une autre carte qui affiche le même code demande de trouver une seconde entrée pour un SHA-256 raccourci à 80 bits, soit environ 2^80 opérations pour un ordinateur classique. Une recherche quantique ramènerait cela à environ 2^40, donc, pour l'instant, le code est une aide pour comparer des cartes, pas une preuve solide face à un tel attaquant. La clé ML-KEM-1024 ne fait pas partie du code ; elle est liée à la carte par les deux signatures, dont le code couvre les clés.

Le code n'est utile que si deux personnes le comparent par un canal auquel elles font confiance (en personne, ou lors d'un appel où elles reconnaissent la voix l'une de l'autre). L'app l'affiche ; elle ne peut pas le comparer à leur place.

### 6.4 Dans l'app

- L'import d'une carte v2 la contrôle comme décrit ci-dessus et stocke les nouvelles clés sous forme de champs facultatifs dans le carnet de contacts chiffré ; le format de fichier du carnet de contacts ne change pas.
- Sur son propre écran « Identité », la personne ne voit que le code v2. Un contact connu seulement par une ancienne carte affiche son ancien code avec « Ancienne carte : demandez-en une nouvelle ».
- Une nouvelle carte portant le DID d'un contact, dont les clés diffèrent de celles déjà stockées pour ce contact, est refusée, comme dans les versions antérieures. Un contact connu par une nouvelle carte n'est jamais ramené à une ancienne carte, quel que soit le chemin par lequel une carte arrive.
- La carte 3.0.0 d'un contact a un nouveau DID. La fenêtre « Mettre à jour la carte de contact », ouverte depuis l'étiquette « Ancienne carte : demandez-en une nouvelle » d'un contact connu seulement par une ancienne carte, accepte une nouvelle carte et remplace le contact par celle-ci, en gardant le nom du contact et sa place dans la liste. Elle ne peut pas savoir à qui appartient la carte : la fenêtre affiche donc ensuite le code de contact de la nouvelle carte avec les deux lignes invitant à le comparer, comme lors de l'ajout d'une carte. Si la nouvelle carte porte le DID du contact lui-même, la fenêtre ajoute plutôt les clés de la carte au contact, et affiche son code de contact avec les mêmes deux lignes. Elle refuse une ancienne carte avec « Ancienne carte : demandez-en une nouvelle ». Si la nouvelle carte a déjà été ajoutée comme contact séparé, elle indique : « Cette carte figure déjà dans vos Contacts comme contact distinct. Retirez ce contact pour ne garder que le nouveau. » Une nouvelle carte peut aussi être ajoutée avec « Ajouter un contact », comme contact séparé.
- La fenêtre « Partager la carte de contact » indique : « Les personnes qui utilisent une ancienne version de Doughnut Forge doivent la mettre à jour avant de pouvoir ajouter cette carte. »
- Les cartes v1 s'importent toujours exactement comme avant.
- Quand une nouvelle carte est ajoutée, la confirmation affiche le nom et le code de contact du contact, demande à la personne de comparer ce code avec celui qui figure sur l'écran « Identité » du contact lui-même, et indique de retirer le contact si les codes sont différents. Quand plusieurs cartes sont ajoutées à la fois, le code de chaque carte est affiché avant leur ajout. Une ancienne carte n'affiche aucun code. L'ajout n'est jamais bloqué.
- Chaque personne partage sa carte une fois de plus, pour que ses contacts reçoivent les nouvelles clés. D'ici là, ses fichiers v3 affichent « L'expéditeur n'est pas dans vos Contacts, ou sa carte de contact n'est plus à jour. » En effet, l'ancienne carte contient la clé de signature d'avant la v3, que la v3 n'utilise plus ; la personne n'est donc pas nommée.

**Carnet de contacts.** Les contacts de chaque identité sont gardés dans un seul fichier, `contacts-<16 hex characters>.vlts`, dont le nom vient de la clé du nom de fichier du carnet de contacts (section 2.2) :

```
"VLTS" || version (u16 LE) = 1 || nonce (12 random bytes, fresh on every save)
       || AES-256-GCM(contact-store key, nonce, JSON list of contacts) with its 16-byte tag
AAD = "VLTS" || version (u16 LE)
```

La clé du carnet de contacts est la clé HKDF de 32 octets de la section 2.2.

<details class="checked">
<summary>Comment cela est contrôlé</summary>

Des tests automatisés construisent des cartes puis modifient tour à tour chaque clé et chaque signature, tronquent des cartes, ajoutent des octets après la fin, donnent une version ou une suite erronée, un DID qui ne peut pas être analysé et une clé ML-KEM qui échoue au contrôle des entrées de la norme ; chacune de ces cartes est refusée. D'autres tests contrôlent que les deux signatures couvrent exactement le message décrit ici avec son contexte, que le contrôle Ed25519 est strict et que la signature ML-DSA est hedged. Les tests du code de contact contrôlent son format (quatre groupes de quatre, uniquement des caractères faciles à lire), que la même identité donne toujours le même code, que des identités différentes donnent des codes différents, et que le code v2 change quand l'une ou l'autre des clés de signature change. Une carte v2 figée est relue avec son nom, son DID et ses clés, et une carte v1 figée issue d'une version publiée s'importe toujours.

</details>

---

## 7. Qui l'a envoyé : l'expéditeur, et ses limites

**En bref.** L'app ne nomme un contact comme expéditeur que si le fichier est signé avec les clés figurant sur la nouvelle carte de ce contact. Sinon, elle indique que l'expéditeur est inconnu, et les fichiers aux formats plus anciens affichent toujours un expéditeur inconnu. Le nom n'est fiable que dans la mesure où la carte l'est : comparez le code de contact.

### 7.1 Qui peut être nommé comme expéditeur

Une fois qu'un paquet v3 a réussi tous les contrôles de la section 4.8, y compris les deux signatures, l'app décide comment afficher l'expéditeur :

| Paquet | Signataire | Affiché comme | Ce que dit l'écran |
|---|---|---|---|
| v3 | les deux clés sont celles de la personne elle-même | la personne | « De vous » |
| v3 | la clé Ed25519 de la personne elle-même avec une clé ML-DSA-87 différente | expéditeur inconnu | « L'expéditeur n'est pas dans vos Contacts, ou sa carte de contact n'est plus à jour. » et « Si vous ne l'attendiez pas, vérifiez auprès de la personne qui l'a envoyé avant de l'ouvrir ou de l'utiliser. » |
| v3 | les deux clés correspondent aux clés de la carte v2 d'un contact | nommé comme ce contact | « De » et le nom du contact |
| v3 | la clé Ed25519 d'un contact connu seulement par une ancienne carte (en pratique, uniquement un fichier créé par une version de test de la v3 avant la correction de la section 8, qui signait avec la clé d'avant la v3 : les fichiers de la 3.0.0 sont signés avec la nouvelle clé, qu'aucune ancienne carte ne contient, donc ils relèvent de la ligne « toute autre personne ») | expéditeur inconnu ; jamais nommé | « Expéditeur non affiché » et « La carte de contact de l'expéditeur n'est plus à jour. Demandez-lui sa nouvelle carte pour que ses fichiers puissent afficher son nom. » |
| v3 | toute autre personne | expéditeur inconnu | « L'expéditeur n'est pas dans vos Contacts, ou sa carte de contact n'est plus à jour. » et « Si vous ne l'attendiez pas, vérifiez auprès de la personne qui l'a envoyé avant de l'ouvrir ou de l'utiliser. » |
| engine 1, engine 2 | n'importe qui | expéditeur inconnu | « Expéditeur non affiché » et « Ce fichier a été créé avec une ancienne version de Doughnut Forge et n'indique donc pas qui l'a envoyé. » |

Le cœur choisit la ligne et l'indique à l'écran ; l'écran se contente de chercher le nom du contact à partir du DID que donne le cœur, et affiche « Expéditeur non affiché » si ce contact ne figure plus dans la liste. Le guide sur iPhone, iPad et Android dit la même chose : seuls les fichiers créés avec Doughnut Forge 3.0 ou une version ultérieure peuvent montrer qui les a envoyés, et seulement si la carte de contact de l'expéditeur est à jour. L'Inspecteur de Fichier indique que l'expéditeur ne peut être vu que pour les fichiers créés avec Doughnut Forge 3.0 ou une version ultérieure.

Seule la v3 peut nommer un expéditeur, et seulement quand une carte v2 lie les deux clés de signature à un contact.

### 7.2 Ce que veut dire « nommé comme contact », et ce que cela ne veut pas dire

Cela veut dire : ce paquet, son en-tête et chaque octet de son contenu ont été signés par les deux clés de signature arrivées sur la carte que la personne a importée pour ce contact, et rien n'a changé depuis.

Cela ne veut pas dire :

- **Que la carte appartient à cette personne.** Cela ne vaut que ce que vaut la comparaison du code de contact de la carte avec celui qui figure sur l'écran « Identité » de la personne elle-même ; l'app affiche ce code quand la carte est ajoutée ou mise à jour, et sur la ligne du contact (section 6.4).
- **Que l'appareil de l'expéditeur n'était pas compromis.** Toute personne qui a la graine, les mots de récupération ou l'appareil déverrouillé de l'expéditeur peut signer à sa place.
- **Quand il a été envoyé.** Les paquets v3 ne portent aucune date signée.
- **Que l'expéditeur le destinait à cette personne.** La signature couvre le paquet dans son ensemble, y compris tous ses emplacements, pas un destinataire en particulier.

### 7.3 Ce que veut dire « expéditeur inconnu »

Le paquet s'est ouvert et les deux signatures sont valides, mais les clés de signature n'appartiennent ni à la personne ni à aucun contact connu par une carte v2 ; ou le paquet est dans un format plus ancien, qui ne peut pas nommer son expéditeur ; ou les signatures n'ont pas été atteintes (section 7.4). Un paquet d'expéditeur inconnu est affiché avec un avertissement, pas refusé : le contenu est intact pour autant que les contrôles propres au paquet permettent de le dire, mais rien n'indique qui l'a créé.

En v3, l'avertissement arrive à la fin de l'ouverture, une fois les signatures contrôlées, et non au début.

### 7.4 Un dossier arrêté en cours de route

Quand la personne arrête en cours de route l'ouverture d'un grand dossier, les fichiers déjà terminés sont gardés, le reste du paquet n'est pas lu, et le bloc de fin et les signatures ne sont jamais contrôlés. L'expéditeur est alors affiché comme inconnu (« Expéditeur non affiché »), et l'écran ajoute : « Comme le déchiffrement a été arrêté, l'application n'a pas pu contrôler qui a envoyé ce dossier. »

Les fichiers gardés ont bien réussi les contrôles AES-GCM de leurs fragments, donc ils sont exactement ce qu'a écrit quelqu'un qui détient la clé du paquet. Ce pourrait être l'expéditeur, ou tout autre destinataire du même paquet. Seul un paquet entièrement ouvert voit ses signatures contrôlées.

(Arrêter le *chiffrement* d'un dossier est différent : le paquet est terminé et signé, et ne contient que les fichiers traités avant l'arrêt.)

### 7.5 Non-répudiation : les destinataires peuvent montrer à d'autres qui a signé

Les signatures v3 sont des signatures numériques ordinaires sur le paquet. Un destinataire peut montrer le paquet, avec sa clé de paquet ou le bloc de fin ouvert, à n'importe qui d'autre, et cette personne peut contrôler que les clés du signataire ont signé exactement cet en-tête et ce contenu. La signature reste contrôlable par toute personne qui détient le paquet ou le bloc du signataire ouvert ; elle prouve quelles clés ont signé, et ne les relie à une personne que dans la mesure où la carte de contact de cette personne le fait (section 7.2). C'est le prix d'une signature qui couvre le contenu ; la v3 le choisit pour qu'un destinataire ne puisse pas modifier ce qu'un signataire a dit. Les personnes qui ont besoin de messages qu'elles pourront nier plus tard ne devraient pas compter sur Doughnut Forge pour cela.

Les personnes extérieures qui ne peuvent pas ouvrir le paquet ne peuvent pas voir qui l'a signé : le bloc du signataire est chiffré (section 4.7).

<details class="checked">
<summary>Comment cela est contrôlé</summary>

Des tests automatisés contrôlent chaque ligne du tableau de la section 7.1 : le propre paquet de la personne ; les deux clés qui doivent correspondre (une seule clé correspondante ne suffit pas) ; un contact connu seulement par une ancienne carte, affiché comme inconnu avec une demande de nouvelle carte ; un inconnu affiché comme inconnu ; et chaque format plus ancien toujours affiché comme inconnu. Un autre test fait reconstruire par un destinataire le contenu d'un paquet sous les signatures d'origine, et le paquet est refusé. Un dossier arrêté en cours de route garde ses fichiers terminés et affiche l'expéditeur comme inconnu. Un paquet dont le bloc de fin a été modifié ne garde rien. D'autres tests contrôlent ce que le cœur transmet aux écrans pour chaque ligne (seule l'identité d'un contact nommé est transmise, et rien du tout pour un fichier qui ne s'est pas ouvert), et affichent les fenêtres de bureau et de téléphone pour chaque ligne, en contrôlant les mots ci-dessus et qu'aucun écran ne prétend que l'expéditeur a été confirmé.

</details>

---

## 8. Modèle de menace

**En bref.** Un modèle de menace liste qui pourrait attaquer, ce que ces attaquants pourraient faire et ce qui les arrête. La v3 est conçue contre les personnes qui mettent la main sur des fichiers, les modifient, ou les enregistrent maintenant pour les attaquer plus tard avec un ordinateur quantique. Elle ne peut pas protéger un appareil déjà compromis, les fichiers une fois que les destinataires les ont, ni quoi que ce soit face à quelqu'un qui a à la fois l'appareil et son mot de passe. La section commence par une faiblesse qui a été trouvée et corrigée avant la sortie, et par ce qu'elle signifie encore pour les identités créées auparavant.

### Une faiblesse trouvée et corrigée avant la sortie

**La faille, en termes simples.** Dans Doughnut Forge 2.0.0 et les versions antérieures, la graine elle-même (le secret que notent les 24 mots de récupération) était utilisée directement comme clé X25519 de l'identité. La clé publique correspondante fait partie du DID de l'identité, qui figure sur chaque carte de contact que la personne partage. Un ordinateur quantique assez puissant, si un tel ordinateur est un jour construit, pourrait remonter de cette seule clé publique à une courte liste de graines possibles et déterminer laquelle est la bonne. À partir de la graine, il pourrait ensuite reconstruire toutes les clés de l'identité, clés post-quantiques comprises : il pourrait ouvrir chaque fichier scellé vers cette identité et signer à la place de cette personne. Pour les identités, la moitié post-quantique de la conception n'ajoutait donc aucune protection contre un ordinateur quantique.

**Le détail exact.** Avant la v3, le secret X25519 était la graine de 32 octets elle-même (la bibliothèque X25519 la « clampe » quand elle est utilisée), et sa clé publique, X25519(graine), est la première clé de chaque DID (section 2.2). L'algorithme de Shor (Shor's algorithm) sur un ordinateur quantique, ou tout autre moyen de calculer des logarithmes discrets sur Curve25519, donne le scalaire « clampé », mais seulement modulo l'ordre du groupe. Le clamping écrase 5 bits de la graine (les bits 0, 1, 2, 254 et 255). Comme un scalaire clampé est un multiple de 8 et se situe entre 2^254 et 2^255, chaque valeur modulo l'ordre du groupe a au plus un scalaire possible. Une clé publique X25519 ne montre pas son signe, donc une clé publique laisse au plus 64 graines candidates. Chaque candidate peut être contrôlée à peu de frais avec des valeurs publiques : la clé publique ML-KEM-768 du même DID, qui est créée à partir de la graine par HKDF, et les clés Ed25519, ML-DSA-87 et ML-KEM-1024 d'une carte v2. La bonne graine est trouvée à coup sûr. En découlent, par leurs étiquettes HKDF, les clés privées ML-KEM-768, ML-KEM-1024 et ML-DSA-87 et la clé du carnet de contacts, ainsi que la clé Ed25519, qui utilisait elle aussi la graine directement comme clé secrète RFC 8032. (La clé publique Ed25519 seule ne révélait pas la graine, car le scalaire de signature d'Ed25519 est créé à partir du SHA-512 de la graine.) Il en va de même pour quiconque trouverait un moyen classique de calculer des logarithmes discrets sur Curve25519.

**Comment elle a été trouvée.** La faille a été trouvée par une revue interne indépendante, menée par des relecteurs IA qui n'avaient pas vu le travail de conception, en comparant ce document au code de l'app, et elle a été confirmée par un second relecteur IA à qui la première découverte n'avait pas été communiquée. Aucun audit externe par des cryptographes humains n'a encore eu lieu.

**La correction.** En v3, chaque clé est créée à partir de la graine par HKDF-SHA256 avec une étiquette qui lui est propre, et la graine n'est jamais utilisée directement comme clé pour quoi que ce soit de nouveau ; seulement en mémoire, pour ouvrir ce qui a été scellé vers l'ancienne clé. Les deux clés qui l'utilisaient directement ont maintenant leurs propres étiquettes : `doughnut-forge v3 x25519 secret` pour le secret X25519 et `doughnut-forge v3 ed25519 seed` pour la clé secrète Ed25519, chacune de 32 octets issus de HKDF-SHA256 sans sel (section 2.2). Chaque clé publique que l'app publie est désormais créée à partir de la graine par HKDF, donc aucune valeur publique ne révèle la graine. Un logarithme discret sur la nouvelle clé publique X25519 ou Ed25519 ne donne que la sortie HKDF de cette clé ; remonter de là jusqu'à la graine demanderait aussi d'inverser HKDF-SHA256, donc il n'y a pas de graines candidates à contrôler. Casser X25519 n'ouvre alors que la moitié X25519 d'un emplacement de clé, et la moitié ML-KEM reste nécessaire, comme le veut la conception hybride. Les mots de récupération ne changent pas, donc personne ne fait de nouvelle sauvegarde. Le DID et le code de contact de chaque identité changent une fois (section 2.3). Pour ouvrir les fichiers scellés vers l'ancienne clé (les fichiers créés avant la v3, et les nouveaux fichiers venant de personnes qui ont encore l'ancienne carte), l'app crée toujours l'ancienne clé X25519 à partir de la graine, uniquement en mémoire, et ne la publie jamais.

**Qui est concerné.** Les clés publiées par Doughnut Forge 2.0.0 et les versions antérieures, ainsi que par les versions de test de la v3 créées avant la correction. La v3 est la première version publiée où ces clés sont corrigées. Tout ce qui a été publié sous les anciennes clés reste exposé. Partout où l'ancien DID d'une identité a été écrit, quelqu'un disposant d'un ordinateur quantique assez puissant pourrait, à l'avenir, retrouver la graine de cette identité, et avec elle toutes ses clés, anciennes et nouvelles. L'ancien DID figure dans ce qui suit, ou le protège :

- chaque carte de contact partagée avant la correction (cartes v1, et cartes v2 issues de versions de test), et tout DID affiché, copié ou capturé en image d'écran ;
- l'en-tête de chaque fichier d'ancien format (engine 1), qui nomme en clair le DID de chaque destinataire ;
- chaque fichier envoyé à un contact que l'app ne connaît que par une ancienne carte (v1), y compris les fichiers envoyés avec la v3 : son emplacement de clé est scellé vers la clé X25519 figurant dans l'ancien DID de ce contact, donc il reste exposé de la même façon ; une nouvelle carte de la même identité n'y change rien, seul le contact qui crée une nouvelle identité le peut.

Pour une telle identité, cela ouvrirait chaque fichier scellé vers elle, quel que soit son format, y compris les fichiers scellés vers ses nouvelles clés après la v3, et permettrait à l'attaquant de signer à la place de cette personne. L'app ne peut pas rappeler un DID qui a circulé. Pour ces identités, de nouveaux mots de récupération (une nouvelle identité, dont la nouvelle carte est de nouveau partagée) sont la seule solution. Les identités créées avec la v3, et les identités dont l'ancien DID n'a jamais quitté l'appareil, ne sont pas concernées.

### 8.1 Ce contre quoi la v3 est conçue pour protéger

| Attaquant | Protection |
|---|---|
| Quelqu'un qui obtient un paquet (une clé USB perdue, un e-mail copié, un dossier cloud) | Ne peut pas lire le contenu ni le nom, savoir s'il s'agit d'un fichier ou d'un dossier (une note circule sous forme de texte, donc elle montre qu'il s'agit d'une note), voir à qui il est destiné ni qui l'a signé, ni savoir combien de personnes peuvent l'ouvrir au-delà du palier arrondi, sauf le nombre exact de destinataires connus seulement par une ancienne carte (section 8.3) |
| Quelqu'un qui enregistre des paquets maintenant pour les casser plus tard avec un ordinateur quantique | Chaque échange de clés inclut ML-KEM ; chaque signature v3 inclut ML-DSA-87 ; depuis la v3, casser une clé X25519 ou Ed25519 ne révèle pas la graine. Pas pour une identité dont le DID d'avant la v3 a été partagé, ni pour les fichiers engine 1 dont l'en-tête nomme cet ancien DID, ni pour un emplacement scellé vers un contact connu seulement par une ancienne carte (section 3.2) : voir « Une faiblesse trouvée et corrigée avant la sortie » |
| Quelqu'un qui modifie, tronque, réordonne, prolonge ou raboute un paquet | Refusé, sans que rien ne soit gardé (section 4.8 ; voir la section 8.2 pour l'app arrêtée pendant une ouverture) |
| Un destinataire qui réécrit le contenu sous les signatures du signataire | Refusé : les signatures couvrent le contenu |
| Quelqu'un qui construit un paquet qui s'ouvre différemment pour différents destinataires | Refusé grâce à l'engagement de clé |
| Quelqu'un qui fabrique une fausse carte de contact au nom d'un ami | La carte affiche un code de contact v2 différent, et l'app l'affiche quand la carte est ajoutée. La fausse carte n'est repérée que lorsque la personne compare les codes (section 6.3). Les cas au lancement de la 3.0.0 sont listés sous ce tableau. |
| Quelqu'un qui a le fichier de réglages et essaie de deviner des mots de passe | Chaque tentative coûte une exécution d'Argon2id à 256 MiB et 3 passes une fois que l'identité a été déverrouillée en 3.0.0 ; un fichier de réglages ou une copie d'avant cela coûte toujours 19 MiB et 2 passes par tentative (section 5.4) |
| Un fichier fabriqué pour faire planter l'app ou épuiser la mémoire | Les longueurs de l'en-tête, des fragments et des métadonnées et les réglages Argon2 sont contrôlés par rapport à des limites fixes avant d'être utilisés. L'ouverture s'arrête avant que l'appareil ne manque de stockage ou de mémoire, et supprime ce qu'elle a écrit (section 4.8) ; voir la section 8.2 pour ce que cela coûte encore. |

Fausses cartes de contact au lancement de la 3.0.0 :

1. Chaque DID change une fois, donc la première nouvelle carte de chaque ami est soit ajoutée comme nouveau contact, soit remplace son ancien contact par « Mettre à jour la carte de contact » ; dans les deux cas, son code de contact est affiché.
2. Une fausse nouvelle carte peut remplacer de la même façon un contact connu seulement par une ancienne carte, et n'est repérée que lorsque les codes sont comparés.
3. Tant qu'une fausse carte n'a pas été trouvée et retirée, les fichiers signés par son auteur affichent le nom de l'ami, et les fichiers envoyés à ce contact sont scellés vers les clés de la fausse carte : si elle porte le DID de son auteur, l'auteur peut les ouvrir et l'ami ne le peut pas ; si elle copie le DID de l'ami, aucun des deux ne le peut.
4. Une carte qui reprend un DID déjà enregistré pour un contact est refusée si ce contact a été enregistré avec une clé de signature. Cela n'aide pas au lancement de la 3.0.0 : chaque ami est encore enregistré sous son ancien DID, donc une fausse carte qui copie le nouveau DID de l'ami est acceptée, comme nouveau contact par « Ajouter un contact » ou comme remplacement par « Mettre à jour la carte de contact ». Il en va de même pour une carte qui reprend le DID enregistré de l'ami quand ce contact a été enregistré sans clé de signature (une ancienne carte qui ne portait pas de clé de signature propre). Dans chaque cas, l'app affiche le code de contact de la carte ; les fichiers envoyés à ce contact ne s'ouvrent alors pour aucun des deux.

### 8.2 Ce contre quoi elle ne protège PAS

- **Un appareil compromis.** Un logiciel malveillant ou toute personne qui a le contrôle complet de l'appareil pendant que l'app est déverrouillée peut lire la graine, le mot de passe, les fichiers ouverts et tout ce qui est à l'écran. Aucune app ne peut se protéger contre sa propre plateforme.
- **Quelqu'un qui a le mot de passe et l'appareil, ou les 24 mots de récupération.** Chacun de ces moyens donne l'identité.
- **Le code de l'appareil sur iPhone et iPad**, quand le déverrouillage par Face ID ou Touch ID est activé : iOS accepte le code à la place de Face ID ou Touch ID.
- **Les destinataires.** Toute personne qui peut ouvrir un paquet peut enregistrer, copier, transférer ou publier ce qu'il contient, et peut montrer à d'autres qui l'a signé (section 7.5).
- **Les métadonnées à l'extérieur du paquet.** La taille du fichier : la taille totale est visible et, comme l'en-tête, l'encadrement de chaque fragment (21 octets : le drapeau, la longueur et le tag) et le bloc de fin de 7 331 octets ont une taille connue, la taille compressée du contenu peut en être déduite exactement ; son nom sur le disque (par défaut le nom d'origine sans son extension, plus `.vlt2`, par exemple `report.vlt2` ; renommez-le si le nom est privé), les dates que lui donne le système de fichiers, l'endroit où il est stocké et la personne à qui il est envoyé par d'autres apps. La compression fait que, lorsqu'un attaquant peut choisir une partie du contenu, des différences de taille peuvent révéler quelque chose sur le reste.
- **Les canaux auxiliaires que contrôle la plateforme.** Un canal auxiliaire est une information qui fuit de la façon dont un appareil fonctionne plutôt que de ce qu'il produit : la durée des opérations, la consommation électrique, le comportement du cache et de la mémoire, l'espace d'échange (swap) et les vidages après plantage du système d'exploitation, les captures d'écran faites par le système et ce que d'autres apps peuvent voir. L'app utilise des bibliothèques qui visent à fonctionner en temps constant, et efface la plupart des secrets qu'elle détient quand ils sont abandonnés. Certaines copies de courte durée, faites à l'intérieur des bibliothèques et dans des parties du code de l'app lui-même (par exemple pendant l'ouverture d'un fichier, ou pendant la création d'une nouvelle identité), ne sont pas effacées. Le cœur de l'app efface les mots de récupération qu'il lit (lors d'une restauration, d'une réinitialisation du mot de passe ou du contrôle des mots) une fois qu'il les a utilisés ; les mots d'une nouvelle identité, créés pour être affichés, ne sont pas effacés. Il efface le mot de passe une fois qu'il l'a utilisé, sauf qu'après un déverrouillage il garde le mot de passe jusqu'à ce que l'app se verrouille (section 9.1). Les mots de récupération et le mot de passe passent aussi par les écrans de l'app quand ils sont affichés ou saisis ; cette mémoire est gérée par la vue web du système et ne peut pas être verrouillée ni effacée par l'app.
- **Un mot de passe perdu sans mots de récupération.** Il n'y a pas de serveur ni de réinitialisation qui se passe des mots de récupération. L'identité, et chaque paquet scellé uniquement vers elle, ne peuvent plus être ouverts.
- **Les copies non chiffrées.** Le fichier d'origine reste où il était après le chiffrement, et les fichiers ouverts sont des fichiers normaux. Les supprimer revient à la personne. Sur les SSD, supprimer ou écraser n'assure pas que les anciennes données ont disparu.
- **Les anciens formats.** Les fichiers créés avant la v3 gardent leurs protections plus anciennes : leurs signatures ne couvrent pas le contenu, et ils s'affichent toujours comme venant d'un expéditeur inconnu.
- **L'arrêt de l'app pendant l'ouverture d'un fichier.**
  Sur Mac et Windows, si l'app elle-même est arrêtée pendant une ouverture (un plantage ou un arrêt forcé), un fichier ou un dossier temporaire nommé `.forge-partial-…` (caché sur Mac, visible sur Windows) reste dans le dossier de destination jusqu'à ce que l'app redémarre et le supprime (section 4.8). Il contient la partie déjà déchiffrée, avant le contrôle des signatures. D'ici là, toute personne qui peut lire ce dossier peut le lire ; si le dossier ne peut pas être atteint à ce démarrage, l'élément reste et l'app indique où il se trouve. Une fermeture normale le supprime immédiatement. Sur iPhone, iPad et Android, l'app ouvre les fichiers dans son propre dossier privé et le vide à chaque démarrage, donc rien n'est laissé dans un dossier que la personne peut voir.
- **Un paquet fabriqué qui épuise la mémoire ou le stockage.**
    Un paquet fabriqué peut se décompresser en bien plus que sa propre taille. L'app l'arrête avant que l'appareil ne manque d'espace (section 4.8) et supprime ce qu'elle a écrit, mais d'ici là il occupe le stockage ou la mémoire de l'appareil, et d'autres apps peuvent brièvement en avoir moins. Les notes au nouveau format sont contrôlées par rapport à leurs signatures avant d'être décompressées. Les fichiers et dossiers au nouveau format sont écrits à mesure qu'ils sont lus et contrôlés à la fin ; les paquets aux formats plus anciens (engine 1 et engine 2) ont une signature sur l'en-tête seulement, pas sur leur contenu. N'importe qui peut créer un tel paquet pour toute personne dont il a le DID ou la carte de contact.
- **Un futur ordinateur quantique, pour les identités dont l'ancien DID a été partagé.** Pour une identité dont le DID ou la carte de contact d'avant la v3 a été partagé, et pour chaque fichier engine 1 dont l'en-tête nomme ce DID, un ordinateur quantique assez puissant pourrait retrouver la graine et toutes les clés, et ouvrir ce qui a été scellé vers cette identité. De nouveaux mots de récupération (une nouvelle identité) sont la seule solution (« Une faiblesse trouvée et corrigée avant la sortie », ci-dessus). Il en va de même pour un fichier envoyé à un contact que l'app ne connaît que par une ancienne carte, même par un expéditeur en v3 : cet emplacement est scellé vers l'ancien DID du contact (section 3.2). Mettre à jour le contact avec sa nouvelle carte ne supprime pas ce risque, car sa graine, et avec elle ses nouvelles clés, peut être retrouvée à partir de cet ancien DID ; seul le contact, en créant une nouvelle identité et en partageant sa carte, le supprime pour les fichiers suivants.
- **Ni confidentialité persistante ni révocation.** Les fichiers sont scellés vers les clés de longue durée de chaque destinataire, créées à partir de la graine (seul le côté expéditeur de chaque emplacement est nouveau), donc toute personne qui obtient plus tard les 24 mots de récupération ou la graine peut ouvrir chaque fichier enregistré envoyé à cette identité. Une identité divulguée ne peut être ni révoquée ni renouvelée, sauf en créant une nouvelle identité, et les anciens fichiers restent lisibles avec l'ancienne.
- **Les faiblesses encore inconnues** dans les algorithmes ou les bibliothèques utilisés. La conception hybride limite les dégâts d'un algorithme cassé, pour les identités non concernées par la limite ci-dessus ; elle ne peut pas exclure des failles dans les deux.

### 8.3 Ce qui est visible sans la clé (un paquet v3)

| | Sans la clé |
|---|---|
| Contenu du fichier et nom d'origine | Masqués |
| Fichier ou dossier | Masqué (une note circule sous forme de texte, donc elle montre qu'il s'agit d'une note) |
| À qui il est destiné, qui l'a signé | Masqué |
| Combien de personnes peuvent l'ouvrir | Seulement le palier arrondi : 4, 8, 16, 32, 64, puis des multiples de 64 |
| Combien de destinataires sont sur une ancienne carte | Visible, exactement (pas lesquels) : le bourrage n'ajoute jamais d'emplacements d'ancienne carte, donc ce nombre n'est pas caché. Il diminue à mesure que les gens partagent leur nouvelle carte |
| Longueur du nom d'origine | Seulement le palier des métadonnées (512 octets, 1 KiB, 2 KiB, ...) |
| Taille | Visible : la taille totale du fichier, d'où la taille compressée du contenu peut être déduite exactement (l'en-tête, les 21 octets d'encadrement de chaque fragment et le bloc de fin de 7 331 octets ont une taille connue) |
| Qu'il s'agit d'un fichier Doughnut Forge, engine 3, suite 1 | Visible |
| Dates | Aucune à l'intérieur, sauf dans un dossier (la date de dernière modification de chaque fichier, lisible uniquement par les destinataires) |

<details class="checked">
<summary>Comment cela est contrôlé</summary>

Les protections de la section 8.1 sont chacune testées dans la section indiquée à côté d'elles. En plus, des tests automatisés parcourent les octets stockés d'un paquet v3 complet, de ses emplacements, de son engagement et de son bloc de fin, d'une carte v2 et d'un blob d'identité en version 2, et contrôlent qu'aucun d'eux ne partage une suite de 8 octets avec un secret. Pour le paquet complet, ces secrets sont la clé du paquet, les trois sous-clés créées à partir d'elle, la graine de l'expéditeur et les secrets Ed25519, ML-DSA-87, ML-KEM-768 et ML-KEM-1024 créés à partir d'elle, ainsi que la graine du destinataire et ses secrets ML-KEM ; pour la carte v2, la graine et ses secrets Ed25519, ML-DSA-87 et ML-KEM-1024 ; pour le blob d'identité, la graine et la clé créée à partir du mot de passe. Les longueurs fabriquées et les réglages Argon2 hors limites sont refusés avant tout travail, sans que l'app plante.

</details>

---

## 9. Différences entre plateformes

**En bref.** La cryptographie est la même sur toutes les plateformes : un seul cœur partagé, les mêmes formats et les mêmes octets. Ce qui diffère, c'est la façon dont chaque plateforme protège les fichiers de l'app et le fonctionnement du déverrouillage par empreinte digitale ou par visage. Android protège les fichiers de l'app autrement que l'iPhone, et ce document ne revendique pas pour Android la protection des fichiers de l'iPhone.

### 9.1 Partout pareil

- Un seul cœur Rust effectue toute la cryptographie sur toutes les plateformes : le même code, les mêmes formats, les mêmes octets. Un paquet, une carte ou une identité créés sur une plateforme s'ouvrent sur toutes les autres.
- Le blob d'identité, le carnet de contacts chiffré et le fichier de réglages ont le même format partout.
- Tant que l'app est déverrouillée, la graine est conservée dans une mémoire protégée par libsodium et effacée quand l'app se verrouille. Le cœur garde aussi le mot de passe, en mémoire ordinaire, et l'efface quand l'app se verrouille.
- Les mots de récupération restaurent la même identité sur n'importe quelle plateforme.

### 9.2 Où l'identité est gardée, et comment fonctionne le déverrouillage

| Plateforme | Blob d'identité | Déverrouillage | Protection supplémentaire de la plateforme |
|---|---|---|---|
| **iPhone et iPad** | Dans le fichier de réglages de l'app | Mot de passe, ou Face ID / Touch ID si activé. Le mot de passe (pas la graine) est alors gardé dans le trousseau d'iOS, sur cet appareil uniquement, lisible seulement pendant que l'appareil est déverrouillé ; iOS le libère après Face ID, Touch ID ou le code de l'appareil. | Chaque fichier de l'app utilise la protection des données d'iOS de niveau « Complete » : illisible pendant que l'appareil est verrouillé. Fichier de réglages exclu des sauvegardes. Écran de confidentialité dans le sélecteur d'apps. |
| **Android** | Dans le fichier de réglages de l'app, dans le dossier privé de l'app | Mot de passe, ou déverrouillage par empreinte digitale ou par visage quand le téléphone a une biométrie forte enregistrée. Le mot de passe est gardé chiffré sous une clé de l'Android Keystore qui exige, à chaque utilisation, une empreinte digitale ou un visage reconnus par une biométrie forte, sans repli sur le code PIN du téléphone. L'ajout d'une nouvelle empreinte ou d'un nouveau visage rend cette clé inutilisable, et l'app demande alors le mot de passe en expliquant pourquoi. | Stockage chiffré par identifiants (credential-encrypted) : illisible après un redémarrage jusqu'au premier déverrouillage du téléphone, mais lisible pendant le verrouillage après cela. Aucune sauvegarde de l'app ni transfert d'appareil à appareil. Les versions de production bloquent les captures et les enregistrements d'écran. |
| **Mac** | Dans le fichier de réglages de l'app | Mot de passe uniquement | macOS App Sandbox. Fichier de réglages exclu des sauvegardes Time Machine. |
| **Windows** | Dans le fichier de réglages de l'app | Mot de passe uniquement | Aucune propre à l'app. |
| **Linux** | Linux n'est pas encore une plateforme prise en charge ; rien n'est revendiqué pour elle. | | |

### 9.3 Android n'est pas iOS

Android n'a pas d'équivalent de la classe de protection des données d'iOS que l'iPhone utilise pour les fichiers de l'app. Sur un téléphone Android verrouillé mais déverrouillé au moins une fois depuis son dernier redémarrage, un attaquant capable de contourner l'isolation des apps propre à Android (un téléphone rooté ou exploité) peut lire les fichiers de l'app. Les paquets, le blob d'identité et le carnet de contacts restent chiffrés par l'app et exigent les clés ou le mot de passe de la personne. Le DID et le nom affiché dans le fichier de réglages ne le sont pas, et un fichier que l'app vient d'ouvrir peut être lu dans son dossier privé jusqu'à ce que l'app le vide (quand la fenêtre de déchiffrement se ferme, après que le fichier a été partagé ou enregistré, ou au démarrage suivant). Rien dans les textes de l'app ne revendique pour Android une protection des données de type iOS.

Sur Android, si la System WebView du téléphone est antérieure à la version 111, l'app affiche uniquement un écran demandant à la personne de la mettre à jour depuis Google Play ; son bouton ouvre Google Play, et l'app elle-même n'établit aucune connexion.

### 9.4 Biométrie sur ordinateur

Le code du déverrouillage biométrique (empreinte digitale ou visage) sur ordinateur existe mais il est désactivé : le cœur Rust refuse de libérer un mot de passe enregistré sur ordinateur, et les écrans ne le proposent pas sur Mac ni sur Windows.

### 9.5 Les mêmes octets sur tous les processeurs

Une bibliothèque peut, dans de rares cas, calculer des résultats différents sur des processeurs différents. Les tests post-quantiques (section 11) sont donc exécutés sur chaque famille de processeurs pour laquelle l'app est livrée : Mac arm64 (tous les tests), Mac x86_64 et l'iOS Simulator (les données de test du NIST, la comparaison avec libcrux, les tests de clés, de format et de modification ; les fichiers de test v3 figés), Android arm64 et armv7 (les mêmes tests, exécutés sur un Pixel 6a, avec les données de test contrôlées fichier par fichier par rapport à la copie de la machine de compilation avant l'exécution, et le nombre de vecteurs de test et de fichiers contrôlés comparé), et Windows x86_64 (les mêmes tests, exécutés dans la version de production sous Windows avant que l'app Windows soit créée). Le matériel iPhone et iPad est contrôlé au moyen de l'app elle-même : avec la 3.0.0, les fichiers chiffrés sur un Mac et sur un téléphone Android s'ouvrent sur un iPhone et un iPad, et les fichiers chiffrés sur ces appareils s'ouvrent sur les autres.

### 9.6 Durée du déverrouillage

Durée médiane d'une exécution d'Argon2id au réglage v2 (256 MiB, 3 passes, 1 voie), cinq exécutions chacune : Mac arm64 355 ms ; émulateur Android (arm64) 440 ms ; iOS Simulator 793 ms ; Pixel 6a 597 ms avec la version 64 bits que le téléphone exécute, et 2 304 ms avec la version 32 bits, que seuls les téléphones sans prise en charge du 64 bits exécutent. La durée sur un vrai iPhone n'a pas été mesurée séparément. Les téléphones plus lents prennent plus de temps ; le réglage est stocké dans le blob, donc rien ne casse.

<details class="checked">
<summary>Comment cela est contrôlé</summary>

Des tests automatisés lisent les réglages et le code de l'app Android. Ils contrôlent que les versions de production bloquent les captures et les enregistrements d'écran et désactivent la sauvegarde de l'app et le transfert d'appareil à appareil. Ils contrôlent aussi que les versions de production omettent les autorisations d'utiliser Internet et de voir les connexions réseau. Le déverrouillage par empreinte digitale ou par visage est contrôlé pour s'assurer qu'il exige une biométrie forte à chaque utilisation. Sur Mac, iPhone et iPad, des tests contrôlent que le fichier de réglages est marqué pour être exclu des sauvegardes. Le chemin biométrique sur ordinateur est contrôlé pour s'assurer qu'il est refusé dans le cœur. Les durées de déverrouillage ont été mesurées à la main, cinq exécutions sur chaque plateforme, et c'est la médiane qui est indiquée.

</details>

---

## 10. Aléa

**En bref.** Chaque valeur aléatoire que l'app utilise pour la v3, comme les clés, vient directement du générateur aléatoire sécurisé du système d'exploitation, par une seule petite partie de l'app. Si le système d'exploitation ne peut pas fournir d'octets aléatoires, l'opération s'arrête ; l'app ne se rabat jamais sur quoi que ce soit de plus faible.

### 10.1 Une seule source

Chaque valeur aléatoire qu'utilise le code v3 vient du générateur aléatoire sécurisé du système d'exploitation, par un seul petit module construit sur la bibliothèque `getrandom`. Chaque tirage va directement au système d'exploitation ; rien n'est initialisé à partir d'une graine, rien n'est mis en cache, et aucun tirage n'est réutilisé pour deux usages. Si la source du système d'exploitation échoue, l'opération échoue ; elle ne se rabat jamais sur des octets plus faibles. Le module contrôle aussi que la source répond avant le début d'une tâche, pour qu'une tâche échoue avant de commencer plutôt qu'en cours de route.

### 10.2 Ce qui est tiré

| Valeur | Octets | Quand |
|---|---|---|
| Clé du paquet (DEK) | 32 | chaque paquet |
| file_salt | 32 | chaque paquet |
| Identifiant de progression (non stocké) | 16 | chaque paquet |
| Secret X25519 éphémère | 32 | chaque emplacement, vrai ou factice |
| Aléa d'encapsulation ML-KEM m | 32 | chaque emplacement, vrai ou factice |
| Graine de clé ML-KEM-1024 jetable | 64 | chaque emplacement factice |
| Secret X25519 jetable | 32 | chaque emplacement factice |
| Valeur enveloppée factice | 32 | chaque emplacement factice |
| Tirages du mélange | 4 chacun, plus en cas de rejet | chaque paquet |
| Aléa de la signature hedged ML-DSA | 32 | chaque signature de paquet et chaque carte |
| Sel et nonce du blob d'identité v2 | 16 + 12 | chaque enveloppement |
| Graine d'une nouvelle identité | 32 | chaque nouvelle identité |
| Nonce du carnet de contacts | 12 | chaque enregistrement du carnet de contacts |
| Positions du contrôle des mots de récupération | 1 par position, plus en cas de rejet | chaque contrôle des mots de récupération |
| Nom de la sortie temporaire (`.forge-partial-…`) | 8 | chaque fichier ou dossier temporaire |
| Dossier des fiches de chaque exécution de l'app | 8 | chaque démarrage |
| Nom du dossier de réception d'un fichier partagé vers l'app (Android) | 16 | chaque fichier partagé vers l'app ou choisi |

<details class="checked">
<summary>Comment cela est contrôlé</summary>

Des tests automatisés scellent de nombreux emplacements de clé et blobs d'identité et contrôlent que chaque valeur aléatoire est nouvelle à chaque fois et que des valeurs tirées pour des usages différents ne partagent aucun octet. La source d'aléa est contrôlée pour s'assurer qu'elle répond et qu'elle donne une sortie différente à chaque fois.

</details>

---

## 11. Tests

**En bref.** Chaque modification de la cryptographie a été écrite en commençant par les tests. Les algorithmes post-quantiques sont contrôlés avec les données de test du NIST lui-même et comparés à une seconde implémentation indépendante. Des fichiers d'exemple dans chaque format antérieur que l'app lit encore sont gardés avec les tests, et chaque nouvelle version doit les ouvrir.

### 11.1 Données de test du NIST

Un sous-ensemble des vecteurs de test ACVP du NIST (des réponses connues publiées, récupérées le 13 novembre 2026, avec leur source et le hachage du fichier NIST complet consignés) est exécuté pour ML-KEM-768 et ML-KEM-1024 (génération de clés, encapsulation, décapsulation) et ML-DSA-87 (génération de clés, signature, contrôle des signatures). Les fichiers de données de test sont épinglés par leur hachage.

### 11.2 La comparaison avec libcrux

Le code RustCrypto de l'app est comparé à libcrux, une implémentation indépendante utilisée uniquement dans les tests. Pour 3 graines fixes et 200 nouvelles graines aléatoires chacune, les deux doivent donner des clés publiques, des textes chiffrés et des secrets partagés ML-KEM-768 et ML-KEM-1024 identiques, ouvrir les textes chiffrés l'une de l'autre et s'accorder sur le résultat du rejet implicite de FIPS 203 pour un texte chiffré modifié ; et donner des clés publiques et des signatures ML-DSA-87 identiques à partir de la même graine et du même aléa, chacune acceptant les signatures de l'autre, et RustCrypto les refusant pour un autre message. libcrux, en dérivant de son côté les nouvelles clés de l'identité, doit aussi obtenir les mêmes clés.

### 11.3 Fichiers de test figés, épinglés par leur hachage

Chaque format antérieur que l'app lit encore a des fichiers de test figés, créés une seule fois par un générateur et jamais régénérés : paquets engine 1 et engine 2, blobs d'identité, mots de récupération, carnets de contacts, fichiers de réglages et une carte v1. La v3 ajoute des paquets figés (une note, un fichier avec un destinataire à ancienne carte, un dossier qui s'étend sur deux fragments), une carte v2, un blob d'identité v2 et un paquet scellé vers la carte v2 d'une seconde personne, et, pour la correction de clés de la section 8, une carte v2 créée avec les nouvelles clés, des paquets (engine 2 et v3) scellés vers les nouvelles clés, et les nouvelles clés et les nouveaux DID attendus des identités de test. Le SHA-256 de chaque fichier figé est épinglé, et les tests échouent si un fichier n'est pas épinglé ou s'il est modifié. Chaque version ultérieure doit continuer à tous les ouvrir.

### 11.4 Tests de modification

Chacun de ces cas est refusé, et rien n'est gardé : un paquet coupé à chaque limite de fragment, à l'intérieur d'un fragment, au bloc de fin et un octet avant la fin ; un octet après le bloc de fin ; toutes les autres valeurs du drapeau de chaque fragment ; un octet modifié dans le sel, un emplacement, l'engagement, les métadonnées, la longueur, le texte chiffré et le tag d'un fragment, et le bloc de fin ; une suite inconnue ; des longueurs fabriquées ; un nombre d'emplacements qui n'est pas un nombre arrondi ; un destinataire qui reconstruit le contenu sous les signatures du signataire ; un paquet qui contient deux clés ; un emplacement déplacé vers un autre fichier ; une fausse clé X25519 de petit ordre ; une clé de destinataire modifiée.

### 11.5 Tests de format et d'aller-retour

La structure est contrôlée octet par octet, avec les règles de bourrage, les emplacements factices, l'équité du mélange, le fait que deux scellements du même fichier ne partagent rien d'autre que la structure, et le fait que les paquets ne s'ouvrent que pour leur expéditeur et leurs destinataires.

### 11.6 Tests de fuite

Les octets stockés d'un paquet v3 (en-tête, emplacements, engagement, bloc de fin), d'une carte v2 et d'un blob d'identité v2 sont contrôlés pour s'assurer qu'ils ne partagent aucune suite de 8 octets avec un secret : pour le paquet complet, la clé du paquet, les trois sous-clés créées à partir d'elle, la graine de l'expéditeur et les secrets Ed25519, ML-DSA-87, ML-KEM-768 et ML-KEM-1024 créés à partir d'elle, ainsi que la graine du destinataire et ses secrets ML-KEM ; pour la carte v2, la graine et ses secrets Ed25519, ML-DSA-87 et ML-KEM-1024 ; pour le blob d'identité, la graine et la clé créée à partir du mot de passe.

### 11.7 Revues

Chaque partie du travail a été relue par un relecteur IA qui n'avait pas vu le travail, et chaque problème trouvé par ces revues a été corrigé ou signalé au développeur avant l'intégration du travail. Avant la sortie, un nouveau relecteur IA a relu l'ensemble de la version, avec un second passage qui a lu en entier le code qui lit et écrit les fichiers v3, et une autre revue IA a cherché tout ce que les dernières modifications avant la sortie avaient cassé. Ce sont des revues internes, menées par des relecteurs IA, et non un audit externe : aucun audit par des cryptographes humains n'a encore eu lieu.

### 11.8 Contrôles complets

Les contrôles complets ont réussi pour la 3.0.0 sur le Mac, avec les tests Android. Sous Windows, les mêmes tests sont exécutés dans la version de production avant que l'app Windows soit créée.

<details class="checked">
<summary>Comment cela est contrôlé</summary>

Les tests décrits ici sont gardés avec le code de l'app. Les tests qui couvrent une modification sont exécutés avec cette modification, et l'ensemble complet est exécuté sur les plateformes listées à la section 9.5 avant la sortie. Les fichiers de test figés sont épinglés par leur hachage, donc un fichier modifié ou régénéré fait échouer les tests.

</details>

---

## 12. Compatibilité avec les anciens formats

**En bref.** Chaque fichier `.vlt2`, et chaque identité, mot de récupération et contact créés par une version antérieure, continuent de fonctionner, sans nouvelle étape. Le seul changement visible : le DID et le code de contact de chaque identité changent une fois (section 2.3), donc les contacts ont besoin de la nouvelle carte pour que les fichiers affichent le nom de l'expéditeur. Les anciens fichiers ne sont jamais modifiés. Les nouveaux fichiers ne s'ouvrent pas dans les anciennes versions de l'app, qui affichent une erreur (en 2.0.0, « Opération non terminée ») et ne modifient rien ; il suffit de mettre à jour vers la v3, dès qu'elle est disponible dans la boutique d'apps de la personne.

### 12.1 Ce qui continue de fonctionner

| Ce qu'une personne a | Après la v3 |
|---|---|
| Paquets créés avant la v3 (engine 1 et engine 2 ; leur nom se termine par `.vlt2`, comme celui des fichiers v3) | S'ouvrent comme avant, pour toujours. Affichés comme « Expéditeur non affiché », avec « Ce fichier a été créé avec une ancienne version de Doughnut Forge et n'indique donc pas qui l'a envoyé. », même venant d'un contact ou de la personne. |
| Blob d'identité v1 | Se déverrouille comme avant ; réenveloppé en v2, lié au nouveau DID, au déverrouillage suivant, sans nouvelle étape |
| 24 mots de récupération | Inchangés ; la restauration donne la même graine, le nouveau DID et toutes les clés |
| Le DID, la carte de contact et le code de contact de la personne | Changent une fois, au premier déverrouillage en v3 (section 2.3). Les fichiers scellés vers l'ancienne carte s'ouvrent toujours. Les contacts qui ont l'ancienne carte ont besoin de la nouvelle avant que les fichiers de la personne puissent afficher son nom |
| Carnet de contacts | S'ouvre comme avant ; seulement de nouveaux champs facultatifs |
| Cartes de contact v1 | S'importent comme avant ; les fichiers de ces contacts s'affichent comme venant d'un expéditeur inconnu jusqu'à ce qu'ils partagent une carte v2 |
| Contacts enregistrés | Gardés, et il est toujours possible de leur envoyer des fichiers (un emplacement ML-KEM-768 scellé vers l'ancien DID). Choisir une carte v2 avec un nouveau DID dans « Mettre à jour la carte de contact » remplace le contact, en gardant son nom ; comparez son code de contact. |
| Réglages d'empreinte digitale, de visage, de Face ID et de Touch ID | Inchangés |

### 12.2 Ce qui se passe à l'enregistrement

L'app ne réécrit jamais un paquet existant. Chaque paquet qu'elle crée à partir de la v3 est un paquet v3, y compris quand une personne ouvre un ancien fichier et le chiffre de nouveau. Les anciens fichiers sur le disque ne sont jamais modifiés.

### 12.3 Les anciennes apps et les nouveaux fichiers

- Une ancienne app ne peut pas ouvrir les paquets v3 ni un blob d'identité v2, et refuse une carte v2 comme version non prise en charge (contrôlé dans le code de la version de production ; le contrôle de compatibilité ascendante ne teste pas les cartes). Rien n'est écrit et rien n'est perdu.
- Les quatre versions publiées contrôlées, 2.0.0 (la version de production), 0.4.44, 0.4.42 et 0.4.41, refusent chacune un paquet v3 et n'écrivent rien. (Contrôlé en exécutant le moteur de chacune sur Mac avec chaque paquet v3 figé : chacune échoue avec une erreur qui nomme l'engine non pris en charge et n'écrit rien dans la destination ni à côté du fichier.) À partir de cette version, un fichier provenant d'une version encore plus récente est signalé comme « Créé avec une version plus récente ».
- Un blob d'identité v2 dans une ancienne app (possible seulement en revenant à une version antérieure sur une machine de test) échoue comme un mauvais mot de passe ; les mots de récupération restaurent toujours l'identité.
- La v3 arrive dans chaque boutique d'apps séparément, à mesure que chaque boutique la rend disponible. Tant qu'elle n'est pas arrivée dans la boutique d'une personne, l'app de cette personne ne peut pas ouvrir les fichiers v3, comme décrit ci-dessus, et rien n'est perdu ; après la mise à jour, les mêmes fichiers s'ouvrent.

<details class="checked">
<summary>Comment cela est contrôlé</summary>

Des fichiers figés de chaque format antérieur encore lu (paquets engine 1 et engine 2, blobs d'identité en version 1, mots de récupération, carnets de contacts, fichiers de réglages et une carte v1) sont gardés sans modification et ouverts par les tests de chaque nouvelle version. Des fichiers créés par le code de la version précédente sont aussi gardés et ouverts, dossiers compris. Des tests contrôlent qu'un paquet, une carte ou une identité provenant d'une version plus récente est signalé comme « Créé avec une version plus récente », et qu'une ancienne app lit le nom d'une identité en version 2 puis échoue à la déverrouiller, comme le ferait un mauvais mot de passe. La version de production, 2.0.0, et trois versions antérieures, 0.4.44, 0.4.42 et 0.4.41, sont chacune contrôlées pour s'assurer qu'elles refusent chaque fichier de test v3 figé avec une erreur qui nomme l'engine non pris en charge, sans rien écrire dans la destination ni à côté du fichier, tout en ouvrant toujours les fichiers créés par le code actuel dans les formats qu'elles connaissent.

</details>

---

## 13. Bibliothèques

**En bref.** Doughnut Forge utilise des bibliothèques open source bien connues pour chaque algorithme et n'écrit pas ses propres algorithmes de chiffrement. La façon dont elles sont combinées (sections 4 à 6) est le code propre à l'app.

D'après la liste verrouillée des versions de bibliothèques de l'app pour la version 3.0.0.

| Usage | Bibliothèque | Version |
|---|---|---|
| AES-256-GCM | aes-gcm (RustCrypto) | 0.10.3 |
| Argon2id | argon2 (RustCrypto) | 0.5.3 |
| ML-KEM-768 et ML-KEM-1024 | ml-kem (RustCrypto) | 0.3.2 |
| ML-DSA-87 | ml-dsa (RustCrypto) | 0.1.2 |
| X25519 | x25519-dalek | 2.0.1 |
| Ed25519 | ed25519-dalek | 2.2.0 |
| Curve25519 | curve25519-dalek | 4.1.3 |
| HKDF | hkdf (RustCrypto) | 0.12.4 |
| SHA-256 et SHA-512 | sha2 (RustCrypto) | 0.10.9 |
| Comparaison en temps constant | subtle | 2.6.1 |
| Source aléatoire du système d'exploitation | getrandom | 0.2.17 (le module de hasard propre à l'app ; d'autres bibliothèques ajoutent aussi 0.3.4 et 0.4.3 à la compilation) |
| Mots de récupération | bip39 | 2.2.2 |
| Secrets en mémoire | secrets (libsodium) | 1.3.0 |
| Effacement des secrets en mémoire | zeroize | 1.9.0 |
| Compression | zstd | 0.13.4 |
| Comparaison de test uniquement, jamais dans l'app | libcrux-ml-kem, libcrux-ml-dsa | 0.0.11 |

<details class="checked">
<summary>Comment cela est contrôlé</summary>

Les versions ci-dessus sont lues dans la liste verrouillée des bibliothèques de l'app, qui fixe la version exacte de chaque bibliothèque dans chaque build. Un test automatisé contrôle que les bibliothèques de compression restent à des versions égales ou supérieures à celles qui corrigent leurs avis de sécurité publiés. Les bibliothèques post-quantiques sont contrôlées avec les données de test du NIST et libcrux, comme décrit à la section 11.

</details>

---

## Glossaire

- **AES-256-GCM.** Un algorithme de chiffrement largement utilisé qui chiffre des données et ajoute un tag de 16 octets, si bien que toute modification des données chiffrées les empêche de s'ouvrir. « 256 » est la longueur de la clé en bits.
- **Argon2id.** Une fonction d'étirement de mot de passe qui fait coûter à chaque tentative une quantité fixe de temps et de mémoire.
- **Données associées (AAD).** Des données supplémentaires qui ne sont pas chiffrées mais qui sont liées à un message chiffré, si bien que les modifier empêche le message de s'ouvrir.
- **BIP-39.** Une norme publiée pour écrire un secret sous forme de liste de mots.
- **Carte de contact.** Un petit fichier (`.vltc2`) qui contient le nom et les clés publiques d'une personne, et qu'elle partage pour que d'autres puissent lui envoyer des fichiers.
- **Code de contact.** 16 caractères créés à partir du DID d'une identité et, pour une nouvelle carte, de ses deux clés de signature. Deux personnes le comparent en personne ou lors d'un appel pour s'assurer qu'une carte est la bonne.
- **DEK, clé du paquet.** La clé aléatoire qui protège un fichier. Elle est verrouillée séparément pour chaque personne à qui le fichier est destiné.
- **DID.** Identifiant décentralisé (decentralised identifier) : le nom public d'une identité, qui nomme ses clés publiques X25519 et ML-KEM-768.
- **Ed25519.** Un schéma de signature classique largement utilisé.
- **Clé éphémère.** Une clé créée spécialement pour un seul usage, puis jetée.
- **Hachage (SHA-256, SHA-512).** Une fonction qui transforme n'importe quelle entrée en une empreinte courte, de longueur fixe ; changer un seul octet de l'entrée change complètement l'empreinte.
- **HKDF.** Une fonction standard qui transforme un secret en plusieurs clés indépendantes, chacune liée à sa propre étiquette.
- **Hybride.** Une méthode classique et une méthode post-quantique utilisées ensemble, si bien qu'un attaquant doit casser les deux. La section 8 donne une limite, pour les identités dont le DID d'avant la v3 a été partagé.
- **Engagement de clé.** Une valeur stockée dans un fichier qui le lie à exactement une clé, si bien qu'un fichier ne peut pas être conçu pour s'ouvrir différemment pour différentes personnes.
- **Emplacement de clé.** La partie de l'en-tête d'un fichier qui contient la clé du fichier, verrouillée pour une personne.
- **ML-DSA-87.** Le schéma de signature post-quantique normalisé par le NIST dans FIPS 204, à son réglage de force le plus élevé.
- **ML-KEM-768, ML-KEM-1024.** L'échange de clés post-quantique normalisé par le NIST dans FIPS 203. 1024 est le réglage de force le plus élevé.
- **NIST.** Le National Institute of Standards and Technology américain, qui publie les normes post-quantiques utilisées ici.
- **Nonce.** Un « nombre utilisé une seule fois » : une valeur qui ne doit jamais se répéter sous la même clé.
- **Post-quantique.** Conçu pour résister aux attaques des futurs ordinateurs quantiques.
- **Mots de récupération.** Les 24 mots qui sont la graine, notée par écrit.
- **Sel.** Une valeur aléatoire mêlée lors de la création d'une clé, pour que le même mot de passe ou le même secret donne une clé différente à chaque fois.
- **Graine.** Le secret unique de 32 octets à partir duquel chaque clé d'une identité est créée.
- **Canal auxiliaire.** Une information qui fuit de la façon dont un appareil fonctionne (durée des opérations, consommation électrique, mémoire) plutôt que de ce qu'il produit.
- **Signature.** Une valeur créée avec une clé privée, que toute personne qui a la clé publique correspondante peut contrôler, et qui montre que les données signées n'ont pas changé depuis leur signature.
- **X25519.** Un échange de clés classique largement utilisé, fondé sur les courbes elliptiques.
- **Zstandard.** Une méthode de compression, utilisée avant le chiffrement pour rendre les fichiers plus petits.
