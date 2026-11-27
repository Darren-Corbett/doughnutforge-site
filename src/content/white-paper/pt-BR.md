---
title: White paper de segurança do Doughnut Forge
description: "Como o Doughnut Forge protege arquivos, chaves e identidades: primeiro em palavras simples, depois com todo o detalhe técnico e como cada parte é conferida."
lead: Como o Doughnut Forge protege arquivos, chaves e identidades. Cada seção começa em palavras simples e depois traz todos os detalhes.
pdf: Baixar o white paper (PDF)
lang: pt-BR
reference: Esta é uma tradução. A versão em inglês é a referência.
---

## Visão geral

**O que o Doughnut Forge protege.** O Doughnut Forge criptografa arquivos, pastas e notas para que somente as pessoas a quem eles se destinam possam abri-los. Ele roda no Android, no iPhone e iPad, no Mac e no Windows. Não tem servidores, contas nem armazenamento na nuvem. As chaves são criadas no dispositivo, os arquivos são criptografados no dispositivo, e nada sai do dispositivo a menos que a pessoa o compartilhe.

**Como.** Cada pessoa tem uma identidade: um segredo feito de 32 bytes aleatórios, anotado como 24 palavras de recuperação. Todas as chaves dessa pessoa são criadas a partir dele. Quando um arquivo é criptografado, ele é trancado com uma chave nova só dele, e essa chave é então trancada separadamente para cada pessoa que pode abri-lo. Cada uma dessas trancas usa dois métodos ao mesmo tempo: um clássico, confiável há muito tempo, e um pós-quântico, projetado para resistir a ataques de futuros computadores quânticos. Os métodos pós-quânticos são padrões do NIST (o NIST é o Instituto Nacional de Padrões e Tecnologia dos EUA). Um atacante teria de quebrar os dois, com um limite: para uma identidade cujo nome público (o DID dela) de antes da v3 foi compartilhado, um futuro computador quântico ainda poderia reconstruir todas as chaves (seção 8, “Uma falha encontrada e corrigida antes do lançamento”). Cada arquivo novo também é assinado duas vezes pela pessoa que o criou, de novo com um método clássico e um pós-quântico, e as assinaturas cobrem o arquivo inteiro. No dispositivo, a identidade fica trancada sob a senha da pessoa, reforçada por uma função deliberadamente lenta e que exige muita memória, para que adivinhar senhas saia caro.

**O que a pessoa vê.** Um arquivo no formato novo que foi alterado, cortado, reordenado ou misturado com outro arquivo não abre, e nada dele é mantido, a não ser que a pessoa interrompa no meio a abertura de uma pasta: nesse caso, os arquivos já concluídos são mantidos (seção 7.4).

Em um Mac ou em um computador Windows, se o próprio app for interrompido enquanto um arquivo está sendo aberto (por uma falha ou um encerramento forçado), uma cópia temporária da parte já aberta pode ficar na pasta em que ele estava sendo aberto, até a próxima vez que o app iniciar. O app registra cada cópia desse tipo antes de criá-la e a remove na próxima inicialização; quando não consegue acessar a pasta, ele informa à pessoa onde a cópia está, depois do desbloqueio, a cada inicialização, até a cópia sumir (seções 4.8 e 8.2). No iPhone, iPad e Android, o app abre os arquivos na própria pasta privada, que ele esvazia toda vez que inicia.

O app indica um contato como remetente somente quando o arquivo é assinado com as chaves do novo cartão desse contato. Caso contrário, mostra que o remetente é desconhecido. O nome só é tão confiável quanto o cartão: compare o código de contato.

**Contra o que ele não protege.**

- Um dispositivo que já está comprometido (malware, ou alguém com controle do dispositivo enquanto o app está desbloqueado).
- Qualquer pessoa que tenha as 24 palavras de recuperação, ou a senha junto com o dispositivo; no iPhone e iPad com Face ID ou Touch ID ativado, também qualquer pessoa com o dispositivo e o código dele.
- O que os destinatários fazem com um arquivo depois de abri-lo. Os destinatários também podem mostrar a outras pessoas quem assinou um arquivo.
- O que pode ser visto de fora de um arquivo: o tamanho, o nome no disco, as datas, onde ele fica guardado e como é enviado.
- Uma senha perdida quando as palavras de recuperação também se perderam. Não há servidor nem outro caminho de volta.
- Um futuro computador quântico, para uma identidade cujo DID ou cartão de contato de antes da v3 foi compartilhado, para todo arquivo de formato antigo (engine 1) cujo cabeçalho cite esse DID, e para um arquivo enviado a um contato conhecido só por um cartão antigo, porque a chave desse arquivo fica trancada para o DID antigo desse contato (seção 3.2). Novas palavras de recuperação (uma nova identidade) são a única correção para uma identidade exposta. Atualizar um contato com o novo cartão dele não ajuda: o DID antigo dele estava no cartão antigo, então a semente dele, e com ela as novas chaves dele, continua exposta. Só o contato criar uma nova identidade e compartilhar o cartão dela protege os arquivos posteriores (seção 8).
- Qualquer pessoa que mais tarde obtenha as palavras de recuperação ou a semente de uma identidade. Não há sigilo futuro (forward secrecy) nem revogação: os arquivos são selados para as chaves de longa duração de cada destinatário, criadas a partir da semente (só o lado do remetente em cada slot é novo), então quem mais tarde obtiver as 24 palavras de recuperação ou a semente pode abrir todo arquivo enviado a essa identidade do qual tenha guardado uma cópia. Uma identidade vazada não pode ser revogada nem trocada, a não ser criando uma nova identidade, e os arquivos antigos continuam legíveis com a antiga.
- Falhas nos algoritmos que ninguém encontrou ainda. Usar dois métodos ao mesmo tempo limita o dano se um deles for quebrado (para identidades que não caem no limite acima); não pode descartar falhas nos dois.

**O que há de novo no formato criptográfico v3.** A v3 é um novo formato de arquivo, um novo cartão de contato, um novo código de contato e uma nova forma de guardar a identidade sob uma senha. Ela acrescenta ML-KEM-1024 e ML-DSA-87 (os níveis mais fortes dos padrões ML-KEM e ML-DSA do NIST) a toda identidade, assina o arquivo inteiro com uma assinatura clássica e uma pós-quântica, liga cada parte de um arquivo a todas as outras, mostra só um intervalo aproximado de para quantas pessoas é um arquivo e de quão longo é o nome dele (o número de destinatários conhecidos só por um cartão antigo continua aparecendo exato), e guarda a identidade com configurações de senha muito mais fortes. Ela também cria as chaves X25519 e Ed25519 de cada identidade a partir da semente com rótulos próprios, então o DID e o código de contato de cada identidade mudam uma vez (seção 2.3). Todo arquivo `.vlt2` criado por uma versão anterior continua abrindo.

**Sobre este documento.** Ele descreve o Doughnut Forge 3.0.0, a versão que introduz o formato criptográfico v3. O Doughnut Forge não passou por uma auditoria de segurança externa: nenhuma auditoria feita por criptógrafos humanos ocorreu ainda. As revisões descritas na seção 11.7 foram feitas por revisores de IA. Cada seção começa com um breve resumo em palavras simples, depois traz todos os detalhes técnicos e termina com “Como isto é conferido”: o que foi testado, e como. Há um glossário no final. Neste documento, abrir um arquivo significa o que a ação Descriptografar do app faz.

---

## 1. Princípios de projeto

**Em resumo.** O Doughnut Forge funciona inteiramente no dispositivo, cria todas as chaves a partir de um único segredo e usa juntos um método consagrado (“clássico”) e um método pós-quântico em cada arquivo novo e cada cartão de contato. Ele é construído com padrões publicados e amplamente usados, e recusa qualquer arquivo, cartão ou identidade cuja estrutura não corresponda exatamente ao seu formato.

1. **Sempre offline.** O app não faz conexões de rede por conta própria: sem conta, sem login, sem análises de uso, sem relatórios de falhas, sem busca por atualizações. (A Apple, o Google e a Microsoft podem coletar relatórios de falhas pelo sistema operacional quando a pessoa permite isso nas configurações do próprio sistema; o app não envia nada por conta própria. Para que esses relatórios possam ser lidos, cada build para iPhone e iPad acompanha os nomes das funções do próprio app, que vão só para a Apple, junto com o envio do build. O build 3.0.0 para Mac não os inclui.) Não há servidor que possa guardar chaves, ver quem fala com quem ou ser obrigado a entregar algo. No iPhone, iPad e Android, o Doughnut Forge é gratuito para baixar e usar, incluindo a criptografia de texto e a abertura de tudo o que enviam para você. Criptografar arquivos, fotos e vídeos é uma compra única. A compra é feita inteiramente pela App Store ou pelo Google Play: o próprio app da loja e o sistema operacional se comunicam com a loja. O app pede ao sistema o preço, a tela de compra da loja e a informação de se a compra pertence à conta; no Android, ele também confirma a compra. No iPhone e iPad, o app só conta compras que a App Store assinou e que o StoreKit conferiu no dispositivo. No Android, o app confere cada compra no dispositivo com a assinatura do Google Play, usando a chave pública do app obtida do Google Play. Ele faz isso antes de a criptografia de arquivos ser ativada ou de a compra ser confirmada ao Google Play. Uma compra que não passa nessa conferência não vale nada. No iPhone, iPad e Android, a compra salva é selada com uma chave guardada no armazenamento seguro do dispositivo. Se o selo não corresponder, a criptografia de arquivos espera até a loja confirmar a compra. Criptografar texto e abrir tudo o que é enviado para a pessoa continuam funcionando. A Apple ou o Google vê que a conta da loja fez a compra, como em qualquer compra; nenhum dos dois vê arquivos, chaves, contatos ou identidades, e o app não envia nada a nenhum deles. No iPhone e iPad, o registro conferido da App Store de um primeiro download anterior à 3.0.0 também conta como a compra. A criptografia de arquivos só volta a ser bloqueada quando a própria loja informa que a compra foi reembolsada ou não pertence mais à conta; quando não é possível falar com a loja, nada muda. Criptografar texto e abrir tudo o que é enviado para a pessoa nunca são bloqueados. Mac e Windows são apps pagos, comprados uma vez em suas lojas, sem compra no app. O que mostra isso varia conforme a plataforma. Em todas as plataformas, o código do próprio app não contém chamadas de rede nem usa plugin de rede, e a política de conteúdo do app só permite que as telas dele se conectem ao núcleo do próprio app. No Android, as versões de lançamento também deixam de fora as permissões de usar a internet e de ver as conexões de rede. Assim, o próprio Android bloqueia qualquer conexão do app, inclusive da biblioteca de compras. No Mac, iPhone, iPad e Windows, o sistema não bloqueia conexões (as configurações de sandbox do app para Mac permitem conexões de saída), então ali isso depende apenas do código do app.
2. **Uma identidade, a partir de um segredo.** A identidade de uma pessoa é um único segredo aleatório de 256 bits, chamado semente. Toda chave privada é criada a partir dela, então as 24 palavras de recuperação trazem de volta todas as chaves, em qualquer dispositivo.
3. **Híbrido por padrão.** “Híbrido” significa dois métodos usados juntos. Toda troca de chaves (a etapa que permite que um destinatário, e somente ele, recupere a chave de um arquivo) usa juntos um algoritmo clássico e um algoritmo pós-quântico, e toda assinatura v3 é feita duas vezes, uma com cada tipo. Um atacante precisa quebrar os dois, exceto no caso de uma identidade cujo DID de antes da v3 foi compartilhado: a seção 8 traz esse limite.
4. **Peças padrão, nenhuma primitiva nova.** Uma primitiva é um bloco básico da criptografia, como uma cifra. O Doughnut Forge usa AES-256-GCM, X25519, Ed25519, ML-KEM (FIPS 203), ML-DSA (FIPS 204), SHA-2, HKDF e Argon2id, de bibliotecas Rust de código aberto mantidas ativamente. Ele as combina; não inventa cifras.
5. **Uma chave por tarefa.** Cada chave é usada para um único propósito, separada de todas as outras por um rótulo próprio no HKDF (uma função padrão que transforma um segredo em várias chaves independentes).
6. **Recusar, não adivinhar.** Um pacote v3, um cartão v2 ou uma identidade cuja estrutura não corresponda exatamente ao seu formato é recusado. (Os metadados selados e a identidade guardada são JSON: os leitores deles exigem os campos previstos e ignoram quaisquer outros; seções 4.2 e 5.2.) Nada de um arquivo é mostrado na tela, recebe nome ou é mantido até que todas as conferências tenham passado (a seção 4.8 traz as exceções).
7. **Arquivos criados com versões anteriores abrem para sempre.** Todo formato que o app já gravou em um arquivo `.vlt2`, incluindo a v3, continua legível. Nenhuma palavra de recuperação muda, nunca. A v3 abre uma exceção para chaves: as chaves X25519 e Ed25519, e com elas o DID e o código de contato, mudam uma vez para corrigir uma falha (seção 8); os arquivos selados para as chaves antigas continuam abrindo.
8. **O núcleo confere tudo por conta própria.** O núcleo do app, escrito em Rust, não confia no que as telas do app enviam: ele mesmo lê a identidade guardada ao desbloquear e confere cada caminho, chave e assinatura. Ele salva uma identidade que ele mesmo criou em quatro momentos: quando uma identidade é criada (depois da conferência das palavras de recuperação, ou quando a pessoa a pula), restaurada, recebe uma nova senha ou é regravada no desbloqueio (seção 5.3). Além de apagá-la quando a pessoa exclui a identidade (Excluir identidade, que o núcleo só permite enquanto essa identidade está desbloqueada), a única outra mudança que ele salva é um novo nome para a identidade guardada. O nome é a única parte de uma identidade guardada que vem das telas; o núcleo o confere com as regras de nome quando uma identidade é criada, restaurada ou renomeada. Ele nunca salva uma identidade enviada pelas telas e nunca grava por cima de outra identidade guardada.

<details class="checked">
<summary>Como isto é conferido</summary>

Testes automatizados leem as configurações do app Android para conferir que as versões de lançamento deixam de fora as permissões de usar a internet e de ver as conexões de rede. A biblioteca de compras acrescentaria as duas. A política de conteúdo do app, definida na configuração dele, só permite que as telas dele se conectem ao núcleo do próprio app; nenhum teste automatizado a lê. Testes automatizados conferem que os comandos de desbloqueio não recebem nenhuma identidade das telas e leem a identidade guardada. Outros testes conferem que nenhum comando salva uma identidade enviada pelas telas, que a criação salva exatamente a identidade que o núcleo criou, e só depois da conferência das palavras de recuperação ou depois que a pessoa escolhe pulá-la, que restaurar por cima de outra identidade guardada é recusado e não abre nada, e que criar e restaurar recusam um nome que as regras de nome do app recusam (ignorando espaços, tabulações e quebras de linha nas duas pontas: mais de 64 caracteres, nada visível, ou um caractere de controle ou de direção) antes de qualquer chave ser criada ou de qualquer palavra de recuperação ser usada. Testes automatizados conferem que a criptografia de arquivos é recusada no núcleo do app enquanto está bloqueada, seja o que for que as telas enviem, que o texto nunca é bloqueado, e que Mac e Windows nunca bloqueiam. No iPhone e iPad, testes conferem que um registro conferido da App Store de um primeiro download anterior à 3.0.0 conta como a compra. Testes também conferem que a criptografia de arquivos só volta a ser bloqueada com uma resposta clara da própria loja (no Android, só quando o Google Play responde e a compra não está na lista; nunca por um erro, sem conexão ou por uma resposta pouco clara), e que uma compra só é confirmada depois que o Google Play a informa como paga. Outros testes conferem que a compra salva e a cópia selada dela são sempre gravadas juntas. Uma chave que não pode ser lida por um momento nunca bloqueia nada. Se a chave estiver faltando ou a compra salva tiver sido alterada fora do app, a criptografia de arquivos espera a resposta da loja. Outros testes conferem que toda compra no Android é conferida com a assinatura do Google Play antes de contar ou de ser confirmada. Uma compra que não passa nessa conferência nunca ativa a criptografia de arquivos, e nunca a desativa de novo. No iPhone e iPad, a conferência é do próprio StoreKit; os testes cobrem como o núcleo do app aplica a resposta dele, não o código Swift que a lê. Cada um dos outros princípios é conferido na seção que o descreve.

</details>

---

## 2. Chaves a partir das palavras de recuperação

**Em resumo.** A identidade de uma pessoa é um único segredo de 32 bytes aleatórios. As 24 palavras de recuperação são esse mesmo segredo escrito em palavras, então elas trazem de volta todas as chaves. A v3 acrescenta duas chaves novas criadas a partir do mesmo segredo e agora cria as duas chaves clássicas a partir dele com rótulos próprios, em vez de usar o próprio segredo como chave. Ninguém precisa de um novo backup. O nome público da identidade (o DID dela) e o código de contato dela mudam uma vez, na v3.

### 2.1 A semente

Uma identidade é uma única semente de 32 bytes, tirada da fonte aleatória segura do sistema operacional quando a identidade é criada. As 24 palavras de recuperação são essa semente escrita com a lista de palavras em inglês do BIP-39 (uma lista padrão publicada de 2.048 palavras): as palavras codificam a própria semente, com o checksum do BIP-39, então restaurar a partir das palavras devolve exatamente os mesmos 32 bytes.

A semente nunca é guardada sem criptografia. No dispositivo, ela fica somente dentro do blob da identidade, selado sob a senha da pessoa (seção 5). Enquanto o app está desbloqueado, ela fica em memória bloqueada e protegida (fornecida pela biblioteca libsodium) e é apagada quando o app bloqueia.

### 2.2 O que é criado a partir da semente

<figure class="diagram">
<svg viewBox="0 0 810 515" role="img" aria-labelledby="keys-title">
<title id="keys-title">Toda chave é criada a partir da semente, e a semente são as 24 palavras de recuperação</title>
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
<text x="110" y="35" text-anchor="middle">24 palavras de recuperação</text>
<text x="122" y="80" font-size="12" fill="#64748b">BIP-39: os mesmos 32 bytes</text>
<text x="110" y="125" text-anchor="middle">Semente (32 bytes)</text>
<text x="122" y="170" font-size="12" fill="#64748b">HKDF, rótulo: doughnut-forge v3 x25519 secret</text>
<text x="480" y="181">Par de chaves X25519 (muda na v3)</text>
<text x="122" y="214" font-size="12" fill="#64748b">HKDF, rótulo: doughnut-forge v3 ed25519 seed</text>
<text x="480" y="225">Chave de assinatura Ed25519 (muda na v3)</text>
<text x="122" y="258" font-size="12" fill="#64748b">HKDF, rótulo: doughnut-forge ml-kem-768 seed</text>
<text x="480" y="269">Par de chaves ML-KEM-768</text>
<text x="122" y="302" font-size="12" fill="#64748b">HKDF, rótulo: doughnut-forge v3 ml-kem-1024 seed</text>
<text x="480" y="313">Chaves ML-KEM-1024 (novas na v3)</text>
<text x="122" y="346" font-size="12" fill="#64748b">HKDF, rótulo: doughnut-forge v3 ml-dsa-87 seed</text>
<text x="480" y="357">Chaves ML-DSA-87 (novas na v3)</text>
<text x="122" y="390" font-size="12" fill="#64748b">HKDF, rótulo: doughnut-forge contact-store v1</text>
<text x="480" y="401">Chave do arquivo de contatos</text>
<text x="122" y="434" font-size="12" fill="#64748b">HKDF, rótulo: doughnut-forge contact-store id v1</text>
<text x="480" y="445">Nome do arquivo de contatos</text>
<text x="480" y="491">DID (o nome público da identidade)</text>
</g></svg>
</figure>

| Chave | Como é criada | Desde | Muda na v3? |
|---|---|---|---|
| **Par de chaves X25519** | HKDF-SHA256 (sem sal, a semente, rótulo `doughnut-forge v3 x25519 secret`) para 32 bytes, usados como o segredo X25519 (a biblioteca X25519 aplica o clamping, como manda a RFC 7748). Antes da v3: a própria semente era o segredo X25519 | **v3** | Mudou |
| **Chave de assinatura Ed25519** | HKDF-SHA256 (sem sal, a semente, rótulo `doughnut-forge v3 ed25519 seed`) para 32 bytes, usados como a chave secreta Ed25519 (RFC 8032). Antes da v3: a própria semente era a chave secreta Ed25519 | **v3** | Mudou |
| Par de chaves ML-KEM-768 | HKDF-SHA256 (sem sal, a semente, rótulo `doughnut-forge ml-kem-768 seed`) para 64 bytes, usados como a semente FIPS 203 (d, depois z) | primeira versão | Não |
| DID | `did:forge:z` + base58 (alfabeto do Bitcoin) dos 1.218 bytes (0x12 0x01, chave pública X25519, chave pública ML-KEM-768) | primeira versão | Mesma estrutura; mudou uma vez na v3, porque a chave pública X25519 dele é a nova |
| Chave do arquivo de contatos | HKDF-SHA256 (sem sal, a semente, rótulo `doughnut-forge contact-store v1`) para 32 bytes | 0.4.x | Não |
| Nome do arquivo de contatos | 8 bytes de HKDF-SHA256 (sem sal, a semente, rótulo `doughnut-forge contact-store id v1`) | 0.4.x | Não |
| **Par de chaves ML-KEM-1024** | HKDF-SHA256 (sem sal, a semente, rótulo `doughnut-forge v3 ml-kem-1024 seed`) para 64 bytes, usados como a semente FIPS 203 (d, depois z) | **v3** | Nova |
| **Par de chaves ML-DSA-87** | HKDF-SHA256 (sem sal, a semente, rótulo `doughnut-forge v3 ml-dsa-87 seed`) para 32 bytes, usados como a semente FIPS 204 (ξ) | **v3** | Nova |

Um DID (identificador descentralizado) é o nome público da identidade: uma sequência de caracteres que qualquer pessoa pode ter e que cita duas das chaves públicas da pessoa (X25519 e ML-KEM-768). Um par de chaves é uma chave privada, mantida em segredo, e a chave pública correspondente, que pode ser compartilhada.

### 2.3 O que isso significa

- **O que fica.** A chave ML-KEM-768, a chave do arquivo de contatos e o nome do arquivo de contatos são, byte por byte, o que toda versão lançada que os tem cria.
- **Nenhuma chave que a v3 publica ou usa para arquivos novos é a própria semente.** Antes da v3, a própria semente era o segredo X25519 e a chave secreta Ed25519. Na v3, toda chave é criada a partir da semente pelo HKDF com um rótulo próprio. A seção 8 explica por quê (“Uma falha encontrada e corrigida antes do lançamento”).
- **Ninguém faz um novo backup.** As novas chaves X25519, Ed25519, ML-KEM-1024 e ML-DSA-87 vêm da mesma semente com rótulos próprios, então as palavras de recuperação que as pessoas já têm as restauram.
- **Os novos rótulos são usados uma vez.** Cada rótulo novo aparece exatamente uma vez no app e é diferente de todos os outros rótulos.
- **Fixos para sempre.** Os quatro rótulos novos, a forma de semente ML-KEM de 64 bytes e a forma de semente ML-DSA de 32 bytes não podem mudar depois que a v3 for lançada, porque mudá-los mudaria as chaves de todas as identidades.
- **DIDs e códigos de contato mudam uma vez.** Um DID continua citando apenas uma chave pública X25519 e a chave pública ML-KEM-768, na mesma estrutura. Na v3, a chave pública X25519 dele é a nova, criada pelo HKDF, e a chave ML-KEM-768 dele não muda, então o DID de toda identidade, e com ele o código de contato dela, muda uma vez, na v3. No primeiro desbloqueio na v3, a identidade guardada é regravada para citar o novo DID (seção 5.3). As chaves ML-KEM-1024 e ML-DSA-87 viajam no cartão de contato v2 (seção 6), não no DID.
- **Arquivos antigos ainda abrem.** Os arquivos criados antes da v3 foram selados para a chave X25519 antiga. O app ainda cria a chave antiga a partir da semente (a própria semente, usada como segredo X25519), somente na memória, para abrir arquivos selados para ela (arquivos criados antes da v3, e arquivos novos de pessoas que ainda têm o cartão antigo) e para reconhecer o DID antigo, e a descarta depois. Ela nunca é publicada: nunca é colocada em um DID, em um cartão de contato, em um código de contato ou em um arquivo, e o app se recusa a criar um cartão ou código de contato para o DID antigo.
- **O limite.** Um DID ou cartão compartilhado antes da v3 não pode ser recolhido. Para uma identidade cujo DID antigo foi compartilhado, a correção não remove a falha; só novas palavras de recuperação (uma nova identidade) a removem (seção 8).

<details class="checked">
<summary>Como isto é conferido</summary>

Identidades de teste criadas por versões anteriores são mantidas como arquivos congelados, e testes automatizados conferem que cada chave que não mudou continua exatamente igual e que o DID antigo ainda é reconhecido como o da própria identidade. As novas chaves públicas X25519 e Ed25519 e o novo DID são comparados com valores calculados à parte, por um gerador que roda o HKDF por conta própria, e não pelo código do app. Outros testes conferem que nenhum valor publicado (o DID, o cartão v2, as chaves cobertas pelo código de contato, um pacote) compartilha qualquer sequência de 8 bytes com a semente, os novos segredos ou as chaves públicas antigas; que o código do app usa a semente diretamente como chave em um único módulo, o que abre e reconhece o que foi criado antes da v3; e simulam o ataque descrito na seção 8: a partir de um DID antigo, as sementes candidatas encontram a semente real, e a partir de um DID novo, nenhuma delas encontra. As duas novas chaves pós-quânticas são fixadas em valores esperados fixos. Uma segunda implementação independente de ML-KEM e ML-DSA (usada só em testes, nunca no app) cria as novas chaves a partir das mesmas sementes por conta própria, e precisa obter chaves idênticas. Um teste também lê o código do app para conferir que cada rótulo novo é usado exatamente uma vez e é diferente de todos os outros rótulos.

</details>

---

## 3. Algoritmos, e por que cada um foi escolhido

**Em resumo.** Os arquivos são trancados com AES-256, a cifra moderna mais usada. A chave de cada arquivo é protegida duas vezes, uma com um método confiável há muito tempo e outra com um método mais novo, projetado para resistir a futuros computadores quânticos, e cada arquivo é assinado das mesmas duas formas. As senhas são reforçadas com uma função que faz cada tentativa custar tempo e memória. Os nomes exatos estão na tabela abaixo.

| Tarefa | Algoritmo | Parâmetros |
|---|---|---|
| Criptografar conteúdo, metadados, slots de chave, o bloco final e a identidade | AES-256-GCM | chave de 256 bits, nonce de 96 bits, tag de 128 bits |
| Troca de chaves com um destinatário | X25519 + ML-KEM-1024 (ML-KEM-768 para contatos conhecidos por um cartão antigo) | ML-KEM-1024: categoria 5 do NIST (ML-KEM-768: categoria 3); X25519 cerca de 128 bits clássicos |
| Assinaturas em arquivos e cartões | Ed25519 + ML-DSA-87, as duas obrigatórias | categoria 5 do NIST para ML-DSA-87 |
| Senha para chave | Argon2id | 256 MiB, 3 passadas, 1 faixa (identidades novas, e toda identidade após o primeiro desbloqueio dela na 3.0.0) |
| Derivação e rotulagem de chaves | HKDF-SHA256 | RFC 5869 |
| Hashes | SHA-512 (hash do cabeçalho, transcrição do conteúdo), SHA-256 (dentro do HKDF, o vínculo do slot, códigos de contato) | |

As categorias de segurança do NIST vão de 1 a 5; a categoria 5 é a mais alta, de força comparável à do AES-256.

### 3.1 AES-256-GCM

O AES-GCM é a cifra mais amplamente implementada do seu tipo, rápida em todas as plataformas em que o app roda, e confere a própria saída: toda mensagem criptografada leva uma tag de 16 bytes, e qualquer mudança nos bytes criptografados ou nos dados extras ligados a eles (os dados associados) faz a descriptografia falhar. A chave de 256 bits deixa uma margem ampla, inclusive contra um computador quântico rodando a busca de Grover, o melhor ataque quântico conhecido contra cifras como o AES.

O AES-GCM tem dois pontos fracos conhecidos, e a v3 fecha os dois por projeto:

- **Um nonce repetido é fatal.** Um nonce é um “número usado uma vez”: um valor que nunca pode se repetir com a mesma chave. Na v3, toda chave que usa um nonce fixo criptografa exatamente uma mensagem (cada slot de chave, os metadados e o bloco final); o blob da identidade usa um nonce aleatório novo e um sal novo cada vez que é selado; o armazenamento de contatos usa um nonce aleatório novo de 96 bits a cada salvamento, sob uma única chave de longa duração, e a chance de repetição é desprezível no número de salvamentos que uma pessoa faz; e a chave dos fragmentos usa um contador de 64 bits que se recusa a dar a volta (seção 4.6).
- **O AES-GCM não se compromete com a sua chave.** Um mesmo texto cifrado pode ser montado para ser descriptografado com duas chaves diferentes. A v3 guarda um compromisso com a chave do arquivo no cabeçalho, dentro da parte assinada, e o leitor o confere antes de confiar em qualquer coisa descriptografada (seção 4.5).

### 3.2 X25519 + ML-KEM-1024 (e ML-KEM-768)

A cópia da chave do arquivo de cada destinatário é protegida por duas trocas de chaves ao mesmo tempo: X25519 (Diffie-Hellman de curva elíptica, bem estudado e amplamente usado) e ML-KEM (o mecanismo de encapsulamento de chaves baseado em reticulados que o NIST padronizou no FIPS 203). Os dois segredos compartilhados são combinados de modo que o resultado seja projetado para continuar secreto enquanto qualquer um deles continuar seguro (seção 4.4). O X25519 protege contra uma falha descoberta mais tarde em um algoritmo pós-quântico jovem; o ML-KEM protege contra um futuro computador quântico capaz de quebrar o X25519. Desde a v3, isso vale porque quebrar a chave X25519 de uma identidade dá apenas essa chave, que é criada a partir da semente pelo HKDF, e não a própria semente. Isso não vale para uma identidade cujo DID de antes da v3 foi compartilhado, nem para arquivos engine 1 cujo cabeçalho cite esse DID antigo: nesses casos, um computador quântico poderia recuperar a semente, e com ela as chaves ML-KEM (seção 8, “Uma falha encontrada e corrigida antes do lançamento”).

A v3 usa o **ML-KEM-1024** (categoria de segurança 5 do NIST, o conjunto indicado pela suíte CNSA 2.0 da NSA dos EUA) para toda identidade. O **ML-KEM-768** (categoria 3) continua em uso em um único caso: enviar a um contato que o app conhece só por um cartão antigo (v1), cuja chave ML-KEM-1024 o app não tem. A chave ML-KEM-768 desse contato vem do DID dele. Quando esse contato compartilha um cartão v2, “Atualizar cartão de contato” substitui o contato antigo pelo cartão novo, mantendo o nome do contato, e os arquivos enviados a esse contato passam a usar ML-KEM-1024. Se, em vez disso, o cartão for adicionado com “Adicionar contato” como um contato separado, o contato antigo continua, marcado com “Cartão antigo: peça um novo”, e os arquivos enviados a ele continuam usando esse tipo de slot até que ele seja removido. Um slot desse tipo tem um limite próprio: ele é selado para a chave X25519 do DID antigo do contato, que é a semente desse contato usada diretamente (seção 8, “Uma falha encontrada e corrigida antes do lançamento”). Um computador quântico grande o bastante, ou uma quebra clássica da Curve25519, poderia recuperar a semente desse contato a partir do DID antigo e abrir o slot, então, para esse slot, o híbrido não dá proteção nenhuma contra um atacante assim, mesmo quando o remetente usa a v3. Atualizar o contato com o novo cartão dele não remove isso: o DID antigo dele estava no cartão antigo, então a semente dele, e com ela as novas chaves dele, continua exposta. Só o contato criar uma nova identidade (novas palavras de recuperação) e compartilhar o cartão dela remove isso para os arquivos posteriores.

### 3.3 Ed25519 + ML-DSA-87

Todo arquivo v3 e todo cartão de contato v2 leva duas assinaturas sobre a mesma mensagem: Ed25519 (RFC 8032) e ML-DSA-87 (FIPS 204, categoria 5 do NIST, o conjunto da CNSA 2.0). O ML-DSA-87 é usado como ML-DSA puro (a interface externa do FIPS 204 com uma string de contexto), não como HashML-DSA. As duas precisam passar; se qualquer uma falhar, o arquivo ou cartão é recusado. Um falsificador, portanto, precisa quebrar um esquema clássico e também um pós-quântico, com o mesmo limite: para uma identidade cujo DID de antes da v3 foi compartilhado, um computador quântico que recupere a semente também tem as duas chaves de assinatura (seção 8).

- As assinaturas Ed25519 são conferidas em modo estrito, que recusa assinaturas escritas em uma forma não padrão e chaves públicas de ordem pequena (chaves fracas que podem fazer uma assinatura passar para mais de uma mensagem).
- O ML-DSA-87 assina e confere com uma string de contexto própria para cada uso (`doughnut-forge v3 package`, `doughnut-forge card v2`), então uma assinatura feita para um propósito não pode ser reutilizada para outro.

### 3.4 Assinatura ML-DSA com aleatoriedade (hedged)

O ML-DSA pode assinar de forma determinística, ou “hedged”, misturando 32 bytes aleatórios novos em cada assinatura. A v3 sempre assina no modo hedged, com os bytes aleatórios tirados da única fonte de aleatoriedade do app (seção 10), nunca do gerador próprio de uma biblioteca. A assinatura hedged é o padrão do FIPS 204 e dificulta ataques de falha e de canal lateral contra a assinatura. A assinatura Ed25519 é determinística, como a RFC 8032 a define.

### 3.5 Argon2id

A senha que protege a identidade é reforçada com o Argon2id (RFC 9106), a variante recomendada do Argon2, a função de memória intensiva que venceu a Password Hashing Competition. De memória intensiva significa que cada tentativa de senha precisa de um grande bloco de memória, o que limita o quanto um hardware especializado consegue adivinhar mais rápido. Identidades novas, e toda identidade após o primeiro desbloqueio dela na 3.0.0, usam **256 MiB de memória, 3 passadas e 1 faixa**, com um sal novo de 16 bytes (um valor aleatório que torna diferente a chave de cada identidade guardada, mesmo para a mesma senha) e uma saída de 32 bytes (seção 5). A configuração foi escolhida priorizando a força em vez da velocidade, e medida no Mac, no emulador Android, em um Pixel 6a e no Simulador iOS (seção 9.6).

### 3.6 SHA-256, SHA-512 e HKDF

Uma função de hash transforma qualquer entrada em um resumo curto e de tamanho fixo, como uma impressão digital; mudar qualquer byte da entrada muda o resumo por completo.

- O **HKDF-SHA256** transforma um segredo em várias chaves independentes, cada uma ligada ao próprio rótulo. A v3 o usa para as novas chaves da identidade, as subchaves do arquivo, o compromisso e a chave de envolvimento de cada slot.
- O **SHA-512** calcula o hash do cabeçalho inteiro (`H_hdr`) e do fluxo de fragmentos criptografados (a transcrição `T`), que as assinaturas cobrem. A saída de 64 bytes dele dá uma margem ampla contra colisões.
- O **SHA-256** calcula o hash da chave pública ML-KEM do destinatário e do texto cifrado dentro do vínculo do slot, e gera os códigos de contato.

### 3.7 Uma observação sobre as bibliotecas

O código pós-quântico vem das bibliotecas `ml-kem` e `ml-dsa` da RustCrypto. As duas são jovens: nenhuma chegou à versão 1.0 (`ml-kem` 0.3.x, `ml-dsa` 0.1.x). Por isso, as duas são conferidas com os dados de teste do próprio NIST e com uma segunda implementação independente (libcrux) em todas as plataformas de teste (seção 11). A libcrux é usada só nos testes e nunca vai no app.

<details class="checked">
<summary>Como isto é conferido</summary>

ML-KEM-768, ML-KEM-1024 e ML-DSA-87 são conferidos com os dados de teste publicados pelo NIST: geração de chaves, encapsulamento e desencapsulamento, assinatura e conferência de assinaturas precisam dar exatamente as respostas do NIST. Eles também são comparados com a libcrux, uma segunda implementação independente: para 3 sementes fixas e 200 sementes aleatórias novas, as duas precisam dar chaves, textos cifrados, segredos compartilhados e assinaturas idênticos, e cada uma precisa aceitar a saída da outra. Testes automatizados conferem que uma assinatura Ed25519 feita com uma chave pública fraca (de ordem pequena), que uma conferência simples aceitaria para qualquer mensagem, é recusada, que uma assinatura ML-DSA-87 feita sem a string de contexto é recusada, e que duas assinaturas da mesma mensagem são diferentes (porque a assinatura é hedged) e mesmo assim as duas passam.

</details>

---

## 4. O formato de arquivo v3

**Em resumo.** Um arquivo v3 tem quatro partes: uma abertura curta, um cabeçalho que guarda as cópias trancadas da chave do arquivo, o conteúdo criptografado em pedaços e um bloco de fechamento com as assinaturas. Cada parte está ligada a todas as outras, então um pedaço não pode ser alterado, movido, removido ou trazido de outro arquivo sem que o arquivo seja recusado. O cabeçalho é preenchido para mostrar só um intervalo aproximado de para quantas pessoas é o arquivo e de quão longo é o nome dele. Uma exceção: o número de destinatários conhecidos só por um cartão antigo aparece exato (seção 4.3).

Um arquivo v3 (chamado de pacote abaixo) é um arquivo ou, para uma nota, os mesmos bytes como texto: Base64 padrão com preenchimento (RFC 4648), em uma linha própria entre `-----BEGIN FORGE ENCLAVE-----` e `-----END FORGE ENCLAVE-----`. O conteúdo útil dentro dele são os bytes brutos do arquivo, uma pasta empacotada como arquivo tar ou o texto UTF-8 de uma nota (seção 4.6). Ele mantém o número mágico `VLT2` (os quatro bytes que marcam o tipo de arquivo) e a extensão `.vlt2`, então os registros de tipo de arquivo em todas as plataformas continuam como estão, e indica “engine 3” no preâmbulo.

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

Os inteiros são little-endian, a não ser quando marcados BE (big-endian). `||` significa concatenação.

### 4.1 Parte A: preâmbulo (12 bytes)

| Deslocamento | Tamanho | Campo | Valor |
|---|---|---|---|
| 0 | 4 | magic | `VLT2` |
| 4 | 2 | engine | 3 |
| 6 | 2 | suite | 1 |
| 8 | 4 | header_len | tamanho da Parte B, no máximo 10 MiB |

A **suite 1** é: slots de chave X25519 + ML-KEM-1024 (kind 2) ou X25519 + ML-KEM-768 (kind 1), AES-256-GCM, HKDF-SHA256, um hash do cabeçalho e uma transcrição, os dois SHA-512, e assinaturas Ed25519 + ML-DSA-87. O leitor só aceita suites que conhece (hoje, a suite 1) e informa qualquer outra como “Criado com uma versão mais recente”, antes de tentar qualquer chave. Uma suite posterior (por exemplo, uma troca de chaves de reserva) pode ser acrescentada sem outra versão de engine.

### 4.2 Parte B: cabeçalho

| Tamanho | Campo | Observações |
|---|---|---|
| 32 | file_salt | aleatório e novo; o sal de todo HKDF abaixo |
| 2 | slot_count | uma contagem preenchida (seção 4.3), de 4 a 1.024 |
| slot_count × 1.169 ou 1.649 | slots | embaralhados; ver 4.4 |
| 32 | commitment | HKDF(chave do pacote, file_salt, `doughnut-forge v3 commit`) |
| 4 | meta_len | tamanho de meta_ct (metadados preenchidos + tag de 16 bytes) |
| meta_len | meta_ct | AES-256-GCM(K_meta, nonce de 12 bytes zero, metadados preenchidos): texto cifrado \|\| tag de 16 bytes |

Os metadados são selados tendo como dados associados toda a Parte A e a Parte B até o compromisso, inclusive, então um sal, slot, contagem ou compromisso alterado faz com que eles não abram.

Os próprios metadados são um pequeno objeto JSON em UTF-8 com estes campos:

| Campo | Valor |
|---|---|
| `real_name` | o nome original (string) |
| `original_extension` | a extensão dele (string), ou `null` |
| `mime_type` | um tipo de mídia fixo (string): `application/octet-stream` para um arquivo, `application/x-tar` para uma pasta, `text/plain` para uma nota |
| `lucide_icon` | um nome de ícone (string) |
| `payload_type` | `"text"` (nota), `"file"` ou `"directory"` (pasta) |

O leitor exige esses campos (`original_extension` pode ser `null` ou ficar de fora) e ignora quaisquer outros; a ordem dos campos e os espaços em branco não importam. Não há ID guardado: o ID de progresso que o app usa enquanto trabalha é um valor aleatório à parte, mantido só na memória.

### 4.3 Preenchimento: contagem de slots e metadados

Sem preenchimento, o cabeçalho mostraria quantas pessoas podem abrir um pacote e, aproximadamente, quão longo é o nome do arquivo. A v3 esconde as duas coisas atrás de degraus fixos.

**Contagem de slots.** O número de slots é arredondado para cima para 4, 8, 16, 32 ou 64, e depois para o próximo múltiplo de 64, no máximo 1.024. Os slots extras são fictícios: slots kind 2 selados pelo mesmo código para um par de chaves ML-KEM-1024 e X25519 descartável, criado com aleatoriedade nova, cada um envolvendo 32 bytes aleatórios. Eles têm o mesmo tamanho dos slots kind 2 reais e são projetados para parecer com eles. Em seguida, quem grava o pacote embaralha os slots, reais e fictícios, com um embaralhamento Fisher-Yates que rejeita os sorteios que o deixariam enviesado, então toda ordem é igualmente provável e a posição de um slot não diz nada. O leitor tenta os slots em ordem até um abrir; um slot fictício nunca abre. O leitor recusa uma contagem de slots que não seja uma das contagens preenchidas.

**Metadados.** O JSON dos metadados é seguido por um byte 0x80 e por bytes zero, até o menor tamanho, entre 512, 1.024, 2.048, ... bytes, em que ele caiba (no máximo 8 MiB). O leitor recusa qualquer outro preenchimento.

O que o preenchimento não esconde: o byte do tipo de slot (kind) fica visível, e os slots fictícios são sempre kind 2, então o número de slots kind 1 mostra exatamente quantos destinatários são conhecidos só por um cartão antigo (mas não quem). Ver a seção 8.3.

### 4.4 Slots de chave

Cada destinatário, e o remetente, recebe um slot com a chave do pacote (também chamada de DEK, a chave de criptografia dos dados: 32 bytes aleatórios) envolvida para ele. Uma pessoa listada duas vezes recebe um único slot.

| Tamanho | Campo |
|---|---|
| 1 | kind: 1 = X25519 + ML-KEM-768; 2 = X25519 + ML-KEM-1024 |
| 32 | chave pública X25519 efêmera (nova para cada slot) |
| 1.088 (kind 1) ou 1.568 (kind 2) | texto cifrado ML-KEM |
| 48 | chave do pacote envolvida: 32 bytes + tag de 16 bytes |

Um slot tem 1.169 bytes (kind 1) ou 1.649 bytes (kind 2). O slot do próprio remetente é sempre kind 2. O kind 1 é usado só para um contato que o app conhece só por um cartão antigo (v1), e é selado para as chaves X25519 e ML-KEM-768 do DID antigo desse contato; contra um computador quântico, ou uma quebra clássica da Curve25519, por alguém que tenha esse DID antigo, ele não dá proteção nenhuma (seção 3.2). “Efêmera” significa criada nova para este único uso e depois descartada.

**O combinador.** Para cada slot:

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

`kind` é um único byte tanto no info quanto no AAD. `"VLT2" || engine || suite` no AAD são os mesmos 8 bytes que abrem o preâmbulo (seção 4.1).

- O projeto se inspira no X-Wing e no combinador híbrido genérico da IETF, sem ser nenhum dos dois (o combinador dele é o HKDF-SHA256, então as provas de segurança deles não se aplicam diretamente): a chave de envolvimento depende dos dois segredos compartilhados e está ligada às duas chaves públicas X25519, à chave pública ML-KEM e ao texto cifrado ML-KEM, então ela é projetada para continuar secreta se o X25519 ou o ML-KEM continuar seguro.
- Um resultado X25519 todo em zeros (de ordem baixa) é recusado, ao selar e ao abrir.
- A chave pública ML-KEM do destinatário precisa passar na conferência de entrada do FIPS 203 antes que qualquer coisa seja selada para ela.
- Um nonce zero fixo é seguro aqui porque cada chave de envolvimento criptografa exatamente uma mensagem.
- O sal do arquivo no HKDF e nos dados associados liga o slot a este pacote: um slot copiado para outro pacote não abre.

### 4.5 Chaves do pacote e o compromisso de chave

A própria chave do pacote nunca criptografa nada. Quatro valores são criados a partir dela, cada um com HKDF-SHA256 (sal = file_salt, entrada = a chave do pacote) e um rótulo próprio:

| Rótulo | Tamanho | Uso |
|---|---|---|
| `doughnut-forge v3 commit` | 32 | o compromisso de chave, guardado no cabeçalho |
| `doughnut-forge v3 meta` | 32 | K_meta: sela os metadados (uma mensagem, nonce zero) |
| `doughnut-forge v3 chunk` | 32 | K_chunk: sela cada fragmento (nonces de contador) |
| `doughnut-forge v3 trailer` | 32 | K_trailer: sela o bloco do signatário (uma mensagem, nonce zero) |

**Por que um compromisso.** Sem ele, um remetente poderia montar um pacote cujos slots dessem chaves de pacote diferentes a destinatários diferentes, de modo que cada um visse um conteúdo diferente sob as mesmas assinaturas. O leitor compara o compromisso guardado com o que ele calcula a partir da chave que abriu, em tempo constante (levando o mesmo tempo quaisquer que sejam os bytes, para que o tempo não revele nada), antes de abrir qualquer outra coisa; uma divergência faz o pacote ser recusado. O compromisso fica dentro do cabeçalho, que passa pelo hash e é assinado.

Além das cópias trancadas da chave do pacote nos slots de chave, o compromisso é o único valor do cabeçalho calculado diretamente a partir da chave do pacote. É seguro guardá-lo: o HKDF é de mão única, o rótulo o mantém separado de toda chave criada a partir da mesma chave do pacote, e a chave do pacote é nova em cada pacote. Um teste confere que os bytes guardados não compartilham nenhuma sequência de 8 bytes com a chave do pacote nem com nenhuma das três subchaves criadas a partir dela (seção 11.6).

### 4.6 Parte C: fragmentos

O conteúdo útil são os bytes brutos de um arquivo; uma pasta empacotada como arquivo tar (formato GNU) com o caminho relativo, o tamanho, a data da última modificação e as permissões de cada arquivo, e, no Mac, iPhone, iPad e Android, os IDs numéricos de usuário e de grupo dele (zero no Windows); ou o texto UTF-8 de uma nota. Ele é comprimido com Zstandard (o leitor aceita qualquer fluxo Zstandard válido; quem grava usa o nível −3, com várias threads) e depois cortado em fragmentos de no máximo 1 MiB. A compressão vem antes da criptografia porque dados criptografados parecem aleatórios e não podem ser comprimidos depois; o que isso significa para o tamanho que um observador vê está no aviso sobre metadados da seção 8.2.

| Tamanho | Campo |
|---|---|
| 1 | flag: 0x01 = há mais em seguida, 0x02 = final |
| 4 | len: tamanho do texto cifrado, no máximo 1 MiB |
| len | texto cifrado |
| 16 | tag GCM |

```
H_hdr   = SHA-512(Part A || Part B)
nonce_i = 4 zero bytes || i (u64 BE)
AAD_i   = H_hdr || i (u64 BE) || flag || len (u32, as on the wire)
T       = SHA-512 over every chunk's bytes (flag || len || ciphertext || tag), in order
```

`i` conta a partir de 0. `chunk_count` (seção 4.7) é o número de fragmentos, incluindo o final. Quem grava preenche todos os fragmentos, menos o último, com exatamente 1 MiB de dados comprimidos; o último guarda o restante e pode estar vazio (quando os dados comprimidos são um múltiplo exato de 1 MiB). O leitor aceita qualquer tamanho até 1 MiB.

- O índice do fragmento, a flag de final e o tamanho estão todos dentro da conferência de cada fragmento, e cada fragmento está ligado ao cabeçalho exato. Um fragmento reordenado, um fragmento marcado indevidamente como final (pela flag), um tamanho alterado ou um fragmento trazido de outro pacote não abre.
- O índice é um contador de 64 bits com incremento conferido: ele se recusa a dar a volta em vez de reutilizar um nonce.
- O último fragmento sempre leva a flag de final (ele pode estar vazio). O leitor recusa qualquer outro valor de flag, um fragmento depois do final, um tamanho acima de 1 MiB (antes de lê-lo) e um pacote que termina antes do fragmento final. Um pacote cortado em qualquer limite entre fragmentos é, portanto, recusado.

### 4.7 Parte D: bloco final e assinaturas (7.331 bytes)

```
M        = "doughnut-forge v3 package" || 0x00 || H_hdr || T || chunk_count (u64 BE)
ed_sig   = Ed25519.Sign(sender's Ed25519 key, M)
dsa_sig  = ML-DSA-87.Sign(sender's ML-DSA-87 key, M, context "doughnut-forge v3 package", hedged)
block    = Ed25519 public key (32) || ML-DSA-87 public key (2,592)
           || ed_sig (64) || dsa_sig (4,627)                                  = 7,315 bytes
trailer  = AES-256-GCM(K_trailer, 12 zero bytes, block,
                       AAD = H_hdr || T || chunk_count (u64 BE))              = 7,331 bytes
```

- **As assinaturas cobrem o conteúdo.** M inclui o hash do cabeçalho (portanto todos os slots, o compromisso e os metadados selados), a transcrição de todos os fragmentos e a contagem de fragmentos. Todo destinatário conhece a chave do pacote, então um destinatário poderia reconstruir os fragmentos; mas, sem as chaves privadas do remetente, ele não consegue criar assinaturas que passem. (No engine 2, a assinatura cobria só o cabeçalho.)
- **As duas assinaturas precisam passar.** O Ed25519 é conferido em modo estrito; o ML-DSA-87, com o contexto dele.
- **Só os destinatários veem quem assinou.** O bloco do signatário é selado com uma chave criada a partir da chave do pacote, então as chaves públicas do remetente ficam escondidas de quem não consegue abrir o pacote.
- **Nada pode vir depois do bloco final.** Qualquer byte depois dele faz o pacote ser recusado.

### 4.8 A ordem das conferências do leitor

<figure class="diagram">
<svg viewBox="0 0 900 586" role="img" aria-labelledby="reader-title">
<title id="reader-title">A ordem em que o app confere um arquivo v3 antes de manter qualquer coisa dele</title>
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
<text x="200" y="37">1. Ler o número mágico e o engine</text>
<text x="200" y="95">2. Suite conhecida? Cabeçalho de até 10 MiB?</text>
<text x="200" y="145">3. Dividir o cabeçalho exatamente: contagem de slots preenchida,</text>
<text x="200" y="161">slots de tamanho exato, metadados terminam em header_len</text>
<text x="200" y="211">4. Tentar os slots com a identidade da pessoa até um abrir</text>
<text x="200" y="269">5. Conferir o compromisso de chave, em tempo constante</text>
<text x="200" y="327">6. Criar subchaves; abrir os metadados; conferir o preenchimento</text>
<text x="200" y="385">7. Abrir cada fragmento em uma saída temporária, ainda sem o nome final</text>
<text x="200" y="435">8. Exigir o fragmento final, o bloco final de 7.331 bytes</text>
<text x="200" y="451">e depois o fim do arquivo</text>
<text x="200" y="501">9. Abrir o bloco final; as duas assinaturas precisam passar</text>
<text x="200" y="559">10. Só agora nomear a saída, depois decidir como mostrar o remetente</text>
<text x="10" y="62" font-size="12" fill="#64748b">suite desconhecida</text>
<text x="20" y="87">Criado com uma</text>
<text x="20" y="103">versão mais recente</text>
<text x="10" y="178" font-size="12" fill="#64748b">nenhum slot abre</text>
<text x="20" y="203">Não foi possível</text>
<text x="20" y="219">abrir este arquivo</text>
<text x="720" y="270" font-size="12" fill="#64748b">qualquer falha</text>
<text x="730" y="302">Recusado: saída</text>
<text x="730" y="320">temporária removida,</text>
<text x="730" y="338">nada é mantido</text>
</g></svg>
</figure>

1. Ler o número mágico e o engine; entregar o engine 3 ao leitor v3.
2. Conferir se a suite é conhecida (senão, “Criado com uma versão mais recente”) e se header_len tem no máximo 10 MiB.
3. Ler o cabeçalho inteiro e dividi-lo exatamente: a contagem de slots precisa ser uma contagem preenchida; o kind de cada slot precisa ser 1 ou 2, e o tamanho dele, exato; os metadados selados precisam terminar exatamente em header_len.
4. Tentar os slots em ordem com a identidade da pessoa, primeiro com a chave X25519 v3 dela, depois com a chave dela de antes da v3 (somente na memória), parando no primeiro slot que abrir. Esse slot dá a chave do pacote; se nenhum abrir, o pacote é recusado (“Não foi possível abrir este arquivo”).
5. Conferir o compromisso de chave, em tempo constante. Uma divergência faz o pacote ser recusado.
6. Criar as subchaves. Abrir os metadados com os dados associados deles; conferir exatamente o preenchimento.
7. Processar os fragmentos em sequência, conferindo a flag, o tamanho e a tag de cada um, gravando-os em um arquivo ou pasta **temporário** chamado `.forge-partial-…` na pasta de destino, no Mac e no Windows (oculto no Mac pelo ponto inicial; visível no Explorador de Arquivos do Windows durante a abertura), ou na pasta privada do próprio app, no iPhone, iPad e Android, que o app não mostra nem nomeia. Já uma nota é aberta na memória.
8. Depois do conteúdo útil, ler e conferir os fragmentos restantes; exigir o fragmento final; ler o bloco final de 7.331 bytes; exigir o fim do arquivo.
9. Abrir o bloco final e conferir as duas assinaturas.
10. Só agora dar o nome à saída (ou devolver o texto da nota) e depois decidir como mostrar o remetente (seção 7).

Qualquer falha em qualquer etapa remove a saída temporária; nada é mantido. Uma exceção, escolhida de propósito, é uma pasta cuja abertura a pessoa interrompe no meio (seção 7.4). Sair do app normalmente no Mac ou no Windows enquanto um arquivo está sendo aberto também remove a saída temporária. No iPhone, iPad e Android, fechar o app pelo seletor de apps, ou o sistema encerrá-lo em segundo plano, o encerra na hora; a saída temporária fica então na pasta privada do próprio app até a próxima vez que o app iniciar, quando essa pasta é esvaziada.

No Mac e no Windows, se o próprio app for interrompido durante a abertura (uma falha ou um encerramento forçado), um arquivo ou pasta temporário chamado `.forge-partial-…` (oculto no Mac, visível no Windows) pode ficar na pasta de destino, contendo a parte já descriptografada, antes de as assinaturas serem conferidas. Antes de criar a saída temporária, o app salva um pequeno registro dela na pasta de dados do próprio app: a pasta de destino, o nome temporário, se é um arquivo ou uma pasta e, no Mac, o acesso que o sistema concedeu a essa pasta. O registro não guarda nenhum segredo nem o nome do que está sendo aberto; se ele não puder ser salvo, nada é aberto. Quando a tarefa termina, de qualquer forma, ou o app é fechado normalmente, o registro vai embora junto com a saída temporária. Na inicialização seguinte, o app, em segundo plano e sem precisar que a identidade esteja desbloqueada, remove cada saída temporária registrada por uma execução anterior que já terminou, e depois o registro dela; as tarefas novas registram só na pasta da própria execução, então isso nunca as afeta. Ele remove só o que um registro indica, dentro da pasta registrada, nunca por meio de um link; um item `.forge-partial-…` sem registro (por exemplo, um deixado por uma versão antiga) é deixado como está. Se a pasta não puder ser acessada (uma unidade removida, acesso negado) ou o item não puder ser removido, o registro é mantido e o app tenta de novo a cada inicialização, e no Mac e no Windows a pessoa é informada em qual pasta o item está, depois de um desbloqueio, assim que a limpeza da inicialização tiver terminado, a cada inicialização até ele sumir; essa mensagem não pode ser desativada. Ao criptografar, o app registra a saída temporária da mesma forma; essa saída guarda só bytes criptografados, então é removida, ou o app tenta de novo na inicialização seguinte, sem mensagem, e ela nunca é mostrada. No iPhone, iPad e Android, a saída temporária fica na pasta privada do próprio app, que o app esvazia toda vez que inicia.

Um pacote pode se descomprimir em muito mais do que o próprio tamanho, então a abertura acompanha o próprio dispositivo, e não o pacote. Enquanto grava um arquivo, e antes de cada arquivo dentro de uma pasta (contado pelo tamanho total, no mínimo um bloco de disco), o app confere o espaço livre onde grava; ele para com “Espaço insuficiente” antes que sobrem menos de 500 MiB ou 5% do volume, o que for menor, e remove tudo o que gravou para aquele pacote. Uma nota é aberta na memória: no formato novo, o bloco final e as duas assinaturas dela são conferidos antes que qualquer parte dela seja descomprimida, e em todos os formatos o app confere a memória livre à medida que a nota descomprimida cresce e para com “Memória insuficiente” antes que a nota, e a cópia mostrada na tela, deixem menos de 256 MiB (no iPhone e iPad, da memória que o iOS permite ao app); a memória a partir da qual a nota cresceu é apagada. O espaço livre é lido de novo depois de no máximo 64 MiB gravados, então a margem vale com uma tolerância de mais ou menos esse valor, e ela não cobre outro app enchendo o disco no mesmo momento; em um dispositivo que não consegue informar o espaço ou a memória livre, nada é recusado. Essas margens são iguais para todos os pacotes e dependem só do dispositivo: não há limite para o tamanho de um arquivo, pasta ou nota, e um de qualquer tamanho abre em um dispositivo com espaço para ele.

<details class="checked">
<summary>Como isto é conferido</summary>

Testes automatizados conferem a estrutura de um pacote byte por byte com esta descrição, e conferem as regras de preenchimento, os slots fictícios e o embaralhamento (em 60.000 embaralhamentos de três itens, cada uma das seis ordens possíveis precisa aparecer com a mesma frequência, dentro de uma margem estreita). Dois pacotes selados a partir do mesmo arquivo não podem compartilhar nada além da estrutura.

Outros testes automatizados danificam pacotes de propósito e exigem que todo pacote danificado seja recusado sem que nada seja mantido: eles cortam pacotes em cada limite entre fragmentos, no meio de um fragmento, no bloco final e com um byte a menos; acrescentam um byte depois do fim; testam todos os outros valores da flag de cada fragmento; alteram bytes isolados no sal, em cada slot, no compromisso, nos metadados, no tamanho, no conteúdo e na tag de cada fragmento e no bloco final; reordenam fragmentos; trazem um fragmento ou um slot de outro pacote; usam uma suite desconhecida e tamanhos forjados; e usam uma contagem de slots que não é uma contagem preenchida. Eles também misturam uma segunda chave (um pacote montado para que slots diferentes deem chaves diferentes), deixam um destinatário reconstruir o conteúdo sob as assinaturas do remetente e forjam uma chave X25519 fraca. Todo pacote desse tipo é recusado. O contador que se recusa a dar a volta e a recusa de um fragmento longo demais antes de ser lido têm testes próprios, e um teste lê o código do app para conferir que o compromisso é comparado com uma função de biblioteca de tempo constante, e nunca com uma comparação comum.

</details>

---

## 5. Proteção da identidade: blob de identidade v2

**Em resumo.** No dispositivo, o segredo da identidade só é guardado de forma criptografada, trancado sob uma chave criada a partir da senha da pessoa. A v3 torna cada tentativa de senha muito mais cara e guarda essas configurações junto com a identidade, para que possam ser aumentadas de novo mais tarde. As identidades existentes são atualizadas no próximo desbloqueio, sem nenhuma etapa nova.

A identidade é guardada no arquivo de configurações do app (`.forge-settings.dat`) como um blob: a semente selada com AES-256-GCM sob uma chave criada a partir da senha da pessoa. O DID e o nome de exibição ficam ao lado dele, sem criptografia. Nenhuma chave privada nem senha é guardada sem criptografia.

### 5.1 Versão 1 (todas as versões anteriores)

Argon2id, 19 MiB (19.456 KiB), 2 passadas, 1 faixa; um sal aleatório de 16 bytes; um nonce aleatório de 12 bytes; sem dados associados. As configurações são fixas no código e não ficam guardadas no blob, então nunca puderam ser aumentadas.

### 5.2 Versão 2 (v3)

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

- A identidade é guardada sob a chave `master_identity` do `.forge-settings.dat`, como um objeto JSON com `did`, o nome de exibição (`alias`) e `vault` (o blob acima) lado a lado. O DID ligado no AAD é essa string `did` guardada, em UTF-8.
- `salt` são os 16 bytes em Base64 padrão sem preenchimento (a forma “B64” do PHC); o Argon2 recebe os 16 bytes decodificados. `nonce` e `ciphertext` são arrays JSON de números, um por byte. A versão 1 usa os mesmos formatos de campo, sem `v` e `kdf`.

| Configuração | Versão 1 | Versão 2 (novo padrão) |
|---|---|---|
| Memória | 19 MiB | 256 MiB |
| Passadas | 2 | 3 |
| Faixas | 1 | 1 |
| Sal | 16 bytes, aleatório | 16 bytes, aleatório, novo a cada selagem |
| Ligado a | nada | versão, configurações do Argon2, DID |

- **As configurações viajam com o blob.** O leitor sempre usa as configurações do próprio blob, então o padrão pode ser aumentado mais tarde para blobs novos sem outra versão.
- **Limites.** O leitor só aceita o Argon2id versão 0x13 (19, como guardado em `ver`) com 64 a 512 MiB de memória, 3 a 10 passadas e 1 a 8 faixas, e confere isso antes de fazer qualquer trabalho. Um arquivo de configurações forjado não consegue nem baixar o custo para menos de 64 MiB e 3 passadas (a menor das duas configurações recomendadas pela RFC 9106, que também indica 4 faixas; o app usa 1), nem aumentá-lo acima de 512 MiB e 10 passadas; no topo desse intervalo, um celular lento ou com pouca memória pode levar muitos segundos, ou ficar sem memória.
- **Ligado à sua identidade.** Os dados associados ligam o blob à versão, às configurações e ao DID dele, então um blob não pode ser levado para outra identidade nem ter as configurações reduzidas sem deixar de abrir.
- **Versões mais novas são identificadas.** Um blob com uma versão mais nova que a 2 é informado como criado por uma versão mais recente; um blob sem versão é da versão 1.

### 5.3 Atualização no próximo desbloqueio, sem nenhuma etapa nova

1. A pessoa desbloqueia como sempre, com a senha ou com impressão digital, rosto, Face ID ou Touch ID, onde houver (esses métodos devolvem a mesma senha a partir do armazenamento protegido da plataforma; esse armazenamento não é alterado).
2. O núcleo Rust lê ele mesmo a identidade guardada no arquivo de configurações; ele ignora qualquer coisa que as telas enviem.
3. A cada desbloqueio, o núcleo confere o DID guardado com a semente. Se o blob for da versão 1, ou se o DID guardado não for o DID v3 da semente (o DID dela de antes da v3, seção 2.3; ou um DID que a semente não gera, como em um arquivo editado ou danificado), o núcleo sela a semente de novo como versão 2, ligada ao DID v3 da semente, com sal e nonce novos, abre o novo blob na memória e confere que ele dá a mesma semente (em tempo constante). O DID guardado é substituído pelo DID v3 no mesmo salvamento; um DID nunca é tirado do arquivo.
4. Só então o novo blob é salvo, por uma substituição atômica do arquivo de configurações (o arquivo novo substitui totalmente o antigo, ou nada muda), sob a trava das configurações, e só se a identidade guardada ainda for a que foi aberta.
5. Se algo falhar, o blob guardado fica como estava e o desbloqueio funciona mesmo assim, com o DID v3 na tela; o próximo desbloqueio tenta de novo.

Criar uma identidade, restaurá-la a partir das palavras de recuperação e redefinir a senha geram um blob versão 2, que o próprio núcleo salva; as telas nunca enviam uma identidade para ser salva.

O custo único são duas execuções extras do Argon2 durante esse primeiro desbloqueio.

### 5.4 O que isso muda e o que não muda

- Um blob versão 1 fica no dispositivo até que a identidade seja desbloqueada pela primeira vez na nova versão.
- No Mac, iPhone e iPad, o arquivo de configurações é marcado para ficar fora dos backups do dispositivo, e o Android não permite backup do app. Uma cópia do arquivo de configurações feita por outros meios antes da atualização ainda contém o blob versão 1.
- O Argon2id aumenta o custo de cada tentativa; ele não salva uma senha fraca. Quem tem o arquivo de configurações pode tentar adivinhar senhas offline.

<details class="checked">
<summary>Como isto é conferido</summary>

Testes automatizados desbloqueiam uma identidade versão 1 e conferem que ela é salva como versão 2; fazem a atualização falhar de propósito e conferem que a identidade versão 1 fica e que o desbloqueio funciona mesmo assim; conferem que o salvamento é uma substituição atômica; e alteram a identidade guardada entre o desbloqueio e o salvamento, e conferem que nada é sobrescrito. Arquivos de configurações com configurações do Argon2 abaixo do piso ou acima do teto são recusados antes de qualquer trabalho, e um blob cujas configurações foram reduzidas não abre. Cada selagem tira um sal e um nonce novos. As configurações da versão 1 são fixadas, e uma identidade versão 1 congelada, de uma versão lançada, ainda desbloqueia. No Mac, iPhone e iPad, testes conferem que o arquivo de configurações é marcado para ficar fora dos backups depois de ser guardado pela primeira vez, depois de uma redefinição de senha e depois de ser limpo. Outros testes guardam uma identidade versão 1 sob um DID que a semente dela não gera e conferem que o desbloqueio a regrava como versão 2 sob o DID da própria semente, que uma identidade versão 2 que já está sob o próprio DID fica como está, e que uma identidade versão 2 guardada sob outro DID não desbloqueia.

</details>

---

## 6. Cartões de contato e códigos de contato

**Em resumo.** Um cartão de contato é um pequeno arquivo que a pessoa compartilha para que outras pessoas possam enviar arquivos a ela. O novo cartão leva as novas chaves pós-quânticas e é assinado duas vezes. O código de contato, 16 caracteres para comparar pessoalmente ou em uma chamada, agora cobre as chaves de assinatura da pessoa além da identidade dela, então o código de todo mundo muda uma vez.

Um cartão de contato é um pequeno arquivo (`.vltc2`). Ele é assinado, mas não criptografado: contém só um nome de exibição e chaves públicas. Um cartão v1 é o que o app chama de cartão antigo; um cartão v2 é um cartão novo.

### 6.1 Cartão v1 e código de contato v1 (versões anteriores)

```
"VLTC" || 0x01 || name length (u16 BE) || name || DID length (u16 BE) || DID
       || Ed25519 public key (32) || Ed25519 signature (64)
```

A assinatura cobre todos os bytes antes dela, sem rótulo, e é conferida com a conferência Ed25519 simples (não a estrita).

O código de contato v1 é `SHA-256("doughnut-forge contact-code v1" || DID)`, primeiros 10 bytes (80 bits), escritos como 16 caracteres Crockford base32 em quatro grupos de quatro (sem I, L, O ou U, para que nenhum par de caracteres seja fácil de confundir).

**O limite dele.** O código v1 cobre só o DID, não a chave de assinatura. Alguém poderia criar um cartão com o DID de outra pessoa e a própria chave de assinatura, e ele mostraria o mesmo código. Na v3, a chave de assinatura de um cartão v1 nunca faz de ninguém um remetente indicado pelo nome (seção 7).

### 6.2 Cartão v2

| Tamanho | Campo |
|---|---|
| 4 | `VLTC` |
| 1 | versão 0x02 |
| 2 | suite (BE) = 1 |
| 2 + n | tamanho do nome (BE) e nome em UTF-8 |
| 2 + n | tamanho do DID (BE) e DID |
| 32 | chave pública Ed25519 |
| 2.592 | chave pública ML-DSA-87 |
| 1.568 | chave pública ML-KEM-1024 |
| 64 | assinatura Ed25519 |
| 4.627 | assinatura ML-DSA-87 |

Um cartão v2 tem cerca de 10,6 KB.

- As duas assinaturas cobrem `"doughnut-forge contact card v2" || 0x00 ||` todos os bytes, do número mágico até o fim da chave ML-KEM-1024. O Ed25519 é conferido em modo estrito; o ML-DSA-87 usa o contexto `doughnut-forge card v2` e assinatura hedged. As duas precisam passar.
- A leitura de um cartão recusa: qualquer coisa que não seja versão 2, suite 1; um cartão cortado ou bytes depois dele; qualquer uma das assinaturas falhando; um DID que não pode ser interpretado; uma chave ML-KEM-1024 que não passa na conferência de entrada do FIPS 203.
- A chave ML-KEM-1024 é coberta pelas assinaturas: uma chave alterada as faz falhar.
- O app cria um cartão v2 só para a identidade da própria pessoa, assinado com as duas chaves de assinatura dela. Um cartão que ele cria para o DID de qualquer outra pessoa continua v1.

**O que um cartão v2 válido mostra.** Que o cartão está inteiro e foi assinado pelas duas chaves de assinatura que ele contém. Ele não mostra de quem é o cartão: o DID não cobre as chaves de assinatura, então um cartão com o DID de uma pessoa e as chaves de outra também pode ser válido. É para isso que serve o código de contato.

### 6.3 Código de contato v2

```
SHA-256("doughnut-forge contact-code v2" || DID length (u16 BE) || DID
        || Ed25519 public key || ML-DSA-87 public key)
first 10 bytes, as 16 Crockford base32 characters
```

Nas duas versões do código, os primeiros 80 bits do resumo são lidos em big-endian e divididos em 16 grupos de 5 bits, do mais significativo para o menos significativo; cada grupo escolhe um caractere de `0123456789ABCDEFGHJKMNPQRSTVWXYZ`. O código aparece como quatro grupos de quatro caracteres, separados por espaços.

O código v2 cobre o DID e as duas chaves de assinatura. Um cartão com o DID de alguém, mas com as chaves de outra pessoa, mostra um código diferente. Criar um cartão diferente que mostre o mesmo código significa encontrar uma segunda entrada para um SHA-256 encurtado para 80 bits, cerca de 2^80 de trabalho para um computador clássico. Uma busca quântica reduziria isso para cerca de 2^40, então, por enquanto, o código é uma ajuda para comparar cartões, e não uma prova forte contra um atacante assim. A chave ML-KEM-1024 não está no código; ela é ligada ao cartão pelas duas assinaturas, cujas chaves o código cobre.

O código só é útil quando duas pessoas o comparam por um canal em que confiam (pessoalmente, ou em uma chamada em que reconhecem a voz uma da outra). O app o mostra; ele não pode compará-lo por elas.

### 6.4 No app

- Importar um cartão v2 o confere como descrito acima e guarda as novas chaves como campos opcionais no armazenamento de contatos criptografado; o formato do arquivo do armazenamento de contatos não muda.
- A tela Identidade da própria pessoa mostra só o código v2. Um contato conhecido só por um cartão antigo mostra o código antigo dele com “Cartão antigo: peça um novo”.
- Um cartão novo com o DID de um contato, cujas chaves sejam diferentes das já guardadas para esse contato, é recusado, como nas versões anteriores. Um contato conhecido por um cartão novo nunca volta a ter um cartão antigo, seja qual for o caminho pelo qual um cartão chega.
- O cartão 3.0.0 de um contato tem um novo DID. A janela “Atualizar cartão de contato”, aberta a partir do rótulo “Cartão antigo: peça um novo” em um contato conhecido só por um cartão antigo, recebe um cartão novo e substitui o contato por ele, mantendo o nome do contato e o lugar dele na lista. Ela não consegue saber de quem é o cartão, então em seguida a janela mostra o código de contato do novo cartão com as duas linhas para compará-lo, como quando um cartão é adicionado. Se o novo cartão tiver o próprio DID do contato, a janela, em vez disso, acrescenta as chaves do cartão ao contato e mostra o código de contato dele com as mesmas duas linhas. Ela recusa um cartão antigo com “Cartão antigo: peça um novo”. Se o novo cartão já tiver sido adicionado como um contato separado, ela diz: “Este cartão já está nos seus Contatos como um contato separado. Remova este contato para ficar só com o novo.” Um cartão novo também pode ser adicionado com “Adicionar contato”, como um contato separado.
- A janela “Compartilhar cartão de contato” diz: “Quem tem uma versão anterior do Doughnut Forge precisa atualizar o app antes de adicionar este cartão.”
- Os cartões v1 continuam sendo importados exatamente como antes.
- Quando um cartão novo é adicionado, a janela que aparece em seguida mostra o nome e o código de contato do contato, pede à pessoa que compare esse código com o que aparece na tela Identidade do próprio contato e diz para remover o contato se os códigos forem diferentes. Quando vários cartões são adicionados de uma vez, o código de cada cartão é mostrado antes de eles serem adicionados. Um cartão antigo não mostra código. Adicionar nunca é bloqueado.
- Cada pessoa compartilha o cartão dela mais uma vez, para que os contatos dela recebam as novas chaves. Até lá, os arquivos v3 dela mostram “O remetente não está nos seus Contatos, ou o cartão de contato dele está desatualizado.” Isso acontece porque o cartão antigo contém a chave de assinatura de antes da v3, que a v3 não usa mais, então essa pessoa não é indicada pelo nome.

**Armazenamento de contatos.** Os contatos de cada identidade ficam em um único arquivo, `contacts-<16 hex characters>.vlts`, cujo nome vem da chave do nome do arquivo de contatos (seção 2.2):

```
"VLTS" || version (u16 LE) = 1 || nonce (12 random bytes, fresh on every save)
       || AES-256-GCM(contact-store key, nonce, JSON list of contacts) with its 16-byte tag
AAD = "VLTS" || version (u16 LE)
```

A chave do arquivo de contatos é a chave HKDF de 32 bytes da seção 2.2.

<details class="checked">
<summary>Como isto é conferido</summary>

Testes automatizados montam cartões e depois alteram cada chave e cada assinatura, uma de cada vez, cortam cartões, acrescentam bytes depois do fim, usam uma versão ou suite errada, um DID que não pode ser interpretado e uma chave ML-KEM que não passa na conferência de entrada do padrão; todo cartão desse tipo é recusado. Outros testes conferem que as duas assinaturas cobrem exatamente a mensagem descrita aqui, com o contexto dela, que a conferência Ed25519 é estrita e que a assinatura ML-DSA é hedged. Os testes do código de contato conferem o formato dele (quatro grupos de quatro, só caracteres fáceis de ler), que a mesma identidade sempre dá o mesmo código, que identidades diferentes dão códigos diferentes e que o código v2 muda quando qualquer uma das chaves de assinatura muda. Um cartão v2 congelado é lido de volta com o nome, o DID e as chaves dele, e um cartão v1 congelado de uma versão lançada ainda é importado.

</details>

---

## 7. Quem enviou: o remetente e seus limites

**Em resumo.** O app indica um contato como remetente somente quando o arquivo é assinado com as chaves do novo cartão desse contato. Caso contrário, mostra que o remetente é desconhecido, e arquivos em formatos mais antigos sempre mostram um remetente desconhecido. O nome só é tão confiável quanto o cartão: compare o código de contato.

### 7.1 Quem pode ser indicado como remetente

Depois que um pacote v3 passou por todas as conferências da seção 4.8, incluindo as duas assinaturas, o app decide como mostrar o remetente:

| Pacote | Signatário | Mostrado como | O que a tela diz |
|---|---|---|---|
| v3 | as duas chaves são da própria pessoa | a própria pessoa | “De você” |
| v3 | a chave Ed25519 da própria pessoa com outra chave ML-DSA-87 | remetente desconhecido | “O remetente não está nos seus Contatos, ou o cartão de contato dele está desatualizado.” e “Se você não esperava por isto, confirme com a pessoa que enviou antes de abrir ou usar.” |
| v3 | as duas chaves correspondem às chaves do cartão v2 de um contato | indicado como esse contato | “De” e o nome do contato |
| v3 | a chave Ed25519 de um contato conhecido só por um cartão antigo (na prática, só um arquivo criado por uma versão de teste da v3 anterior à correção da seção 8, que assinava com a chave de antes da v3: os arquivos da 3.0.0 são assinados com a chave nova, que nenhum cartão antigo contém, então caem na linha “qualquer outra pessoa”) | remetente desconhecido; nunca indicado pelo nome | “Remetente não exibido” e “O cartão de contato do remetente está desatualizado. Peça o novo cartão para que os arquivos dessa pessoa possam mostrar o nome dela.” |
| v3 | qualquer outra pessoa | remetente desconhecido | “O remetente não está nos seus Contatos, ou o cartão de contato dele está desatualizado.” e “Se você não esperava por isto, confirme com a pessoa que enviou antes de abrir ou usar.” |
| engine 1, engine 2 | qualquer pessoa | remetente desconhecido | “Remetente não exibido” e “Este arquivo foi criado por uma versão anterior do Doughnut Forge, por isso não informa quem o enviou.” |

O núcleo decide a linha e informa a tela; a tela só procura o nome do contato a partir do DID que o núcleo fornece, e mostra “Remetente não exibido” se esse contato não estiver mais na lista. O guia no iPhone, iPad e Android diz o mesmo: só arquivos criados com o Doughnut Forge 3.0 ou posterior podem mostrar quem os enviou, e só quando o cartão de contato do remetente está atualizado. O Inspetor de arquivos diz que o remetente só pode ser visto em arquivos criados com o Doughnut Forge 3.0 ou posterior.

Só a v3 pode indicar um remetente, e só quando um cartão v2 liga as duas chaves de assinatura a um contato.

### 7.2 O que “indicado como contato” significa, e o que não significa

Significa: este pacote, o cabeçalho dele e cada byte do conteúdo dele foram assinados pelas duas chaves de assinatura que vieram no cartão que a pessoa importou para esse contato, e nada mudou desde então.

Não significa:

- **Que o cartão pertence a essa pessoa.** Isso só vale tanto quanto a comparação do código de contato do cartão com o que aparece na tela Identidade da própria pessoa; o app mostra o código quando o cartão é adicionado ou atualizado, e na linha do contato (seção 6.4).
- **Que o dispositivo do remetente não estava comprometido.** Qualquer pessoa com a semente, as palavras de recuperação ou o dispositivo desbloqueado do remetente pode assinar como ele.
- **Quando foi enviado.** Os pacotes v3 não levam data assinada.
- **Que o remetente o destinou a esta pessoa.** A assinatura cobre o pacote como um todo, incluindo todos os slots dele, e não um destinatário.

### 7.3 O que “remetente desconhecido” significa

O pacote abriu e as duas assinaturas passaram, mas as chaves de assinatura não pertencem à pessoa nem a nenhum contato conhecido por um cartão v2; ou o pacote está em um formato mais antigo, que não pode indicar o remetente; ou as assinaturas não chegaram a ser conferidas (seção 7.4). Um pacote de remetente desconhecido é mostrado com um aviso, não recusado: o conteúdo está íntegro até onde as conferências do próprio pacote alcançam, mas nada diz quem o criou.

Na v3, o aviso vem no fim da abertura, depois que as assinaturas são conferidas, e não no começo.

### 7.4 Uma pasta interrompida no meio

Quando a pessoa interrompe no meio a abertura de uma pasta grande, os arquivos já concluídos são mantidos, o resto do pacote não é lido, e o bloco final e as assinaturas nunca são conferidos. O remetente aparece então como desconhecido (“Remetente não exibido”), e a tela acrescenta: “Como a descriptografia foi interrompida, o aplicativo não pôde conferir quem enviou esta pasta.”

Os arquivos mantidos passaram, sim, nas conferências AES-GCM dos fragmentos deles, então são exatamente o que alguém com a chave do pacote gravou. Esse alguém pode ser o remetente ou qualquer outro destinatário do mesmo pacote. Só um pacote aberto por inteiro tem as assinaturas conferidas.

(Interromper enquanto se *criptografa* uma pasta é diferente: o pacote é concluído e assinado, e contém só os arquivos processados antes da interrupção.)

### 7.5 Não repúdio: os destinatários podem mostrar a outros quem assinou

As assinaturas v3 são assinaturas digitais comuns sobre o pacote. Um destinatário pode mostrar o pacote, junto com a chave do pacote ou o bloco final aberto, a qualquer outra pessoa, e essa pessoa pode conferir que as chaves do signatário assinaram exatamente aquele cabeçalho e aquele conteúdo. A assinatura continua podendo ser conferida por qualquer pessoa que tenha o pacote ou o bloco do signatário aberto; ela prova quais chaves assinaram, e só as liga a uma pessoa na medida em que o cartão de contato dessa pessoa o faz (seção 7.2). Esse é o custo de uma assinatura que cobre o conteúdo; a v3 faz essa escolha para que um destinatário não possa mudar o que um signatário disse. Quem precisa de mensagens que possa negar depois não deve contar com o Doughnut Forge para isso.

Quem está de fora e não consegue abrir o pacote não consegue ver quem o assinou: o bloco do signatário é criptografado (seção 4.7).

<details class="checked">
<summary>Como isto é conferido</summary>

Testes automatizados conferem cada linha da tabela da seção 7.1: o pacote da própria pessoa; as duas chaves precisam corresponder (uma chave correspondente não basta); um contato conhecido só por um cartão antigo, mostrado como desconhecido, com um pedido do cartão novo; um estranho mostrado como desconhecido; e todo formato mais antigo sempre mostrado como desconhecido. Outro teste faz um destinatário reconstruir o conteúdo de um pacote sob as assinaturas originais, e o pacote é recusado. Uma pasta interrompida no meio mantém os arquivos concluídos e mostra o remetente como desconhecido. Um pacote com o bloco final alterado não mantém nada. Outros testes conferem o que o núcleo informa às telas em cada linha (só a identidade de um contato indicado é repassada, e nada para um arquivo que não abriu) e renderizam as janelas do computador e do celular para cada linha, conferindo as palavras acima e que nenhuma tela afirma que o remetente foi confirmado.

</details>

---

## 8. Modelo de ameaças

**Em resumo.** Um modelo de ameaças lista quem pode atacar, o que essa pessoa poderia fazer e o que a impede. A v3 foi projetada contra pessoas que obtêm arquivos, alteram arquivos ou os guardam agora para atacá-los mais tarde com um computador quântico. Ela não pode proteger um dispositivo que já está comprometido, os arquivos depois que os destinatários os têm, nem nada contra alguém que tenha o dispositivo e a senha dele. A seção começa com uma falha que foi encontrada e corrigida antes do lançamento, e com o que ela ainda significa para identidades criadas antes.

### Uma falha encontrada e corrigida antes do lançamento

**A falha, em palavras simples.** No Doughnut Forge 2.0.0 e anteriores, a própria semente (o segredo que as 24 palavras de recuperação anotam) era usada diretamente como a chave X25519 da identidade. A chave pública correspondente faz parte do DID da identidade, que está em todo cartão de contato que a pessoa compartilha. Um computador quântico grande o bastante, se um dia for construído, poderia partir dessa única chave pública e chegar a uma lista curta de sementes possíveis, e dizer qual delas é a certa. A partir da semente, ele poderia então reconstruir todas as chaves da identidade, incluindo as pós-quânticas: poderia abrir todo arquivo selado para essa identidade e assinar como essa pessoa. Para as identidades, portanto, a metade pós-quântica do projeto não acrescentava nenhuma proteção contra um computador quântico.

**O detalhe exato.** Antes da v3, o segredo X25519 era a própria semente de 32 bytes (a biblioteca X25519 aplica o clamping quando ela é usada), e a chave pública dela, X25519(semente), é a primeira chave de todo DID (seção 2.2). O algoritmo de Shor em um computador quântico, ou qualquer outra forma de calcular logaritmos discretos na Curve25519, dá o escalar após o clamping, mas só módulo a ordem do grupo. O clamping sobrescreve 5 bits da semente (os bits 0, 1, 2, 254 e 255). Como um escalar após o clamping é múltiplo de 8 e fica entre 2^254 e 2^255, cada valor módulo a ordem do grupo tem no máximo um escalar possível. Uma chave pública X25519 não mostra o próprio sinal, então uma chave pública deixa no máximo 64 sementes candidatas. Cada candidata pode ser conferida a baixo custo com valores públicos: a chave pública ML-KEM-768 no mesmo DID, que é criada a partir da semente pelo HKDF, e as chaves Ed25519, ML-DSA-87 e ML-KEM-1024 em um cartão v2. A semente certa é encontrada com certeza. A partir dela se obtêm, pelos rótulos HKDF, as chaves privadas ML-KEM-768, ML-KEM-1024 e ML-DSA-87 e a chave do arquivo de contatos, além da chave Ed25519, que também usava a semente diretamente como chave secreta RFC 8032. (A chave pública Ed25519 sozinha não revelava a semente, porque o escalar de assinatura do Ed25519 é criado a partir do SHA-512 da semente.) O mesmo vale para quem encontrar uma forma clássica de calcular logaritmos discretos na Curve25519.

**Como foi encontrada.** A falha foi encontrada por uma revisão interna independente, feita por revisores de IA que não tinham visto o trabalho de projeto, enquanto conferiam este documento com o código do app, e foi confirmada por um segundo revisor de IA a quem a primeira descoberta não foi contada. Nenhuma auditoria externa feita por criptógrafos humanos ocorreu ainda.

**A correção.** Na v3, toda chave é criada a partir da semente pelo HKDF-SHA256 com um rótulo próprio, e a semente nunca é usada diretamente como chave para nada novo; só na memória, para abrir o que foi selado para a chave antiga. As duas chaves que a usavam diretamente agora têm rótulos próprios: `doughnut-forge v3 x25519 secret` para o segredo X25519 e `doughnut-forge v3 ed25519 seed` para a chave secreta Ed25519, cada uma com 32 bytes do HKDF-SHA256 sem sal (seção 2.2). Toda chave pública que o app publica agora é criada a partir da semente pelo HKDF, então nenhum valor público revela a semente. Um logaritmo discreto na nova chave pública X25519 ou Ed25519 dá só a saída HKDF dessa chave; chegar dali à semente exigiria também inverter o HKDF-SHA256, então não há sementes candidatas para conferir. Assim, quebrar o X25519 abre só a metade X25519 de um slot de chave, e a metade ML-KEM continua necessária, como o projeto híbrido pretende. As palavras de recuperação não mudam, então ninguém faz um novo backup. O DID e o código de contato de cada identidade mudam uma vez (seção 2.3). Para abrir arquivos selados para a chave antiga (arquivos criados antes da v3, e arquivos novos de pessoas que ainda têm o cartão antigo), o app ainda cria a chave X25519 antiga a partir da semente, só na memória, e nunca a publica.

**Quem é afetado.** As chaves publicadas pelo Doughnut Forge 2.0.0 e versões anteriores, e pelas versões de teste da v3 criadas antes da correção. A v3 é a primeira versão com essas chaves corrigidas. Tudo o que foi publicado sob as chaves antigas continua exposto. Onde quer que o DID antigo de uma identidade tenha sido anotado, alguém com um computador quântico grande o bastante poderia, no futuro, recuperar a semente dessa identidade, e com ela todas as chaves, antigas e novas. O DID antigo está em, ou protege:

- todo cartão de contato compartilhado antes da correção (cartões v1, e cartões v2 de versões de teste), e qualquer DID mostrado, copiado ou capturado em tela;
- o cabeçalho de todo arquivo de formato antigo (engine 1), que cita o DID de cada destinatário sem criptografia;
- todo arquivo enviado a um contato que o app conhece só por um cartão antigo (v1), incluindo arquivos enviados com a v3: o slot de chave desse arquivo é selado para a chave X25519 do DID antigo desse contato, então continua exposto da mesma forma; um cartão novo da mesma identidade não muda isso, só o contato criar uma nova identidade muda.

Para uma identidade assim, isso abriria todo arquivo selado para ela, em qualquer formato, incluindo arquivos selados para as novas chaves dela depois da v3, e permitiria ao atacante assinar como essa pessoa. O app não pode recolher um DID que já saiu. Para essas identidades, novas palavras de recuperação (uma nova identidade, com o novo cartão dela compartilhado de novo) são a única correção. As identidades criadas com a v3, e as identidades cujo DID antigo nunca saiu do dispositivo, não são afetadas.

### 8.1 Contra o que a v3 foi projetada para proteger

| Atacante | Proteção |
|---|---|
| Alguém que obtém um pacote (um pen drive perdido, um e-mail copiado, uma pasta na nuvem) | Não consegue ler o conteúdo nem o nome, saber se é um arquivo ou uma pasta (uma nota viaja como texto, então mostra que é uma nota), ver para quem é ou quem o assinou, nem saber para quantas pessoas é além do degrau preenchido, exceto o número exato de destinatários conhecidos só por um cartão antigo (seção 8.3) |
| Alguém que guarda pacotes agora para quebrá-los mais tarde com um computador quântico | Toda troca de chaves inclui ML-KEM; toda assinatura v3 inclui ML-DSA-87; desde a v3, quebrar uma chave X25519 ou Ed25519 não revela a semente. Não vale para uma identidade cujo DID de antes da v3 foi compartilhado, para arquivos engine 1 cujo cabeçalho cite esse DID antigo, nem para um slot selado para um contato conhecido só por um cartão antigo (seção 3.2): ver “Uma falha encontrada e corrigida antes do lançamento” |
| Alguém que altera, corta, reordena, estende ou emenda um pacote | Recusado, sem nada mantido (seção 4.8; ver a seção 8.2 sobre o app ser interrompido durante a abertura) |
| Um destinatário que reescreve o conteúdo sob as assinaturas do signatário | Recusado: as assinaturas cobrem o conteúdo |
| Alguém que monta um pacote que abre de forma diferente para destinatários diferentes | Recusado pelo compromisso de chave |
| Alguém que falsifica um cartão de contato em nome de um amigo | O cartão mostra um código de contato v2 diferente, e o app mostra esse código quando o cartão é adicionado. O cartão falsificado só é descoberto quando a pessoa compara os códigos (seção 6.3). Os casos no lançamento da 3.0.0 estão listados abaixo desta tabela. |
| Alguém com o arquivo de configurações que tenta adivinhar senhas | Cada tentativa custa uma execução do Argon2id de 256 MiB e 3 passadas, depois que a identidade foi desbloqueada na 3.0.0; um arquivo de configurações, ou uma cópia dele, de antes disso ainda custa 19 MiB e 2 passadas por tentativa (seção 5.4) |
| Um arquivo forjado para derrubar o app ou esgotar a memória | Os tamanhos do cabeçalho, dos fragmentos e dos metadados e as configurações do Argon2 são conferidos com limites fixos antes do uso. A abertura para antes de o dispositivo ficar sem armazenamento ou memória, e remove o que gravou (seção 4.8); ver a seção 8.2 sobre o que isso ainda custa. |

Cartões de contato falsificados no lançamento da 3.0.0:

1. Todo DID muda uma vez, então o primeiro cartão novo de cada amigo é adicionado como um novo contato ou substitui o contato antigo dele por meio de “Atualizar cartão de contato”; de qualquer forma, o código de contato desse cartão é mostrado.
2. Um cartão novo falsificado pode substituir da mesma forma um contato conhecido só por um cartão antigo, e só é descoberto quando os códigos são comparados.
3. Até que um cartão falsificado seja encontrado e removido, os arquivos assinados por quem o criou mostram o nome do amigo, e os arquivos enviados a esse contato são selados para as chaves do cartão falsificado: se ele traz o DID de quem o criou, essa pessoa consegue abri-los e o amigo não; se ele copia o DID do amigo, nenhum dos dois consegue.
4. Um cartão que repete um DID já salvo para um contato é recusado se esse contato foi salvo com uma chave de assinatura. Isso não ajuda no lançamento da 3.0.0: todo amigo ainda está salvo sob o DID antigo, então um cartão falsificado que copie o novo DID do amigo é aceito, como um novo contato por “Adicionar contato” ou como substituto por “Atualizar cartão de contato”. O mesmo vale para um cartão que repete o DID salvo do amigo quando esse contato foi salvo sem chave de assinatura (um cartão antigo que não trazia chave de assinatura própria). Em cada caso, o app mostra o código de contato do cartão; os arquivos enviados a esse contato então não abrem para nenhum dos dois.

### 8.2 Contra o que ela NÃO protege

- **Um dispositivo comprometido.** Malware ou qualquer pessoa com controle total do dispositivo enquanto o app está desbloqueado pode ler a semente, a senha, os arquivos abertos e qualquer coisa na tela. Nenhum app consegue se proteger da própria plataforma.
- **Alguém com a senha e o dispositivo, ou com as 24 palavras de recuperação.** Cada uma dessas coisas dá a identidade.
- **O código do dispositivo no iPhone e iPad**, quando o desbloqueio por Face ID ou Touch ID está ativado: o iOS aceita o código no lugar do Face ID ou do Touch ID.
- **Os destinatários.** Qualquer pessoa que consiga abrir um pacote pode salvar, copiar, encaminhar ou publicar o que há nele, e pode mostrar a outros quem o assinou (seção 7.5).
- **Metadados fora do pacote.** O tamanho do arquivo: o tamanho total fica visível e, como o cabeçalho, o enquadramento de cada fragmento (21 bytes: a flag, o tamanho e a tag) e o bloco final de 7.331 bytes têm tamanho conhecido, o tamanho comprimido do conteúdo pode ser calculado exatamente a partir dele; o nome no disco (por padrão, o nome original sem a extensão, mais `.vlt2`, por exemplo `report.vlt2`; renomeie o arquivo se o nome for privado), as datas que o sistema de arquivos dá a ele, onde ele fica guardado e para quem ele é enviado por outros apps. A compressão faz com que, quando um atacante pode escolher parte do conteúdo, diferenças de tamanho possam revelar algo sobre o resto.
- **Canais laterais que a plataforma controla.** Um canal lateral é uma informação que vaza do modo como um dispositivo funciona, e não do que ele produz: tempo, consumo de energia, comportamento do cache e da memória, a memória de troca (swap) e os despejos de memória após falhas do sistema operacional, capturas de tela feitas pelo sistema e o que outros apps conseguem ver. O app usa bibliotecas que buscam rodar em tempo constante, e apaga a maior parte dos segredos que guarda quando eles são descartados. Algumas cópias de vida curta, feitas dentro de bibliotecas e em partes do próprio código do app (por exemplo, enquanto um arquivo é aberto ou enquanto uma nova identidade é criada), não são apagadas. O núcleo do app apaga as palavras de recuperação que lê (ao restaurar, redefinir a senha ou conferir as palavras) depois de usá-las; as palavras de uma nova identidade, criadas para serem mostradas, não são apagadas. Ele apaga a senha depois de usá-la, exceto que, depois de um desbloqueio, mantém a senha até o app bloquear (seção 9.1). As palavras de recuperação e a senha também passam pelas telas do app quando são mostradas ou digitadas; essa memória é gerenciada pela web view do sistema e não pode ser bloqueada nem apagada pelo app.
- **Uma senha perdida sem as palavras de recuperação.** Não há servidor nem redefinição que dispense as palavras de recuperação. A identidade, e todo pacote selado só para ela, não podem mais ser abertos.
- **Cópias sem criptografia.** O arquivo original fica onde estava depois da criptografia, e os arquivos abertos são arquivos normais. Apagá-los cabe à pessoa. Em SSDs, apagar ou sobrescrever não assegura que os dados antigos sumiram.
- **Formatos antigos.** Os arquivos criados antes da v3 mantêm as proteções mais antigas deles: as assinaturas não cobrem o conteúdo, e eles sempre aparecem como de um remetente desconhecido.
- **O app ser interrompido enquanto abre um arquivo.**
  No Mac e no Windows, se o próprio app for interrompido durante a abertura (uma falha ou um encerramento forçado), um arquivo ou pasta temporário chamado `.forge-partial-…` (oculto no Mac, visível no Windows) fica na pasta de destino até a próxima vez que o app iniciar e o remover (seção 4.8). Ele contém a parte já descriptografada, antes de as assinaturas serem conferidas. Até lá, qualquer pessoa que consiga ler essa pasta consegue lê-lo; se a pasta não puder ser acessada nessa inicialização, o item fica e o app diz onde ele está. Um fechamento normal do app o remove na hora. No iPhone, iPad e Android, o app abre os arquivos na própria pasta privada e a esvazia toda vez que inicia, então nada fica em uma pasta que a pessoa possa ver.
- **Um pacote forjado que esgota a memória ou o armazenamento.**
    Um pacote forjado pode se descomprimir em muito mais do que o próprio tamanho. O app o interrompe antes que o dispositivo fique sem espaço ou sem memória (seção 4.8) e remove o que gravou, mas até lá ele ocupa o armazenamento ou a memória do dispositivo, e outros apps podem ficar com menos por um momento. As notas no formato novo são conferidas com as assinaturas antes de serem descomprimidas. Os arquivos e pastas no formato novo são gravados à medida que são lidos e conferidos no fim; os pacotes em formatos mais antigos (engine 1 e engine 2) têm uma assinatura só sobre o cabeçalho, não sobre o conteúdo. Qualquer pessoa pode criar um pacote assim para qualquer pessoa cujo DID ou cartão de contato tenha.
- **Um futuro computador quântico, para identidades cujo DID antigo foi compartilhado.** Para uma identidade cujo DID ou cartão de contato de antes da v3 foi compartilhado, e para todo arquivo engine 1 cujo cabeçalho cite esse DID, um computador quântico grande o bastante poderia recuperar a semente e todas as chaves, e abrir o que foi selado para essa identidade. Novas palavras de recuperação (uma nova identidade) são a única correção (“Uma falha encontrada e corrigida antes do lançamento”, acima). O mesmo vale para um arquivo enviado a um contato que o app conhece só por um cartão antigo, mesmo por um remetente com a v3: esse slot é selado para o DID antigo do contato (seção 3.2). Atualizar o contato com o novo cartão dele não remove isso, porque a semente dele, e com ela as novas chaves dele, pode ser recuperada a partir desse DID antigo; só o contato criar uma nova identidade e compartilhar o cartão dela remove isso para os arquivos posteriores.
- **Sem sigilo futuro e sem revogação.** Os arquivos são selados para as chaves de longa duração de cada destinatário, criadas a partir da semente (só o lado do remetente em cada slot é novo), então quem mais tarde obtiver as 24 palavras de recuperação ou a semente pode abrir todo arquivo enviado a essa identidade do qual tenha guardado uma cópia. Uma identidade vazada não pode ser revogada nem trocada, a não ser criando uma nova identidade, e os arquivos antigos continuam legíveis com a antiga.
- **Falhas ainda não conhecidas** nos algoritmos ou bibliotecas usados. O projeto híbrido limita o dano de um algoritmo quebrado, para identidades que não caem no limite acima; ele não pode descartar falhas nos dois.

### 8.3 O que pode ser visto sem a chave (um pacote v3)

| | Sem a chave |
|---|---|
| Conteúdo e nome original do arquivo | Escondidos |
| Arquivo ou pasta | Escondido (uma nota viaja como texto, então mostra que é uma nota) |
| Para quem é, quem o assinou | Escondido |
| Quantas pessoas podem abri-lo | Só o degrau preenchido: 4, 8, 16, 32, 64, depois múltiplos de 64 |
| Quantos destinatários estão em um cartão antigo | Visível, exatamente (mas não quem): o preenchimento nunca acrescenta slots de cartão antigo, então esse número não é escondido. Ele diminui à medida que as pessoas compartilham o novo cartão |
| Tamanho do nome original | Só o degrau preenchido dos metadados (512 bytes, 1 KiB, 2 KiB, ...) |
| Tamanho | Visível: o tamanho total do arquivo, a partir do qual o tamanho comprimido do conteúdo pode ser calculado exatamente (o cabeçalho, os 21 bytes de enquadramento de cada fragmento e o bloco final de 7.331 bytes têm tamanho conhecido) |
| Que é um arquivo do Doughnut Forge, engine 3, suite 1 | Visível |
| Datas | Nenhuma dentro dele, exceto dentro de uma pasta (a data da última modificação de cada arquivo, legível só pelos destinatários) |

<details class="checked">
<summary>Como isto é conferido</summary>

As proteções da seção 8.1 são testadas, cada uma, na seção indicada ao lado dela. Além disso, testes automatizados examinam os bytes guardados de um pacote v3 inteiro, dos slots, do compromisso e do bloco final dele, de um cartão v2 e de um blob de identidade versão 2, e conferem que nenhum deles compartilha qualquer sequência de 8 bytes com um segredo. Para o pacote inteiro, esses segredos são a chave do pacote, as três subchaves criadas a partir dela, a semente do remetente e os segredos Ed25519, ML-DSA-87, ML-KEM-768 e ML-KEM-1024 criados a partir dela, e a semente e os segredos ML-KEM do destinatário; para o cartão v2, a semente e os segredos Ed25519, ML-DSA-87 e ML-KEM-1024 dela; para o blob de identidade, a semente e a chave criada a partir da senha. Tamanhos forjados e configurações do Argon2 fora do intervalo permitido são recusados antes de qualquer trabalho, sem que o app falhe.

</details>

---

## 9. Diferenças entre plataformas

**Em resumo.** A criptografia é a mesma em todas as plataformas: um único núcleo compartilhado, os mesmos formatos e os mesmos bytes. O que muda é como cada plataforma protege os arquivos do app e como funciona o desbloqueio com impressão digital ou rosto. O Android protege os arquivos do app de um jeito diferente do iPhone, e este documento não atribui ao Android a proteção de arquivos do iPhone.

### 9.1 Igual em todo lugar

- Um único núcleo Rust faz toda a criptografia em todas as plataformas: o mesmo código, os mesmos formatos, os mesmos bytes. Um pacote, cartão ou identidade criado em uma plataforma abre em todas as outras.
- O blob da identidade, o armazenamento de contatos criptografado e o arquivo de configurações têm o mesmo formato em todo lugar.
- Enquanto o app está desbloqueado, a semente fica em memória protegida pela libsodium e é apagada quando o app bloqueia. O núcleo também guarda a senha, em memória comum, e a apaga quando o app bloqueia.
- As palavras de recuperação restauram a mesma identidade em qualquer plataforma.

### 9.2 Onde a identidade fica, e como o desbloqueio funciona

| Plataforma | Blob da identidade | Desbloqueio | Proteção extra da plataforma |
|---|---|---|---|
| **iPhone e iPad** | No arquivo de configurações do app | Senha, ou Face ID / Touch ID, se ativado. A senha (não a semente) fica então guardada nas Chaves do iOS, somente neste dispositivo, legível somente enquanto o dispositivo está desbloqueado; o iOS a libera após o Face ID, o Touch ID ou o código do dispositivo. | Todos os arquivos do app usam a proteção de dados “Complete” do iOS: ilegíveis enquanto o dispositivo está bloqueado. Arquivo de configurações fora dos backups. Tela de privacidade no seletor de apps. |
| **Android** | No arquivo de configurações do app, na pasta privada do app | Senha, ou desbloqueio por impressão digital ou rosto quando o celular tem uma biometria forte cadastrada. A senha fica guardada criptografada sob uma chave do Android Keystore que exige uma biometria forte (impressão digital ou rosto) a cada uso, sem a alternativa do PIN do celular. Cadastrar uma nova impressão digital ou um novo rosto torna essa chave inutilizável, e o app então pede a senha e diz por quê. | Armazenamento criptografado por credencial: ilegível depois de uma reinicialização até o primeiro desbloqueio do celular, mas legível enquanto bloqueado depois disso. Sem backup do app nem transferência entre dispositivos. As versões de lançamento bloqueiam capturas e gravações de tela. |
| **Mac** | No arquivo de configurações do app | Somente senha | App Sandbox do macOS. Arquivo de configurações fora dos backups do Time Machine. |
| **Windows** | No arquivo de configurações do app | Somente senha | Nenhuma específica para o app. |
| **Linux** | O Linux ainda não é uma plataforma suportada; nada é afirmado sobre ele. | | |

### 9.3 Android não é iOS

O Android não tem um equivalente da classe de proteção de dados do iOS que o iPhone usa para os arquivos do app. Em um celular Android que está bloqueado, mas que foi desbloqueado desde a última reinicialização, um atacante capaz de passar pela separação entre apps do próprio Android (um celular com root ou explorado por uma falha) consegue ler os arquivos do app. Os pacotes, o blob da identidade e o armazenamento de contatos continuam criptografados pelo app e exigem as chaves ou a senha da pessoa. O DID e o nome de exibição no arquivo de configurações não estão criptografados, e um arquivo que o app acabou de abrir pode ser lido na pasta privada do app até o app esvaziá-la (quando a janela de descriptografia fecha, depois que o arquivo é compartilhado ou salvo, ou na próxima inicialização). Nada nos textos do app afirma uma proteção de dados ao estilo do iOS para o Android.

No Android, se o System WebView do celular for mais antigo que a versão 111, o app mostra só uma tela pedindo à pessoa que o atualize pelo Google Play; o botão dessa tela abre o Google Play, e o próprio app não faz nenhuma conexão.

### 9.4 Biometria no computador

Existe código para desbloquear com biometria (impressão digital ou rosto) no computador, mas ele está desativado: o núcleo Rust se recusa a liberar uma senha salva no computador, e as telas não oferecem isso no Mac nem no Windows.

### 9.5 Os mesmos bytes em todo processador

Uma biblioteca pode, em casos raros, calcular resultados diferentes em processadores diferentes. Os testes pós-quânticos (seção 11), portanto, rodam em cada família de processadores em que o app é distribuído: Mac arm64 (todos os testes), Mac x86_64 e o Simulador iOS (os dados de teste do NIST, a comparação com a libcrux, os testes de chaves, de formato e de alteração; os arquivos de teste v3 congelados), Android arm64 e armv7 (os mesmos testes, rodados em um Pixel 6a, com os dados de teste conferidos arquivo por arquivo com a cópia da máquina de compilação antes da execução, e o número de vetores de teste e de arquivos conferidos comparado) e Windows x86_64 (os mesmos testes, rodados na versão de lançamento no Windows antes de o app para Windows ser gerado). O hardware do iPhone e do iPad é conferido pelo próprio app: com a versão 3.0.0, arquivos criptografados em um Mac e em um celular Android abrem em um iPhone e em um iPad, e arquivos criptografados no iPhone e no iPad abrem nos outros aparelhos.

### 9.6 Tempo de desbloqueio

Tempo mediano de uma execução do Argon2id na configuração v2 (256 MiB, 3 passadas, 1 faixa), cinco execuções em cada caso: Mac arm64 355 ms; emulador Android (arm64) 440 ms; Simulador iOS 793 ms; Pixel 6a 597 ms com o build de 64 bits que o celular roda, e 2.304 ms com o build de 32 bits, que só celulares sem suporte a 64 bits rodam. O tempo em um iPhone real não foi medido separadamente. Celulares mais lentos levam mais tempo; a configuração fica guardada no blob, então nada quebra.

<details class="checked">
<summary>Como isto é conferido</summary>

Testes automatizados leem as configurações e o código do app Android. Eles conferem que as versões de lançamento bloqueiam capturas e gravações de tela e desativam o backup do app e a transferência entre dispositivos. Eles também conferem que as versões de lançamento deixam de fora as permissões de usar a internet e de ver as conexões de rede. O desbloqueio por impressão digital ou rosto é conferido para ter certeza de que exige uma biometria forte a cada uso. No Mac, iPhone e iPad, testes conferem que o arquivo de configurações é marcado para ficar fora dos backups. O caminho da biometria no computador é conferido para ter certeza de que o núcleo o recusa. Os tempos de desbloqueio foram medidos manualmente, cinco execuções em cada plataforma, com a mediana informada.

</details>

---

## 10. Aleatoriedade

**Em resumo.** Todo valor aleatório que o app usa na v3, como as chaves, vem direto do gerador aleatório seguro do sistema operacional, por meio de uma pequena parte do app. Se o sistema operacional não conseguir fornecer bytes aleatórios, a operação para; o app nunca recorre a nada mais fraco.

### 10.1 Uma única fonte

Todo valor aleatório que o código v3 usa vem do gerador aleatório seguro do sistema operacional, por meio de um pequeno módulo construído sobre a biblioteca `getrandom`. Cada sorteio vai direto ao sistema operacional; nada é semeado, nada fica em cache e nenhum sorteio é reutilizado para dois propósitos. Se a fonte do sistema operacional falhar, a operação falha; ela nunca recorre a bytes mais fracos. O módulo também confere que a fonte responde antes de uma tarefa começar, para que a tarefa falhe antes de começar, e não no meio.

### 10.2 O que é sorteado

| Valor | Bytes | Quando |
|---|---|---|
| Chave do pacote (DEK) | 32 | cada pacote |
| file_salt | 32 | cada pacote |
| ID de progresso (não guardado) | 16 | cada pacote |
| Segredo X25519 efêmero | 32 | cada slot, real ou fictício |
| Aleatoriedade m do encapsulamento ML-KEM | 32 | cada slot, real ou fictício |
| Semente da chave ML-KEM-1024 descartável | 64 | cada slot fictício |
| Segredo X25519 descartável | 32 | cada slot fictício |
| Valor envolvido fictício | 32 | cada slot fictício |
| Sorteios do embaralhamento | 4 cada, mais se houver rejeição | cada pacote |
| Aleatoriedade do modo hedged do ML-DSA | 32 | cada assinatura de pacote e cada cartão |
| Sal e nonce do blob de identidade v2 | 16 + 12 | cada selagem |
| Semente de identidade nova | 32 | cada identidade nova |
| Nonce do armazenamento de contatos | 12 | cada salvamento do armazenamento de contatos |
| Posições da conferência das palavras de recuperação | 1 por posição, mais se houver rejeição | cada conferência das palavras de recuperação |
| Nome da saída temporária (`.forge-partial-…`) | 8 | cada arquivo ou pasta temporário |
| Pasta de registros de cada execução do app | 8 | cada inicialização |
| Nome da pasta de entrada de um arquivo compartilhado com o app (Android) | 16 | cada arquivo compartilhado com o app ou escolhido |

<details class="checked">
<summary>Como isto é conferido</summary>

Testes automatizados selam muitos slots de chave e blobs de identidade e conferem que cada valor aleatório é novo a cada vez e que valores sorteados para propósitos diferentes não compartilham nenhum byte. A fonte de aleatoriedade é conferida para ver se responde e se dá uma saída diferente a cada vez.

</details>

---

## 11. Testes

**Em resumo.** Toda mudança na criptografia foi escrita com os testes primeiro. Os algoritmos pós-quânticos são conferidos com os dados de teste do próprio NIST e com uma segunda implementação independente. Arquivos de exemplo em todos os formatos anteriores que o app ainda lê são mantidos com os testes, e toda nova versão precisa abri-los.

### 11.1 Dados de teste do NIST

Um subconjunto dos vetores de teste ACVP do NIST (respostas conhecidas publicadas, obtidas em 13 de novembro de 2026, com a fonte e o hash do arquivo completo do NIST registrados) é rodado para ML-KEM-768 e ML-KEM-1024 (geração de chaves, encapsulamento, desencapsulamento) e ML-DSA-87 (geração de chaves, assinatura, conferência de assinaturas). Os arquivos de dados de teste são fixados por hash.

### 11.2 A comparação com a libcrux

O código RustCrypto do app é comparado com a libcrux, uma implementação independente usada só em testes. Para 3 sementes fixas e 200 sementes aleatórias novas cada, as duas precisam dar chaves públicas, textos cifrados e segredos compartilhados ML-KEM-768 e ML-KEM-1024 idênticos, abrir os textos cifrados uma da outra e concordar com o resultado de rejeição implícita do FIPS 203 para um texto cifrado alterado; e dar chaves públicas e assinaturas ML-DSA-87 idênticas a partir da mesma semente e da mesma aleatoriedade, cada uma aceitando as assinaturas da outra, e a RustCrypto recusando-as para outra mensagem. A libcrux, derivando sozinha as novas chaves da identidade, também precisa obter as mesmas chaves.

### 11.3 Arquivos de teste congelados, fixados por hash

Todo formato anterior que o app ainda lê tem arquivos de teste congelados, criados uma vez por um gerador e nunca regenerados: pacotes engine 1 e engine 2, blobs de identidade, palavras de recuperação, armazenamentos de contatos, arquivos de configurações e um cartão v1. A v3 acrescenta pacotes congelados (uma nota, um arquivo com um destinatário de cartão antigo, uma pasta que ocupa dois fragmentos), um cartão v2, um blob de identidade v2 e um pacote selado para o cartão v2 de uma segunda pessoa e, para a correção de chaves da seção 8, um cartão v2 criado com as chaves novas, pacotes (engine 2 e v3) selados para as chaves novas, e as chaves novas e os DIDs esperados das identidades de teste. O SHA-256 de cada arquivo congelado é fixado, e os testes falham se algum arquivo deixar de estar fixado ou for alterado. Toda versão posterior precisa continuar abrindo todos eles.

### 11.4 Testes de alteração

Cada um destes é recusado, e nada é mantido: um pacote cortado em cada limite entre fragmentos, no meio de um fragmento, no bloco final e com um byte a menos; um byte depois do bloco final; todos os outros valores da flag de cada fragmento; um byte alterado no sal, em um slot, no compromisso, nos metadados, no tamanho, no texto cifrado e na tag de um fragmento, e no bloco final; uma suite desconhecida; tamanhos forjados; uma contagem de slots que não é uma contagem preenchida; um destinatário reconstruindo o conteúdo sob as assinaturas do signatário; um pacote com duas chaves; um slot movido para outro arquivo; uma chave X25519 de ordem baixa forjada; uma chave de destinatário alterada.

### 11.5 Testes de formato e de ida e volta

A estrutura é conferida byte por byte, com as regras de preenchimento, os slots fictícios, a equidade do embaralhamento, que duas selagens do mesmo arquivo não compartilham nada além da estrutura, e que os pacotes abrem só para o remetente e os destinatários deles.

### 11.6 Testes de vazamento

Os bytes guardados de um pacote v3 (cabeçalho, slots, compromisso, bloco final), de um cartão v2 e de um blob de identidade v2 são conferidos para que não compartilhem nenhuma sequência de 8 bytes com um segredo: para o pacote inteiro, a chave do pacote, as três subchaves criadas a partir dela, a semente do remetente e os segredos Ed25519, ML-DSA-87, ML-KEM-768 e ML-KEM-1024 criados a partir dela, e a semente e os segredos ML-KEM do destinatário; para o cartão v2, a semente e os segredos Ed25519, ML-DSA-87 e ML-KEM-1024 dela; para o blob de identidade, a semente e a chave criada a partir da senha.

### 11.7 Revisões

Cada parte do trabalho foi revisada por um revisor de IA que não tinha visto o trabalho, e todo problema encontrado nessas revisões foi corrigido ou levado ao desenvolvedor antes de o trabalho ser incorporado. Antes do lançamento, um novo revisor de IA revisou a versão inteira, com uma segunda rodada que leu por completo o código que lê e grava os arquivos v3, e mais uma revisão de IA procurou qualquer coisa que as últimas mudanças antes do lançamento tivessem quebrado. Estas são revisões internas, feitas por revisores de IA, e não uma auditoria externa: nenhuma auditoria feita por criptógrafos humanos ocorreu ainda.

### 11.8 Conferências completas

As conferências completas passaram na versão 3.0.0 no Mac, junto com os testes do Android. No Windows, os mesmos testes rodam na versão de lançamento antes de o app para Windows ser gerado.

<details class="checked">
<summary>Como isto é conferido</summary>

Os testes descritos aqui são mantidos com o código do app. Os testes que cobrem uma mudança rodam com essa mudança, e o conjunto completo roda nas plataformas listadas na seção 9.5 antes do lançamento. Os arquivos de teste congelados são fixados pelos hashes, então um arquivo alterado ou regenerado faz os testes falharem.

</details>

---

## 12. Compatibilidade com formatos antigos

**Em resumo.** Todo arquivo `.vlt2`, e toda identidade, palavra de recuperação e contato criados por uma versão anterior, continuam funcionando, sem nenhuma etapa nova. A única mudança visível: o DID e o código de contato de cada identidade mudam uma vez (seção 2.3), então os contatos precisam do novo cartão para que os arquivos mostrem o nome do remetente. Arquivos antigos nunca são alterados. Arquivos novos não abrem em versões anteriores do app, que mostram um erro (na 2.0.0, “Não foi possível concluir”) e não mudam nada; basta atualizar para a v3, assim que ela estiver disponível na loja de apps da pessoa.

### 12.1 O que continua funcionando

| O que a pessoa tem | Depois da v3 |
|---|---|
| Pacotes criados antes da v3 (engine 1 e engine 2; terminam em `.vlt2`, assim como os arquivos v3) | Abrem como antes, para sempre. Aparecem como “Remetente não exibido”, com “Este arquivo foi criado por uma versão anterior do Doughnut Forge, por isso não informa quem o enviou.”, mesmo quando vêm de um contato ou da própria pessoa. |
| Blob de identidade v1 | Desbloqueia como antes; é selado de novo como v2, ligado ao novo DID, no próximo desbloqueio, sem nenhuma etapa nova |
| 24 palavras de recuperação | Inalteradas; restaurar dá a mesma semente, o novo DID e todas as chaves |
| O DID, o cartão de contato e o código de contato da própria pessoa | Mudam uma vez, no primeiro desbloqueio na v3 (seção 2.3). Os arquivos selados para o cartão antigo continuam abrindo. Os contatos que têm o cartão antigo precisam do novo antes que os arquivos da pessoa possam mostrar o nome dela |
| Armazenamento de contatos | Abre como antes; só campos opcionais novos |
| Cartões de contato v1 | São importados como antes; os arquivos desses contatos aparecem como de remetente desconhecido até eles compartilharem um cartão v2 |
| Contatos salvos | Mantidos, e ainda é possível enviar a eles (um slot ML-KEM-768 selado para o DID antigo). Escolher um cartão v2 com um novo DID em “Atualizar cartão de contato” substitui o contato, mantendo o nome dele; compare o código de contato do cartão. |
| Configurações de impressão digital, rosto, Face ID e Touch ID | Inalteradas |

### 12.2 O que acontece ao salvar

O app nunca regrava um pacote existente. Todo pacote que ele cria a partir da v3 é um pacote v3, inclusive quando a pessoa abre um arquivo antigo e o criptografa de novo. Os arquivos antigos no disco nunca são alterados.

### 12.3 Apps mais antigos e arquivos novos

- Um app mais antigo não consegue abrir pacotes v3 nem um blob de identidade v2, e recusa um cartão v2 como versão não suportada (conferido no código da versão de produção; a conferência de compatibilidade das versões antigas não testa cartões). Nada é gravado e nada se perde.
- As quatro versões lançadas que foram conferidas, 2.0.0 (a versão de produção), 0.4.44, 0.4.42 e 0.4.41, recusam um pacote v3 e não gravam nada. (Conferido rodando o engine de cada uma no Mac com todos os pacotes v3 congelados: cada uma falha com um erro que indica o engine não suportado e não grava nada no destino nem ao lado do arquivo.) A partir desta versão, um arquivo de uma versão ainda mais nova é informado como “Criado com uma versão mais recente”.
- Um blob de identidade v2 em um app mais antigo (possível só fazendo downgrade em uma máquina de teste) falha como uma senha errada; as palavras de recuperação ainda restauram a identidade.
- A v3 chega a cada loja de apps separadamente, à medida que cada loja a disponibiliza. Até ela chegar à loja de uma pessoa, o app dessa pessoa não consegue abrir arquivos v3, como descrito acima, e nada se perde; depois de atualizar, os mesmos arquivos abrem.

<details class="checked">
<summary>Como isto é conferido</summary>

Arquivos congelados de todos os formatos anteriores que ainda são lidos (pacotes engine 1 e engine 2, blobs de identidade versão 1, palavras de recuperação, armazenamentos de contatos, arquivos de configurações e um cartão v1) são mantidos sem alteração e abertos pelos testes de toda nova versão. Arquivos criados pelo código da versão anterior também são mantidos e abertos, incluindo pastas. Testes conferem que um pacote, cartão ou identidade de uma versão mais nova é informado como “Criado com uma versão mais recente”, e que um app mais antigo lê o nome de uma identidade versão 2 e depois não consegue desbloqueá-la, como aconteceria com uma senha errada. A versão de produção, 2.0.0, e três anteriores, 0.4.44, 0.4.42 e 0.4.41, são conferidas, cada uma, para ver se recusam todos os arquivos de teste v3 congelados com um erro que indica o engine não suportado, sem gravar nada no destino nem ao lado do arquivo, e se continuam abrindo os arquivos criados pelo código atual nos formatos que conhecem.

</details>

---

## 13. Bibliotecas

**Em resumo.** O Doughnut Forge usa bibliotecas de código aberto conhecidas para cada algoritmo e não escreve as próprias cifras. A forma como elas são combinadas (seções 4 a 6) é código do próprio app.

Da lista travada de versões de bibliotecas do app para a versão 3.0.0.

| Finalidade | Biblioteca | Versão |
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
| Comparação em tempo constante | subtle | 2.6.1 |
| Fonte aleatória do sistema operacional | getrandom | 0.2.17 (o módulo de aleatoriedade do próprio app; outras bibliotecas também trazem 0.3.4 e 0.4.3 para o build) |
| Palavras de recuperação | bip39 | 2.2.2 |
| Segredos na memória | secrets (libsodium) | 1.3.0 |
| Apagar segredos da memória | zeroize | 1.9.0 |
| Compressão | zstd | 0.13.4 |
| Só para a comparação nos testes, nunca no app | libcrux-ml-kem, libcrux-ml-dsa | 0.0.11 |

<details class="checked">
<summary>Como isto é conferido</summary>

As versões acima são lidas da lista travada de bibliotecas do app, que fixa a versão exata de cada biblioteca em cada build. Um teste automatizado confere que as bibliotecas de compressão continuam nas versões que corrigem os alertas de segurança publicados sobre elas, ou acima delas. As bibliotecas pós-quânticas são conferidas com os dados de teste do NIST e com a libcrux, como descrito na seção 11.

</details>

---

## Glossário

- **AES-256-GCM.** Uma cifra amplamente usada que criptografa dados e acrescenta uma tag de 16 bytes, para que qualquer mudança nos dados criptografados faça com que eles não abram. “256” é o tamanho da chave em bits.
- **Argon2id.** Uma função de reforço de senhas que faz cada tentativa de senha custar uma quantidade fixa de tempo e de memória.
- **Assinatura.** Um valor criado com uma chave privada que qualquer pessoa com a chave pública correspondente pode conferir, mostrando que os dados assinados não mudaram desde que foram assinados.
- **BIP-39.** Um padrão publicado para escrever um segredo como uma lista de palavras.
- **Canal lateral.** Uma informação que vaza do modo como um dispositivo funciona (tempo, consumo de energia, memória), e não do que ele produz.
- **Cartão de contato.** Um pequeno arquivo (`.vltc2`) com o nome e as chaves públicas de uma pessoa, que ela compartilha para que outras pessoas possam lhe enviar arquivos.
- **Chave efêmera.** Uma chave criada nova para um único uso e depois descartada.
- **Código de contato.** 16 caracteres criados a partir do DID de uma identidade e, no caso de um cartão novo, das duas chaves de assinatura dela. Duas pessoas o comparam pessoalmente ou em uma chamada para ter certeza de que um cartão é o certo.
- **Compromisso de chave.** Um valor guardado em um arquivo que o liga a exatamente uma chave, para que um arquivo não possa ser feito para abrir de forma diferente para pessoas diferentes.
- **Dados associados (AAD).** Dados extras que não são criptografados, mas ficam ligados a uma mensagem criptografada, para que alterá-los faça a mensagem não abrir.
- **DEK, chave do pacote.** A chave aleatória que protege um arquivo. Ela é trancada separadamente para cada pessoa a quem o arquivo se destina.
- **DID.** Identificador descentralizado: o nome público de uma identidade, que cita as chaves públicas X25519 e ML-KEM-768 dela.
- **Ed25519.** Um esquema de assinatura clássico amplamente usado.
- **Hash (SHA-256, SHA-512).** Uma função que transforma qualquer entrada em um resumo curto e de tamanho fixo, como uma impressão digital; mudar qualquer byte da entrada muda o resumo por completo.
- **Híbrido.** Um método clássico e um método pós-quântico usados juntos, para que um atacante precise quebrar os dois. A seção 8 traz um limite, para identidades cujo DID de antes da v3 foi compartilhado.
- **HKDF.** Uma função padrão que transforma um segredo em várias chaves independentes, cada uma ligada ao próprio rótulo.
- **ML-DSA-87.** O esquema de assinatura pós-quântico padronizado pelo NIST no FIPS 204, no nível de força mais alto.
- **ML-KEM-768, ML-KEM-1024.** A troca de chaves pós-quântica padronizada pelo NIST no FIPS 203. 1024 é o nível de força mais alto.
- **NIST.** O Instituto Nacional de Padrões e Tecnologia dos EUA, que publica os padrões pós-quânticos usados aqui.
- **Nonce.** Um “número usado uma vez”: um valor que nunca pode se repetir com a mesma chave.
- **Palavras de recuperação.** As 24 palavras que são a semente, anotada.
- **Pós-quântico.** Projetado para resistir a ataques de futuros computadores quânticos.
- **Sal.** Um valor aleatório misturado quando uma chave é criada, para que a mesma senha ou o mesmo segredo dê uma chave diferente a cada vez.
- **Semente.** O único segredo de 32 bytes a partir do qual toda chave de uma identidade é criada.
- **Slot de chave.** A parte do cabeçalho de um arquivo que guarda a chave do arquivo, trancada para uma pessoa.
- **X25519.** Uma troca de chaves clássica amplamente usada, baseada em curvas elípticas.
- **Zstandard.** Um método de compressão, usado antes da criptografia para deixar os arquivos menores.
