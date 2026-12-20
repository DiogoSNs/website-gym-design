/**
 * Fonte única de verdade da AJR Compact Gym.
 * Todo dado de negócio e todo texto da página vivem aqui; componentes só leem.
 * Para reutilizar o projeto como matriz, troque este arquivo, os tokens e as mídias.
 */

export const brand = {
  name: 'AJR Compact Gym',
  legalName: 'AJR GYM LTDA',
  monument: 'AJR Compact Gym',
  logo: { src: '/media/logo-ajr.svg' },
} as const

export const founder = {
  name: 'Airton Godoy Junior',
  nickname: 'Juninho',
  role: 'Fundador',
} as const

export const address = {
  street: 'Rua Osório Ribas de Paula',
  number: '1066',
  unit: 'Sala 02',
  district: 'Centro',
  city: 'Apucarana',
  state: 'PR',
} as const

export const hours = [
  { days: 'Seg–Sex', open: '06:00', close: '22:00' },
  { days: 'Sáb', open: '10:00', close: '13:00' },
] as const

export const closedNote = 'Domingo fechado'

export const contact = {
  whatsapp: {
    number: '5543996246001',
    display: '(43) 99624-6001',
    message:
      'Olá! Gostaria de agendar uma aula experimental na AJR Compact Gym. Qual o melhor horário disponível?',
  },
  instagram: {
    handle: 'ajrcompactgym',
    url: 'https://www.instagram.com/ajrcompactgym/',
  },
} as const

export const nav = [
  { label: 'Método', href: '#metodo' },
  { label: 'O Espaço', href: '#espaco' },
  { label: 'Estrutura', href: '#estrutura' },
  { label: 'Planos', href: '#planos' },
] as const

export const antiManifesto = [
  { not: 'Revezar aparelho', ajr: 'Equipamento livre no seu horário' },
  { not: 'Implorar atenção do instrutor', ajr: 'Personal acompanhando cada série' },
  { not: 'Academia lotada', ajr: 'No máximo 7 alunos por horário' },
  { not: 'Fichinhas de treino', ajr: 'Treino planejado para você' },
] as const

export const values = ['Confiança', 'Respeito', 'Ética', 'Profissionalismo'] as const

export const steps = [
  {
    title: 'Mensagem no WhatsApp',
    text: 'Você chama, a gente responde e encontra um horário para a sua aula experimental.',
  },
  {
    title: 'Aula experimental com hora marcada',
    text: 'Você conhece o espaço, a equipe e o método treinando, não só olhando.',
  },
  {
    title: 'Escolha mensal ou trimestral',
    text: 'Sem plano anual. Você escolhe o período que faz sentido para a sua rotina.',
  },
  {
    title: 'Seu horário fixo reservado',
    text: 'O horário passa a ser seu, com no máximo 7 alunos treinando junto.',
  },
] as const

export const plans = [
  {
    name: 'Mensal',
    text: 'Para começar e seguir no seu ritmo, renovando mês a mês.',
    message: 'Olá! Gostaria de saber os valores do plano Mensal da AJR Compact Gym.',
  },
  {
    name: 'Trimestral',
    text: 'Três meses de constância para consolidar a rotina de treino.',
    message: 'Olá! Gostaria de saber os valores do plano Trimestral da AJR Compact Gym.',
  },
] as const

export type MediaImage = {
  src: string
  width: number
  height: number
  alt: string
  /** object-position padrão (mobile primeiro). */
  position: string
  /** object-position a partir de `lg`, quando o enquadramento muda. */
  positionLg?: string
}

export const media = {
  hero: {
    src: '/media/hero-espaco.webp',
    width: 1024,
    height: 1024,
    alt: 'Térreo da AJR Compact Gym com o mezanino ao fundo, banco ajustável em primeiro plano e luz natural sobre o piso',
    position: '62% 55%',
    positionLg: '50% 40%',
  },
  bancos: {
    src: '/media/estrutura-bancos.webp',
    width: 1440,
    height: 1800,
    alt: 'Bancos ajustáveis em primeiro plano, racks de halteres e espelhos no térreo',
    position: '50% 60%',
  },
  mezanino: {
    src: '/media/estrutura-mezanino.webp',
    width: 1440,
    height: 1800,
    alt: 'Mezanino da academia com máquinas de musculação, bicicleta e piso emborrachado',
    position: '50% 72%',
  },
  piso: {
    src: '/media/estrutura-piso.webp',
    width: 1440,
    height: 1512,
    alt: 'Vista de cima do piso emborrachado com bancos e equipamentos organizados',
    position: '50% 50%',
  },
  parede: {
    src: '/media/detalhe-parede-marca.webp',
    width: 1440,
    height: 1800,
    alt: 'Parede cinza com a assinatura Airton Junior e o monograma da marca',
    position: '50% 50%',
  },
  puxadores: {
    src: '/media/detalhe-puxadores.webp',
    width: 1440,
    height: 1800,
    alt: 'Painel de grade com puxadores, cordas e acessórios organizados',
    position: '50% 45%',
  },
  fachada: {
    src: '/media/fachada-centro.webp',
    width: 1440,
    height: 1800,
    alt: 'Fachada de vidro da AJR Compact Gym no Centro de Apucarana, com o monograma e o nome AJR GYM',
    position: '35% 50%',
  },
  fundador: {
    src: '/media/fundador-airton.webp',
    width: 1024,
    height: 1024,
    alt: 'Airton Godoy Junior, o Juninho, de braços cruzados dentro da academia',
    position: '38% 30%',
  },
} as const satisfies Record<string, MediaImage>

export const tour = {
  src: '/media/tour-espaco.mp4',
  poster: '/media/tour-poster.webp',
  width: 480,
  height: 854,
  label: 'Tour em vídeo pelo espaço da AJR Compact Gym',
} as const

/** Textos de interface, por seção. */
export const copy = {
  header: {
    cta: 'Agendar aula',
    ctaShort: 'Agendar',
    menuOpen: 'Abrir menu',
    menuClose: 'Fechar menu',
    navLabel: 'Principal',
  },
  hero: {
    eyebrow: 'Apucarana · Centro',
    titleLines: ['Treino privado.', 'Sem distração.'],
    tagline: ['Hora marcada', 'Máximo 7 alunos', 'Zero fila'],
    primaryCta: 'Agendar aula experimental',
    secondaryCta: { label: 'Conhecer a estrutura', href: '#estrutura' },
    scrollCue: { label: 'Rolar', href: '#metodo' },
    stripRight: ['Planos mensal e trimestral', 'Atendimento via WhatsApp'],
  },
  metodo: {
    marker: { index: '01', label: 'O Método' },
    numeral: '07',
    numeralCaption: 'Alunos por horário · no máximo',
    title: 'O que você não vai encontrar',
    lead: 'Na AJR, cada horário é reservado e conduzido de perto. Por isso, algumas coisas comuns em academia simplesmente não acontecem aqui.',
    columnNot: 'Não vai encontrar',
    columnAjr: 'Na AJR',
    srNot: 'Você não vai encontrar:',
    srAjr: 'Na AJR:',
  },
  espaco: {
    marker: { index: '02', label: 'O Espaço' },
    titleLines: ['Reservado.', 'Em dois pavimentos.'],
    lead: 'Térreo e mezanino equipados para musculação completa, em um ambiente reservado no Centro de Apucarana. Com hora marcada, o espaço está pronto quando você chega.',
    bancosCaption: 'Térreo · Bancos ajustáveis e halteres',
    tourCaption: 'Tour pelo espaço',
    tourOpen: 'Ver tour ampliado',
    tourPlay: 'Reproduzir tour',
    tourClose: 'Fechar tour',
  },
  estrutura: {
    marker: { index: '03', label: 'Estrutura' },
    titleLines: ['Térreo', 'e mezanino.'],
    lead: 'Equipamentos de musculação, área de halteres, máquinas de cabo e esteiras, distribuídos para que ninguém precise esperar a vez.',
    mezaninoCaption: 'Mezanino · Pavimento superior',
    pisoCaption: 'Térreo · Piso emborrachado',
    paredeCaption: 'Detalhe · Parede da marca',
    puxadoresCaption: 'Detalhe · Puxadores organizados',
  },
  fundador: {
    marker: { index: '04', label: 'Quem conduz' },
    paragraphs: [
      'Na AJR, o treino é conduzido de perto. Juninho lidera o espaço ao lado de uma equipe dedicada de personal trainers, que acompanha cada aluno durante o horário.',
      'O ambiente é reservado e familiar: toda a família é bem-vinda para treinar com privacidade, segurança e foco total em resultado.',
    ],
    valuesLabel: 'Valores',
  },
  comoFunciona: {
    marker: { index: '05', label: 'Como funciona' },
    title: 'Da primeira mensagem ao seu horário fixo.',
  },
  planos: {
    title: 'Dois planos. Nenhuma amarra.',
    cta: 'Consultar valores',
    note: 'Sem plano anual · Valores informados pelo WhatsApp',
  },
  visita: {
    title: 'Venha conhecer',
    mapsCta: 'Como chegar',
  },
  footer: {
    title: 'Agende sua aula experimental.',
    text: 'Conte seu objetivo e o melhor período do dia para treinar. A gente encontra um horário para você.',
    cta: 'Agendar pelo WhatsApp',
    addressLabel: 'Endereço',
    mapsCta: 'Ver no mapa',
    hoursLabel: 'Horários',
    contactLabel: 'Contato',
    companyLabel: 'Empresa',
  },
  a11y: {
    newTab: '(abre em nova aba)',
  },
} as const
