export const BRAND = {
  name: 'Alessandra Ribeiro',
  role: 'Especialista em Sobrancelhas',
  tagline: 'Beleza, elegância e harmonia em cada detalhe.',
  subtitle:
    'Procedimentos personalizados para valorizar seus traços, realçar sua beleza e transformar a maneira como você se apresenta ao mundo.',
  closingStatement:
    'Alessandra Ribeiro: especialista em sobrancelhas, dedicada a valorizar a beleza individual com técnica, precisão e elegância.',
  instagramUrl: 'https://www.instagram.com/alessandraribeir0_?bqrl=cGVrdmk1eWo3eDRl',
  instagramHandle: '@alessandraribeir0_',
  googleLocationUrl: 'https://share.google/kWjqhIzfJ6xqHDbFj',
  // Configure com o número oficial com DDI e DDD (ex: '5511999999999') quando desejar direcionar para um número fixo.
  whatsappPhone: '',
};

const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

export const IMAGES = {
  hero: asset('/assets/aistudio/Retrato_elegante_com_blazer_vermelho_3dee62b3.png'),
  aboutPortrait: asset('/assets/aistudio/Retrato_elegante_com_blusa_branca_e_dourada_bea2c8cb.png'),
  bookingPortrait: asset('/assets/aistudio/Retrato_Profissional_com_Blazer_Vermelho_7590e8ac.png'),
  closeUpSmile: asset('/assets/aistudio/Retrato_sorridente_com_tatuagens_e_cabelo_brilhante_7e0a8abd.png'),
  atelierTools: asset('/src/assets/images/about_atelier_tools_1797364773136.jpg'),
  browProductsBanner: asset('/src/assets/images/brow_tools_white_banner_1797387562260.jpg'),
  designNatural: asset('/src/assets/images/proc_design_natural_1797364773326.jpg'),
  browLamination: asset('/src/assets/images/proc_brow_lamination_1797364775362.jpg'),
  microShadow: asset('/src/assets/images/proc_micro_shadow_1797364776052.jpg'),
  specialist: asset('/assets/aistudio/Retrato_Profissional_com_Blazer_Vermelho_7590e8ac.png'),
};

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  if (BRAND.whatsappPhone) {
    return `https://wa.me/${BRAND.whatsappPhone}?text=${encoded}`;
  }
  return `https://api.whatsapp.com/send?text=${encoded}`;
}

export type ProcedureCategory =
  | 'Todos'
  | 'Design & Alinhamento'
  | 'Micropigmentação'
  | 'Cuidados Faciais';

export interface Procedure {
  id: string;
  index: string;
  name: string;
  shortTitle: string;
  category: Exclude<ProcedureCategory, 'Todos'>;
  summary: string;
  description: string;
  benefits: string[];
  duration: string;
  indication: string;
  maintenance: string;
  image?: string;
  imageAlt: string;
  whatsappText: string;
}

export const PROCEDURES: Procedure[] = [
  {
    id: 'design-sobrancelhas',
    index: '01',
    name: 'Design de Sobrancelhas',
    shortTitle: 'Design Personalizado',
    category: 'Design & Alinhamento',
    summary: 'Mapeamento facial sob medida para revelar o equilíbrio natural do seu olhar.',
    description:
      'Procedimento desenvolvido para definir e valorizar o formato das sobrancelhas, respeitando a estrutura facial, o crescimento natural dos fios e as características individuais de cada cliente.',
    benefits: [
      'Mapeamento estratégico alinhado às proporções únicas do rosto',
      'Preservação da densidade natural e do caimento dos fios',
      'Acabamento limpo, simétrico e sofisticado sem perder a leveza',
    ],
    duration: '40 min',
    indication: 'Manutenção de harmonia e expressão natural',
    maintenance: 'A cada 15 a 25 dias',
    image: IMAGES.closeUpSmile,
    imageAlt: 'Alessandra Ribeiro com sobrancelhas desenhadas com precisão e naturalidade',
    whatsappText:
      'Olá, Alessandra! Gostaria de agendar um horário para o procedimento de Design de Sobrancelhas.',
  },
  {
    id: 'design-henna',
    index: '02',
    name: 'Design de Sobrancelhas com Henna',
    shortTitle: 'Design com Henna',
    category: 'Design & Alinhamento',
    summary: 'Definição elegante com preenchimento suave e acabamento sob medida.',
    description:
      'Técnica de embelezamento que une o mapeamento personalizado à aplicação estratégica de henna, proporcionando definição e preenchimento visual com tonalidade ajustada ao tom de pele e ao resultado desejado.',
    benefits: [
      'Preenchimento visual imediato de pequenas falhas com efeito delicado',
      'Colorimetria adaptada para evitar aspecto artificial ou excessivamente marcado',
      'Olhar mais expressivo e pronto para o dia a dia com praticidade',
    ],
    duration: '50 min',
    indication: 'Quem busca maior definição visual temporária',
    maintenance: 'Duração média de 5 a 10 dias na pele',
    image: IMAGES.designNatural,
    imageAlt: 'Sobrancelhas definidas com design personalizado e acabamento suave de henna',
    whatsappText:
      'Olá, Alessandra! Tenho interesse em agendar o Design de Sobrancelhas com Henna.',
  },
  {
    id: 'brow-lamination',
    index: '03',
    name: 'Brow Lamination',
    shortTitle: 'Brow Lamination',
    category: 'Design & Alinhamento',
    summary: 'Alinhamento, volume natural e estética contemporânea para fios bem direcionados.',
    description:
      'Procedimento que trabalha o alinhamento e o direcionamento dos fios, proporcionando aparência de maior volume, organização e definição. Indicado para quem deseja sobrancelhas com fios alinhados e estética moderna.',
    benefits: [
      'Sensação imediata de maior preenchimento usando apenas os fios naturais',
      'Corrige o caimento de fios rebeldes ou assimétricos',
      'Resultado macio, hidratado e com acabamento contemporâneo',
    ],
    duration: '60 min',
    indication: 'Fios desalinhados ou quem deseja volume elegante',
    maintenance: 'A cada 45 a 60 dias',
    image: IMAGES.browLamination,
    imageAlt: 'Resultado editorial de Brow Lamination com fios alinhados, saudáveis e volumosos',
    whatsappText:
      'Olá, Alessandra! Gostaria de consultar horários disponíveis para Brow Lamination.',
  },
  {
    id: 'micropigmentacao-shadow',
    index: '04',
    name: 'Micropigmentação Shadow',
    shortTitle: 'Micropigmentação Shadow',
    category: 'Micropigmentação',
    summary: 'Efeito sombreado suave, sofisticado e pensado para respeitar seus traços.',
    description:
      'Técnica de micropigmentação que proporciona preenchimento e definição com efeito sombreado delicado. A proposta é entregar resultados harmônicos, elegantes e naturais, evitando sobrancelhas excessivamente marcadas ou artificiais.',
    benefits: [
      'Transição de cor suave que reproduz a leveza de uma sombra natural',
      'Avaliação individual de fototipo, subtom e simetria antes da execução',
      'Praticidade diária com acabamento refinado e duradouro',
    ],
    duration: '2h a 2h30',
    indication: 'Preenchimento uniforme e definição de longa duração',
    maintenance: 'Retoque conforme avaliação após cicatrização',
    image: IMAGES.microShadow,
    imageAlt: 'Resultado refinado de Micropigmentação Shadow com sombreado leve e natural',
    whatsappText:
      'Olá, Alessandra! Gostaria de agendar uma avaliação para Micropigmentação Shadow.',
  },
  {
    id: 'micropigmentacao-fio-a-fio',
    index: '05',
    name: 'Micropigmentação Fio a Fio',
    shortTitle: 'Micropigmentação Fio a Fio',
    category: 'Micropigmentação',
    summary: 'Traços delicados que acompanham o sentido natural dos seus próprios fios.',
    description:
      'Técnica voltada à criação de traços precisos que simulam os fios naturais, preenchendo falhas e proporcionando maior definição sem descaracterizar a estrutura original das sobrancelhas.',
    benefits: [
      'Traços finos desenhados conforme a direção natural do crescimento',
      'Recomposição sutil de falhas mantendo total naturalidade no olhar',
      'Planejamento exclusivo para harmonia e longevidade estética',
    ],
    duration: '2h a 2h30',
    indication: 'Correção de falhas com máxima naturalidade',
    maintenance: 'Acompanhamento pós-cicatrização personalizado',
    image: IMAGES.microShadow,
    imageAlt: 'Detalhe de sobrancelhas com Micropigmentação Fio a Fio de aparência natural',
    whatsappText:
      'Olá, Alessandra! Gostaria de saber mais e agendar uma avaliação para Micropigmentação Fio a Fio.',
  },
  {
    id: 'epilacao-egipcia',
    index: '06',
    name: 'Epilação Egípcia',
    shortTitle: 'Epilação Egípcia',
    category: 'Cuidados Faciais',
    summary: 'Precisão com linha de algodão para contorno limpo e cuidado delicado com a pele.',
    description:
      'Procedimento realizado com linha, utilizado para a remoção precisa de pelos e definição da região das sobrancelhas e do rosto, proporcionando acabamento uniforme e toque suave.',
    benefits: [
      'Remove até os pelos mais finos pela raiz com precisão milimétrica',
      'Não utiliza cera quente nem químicos agressivos na região facial',
      'Ideal para peles sensíveis e para realçar o contorno do design',
    ],
    duration: '20 a 30 min',
    indication: 'Definição do contorno das sobrancelhas e face',
    maintenance: 'A cada 15 a 25 dias',
    image: IMAGES.atelierTools,
    imageAlt: 'Linha de algodão orgânico e instrumentos de precisão para Epilação Egípcia',
    whatsappText:
      'Olá, Alessandra! Gostaria de agendar um horário para Epilação Egípcia.',
  },
];

export interface ShowcaseStripItem {
  id: string;
  label: string;
  sublabel: string;
  category: ProcedureCategory;
  targetProcedureId: string;
  image: string;
  alt: string;
}

export const SHOWCASE_STRIP: ShowcaseStripItem[] = [
  {
    id: 'strip-design',
    label: 'Design & Henna',
    sublabel: 'Visagismo e proporção',
    category: 'Design & Alinhamento',
    targetProcedureId: 'design-sobrancelhas',
    image: IMAGES.closeUpSmile,
    alt: 'Alessandra Ribeiro exibindo design de sobrancelhas personalizado com naturalidade',
  },
  {
    id: 'strip-lamination',
    label: 'Brow Lamination',
    sublabel: 'Alinhamento e volume',
    category: 'Design & Alinhamento',
    targetProcedureId: 'brow-lamination',
    image: IMAGES.browLamination,
    alt: 'Sobrancelhas alinhadas com Brow Lamination',
  },
  {
    id: 'strip-micro',
    label: 'Micropigmentação',
    sublabel: 'Shadow e Fio a Fio',
    category: 'Micropigmentação',
    targetProcedureId: 'micropigmentacao-shadow',
    image: IMAGES.microShadow,
    alt: 'Micropigmentação natural com definição suave',
  },
  {
    id: 'strip-egipcia',
    label: 'Epilação Egípcia',
    sublabel: 'Precisão na linha',
    category: 'Cuidados Faciais',
    targetProcedureId: 'epilacao-egipcia',
    image: IMAGES.atelierTools,
    alt: 'Instrumentos de precisão e linha para epilação egípcia',
  },
];

export const ABOUT_PILLARS = [
  {
    number: '01',
    title: 'Análise individual e visagismo',
    description:
      'Nenhum padrão pronto é repetido. Cada atendimento começa pela leitura do formato do rosto, da estrutura dos fios e da expressão única de cada cliente.',
  },
  {
    number: '02',
    title: 'Precisão técnica e naturalidade',
    description:
      'Aperfeiçoamento constante em técnicas de embelezamento para entregar resultados equilibrados, sofisticados e livres de artificialidade.',
  },
  {
    number: '03',
    title: 'Cuidado em todas as etapas',
    description:
      'Do acolhimento inicial às orientações de manutenção, cada detalhe do atendimento é planejado para oferecer tranquilidade, segurança e excelência.',
  },
];

export const EXPERIENCE_DIFFERENTIALS = [
  {
    index: '01',
    title: 'Diagnóstico Personalizado',
    detail:
      'Avaliação criteriosa dos traços faciais, densidade e direção natural dos fios antes de definir a técnica mais indicada para você.',
  },
  {
    index: '02',
    title: 'Estética Elegante e Atemporal',
    detail:
      'Foco absoluto em harmonia facial e leveza — sobrancelhas que valorizam sua identidade sem pesar ou descaracterizar o olhar.',
  },
  {
    index: '03',
    title: 'Atendimento Exclusivo',
    detail:
      'Horário reservado com pontualidade, ambiente organizado e protocolos cuidadosos para que você se sinta segura e bem cuidada.',
  },
];

export interface BrowProductHighlight {
  number: string;
  title: string;
  description: string;
}

export const BROW_PRODUCTS_SECTION = {
  title: 'Produtos de Sobrancelhas',
  lead: 'Insumos de alta performance e cuidados selecionados para nutrir, proteger e prolongar a beleza das suas sobrancelhas.',
  intro:
    'Cada procedimento é realizado com produtos profissionais escolhidos a dedo para respeitar a sensibilidade da pele, garantir naturalidade no acabamento e manter os fios alinhados e saudáveis:',
  ctaLabel: 'Consultar produtos no WhatsApp',
  whatsappText:
    'Olá, Alessandra! Gostaria de saber mais sobre os produtos e cuidados recomendados para sobrancelhas.',
};

export const BROW_PRODUCTS: BrowProductHighlight[] = [
  {
    number: '01',
    title: 'Sérum Nutritivo e Reconstrutor',
    description:
      'Fórmulas ricas em ativos hidratantes para fortalecer a estrutura dos fios, manter o brilho natural e potencializar o resultado do design e da Brow Lamination.',
  },
  {
    number: '02',
    title: 'Hennas e Pigmentos de Alta Precisão',
    description:
      'Colorimetria personalizada com pigmentos certificados que proporcionam preenchimento suave, durabilidade equilibrada e acabamento livre de aspecto artificial.',
  },
  {
    number: '03',
    title: 'Gel Modelador, Linha Egípcia e Higienização',
    description:
      'Espuma suave de preparo, linha 100% algodão e gel fixador de toque leve para manter o desenho alinhado no dia a dia com máximo cuidado para peles sensíveis.',
  },
];

