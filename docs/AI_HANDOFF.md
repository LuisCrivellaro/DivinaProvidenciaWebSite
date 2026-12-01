# AI_HANDOFF — novo site da Comunidade Divina Providência

> Leia primeiro. Atualizado em 01/12/2026 (§0) e 29/11/2026. Fila de tarefas: `docs/FILA_DE_TAREFAS.md`. Migração de domínio e independência do site antigo: `docs/MIGRACAO_DOMINIO.md`. Pesquisa da fase 1: `docs/analise-divina-providencia/`.

## 0. Atualização de 01/12/2026
- **Carisma oficial** informado pela comunidade: "Ser Sinal da Infinita Bondade e da Infinita Misericórdia na vida das pessoas." (`site.carisma`).
- **Menu reordenado** (desktop e mobile): Comunidade ▾ · Participe ▾ · Agenda · Obras · Galeria · Contato. "Comunidade" virou submenu com **Nossa comunidade** e **Nossa história**. Em `Header.tsx`, os submenus saem da lista `dropdowns`; itens com `exact: true` só ficam ativos na própria rota.
- **Nova página `/comunidade/nossa-historia`**, com a narrativa de 1998 a 2024, a origem do nome, o carisma e o significado do logotipo. O conteúdo fica em `src/content/historia.ts`, tirado de dois documentos internos da comunidade, que **não estão no repositório**. A seção `#historia` de `/comunidade` continua lá, com a linha do tempo corrigida (1998/2005/2008/2012/2020/2025/2026) e um botão para a página. O rodapé aponta para a nova página.
- As divergências entre os documentos e o que falta validar estão em `docs/CONTENT_SOURCES.md` ("Nossa história — pontos para validação institucional").
- **Branches juntadas (01/12/2026):** o PR #4 levou esse trabalho para a `main`, e a `main` foi mesclada na `feat/deploy-vps` (PR #3). Conflitos resolvidos assim: carisma de 01/12/2026; login (`/login`, `wpAccount`, `socialLogin`) mantido; linha do tempo de `/comunidade` pelos documentos internos, com o marco de 2020 pelo Estatuto (23/09/2020, associação privada de fiéis); fotos dos dois lados.
- Verificado: ESLint, build de produção, todas as rotas do sitemap e os links internos com status 200, menus desktop e mobile no navegador. O `test-independencia.mjs` não rodou porque falta o Chromium do Playwright nesta máquina.

## 1. Estado atual
- **O site é independente do WordPress/WooCommerce antigo.** Teste com o domínio antigo bloqueado (`scripts/test-independencia.mjs`): 111 páginas × desktop e celular, 0 requisições ao site antigo, 0 problemas. Build de produção, TypeScript e ESLint limpos.
- **Tarefas concluídas em 28/11/2026:** (4) independência completa do site antigo; (5) todas as galerias públicas, inclusive as 16 antes restritas. Não há tarefa na fila.
- **Nada publicado em produção, DNS intocado, site antigo no ar.** Hospedagem escolhida: **servidor com disco (VPS)**. Arquivos e passo a passo prontos em `deploy/` e `docs/DEPLOY.md`; uma instalação do zero (clone do GitHub + acervo em `.tar`) passou no teste de independência. Contratar o servidor, deploy e troca de domínio dependem do usuário.
- A `main` tem os PRs #1 e #2. Branch atual: **`feat/deploy-vps`** (PR #3), com: revisão dos arquivos de deploy; página Comunidade conforme o Estatuto Canônico; foto do hero escolhida pelo usuário em 29/11/2026 (25º Acampamento Sênior, DLS0930, em versão mestre de 2160 px); fotos nos acampamentos Mirim, Juvenil e FAC; ajustes da home (carisma, cartões, miniaturas nítidas). Não mexer direto na `main`.
- **Pedidos do usuário em 29/11/2026 (concluídos, fila vazia):** (1) **tela `/login` restaurada** como era antes da independência (`LoginForm`, `SocialLogin`, `wpAccount` em `content/site.ts`); o ícone da pessoinha abre `/login` e o menu do celular tem "Minha conta" e "Minhas inscrições". Ela envia usuário e senha ao `wp-login.php` do WordPress antigo, **então para de funcionar quando o domínio virar** (escolha consciente do usuário; ver Pendências). (2) Foto do "Quem somos" (DLS5605) nítida: mestre `-hd` + `sizes` que conta o recorte 3:2 → arco 4:5. (3) `/vida-de-oracao`: Adoração Perpétua com o Santíssimo exposto (`santissimoExposto`, DLS5331-hd) e Cerco de Jericó com a Queda das Muralhas de 2024 (`cercoMuralhas`, 7dia-86-hd); `capela` e `cercoPalco` continuam nos cartões da agenda. (4) `VideoFacade` usa a capa `maxresdefault` (1280 × 720) do YouTube, com volta para `hqdefault` se faltar — vale para todos os vídeos. As masters `-hd` novas estão no git (`git add -f`).
- **Estatuto Canônico** (PDF digitalizado enviado pelo usuário em 28/11/2026; não está no repositório): fonte oficial para fundação (jan/1998), associação (jan/2008), natureza jurídica, membros e organização. Ver `docs/FILA_DE_TAREFAS.md` §7 para as divergências ainda abertas (carisma, "2005" na home, endereço da sede).

## 2. Como retomar
```bash
git fetch origin && git checkout -b feat/sua-tarefa origin/main
```
```bash
npm install
```
```bash
node scripts/migrate-media.mjs
```
```bash
npm run dev
```
- `migrate-media` recria o acervo de fotos (`public/media`, ~880 MB, fora do git) a partir do WordPress antigo — **só funciona enquanto ele estiver no ar**. Se ele já tiver sido desligado, use a cópia de backup do acervo (ver `MIGRACAO_DOMINIO.md` §4).
- Node 20+. Na máquina Windows do usuário a porta 3000 pode estar ocupada por outro projeto (LunaFinanceWeb); o dev sobe em 3001.
- **Turbopack no Windows:** às vezes não percebe mudanças no `globals.css` (feitas por script ou depois de um `next build`) nem nos redirecionamentos. Se algo não atualizar, reinicie o `npm run dev`.
- **Next 16 tem mudanças**: leia `node_modules/next/dist/docs/` antes de mexer em APIs (ver `AGENTS.md`). Já pegaram: `cacheComponents` ligado (`"use cache"` + `cacheLife`; nada de `new Date()` fora de cache), rotas `[slug]` precisam de `loading.tsx`, `priority` do `<Image>` virou `preload`, `params` é Promise, tipos de rota gerados (`npx next typegen` depois de criar/remover rotas).

## 3. Arquitetura
- Next.js 16.4 (App Router, Cache Components, Partial Prefetching) · React 19.3 · TypeScript · Tailwind 4 (tokens em `@theme` no `globals.css`) · `lucide-react`. Dev: `playwright-core` (teste de independência).
- Conteúdo em `src/content/`: `site.ts` (contatos, endereço, fotos escolhidas, linha do tempo), `programs.ts`, `events.ts`, `inscricoes.ts` (inscrições abertas — migradas dos produtos do WooCommerce), `divina-brasa.ts` (festival), `videos.ts`, `galleries.json` (58 galerias, 7.081 fotos, todas públicas).
- `src/lib/`: `media.ts` (`mediaUrl()` → `/media/…webp` ou `NEXT_PUBLIC_MEDIA_BASE_URL`), `redirects.ts` (301 das URLs antigas, usado no `next.config.ts`), `dates.ts`, `today.ts`, `galleries.ts`.
- `deploy/`: serviço systemd, Caddyfile (HTTPS), `atualizar.sh`; `Dockerfile` + `docker-compose.yml` como alternativa.
- `scripts/`: `migrate-media.mjs` (acervo), `test-independencia.mjs` (Playwright, domínio antigo bloqueado), `audit-links.mjs`, `perf.mjs`.

## 4. Identidade visual
Ver `docs/DESIGN_SYSTEM.md`. **"Ouro vivo" (28/11/2026):** dourado principal `#D9A441` (próximo do ouro da logo), superfícies douradas com brilho (`--gold-sheen`), texto café sobre o dourado; `.keep-dark` devolve o café onde ele sombreia fotos. Logo do rodapé em versão âmbar (`public/brand/logo-rodape-ambar.png`). Sistema de movimento: `RevealObserver`, `Decor.tsx`, `Motion.tsx`.

## 5. Páginas
Início · Comunidade · **Nossa história** (`/comunidade/nossa-historia`) · Agenda (+26 eventos) · Acampamentos (+5) · Retiros (+4) · Grupos de oração · Vida de oração · Obras e projetos · Casa Terapêutica · Galeria (+58) · Vídeos · **Loja e inscrições** · **Inscrições** (`/inscricoes/[slug]`, 2) · **Minhas inscrições** · **Festival Divina Brasa** · Contato · Privacidade · 404 · sitemap/robots/opengraph-image. Mapa em `docs/SITEMAP.md`.

## 6. Funcionalidades
Menus desktop/mobile · agenda com próximos/passados · contagem regressiva e linha do tempo dos próximos encontros · **inscrição com ficha validada (CPF, celular, consentimento) enviada pelo WhatsApp da secretaria** · acompanhamento de inscrição pelo WhatsApp · galeria com filtros, paginação e lightbox (`?foto=N`) · tira de fotos com visualizador · vídeos sob demanda · contato via WhatsApp por setor · mapa · SEO, JSON-LD, Open Graph · redirecionamentos 301 de todas as URLs antigas.

## 7. Testes (28/11/2026)
- `node scripts/test-independencia.mjs http://localhost:3002` contra `next start`: 111 rotas × 2 viewports, requisições ao site antigo bloqueadas → **0 requisições, 0 problemas** (resultado em `scripts/test-independencia-resultado.json`).
- Redirecionamentos: todas as URLs dos sitemaps antigos testadas com `curl -L` (destinos na tabela de `MIGRACAO_DOMINIO.md` §6).
- Fluxo de inscrição testado no navegador: validação, máscaras, CPF, mensagem do WhatsApp (sem enviar).
- `npx tsc --noEmit`, `npx eslint src`, `npx next build`: limpos.

## 8. Decisões
1. **Sem checkout próprio:** a inscrição é enviada pelo WhatsApp e a secretaria confirma e orienta o pagamento. Pagamento online exige provedor e credenciais — não criado nem simulado.
2. **Sem contas de usuário** (não há servidor/banco): `/minhas-inscricoes` faz o acompanhamento pela secretaria.
3. **Todas as galerias públicas** (pedido do usuário). Canal de remoção de fotos em `/privacidade`.
4. **Acervo fora do git:** só as 98 imagens essenciais e as capas versionadas; o acervo completo vai no deploy ou num storage.
5. Formulários sem servidor; nada é guardado pelo site. Analytics/pixels desligados até haver consentimento.
6. Skills externas citadas no prompt (impeccable, taste-skill, emilkowalski/skills) não foram instaladas: instalar exige baixar e executar código de terceiros e mudar a configuração do Claude; as regras foram aplicadas a partir das skills já instaladas (frontend-design, ui-ux-pro-max, web-design-guidelines, humanizer-pt-br, webapp-testing).

## 9. Pendências
- **Decisões do usuário (28/11/2026):** carisma: manter a redação atual, não a do Estatuto (decidido); endereço da sede (Estatuto: Pedra Preta; site: Rondonópolis); foto do Retiro das Mulheres (sem galeria no acervo); a foto do hero (DLS0930) só existe em 1080 px; o arquivo original maior está com o fotógrafo.
Ver `MIGRACAO_DOMINIO.md` §7: pagamento online · hospedagem/storage do acervo e autorização de deploy/DNS · exportar pedidos do WooCommerce antes de desligar · confirmar direito de imagem das galerias de menores · validações de conteúdo antigas (carisma oficial, ano de fundação, endereço exato, horários dos grupos e da adoração, coordenação, política de privacidade oficial — lista em `docs/analise-divina-providencia/10_FONTES_E_PENDENCIAS.md`).

- **Login ligado ao WordPress (29/11/2026):** antes de virar o domínio, decidir entre um sistema de contas próprio (servidor + banco + e-mail de recuperação) ou voltar o ícone da pessoinha para `/minhas-inscricoes` e redirecionar `/login` de novo (`src/lib/redirects.ts`).

## 10. Próxima tarefa sugerida
1. Usuário contratar a VPS e dar acesso; seguir `docs/DEPLOY.md` em homologação (`deploy/Caddyfile.homologacao`) e rodar o teste de independência contra ela.
2. Escolher o provedor de pagamento online e integrar às páginas `/inscricoes/[slug]`.
3. Reunião de validação de conteúdo com a comunidade.
