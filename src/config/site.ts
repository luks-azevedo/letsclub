/**
 * Dados institucionais da Let's Club — único lugar para nome, contato e SEO.
 * Fonte: briefing (nov/2026) e posts oficiais do Instagram. Campos vazios ('') não aparecem no site.
 */
export const site = {
  name: "Let's Club Assessoria",
  shortName: "Let's Club",
  tagline: 'Corrida · Fortalecimento · Nutrição',
  description: 'Assessoria esportiva com tudo o que você precisa para evoluir na corrida.',
  /** Endereço publicado (ex.: 'https://letsclub.apresenta.workers.dev'). Ativa canonical, OG absoluto e sitemap. */
  domain: 'https://letsclub.apresenta.workers.dev',
  contact: {
    /** DDI + DDD + número, só dígitos */
    whatsapp: '5531972476235',
    instagram: 'https://www.instagram.com/letsclub.assessoria/',
    instagramHandle: '@letsclub.assessoria',
    email: '',
  },
  /** PENDENTE: cidade e locais de treino não informados no briefing. */
  location: {
    city: '',
    meetingPoints: [] as string[],
  },
  /** Plataforma das planilhas (briefing). */
  trainingApp: 'Treinus',
  whatsappMessages: {
    general: "Olá! Conheci o site da Let's Club e gostaria de saber mais sobre a assessoria.",
    contact: "Olá! Gostaria de conversar com a equipe da Let's Club sobre começar a correr.",
    plan: (plan: string) => `Olá! Conheci o plano ${plan} no site e gostaria de saber mais.`,
  },
  seo: {
    title: "Let's Club Assessoria | Corrida, Treinamento e Evolução",
    description:
      "Conheça a Let's Club, assessoria esportiva de corrida, fortalecimento e nutrição, com acompanhamento profissional para cada etapa da sua jornada.",
    ogImage: '/images/og-letsclub.jpg',
    locale: 'pt_BR',
  },
} as const;
