/**
 * Conteúdo da landing page da Let's Club.
 * - Time e parceiros: transcritos dos posts oficiais do Instagram (materiais-letsclub/fotos).
 * - Jornada: proposta narrativa — PENDENTE validar com a equipe.
 * - Planos: CONCEITUAIS (nomes, preços e benefícios fictícios, pedidos no briefing para demonstração).
 * Fotos: provisórias (prints do Instagram, ~540 px) até chegarem os originais.
 */
import type { ImageMetadata } from 'astro';
import coachPedro from '../assets/img/coach-pedro.jpg';
import coachMaria from '../assets/img/coach-maria.jpg';
import coachCassia from '../assets/img/coach-cassia.jpg';
import b2online from '../assets/img/parceiro-b2online.jpg';
import jeitoleve from '../assets/img/parceiro-jeitoleve.jpg';
import julioborba from '../assets/img/parceiro-julioborba.jpg';
import lenkshop from '../assets/img/parceiro-lenkshop.jpg';
import liquidz from '../assets/img/parceiro-liquidz.jpg';
import saojose from '../assets/img/parceiro-saojose.jpg';
import vivafitness from '../assets/img/parceiro-vivafitness.jpg';
import eventoRio from '../assets/img/evento-rio.jpg';
import eventoBandeira from '../assets/img/evento-bandeira.jpg';
import eventoChegada from '../assets/img/evento-chegada.jpg';

export const nav = [
  { label: "A Let's", href: '#a-lets' },
  { label: 'Nosso time', href: '#time' },
  { label: 'Treinamento', href: '#treinamento' },
  { label: 'Planos', href: '#planos' },
  { label: 'Eventos', href: '#eventos' },
  { label: 'Parceiros', href: '#parceiros' },
];

export interface Coach {
  id: string;
  name: string;
  role: string;
  photo: ImageMetadata;
  photoAlt: string;
  /** Formação e registros (só o que foi informado). */
  credentials: string[];
  /** Marcos na corrida (só o que foi informado). */
  highlights: string[];
  bio: string;
  /** PENDENTE: CREF / CRN não informados. */
  registry: string;
  instagram: string;
}

export const coaches: Coach[] = [
  {
    id: 'pedro',
    name: 'Pedro',
    role: 'Treinador e fundador',
    photo: coachPedro,
    photoAlt: 'Pedro correndo de regata laranja em uma prova no Rio de Janeiro, com o Morro Dois Irmãos ao fundo',
    credentials: [
      'Profissional de Educação Física há 5 anos',
      'Treinador esportivo formado pela UFMG',
      'Especialista em corrida',
      'Especialista em alta performance para atletas pela EXOS',
    ],
    highlights: ['Maratonista 4x: Rio de Janeiro (2x), Buenos Aires e Berlim'],
    bio: 'Treinador de corrida há 3 anos, com foco em evolução consistente, segurança e performance — do corredor iniciante ao atleta que busca alto rendimento.',
    registry: '',
    instagram: '',
  },
  {
    id: 'maria',
    name: 'Maria',
    role: 'Nutricionista',
    photo: coachMaria,
    photoAlt: 'Maria correndo na orla, de top e bermuda pretos e óculos escuros',
    credentials: ['Nutricionista formada pela UFOP', 'Pós-graduada em Nutrição Esportiva pela PUC Minas'],
    highlights: ['Corredora há 2 anos', '18 meias-maratonas', 'Maratona de Berlim'],
    bio: 'Sabe o quanto a alimentação é decisiva para a performance, a recuperação e a longevidade no esporte. Une ciência e experiência para ajudar corredores a evoluírem e alcançarem seu melhor em cada passo.',
    registry: '',
    instagram: '',
  },
  {
    id: 'cassia',
    name: 'Cássia',
    role: 'Atleta',
    photo: coachCassia,
    photoAlt: 'Cássia correndo de top e short pink, com óculos espelhados',
    credentials: ['Atleta de asfalto e montanha', 'Maratonista internacional'],
    highlights: ['Começou a correr aos 40 anos', 'Embaixadora da Maratona da Europa', 'Conhecida como "Foguetinha"'],
    bio: 'Transformou uma vida sedentária em força e superação. A corrida a ensinou a respeitar processos, vencer desafios internos e acreditar no recomeço — levando-a a provas no Brasil e no exterior.',
    registry: '',
    instagram: '',
  },
];

/** PENDENTE: proposta narrativa — validar como metodologia real. */
export const journey = [
  { n: '01', title: 'Entendemos', text: 'Conhecemos você, sua rotina e seus objetivos na corrida.' },
  { n: '02', title: 'Construímos', text: 'Montamos a estratégia de treino que faz sentido para o seu momento.' },
  { n: '03', title: 'Acompanhamos', text: 'Você treina e a equipe acompanha de perto, no grupo e no Treinus.' },
  { n: '04', title: 'Evoluímos', text: 'Avaliamos a evolução e definimos juntos os próximos objetivos.' },
];

/** Modalidades marcadas no briefing. */
export const modalities = [
  'Treino presencial em grupo',
  'Planilha online (Treinus)',
  'Treino individual',
  'Preparação para provas',
  'Iniciantes',
  'Fortalecimento',
  'Nutrição',
];

export interface Plan {
  id: 'start' | 'pace' | 'performance';
  name: string;
  profile: string;
  benefits: string[];
  /** Valor ilustrativo (fictício). */
  price: string;
  featured?: boolean;
}

/** CONCEITUAIS — nomes, preços e benefícios fictícios, sujeitos à aprovação da Let's Club. */
export const plans: Plan[] = [
  {
    id: 'start',
    name: 'Start',
    profile: 'Para quem quer construir consistência e começar a evoluir na corrida.',
    benefits: ['Treinos programados', 'Orientação de treinamento', 'Acompanhamento'],
    price: '149',
  },
  {
    id: 'pace',
    name: 'Pace',
    profile: 'Para quem busca mais estrutura, acompanhamento e evolução.',
    benefits: ['Treinos individualizados', 'Acompanhamento da evolução', 'Orientação complementar'],
    price: '229',
    featured: true,
  },
  {
    id: 'performance',
    name: 'Performance',
    profile: 'Para atletas que buscam uma preparação direcionada a objetivos específicos.',
    benefits: ['Planejamento direcionado', 'Monitoramento de desempenho', 'Acompanhamento avançado'],
    price: '349',
  },
];

export interface Partner {
  id: string;
  name: string;
  logo: ImageMetadata;
  /** Benefício exatamente como no post oficial. */
  benefit: string[];
  coupon: string;
  /** PENDENTE: link oficial de cada parceiro. */
  url: string;
}

export const partners: Partner[] = [
  { id: 'b2online', name: 'B2 Online', logo: b2online, benefit: ['10% de desconto'], coupon: 'CASSIA10', url: '' },
  { id: 'jeitoleve', name: 'Jeito Leve', logo: jeitoleve, benefit: ['10% de desconto'], coupon: "LET'S10", url: '' },
  {
    id: 'julioborba',
    name: 'Júlio Borba — Centro de Treinamento e Fisioterapia',
    logo: julioborba,
    benefit: ['50% de desconto em consulta', '20% em recovery', '20% em tratamento', '10% em treinamento'],
    coupon: "LET'SCLUB",
    url: '',
  },
  { id: 'lenkshop', name: 'Lenk Shop', logo: lenkshop, benefit: ['10% de desconto'], coupon: "LET'S10", url: '' },
  { id: 'liquidz', name: 'Liquidz', logo: liquidz, benefit: ['10% de desconto'], coupon: 'CASSIASANTOS', url: '' },
  { id: 'saojose', name: 'São José Armazém', logo: saojose, benefit: ['10% de desconto'], coupon: "LET'S10", url: '' },
  { id: 'vivafitness', name: 'Viva Fitness', logo: vivafitness, benefit: ['10% de desconto'], coupon: "LET'S10", url: '' },
];

export interface EventItem {
  id: string;
  title: string;
  /** Só o que foi informado. Data e local PENDENTES. */
  meta: string;
  photo: ImageMetadata;
  alt: string;
}

export const events: EventItem[] = [
  {
    id: 'rio',
    title: 'Maratona do Rio 2026',
    meta: 'A equipe no Rio de Janeiro',
    photo: eventoRio,
    alt: "Atletas da Let's Club correndo juntos, com o Cristo Redentor e o Pão de Açúcar ao fundo",
  },
  {
    id: 'bandeira',
    title: 'Linha de chegada',
    meta: 'Medalha no peito e bandeira da Let\'s',
    photo: eventoBandeira,
    alt: "Atleta sorrindo com a medalha e a bandeira da Let's Club após uma prova",
  },
  {
    id: 'chegada',
    title: 'Cada quilômetro conta',
    meta: 'Provas no Brasil e no exterior',
    photo: eventoChegada,
    alt: 'Cássia chegando de braços abertos em uma prova em estrada de terra',
  },
];
