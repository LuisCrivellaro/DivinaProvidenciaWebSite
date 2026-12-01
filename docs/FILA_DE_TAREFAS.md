# Fila de tarefas (continuidade)

> Registro das instruções enfileiradas pelo usuário. Executar na ordem, sem abandonar a tarefa em andamento.

## 1. [CONCLUÍDA em 27/11/2026] Desenvolvimento do novo site (Prompt Master V2)
Next.js 16 + Tailwind 4 na raiz do repositório. Estado e retomada: `docs/AI_HANDOFF.md`.

## 2. [CONCLUÍDA em 27/11/2026] Logo oficial + nova paleta
Aplicada após o término das páginas; tokens em `src/app/globals.css`, documentação em `docs/DESIGN_SYSTEM.md`.
- Logo oficial anexada pelo usuário preservada sem alterações em `public/brand/original/logo-oficial-anexo.webp`.
- Usar a versão com fundo transparente no site (`public/brand/logo-horizontal.png`, mesmo desenho, baixada do site oficial).
- Nova paleta (tokens globais):
  - Vinho profundo `#7B2733` (principal: botões, seções de destaque, títulos estratégicos, overlays, fundos escuros)
  - Vermelho institucional `#DA4540` (destaques, eventos/acampamentos, ícones, indicadores — não para texto pequeno sem checar contraste)
  - Dourado `#CCAF76` (detalhes, divisórias, bordas, ornamentos)
  - Marfim `#FFF8F2` (fundo principal), Carvão `#2B2024` (texto)
  - Complementares: Branco `#FFFFFF`, Vinho hover `#65202A`, Vermelho escuro `#A52C34`, Dourado claro `#E6C58C`, Creme claro `#F7F1E9`, Texto secundário `#66585D`
- Aplicação: header marfim/branco com logo original e botões vinho; hero com overlay vinho; carisma em fundo vinho; footer vinho com logo original sobre superfície clara se precisar; eventos em cards claros; formulários com foco vinho.
- Verificar WCAG 2.2 AA em todos os pares; testar desktop, tablet, mobile; atualizar DESIGN_SYSTEM.md, AI_HANDOFF.md, AUDITORIA_FINAL.md.

## 3. Regras de parada e GitHub
- Parar só quando tudo estiver concluído e testado, ou ao atingir 90% dos créditos.
- O consumo de créditos **não é consultável** neste ambiente; não estimar. Registrar a limitação.
- Ao parar: atualizar AI_HANDOFF.md, commit na branch de trabalho (`docs/analise-divina-providencia` → renomear/usar branch de feature), `git pull --rebase` só se seguro, `git push` sem `--force`, nunca na `main`, sem `.env`/credenciais.

## 4. [CONCLUÍDA em 28/11/2026] Independência completa do site antigo
Prompt "MISSÃO — INDEPENDÊNCIA COMPLETA E FINALIZAÇÃO DO SITE DA DIVINA PROVIDÊNCIA": varrer dependências de adivinaprovidencia.com.br (WordPress/WooCommerce), implementar as páginas que ainda levavam ao site antigo, migrar imagens e documentos, preparar SEO e redirecionamentos 301 (sempre do antigo para o novo), testar o site com o domínio antigo bloqueado (Playwright), documentar a migração de domínio e entregar relatório final. Não desativar o site antigo nem mexer em DNS sem autorização. Não inventar dados institucionais, horários, valores ou dados bancários.

## 5. [CONCLUÍDA em 28/11/2026] Mostrar todas as fotos das galerias restritas
O usuário pediu (print da galeria "20º Acampamento FAC" com o cartão "Fotos com crianças e adolescentes ficam no acervo oficial"): "É para aparecer todas as fotos!". As 16 galerias marcadas como restritas (Mirim, Juvenil, FAC, Teatro Vivo — 2.256 fotos) devem ser migradas e exibidas como as demais (capa, grade, lightbox, sitemap). Decisão de privacidade tomada pelo usuário.

Resultado das tarefas 4 e 5: `docs/MIGRACAO_DOMINIO.md` e `docs/AI_HANDOFF.md`.

## 7. [CONCLUÍDA em 28/11/2026] Página Comunidade conforme o Estatuto Canônico
O usuário enviou o Estatuto Canônico (PDF digitalizado, 8 páginas, aprovado por D. Juventino Kestering em 23/09/2020) e pediu para corrigir as informações da página `/comunidade` **sem mudar o front-end nem o responsivo** (só textos).
- Feito: fundação jan/1998, associação jan/2008, associação privada de fiéis (cân. 298 ss.), mística, membros comprometidos e participantes, ingresso aos 21 anos com 12 encontros em 1 ano, organização (Conselho Administrativo, diretor espiritual, núcleos, diretoria e Conselho Fiscal), linha do tempo. Layout intacto.
- **Decidido pelo usuário (28/11/2026): manter** a redação atual do carisma na faixa dourada, mesmo o Estatuto (art. 3º) dizendo "Ser um sinal da infinita bondade e misericórdia de Deus na vida e na história dos homens do nosso tempo".
- **Resolvido em 28/11/2026 (pedido do usuário):** home, rodapé e descrição do site passaram a seguir o Estatuto: fundação em 1998 (contador "anos de missão" a partir de 1998), "comunidade de fiéis leigos" e "associação privada de fiéis" no lugar de "Comunidade de Aliança reconhecida pela Igreja". O título do vídeo "Missa de 6 anos como Comunidade de Aliança" foi mantido (é o título do YouTube).
- **Atenção:** o Estatuto põe a sede no Sítio Divina Providência, BR-364 km 194, zona rural de Pedra Preta (MT). O site usa o endereço de Rondonópolis (Rua Padre Anchieta). Não alterado: confirmar com a comunidade qual endereço publicar.

## 8. [CONCLUÍDA em 28/11/2026] Foto principal (hero) da home
Trocar a foto do hero pela multidão do Cerco de Jericó 2022 ao pôr do sol (`2022/08/cerco-jerico-da-comunidade-divina-providencia-363`, 1920 px, já no acervo local). Enquadramento para desktop, tablet e celular; valorizar o céu dourado; contraste e legibilidade dos textos; imagem otimizada; preservar animações e funcionalidades; imagem salva no projeto (versionada), sem depender do site antigo. Não mexer em outras seções. Testar responsividade e validar visualmente.
- Feito: nova chave `photos.heroCerco` (a antiga `hero` continua no Acampamento Sênior); enquadramento `46% 30%` no celular/tablet e `50% 0%` no desktop; Ken Burns ancorado no alto; véu do alto quase aberto e luz dourada suave (soft-light) no céu; faixa extra só abaixo de `lg` atrás do título (contraste medido no pior ponto: título dourado ≥ 3,7:1 e branco ≥ 5,3:1; parágrafo ≥ 7:1). Peso: 54 KB (AVIF, celular) e 227 KB (AVIF, 1920 px). Foto versionada com `git add -f`. Animações (Ken Burns, deriva, brasas, entradas) preservadas.
- **Substituída em 29/11/2026 (pedido do usuário: "ache uma melhor que seja Divina Providência"):** o usuário escolheu, entre 4 finalistas do acervo (prancha em `para-gerar-4k/opcoes-foto-principal.jpg`, fora do git), a foto da comunidade reunida de braços erguidos (`2022/08/cerco-jerico-da-comunidade-divina-providencia-392`, 1920 × 819 px). Chave `photos.heroComunidade` (a `heroCerco` saiu; a foto 363 continua na galeria). Véu escuro no alto (céu noturno e tendas da prefeitura/patrocinadores ao fundo), meio aberto nos rostos, degradê da esquerda mais forte. Contraste medido no pior trecho: desktop dourado 4,4:1, branco 6,0:1, parágrafo 8,5:1; tablet 4,5 / 11,4 / 6,8; celular 11,6 / 16,5 / 6,4. Limite: a foto é panorâmica e tem só 819 px de altura, então fica um pouco menos nítida em celulares de alta densidade.
- **Nitidez (29/11/2026, pedido do usuário):** o original no WordPress também tem só 1920 × 819 px, então a melhora veio do processamento: (1) versão mestre `…-392-hd.webp` (2880 px) feita a partir do JPEG original com Lanczos e nitidez leve, WebP q92, sem passar pela recompressão q80 do acervo; (2) `sizes="max(100vw, 245vh)"`, porque a foto panorâmica precisa ser bem mais larga que a tela para cobrir a altura (antes o navegador baixava 1920 px e esticava); (3) qualidade 90 liberada em `images.qualities` (só o hero usa); (4) zooms mais sutis: parallax de 1,06 para 1,025 e Ken Burns próprio (`.ken-burns-soft`, até 1,045 em vez de 1,12). Comparação em `para-gerar-4k/antes-depois-foto-principal.jpg` (fora do git). Para ir além, só com um arquivo maior do fotógrafo ou ampliação por IA.
- **Foto final (29/11/2026):** o usuário recusou a foto da comunidade (392) e as 4 opções da 2ª prancha (o pôr do sol 270 foi testado e não aprovado). Na 3ª prancha (20 opções, `para-gerar-4k/opcoes-foto-principal-3.jpg`, fora do git) escolheu a **nº 12: DLS0930, 25º Acampamento Sênior**. Chave `photos.heroHome` → `2026/07/DLS0930-hd` (mestre de 2160 px a partir do JPEG original de 1080 × 719, Lanczos + nitidez, WebP q90). Véus refeitos; contraste no pior trecho: desktop título 5,2:1 / dourado 5,4:1 / parágrafo 11,7:1; tablet 8,4 / 7,0 / 7,8; celular 9,4 / 5,5 / 7,3. As masters 392-hd e 270-hd saíram do git. Limite: o original tem 1080 px; para ficar 100% nítida em telas grandes, pedir o arquivo original ao fotógrafo.
- **Foto do "Quem somos" mais nítida (29/11/2026, pedido do usuário):** a foto da Missa do Compromisso (DLS5605, 3:2) é recortada num arco 4:5, então aparece 1,875× mais larga que o arco; com `sizes="40vw"` o navegador baixava ~640 px e esticava para ~980. Agora: mestre `2024/10/DLS5605-hd.webp` (2160 px a partir do JPEG original de 1080 × 720, Lanczos + nitidez, WebP q90), `sizes="(min-width: 1024px) min(72vw, 1000px), 190vw"` e `quality={90}`. Comparação em `docs/screenshots-novo-site/antes-depois-quem-somos.jpg`. Limite: o original tem 1080 px.
- **Vida de oração (29/11/2026, pedido do usuário):** Adoração Perpétua com o Santíssimo exposto no ostensório (DLS5331, missa de 1 ano; mestre `-hd` de 1620 px); Cerco de Jericó com a Queda das Muralhas (Cerco 2024, 7º dia, foto 86; mestre `-hd` de 1440 px a partir do original de 720 × 1080). Capas dos vídeos do YouTube em `maxresdefault` (1280 × 720) em vez de `hqdefault` (480 × 360 com faixas pretas), com reserva automática.

Regras de execução dadas pelo usuário: trabalhar de forma contínua; ao terminar uma tarefa, iniciar a próxima da fila sem pedir autorização; commits e atualizações do AI_HANDOFF.md periódicas (o consumo de créditos não é consultável); push na branch atual, nunca na `main`.

## 6. [EM ANDAMENTO — 28/11/2026] Deploy na VPS (homologação primeiro)
Escolha do usuário entre as pendências. Branch `feat/deploy-vps`.
- **Feito:** revisão de `deploy/` contra o Next 16 (guia de self-hosting). Corrigido: `atualizar.sh` chamava `sudo` como o usuário `divina`, que não tem sudo (agora roda com sudo e executa git/npm como `divina`); o serviço systemd rodava `npm start` com `ProtectHome` (o npm grava logs na pasta pessoal) e passou a chamar o Next direto pelo Node; no Docker, o cache de imagens em `.next/cache` era do root e o usuário `node` não conseguia gravar; o Caddy ganhou `flush_interval -1` para o streaming; novo `deploy/Caddyfile.homologacao` com `X-Robots-Tag: noindex`. `DEPLOY.md` atualizado.
- **Falta (depende do usuário):** contratar a VPS (Ubuntu 22.04/24.04 ou Debian 12, 2 GB de RAM, 10 GB livres), passar IP e acesso SSH com sudo, escolher o subdomínio de homologação e criar só esse registro DNS. Não testado: os comandos Linux (systemd, Caddy) e o Docker, por falta de servidor Linux.
