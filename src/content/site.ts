/**
 * Dados institucionais da Comunidade Divina Providência.
 * Cada informação tem origem registrada em docs/CONTENT_SOURCES.md.
 * Não acrescente fatos, nomes ou horários sem fonte verificável.
 */

export const site = {
  name: "Comunidade Divina Providência",
  shortName: "Divina Providência",
  legalName: "Associação Divina Providência",
  city: "Rondonópolis",
  state: "MT",
  motto: "Sua família, nossa missão!",
  // Redação oficial informada pela comunidade (01/12/2026). Substitui a escolhida em 28/11/2026.
  // O Estatuto Canônico (art. 3º) usa outra ("…na vida e na história dos homens do nosso tempo").
  carisma: "Ser Sinal da Infinita Bondade e da Infinita Misericórdia na vida das pessoas.",
  diocese: "Diocese de Rondonópolis-Guiratinga",
  url: "https://adivinaprovidencia.com.br",
  description:
    "Comunidade católica de fiéis leigos em Rondonópolis (MT), fundada em 1998. Acampamentos, retiros, grupos de oração, adoração perpétua e a Comunidade Terapêutica Divina Providência.",
} as const;

export const address = {
  street: "Rua Padre Anchieta, s/n",
  district: "Vila Goulart",
  city: "Rondonópolis",
  state: "MT",
  postalCode: "78745-400",
  mapsQuery: "Comunidade Divina Providência - Sede, Rondonópolis MT",
};

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address.mapsQuery)}`;
export const mapsEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(address.mapsQuery)}&t=m&z=15&output=embed&iwloc=near`;

export type Contact = {
  id: "evangelizacao" | "terapeutica" | "secretaria";
  label: string;
  description: string;
  whatsapp?: string; // formato internacional, só dígitos
  phone?: string;
  email?: string;
};

export const contacts: Contact[] = [
  {
    id: "evangelizacao",
    label: "Secretaria de Evangelização",
    description: "Acampamentos, retiros, grupos de oração, eventos e inscrições.",
    whatsapp: "5566999082128",
  },
  {
    id: "terapeutica",
    label: "Secretaria da Casa Terapêutica",
    description: "Comunidade Terapêutica Divina Providência: acolhimento e informações para famílias.",
    whatsapp: "5566996655565",
    email: "cterapeutica@adivinaprovidencia.com.br",
  },
  {
    id: "secretaria",
    label: "Secretaria geral",
    description: "Assuntos institucionais e da Associação.",
    phone: "6634217662",
    email: "secretaria@adivinaprovidencia.com.br",
  },
];

export const social = [
  { id: "instagram", label: "Instagram", handle: "@adivinaprovidencia", href: "https://www.instagram.com/adivinaprovidencia/" },
  { id: "youtube", label: "YouTube", handle: "Comunidade Divina Providência", href: "https://www.youtube.com/@ComunidadeDivinaProvid%C3%AAncia" },
  { id: "facebook", label: "Facebook", handle: "Divina Providência", href: "https://www.facebook.com/adivinaprovidencia" },
] as const;

export function whatsappLink(number: string, text?: string) {
  const q = text ? `?text=${encodeURIComponent(text)}` : "";
  return `https://wa.me/${number}${q}`;
}

export function formatPhone(digits: string) {
  const d = digits.replace(/\D/g, "").replace(/^55/, "");
  if (d.length === 11) return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  if (d.length === 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return digits;
}

/**
 * Login da tela /login (restaurado a pedido do usuário em 29/11/2026). O formulário envia usuário e senha
 * direto ao wp-login.php do WordPress antigo, que autentica e abre "Minha conta" — este site não guarda nada.
 * ATENÇÃO: só funciona enquanto o WordPress estiver no ar em adivinaprovidencia.com.br. Quando o domínio
 * passar para o site novo, esse endereço deixa de existir e o login precisa de um sistema de contas próprio.
 */
const WORDPRESS_SITE = "https://adivinaprovidencia.com.br";
export const wpAccount = {
  account: `${WORDPRESS_SITE}/minha-conta/`,
  login: `${WORDPRESS_SITE}/wp-login.php`,
  lostPassword: `${WORDPRESS_SITE}/minha-conta/lost-password/`,
};

/**
 * Entrar com Google/Facebook. Depende do plugin gratuito Nextend Social Login no WordPress,
 * que AINDA NÃO está instalado (verificado em 27/11/2026). Enquanto `enabled` for false, os botões
 * aparecem desativados com "em breve" — nunca simulam um login.
 */
export const socialLogin = {
  enabled: false,
  providers: [
    { id: "google", label: "Google" },
    { id: "facebook", label: "Facebook" },
  ],
  href: (provider: string) => `${WORDPRESS_SITE}/wp-login.php?loginSocial=${provider}&redirect=${encodeURIComponent(wpAccount.account)}`,
} as const;

/**
 * Linha do tempo resumida de /comunidade — somente marcos com fonte (ver docs/CONTENT_SOURCES.md).
 * 1998–2012: documentos internos da comunidade (história e roteiro do vídeo institucional, recebidos em 01/12/2026).
 * 2020: Estatuto Canônico (data de aprovação, 23/09/2020). A narrativa completa está em
 * /comunidade/nossa-historia (src/content/historia.ts).
 */
export const timeline = [
  { year: "1998", title: "O início", text: "Jovens famílias e pessoas ainda solteiras começam a se reunir nas casas para louvar a Deus. O grupo cresce e segue para a Capela Nossa Senhora Aparecida, na Vila Birigui." },
  { year: "2005", title: "O primeiro acampamento", text: "Depois de dois anos de espera, em obediência à Igreja, acontece o primeiro Acampamento Sênior de Rondonópolis." },
  { year: "2008", title: "Comunidade e Associação", text: "O grupo assume um compromisso maior com Deus e com a Igreja, e nasce a Associação Divina Providência para cuidar da parte administrativa e financeira." },
  { year: "2012", title: "Comunidade Terapêutica", text: "Em 14 de fevereiro, missa de ação de graças pela Comunidade Terapêutica, erguida com doações, a Festa das Nações e outras ações beneficentes." },
  { year: "2020", title: "Estatuto Canônico", text: "Em 23 de setembro, Dom Juventino Kestering aprova o Estatuto Canônico. A Divina Providência passa a ser uma associação privada de fiéis da Diocese de Rondonópolis-Guiratinga." },
  { year: "2025", title: "Adoração Perpétua", text: "Começa a adoração perpétua ao Santíssimo Sacramento, que completou um ano em 2026." },
  { year: "2026", title: "Casa da Saúde São Padre Pio", text: "A comunidade inaugura a Casa da Saúde São Padre Pio, em Rondonópolis." },
] as const;

/** Fotos oficiais escolhidas a dedo (adultos; nenhuma criança em destaque). Caminho do acervo migrado (src/lib/media.ts). */
export const photos = {
  // Hero da home (29/11/2026, escolha do usuário, nº 12 da prancha de 20): 25º Acampamento Sênior. O original só tem
  // 1080 × 719 px; "-hd" é uma versão mestre de 2160 px feita a partir do JPEG original (Lanczos + nitidez, WebP q90),
  // sem a recompressão q80 do acervo. "hero" (mesma foto, versão do acervo) continua na página do Acampamento Sênior.
  heroHome: { src: "2026/07/DLS0930-hd.jpg", alt: "Participantes do 25º Acampamento Sênior, de camisetas brancas com o rosto de Cristo, diante do palco iluminado e dos estandartes" },
  hero: { src: "2026/07/DLS0930.jpg", alt: "Participantes do 25º Acampamento Sênior, de camisetas brancas com o rosto de Cristo, diante do palco iluminado e dos estandartes" },
  // "-hd": mestre de 2160 px a partir do JPEG original de 1080 × 720 (Lanczos + nitidez leve, WebP q90), sem a recompressão q80 do acervo.
  missaCompromisso: { src: "2024/10/DLS5605-hd.jpg", alt: "O bispo celebra a Missa do Compromisso no altar da sede, com o logotipo da Divina Providência ao fundo" },
  missaBispo: { src: "2024/10/DLS5565.jpg", alt: "Celebrante no altar durante a Missa do Compromisso de 2024" },
  cercoAltar: { src: "2024/08/cerco-jerico-divina-providencia-7dia-23.jpg", alt: "Missa no último dia do Cerco de Jericó 2024, com incenso e ministros ao redor do altar" },
  // Cerco de Jericó em /vida-de-oracao (29/11/2026, pedido do usuário: a essência do evento). Queda das Muralhas, 7º dia de 2024. Mestre "-hd" de 1440 px a partir do JPEG original de 720 × 1080.
  cercoMuralhas: { src: "2024/08/cerco-jerico-divina-providencia-7dia-86-hd.jpg", alt: "Queda das Muralhas no último dia do Cerco de Jericó 2024: com marretas, servos derrubam o muro de pedras no palco, entre fumaça e luzes, diante das flores" },
  cercoPalco: { src: "2025/08/DLS0522.jpg", alt: "Pregação no palco do Cerco de Jericó 2025 diante de uma multidão" },
  // Adoração Perpétua em /vida-de-oracao (29/11/2026, pedido do usuário: o Santíssimo exposto). Mestre "-hd" de 1620 px a partir do JPEG original de 1080 × 1623.
  santissimoExposto: { src: "2026/09/DLS5331-hd.jpg", alt: "O Santíssimo Sacramento exposto no ostensório sobre o altar da capela, com o sacerdote ajoelhado e os fiéis em adoração" },
  capela: { src: "2026/09/DLS5211.jpg", alt: "Capela iluminada à noite, com a cruz no alto, na missa de um ano da Adoração Perpétua" },
  homensDeFe: { src: "2026/04/Retiro-Homens-de-Fe-47.jpg", alt: "Homem em oração com as mãos erguidas durante o I Retiro Homens de Fé" },
  homensDeFeAbraco: { src: "2026/04/Retiro-Homens-de-Fe-5.jpg", alt: "Dois participantes se abraçam sorrindo durante o I Retiro Homens de Fé" },
  retiroLouvor: { src: "2026/04/Retiro-Homens-de-Fe-14.jpg", alt: "Participantes do I Retiro Homens de Fé louvam de mãos erguidas no salão da sede" },
  adoracaoAltar: { src: "2026/09/DLS5301.jpg", alt: "Sacerdote no altar da capela, diante do crucifixo, na missa de um ano da Adoração Perpétua" },
  jovensPregacao: { src: "2025/10/DLS1887.jpg", alt: "Jovens sentados acompanham uma pregação durante o Divina Jovem 2025" },
  festaNacoes: { src: "2025/06/festa-nacoes-2025-51.jpg", alt: "Cruz branca e flores na entrada da Festa das Nações 2025" },
  festaNacoes24: { src: "2024/06/FestadasNacoes335.jpg", alt: "Participantes com a bandeira do Rio Grande do Sul na Festa das Nações 2024" },
  sede: { src: "2024/09/DLS7863.jpg", alt: "Salão com arco de balões na entrada, no fim da tarde, durante o 23º Acampamento Sênior" },
  louvor: { src: "2025/07/DLS8666.jpg", alt: "Participantes cantam de mãos dadas na chegada do 24º Acampamento Sênior" },
  chegadaSenior: { src: "2025/07/DLS8537.jpg", alt: "Grande grupo reunido na chegada do 24º Acampamento Sênior" },
  divinaJovem: { src: "2025/10/DLS1153.jpg", alt: "Multidão à noite diante do palco do Divina Jovem 2025" },
  divinaJovemShow: { src: "2025/10/DLS3110.jpg", alt: "Show no palco do Divina Jovem 2025 com o público de braços erguidos" },
  cincoLinguagens: { src: "2026/04/5-linguagens-2026-65.jpg", alt: "Casais em oração durante o Curso 5 Linguagens do Amor 2026" },
  divinaBrasa: { src: "2026/04/divina-brasa-rondonopolis-52-1.jpg", alt: "Equipe reunida no Festival Divina Brasa 2026" },
  mirimFesta: { src: "2026/05/18-Acampamento-Mirim-168.jpg", alt: "Crianças de camiseta branca comemoram de braços erguidos no 18º Acampamento Mirim" },
  juvenilBaloes: { src: "2026/02/DLS0689.jpg", alt: "Jovens de camiseta azul louvam de braços erguidos sob uma chuva de balões brancos no 17º Acampamento Juvenil" },
  facDanca: { src: "2026/09/20-fac-divina-providencia-27.jpg", alt: "Adolescentes de camiseta verde dançam à noite no 20º Acampamento FAC" },
  jovensOracao: { src: "2025/10/DLS2465.jpg", alt: "Jovem reza de mãos juntas e olhos fechados, entre outros jovens em oração, no Divina Jovem 2025" },
  acampamentoLouvor: { src: "2026/07/DLS0866.jpg", alt: "Acampantes do 25º Acampamento Sênior, de camisetas brancas, louvam de braços erguidos diante dos estandartes, à noite" },
  seniorRoda: { src: "2026/07/DLS0741.jpg", alt: "Acampantes do 25º Acampamento Sênior em roda, de mãos dadas" },
  // Página Nossa história: fotos reais do acervo, sempre com o ano e o evento em que foram feitas (não ilustram o ano do marco).
  historiaCerco2022: { src: "2022/08/cerco-jerico-da-comunidade-divina-providencia-264.jpg", alt: "Multidão de mãos dadas e erguidas em oração ao ar livre, diante de um crucifixo, no Cerco de Jericó de 2022" },
  historiaSenior2022: { src: "2022/08/DLS4447.jpg", alt: "Participantes de camiseta azul cantam de braços erguidos na chegada do 21º Acampamento Sênior, em 2022" },
  historiaFestaNacoes2022: { src: "2022/07/Festa-Nacoes-0059.jpg", alt: "Letreiro iluminado da Festa das Nações no arco de entrada da festa, à noite, em 2022" },
  historiaDivinaJovem2024: { src: "2024/05/divina-jovem-00041.jpg", alt: "Cantores no palco diante de uma multidão de jovens, à noite, no Divina Jovem 2024" },
} as const;

export type PhotoKey = keyof typeof photos;
