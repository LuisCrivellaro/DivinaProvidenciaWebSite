import type { PhotoKey } from "./site";

/**
 * Nossa história (/comunidade/nossa-historia).
 *
 * Fontes (documentos internos da comunidade, recebidos em 01/12/2026, NÃO publicados no site):
 *  - Anexo 1, "História Comunidade Divina Providência" (PDF) — fonte principal, fatos até 2024.
 *  - Anexo 2, "Roteiro Vídeo Divina Providência" (DOCX) — fonte complementar, fatos até 2022.
 *
 * Onde os dois divergem, o texto usa só o que é comum aos dois ou evita o detalhe conflitante
 * (mês do 1º Acampamento Sênior, mês dos fatos de 2008, forma de aquisição do sítio, redação do carisma,
 * faixas etárias dos acampamentos). Pendências registradas em docs/CONTENT_SOURCES.md.
 * Números históricos (voluntários, profissionais, edições, valores) ficam de fora de propósito:
 * não devem parecer dados atuais.
 */

export type Marco = {
  /** Ano em destaque na linha do tempo */
  year: string;
  /** Data mais precisa, quando os documentos concordam */
  when?: string;
  title: string;
  paragraphs: string[];
  /** Destaca o carisma oficial (site.carisma) e o lema logo após os parágrafos */
  carisma?: boolean;
  photo?: { key: PhotoKey; caption: string };
};

export type Capitulo = {
  id: string;
  tone: "paper" | "sand";
  lead: string;
  accent: string;
  lede: string;
  photo?: { key: PhotoKey; caption: string };
  marcos: Marco[];
};

export const introHistoria =
  "Começou em 1998, com jovens famílias reunidas nas casas para louvar a Deus. Desde então, a comunidade reconhece em cada passo a mão da Divina Providência.";

export const capitulosAntes: Capitulo[] = [
  {
    id: "inicio",
    tone: "paper",
    lead: "Como tudo",
    accent: "começou.",
    lede: "Antes de ter nome, sede ou estatuto, a Divina Providência era um grupo de famílias em oração.",
    photo: { key: "historiaCerco2022", caption: "A oração que começou nas casas, hoje: Cerco de Jericó de 2022." },
    marcos: [
      {
        year: "1998",
        title: "O início de tudo",
        paragraphs: [
          "Em 1998, um grupo de jovens famílias e de pessoas ainda solteiras começou a se reunir uma vez por semana, nas casas, para um momento de oração e louvor ao Senhor.",
          "O grupo cresceu. Das casas, os encontros passaram para uma capela menor e, com o tempo, para uma capela maior. Mais tarde, já na Capela Nossa Senhora Aparecida da Vila Birigui, da Paróquia Santa Terezinha, em Rondonópolis, o Senhor seguia juntando novos irmãos ao grupo.",
          "Foram vários anos de gestação. No coração de todos estava o mesmo propósito: resgatar famílias inteiras para o seio da Igreja Católica.",
        ],
      },
      {
        year: "2003",
        when: "Setembro de 2003",
        title: "A descoberta dos acampamentos",
        paragraphs: [
          "Por meio da Copiosa Redenção, o grupo conheceu a Irmã Zélia. Mesmo depois que ela deixou Rondonópolis, o contato continuou, até que, em 2003, veio o convite para conhecer um acampamento em Iepê, no interior de São Paulo. Segundo ela, aquela experiência iria mudar Rondonópolis.",
          "Em setembro de 2003, dois casais foram a Iepê, animados pela insistência do Padre Odeir, responsável pelo acampamento, para que não desistissem. Voltaram entusiasmados com os acampamentos como caminho de evangelização, e outras pessoas que estavam à frente do grupo também foram viver a experiência, com o desejo de trazê-la para Rondonópolis.",
          "Faltava a autorização da Igreja. Em obediência, a comunidade esperou dois anos até que Dom Juventino Kestering autorizasse o primeiro acampamento na cidade.",
        ],
      },
    ],
  },
];

/** A origem do nome, em destaque entre os capítulos. */
export const origemDoNome = {
  paragraphs: [
    "Para realizar os acampamentos era preciso um sítio, e o grupo não tinha um. Foi então que uma tia do fundador, João Paulo Lopes, decidiu vender o seu sítio. Só aceitava vendê-lo a ele, e por um preço muito menor do que valia. Sem condições de comprá-lo de outra forma, João Paulo viu ali a primeira confirmação de que tudo era providência de Deus.",
    "Pouco depois, João Paulo e Giane receberam no sítio o Padre Hércules, de Marília. Antes de ir embora, ele lhes deu de presente uma camiseta. Nela estava escrito: Divina Providência. Naquele momento tiveram a certeza de que esse seria o nome do lugar e da comunidade.",
    "João Paulo cedeu uma parte da propriedade para as obras missionárias da comunidade. Para erguer os banheiros, a capela e o barracão, ninguém tinha dinheiro, e ele chegou a hipotecar a própria casa.",
  ],
  sonho:
    "Quando criança, João Paulo andava a cavalo com o pai por aquelas terras e dizia que um dia construiria ali um hospital, para curar as pessoas. Hoje a comunidade sabe que aquele lugar se tornou isso: um grande hospital, que cura muitas almas para Deus.",
  significado: [
    { termo: "Divina", texto: "o que é sagrado: coisas e lugares de Deus." },
    { termo: "Providência", texto: "a suprema sabedoria com que Deus conduz todas as coisas." },
  ],
  fecho:
    "O nome traduz a nossa história: a sabedoria com que Deus conduziu a vida de cada um até nos reunir no mesmo amor, para vivermos em comunidade e realizarmos os seus projetos.",
};

export const capitulosDepois: Capitulo[] = [
  {
    id: "acampamentos",
    tone: "paper",
    lead: "Toda a família",
    accent: "a caminho de Deus.",
    lede: "Os acampamentos chegaram a Rondonópolis e, com eles, um compromisso cada vez maior com a Igreja.",
    photo: { key: "historiaSenior2022", caption: "Chegada do 21º Acampamento Sênior, em 2022." },
    marcos: [
      {
        year: "2005",
        title: "Os primeiros acampamentos",
        paragraphs: [
          "Em 2005 aconteceu o primeiro Acampamento Sênior de Rondonópolis, com o apoio e a presença da Comunidade Restauração, de Assis (SP). Vieram outros acampamentos, e muitas pessoas viveram neles um encontro pessoal com Deus.",
          "Com o objetivo de evangelizar a família inteira, nasceram também o Mirim, o FAC, o Juvenil e o de Casais: cada geração ganhou o seu. A convivência com a Comunidade Restauração foi decisiva para aprender a realizar cada um deles.",
        ],
      },
      {
        year: "2008",
        title: "A formação da comunidade",
        paragraphs: [
          "Em 2008, sentindo o chamado de Deus, o grupo decidiu assumir um compromisso maior com Ele e com a sua Igreja. Fez um curso de formação de comunidade com Tuffi, de Assis (SP), e criou a Associação Divina Providência, para organizar a parte administrativa e financeira.",
          "Muitas pessoas acompanharam e marcaram esses anos: o Padre Eri, primeiro diretor espiritual da comunidade; o Padre João Paulo Noli, também diretor espiritual; Tuffi; Rodrigo Ferreira, da Missão Louvor e Glória; Astromar, do Movimento Mariana Braga; e, confirmando a unidade com a Igreja, o bispo diocesano, Dom Juventino Kestering.",
          "Foi também em 2008 que nasceu a ideia da Comunidade Terapêutica. Depois de anos evangelizando em grupos de oração e acampamentos, a comunidade ouviu o chamado para ajudar os irmãos que sofrem com a dependência química e o álcool, porque, como diz São Tiago, a fé sem obras é morta. Para tornar o sonho possível, nasceram a Festa das Nações e o Bazar da Divina Providência.",
        ],
      },
    ],
  },
  {
    id: "obras",
    tone: "sand",
    lead: "A fé",
    accent: "que vira obra.",
    lede: "Do chamado de 2008 nasceram as obras sociais, sustentadas por voluntários e pela generosidade de muita gente.",
    photo: { key: "historiaFestaNacoes2022", caption: "Festa das Nações, em 2022: uma das ações que sustentam as obras." },
    marcos: [
      {
        year: "2010",
        when: "De 2010 a 2012",
        title: "Comunidade Terapêutica",
        paragraphs: [
          "Em 12 de maio de 2010 foi lançada a pedra fundamental da Comunidade Terapêutica Divina Providência. A associação tinha só parte do que a obra exigia.",
          "O restante veio da generosidade de voluntários, doadores e da sociedade de Rondonópolis, com a Festa das Nações, os bazares e outras ações beneficentes, como a rifa de um fusca.",
          "Em 14 de fevereiro de 2012, uma missa de ação de graças celebrou a Comunidade Terapêutica, que acolhe pessoas em recuperação da dependência química e alcoólica.",
        ],
      },
      {
        year: "2013",
        when: "Agosto de 2013",
        title: "Projeto Divina Saúde",
        paragraphs: [
          "Um dos sonhos que Deus colocou no coração de João Paulo Lopes era levar atendimento de saúde gratuito aos bairros mais carentes da cidade. Assim nasceu, em agosto de 2013, o Projeto Divina Saúde, que começou no bairro Padre Geraldino e depois chegou ao Padre Lothar.",
          "Médicos, dentistas, enfermeiros, farmacêuticos e outros voluntários se dispõem a atender sem cobrar nada, levando saúde e bem-estar físico, mental e social às famílias e, com isso, ajudando a restaurá-las.",
        ],
      },
      {
        year: "2014",
        when: "Dezembro de 2014 a fevereiro de 2015",
        title: "Projeto Ler é Crescer",
        paragraphs: [
          "Entre os voluntários do Divina Saúde, um casal percebeu que muitas crianças acompanhavam os atendimentos sem ter o que fazer. Dali nasceu o Ler é Crescer: o projeto foi escrito em dezembro de 2014 e começou em fevereiro de 2015.",
          "No começo, as atividades eram feitas no chão, sobre um lençol, com alguns livros. Com o tempo, outros voluntários chegaram. O projeto incentiva a leitura e a educação, ensina noções de higiene e saúde e tem muitas brincadeiras para crianças e adolescentes.",
        ],
      },
    ],
  },
  {
    id: "reconhecimento",
    tone: "paper",
    lead: "Carisma",
    accent: "e reconhecimento.",
    lede: "A comunidade definiu o seu carisma, foi reconhecida pela Igreja e seguiu sonhando com novas obras.",
    photo: { key: "missaCompromisso", caption: "Missa do Compromisso, em 2024." },
    marcos: [
      {
        year: "2018",
        when: "4 de agosto de 2018",
        title: "A definição do carisma",
        paragraphs: [
          "Em 4 de agosto de 2018, na capela do sítio da Divina Providência, junto com o Padre Sérgio, a comunidade definiu o seu carisma, a força da sua missão:",
        ],
        carisma: true,
      },
      {
        year: "2020",
        title: "Reconhecimento pela Igreja",
        paragraphs: [
          "Em julho de 2020, a comunidade recebeu a doação de uma chácara para instalar a nova sede e construir o futuro Centro da Saúde São Pio de Pietrelcina.",
          "Em setembro, Dom Juventino Kestering aprovou o Estatuto Canônico da Comunidade Divina Providência, que foi reconhecida como uma nova comunidade da Igreja Católica.",
          "Em novembro, o primeiro Leilão Virtual reuniu recursos para manter as obras sociais e para a construção do Centro da Saúde.",
        ],
      },
      {
        year: "2022",
        when: "15 de fevereiro de 2022",
        title: "Centro da Saúde São Pio de Pietrelcina",
        paragraphs: [
          "Em 15 de fevereiro de 2022 foi instalada a comissão de construção do Centro da Saúde São Pio de Pietrelcina, mais um passo na missão de servir e cuidar das famílias.",
        ],
      },
      {
        year: "2024",
        when: "19 e 20 de abril de 2024",
        title: "Divina Jovem",
        paragraphs: [
          "Nos dias 19 e 20 de abril de 2024 aconteceu o primeiro Divina Jovem, e a missão de evangelizar chegou com nova força às novas gerações.",
        ],
        photo: { key: "historiaDivinaJovem2024", caption: "Divina Jovem, em 2024." },
      },
    ],
  },
];

export const fechoHistoria = {
  paragraphs: [
    "Desde as primeiras reuniões nas casas, a missão é a mesma: evangelizar e restaurar famílias inteiras, de todas as gerações. Ela acontece nos acampamentos, nos grupos de oração e nos retiros, e também nas obras sociais, como a Comunidade Terapêutica, o Divina Saúde e o Ler é Crescer.",
    "Nada disso seria possível sem os voluntários, que doam o seu tempo e os seus dons, e sem a confiança na Divina Providência, que conduziu cada passo dessa caminhada.",
  ],
  logo: [
    {
      termo: "As alianças",
      texto:
        "Representam a fidelidade que temos para com Deus e que Ele tem para conosco: a aliança com o seu povo, pela Lei, no Antigo Testamento, e com cada pessoa, por Jesus Cristo, no Novo.",
    },
    {
      termo: "O peixe",
      texto:
        "Em grego antigo, peixe se diz ICHTHYS. Os primeiros cristãos liam a palavra como as iniciais de Iesous Christos Theou Yios Soter: Jesus Cristo, Filho de Deus, Salvador.",
    },
  ],
};
