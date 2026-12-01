import type { Lang } from '../i18n/ui';

type Localized = Record<Lang, string>;

/**
 * Conteúdo da página /cv. Mantenha em sincronia com o PDF em public/cv/.
 * Trechos entre **asteriscos duplos** aparecem em negrito. {years} vira os anos de experiência.
 */

export const resumeSummary: Localized = {
  en: 'Senior full stack engineer with **{years}+ years** building web platforms in **TypeScript, React/Next.js and Node.js on AWS**, with a strong focus on the frontend. **Leads a team of 3** delivering insurance sales integrations that process **thousands of transactions daily across 10+ partner companies**, and cut new-partner onboarding from **about 2 months to 1–2 weeks**.\n\nHelped design a **micro-frontend and microservices architecture**, works directly with external stakeholders, and uses an AI-assisted workflow (Claude Code) with custom skills to standardize recurring tasks. Available as a **contractor (B2B) or via EOR**; comfortable working with **US and EU time zones**.',
  'pt-br':
    'Engenheiro full stack sênior com **mais de {years} anos** criando plataformas web com **TypeScript, React/Next.js e Node.js na AWS**, com forte foco em frontend. **Lidera um time de 3 pessoas** nas integrações de venda de seguros, que processam **milhares de transações por dia com mais de 10 empresas parceiras**, e reduziu a entrada de um novo parceiro de **cerca de 2 meses para 1 a 2 semanas**.\n\nAjudou a projetar uma **arquitetura de micro-frontends e microsserviços**, trabalha diretamente com stakeholders externos e usa um fluxo de trabalho com IA (Claude Code) com skills personalizadas para padronizar tarefas recorrentes. Disponível como **PJ ou via EOR (Employer of Record)**; trabalha bem com **fusos horários dos EUA e da Europa**.',
};

/** Âncora da experiência na página /cv (ex.: "Pináculo" → "exp-pinaculo"). */
export const jobAnchor = (company: string) =>
  'exp-' + company.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-');

type Role = { title: Localized; period: Localized };
type Project = { name: Localized; period: Localized; bullets: Localized[] };

export type Job = {
  company: string;
  location: string;
  roles: Role[];
  description?: Localized;
  projects?: Project[];
  bullets?: Localized[];
};

export const experience: Job[] = [
  {
    company: 'Lighthouse',
    location: 'Porto Alegre, Brazil',
    roles: [
      { title: { en: 'Senior Full Stack Engineer', 'pt-br': 'Engenheiro Full Stack Sênior' }, period: { en: '2026 — Present', 'pt-br': '2026 — Atual' } },
      { title: { en: 'Full Stack Engineer', 'pt-br': 'Engenheiro Full Stack' }, period: { en: 'Sep 2020 — 2026', 'pt-br': 'set 2020 — 2026' } },
    ],
    description: {
      en: 'Software development for financial services and insurance products.',
      'pt-br': 'Desenvolvimento de software para serviços financeiros e seguros.',
    },
    projects: [
      {
        name: { en: 'Insurance Sales Integrations', 'pt-br': 'Integrações de Venda de Seguros' },
        period: { en: '2023 — Present', 'pt-br': '2023 — Atual' },
        bullets: [
          {
            en: 'Lead a **team of 3 engineers** building and running **5 Node.js/TypeScript microservices** and their React/Next.js front-ends on AWS, powering insurance sales integrations with **10+ partner companies**.',
            'pt-br': 'Lidero um **time de 3 engenheiros** que desenvolve e opera **5 microsserviços em Node.js/TypeScript** e seus front-ends em React/Next.js na AWS, sustentando integrações de venda de seguros com **mais de 10 empresas parceiras**.',
          },
          {
            en: 'Cut new-partner onboarding from **~2 months to 1–2 weeks**.',
            'pt-br': 'Reduzi a entrada de um novo parceiro de **cerca de 2 meses para 1 a 2 semanas**.',
          },
          {
            en: 'Integrations process **thousands of transactions per day** across multiple insurance products, handling sensitive customer and policy data.',
            'pt-br': 'As integrações processam **milhares de transações por dia** em vários produtos de seguro, lidando com dados sensíveis de clientes e apólices.',
          },
          {
            en: 'Helped plan and implement a **micro-frontend (React, Next.js) and microservices architecture on AWS**; currently driving the migration of the front-end layer to micro-frontends.',
            'pt-br': 'Ajudei a planejar e implementar uma **arquitetura de micro-frontends (React, Next.js) e microsserviços na AWS**; hoje conduzo a migração da camada de front-end para micro-frontends.',
          },
          {
            en: 'Technical point of contact for partner companies: integration planning, API documentation and production support.',
            'pt-br': 'Sou o ponto de contato técnico das empresas parceiras: planejamento das integrações, documentação das APIs e suporte em produção.',
          },
          {
            en: 'Mentor developers through code reviews, technical alignment and unblocking; own the project roadmap with agile practices.',
            'pt-br': 'Faço mentoria de desenvolvedores por meio de code reviews, alinhamento técnico e remoção de bloqueios; sou responsável pelo roadmap do projeto com práticas ágeis.',
          },
          {
            en: 'Introduced an **AI-assisted workflow** (Claude Code) with custom skills to standardize recurring tasks across the team.',
            'pt-br': 'Introduzi um **fluxo de trabalho com IA** (Claude Code) com skills personalizadas para padronizar tarefas recorrentes do time.',
          },
        ],
      },
      {
        name: { en: 'Credit Card & Personal Loans', 'pt-br': 'Cartão de Crédito e Empréstimo Pessoal' },
        period: { en: '2020 — 2023', 'pt-br': '2020 — 2023' },
        bullets: [
          {
            en: 'Built and maintained institutional websites, landing pages and management systems with **Angular**.',
            'pt-br': 'Desenvolvi e mantive sites institucionais, landing pages e sistemas de gestão com **Angular**.',
          },
          {
            en: "Improved **SEO** and **web accessibility** across the company's websites.",
            'pt-br': 'Melhorei o **SEO** e a **acessibilidade** dos sites da empresa.',
          },
          {
            en: 'Contributed to product prototypes, planned activities and ran sprints; maintained legacy .NET applications.',
            'pt-br': 'Contribuí com protótipos de produto, planejei atividades e conduzi sprints; mantive aplicações legadas em .NET.',
          },
        ],
      },
    ],
  },
  {
    company: 'Freelance',
    location: 'Remote',
    roles: [{ title: { en: 'Front-end Developer', 'pt-br': 'Desenvolvedor Front-end' }, period: { en: 'Mar 2020 — May 2020', 'pt-br': 'mar 2020 — mai 2020' } }],
    bullets: [{ en: 'Translated design prototypes into web pages.', 'pt-br': 'Transformei protótipos de design em páginas web.' }],
  },
  {
    company: 'Pináculo',
    location: 'Taquara, Brazil',
    roles: [{ title: { en: 'Full Stack Web Developer', 'pt-br': 'Desenvolvedor Web Full Stack' }, period: { en: 'May 2019 — Jan 2020', 'pt-br': 'mai 2019 — jan 2020' } }],
    bullets: [
      {
        en: 'Developed and maintained PHP web applications, a WordPress blog and an e-commerce site.',
        'pt-br': 'Desenvolvi e mantive aplicações web em PHP, um blog em WordPress e um e-commerce.',
      },
    ],
  },
];

export const education: { title: Localized; school: string; period: Localized }[] = [
  {
    title: { en: 'B.Sc. in Software Engineering', 'pt-br': 'Bacharelado em Engenharia de Software' },
    school: 'Universidade Pitágoras Unopar Anhanguera',
    period: { en: 'In progress · expected 2030', 'pt-br': 'Em andamento · previsão 2030' },
  },
  {
    title: { en: 'IT Technician (integrated with high school)', 'pt-br': 'Técnico em Informática (integrado ao ensino médio)' },
    school: 'Escola Técnica Estadual Monteiro Lobato',
    period: { en: '2016 — 2019 · includes a 400-hour internship', 'pt-br': '2016 — 2019 · inclui estágio de 400 horas' },
  },
];

export const courses: { title: Localized; issuer?: string; year?: Localized }[] = [
  { title: { en: "Microfrontends with React: A Complete Developer's Guide", 'pt-br': "Microfrontends with React: A Complete Developer's Guide" }, issuer: 'Udemy', year: { en: '2025', 'pt-br': '2025' } },
  { title: { en: 'Front-end and UX/UI (4 courses) and Web Accessibility (5 courses)', 'pt-br': 'Front-end e UX/UI (4 cursos) e Acessibilidade Web (5 cursos)' } },
  { title: { en: 'Microservices: Design Patterns', 'pt-br': 'Microsserviços: Padrões de Projeto' }, issuer: 'Alura', year: { en: '2024', 'pt-br': '2024' } },
  { title: { en: 'Foundations of Project Management', 'pt-br': 'Foundations of Project Management' }, issuer: 'Google / Coursera', year: { en: '2026', 'pt-br': '2026' } },
  { title: { en: 'Software Engineering track (9 courses)', 'pt-br': 'Formação Engenharia de Software (9 cursos)' }, issuer: 'Alura', year: { en: 'in progress', 'pt-br': 'em andamento' } },
];

export const spokenLanguages: { name: Localized; level: Localized }[] = [
  { name: { en: 'Portuguese', 'pt-br': 'Português' }, level: { en: 'Native', 'pt-br': 'Nativo' } },
  {
    name: { en: 'English', 'pt-br': 'Inglês' },
    level: { en: 'Advanced (C1): technical reading, documentation, meetings and conversation', 'pt-br': 'Avançado (C1): leitura técnica, documentação, reuniões e conversação' },
  },
];
