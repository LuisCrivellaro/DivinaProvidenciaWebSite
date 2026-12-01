# Mapa do novo site

> Atualizado em 01/12/2026: 112 páginas no `sitemap.xml` (todas as galerias são públicas).

```
/                              Início
/comunidade                    Quem somos · missão · Comunidade de Aliança · carisma · história resumida (#historia) · espiritualidade · organização
/comunidade/nossa-historia     Nossa história: 1998 → 2024 em capítulos (#inicio, #o-nome, #acampamentos, #obras, #reconhecimento, #missao)
/agenda                        Calendário mês a mês (#calendario) · grandes eventos (#grandes-eventos, #cerco-de-jerico, #divina-jovem, #festa-das-nacoes, #divina-brasa) · eventos anteriores
/agenda/[slug]                 26 eventos (Retiro Desperta 2026 + calendário oficial 2027), com JSON-LD Event
/acampamentos                  Listagem
/acampamentos/[slug]           mirim · juvenil · fac · senior · casais
/retiros                       Listagem
/retiros/[slug]                desperta · homens-de-fe · mulheres · cinco-linguagens-do-amor
/grupos-de-oracao              4 grupos · quando e onde · mapa
/vida-de-oracao                Adoração perpétua (#adoracao) · Cerco de Jericó (#cerco-de-jerico) · programação confirmada
/obras-e-projetos              Comunidade Terapêutica · Casa da Saúde São Padre Pio · eventos beneficentes · projetos citados na imprensa
/casa-terapeutica              Apresentação · história · o que se sabe publicamente · como apoiar · contato
/galeria                       58 galerias com filtros ?tipo= e ?ano=
/galeria/[slug]                Grade + lightbox (?foto=N); as 58 galerias são públicas
/videos                        Vídeos do canal oficial por tema
/loja                          Inscrições abertas (content/inscricoes.ts)
/inscricoes/[slug]             Ficha de inscrição → WhatsApp da secretaria (2: Desperta retirante e servo)
/minhas-inscricoes             Confirmar, pagar, corrigir ou cancelar inscrição
/festival-divina-brasa         Festival Divina Brasa (migrado da landing antiga)
/contato                       Secretarias · formulário → WhatsApp · endereço · mapa · redes
/privacidade                   Texto provisório sobre dados e imagens
/sitemap.xml  /robots.txt  /icon.png  /apple-icon.png
```

**Menu principal (desktop, ordem definida em 01/12/2026):** Comunidade ▾ (Nossa comunidade, Nossa história) · Participe ▾ (Acampamentos, Retiros e formação, Grupos de oração, Vida de oração) · Agenda · Obras · Galeria · Contato · ícones Loja e Minha conta (→ `/login`) · botão "Fale conosco" (WhatsApp da Evangelização).
**Menu mobile:** tela cheia com 13 itens na mesma ordem (Nossa comunidade, Nossa história, os 4 de Participe, Agenda, Obras e projetos, Casa Terapêutica, Galeria, Vídeos, Loja e inscrições, Contato) + WhatsApp + Minha conta (`/login`) + Minhas inscrições + redes.
**Rodapé:** A comunidade · Participe · Acervo e serviços · Fale com a gente · endereço · redes.

## Redirecionamentos
Implementados em `src/lib/redirects.ts`. Tabela completa em `docs/MIGRACAO_DOMINIO.md` §6.
