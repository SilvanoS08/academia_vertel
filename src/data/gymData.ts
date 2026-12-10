export type ModalityCategory = 'Força' | 'Condicionamento' | 'Mobilidade';

export type DayKey = 'Seg' | 'Ter' | 'Qua' | 'Qui' | 'Sex' | 'Sáb';

export interface ModalityItem {
  id: string;
  number: string;
  category: ModalityCategory;
  title: string;
  duration: string;
  capacity: string;
  description: string;
  equipment: string;
  image: string;
  imageAlt: string;
}

export interface ClassSession {
  id: string;
  day: DayKey;
  time: string;
  duration: string;
  title: string;
  category: ModalityCategory;
  coach: string;
  studio: string;
  spotsLeft: number;
}

export interface MembershipPlan {
  id: string;
  name: string;
  kicker: string;
  monthlyPrice: number;
  annualMonthlyPrice: number;
  description: string;
  featured?: boolean;
  features: string[];
  ctaLabel: string;
}

export interface LaunchMetric {
  value: string;
  label: string;
  detail: string;
}

export interface AthleteTestimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  outcome: string;
}

export const HERO_MEDIA = {
  src: '/src/assets/images/hero_gym_clean_modern_1796863412984.jpg',
  alt: 'Ambiente clean e iluminado da academia VÉRTICE com grandes janelas de vidro, aparelhos modernos de musculação e cardio, e público diversificado treinando.',
};

export const LAUNCH_METRICS: LaunchMetric[] = [
  {
    value: '1.200 m²',
    label: 'Área de treino em Pinheiros',
    detail: 'Rua dos Pinheiros, 842 — São Paulo',
  },
  {
    value: '14 alunos',
    label: 'Limite máximo por turma',
    detail: 'Acompanhamento técnico individualizado',
  },
  {
    value: '06h – 22h',
    label: 'Grade contínua seg. a sex.',
    detail: 'Sábados das 07h30 às 14h00',
  },
  {
    value: 'R$ 0',
    label: 'Taxa de adesão no lançamento',
    detail: 'Válido para os primeiros 150 fundadores',
  },
];

export const MODALITIES: ModalityItem[] = [
  {
    id: 'forca',
    number: '01.',
    category: 'Força',
    title: 'Força & Levantamento Olímpico',
    duration: '60 min',
    capacity: 'Até 12 atletas',
    description:
      'Ciclos progressivos de agachamento, levantamento terra, supino e movimentos olímpicos com barras calibradas e correção biomecânica em tempo real.',
    equipment: '16 estações Eleiko · Plataformas de madeira maciça',
    image: '/src/assets/images/modality_strength_1796856831341.jpg',
    imageAlt: 'Atleta aplicando magnésio antes de levantamento com barra olímpica preta em estúdio de concreto.',
  },
  {
    id: 'condicionamento',
    number: '02.',
    category: 'Condicionamento',
    title: 'Condicionamento Metabólico',
    duration: '50 min',
    capacity: 'Até 14 atletas',
    description:
      'Blocos intervalados de alta eficiência combinando remo ergométrico, SkiErg, kettlebells e corrida de pista para elevar limiar anaeróbico e resistência.',
    equipment: 'Concept2 RowErg · Kettlebells competitivos · Pista de 25 m',
    image: '/src/assets/images/modality_conditioning_1796856831802.jpg',
    imageAlt: 'Turma reduzida treinando em máquinas de remo e kettlebells sob iluminação linear arquitetônica.',
  },
  {
    id: 'mobilidade',
    number: '03.',
    category: 'Mobilidade',
    title: 'Mobilidade & Recuperação Ativa',
    duration: '45 min',
    capacity: 'Até 14 atletas',
    description:
      'Sessões estruturadas de amplitude articular, controle escapular, estabilidade de core e respiração diafragmática para sustentar cargas altas sem lesões.',
    equipment: 'Sala acústica dedicada · Sauna seca pós-treino',
    image: '/src/assets/images/modality_mobility_1796856833407.jpg',
    imageAlt: 'Sala minimalista de recuperação e mobilidade com piso de madeira escura e colchonetes alinhados à luz natural.',
  },
];

export const DAYS_ORDER: { key: DayKey; label: string; fullName: string }[] = [
  { key: 'Seg', label: 'Seg', fullName: 'Segunda-feira' },
  { key: 'Ter', label: 'Ter', fullName: 'Terça-feira' },
  { key: 'Qua', label: 'Qua', fullName: 'Quarta-feira' },
  { key: 'Qui', label: 'Qui', fullName: 'Quinta-feira' },
  { key: 'Sex', label: 'Sex', fullName: 'Sexta-feira' },
  { key: 'Sáb', label: 'Sáb', fullName: 'Sábado' },
];

export const WEEKLY_SCHEDULE: ClassSession[] = [
  // Segunda
  { id: 'seg-0600', day: 'Seg', time: '06:00', duration: '60 min', title: 'Força Base — Lower Body', category: 'Força', coach: 'Rafael Mendes', studio: 'Sala Principal', spotsLeft: 3 },
  { id: 'seg-0715', day: 'Seg', time: '07:15', duration: '50 min', title: 'Engine 50 — Remo & Kettlebell', category: 'Condicionamento', coach: 'Camila Duarte', studio: 'Baia Metabólica', spotsLeft: 5 },
  { id: 'seg-1215', day: 'Seg', time: '12:15', duration: '45 min', title: 'Mobilidade & Core Expresso', category: 'Mobilidade', coach: 'Helena Costa', studio: 'Estúdio Carvalho', spotsLeft: 6 },
  { id: 'seg-1730', day: 'Seg', time: '17:30', duration: '60 min', title: 'Força Base — Lower Body', category: 'Força', coach: 'Rafael Mendes', studio: 'Sala Principal', spotsLeft: 2 },
  { id: 'seg-1845', day: 'Seg', time: '18:45', duration: '50 min', title: 'Engine 50 — Remo & Kettlebell', category: 'Condicionamento', coach: 'Lucas Ferreira', studio: 'Baia Metabólica', spotsLeft: 4 },
  { id: 'seg-2000', day: 'Seg', time: '20:00', duration: '45 min', title: 'Descompressão & Amplitude', category: 'Mobilidade', coach: 'Helena Costa', studio: 'Estúdio Carvalho', spotsLeft: 7 },

  // Terça
  { id: 'ter-0600', day: 'Ter', time: '06:00', duration: '50 min', title: 'Threshold — Pista & SkiErg', category: 'Condicionamento', coach: 'Camila Duarte', studio: 'Baia Metabólica', spotsLeft: 4 },
  { id: 'ter-0715', day: 'Ter', time: '07:15', duration: '60 min', title: 'Força Base — Upper & Push/Pull', category: 'Força', coach: 'Rafael Mendes', studio: 'Sala Principal', spotsLeft: 5 },
  { id: 'ter-1215', day: 'Ter', time: '12:15', duration: '50 min', title: 'Metabolic 45', category: 'Condicionamento', coach: 'Lucas Ferreira', studio: 'Baia Metabólica', spotsLeft: 6 },
  { id: 'ter-1730', day: 'Ter', time: '17:30', duration: '45 min', title: 'Mobilidade de Quadril & Coluna', category: 'Mobilidade', coach: 'Helena Costa', studio: 'Estúdio Carvalho', spotsLeft: 5 },
  { id: 'ter-1845', day: 'Ter', time: '18:45', duration: '60 min', title: 'Força Base — Upper & Push/Pull', category: 'Força', coach: 'Rafael Mendes', studio: 'Sala Principal', spotsLeft: 2 },
  { id: 'ter-2000', day: 'Ter', time: '20:00', duration: '50 min', title: 'Threshold — Pista & SkiErg', category: 'Condicionamento', coach: 'Lucas Ferreira', studio: 'Baia Metabólica', spotsLeft: 5 },

  // Quarta
  { id: 'qua-0600', day: 'Qua', time: '06:00', duration: '60 min', title: 'Técnica de LPO — Snatch & Clean', category: 'Força', coach: 'Thiago Alencar', studio: 'Sala Principal', spotsLeft: 4 },
  { id: 'qua-0715', day: 'Qua', time: '07:15', duration: '45 min', title: 'Mobilidade & Estabilidade', category: 'Mobilidade', coach: 'Helena Costa', studio: 'Estúdio Carvalho', spotsLeft: 8 },
  { id: 'qua-1215', day: 'Qua', time: '12:15', duration: '50 min', title: 'Engine 50 — Intervalado', category: 'Condicionamento', coach: 'Camila Duarte', studio: 'Baia Metabólica', spotsLeft: 3 },
  { id: 'qua-1730', day: 'Qua', time: '17:30', duration: '60 min', title: 'Técnica de LPO — Snatch & Clean', category: 'Força', coach: 'Thiago Alencar', studio: 'Sala Principal', spotsLeft: 3 },
  { id: 'qua-1845', day: 'Qua', time: '18:45', duration: '50 min', title: 'Engine 50 — Intervalado', category: 'Condicionamento', coach: 'Camila Duarte', studio: 'Baia Metabólica', spotsLeft: 2 },
  { id: 'qua-2000', day: 'Qua', time: '20:00', duration: '45 min', title: 'Recuperação Guiada & Respiração', category: 'Mobilidade', coach: 'Helena Costa', studio: 'Estúdio Carvalho', spotsLeft: 6 },

  // Quinta
  { id: 'qui-0600', day: 'Qui', time: '06:00', duration: '50 min', title: 'Híbrido — Força + Remo', category: 'Condicionamento', coach: 'Lucas Ferreira', studio: 'Baia Metabólica', spotsLeft: 5 },
  { id: 'qui-0715', day: 'Qui', time: '07:15', duration: '60 min', title: 'Terra & Cadeia Posterior', category: 'Força', coach: 'Rafael Mendes', studio: 'Sala Principal', spotsLeft: 4 },
  { id: 'qui-1215', day: 'Qui', time: '12:15', duration: '45 min', title: 'Mobilidade Ombros & Torácica', category: 'Mobilidade', coach: 'Helena Costa', studio: 'Estúdio Carvalho', spotsLeft: 7 },
  { id: 'qui-1730', day: 'Qui', time: '17:30', duration: '50 min', title: 'Híbrido — Força + Remo', category: 'Condicionamento', coach: 'Lucas Ferreira', studio: 'Baia Metabólica', spotsLeft: 4 },
  { id: 'qui-1845', day: 'Qui', time: '18:45', duration: '60 min', title: 'Terra & Cadeia Posterior', category: 'Força', coach: 'Rafael Mendes', studio: 'Sala Principal', spotsLeft: 1 },
  { id: 'qui-2000', day: 'Qui', time: '20:00', duration: '50 min', title: 'Condicionamento Aeróbico Z2', category: 'Condicionamento', coach: 'Camila Duarte', studio: 'Baia Metabólica', spotsLeft: 6 },

  // Sexta
  { id: 'sex-0600', day: 'Sex', time: '06:00', duration: '60 min', title: 'Full Body — Força Integrada', category: 'Força', coach: 'Thiago Alencar', studio: 'Sala Principal', spotsLeft: 4 },
  { id: 'sex-0715', day: 'Sex', time: '07:15', duration: '50 min', title: 'Team Conditioning', category: 'Condicionamento', coach: 'Camila Duarte', studio: 'Baia Metabólica', spotsLeft: 3 },
  { id: 'sex-1215', day: 'Sex', time: '12:15', duration: '60 min', title: 'Full Body — Força Integrada', category: 'Força', coach: 'Rafael Mendes', studio: 'Sala Principal', spotsLeft: 5 },
  { id: 'sex-1730', day: 'Sex', time: '17:30', duration: '50 min', title: 'Team Conditioning', category: 'Condicionamento', coach: 'Lucas Ferreira', studio: 'Baia Metabólica', spotsLeft: 4 },
  { id: 'sex-1845', day: 'Sex', time: '18:45', duration: '45 min', title: 'Flow de Mobilidade Semanal', category: 'Mobilidade', coach: 'Helena Costa', studio: 'Estúdio Carvalho', spotsLeft: 6 },

  // Sábado
  { id: 'sab-0800', day: 'Sáb', time: '08:00', duration: '60 min', title: 'Simulado Hyrox — Duplas', category: 'Condicionamento', coach: 'Camila Duarte', studio: 'Baia Metabólica', spotsLeft: 4 },
  { id: 'sab-0930', day: 'Sáb', time: '09:30', duration: '60 min', title: 'Clube de Levantamento Olímpico', category: 'Força', coach: 'Thiago Alencar', studio: 'Sala Principal', spotsLeft: 5 },
  { id: 'sab-1100', day: 'Sáb', time: '11:00', duration: '45 min', title: 'Mobilidade, Sauna & Recovery', category: 'Mobilidade', coach: 'Helena Costa', studio: 'Estúdio Carvalho', spotsLeft: 6 },
];

export const MEMBERSHIP_PLANS: MembershipPlan[] = [
  {
    id: 'essencial',
    name: 'Essencial',
    kicker: '3 acessos por semana',
    monthlyPrice: 389,
    annualMonthlyPrice: 329,
    description:
      'Para quem mantém rotina complementar e busca consistência técnica em força ou condicionamento.',
    features: [
      '3 aulas guiadas por semana em qualquer modalidade',
      'Acesso à área de treino livre fora dos horários de pico',
      'Avaliação inicial de mobilidade e composição corporal',
      'Sem taxa de adesão durante a fase de lançamento',
    ],
    ctaLabel: 'Testar antes de assinar',
  },
  {
    id: 'performance',
    name: 'Performance',
    kicker: 'Acesso ilimitado · Mais escolhido',
    monthlyPrice: 529,
    annualMonthlyPrice: 449,
    featured: true,
    description:
      'Ciclo completo com liberdade total de agenda, acompanhamento trimestral e acesso irrestrito à área de recuperação.',
    features: [
      'Aulas ilimitadas de Força, Condicionamento e Mobilidade',
      'Treino livre diário em todas as 16 estações olímpicas',
      'Reavaliação biomecânica e revisão de cargas a cada 90 dias',
      'Acesso completo a vestiários premium e sauna seca',
      '2 convites mensais para treinar com acompanhante',
    ],
    ctaLabel: 'Agendar experimental neste plano',
  },
  {
    id: 'fundador',
    name: 'Fundador',
    kicker: 'Lote limitado · 150 vagas',
    monthlyPrice: 690,
    annualMonthlyPrice: 589,
    description:
      'Condição vitalícia de lançamento com 2 sessões individuais mensais com treinador sênior e prioridade de reserva.',
    features: [
      'Tudo do plano Performance incluso sem restrições',
      '2 sessões individuais de 60 min/mês com coach sênior',
      'Janela antecipada de 14 dias para reserva de turmas',
      'Armário privativo e serviço de lavanderia esportiva',
      'Valor congelado por 24 meses a partir da inauguração',
    ],
    ctaLabel: 'Garantir aula e pré-reserva',
  },
];

export const TESTIMONIALS: AthleteTestimonial[] = [
  {
    id: 't1',
    quote:
      'Treinava sem periodização há três anos e sentia dor lombar recorrente. Em 10 semanas no ciclo pré-inauguração da VÉRTICE, corrigi a mecânica do agachamento e subi 28 kg na barra com zero desconforto.',
    name: 'Marina Vasconcelos',
    role: 'Arquiteta · Sócia Fundadora, Pinheiros',
    outcome: '+28 kg no agachamento em 10 semanas',
  },
  {
    id: 't2',
    quote:
      'O limite de 14 pessoas por turma muda tudo. O coach ajusta o ritmo no remo e no kettlebell na hora certa — baixei 4 minutos na minha marca dos 5 km mantendo rotina de escritório.',
    name: 'Eduardo Takahashi',
    role: 'Engenheiro de Produto · Grupo Piloto',
    outcome: '-4 min nos 5 km após 8 semanas',
  },
];
