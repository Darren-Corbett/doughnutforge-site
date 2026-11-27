---
title: Libro blanco de seguridad de Doughnut Forge
description: "Cómo protege Doughnut Forge archivos, claves e identidades: primero con palabras sencillas, luego con todo el detalle técnico y cómo se comprueba cada parte."
lead: Cómo protege Doughnut Forge los archivos, las claves y las identidades. Cada sección empieza con palabras sencillas y después da todo el detalle.
pdf: Descargar el libro blanco (PDF)
lang: es-MX
reference: Esto es una traducción. La versión en inglés es la de referencia.
---

## Resumen general

**Qué protege Doughnut Forge.** Doughnut Forge cifra archivos, carpetas y notas para que solo puedan abrirlos las personas a las que van destinados. Funciona en Android, iPhone y iPad, Mac y Windows. No tiene servidores, ni cuentas, ni almacenamiento en la nube. Las claves se crean en el dispositivo, los archivos se cifran en el dispositivo y nada sale del dispositivo a menos que la persona lo comparta.

**Cómo.** Cada persona tiene una sola identidad: un secreto formado por 32 bytes aleatorios, que se anota como 24 palabras de recuperación. Todas las claves de esa persona se crean a partir de él. Cuando se cifra un archivo, se bloquea con una clave nueva y propia, y después esa clave se bloquea por separado para cada persona que puede abrirlo. Cada uno de esos bloqueos usa dos métodos a la vez: uno clásico, de confianza desde hace mucho tiempo, y uno poscuántico, diseñado para resistir ataques de futuras computadoras cuánticas. Los métodos poscuánticos son estándares del NIST (el NIST es el Instituto Nacional de Estándares y Tecnología de EE. UU.). Un atacante tendría que romper los dos, con un límite: para una identidad cuyo nombre público anterior a v3 (su DID) se compartió, una futura computadora cuántica aún podría reconstruir todas las claves (sección 8, “Una debilidad encontrada y corregida antes del lanzamiento”). Además, la persona que crea cada archivo nuevo lo firma dos veces, de nuevo con un método clásico y otro poscuántico, y las firmas cubren el archivo entero. En el dispositivo, la identidad se guarda bloqueada con la contraseña de la persona, reforzada con una función lenta a propósito y que usa mucha memoria, para que adivinar contraseñas salga caro.

**Qué ve la persona.** Un archivo en el formato nuevo que se ha cambiado, cortado, reordenado o mezclado con otro archivo no se abre, y no se guarda nada de él, salvo que la persona detenga a medias la apertura de una carpeta: entonces se guardan los archivos ya terminados (sección 7.4).

En una computadora Mac o Windows, si la propia app se detiene mientras se abre un archivo (por un fallo o un cierre forzado), puede quedar una copia temporal de la parte ya abierta en la carpeta donde se estaba abriendo, hasta el siguiente inicio de la app. La app registra cada una de esas copias antes de crearla y la elimina en su siguiente inicio; cuando no puede acceder a la carpeta, le dice a la persona dónde está la copia, después de desbloquear, en cada inicio hasta que la copia desaparece (secciones 4.8 y 8.2). En iPhone, iPad y Android, la app abre los archivos en su propia carpeta privada, que vacía cada vez que se inicia.

La app indica que un contacto es el remitente solo cuando el archivo está firmado con las claves de la nueva tarjeta de ese contacto. Si no, muestra que el remitente es desconocido. El nombre solo es tan fiable como la tarjeta: compara el código de contacto.

**Contra qué no protege.**

- Un dispositivo que ya está comprometido (malware, o alguien que controla el dispositivo mientras la app está desbloqueada).
- Cualquiera que tenga las 24 palabras de recuperación, o la contraseña junto con el dispositivo; en iPhone y iPad con Face ID o Touch ID activado, también cualquiera que tenga el dispositivo y su código.
- Lo que hagan los destinatarios con un archivo una vez abierto. Los destinatarios también pueden mostrar a otros quién firmó un archivo.
- Lo que se ve desde fuera de un archivo: su tamaño, su nombre en el disco, sus fechas, dónde se guarda y cómo se envía.
- Una contraseña perdida cuando también se han perdido las palabras de recuperación. No hay servidor ni otra forma de volver a entrar.
- Una futura computadora cuántica, para una identidad cuyo DID o tarjeta de contacto anterior a v3 se compartió, para cada archivo en un formato anterior (engine 1) cuyo encabezado nombra ese DID, y para un archivo enviado a un contacto conocido solo por una tarjeta antigua, porque la clave de ese archivo está bloqueada para el DID antiguo de ese contacto (sección 3.2). Unas palabras de recuperación nuevas (una identidad nueva) son la única solución para una identidad expuesta. Actualizar un contacto con su tarjeta nueva no sirve de nada: su DID antiguo estaba en la tarjeta antigua, así que su semilla, y con ella sus claves nuevas, sigue expuesta. Lo único que protege los archivos posteriores es que el contacto cree una identidad nueva y comparta su tarjeta (sección 8).
- Cualquiera que consiga más adelante las palabras de recuperación o la semilla de una identidad. No hay secreto hacia adelante (forward secrecy) ni revocación: los archivos se sellan para las claves de larga duración de cada destinatario, creadas a partir de la semilla (solo la parte del remitente de cada ranura es nueva), así que quien consiga más adelante las 24 palabras de recuperación o la semilla puede abrir cada archivo grabado que se envió a esa identidad. Una identidad filtrada no se puede revocar ni rotar salvo creando una identidad nueva, y los archivos antiguos siguen pudiéndose leer con la antigua.
- Debilidades de los algoritmos que nadie ha encontrado todavía. Usar dos métodos a la vez limita el daño si uno se rompe (para las identidades a las que no afecta el límite anterior); no puede descartar fallos en los dos.

**Qué hay de nuevo en el formato criptográfico v3.** v3 es un formato de archivo nuevo, una tarjeta de contacto nueva, un código de contacto nuevo y una forma nueva de guardar la identidad con una contraseña. Agrega ML-KEM-1024 y ML-DSA-87 (los ajustes más fuertes de los estándares ML-KEM y ML-DSA del NIST) a cada identidad, firma el archivo entero con una firma clásica y con una poscuántica, une cada parte de un archivo a todas las demás, muestra solo un rango aproximado de para cuántas personas es un archivo y de lo largo que es su nombre (el número de destinatarios conocidos solo por una tarjeta antigua se sigue viendo con exactitud), y guarda la identidad con unos ajustes de contraseña mucho más fuertes. También crea las claves X25519 y Ed25519 de cada identidad a partir de la semilla mediante etiquetas propias, así que el DID y el código de contacto de cada identidad cambian una vez (sección 2.3). Todos los archivos `.vlt2` creados con una versión anterior se siguen abriendo.

**Sobre este documento.** Describe Doughnut Forge 3.0.0, la versión que introduce el formato criptográfico v3. Doughnut Forge no ha tenido una auditoría de seguridad externa: todavía no se ha hecho ninguna auditoría por parte de criptógrafos humanos. Las revisiones descritas en la sección 11.7 las hicieron revisores de IA. Cada sección empieza con un breve resumen en palabras sencillas, después da todo el detalle técnico y termina con “Cómo se comprueba”: qué se probó y cómo. Al final hay un glosario. En este documento, abrir un archivo significa lo que hace la función “Descifrar” de la app.

---

## 1. Principios de diseño

**En resumen.** Doughnut Forge funciona por completo en el dispositivo, crea cada clave a partir de un solo secreto y usa a la vez un método consolidado desde hace tiempo (“clásico”) y un método poscuántico para cada archivo nuevo y cada tarjeta de contacto nueva. Está construido con estándares publicados y muy usados, y rechaza cualquier archivo, tarjeta o identidad cuya estructura no coincida exactamente con su formato.

1. **Sin conexión, siempre.** La app no hace conexiones de red propias: ni cuenta, ni inicio de sesión, ni analíticas, ni informes de fallos, ni búsqueda de actualizaciones. (Apple, Google y Microsoft pueden recoger informes de fallos a través del sistema operativo cuando la persona lo permite en la configuración del propio sistema; la app no envía nada por sí misma. Para que esos informes se puedan leer, cada versión para iPhone y iPad incluye los nombres de las funciones propias de la app, que solo van a Apple, junto con la subida. La versión 3.0.0 para Mac no los incluye.) No hay ningún servidor que pueda guardar claves, ver quién habla con quién o verse obligado a entregar nada. En iPhone, iPad y Android, Doughnut Forge es gratis para descargar y usar, incluido el cifrado de texto y la apertura de todo lo que te envíen. Cifrar archivos, fotos y videos es una compra única. La compra la gestiona por completo el App Store o Google Play: la propia app de la tienda y el sistema operativo hablan con la tienda. La app pide al sistema el precio, la hoja de compra de la tienda y si la compra es de su propiedad; en Android también confirma la compra. En iPhone y iPad, la app solo cuenta las compras que el App Store ha firmado y que StoreKit ha comprobado en el dispositivo. En Android, la app comprueba en el dispositivo cada compra con la firma de Google Play, usando la clave pública de la app en Google Play. Lo hace antes de que se active el cifrado de archivos o se confirme la compra a Google Play. Una compra que no supera la comprobación no cuenta para nada. En iPhone, iPad y Android, la compra guardada se sella con una clave que se guarda en el almacenamiento seguro del dispositivo. Si el sello no coincide, el cifrado de archivos espera hasta que la tienda confirme la compra. Cifrar texto y abrir todo lo que se le envía a la persona siguen funcionando. Apple o Google ve que la cuenta de la tienda hizo la compra, como con cualquier compra; ninguna de las dos ve archivos, claves, contactos ni identidades, y la app no envía nada a ninguna de las dos. En iPhone y iPad, el registro comprobado del App Store de una primera descarga anterior a 3.0.0 también cuenta como la compra. El cifrado de archivos solo se vuelve a bloquear cuando la propia tienda indica que la compra se reembolsó o ya no es de su propiedad; cuando no se puede contactar con la tienda, no cambia nada. Cifrar texto y abrir todo lo que se le envía a la persona nunca se bloquean. Mac y Windows son apps de pago, compradas una vez en sus tiendas, sin compra dentro de la app. Lo que lo demuestra depende de la plataforma. En todas las plataformas, el código propio de la app no contiene llamadas de red ni usa ningún plugin de red, y su política de contenido solo deja que sus pantallas se conecten al propio núcleo de la app. En Android, las versiones de lanzamiento además no incluyen los permisos para usar internet y para ver las conexiones de red. Así, el propio Android bloquea cualquier conexión de la app, incluida la de la biblioteca de compras. En Mac, iPhone, iPad y Windows el sistema no bloquea las conexiones (la configuración del sandbox de la app de Mac permite conexiones salientes), así que allí depende solo del código de la app.
2. **Una identidad, a partir de un secreto.** La identidad de una persona es un único secreto aleatorio de 256 bits, llamado semilla. Cada clave privada se crea a partir de ella, así que las 24 palabras de recuperación devuelven todas las claves, en cualquier dispositivo.
3. **Híbrido por defecto.** “Híbrido” significa dos métodos usados juntos. Cada intercambio de claves (el paso que permite a un destinatario, y solo a ese destinatario, recuperar la clave de un archivo) usa a la vez un algoritmo clásico y uno poscuántico, y cada firma v3 se hace dos veces, una con cada tipo. Un atacante tiene que romper los dos, salvo para una identidad cuyo DID anterior a v3 se compartió: la sección 8 explica ese límite.
4. **Piezas estándar, sin primitivas nuevas.** Una primitiva es un componente criptográfico básico, como un cifrado. Doughnut Forge usa AES-256-GCM, X25519, Ed25519, ML-KEM (FIPS 203), ML-DSA (FIPS 204), SHA-2, HKDF y Argon2id, de bibliotecas Rust de código abierto mantenidas. Los combina; no inventa cifrados.
5. **Una clave para cada tarea.** Cada clave se usa para un solo fin, separada de todas las demás por su propia etiqueta en HKDF (una función estándar que convierte un secreto en varias claves independientes).
6. **Rechazar, no adivinar.** Un paquete v3, una tarjeta v2 o una identidad cuya estructura no coincide exactamente con su formato se rechaza. (Los metadatos sellados y la identidad guardada son JSON: sus lectores exigen sus campos e ignoran cualquier otro; secciones 4.2 y 5.2.) No se muestra en pantalla, se nombra ni se guarda nada de un archivo hasta que se han superado todas las comprobaciones (la sección 4.8 da las excepciones).
7. **Los archivos creados con versiones anteriores se abren para siempre.** Todos los formatos que la app ha escrito en un archivo `.vlt2`, v3 incluido, se siguen pudiendo leer. Ninguna palabra de recuperación cambia nunca. v3 hace una excepción con las claves: las claves X25519 y Ed25519, y con ellas el DID y el código de contacto, cambian una vez para corregir una debilidad (sección 8); los archivos sellados para las claves antiguas se siguen abriendo.
8. **El núcleo lo comprueba todo por sí mismo.** El núcleo de la app, escrito en Rust, no confía en lo que envían las pantallas de la app: lee él mismo la identidad guardada al desbloquear, y comprueba cada ruta, clave y firma. Guarda una identidad que ha creado él mismo en cuatro momentos: al crearla (después de la comprobación de las palabras de recuperación, o cuando la persona se la salta), al restaurarla, al darle una contraseña nueva o al reescribirla al desbloquear (sección 5.3). Aparte de borrarla cuando la persona elimina la identidad (“Eliminar identidad”, que el núcleo solo permite mientras esa identidad está desbloqueada), el único otro cambio que guarda es un nombre nuevo para la identidad guardada. El nombre es la única parte de una identidad guardada que viene de las pantallas; el núcleo lo comprueba con las reglas de nombres cuando se crea, se restaura o se cambia de nombre una identidad. Nunca guarda una identidad que envíen las pantallas, y nunca guarda encima de otra identidad guardada distinta.

<details class="checked">
<summary>Cómo se comprueba</summary>

Unas pruebas automáticas leen la configuración de la app de Android para comprobar que las versiones de lanzamiento no incluyen los permisos para usar internet y para ver las conexiones de red. La biblioteca de compras añadiría los dos. La política de contenido de la app, definida en su configuración, solo deja que sus pantallas se conecten al propio núcleo de la app; ninguna prueba automática la lee. Unas pruebas automáticas comprueban que los comandos de desbloqueo no toman ninguna identidad de las pantallas y leen en su lugar la guardada. Otras pruebas comprueban que ningún comando guarda una identidad enviada por las pantallas; que al crear una identidad se guarda exactamente la que creó el núcleo, y solo después de la comprobación de las palabras de recuperación o después de que la persona elija saltársela; que restaurar encima de otra identidad guardada distinta se rechaza y no abre nada; y que crear y restaurar rechazan un nombre que rechazan las reglas de nombres de la app (sin contar espacios, tabulaciones y saltos de línea en los extremos: más de 64 caracteres, nada visible, o un carácter de control o de dirección) antes de crear ninguna clave o usar ninguna palabra de recuperación. Unas pruebas automáticas comprueban que el núcleo de la app rechaza el cifrado de archivos mientras está bloqueado, envíen lo que envíen las pantallas, que el texto nunca se bloquea y que en Mac y Windows nunca se bloquea nada. En iPhone y iPad, unas pruebas comprueban que un registro comprobado del App Store de una primera descarga anterior a 3.0.0 cuenta como la compra. Otras pruebas comprueban también que el cifrado de archivos solo se vuelve a bloquear ante una respuesta clara de la propia tienda (en Android solo cuando Google Play responde y la compra no aparece en la lista; nunca ante un error, sin conexión o ante una respuesta poco clara), y que una compra solo se confirma cuando Google Play indica que está pagada. Otras pruebas comprueban que la compra guardada y su copia sellada siempre se escriben juntas. Una clave que no se puede leer durante un momento nunca bloquea nada. Si falta la clave o la compra guardada se cambió fuera de la app, el cifrado de archivos espera la respuesta de la tienda. Otras pruebas comprueban que cada compra en Android se comprueba con la firma de Google Play antes de que cuente o se confirme. Una compra que no supera la comprobación nunca activa el cifrado de archivos, y nunca lo vuelve a desactivar. En iPhone y iPad la comprobación es la del propio StoreKit; las pruebas cubren cómo aplica el núcleo de la app su respuesta, no el código Swift que la lee. Cada uno de los demás principios se comprueba en la sección que lo describe.

</details>

---

## 2. Claves a partir de las palabras de recuperación

**En resumen.** La identidad de una persona es un único secreto de 32 bytes aleatorios. Las 24 palabras de recuperación son ese mismo secreto escrito como palabras, así que devuelven todas las claves. v3 agrega dos claves nuevas creadas a partir del mismo secreto, y ahora crea a partir de él las dos claves clásicas mediante etiquetas propias en lugar de usar el propio secreto como clave. Nadie necesita un respaldo nuevo. El nombre público de la identidad (su DID) y su código de contacto cambian una vez, en v3.

### 2.1 La semilla

Una identidad es una semilla de 32 bytes que se obtiene de la fuente aleatoria segura del sistema operativo cuando se crea la identidad. Las 24 palabras de recuperación son esa semilla escrita con la lista de palabras en inglés de BIP-39 (una lista estándar publicada de 2,048 palabras): las palabras codifican la propia semilla, con la suma de comprobación de BIP-39, así que al restaurar con las palabras se recuperan exactamente los mismos 32 bytes.

La semilla nunca se guarda en claro. En el dispositivo solo se guarda dentro del blob de identidad, sellada con la contraseña de la persona (sección 5). Mientras la app está desbloqueada, se mantiene en memoria bloqueada y protegida (que proporciona la biblioteca libsodium) y se borra cuando la app se bloquea.

### 2.2 Qué se crea a partir de la semilla

<figure class="diagram">
<svg viewBox="0 0 810 515" role="img" aria-labelledby="keys-title">
<title id="keys-title">Cada clave se crea a partir de la semilla, y la semilla son las 24 palabras de recuperación</title>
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
<text x="110" y="35" text-anchor="middle">24 palabras de recuperación</text>
<text x="122" y="80" font-size="12" fill="#64748b">BIP-39: los mismos 32 bytes</text>
<text x="110" y="125" text-anchor="middle">Semilla (32 bytes)</text>
<text x="122" y="170" font-size="12" fill="#64748b">HKDF, etiqueta: doughnut-forge v3 x25519 secret</text>
<text x="480" y="181">Par de claves X25519 (cambia en v3)</text>
<text x="122" y="214" font-size="12" fill="#64748b">HKDF, etiqueta: doughnut-forge v3 ed25519 seed</text>
<text x="480" y="225">Clave de firma Ed25519 (cambia en v3)</text>
<text x="122" y="258" font-size="12" fill="#64748b">HKDF, etiqueta: doughnut-forge ml-kem-768 seed</text>
<text x="480" y="269">Par de claves ML-KEM-768</text>
<text x="122" y="302" font-size="12" fill="#64748b">HKDF, etiqueta: doughnut-forge v3 ml-kem-1024 seed</text>
<text x="480" y="313">Claves ML-KEM-1024 (nuevas en v3)</text>
<text x="122" y="346" font-size="12" fill="#64748b">HKDF, etiqueta: doughnut-forge v3 ml-dsa-87 seed</text>
<text x="480" y="357">Claves ML-DSA-87 (nuevas en v3)</text>
<text x="122" y="390" font-size="12" fill="#64748b">HKDF, etiqueta: doughnut-forge contact-store v1</text>
<text x="480" y="401">Clave del almacén de contactos</text>
<text x="122" y="434" font-size="12" fill="#64748b">HKDF, etiqueta: doughnut-forge contact-store id v1</text>
<text x="480" y="445">Nombre del archivo de contactos</text>
<text x="480" y="491">DID (nombre público de la identidad)</text>
</g></svg>
</figure>

| Clave | Cómo se crea | Desde | ¿Cambia en v3? |
|---|---|---|---|
| **Par de claves X25519** | HKDF-SHA256 (sin sal, la semilla, etiqueta `doughnut-forge v3 x25519 secret`) a 32 bytes, usados como secreto X25519 (la biblioteca X25519 los ajusta con clamping, como indica el RFC 7748). Antes de v3: la propia semilla era el secreto X25519 | **v3** | Cambia |
| **Clave de firma Ed25519** | HKDF-SHA256 (sin sal, la semilla, etiqueta `doughnut-forge v3 ed25519 seed`) a 32 bytes, usados como clave secreta Ed25519 (RFC 8032). Antes de v3: la propia semilla era la clave secreta Ed25519 | **v3** | Cambia |
| Par de claves ML-KEM-768 | HKDF-SHA256 (sin sal, la semilla, etiqueta `doughnut-forge ml-kem-768 seed`) a 64 bytes, usados como semilla FIPS 203 (d, luego z) | primera versión | No |
| DID | `did:forge:z` + base58 (alfabeto de Bitcoin) de los 1,218 bytes (0x12 0x01, clave pública X25519, clave pública ML-KEM-768) | primera versión | Misma estructura; cambia una vez en v3, porque su clave pública X25519 es la nueva |
| Clave del almacén de contactos | HKDF-SHA256 (sin sal, la semilla, etiqueta `doughnut-forge contact-store v1`) a 32 bytes | 0.4.x | No |
| Nombre del archivo del almacén de contactos | 8 bytes de HKDF-SHA256 (sin sal, la semilla, etiqueta `doughnut-forge contact-store id v1`) | 0.4.x | No |
| **Par de claves ML-KEM-1024** | HKDF-SHA256 (sin sal, la semilla, etiqueta `doughnut-forge v3 ml-kem-1024 seed`) a 64 bytes, usados como semilla FIPS 203 (d, luego z) | **v3** | Nueva |
| **Par de claves ML-DSA-87** | HKDF-SHA256 (sin sal, la semilla, etiqueta `doughnut-forge v3 ml-dsa-87 seed`) a 32 bytes, usados como semilla FIPS 204 (ξ) | **v3** | Nueva |

Un DID (identificador descentralizado) es el nombre público de la identidad: una cadena que cualquiera puede tener y que nombra dos de las claves públicas de la persona (X25519 y ML-KEM-768). Un par de claves es una clave privada, que se mantiene en secreto, y su clave pública, que se puede compartir.

### 2.3 Qué significa esto

- **Lo que se mantiene.** La clave ML-KEM-768, la clave del almacén de contactos y el nombre del archivo del almacén de contactos son, byte a byte, los que crea cada versión publicada que los tiene.
- **Ninguna clave que v3 publica o usa para archivos nuevos es la propia semilla.** Antes de v3, la propia semilla era el secreto X25519 y la clave secreta Ed25519. En v3, cada clave se crea a partir de la semilla mediante HKDF con una etiqueta propia. La sección 8 explica por qué (“Una debilidad encontrada y corregida antes del lanzamiento”).
- **Nadie hace un respaldo nuevo.** Las nuevas claves X25519, Ed25519, ML-KEM-1024 y ML-DSA-87 salen de la misma semilla mediante etiquetas propias, así que las palabras de recuperación que la gente ya tiene las restauran.
- **Las etiquetas nuevas se usan una vez.** Cada etiqueta nueva aparece exactamente una vez en la app y es distinta de todas las demás etiquetas.
- **Fijas para siempre.** Las cuatro etiquetas nuevas, la forma de semilla ML-KEM de 64 bytes y la forma de semilla ML-DSA de 32 bytes no pueden cambiar una vez publicado v3, porque cambiarlas cambiaría las claves de todas las identidades.
- **Los DID y los códigos de contacto cambian una vez.** Un DID sigue nombrando solo una clave pública X25519 y la clave pública ML-KEM-768, con la misma estructura. En v3 su clave pública X25519 es la nueva, creada mediante HKDF, y su clave ML-KEM-768 no cambia, así que el DID de cada identidad, y con él su código de contacto, cambia una vez, en v3. En el primer desbloqueo en v3, la identidad guardada se reescribe para nombrar el DID nuevo (sección 5.3). Las claves ML-KEM-1024 y ML-DSA-87 viajan en la tarjeta de contacto v2 (sección 6), no en el DID.
- **Los archivos antiguos se siguen abriendo.** Los archivos creados antes de v3 se sellaron para la clave X25519 antigua. La app sigue creando la clave antigua a partir de la semilla (la propia semilla, usada como secreto X25519), solo en memoria, para abrir los archivos sellados para ella (archivos creados antes de v3, y archivos nuevos de personas que aún tienen la tarjeta antigua) y para reconocer el DID antiguo, y después la descarta. Nunca se publica: nunca se pone en un DID, una tarjeta de contacto, un código de contacto ni un archivo, y la app se niega a crear una tarjeta o un código de contacto para el DID antiguo.
- **El límite.** Un DID o una tarjeta compartidos antes de v3 no se pueden retirar. Para una identidad cuyo DID antiguo se compartió, la corrección no elimina la debilidad; solo lo hacen unas palabras de recuperación nuevas (una identidad nueva) (sección 8).

<details class="checked">
<summary>Cómo se comprueba</summary>

Las identidades de prueba creadas con versiones anteriores se conservan como archivos congelados, y unas pruebas automáticas comprueban que cada clave que no cambió sigue siendo exactamente igual y que el DID antiguo se sigue reconociendo como propio de la identidad. Las nuevas claves públicas X25519 y Ed25519 y el DID nuevo se comparan con valores calculados aparte, por un generador que ejecuta HKDF por su cuenta y no mediante el código de la app. Otras pruebas comprueban que ningún valor publicado (el DID, la tarjeta v2, las claves que cubre el código de contacto, un paquete) comparte ninguna secuencia de 8 bytes con la semilla, los secretos nuevos o las claves públicas antiguas; que el código de la app usa la semilla directamente como clave en un solo módulo, el que abre y reconoce lo creado antes de v3; y simulan el ataque descrito en la sección 8: a partir de un DID antiguo, las semillas candidatas encuentran la semilla real, y a partir de un DID nuevo, ninguna lo hace. Las dos claves poscuánticas nuevas están fijadas a valores esperados concretos. Una segunda implementación independiente de ML-KEM y ML-DSA (usada solo para pruebas, nunca en la app) crea por su cuenta las claves nuevas a partir de las mismas semillas, y debe obtener claves idénticas. Una prueba también lee el código de la app para comprobar que cada etiqueta nueva se usa exactamente una vez y es distinta de todas las demás etiquetas.

</details>

---

## 3. Algoritmos, y por qué se eligió cada uno

**En resumen.** Los archivos se bloquean con AES-256, el cifrado moderno más usado. La clave de cada archivo se protege dos veces, una con un método de confianza desde hace mucho tiempo y otra con uno más nuevo diseñado para resistir futuras computadoras cuánticas, y cada archivo se firma de esas mismas dos formas. Las contraseñas se refuerzan con una función que hace que cada intento cueste tiempo y memoria. Los nombres exactos están en la tabla de abajo.

| Tarea | Algoritmo | Parámetros |
|---|---|---|
| Cifrar el contenido, los metadatos, las ranuras de clave, el bloque final y la identidad | AES-256-GCM | clave de 256 bits, nonce de 96 bits, tag de 128 bits |
| Intercambio de claves con un destinatario | X25519 + ML-KEM-1024 (ML-KEM-768 para contactos conocidos por una tarjeta antigua) | ML-KEM-1024: categoría 5 del NIST (ML-KEM-768: categoría 3); X25519 unos 128 bits clásicos |
| Firmas en archivos y tarjetas | Ed25519 + ML-DSA-87, ambas obligatorias | categoría 5 del NIST para ML-DSA-87 |
| De contraseña a clave | Argon2id | 256 MiB, 3 pasadas, 1 carril (identidades nuevas, y cada identidad después de su primer desbloqueo en 3.0.0) |
| Derivación de claves y etiquetado | HKDF-SHA256 | RFC 5869 |
| Hashes | SHA-512 (hash del encabezado, transcripción del contenido), SHA-256 (dentro de HKDF, la vinculación de la ranura, los códigos de contacto) | |

Las categorías de seguridad del NIST van de 1 a 5; la categoría 5 es la más alta, comparable en fuerza a AES-256.

### 3.1 AES-256-GCM

AES-GCM es el cifrado de su tipo con más implementaciones, es rápido en todas las plataformas en las que funciona la app y comprueba su propia salida: cada mensaje cifrado lleva un tag de 16 bytes, y cualquier cambio en los bytes cifrados o en los datos adicionales vinculados a ellos (los datos asociados) hace que falle el descifrado. La clave de 256 bits deja un amplio margen, también frente a una computadora cuántica que ejecute la búsqueda de Grover, el mejor ataque cuántico conocido contra cifrados como AES.

AES-GCM tiene dos puntos débiles conocidos, y v3 cierra los dos por diseño:

- **Un nonce repetido es fatal.** Un nonce es un “número usado una vez”: un valor que nunca debe repetirse con la misma clave. En v3, cada clave que usa un nonce fijo cifra exactamente un mensaje (cada ranura de clave, los metadatos y el bloque final); el blob de identidad usa un nonce aleatorio nuevo y una sal nueva en cada envoltura; el almacén de contactos usa un nonce aleatorio nuevo de 96 bits en cada guardado con una misma clave de larga duración, donde la probabilidad de que se repita es despreciable para el número de guardados que hace una persona; y la clave de los fragmentos usa un contador de 64 bits que se niega a dar la vuelta (sección 4.6).
- **AES-GCM no se compromete con su clave.** Se puede construir un mismo texto cifrado que se descifre con dos claves distintas. v3 guarda un compromiso con la clave del archivo en el encabezado, dentro de la parte firmada, y el lector lo comprueba antes de confiar en nada descifrado (sección 4.5).

### 3.2 X25519 + ML-KEM-1024 (y ML-KEM-768)

La copia de la clave del archivo de cada destinatario está protegida por dos intercambios de claves a la vez: X25519 (Diffie-Hellman de curva elíptica, muy estudiado y muy desplegado) y ML-KEM (el mecanismo de encapsulación de claves basado en retículos que el NIST estandarizó en FIPS 203). Los dos secretos compartidos se combinan para que el resultado esté diseñado para seguir siendo secreto mientras cualquiera de los dos siga siendo seguro (sección 4.4). X25519 protege frente a un fallo que se encuentre más adelante en un algoritmo poscuántico joven; ML-KEM protege frente a una futura computadora cuántica capaz de romper X25519. Desde v3 eso se cumple porque romper la clave X25519 de una identidad solo da esa clave, que se crea a partir de la semilla mediante HKDF, no la propia semilla. No se cumple para una identidad cuyo DID anterior a v3 se compartió, ni para los archivos engine 1 cuyo encabezado nombra ese DID antiguo: ahí una computadora cuántica podría recuperar la semilla, y con ella las claves ML-KEM (sección 8, “Una debilidad encontrada y corregida antes del lanzamiento”).

v3 usa **ML-KEM-1024** (categoría de seguridad 5 del NIST, el conjunto que nombra la suite CNSA 2.0 de la NSA de EE. UU.) para cada identidad. **ML-KEM-768** (categoría 3) se sigue usando en un solo caso: al enviar a un contacto que la app solo conoce por una tarjeta antigua (v1), cuya clave ML-KEM-1024 no tiene. La clave ML-KEM-768 de ese contacto sale de su DID. Cuando comparte una tarjeta v2, “Actualizar tarjeta de contacto” reemplaza el contacto antiguo por ella, conservando el nombre del contacto, y los archivos que se envían a ese contacto usan entonces ML-KEM-1024. Si, en cambio, la tarjeta se agrega con “Agregar contacto” como un contacto aparte, el contacto antiguo se mantiene, marcado con “Tarjeta antigua: pide una nueva”, y los archivos que se le envían siguen usando este tipo de ranura hasta que se elimine. Una ranura de este tipo tiene un límite propio: está sellada para la clave X25519 del DID antiguo del contacto, que es la semilla de ese contacto usada directamente (sección 8, “Una debilidad encontrada y corregida antes del lanzamiento”). Una computadora cuántica lo bastante grande, o una ruptura clásica de Curve25519, podría recuperar la semilla de ese contacto a partir del DID antiguo y abrir la ranura, así que para esa ranura el híbrido no da ninguna protección frente a un atacante así, aunque el remitente use v3. Actualizar el contacto con su tarjeta nueva no elimina esto: su DID antiguo estaba en la tarjeta antigua, así que su semilla, y con ella sus claves nuevas, sigue expuesta. Lo único que lo elimina para los archivos posteriores es que el contacto cree una identidad nueva (palabras de recuperación nuevas) y comparta su tarjeta.

### 3.3 Ed25519 + ML-DSA-87

Cada archivo v3 y cada tarjeta de contacto v2 llevan dos firmas sobre el mismo mensaje: Ed25519 (RFC 8032) y ML-DSA-87 (FIPS 204, categoría 5 del NIST, el conjunto de CNSA 2.0). ML-DSA-87 se usa como ML-DSA puro (la interfaz externa de FIPS 204 con una cadena de contexto), no HashML-DSA. Las dos tienen que pasar; si cualquiera falla, el archivo o la tarjeta se rechazan. Por lo tanto, un falsificador tiene que romper a la vez un esquema clásico y uno poscuántico, con el mismo límite: para una identidad cuyo DID anterior a v3 se compartió, una computadora cuántica que recupere la semilla también tiene las dos claves de firma (sección 8).

- Las firmas Ed25519 se comprueban en modo estricto, que rechaza las firmas escritas en una forma no estándar y las claves públicas de orden pequeño (claves débiles que pueden hacer que una firma pase por más de un mensaje).
- ML-DSA-87 firma y comprueba con una cadena de contexto propia para cada uso (`doughnut-forge v3 package`, `doughnut-forge card v2`), así que una firma hecha para un fin no se puede reutilizar para otro.

### 3.4 Firma ML-DSA con aleatoriedad agregada (“hedged”)

ML-DSA puede firmar de forma determinista, o “hedged”, mezclando 32 bytes aleatorios nuevos en cada firma. v3 firma siempre en modo “hedged”, con los bytes aleatorios obtenidos de la única fuente de aleatoriedad de la app (sección 10), nunca del generador propio de una biblioteca. La firma “hedged” es la opción por defecto de FIPS 204 y dificulta los ataques de fallos y de canal lateral contra la firma. La firma Ed25519 es determinista, tal como la define el RFC 8032.

### 3.5 Argon2id

La contraseña que protege la identidad se refuerza con Argon2id (RFC 9106), la variante recomendada de Argon2, la función de memoria intensiva que ganó la Password Hashing Competition. “De memoria intensiva” significa que cada intento de adivinar una contraseña necesita un gran bloque de memoria, lo que limita cuánto más rápido puede adivinar el hardware especializado. Las identidades nuevas, y cada identidad después de su primer desbloqueo en 3.0.0, usan **256 MiB de memoria, 3 pasadas y 1 carril**, con una sal nueva de 16 bytes (un valor aleatorio que hace que la clave de cada identidad guardada sea distinta, incluso con la misma contraseña) y una salida de 32 bytes (sección 5). El ajuste se eligió priorizando la fuerza sobre la velocidad, y se midió en la Mac, el emulador de Android, un Pixel 6a y el simulador de iOS (sección 9.6).

### 3.6 SHA-256, SHA-512 y HKDF

Una función hash convierte cualquier entrada en una huella corta de longitud fija; cambiar cualquier byte de la entrada cambia la huella por completo.

- **HKDF-SHA256** convierte un secreto en varias claves independientes, cada una ligada a su propia etiqueta. v3 la usa para las nuevas claves de identidad, las subclaves del archivo, el compromiso y la clave de envoltura de cada ranura.
- **SHA-512** calcula el hash del encabezado entero (`H_hdr`) y del flujo de fragmentos cifrados (la transcripción `T`), que las firmas cubren. Su salida de 64 bytes da un amplio margen frente a colisiones.
- **SHA-256** calcula el hash de la clave pública ML-KEM del destinatario y del texto cifrado dentro de la vinculación de la ranura, y genera los códigos de contacto.

### 3.7 Una nota sobre las bibliotecas

El código poscuántico proviene de las bibliotecas `ml-kem` y `ml-dsa` de RustCrypto. Las dos son jóvenes: ninguna ha llegado a la versión 1.0 (`ml-kem` 0.3.x, `ml-dsa` 0.1.x). Por eso las dos se comprueban con los propios datos de prueba del NIST y con una segunda implementación independiente (libcrux) en todas las plataformas de prueba (sección 11). libcrux solo se usa en las pruebas y nunca se incluye en la app.

<details class="checked">
<summary>Cómo se comprueba</summary>

ML-KEM-768, ML-KEM-1024 y ML-DSA-87 se comprueban con los datos de prueba publicados por el NIST: la generación de claves, la encapsulación y la desencapsulación, la firma y la comprobación de firmas deben dar todas exactamente las respuestas del NIST. También se cotejan con libcrux, una segunda implementación independiente: con 3 semillas fijas y 200 semillas aleatorias nuevas, las dos deben dar claves, textos cifrados, secretos compartidos y firmas idénticos, y cada una debe aceptar la salida de la otra. Unas pruebas automáticas comprueban que se rechaza una firma Ed25519 hecha con una clave pública débil (de orden pequeño), que una comprobación simple aceptaría para cualquier mensaje, que se rechaza una firma ML-DSA-87 hecha sin su cadena de contexto, y que dos firmas del mismo mensaje son distintas (porque la firma es “hedged”) y aun así pasan las dos.

</details>

---

## 4. El formato de archivo v3

**En resumen.** Un archivo v3 tiene cuatro partes: una apertura corta, un encabezado que contiene las copias bloqueadas de la clave del archivo, el contenido cifrado en fragmentos y un bloque de cierre con las firmas. Cada parte está unida a todas las demás, así que no se puede cambiar, mover, quitar ni tomar prestado de otro archivo ningún fragmento sin que el archivo se rechace. El encabezado lleva relleno para que solo muestre un rango aproximado de para cuántas personas es el archivo y de lo largo que es su nombre. Una excepción: el número de destinatarios conocidos solo por una tarjeta antigua se ve con exactitud (sección 4.3).

Un archivo v3 (llamado paquete a partir de aquí) es un archivo o, en el caso de una nota, los mismos bytes como texto: Base64 estándar con relleno (RFC 4648), en una línea propia entre `-----BEGIN FORGE ENCLAVE-----` y `-----END FORGE ENCLAVE-----`. La carga útil que contiene son los bytes en bruto del archivo, una carpeta empaquetada como archivo tar o el texto UTF-8 de una nota (sección 4.6). Mantiene el número mágico `VLT2` (los cuatro bytes que marcan el tipo de archivo) y la extensión `.vlt2`, así que los registros de tipo de archivo de cada plataforma siguen igual, e indica “engine 3” en su preámbulo.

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

Los enteros son little-endian salvo que se marquen como BE (big-endian). `||` significa concatenado.

### 4.1 Parte A: preámbulo (12 bytes)

| Desplazamiento | Tamaño | Campo | Valor |
|---|---|---|---|
| 0 | 4 | número mágico | `VLT2` |
| 4 | 2 | engine | 3 |
| 6 | 2 | suite | 1 |
| 8 | 4 | header_len | longitud de la parte B, como máximo 10 MiB |

**La suite 1** es: ranuras de clave X25519 + ML-KEM-1024 (kind 2) o X25519 + ML-KEM-768 (kind 1), AES-256-GCM, HKDF-SHA256, un hash de encabezado y una transcripción SHA-512, y firmas Ed25519 + ML-DSA-87. El lector solo acepta las suites que conoce (hoy, la suite 1) e indica cualquier otra como “Creado con una versión más reciente”, antes de probar ninguna clave. Una suite posterior (por ejemplo, un intercambio de claves de reserva) se puede agregar sin otra versión de engine.

### 4.2 Parte B: encabezado

| Tamaño | Campo | Notas |
|---|---|---|
| 32 | file_salt | aleatoria y nueva; la sal de todos los HKDF de abajo |
| 2 | slot_count | un número con relleno (sección 4.3), de 4 a 1,024 |
| slot_count × 1,169 o 1,649 | slots | barajadas; consulta 4.4 |
| 32 | commitment | HKDF(clave del paquete, file_salt, `doughnut-forge v3 commit`) |
| 4 | meta_len | longitud de meta_ct (metadatos con relleno + tag de 16 bytes) |
| meta_len | meta_ct | AES-256-GCM(K_meta, nonce de 12 bytes a cero, metadatos con relleno): texto cifrado \|\| tag de 16 bytes |

Los metadatos se sellan con toda la parte A y la parte B hasta el compromiso incluido como datos asociados, así que una sal, una ranura, un número de ranuras o un compromiso cambiados hacen que no se puedan abrir.

Los propios metadatos son un pequeño objeto JSON en UTF-8 con estos campos:

| Campo | Valor |
|---|---|
| `real_name` | el nombre original (cadena) |
| `original_extension` | su extensión (cadena), o `null` |
| `mime_type` | un tipo de medio fijo (cadena): `application/octet-stream` para un archivo, `application/x-tar` para una carpeta, `text/plain` para una nota |
| `lucide_icon` | un nombre de ícono (cadena) |
| `payload_type` | `"text"` (nota), `"file"` o `"directory"` (carpeta) |

El lector exige estos campos (`original_extension` puede ser `null` o no estar) e ignora cualquier otro; el orden de las claves y los espacios en blanco no importan. No hay ningún ID guardado: el ID de progreso que usa la app mientras trabaja es un valor aleatorio aparte que solo se guarda en memoria.

### 4.3 Relleno: número de ranuras y metadatos

Sin relleno, el encabezado mostraría cuántas personas pueden abrir un paquete y, aproximadamente, lo largo que es el nombre del archivo. v3 oculta las dos cosas tras escalones fijos.

**Número de ranuras.** El número de ranuras se redondea hacia arriba a 4, 8, 16, 32 o 64, y después al siguiente múltiplo de 64, como máximo 1,024. Las ranuras de más son señuelos: ranuras kind 2 selladas por el mismo código para un par de claves ML-KEM-1024 y X25519 desechable, creado con aleatoriedad nueva, y cada una envuelve 32 bytes aleatorios. Tienen el mismo tamaño que las ranuras kind 2 reales y están diseñadas para parecerse a ellas. Después, el escritor baraja las ranuras, reales y señuelo, con un barajado de Fisher-Yates que rechaza los sorteos que lo sesgarían, así que todos los órdenes son igual de probables y la posición de una ranura no dice nada. El lector prueba las ranuras en orden hasta que una se abre; un señuelo nunca se abre. El lector rechaza un número de ranuras que no sea uno de los números con relleno.

**Metadatos.** El JSON de los metadatos va seguido de un byte 0x80 y de bytes a cero, hasta el menor de 512, 1,024, 2,048, ... bytes que quepa (como máximo 8 MiB). El lector rechaza cualquier otro relleno.

Lo que el relleno no oculta: el byte del tipo de ranura está en claro, y los señuelos son siempre kind 2, así que el número de ranuras kind 1 muestra exactamente cuántos destinatarios se conocen solo por una tarjeta antigua (no quiénes). Consulta la sección 8.3.

### 4.4 Ranuras de clave

Cada destinatario, y el remitente, recibe una ranura que contiene la clave del paquete (también llamada DEK, la clave de cifrado de datos: 32 bytes aleatorios) envuelta para él. Una persona que aparece dos veces recibe una sola ranura.

| Tamaño | Campo |
|---|---|
| 1 | kind: 1 = X25519 + ML-KEM-768; 2 = X25519 + ML-KEM-1024 |
| 32 | clave pública X25519 efímera (nueva para cada ranura) |
| 1,088 (kind 1) o 1,568 (kind 2) | texto cifrado ML-KEM |
| 48 | clave del paquete envuelta: 32 bytes + tag de 16 bytes |

Una ranura ocupa 1,169 bytes (kind 1) o 1,649 bytes (kind 2). La ranura propia del remitente es siempre kind 2. Kind 1 solo se usa para un contacto que la app solo conoce por una tarjeta antigua (v1), y se sella para las claves X25519 y ML-KEM-768 del DID antiguo de ese contacto; frente a una computadora cuántica, o una ruptura clásica de Curve25519, por parte de alguien que tenga ese DID antiguo, no da ninguna protección (sección 3.2). “Efímera” significa creada de nuevo para este único uso y desechada después.

**El combinador.** Para cada ranura:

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

`kind` es un solo byte tanto en info como en los AAD. `"VLT2" || engine || suite` en los AAD son los mismos 8 bytes con los que empieza el preámbulo (sección 4.1).

- El diseño se inspira en X-Wing y en el combinador híbrido genérico del IETF, sin ser ninguno de los dos (su propio combinador es HKDF-SHA256, así que sus demostraciones no se trasladan directamente): la clave de envoltura depende de los dos secretos compartidos y está vinculada a las dos claves públicas X25519, a la clave pública ML-KEM y a su texto cifrado, así que está diseñada para seguir siendo secreta si X25519 o ML-KEM siguen siendo seguros.
- Un resultado X25519 todo a cero (de orden pequeño) se rechaza, al sellar y al abrir.
- La clave pública ML-KEM del destinatario debe pasar la comprobación de entrada de FIPS 203 antes de sellar nada para ella.
- Aquí un nonce fijo a cero es seguro porque cada clave de envoltura cifra exactamente un mensaje.
- La sal del archivo en el HKDF y en los datos asociados vincula la ranura a este paquete: una ranura copiada en otro paquete no se abre.

### 4.5 Claves del paquete y el compromiso de clave

La propia clave del paquete nunca cifra nada. A partir de ella se crean cuatro valores, cada uno con HKDF-SHA256 (salt = file_salt, entrada = la clave del paquete) y su propia etiqueta:

| Etiqueta | Tamaño | Uso |
|---|---|---|
| `doughnut-forge v3 commit` | 32 | el compromiso de clave, guardado en el encabezado |
| `doughnut-forge v3 meta` | 32 | K_meta: sella los metadatos (un mensaje, nonce a cero) |
| `doughnut-forge v3 chunk` | 32 | K_chunk: sella cada fragmento (nonces de contador) |
| `doughnut-forge v3 trailer` | 32 | K_trailer: sella el bloque del firmante (un mensaje, nonce a cero) |

**Por qué un compromiso.** De otro modo, un remitente podría construir un paquete cuyas ranuras dieran a distintos destinatarios claves de paquete distintas, para que cada uno viera un contenido distinto con las mismas firmas. El lector compara el compromiso guardado con el que calcula a partir de la clave que abrió, en tiempo constante (tardando lo mismo sean cuales sean los bytes, para que el tiempo no revele nada), antes de abrir nada más; si no coinciden, el paquete se rechaza. El compromiso está dentro del encabezado, que tiene hash y está firmado.

Aparte de las copias bloqueadas de la clave del paquete en las ranuras de clave, el compromiso es el único valor del encabezado calculado directamente a partir de la clave del paquete. Es seguro guardarlo: HKDF es de un solo sentido, su etiqueta lo separa de todas las claves creadas a partir de la misma clave del paquete, y la clave del paquete es nueva en cada paquete. Una prueba comprueba que los bytes guardados no comparten ninguna secuencia de 8 bytes con la clave del paquete ni con ninguna de las tres subclaves creadas a partir de ella (sección 11.6).

### 4.6 Parte C: fragmentos

La carga útil son los bytes en bruto de un archivo; una carpeta empaquetada como archivo tar (formato GNU) con la ruta relativa, el tamaño, la fecha de última modificación y los permisos de cada archivo, y en Mac, iPhone, iPad y Android sus ID numéricos de usuario y grupo (cero en Windows); o el texto UTF-8 de una nota. Se comprime con Zstandard (el lector acepta cualquier flujo Zstandard válido; el escritor usa el nivel −3, multihilo) y después se corta en fragmentos de 1 MiB como máximo. La compresión va antes del cifrado porque los datos cifrados parecen aleatorios y no se pueden comprimir después; lo que esto significa para el tamaño que ve un observador está en el aviso sobre los metadatos de la sección 8.2.

| Tamaño | Campo |
|---|---|
| 1 | flag: 0x01 = siguen más, 0x02 = final |
| 4 | len: longitud del texto cifrado, como máximo 1 MiB |
| len | texto cifrado |
| 16 | tag GCM |

```
H_hdr   = SHA-512(Part A || Part B)
nonce_i = 4 zero bytes || i (u64 BE)
AAD_i   = H_hdr || i (u64 BE) || flag || len (u32, as on the wire)
T       = SHA-512 over every chunk's bytes (flag || len || ciphertext || tag), in order
```

`i` cuenta desde 0. `chunk_count` (sección 4.7) es el número de fragmentos, incluido el final. El escritor llena cada fragmento salvo el último con exactamente 1 MiB de datos comprimidos; el último contiene el resto y puede estar vacío (cuando los datos comprimidos son un múltiplo exacto de 1 MiB). El lector acepta cualquier longitud de hasta 1 MiB.

- El índice del fragmento, la marca de final y la longitud están todos dentro de la comprobación de cada fragmento, y cada fragmento está vinculado al encabezado exacto. Un fragmento reordenado, un fragmento marcado como final sin serlo, una longitud cambiada o un fragmento movido desde otro paquete no se abre.
- El índice es un contador de 64 bits con un incremento comprobado: se niega a dar la vuelta en lugar de reutilizar un nonce.
- El último fragmento lleva siempre la marca de final (puede estar vacío). El lector rechaza cualquier otro valor de la marca, un fragmento después del final, una longitud de más de 1 MiB (antes de leerlo) y un paquete que termina antes de su fragmento final. Por lo tanto, un paquete cortado en cualquier límite entre fragmentos se rechaza.

### 4.7 Parte D: bloque final y firmas (7,331 bytes)

```
M        = "doughnut-forge v3 package" || 0x00 || H_hdr || T || chunk_count (u64 BE)
ed_sig   = Ed25519.Sign(sender's Ed25519 key, M)
dsa_sig  = ML-DSA-87.Sign(sender's ML-DSA-87 key, M, context "doughnut-forge v3 package", hedged)
block    = Ed25519 public key (32) || ML-DSA-87 public key (2,592)
           || ed_sig (64) || dsa_sig (4,627)                                  = 7,315 bytes
trailer  = AES-256-GCM(K_trailer, 12 zero bytes, block,
                       AAD = H_hdr || T || chunk_count (u64 BE))              = 7,331 bytes
```

- **Las firmas cubren el contenido.** M incluye el hash del encabezado (por lo tanto cada ranura, el compromiso y los metadatos sellados), la transcripción de cada fragmento y el número de fragmentos. Todos los destinatarios conocen la clave del paquete, así que un destinatario podría reconstruir los fragmentos; pero sin las claves privadas del remitente no puede crear firmas que pasen. (En engine 2 la firma solo cubría el encabezado.)
- **Las dos firmas tienen que pasar.** Ed25519 se comprueba en modo estricto; ML-DSA-87, con su contexto.
- **Solo los destinatarios ven quién firmó.** El bloque del firmante se sella con una clave creada a partir de la clave del paquete, así que las claves públicas del remitente quedan ocultas para cualquiera que no pueda abrir el paquete.
- **Nada puede ir después del bloque final.** Cualquier byte después de él hace que el paquete se rechace.

### 4.8 El orden de comprobaciones del lector

<figure class="diagram">
<svg viewBox="0 0 900 586" role="img" aria-labelledby="reader-title">
<title id="reader-title">El orden en que la app comprueba un archivo v3 antes de guardar nada de él</title>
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
<text x="200" y="37">1. Leer el número mágico y el engine</text>
<text x="200" y="95">2. ¿Suite conocida? ¿Encabezado de 10 MiB como máximo?</text>
<text x="200" y="145">3. Dividir el encabezado exactamente: número de ranuras con relleno,</text>
<text x="200" y="161">ranuras de longitud exacta, metadatos hasta header_len</text>
<text x="200" y="211">4. Probar las ranuras con la identidad propia hasta que una se abra</text>
<text x="200" y="269">5. Comprobar el compromiso de clave, en tiempo constante</text>
<text x="200" y="327">6. Crear las subclaves; abrir los metadatos; comprobar su relleno</text>
<text x="200" y="385">7. Abrir cada fragmento en una salida temporal, aún sin su nombre final</text>
<text x="200" y="435">8. Exigir el fragmento final, el bloque final de 7,331 bytes</text>
<text x="200" y="451">y después el final del archivo</text>
<text x="200" y="501">9. Abrir el bloque final; las dos firmas deben pasar</text>
<text x="200" y="559">10. Solo ahora: nombrar la salida y decidir cómo mostrar al remitente</text>
<text x="10" y="62" font-size="12" fill="#64748b">suite desconocida</text>
<text x="20" y="87">Creado con una</text>
<text x="20" y="103">versión más reciente</text>
<text x="10" y="178" font-size="12" fill="#64748b">ninguna ranura se abre</text>
<text x="20" y="203">No se pudo abrir</text>
<text x="20" y="219">este archivo</text>
<text x="720" y="270" font-size="12" fill="#64748b">cualquier fallo</text>
<text x="730" y="302">Rechazado: salida</text>
<text x="730" y="320">temporal borrada,</text>
<text x="730" y="338">no se guarda nada</text>
</g></svg>
</figure>

1. Leer el número mágico y el engine; pasar engine 3 al lector v3.
2. Comprobar que la suite es conocida (si no, “Creado con una versión más reciente”) y que header_len es como máximo 10 MiB.
3. Leer el encabezado entero y dividirlo exactamente: el número de ranuras debe ser un número con relleno; el kind de cada ranura debe ser 1 o 2 y su longitud, exacta; los metadatos sellados deben terminar exactamente en header_len.
4. Probar las ranuras en orden con la identidad de la persona, primero con su clave X25519 de v3 y después con su clave anterior a v3 (solo en memoria), y parar en la primera que se abra. Esa ranura da la clave del paquete; si no se abre ninguna, el paquete se rechaza (“No se pudo abrir este archivo”).
5. Comprobar el compromiso de clave, en tiempo constante. Si no coincide, el paquete se rechaza.
6. Crear las subclaves. Abrir los metadatos con sus datos asociados; comprobar su relleno exactamente.
7. Procesar los fragmentos en flujo, comprobando la marca, la longitud y el tag de cada uno, hacia un archivo o carpeta **temporal** llamado `.forge-partial-…` en la carpeta de destino en Mac y Windows (oculto en la Mac por el punto inicial; visible en el Explorador de Windows mientras se abre), o en la carpeta privada de la propia app en iPhone, iPad y Android, que la app no muestra ni nombra. Una nota se abre en memoria.
8. Después de la carga útil, leer y comprobar los fragmentos que queden; exigir el fragmento final; leer el bloque final de 7,331 bytes; exigir el final del archivo.
9. Abrir el bloque final y comprobar las dos firmas.
10. Solo ahora dar nombre a la salida (o devolver el texto de la nota), y después decidir cómo mostrar al remitente (sección 7).

Cualquier fallo en cualquier paso elimina la salida temporal; no se guarda nada. Hay una excepción, elegida a propósito: una carpeta cuya apertura la persona detiene a medias (sección 7.4). Salir de la app con normalidad en Mac o Windows mientras se abre un archivo también elimina la salida temporal. En iPhone, iPad y Android, cerrar la app desde el selector de apps, o que el sistema la termine en segundo plano, la termina al instante; la salida temporal se queda entonces en la carpeta privada de la propia app hasta el siguiente inicio de la app, cuando se vacía.

En Mac y Windows, si la propia app se detiene mientras abre algo (un fallo o un cierre forzado), puede quedar en la carpeta de destino un archivo o una carpeta temporal llamado `.forge-partial-…` (oculto en la Mac, visible en Windows), con la parte ya descifrada, antes de que se comprobaran las firmas. Antes de crear la salida temporal, la app guarda un pequeño registro de ella en la carpeta de datos propia de la app: la carpeta de destino, el nombre temporal, si es un archivo o una carpeta y, en la Mac, el acceso que el sistema concedió a esa carpeta. El registro no contiene ningún secreto ni el nombre de lo que se abre; si no se puede guardar, no se abre nada. Cuando el trabajo termina de cualquier forma, o la app se cierra con normalidad, el registro se elimina junto con la salida temporal. En el siguiente inicio, la app, en segundo plano y sin necesidad de que la identidad esté desbloqueada, elimina cada salida temporal registrada por una ejecución anterior que ya ha terminado, y después su registro; los trabajos nuevos solo registran en la carpeta de su propia ejecución, así que esto nunca los toca. Solo elimina lo que nombra un registro, dentro de la carpeta registrada, nunca a través de un enlace; un elemento `.forge-partial-…` sin registro (por ejemplo, uno que dejó una versión anterior) no se toca. Si no se puede acceder a la carpeta (una unidad extraída, acceso denegado) o no se puede eliminar el elemento, el registro se conserva y se vuelve a intentar en cada inicio, y en Mac y Windows se le dice a la persona en qué carpeta está el elemento, tras un desbloqueo una vez terminada la limpieza de inicio, en cada inicio hasta que desaparece; este mensaje no se puede desactivar. Al cifrar, la salida temporal se registra de la misma forma; esa salida solo contiene bytes cifrados, así que se elimina, o se vuelve a intentar en el siguiente inicio, sin ningún mensaje, y nunca se muestra. En iPhone, iPad y Android, la salida temporal está en la carpeta privada de la propia app, que la app vacía cada vez que se inicia.

Un paquete puede descomprimirse hasta ocupar mucho más que su propio tamaño, así que la apertura vigila el propio dispositivo, no el paquete. Mientras escribe un archivo, y antes de cada archivo dentro de una carpeta (contado con su tamaño completo, al menos un bloque de disco), la app comprueba el espacio libre donde escribe; se detiene con “No hay suficiente espacio” antes de que quede menos de 500 MiB o del 5 % del volumen, lo que sea menor, y elimina todo lo que escribió para ese paquete. Una nota se abre en memoria: en el formato nuevo, su bloque final y sus dos firmas se comprueban antes de descomprimir ninguna parte de ella, y en todos los formatos la app comprueba la memoria libre a medida que crece la nota descomprimida y se detiene con “No hay suficiente memoria” antes de que la nota, y la copia que se muestra en pantalla, dejaran menos de 256 MiB (en iPhone y iPad, la memoria que iOS permite a la app); la memoria a partir de la que creció la nota se borra. El espacio libre se vuelve a leer tras escribir como máximo 64 MiB, así que el margen se mantiene con una precisión de aproximadamente esa cantidad, y no cubre que otra app llene el disco en ese mismo momento; en un dispositivo que no puede indicar su espacio libre o su memoria, no se rechaza nada. Estos márgenes son los mismos para todos los paquetes y solo dependen del dispositivo: no hay límite para el tamaño de un archivo, una carpeta o una nota, y uno de cualquier tamaño se abre en un dispositivo que tenga espacio para él.

<details class="checked">
<summary>Cómo se comprueba</summary>

Unas pruebas automáticas comprueban la estructura de un paquete byte a byte con esta descripción, y comprueban las reglas de relleno, las ranuras señuelo y el barajado (en 60,000 barajados de tres elementos, cada uno de los seis órdenes posibles debe salir con un margen estrecho respecto a la misma frecuencia). Dos paquetes sellados a partir del mismo archivo no deben compartir nada salvo su estructura.

Otras pruebas automáticas dañan paquetes a propósito y exigen que todos los paquetes dañados se rechacen sin guardar nada: cortan paquetes en cada límite entre fragmentos, dentro de un fragmento, en el bloque final y un byte antes; agregan un byte después del final; prueban todos los demás valores de la marca de cada fragmento; cambian bytes sueltos en la sal, cada ranura, el compromiso, los metadatos, la longitud, el contenido y el tag de cada fragmento, y el bloque final; reordenan fragmentos; mueven un fragmento o una ranura desde otro paquete; dan una suite desconocida y longitudes preparadas a propósito; y usan un número de ranuras que no es un número con relleno. También mezclan una segunda clave (un paquete construido para que distintas ranuras den claves distintas), dejan que un destinatario reconstruya el contenido con las firmas del remitente y falsifican una clave X25519 débil. Todos esos paquetes se rechazan. El contador que se niega a dar la vuelta y el rechazo de un fragmento demasiado largo antes de leerlo tienen cada uno sus propias pruebas, y una prueba lee el código de la app para comprobar que el compromiso se compara con una función de biblioteca de tiempo constante y nunca con una comparación normal.

</details>

---

## 5. Protección de la identidad: blob de identidad v2

**En resumen.** En el dispositivo, el secreto de la identidad solo se guarda cifrado, bloqueado con una clave creada a partir de la contraseña de la persona. v3 hace que cada intento de adivinar la contraseña sea mucho más caro, y guarda esos ajustes con la identidad para que se puedan volver a subir más adelante. Las identidades existentes se actualizan en el siguiente desbloqueo, sin ningún paso nuevo.

La identidad se guarda en el archivo de configuración de la app (`.forge-settings.dat`) como un blob: la semilla sellada con AES-256-GCM con una clave creada a partir de la contraseña de la persona. El DID y el nombre visible están a su lado en claro. Ninguna clave privada ni contraseña se guarda en claro.

### 5.1 Versión 1 (todas las versiones anteriores)

Argon2id, 19 MiB (19,456 KiB), 2 pasadas, 1 carril; una sal aleatoria de 16 bytes; un nonce aleatorio de 12 bytes; sin datos asociados. Los ajustes están fijados en el código y no se guardan en el blob, así que nunca se podían subir.

### 5.2 Versión 2 (v3)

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

- La identidad se guarda bajo la clave `master_identity` de `.forge-settings.dat`, como un objeto JSON con `did`, el nombre visible (`alias`) y `vault` (el blob de arriba) uno al lado del otro. El DID vinculado en los AAD es esa cadena `did` guardada, en UTF-8.
- `salt` son los 16 bytes en Base64 estándar sin relleno (la forma “B64” de PHC); Argon2 recibe los 16 bytes decodificados. `nonce` y `ciphertext` son matrices JSON de números, uno por byte. La versión 1 usa las mismas formas de campo, sin `v` ni `kdf`.

| Ajuste | Versión 1 | Versión 2 (nuevo valor por defecto) |
|---|---|---|
| Memoria | 19 MiB | 256 MiB |
| Pasadas | 2 | 3 |
| Carriles | 1 | 1 |
| Sal | 16 bytes, aleatoria | 16 bytes, aleatoria, nueva en cada envoltura |
| Vinculado a | nada | versión, ajustes de Argon2, DID |

- **Los ajustes viajan con el blob.** El lector siempre usa los ajustes del propio blob, así que el valor por defecto se puede subir más adelante para blobs nuevos sin otra versión.
- **Límites.** El lector solo acepta Argon2id versión 0x13 (19, como se guarda en `ver`) con 64 a 512 MiB de memoria, 3 a 10 pasadas y 1 a 8 carriles, y lo comprueba antes de hacer ningún trabajo. Un archivo de configuración preparado a propósito no puede ni bajar el costo por debajo de 64 MiB y 3 pasadas (el menor de los dos ajustes recomendados por el RFC 9106, que también indica 4 carriles; la app usa 1) ni subirlo por encima de 512 MiB y 10 pasadas; en lo más alto de ese rango, un teléfono lento o con poca memoria puede tardar muchos segundos, o quedarse sin memoria.
- **Vinculado a su identidad.** Los datos asociados unen el blob a su versión, sus ajustes y su DID, así que un blob no se puede mover a otra identidad ni se pueden bajar sus ajustes sin que deje de abrirse.
- **Las versiones más recientes se indican.** Un blob con una versión posterior a 2 se indica como creado con una versión más reciente; un blob sin versión es de la versión 1.

### 5.3 Actualización en el siguiente desbloqueo, sin ningún paso nuevo

1. La persona desbloquea como siempre, con la contraseña o con huella, rostro, Face ID o Touch ID donde se ofrezca (estos devuelven la misma contraseña desde el almacenamiento protegido de la plataforma; ese almacenamiento no cambia).
2. El núcleo en Rust lee por sí mismo la identidad guardada del archivo de configuración; ignora todo lo que envían las pantallas.
3. En cada desbloqueo, el núcleo compara el DID guardado con la semilla. Si el blob es de la versión 1, o el DID guardado no es el DID v3 de la semilla (su DID anterior a v3, sección 2.3; o un DID que la semilla no crea, como en un archivo editado o dañado), el núcleo vuelve a envolver la semilla como versión 2 vinculada al DID v3 de la semilla con una sal y un nonce nuevos, abre el blob nuevo en memoria y comprueba que da la misma semilla (en tiempo constante). El DID guardado se reemplaza por el DID v3 en el mismo guardado; un DID nunca se toma del archivo.
4. Solo entonces se guarda el blob nuevo, mediante un reemplazo atómico del archivo de configuración (el archivo nuevo reemplaza por completo al antiguo, o no cambia nada), con el bloqueo de la configuración, y solo si la identidad guardada sigue siendo la que se abrió.
5. Si algo falla, el blob guardado se queda como estaba y el desbloqueo funciona igualmente, con el DID v3 en pantalla; el siguiente desbloqueo lo vuelve a intentar.

Crear una identidad, restaurarla a partir de las palabras de recuperación y restablecer la contraseña crean un blob de la versión 2, que el núcleo guarda por sí mismo; las pantallas nunca envían una identidad para que se guarde.

El costo, una sola vez, son dos ejecuciones adicionales de Argon2 durante ese primer desbloqueo.

### 5.4 Qué cambia esto y qué no

- Un blob de la versión 1 se queda en el dispositivo hasta que la identidad se desbloquea por primera vez en la versión nueva.
- En Mac, iPhone y iPad, el archivo de configuración está marcado para quedar fuera de los respaldos del dispositivo, y Android no permite ningún respaldo de la app. Una copia del archivo de configuración hecha por otros medios antes de la actualización sigue conteniendo el blob de la versión 1.
- Argon2id sube el costo de cada intento; no puede salvar una contraseña débil. Cualquiera que tenga el archivo de configuración puede intentar adivinar contraseñas sin conexión.

<details class="checked">
<summary>Cómo se comprueba</summary>

Unas pruebas automáticas desbloquean una identidad de la versión 1 y comprueban que se guarda como versión 2; hacen fallar la actualización a propósito y comprueban que la identidad de la versión 1 se mantiene y que el desbloqueo funciona igualmente; comprueban que el guardado es un reemplazo atómico; y cambian la identidad guardada entre el desbloqueo y el guardado, y comprueban que no se sobrescribe nada. Los archivos de configuración con ajustes de Argon2 por debajo del mínimo o por encima del máximo se rechazan antes de hacer ningún trabajo, y un blob cuyos ajustes se bajaron no se abre. Cada envoltura obtiene una sal y un nonce nuevos. Los ajustes de la versión 1 están fijados, y una identidad congelada de la versión 1 de una versión publicada se sigue desbloqueando. En Mac, iPhone y iPad, unas pruebas comprueban que el archivo de configuración está marcado para quedar fuera de los respaldos después de guardarse por primera vez, después de restablecer la contraseña y después de borrarse. Otras pruebas guardan una identidad de la versión 1 con un DID que su semilla no crea y comprueban que el desbloqueo la reescribe como versión 2 con el DID propio de la semilla, que una identidad de la versión 2 que ya está guardada con su propio DID no se toca, y que una identidad de la versión 2 guardada con otro DID no se desbloquea.

</details>

---

## 6. Tarjetas de contacto y códigos de contacto

**En resumen.** Una tarjeta de contacto es un archivo pequeño que una persona comparte para que otros puedan enviarle archivos. La tarjeta nueva lleva las nuevas claves poscuánticas y está firmada dos veces. El código de contacto, 16 caracteres para comparar en persona o en una llamada, ahora cubre las claves de firma de la persona además de su identidad, así que el código de todos cambia una vez.

Una tarjeta de contacto es un archivo pequeño (`.vltc2`). Está firmada pero no cifrada: solo contiene un nombre visible y claves públicas. Una tarjeta v1 es lo que la app llama una tarjeta antigua; una tarjeta v2 es una tarjeta nueva.

### 6.1 Tarjeta v1 y código de contacto v1 (versiones anteriores)

```
"VLTC" || 0x01 || name length (u16 BE) || name || DID length (u16 BE) || DID
       || Ed25519 public key (32) || Ed25519 signature (64)
```

La firma cubre todos los bytes anteriores, sin etiqueta, y se comprueba con la comprobación Ed25519 simple (no la estricta).

El código de contacto v1 es `SHA-256("doughnut-forge contact-code v1" || DID)`, los primeros 10 bytes (80 bits), escritos como 16 caracteres base32 de Crockford en cuatro grupos de cuatro (sin I, L, O ni U, para que no haya dos caracteres fáciles de confundir).

**Su límite.** El código v1 solo cubre el DID, no la clave de firma. Alguien podría crear una tarjeta con el DID de otra persona y su propia clave de firma, y mostraría el mismo código. En v3, la clave de firma de una tarjeta v1 nunca hace que nadie aparezca con nombre como remitente (sección 7).

### 6.2 Tarjeta v2

| Tamaño | Campo |
|---|---|
| 4 | `VLTC` |
| 1 | versión 0x02 |
| 2 | suite (BE) = 1 |
| 2 + n | longitud del nombre (BE) y nombre en UTF-8 |
| 2 + n | longitud del DID (BE) y DID |
| 32 | clave pública Ed25519 |
| 2,592 | clave pública ML-DSA-87 |
| 1,568 | clave pública ML-KEM-1024 |
| 64 | firma Ed25519 |
| 4,627 | firma ML-DSA-87 |

Una tarjeta v2 ocupa unos 10.6 KB.

- Las dos firmas cubren `"doughnut-forge contact card v2" || 0x00 ||` cada byte desde el número mágico hasta el final de la clave ML-KEM-1024. Ed25519 se comprueba en modo estricto; ML-DSA-87 usa el contexto `doughnut-forge card v2` y firma “hedged”. Las dos tienen que pasar.
- Al leer una tarjeta se rechaza: cualquier cosa que no sea la versión 2, suite 1; una tarjeta cortada o bytes después de ella; que falle cualquiera de las firmas; un DID que no se puede interpretar; una clave ML-KEM-1024 que no pasa la comprobación de entrada de FIPS 203.
- La clave ML-KEM-1024 está cubierta por las firmas: una clave cambiada hace que fallen.
- La app solo crea una tarjeta v2 para la identidad propia de la persona, firmada con sus propias dos claves de firma. Una tarjeta que crea para el DID de cualquier otra persona se queda en v1.

**Qué muestra una tarjeta v2 válida.** Que la tarjeta está completa y que la firmaron las dos claves de firma que contiene. No muestra de quién es la tarjeta: el DID no cubre las claves de firma, así que una tarjeta con el DID de una persona y las claves de otra también puede ser válida. Para eso sirve el código de contacto.

### 6.3 Código de contacto v2

```
SHA-256("doughnut-forge contact-code v2" || DID length (u16 BE) || DID
        || Ed25519 public key || ML-DSA-87 public key)
first 10 bytes, as 16 Crockford base32 characters
```

En las dos versiones del código, los primeros 80 bits del resumen se leen en big-endian y se dividen en 16 grupos de 5 bits, empezando por el más significativo; cada grupo elige un carácter de `0123456789ABCDEFGHJKMNPQRSTVWXYZ`. El código se muestra como cuatro grupos de cuatro caracteres, separados por espacios.

El código v2 cubre el DID y las dos claves de firma. Una tarjeta con el DID de alguien pero las claves de otra persona muestra un código distinto. Crear una tarjeta distinta que muestre el mismo código supone encontrar una segunda entrada para un SHA-256 acortado a 80 bits, un trabajo de unas 2^80 operaciones para una computadora clásica. Una búsqueda cuántica lo reduciría a unas 2^40, así que por ahora el código es una ayuda para comparar tarjetas, no una prueba sólida frente a un atacante así. La clave ML-KEM-1024 no está en el código; está vinculada a la tarjeta por las dos firmas, cuyas claves sí cubre el código.

El código solo es útil cuando dos personas lo comparan por un canal en el que confían (en persona, o en una llamada en la que reconocen la voz del otro). La app lo muestra; no puede compararlo por ellas.

### 6.4 En la app

- Al importar una tarjeta v2, la app la comprueba como se describe arriba y guarda las claves nuevas como campos opcionales en el almacén de contactos cifrado; el formato de archivo del almacén de contactos no cambia.
- La pantalla “Identidad” de la propia persona solo muestra el código v2. Un contacto conocido solo por una tarjeta antigua muestra su código antiguo con “Tarjeta antigua: pide una nueva”.
- Una tarjeta nueva con el DID de un contacto cuyas claves difieren de las claves ya guardadas para ese contacto se rechaza, como en versiones anteriores. Un contacto conocido por una tarjeta nueva nunca vuelve a cambiarse a una tarjeta antigua, sea cual sea el camino por el que llegue una tarjeta.
- La tarjeta de 3.0.0 de un contacto tiene un DID nuevo. La ventana “Actualizar tarjeta de contacto”, que se abre desde la etiqueta “Tarjeta antigua: pide una nueva” de un contacto conocido solo por una tarjeta antigua, acepta una tarjeta nueva y reemplaza el contacto por ella, conservando el nombre del contacto y su lugar en la lista. No puede saber de quién es la tarjeta, así que después la ventana muestra el código de contacto de la tarjeta nueva con las dos líneas para compararlo, como cuando se agrega una tarjeta. Si la tarjeta nueva tiene el propio DID del contacto, la ventana agrega en su lugar las claves de la tarjeta al contacto, y muestra su código de contacto con las mismas dos líneas. Rechaza una tarjeta antigua con “Tarjeta antigua: pide una nueva”. Si la tarjeta nueva ya se había agregado como un contacto aparte, dice: “Esta tarjeta ya está en tus Contactos como un contacto aparte. Quita este contacto para quedarte solo con el nuevo.” Una tarjeta nueva también se puede agregar con “Agregar contacto”, como un contacto aparte.
- La ventana “Compartir tarjeta de contacto” dice: “Quien tenga una versión anterior de Doughnut Forge debe actualizarla antes de poder agregar esta tarjeta.”
- Las tarjetas v1 se siguen importando exactamente igual que antes.
- Cuando se agrega una tarjeta nueva, la confirmación muestra el nombre y el código de contacto del contacto, pide a la persona que lo compare con el que aparece en la pantalla “Identidad” del propio contacto, y le dice que elimine el contacto si los códigos son distintos. Cuando se agregan varias tarjetas a la vez, el código de cada tarjeta se muestra antes de agregarlas. Una tarjeta antigua no muestra ningún código. Agregar nunca se bloquea.
- Cada persona comparte su tarjeta una vez más, para que sus contactos reciban las claves nuevas. Hasta entonces, sus archivos v3 muestran “El remitente no está en tus Contactos o su tarjeta de contacto está desactualizada.” Esto se debe a que la tarjeta antigua contiene la clave de firma anterior a v3, que v3 ya no usa, así que no aparecen con su nombre.

**Almacén de contactos.** Los contactos de cada identidad se guardan en un archivo, `contacts-<16 hex characters>.vlts`, cuyo nombre sale de la clave del nombre del archivo del almacén de contactos (sección 2.2):

```
"VLTS" || version (u16 LE) = 1 || nonce (12 random bytes, fresh on every save)
       || AES-256-GCM(contact-store key, nonce, JSON list of contacts) with its 16-byte tag
AAD = "VLTS" || version (u16 LE)
```

La clave del almacén de contactos es la clave HKDF de 32 bytes de la sección 2.2.

<details class="checked">
<summary>Cómo se comprueba</summary>

Unas pruebas automáticas crean tarjetas y después cambian cada clave y cada firma por turnos, cortan tarjetas, agregan bytes después del final, dan una versión o suite incorrecta, un DID que no se puede interpretar y una clave ML-KEM que no pasa la comprobación de entrada del estándar; todas esas tarjetas se rechazan. Otras pruebas comprueban que las dos firmas cubren exactamente el mensaje descrito aquí con su contexto, que la comprobación Ed25519 es estricta y que la firma ML-DSA es “hedged”. Las pruebas del código de contacto comprueban su formato (cuatro grupos de cuatro, solo caracteres fáciles de leer), que la misma identidad da siempre el mismo código, que identidades distintas dan códigos distintos y que el código v2 cambia cuando cambia cualquiera de las claves de firma. Una tarjeta v2 congelada se vuelve a leer con su nombre, DID y claves, y una tarjeta v1 congelada de una versión publicada se sigue importando.

</details>

---

## 7. Quién lo envió: el remitente, y sus límites

**En resumen.** La app indica que un contacto es el remitente solo cuando el archivo está firmado con las claves de la nueva tarjeta de ese contacto. Si no, muestra que el remitente es desconocido, y los archivos en formatos anteriores muestran siempre un remitente desconocido. El nombre solo es tan fiable como la tarjeta: compara el código de contacto.

### 7.1 Quién puede aparecer como remitente

Después de que un paquete v3 haya superado todas las comprobaciones de la sección 4.8, incluidas las dos firmas, la app decide cómo mostrar al remitente:

| Paquete | Firmante | Se muestra como | Qué dice la pantalla |
|---|---|---|---|
| v3 | las dos claves son de la propia persona | la persona | “De ti” |
| v3 | la clave Ed25519 de la propia persona con una clave ML-DSA-87 distinta | remitente desconocido | “El remitente no está en tus Contactos o su tarjeta de contacto está desactualizada.” y “Si no lo esperabas, confírmalo con la persona que lo envió antes de abrirlo o usarlo.” |
| v3 | las dos claves coinciden con las de la tarjeta v2 de un contacto | con el nombre de ese contacto | “De” y el nombre del contacto |
| v3 | la clave Ed25519 de un contacto conocido solo por una tarjeta antigua (en la práctica, solo un archivo creado por una versión de prueba de v3 anterior a la corrección de la sección 8, que firmaba con la clave anterior a v3: los archivos de 3.0.0 se firman con la clave nueva, que ninguna tarjeta antigua contiene, así que entran en la fila “cualquier otra persona”) | remitente desconocido; nunca con nombre | “No se muestra el remitente” y “La tarjeta de contacto del remitente está desactualizada. Pídele su tarjeta nueva para que sus archivos puedan mostrar su nombre.” |
| v3 | cualquier otra persona | remitente desconocido | “El remitente no está en tus Contactos o su tarjeta de contacto está desactualizada.” y “Si no lo esperabas, confírmalo con la persona que lo envió antes de abrirlo o usarlo.” |
| engine 1, engine 2 | cualquiera | remitente desconocido | “No se muestra el remitente” y “Este archivo se creó con una versión anterior de Doughnut Forge, así que no indica quién lo envió.” |

El núcleo decide la fila y se lo dice a la pantalla; la pantalla solo busca el nombre del contacto a partir del DID que le da el núcleo, y muestra “No se muestra el remitente” si ese contacto ya no está en la lista. La guía en iPhone, iPad y Android dice lo mismo: solo los archivos creados con Doughnut Forge 3.0 o posterior pueden mostrar quién los envió, y solo cuando la tarjeta de contacto del remitente está al día. El Inspector de Archivos dice que el remitente solo se puede ver en los archivos creados con Doughnut Forge 3.0 o posterior.

Solo v3 puede mostrar el nombre de un remitente, y solo cuando una tarjeta v2 vincula las dos claves de firma a un contacto.

### 7.2 Qué significa “con el nombre de un contacto”, y qué no

Significa: este paquete, su encabezado y cada byte de su contenido los firmaron las dos claves de firma que venían en la tarjeta que la persona importó para ese contacto, y no ha cambiado nada desde entonces.

No significa:

- **Que la tarjeta pertenezca a esa persona.** Eso solo es tan bueno como comparar el código de contacto de la tarjeta con el que aparece en la pantalla “Identidad” de la propia persona; la app muestra el código cuando se agrega o se actualiza la tarjeta, y en la fila del contacto (sección 6.4).
- **Que el dispositivo del remitente no estuviera comprometido.** Cualquiera que tenga la semilla, las palabras de recuperación o el dispositivo desbloqueado del remitente puede firmar en su nombre.
- **Cuándo se envió.** Los paquetes v3 no llevan ninguna fecha firmada.
- **Que el remitente lo destinara a esta persona.** La firma cubre el paquete en conjunto, incluidas todas sus ranuras, no a un destinatario concreto.

### 7.3 Qué significa “remitente desconocido”

El paquete se abrió y las dos firmas pasaron, pero las claves de firma no pertenecen a la persona ni a ningún contacto conocido por una tarjeta v2; o el paquete está en un formato anterior, que no puede nombrar a su remitente; o no se llegó a las firmas (sección 7.4). Un paquete de remitente desconocido se muestra con una advertencia, no se rechaza: el contenido está intacto hasta donde llegan las propias comprobaciones del paquete, pero nada dice quién lo creó.

En v3 la advertencia aparece al final de la apertura, una vez comprobadas las firmas, no al principio.

### 7.4 Una carpeta detenida a medias

Cuando la persona detiene a medias la apertura de una carpeta grande, los archivos ya terminados se guardan, el resto del paquete no se lee, y el bloque final y las firmas nunca se comprueban. Entonces el remitente se muestra como desconocido (“No se muestra el remitente”), y la pantalla agrega: “Como se detuvo el descifrado, la app no pudo comprobar quién envió esta carpeta.”

Los archivos guardados sí pasaron las comprobaciones AES-GCM de sus fragmentos, así que son exactamente lo que escribió alguien que tiene la clave del paquete. Podría ser el remitente, o cualquier otro destinatario del mismo paquete. Solo en un paquete abierto por completo se comprueban sus firmas.

(Detenerse mientras se *cifra* una carpeta es distinto: el paquete queda terminado y firmado, y solo contiene los archivos hechos antes de detenerse.)

### 7.5 Firmas que no se pueden negar: los destinatarios pueden mostrar a otros quién firmó

Las firmas v3 son firmas digitales normales sobre el paquete. Un destinatario puede mostrar el paquete, junto con su clave del paquete o el bloque final abierto, a cualquier otra persona, y esa persona puede comprobar que las claves del firmante firmaron exactamente ese encabezado y ese contenido. La firma sigue pudiéndose comprobar por cualquiera que tenga el paquete o el bloque del firmante abierto; demuestra qué claves firmaron, y las une a una persona solo en la medida en que lo hace la tarjeta de contacto de esa persona (sección 7.2). Este es el precio de una firma que cubre el contenido; v3 lo elige para que un destinatario no pueda cambiar lo que dijo un firmante. Quien necesite mensajes que luego pueda negar no debería confiar en Doughnut Forge para eso.

Los ajenos que no pueden abrir el paquete no pueden ver quién lo firmó: el bloque del firmante está cifrado (sección 4.7).

<details class="checked">
<summary>Cómo se comprueba</summary>

Unas pruebas automáticas comprueban cada fila de la tabla de la sección 7.1: el paquete de la propia persona; que las dos claves tienen que coincidir (una sola clave que coincida no basta); un contacto conocido solo por una tarjeta antigua que se muestra como desconocido con una petición de la tarjeta nueva; un desconocido que se muestra como desconocido; y todos los formatos anteriores, que se muestran siempre como desconocidos. Otra prueba hace que un destinatario reconstruya el contenido de un paquete con las firmas originales, y el paquete se rechaza. Una carpeta detenida a medias conserva sus archivos terminados y muestra al remitente como desconocido. Un paquete con el bloque final cambiado no guarda nada. Otras pruebas comprueban lo que el núcleo dice a las pantallas para cada fila (solo se pasa la identidad de un contacto con nombre, y nada en absoluto para un archivo que no se abrió), y muestran tanto las ventanas de escritorio como las del teléfono para cada fila, comprobando las palabras de arriba y que ninguna pantalla afirma que se confirmó quién era el remitente.

</details>

---

## 8. Modelo de amenazas

**En resumen.** Un modelo de amenazas enumera quién podría atacar, qué podría hacer y qué lo impide. v3 está diseñado contra personas que obtienen archivos, los cambian o los graban ahora para atacarlos más adelante con una computadora cuántica. No puede proteger un dispositivo que ya está comprometido, los archivos una vez que los tienen los destinatarios, ni nada frente a alguien que tiene a la vez el dispositivo y su contraseña. La sección empieza con una debilidad que se encontró y se corrigió antes del lanzamiento, y con lo que aún significa para las identidades creadas antes.

### Una debilidad encontrada y corregida antes del lanzamiento

**El fallo, en palabras sencillas.** En Doughnut Forge 2.0.0 y anteriores, la propia semilla (el secreto que anotan las 24 palabras de recuperación) se usaba directamente como clave X25519 de la identidad. La clave pública correspondiente forma parte del DID de la identidad, que está en cada tarjeta de contacto que comparte la persona. Una computadora cuántica lo bastante grande, si alguna vez se construye, podría deducir a partir de esa única clave pública una lista corta de semillas posibles y saber cuál es la correcta. A partir de la semilla podría reconstruir después todas las claves de la identidad, incluidas las poscuánticas: podría abrir cada archivo sellado para esa identidad y firmar como esa persona. Por lo tanto, en las identidades, la mitad poscuántica del diseño no agregaba ninguna protección frente a una computadora cuántica.

**El detalle exacto.** Antes de v3, el secreto X25519 era la propia semilla de 32 bytes (la biblioteca X25519 le aplica clamping al usarla), y su clave pública, X25519(semilla), es la primera clave de cada DID (sección 2.2). El algoritmo de Shor en una computadora cuántica, o cualquier otra forma de calcular logaritmos discretos en Curve25519, da el escalar tras el clamping, pero solo módulo el orden del grupo. El clamping sobrescribe 5 bits de la semilla (los bits 0, 1, 2, 254 y 255). Como un escalar tras el clamping es múltiplo de 8 y está entre 2^254 y 2^255, cada valor módulo el orden del grupo tiene como máximo un escalar posible. Una clave pública X25519 no muestra su signo, así que una clave pública deja como máximo 64 semillas candidatas. Cada candidata se puede comprobar con poco costo frente a valores públicos: la clave pública ML-KEM-768 del mismo DID, que se crea a partir de la semilla mediante HKDF, y las claves Ed25519, ML-DSA-87 y ML-KEM-1024 de una tarjeta v2. La semilla correcta se encuentra con certeza. A partir de ella se obtienen, mediante sus etiquetas HKDF, las claves privadas ML-KEM-768, ML-KEM-1024 y ML-DSA-87 y la clave del almacén de contactos, y la clave Ed25519, que también usaba la semilla directamente como su clave secreta RFC 8032. (La clave pública Ed25519 por sí sola no revelaba la semilla, porque el escalar de firma de Ed25519 se crea a partir del SHA-512 de la semilla.) Lo mismo vale para cualquiera que encuentre una forma clásica de calcular logaritmos discretos en Curve25519.

**Cómo se encontró.** El fallo lo encontró una revisión interna independiente hecha por revisores de IA que no habían visto el trabajo de diseño, al cotejar este documento con el código de la app, y lo confirmó un segundo revisor de IA al que no se le dijo el primer hallazgo. Todavía no se ha hecho ninguna auditoría externa por parte de criptógrafos humanos.

**La corrección.** En v3, cada clave se crea a partir de la semilla mediante HKDF-SHA256 con una etiqueta propia, y la semilla nunca se usa directamente como clave para nada nuevo; solo en memoria, para abrir lo que se selló para la clave antigua. Las dos claves que la usaban directamente tienen ahora sus propias etiquetas: `doughnut-forge v3 x25519 secret` para el secreto X25519 y `doughnut-forge v3 ed25519 seed` para la clave secreta Ed25519, cada una de 32 bytes de HKDF-SHA256 sin sal (sección 2.2). Cada clave pública que publica la app se crea ahora a partir de la semilla mediante HKDF, así que ningún valor público revela la semilla. Un logaritmo discreto sobre la nueva clave pública X25519 o Ed25519 solo da la salida HKDF de esa clave; llegar desde ahí a la semilla exigiría además invertir HKDF-SHA256, así que no hay semillas candidatas que comprobar. Romper X25519 solo abre entonces la mitad X25519 de una ranura de clave, y sigue haciendo falta la mitad ML-KEM, como pretende el diseño híbrido. Las palabras de recuperación no cambian, así que nadie hace un respaldo nuevo. El DID y el código de contacto de cada identidad cambian una vez (sección 2.3). Para abrir archivos sellados para la clave antigua (archivos creados antes de v3, y archivos nuevos de personas que aún tienen la tarjeta antigua), la app sigue creando la clave X25519 antigua a partir de la semilla, solo en memoria, y nunca la publica.

**A quién afecta.** A las claves publicadas por Doughnut Forge 2.0.0 y versiones anteriores, y por versiones de prueba de v3 creadas antes de la corrección. v3 es la primera versión publicada con estas claves corregidas. Todo lo publicado con las claves antiguas sigue expuesto. Dondequiera que se haya anotado el DID antiguo de una identidad, alguien con una computadora cuántica lo bastante grande podría en el futuro recuperar la semilla de esa identidad, y con ella todas las claves, antiguas y nuevas. El DID antiguo aparece en estos elementos, o los protege:

- cada tarjeta de contacto compartida antes de la corrección (tarjetas v1, y tarjetas v2 de versiones de prueba), y cualquier DID mostrado, copiado o capturado en pantalla;
- el encabezado de cada archivo en un formato anterior (engine 1), que nombra en claro el DID de cada destinatario;
- cada archivo enviado a un contacto que la app solo conoce por una tarjeta antigua (v1), incluidos los archivos enviados con v3: su ranura de clave está sellada para la clave X25519 del DID antiguo de ese contacto, así que sigue expuesta de la misma forma; una tarjeta nueva de la misma identidad no cambia eso, solo lo cambia que el contacto cree una identidad nueva.

Para una identidad así, esto abriría cada archivo sellado para ella, en cualquier formato, incluidos los archivos sellados para sus claves nuevas después de v3, y permitiría al atacante firmar como esa persona. La app no puede retirar un DID que ya ha salido. Para estas identidades, unas palabras de recuperación nuevas (una identidad nueva, con su tarjeta nueva compartida de nuevo) son la única solución. Las identidades creadas con v3, y las identidades cuyo DID antiguo nunca salió del dispositivo, no están afectadas.

### 8.1 Contra qué está diseñado v3

| Atacante | Protección |
|---|---|
| Alguien que consigue un paquete (una memoria USB perdida, un correo copiado, una carpeta en la nube) | No puede leer el contenido ni el nombre, saber si es un archivo o una carpeta (una nota viaja como texto, así que se ve que es una nota), ver para quién es ni quién lo firmó, ni saber para cuántas personas es más allá del escalón de relleno, salvo el número exacto de destinatarios conocidos solo por una tarjeta antigua (sección 8.3) |
| Alguien que graba paquetes ahora para romperlos más adelante con una computadora cuántica | Cada intercambio de claves incluye ML-KEM; cada firma v3 incluye ML-DSA-87; desde v3, romper una clave X25519 o Ed25519 no revela la semilla. No para una identidad cuyo DID anterior a v3 se compartió, para los archivos engine 1 cuyo encabezado nombra ese DID antiguo, ni para una ranura sellada para un contacto conocido solo por una tarjeta antigua (sección 3.2): consulta “Una debilidad encontrada y corregida antes del lanzamiento” |
| Alguien que cambia, corta, reordena, amplía o empalma un paquete | Se rechaza, sin guardar nada (sección 4.8; consulta la sección 8.2 para el caso de que la app se detenga mientras abre) |
| Un destinatario que reescribe el contenido con las firmas del firmante | Se rechaza: las firmas cubren el contenido |
| Alguien que construye un paquete que se abre de forma distinta para distintos destinatarios | Lo rechaza el compromiso de clave |
| Alguien que falsifica una tarjeta de contacto a nombre de un amigo | La tarjeta muestra un código de contacto v2 distinto, y la app lo muestra cuando se agrega la tarjeta. La tarjeta falsificada solo se detecta cuando la persona compara los códigos (sección 6.3). Los casos en el lanzamiento de 3.0.0 se enumeran debajo de esta tabla. |
| Alguien con el archivo de configuración que intenta adivinar contraseñas | Cada intento cuesta una ejecución de Argon2id de 256 MiB y 3 pasadas una vez que la identidad se ha desbloqueado en 3.0.0; un archivo de configuración o una copia de antes de eso sigue costando 19 MiB y 2 pasadas por intento (sección 5.4) |
| Un archivo preparado a propósito para hacer que la app falle o agotar la memoria | Las longitudes del encabezado, los fragmentos y los metadatos y los ajustes de Argon2 se comprueban con límites fijos antes de usarlos. La apertura se detiene antes de que el dispositivo se quede sin almacenamiento o memoria, y elimina lo que escribió (sección 4.8); consulta la sección 8.2 para lo que aun así cuesta. |

Tarjetas de contacto falsificadas en el lanzamiento de 3.0.0:

1. Cada DID cambia una vez, así que la primera tarjeta nueva de cada amigo o bien se agrega como un contacto nuevo, o bien reemplaza su contacto antiguo mediante “Actualizar tarjeta de contacto”; en los dos casos se muestra su código de contacto.
2. Una tarjeta nueva falsificada puede reemplazar de la misma forma a un contacto conocido solo por una tarjeta antigua, y solo se detecta cuando se comparan los códigos.
3. Hasta que una tarjeta falsificada se descubre y se elimina, los archivos firmados por quien la creó muestran el nombre del amigo, y los archivos enviados a ese contacto se sellan para las claves de la tarjeta falsificada: si lleva el propio DID de quien la creó, esa persona puede abrirlos y el amigo no; si copia el DID del amigo, no puede abrirlos ninguno de los dos.
4. Una tarjeta que repite un DID ya guardado para un contacto se rechaza si ese contacto se guardó con una clave de firma. Esto no sirve de nada en el lanzamiento de 3.0.0: cada amigo sigue guardado con su DID antiguo, así que una tarjeta falsificada que copia el DID nuevo del amigo se acepta, como contacto nuevo mediante “Agregar contacto” o como reemplazo mediante “Actualizar tarjeta de contacto”. Lo mismo vale para una tarjeta que repite el DID guardado del amigo cuando ese contacto se guardó sin clave de firma (una tarjeta antigua que no llevaba una clave de firma propia). En cada caso la app muestra el código de contacto de la tarjeta; los archivos enviados a ese contacto no se abren entonces para ninguno de los dos.

### 8.2 Contra qué NO protege

- **Un dispositivo comprometido.** El malware o cualquiera con control total del dispositivo mientras la app está desbloqueada puede leer la semilla, la contraseña, los archivos abiertos y todo lo que hay en pantalla. Ninguna app puede protegerse de su propia plataforma.
- **Alguien con la contraseña y el dispositivo, o con las 24 palabras de recuperación.** Cualquiera de estas cosas da la identidad.
- **El código del dispositivo en iPhone y iPad**, donde está activado el desbloqueo con Face ID o Touch ID: iOS acepta el código en lugar de Face ID o Touch ID.
- **Los destinatarios.** Cualquiera que pueda abrir un paquete puede guardar, copiar, reenviar o publicar lo que contiene, y puede mostrar a otros quién lo firmó (sección 7.5).
- **Los metadatos fuera del paquete.** El tamaño del archivo: el tamaño total es visible, y como el encabezado, el encuadre de cada fragmento (21 bytes: la marca, la longitud y el tag) y el bloque final de 7,331 bytes tienen un tamaño conocido, a partir de él se puede calcular exactamente el tamaño comprimido del contenido; su nombre en el disco (por defecto, el nombre original sin su extensión, más `.vlt2`, por ejemplo `report.vlt2`; cámbiale el nombre si el nombre es privado), las fechas que le da el sistema de archivos, dónde se guarda y a quién se envía a través de otras apps. La compresión hace que, cuando un atacante puede elegir parte del contenido, las diferencias de tamaño puedan revelar algo sobre el resto.
- **Canales laterales que controla la plataforma.** Un canal lateral es información que se filtra por cómo funciona un dispositivo y no por lo que produce: tiempos, consumo, comportamiento de la caché y de la memoria, el intercambio a disco y los volcados de fallos del sistema operativo, capturas de pantalla del sistema y lo que pueden ver otras apps. La app usa bibliotecas que procuran ejecutarse en tiempo constante, y borra la mayoría de los secretos que tiene cuando los descarta. Algunas copias de corta duración, hechas dentro de las bibliotecas y en partes del propio código de la app (por ejemplo, mientras se abre un archivo o mientras se crea una identidad nueva), no se borran. El núcleo de la app borra las palabras de recuperación que lee (al restaurar, al restablecer la contraseña o al comprobar las palabras) una vez que las ha usado; las palabras de una identidad nueva, creadas para mostrarse, no se borran. Borra la contraseña una vez que la ha usado, salvo que, después de un desbloqueo, la conserva hasta que la app se bloquea (sección 9.1). Las palabras de recuperación y la contraseña también pasan por las pantallas de la app cuando se muestran o se escriben; esa memoria la gestiona la vista web del sistema y la app no puede bloquearla ni borrarla.
- **Una contraseña perdida sin palabras de recuperación.** No hay servidor ni restablecimiento que no necesite las palabras de recuperación. La identidad, y cada paquete sellado solo para ella, no se pueden volver a abrir.
- **Copias sin cifrar.** El archivo original se queda donde estaba después de cifrar, y los archivos abiertos son archivos normales. Borrarlos depende de la persona. En los SSD, borrar o sobrescribir no asegura que los datos antiguos hayan desaparecido.
- **Los formatos antiguos.** Los archivos creados antes de v3 mantienen sus protecciones anteriores: sus firmas no cubren el contenido, y siempre aparecen como de un remitente desconocido.
- **Que la app se detenga mientras abre un archivo.**
  En Mac y Windows, si la propia app se detiene mientras abre algo (un fallo o un cierre forzado), un archivo o una carpeta temporal llamado `.forge-partial-…` (oculto en la Mac, visible en Windows) se queda en la carpeta de destino hasta que la app se vuelve a iniciar y lo elimina (sección 4.8). Contiene la parte ya descifrada, antes de que se comprobaran las firmas. Hasta entonces, cualquiera que pueda leer esa carpeta puede leerlo; si no se puede acceder a la carpeta en ese inicio, el elemento se queda y la app dice dónde está. Al salir con normalidad se elimina al momento. En iPhone, iPad y Android, la app abre los archivos en su propia carpeta privada y la vacía cada vez que se inicia, así que no queda nada en una carpeta que la persona pueda ver.
- **Un paquete preparado a propósito que agota la memoria o el almacenamiento.**
    Un paquete preparado a propósito puede descomprimirse hasta ocupar mucho más que su propio tamaño. La app lo detiene antes de que el dispositivo se quede corto (sección 4.8) y elimina lo que escribió, pero hasta entonces ocupa almacenamiento o memoria del dispositivo, y otras apps pueden tener menos durante un momento. Las notas en el formato nuevo se comprueban con sus firmas antes de descomprimirse. Los archivos y carpetas en el formato nuevo se escriben a medida que se leen y se comprueban al final; los paquetes en formatos anteriores (engine 1 y engine 2) tienen una firma solo sobre el encabezado, no sobre su contenido. Cualquiera puede crear un paquete así para cualquier persona cuyo DID o tarjeta de contacto tenga.
- **Una futura computadora cuántica, para identidades cuyo DID antiguo se compartió.** Para una identidad cuyo DID o tarjeta de contacto anterior a v3 se compartió, y para cada archivo engine 1 cuyo encabezado nombra ese DID, una computadora cuántica lo bastante grande podría recuperar la semilla y todas las claves, y abrir lo que se selló para esa identidad. Unas palabras de recuperación nuevas (una identidad nueva) son la única solución (“Una debilidad encontrada y corregida antes del lanzamiento”, arriba). Lo mismo vale para un archivo enviado a un contacto que la app solo conoce por una tarjeta antigua, incluso por un remitente con v3: esa ranura está sellada para el DID antiguo del contacto (sección 3.2). Actualizar el contacto con su tarjeta nueva no elimina esto, porque su semilla, y con ella sus claves nuevas, se puede recuperar a partir de ese DID antiguo; lo único que lo elimina para los archivos posteriores es que el contacto cree una identidad nueva y comparta su tarjeta.
- **Sin secreto hacia adelante y sin revocación.** Los archivos se sellan para las claves de larga duración de cada destinatario, creadas a partir de la semilla (solo la parte del remitente de cada ranura es nueva), así que quien consiga más adelante las 24 palabras de recuperación o la semilla puede abrir cada archivo grabado que se envió a esa identidad. Una identidad filtrada no se puede revocar ni rotar salvo creando una identidad nueva, y los archivos antiguos siguen pudiéndose leer con la antigua.
- **Debilidades aún desconocidas** en los algoritmos o las bibliotecas que se usan. El diseño híbrido limita el daño de un algoritmo roto, para las identidades a las que no afecta el límite anterior; no puede descartar fallos en los dos.

### 8.3 Qué se puede ver sin la clave (un paquete v3)

| | Sin la clave |
|---|---|
| Contenido del archivo y nombre original | Oculto |
| Archivo o carpeta | Oculto (una nota viaja como texto, así que se ve que es una nota) |
| Para quién es, quién lo firmó | Oculto |
| Cuántas personas pueden abrirlo | Solo el escalón de relleno: 4, 8, 16, 32, 64, y después múltiplos de 64 |
| Cuántos destinatarios tienen una tarjeta antigua | Visible, con exactitud (no quiénes): el relleno nunca agrega ranuras de tarjeta antigua, así que este número no está oculto. Baja a medida que la gente comparte su tarjeta nueva |
| Longitud del nombre original | Solo el escalón de relleno de los metadatos (512 bytes, 1 KiB, 2 KiB, ...) |
| Tamaño | Visible: el tamaño total del archivo, a partir del cual se puede calcular exactamente el tamaño comprimido del contenido (el encabezado, los 21 bytes de encuadre de cada fragmento y el bloque final de 7,331 bytes tienen un tamaño conocido) |
| Que es un archivo de Doughnut Forge, engine 3, suite 1 | Visible |
| Fechas | Ninguna dentro, salvo dentro de una carpeta (la fecha de última modificación de cada archivo, que solo pueden leer los destinatarios) |

<details class="checked">
<summary>Cómo se comprueba</summary>

Cada una de las protecciones de la sección 8.1 se prueba en la sección indicada junto a ella. Además, unas pruebas automáticas examinan los bytes guardados de un paquete v3 entero, sus ranuras, su compromiso y su bloque final, una tarjeta v2 y un blob de identidad de la versión 2, y comprueban que ninguno comparte ninguna secuencia de 8 bytes con un secreto. Para el paquete entero, estos secretos son la clave del paquete, las tres subclaves creadas a partir de ella, la semilla del remitente y los secretos Ed25519, ML-DSA-87, ML-KEM-768 y ML-KEM-1024 creados a partir de ella, y la semilla y los secretos ML-KEM del destinatario; para la tarjeta v2, la semilla y sus secretos Ed25519, ML-DSA-87 y ML-KEM-1024; para el blob de identidad, la semilla y la clave creada a partir de la contraseña. Las longitudes preparadas a propósito y los ajustes de Argon2 fuera de rango se rechazan antes de hacer ningún trabajo, sin que la app falle.

</details>

---

## 9. Diferencias entre plataformas

**En resumen.** La criptografía es la misma en todas las plataformas: un solo núcleo compartido, los mismos formatos y los mismos bytes. Lo que cambia es cómo protege cada plataforma los archivos de la app y cómo funciona el desbloqueo con huella o rostro. Android protege los archivos de la app de forma distinta al iPhone, y este documento no atribuye a Android la protección de archivos del iPhone.

### 9.1 Igual en todas partes

- Un solo núcleo en Rust hace toda la criptografía en todas las plataformas: el mismo código, los mismos formatos, los mismos bytes. Un paquete, una tarjeta o una identidad creados en una plataforma se abren en todas las demás.
- El blob de identidad, el almacén de contactos cifrado y el archivo de configuración tienen el mismo formato en todas partes.
- Mientras está desbloqueada, la semilla se guarda en memoria protegida por libsodium y se borra cuando la app se bloquea. El núcleo también conserva la contraseña, en memoria normal, y la borra cuando la app se bloquea.
- Las palabras de recuperación restauran la misma identidad en cualquier plataforma.

### 9.2 Dónde se guarda la identidad y cómo funciona el desbloqueo

| Plataforma | Blob de identidad | Desbloqueo | Protección adicional de la plataforma |
|---|---|---|---|
| **iPhone y iPad** | En el archivo de configuración de la app | Contraseña, o Face ID / Touch ID si está activado. Entonces la contraseña (no la semilla) se guarda en el llavero de iOS, solo en este dispositivo y legible solo mientras el dispositivo está desbloqueado; iOS la libera tras Face ID, Touch ID o el código del dispositivo. | Todos los archivos de la app usan la protección de datos “Complete” de iOS: ilegibles mientras el dispositivo está bloqueado. Archivo de configuración fuera de los respaldos. Cubierta de privacidad en el selector de apps. |
| **Android** | En el archivo de configuración de la app, en la carpeta privada de la app | Contraseña, o desbloqueo con huella o rostro cuando el teléfono tiene registrada una biometría fuerte. La contraseña se guarda cifrada con una clave del Android Keystore que exige, en cada uso, una huella o un rostro reconocidos con biometría fuerte, sin alternativa con el PIN del teléfono. Agregar una huella o un rostro nuevos inutiliza esa clave, y entonces la app pide la contraseña y explica por qué. | Almacenamiento cifrado por credenciales: ilegible tras un reinicio hasta el primer desbloqueo del teléfono, pero legible mientras está bloqueado después de eso. Sin respaldo de la app ni transferencia entre dispositivos. Las versiones de lanzamiento bloquean las capturas y las grabaciones de pantalla. |
| **Mac** | En el archivo de configuración de la app | Solo contraseña | App Sandbox de macOS. Archivo de configuración fuera de los respaldos de Time Machine. |
| **Windows** | En el archivo de configuración de la app | Solo contraseña | Ninguna específica de la app. |
| **Linux** | Linux todavía no es una plataforma compatible; no se afirma nada sobre ella. | | |

### 9.3 Android no es iOS

Android no tiene un equivalente de la clase de protección de datos de iOS que usa el iPhone para los archivos de la app. En un teléfono Android que está bloqueado pero se ha desbloqueado desde su último reinicio, un atacante que consiga saltarse la separación entre apps del propio Android (un teléfono con root o vulnerado) puede leer los archivos de la app. Los paquetes, el blob de identidad y el almacén de contactos siguen cifrados por la app y necesitan las claves o la contraseña de la persona. El DID y el nombre visible del archivo de configuración no lo están, y un archivo que la app acaba de abrir se puede leer en su carpeta privada hasta que la app la vacía (cuando se cierra la ventana de descifrado, después de compartir o guardar el archivo, o en el siguiente inicio). Nada en los textos de la app atribuye a Android una protección de datos como la de iOS.

En Android, si la System WebView del teléfono es anterior a la versión 111, la app solo muestra una pantalla que pide a la persona que la actualice desde Google Play; su botón abre Google Play, y la propia app no hace ninguna conexión.

### 9.4 Biometría en el escritorio

El código para desbloquear con biometría (huella o rostro) en el escritorio existe, pero está desactivado: el núcleo en Rust se niega a liberar una contraseña guardada en el escritorio, y las pantallas no lo ofrecen en Mac ni en Windows.

### 9.5 Los mismos bytes en cada procesador

Una biblioteca puede, en casos raros, calcular resultados distintos en procesadores distintos. Por eso las pruebas poscuánticas (sección 11) se ejecutan en cada familia de procesadores para la que se publica la app: Mac arm64 (todas las pruebas), Mac x86_64 y el simulador de iOS (los datos de prueba del NIST, el cotejo con libcrux, las pruebas de claves, formato y modificación; los archivos de prueba v3 congelados), Android arm64 y armv7 (las mismas pruebas, ejecutadas en un Pixel 6a, con los datos de prueba comprobados archivo por archivo con la copia de la máquina de compilación antes de la ejecución, y comparando el número de vectores de prueba y de archivos comprobados), y Windows x86_64 (las mismas pruebas, ejecutadas en la versión de lanzamiento en Windows antes de crear la app de Windows). El hardware de iPhone y iPad se comprueba a través de la propia app: con la 3.0.0, los archivos cifrados en un Mac y en un teléfono Android se abren en un iPhone y en un iPad, y los archivos cifrados allí se abren en los demás.

### 9.6 Tiempo de desbloqueo

Tiempo mediano de una ejecución de Argon2id con el ajuste v2 (256 MiB, 3 pasadas, 1 carril), cinco ejecuciones en cada caso: Mac arm64 355 ms; emulador de Android (arm64) 440 ms; simulador de iOS 793 ms; Pixel 6a 597 ms con la versión de 64 bits que ejecuta el teléfono, y 2,304 ms con la versión de 32 bits, que solo ejecutan los teléfonos sin soporte de 64 bits. El tiempo en un iPhone real no se midió por separado. Los teléfonos más lentos tardan más; el ajuste se guarda en el blob, así que nada se rompe.

<details class="checked">
<summary>Cómo se comprueba</summary>

Unas pruebas automáticas leen la configuración y el código de la app de Android. Comprueban que las versiones de lanzamiento bloquean las capturas y las grabaciones de pantalla y desactivan el respaldo de la app y la transferencia entre dispositivos. También comprueban que las versiones de lanzamiento no incluyen los permisos para usar internet y para ver las conexiones de red. Se comprueba que el desbloqueo con huella o rostro exige una biometría fuerte en cada uso. En Mac, iPhone y iPad, unas pruebas comprueban que el archivo de configuración está marcado para quedar fuera de los respaldos. Se comprueba que el núcleo rechaza la vía biométrica de escritorio. Los tiempos de desbloqueo se midieron a mano, cinco ejecuciones en cada plataforma, y se indica la mediana.

</details>

---

## 10. Aleatoriedad

**En resumen.** Cada valor aleatorio que usa la app para v3, como las claves, viene directamente del generador aleatorio seguro del sistema operativo, a través de una sola parte pequeña de la app. Si el sistema operativo no puede dar bytes aleatorios, la operación se detiene; la app nunca recurre a nada más débil.

### 10.1 Una sola fuente

Cada valor aleatorio que usa el código de v3 viene del generador aleatorio seguro del sistema operativo, a través de un único módulo pequeño basado en la biblioteca `getrandom`. Cada obtención va directamente al sistema operativo; no se siembra nada, no se guarda nada en caché y ninguna obtención se reutiliza para dos fines. Si la fuente del sistema operativo falla, la operación falla; nunca recurre a bytes más débiles. El módulo también comprueba que la fuente responde antes de que empiece un trabajo, así que un trabajo falla antes de empezar y no a medias.

### 10.2 Qué se obtiene

| Valor | Bytes | Cuándo |
|---|---|---|
| Clave del paquete (DEK) | 32 | cada paquete |
| file_salt | 32 | cada paquete |
| ID de progreso (no se guarda) | 16 | cada paquete |
| Secreto X25519 efímero | 32 | cada ranura, real o señuelo |
| Aleatoriedad de encapsulación ML-KEM m | 32 | cada ranura, real o señuelo |
| Semilla de la clave ML-KEM-1024 desechable | 64 | cada ranura señuelo |
| Secreto X25519 desechable | 32 | cada ranura señuelo |
| Valor envuelto del señuelo | 32 | cada ranura señuelo |
| Sorteos del barajado | 4 cada uno, más si hay rechazo | cada paquete |
| Aleatoriedad “hedged” de ML-DSA | 32 | cada firma de paquete y cada tarjeta |
| Sal y nonce del blob de identidad v2 | 16 + 12 | cada envoltura |
| Semilla de una identidad nueva | 32 | cada identidad nueva |
| Nonce del almacén de contactos | 12 | cada guardado del almacén de contactos |
| Posiciones de la comprobación de las palabras de recuperación | 1 por posición, más si hay rechazo | cada comprobación de las palabras de recuperación |
| Nombre de la salida temporal (`.forge-partial-…`) | 8 | cada archivo o carpeta temporal |
| Carpeta de registros de cada ejecución de la app | 8 | cada inicio |
| Nombre de la carpeta de entrada para un archivo compartido con la app (Android) | 16 | cada archivo compartido con la app o elegido |

<details class="checked">
<summary>Cómo se comprueba</summary>

Unas pruebas automáticas sellan muchas ranuras de clave y blobs de identidad y comprueban que cada valor aleatorio es nuevo cada vez y que los valores obtenidos para fines distintos no comparten bytes. Se comprueba que la fuente de aleatoriedad responde y que da una salida distinta cada vez.

</details>

---

## 11. Pruebas

**En resumen.** Cada cambio en la criptografía se escribió empezando por las pruebas. Los algoritmos poscuánticos se comprueban con los propios datos de prueba del NIST y con una segunda implementación independiente. Los archivos de muestra en cada formato anterior que la app aún lee se conservan con las pruebas, y cada versión nueva debe abrirlos.

### 11.1 Datos de prueba del NIST

Se ejecuta un subconjunto de los vectores de prueba ACVP del NIST (respuestas conocidas publicadas, tomadas el 13 de noviembre de 2026, con su origen y el hash del archivo completo del NIST registrados) para ML-KEM-768 y ML-KEM-1024 (generación de claves, encapsulación, desencapsulación) y ML-DSA-87 (generación de claves, firma, comprobación de firmas). Los archivos de datos de prueba están fijados por hash.

### 11.2 El cotejo con libcrux

El código RustCrypto de la app se compara con libcrux, una implementación independiente que solo se usa en las pruebas. Con 3 semillas fijas y 200 semillas aleatorias nuevas en cada caso, las dos deben dar claves públicas, textos cifrados y secretos compartidos ML-KEM-768 y ML-KEM-1024 idénticos, abrir los textos cifrados de la otra y coincidir en el resultado de rechazo implícito de FIPS 203 para un texto cifrado cambiado; y claves públicas y firmas ML-DSA-87 idénticas a partir de la misma semilla y aleatoriedad, aceptando cada una las firmas de la otra, y RustCrypto rechazándolas para otro mensaje. libcrux, al derivar por su cuenta las claves nuevas de la identidad, también debe obtener las mismas claves.

### 11.3 Archivos de prueba congelados, fijados por hash

Cada formato anterior que la app aún lee tiene archivos de prueba congelados, creados una vez por un generador y nunca regenerados: paquetes engine 1 y engine 2, blobs de identidad, palabras de recuperación, almacenes de contactos, archivos de configuración y una tarjeta v1. v3 agrega paquetes congelados (una nota, un archivo con un destinatario de tarjeta antigua, una carpeta que ocupa dos fragmentos), una tarjeta v2, un blob de identidad v2 y un paquete sellado para la tarjeta v2 de una segunda persona, y, para la corrección de claves de la sección 8, una tarjeta v2 creada con las claves nuevas, paquetes (engine 2 y v3) sellados para las claves nuevas, y las claves nuevas y los DID nuevos esperados de las identidades de prueba. El SHA-256 de cada archivo congelado está fijado, y las pruebas fallan si algún archivo no está fijado o ha cambiado. Cada versión posterior debe seguir abriéndolos todos.

### 11.4 Pruebas de modificación

Cada uno de estos casos se rechaza, y no se guarda nada: un paquete cortado en cada límite entre fragmentos, dentro de un fragmento, en el bloque final y un byte antes; un byte después del bloque final; todos los demás valores de la marca de cada fragmento; un byte cambiado en la sal, una ranura, el compromiso, los metadatos, la longitud, el texto cifrado y el tag de un fragmento, y el bloque final; una suite desconocida; longitudes preparadas a propósito; un número de ranuras que no es un número con relleno; un destinatario que reconstruye el contenido con las firmas del firmante; un paquete que contiene dos claves; una ranura movida a otro archivo; una clave X25519 de orden pequeño falsificada; una clave de destinatario cambiada.

### 11.5 Pruebas de formato y de ida y vuelta

Se prueba la estructura byte a byte, junto con las reglas de relleno, las ranuras señuelo, la equidad del barajado, que dos sellados del mismo archivo no compartan nada salvo la estructura, y que los paquetes se abran solo para su remitente y sus destinatarios.

### 11.6 Pruebas de fugas

Se prueba que los bytes guardados de un paquete v3 (encabezado, ranuras, compromiso, bloque final), una tarjeta v2 y un blob de identidad v2 no comparten ninguna secuencia de 8 bytes con un secreto: para el paquete entero, la clave del paquete, las tres subclaves creadas a partir de ella, la semilla del remitente y los secretos Ed25519, ML-DSA-87, ML-KEM-768 y ML-KEM-1024 creados a partir de ella, y la semilla y los secretos ML-KEM del destinatario; para la tarjeta v2, la semilla y sus secretos Ed25519, ML-DSA-87 y ML-KEM-1024; para el blob de identidad, la semilla y la clave creada a partir de la contraseña.

### 11.7 Revisiones

Cada parte del trabajo la revisó un revisor de IA que no había visto el trabajo, y cada problema que encontraron esas revisiones se corrigió o se planteó al desarrollador antes de integrar el trabajo. Antes del lanzamiento, un revisor de IA nuevo revisó la versión completa, con un segundo repaso que leyó entero el código que lee y escribe los archivos v3, y otra revisión de IA buscó cualquier cosa que hubieran roto los últimos cambios antes del lanzamiento. Son revisiones internas, hechas por revisores de IA, no una auditoría externa: todavía no se ha hecho ninguna auditoría por parte de criptógrafos humanos.

### 11.8 Comprobaciones completas

Las comprobaciones completas pasaron para la 3.0.0 en Mac, junto con las pruebas de Android. En Windows, las mismas pruebas se ejecutan en la versión de lanzamiento antes de crear la app de Windows.

<details class="checked">
<summary>Cómo se comprueba</summary>

Las pruebas descritas aquí se conservan con el código de la app. Las pruebas que cubren un cambio se ejecutan con ese cambio, y el conjunto completo se ejecuta en las plataformas indicadas en la sección 9.5 antes del lanzamiento. Los archivos de prueba congelados están fijados por sus hashes, así que un archivo cambiado o regenerado hace que fallen las pruebas.

</details>

---

## 12. Compatibilidad con formatos anteriores

**En resumen.** Cada archivo `.vlt2`, y cada identidad, palabra de recuperación y contacto creados con una versión anterior, siguen funcionando, sin ningún paso nuevo. El único cambio visible: el DID y el código de contacto de cada identidad cambian una vez (sección 2.3), así que los contactos necesitan la tarjeta nueva para que los archivos muestren el nombre del remitente. Los archivos antiguos nunca se cambian. Los archivos nuevos no se abren en versiones anteriores de la app, que muestran un error (en 2.0.0, “No se pudo terminar”) y no cambian nada; basta con actualizar a v3 en cuanto esté disponible en la tienda de apps de la persona.

### 12.1 Qué sigue funcionando

| Lo que tiene una persona | Después de v3 |
|---|---|
| Paquetes creados antes de v3 (engine 1 y engine 2; terminan en `.vlt2`, igual que los archivos v3) | Se abren como antes, para siempre. Se muestran como “No se muestra el remitente”, con “Este archivo se creó con una versión anterior de Doughnut Forge, así que no indica quién lo envió.”, incluso si vienen de un contacto o de la persona. |
| Blob de identidad v1 | Se desbloquea como antes; se vuelve a envolver como v2, vinculado al DID nuevo, en el siguiente desbloqueo, sin ningún paso nuevo |
| 24 palabras de recuperación | Sin cambios; al restaurar se obtienen la misma semilla, el DID nuevo y todas las claves |
| El DID, la tarjeta de contacto y el código de contacto de la propia persona | Cambian una vez, en el primer desbloqueo en v3 (sección 2.3). Los archivos sellados para la tarjeta antigua se siguen abriendo. Los contactos que tienen la tarjeta antigua necesitan la nueva antes de que los archivos de la persona puedan mostrar su nombre |
| Almacén de contactos | Se abre como antes; solo campos opcionales nuevos |
| Tarjetas de contacto v1 | Se importan como antes; los archivos de esos contactos se muestran como de remitente desconocido hasta que compartan una tarjeta v2 |
| Contactos guardados | Se conservan, y se les puede seguir enviando (una ranura ML-KEM-768 sellada para el DID antiguo). Elegir una tarjeta v2 con un DID nuevo en “Actualizar tarjeta de contacto” reemplaza el contacto, conservando su nombre; compara su código de contacto. |
| Configuración de huella, rostro, Face ID y Touch ID | Sin cambios |

### 12.2 Qué pasa al guardar

La app nunca reescribe un paquete existente. Cada paquete que crea a partir de v3 es un paquete v3, también cuando una persona abre un archivo antiguo y lo vuelve a cifrar. Los archivos antiguos del disco nunca se cambian.

### 12.3 Apps anteriores y archivos nuevos

- Una app anterior no puede abrir paquetes v3 ni un blob de identidad v2, y rechaza una tarjeta v2 como versión no compatible (comprobado en el código de la versión de producción; la comprobación de compatibilidad hacia adelante no prueba tarjetas). No se escribe nada y no se pierde nada.
- Las cuatro versiones publicadas comprobadas, 2.0.0 (la versión de producción), 0.4.44, 0.4.42 y 0.4.41, rechazan cada una un paquete v3 y no escriben nada. (Comprobado ejecutando el motor de cada una en la Mac con cada paquete v3 congelado: cada una falla con un error que nombra el engine no compatible y no escribe nada en el destino ni junto al archivo.) A partir de esta versión, un archivo de una versión aún más reciente se indica como “Creado con una versión más reciente”.
- Un blob de identidad v2 en una app anterior (solo posible volviendo a una versión anterior en una máquina de pruebas) falla como una contraseña incorrecta; las palabras de recuperación siguen restaurando la identidad.
- v3 llega a cada tienda de apps por separado, a medida que cada tienda la pone a disposición. Hasta que llega a la tienda de una persona, la app de esa persona no puede abrir archivos v3, como se describe arriba, y no se pierde nada; después de actualizar, esos mismos archivos se abren.

<details class="checked">
<summary>Cómo se comprueba</summary>

Los archivos congelados de cada formato anterior que aún se lee (paquetes engine 1 y engine 2, blobs de identidad de la versión 1, palabras de recuperación, almacenes de contactos, archivos de configuración y una tarjeta v1) se conservan sin cambios y las pruebas de cada versión nueva los abren. Los archivos creados con el código de la versión anterior también se conservan y se abren, carpetas incluidas. Unas pruebas comprueban que un paquete, una tarjeta o una identidad de una versión más reciente se indican como “Creado con una versión más reciente”, y que una app anterior lee el nombre de una identidad de la versión 2 y después no consigue desbloquearla, como ocurriría con una contraseña incorrecta. La versión de producción, 2.0.0, y tres anteriores, 0.4.44, 0.4.42 y 0.4.41, se comprueban una a una para que rechacen cada archivo de prueba v3 congelado con un error que nombra el engine no compatible, sin escribir nada en el destino ni junto al archivo, y sigan abriendo los archivos creados con el código actual en los formatos que conocen.

</details>

---

## 13. Bibliotecas

**En resumen.** Doughnut Forge usa bibliotecas de código abierto conocidas para cada algoritmo y no escribe sus propios cifrados. La forma en que se combinan (secciones 4 a 6) es código propio de la app.

Según la lista bloqueada de versiones de bibliotecas de la app para la versión 3.0.0.

| Fin | Biblioteca | Versión |
|---|---|---|
| AES-256-GCM | aes-gcm (RustCrypto) | 0.10.3 |
| Argon2id | argon2 (RustCrypto) | 0.5.3 |
| ML-KEM-768 y ML-KEM-1024 | ml-kem (RustCrypto) | 0.3.2 |
| ML-DSA-87 | ml-dsa (RustCrypto) | 0.1.2 |
| X25519 | x25519-dalek | 2.0.1 |
| Ed25519 | ed25519-dalek | 2.2.0 |
| Curve25519 | curve25519-dalek | 4.1.3 |
| HKDF | hkdf (RustCrypto) | 0.12.4 |
| SHA-256 y SHA-512 | sha2 (RustCrypto) | 0.10.9 |
| Comparación en tiempo constante | subtle | 2.6.1 |
| Fuente aleatoria del sistema operativo | getrandom | 0.2.17 (el módulo de aleatoriedad propio de la app; otras bibliotecas también incorporan 0.3.4 y 0.4.3 a la compilación) |
| Palabras de recuperación | bip39 | 2.2.2 |
| Secretos en memoria | secrets (libsodium) | 1.3.0 |
| Borrado de secretos de la memoria | zeroize | 1.9.0 |
| Compresión | zstd | 0.13.4 |
| Solo para el cotejo en pruebas, nunca en la app | libcrux-ml-kem, libcrux-ml-dsa | 0.0.11 |

<details class="checked">
<summary>Cómo se comprueba</summary>

Las versiones de arriba se leen de la lista bloqueada de bibliotecas de la app, que fija la versión exacta de cada biblioteca en cada compilación. Una prueba automática comprueba que las bibliotecas de compresión se mantienen en las versiones que corrigen sus avisos publicados o en otras posteriores. Las bibliotecas poscuánticas se comprueban con los datos de prueba del NIST y con libcrux, como se describe en la sección 11.

</details>

---

## Glosario

- **AES-256-GCM.** Un cifrado muy usado que cifra los datos y agrega un tag de 16 bytes, para que cualquier cambio en los datos cifrados haga que no se puedan abrir. “256” es la longitud de la clave en bits.
- **Argon2id.** Una función de refuerzo de contraseñas que hace que cada intento de adivinar una contraseña cueste una cantidad fija de tiempo y memoria.
- **Datos asociados (AAD).** Datos adicionales que no se cifran pero están vinculados a un mensaje cifrado, de modo que cambiarlos hace que el mensaje no se pueda abrir.
- **BIP-39.** Un estándar publicado para escribir un secreto como una lista de palabras.
- **Tarjeta de contacto.** Un archivo pequeño (`.vltc2`) que contiene el nombre y las claves públicas de una persona, y que esa persona comparte para que otros puedan enviarle archivos.
- **Código de contacto.** 16 caracteres creados a partir del DID de una identidad y, en una tarjeta nueva, de sus dos claves de firma. Dos personas lo comparan en persona o en una llamada para asegurarse de que una tarjeta es la correcta.
- **DEK, clave del paquete.** La clave aleatoria que protege un archivo. Se bloquea por separado para cada persona a la que va destinado el archivo.
- **DID.** Identificador descentralizado: el nombre público de una identidad, que nombra sus claves públicas X25519 y ML-KEM-768.
- **Ed25519.** Un esquema de firma clásico muy usado.
- **Clave efímera.** Una clave creada de nuevo para un solo uso y desechada después.
- **Hash (SHA-256, SHA-512).** Una función que convierte cualquier entrada en una huella corta de longitud fija; cambiar cualquier byte de la entrada cambia la huella por completo.
- **HKDF.** Una función estándar que convierte un secreto en varias claves independientes, cada una ligada a su propia etiqueta.
- **Híbrido.** Un método clásico y un método poscuántico usados juntos, para que un atacante tenga que romper los dos. La sección 8 indica un límite, para las identidades cuyo DID anterior a v3 se compartió.
- **Compromiso de clave.** Un valor guardado en un archivo que lo une exactamente a una clave, para que un archivo no se pueda hacer abrir de forma distinta para personas distintas.
- **Ranura de clave.** La parte del encabezado de un archivo que contiene la clave del archivo, bloqueada para una persona.
- **ML-DSA-87.** El esquema de firma poscuántico estandarizado por el NIST en FIPS 204, en su ajuste de mayor fuerza.
- **ML-KEM-768, ML-KEM-1024.** El intercambio de claves poscuántico estandarizado por el NIST en FIPS 203. 1024 es el ajuste de mayor fuerza.
- **NIST.** El Instituto Nacional de Estándares y Tecnología de EE. UU., que publica los estándares poscuánticos que se usan aquí.
- **Nonce.** Un “número usado una vez”: un valor que nunca debe repetirse con la misma clave.
- **Poscuántico.** Diseñado para resistir ataques de futuras computadoras cuánticas.
- **Palabras de recuperación.** Las 24 palabras que son la semilla, anotada.
- **Sal.** Un valor aleatorio que se mezcla al crear una clave, para que la misma contraseña o el mismo secreto den una clave distinta cada vez.
- **Semilla.** El único secreto de 32 bytes a partir del cual se crean todas las claves de una identidad.
- **Canal lateral.** Información que se filtra por cómo funciona un dispositivo (tiempos, consumo, memoria) y no por lo que produce.
- **Firma.** Un valor creado con una clave privada que cualquiera con la clave pública correspondiente puede comprobar, y que muestra que los datos firmados no han cambiado desde que se firmaron.
- **X25519.** Un intercambio de claves clásico muy usado, basado en curvas elípticas.
- **Zstandard.** Un método de compresión, que se usa antes del cifrado para que los archivos ocupen menos.
