import type { Lang } from '../i18n/ui';

type Localized = Record<Lang, string>;

/**
 * Conteúdo da página /cv. Mantenha em sincronia com o PDF em public/cv/.
 * Trechos entre **asteriscos duplos** aparecem em negrito. {years} vira os anos de experiência.
 */

export const resumeSummary: Localized = {
  en: 'Senior software engineer with **{years}+ years** building web applications with **TypeScript, React and Next.js**, with a strong focus on frontend architecture, user experience and accessibility. Helped plan and implement a **micro-frontend architecture on AWS** and leads the development of customer-facing insurance sales integrations that connect front-ends to backend services and partner APIs while handling sensitive customer data.\n\nFull stack background (Node.js, microservices, AWS) that makes API integration and cross-team collaboration smooth. **Leads a team of 3 developers**, mentoring through code reviews and technical alignment. Uses an AI-assisted workflow and builds custom AI skills for recurring tasks. Works comfortably with **American and European time zones**.',
  'pt-br':
    'Engenheiro de software sênior com **mais de {years} anos** criando aplicações web com **TypeScript, React e Next.js**, com forte foco em arquitetura frontend, experiência do usuário e acessibilidade. Ajudou a planejar e implementar uma **arquitetura de micro-frontends na AWS** e lidera o desenvolvimento de integrações de venda de seguros voltadas ao cliente, que conectam front-ends a serviços backend e APIs de parceiros lidando com dados sensíveis.\n\nExperiência full stack (Node.js, microsserviços, AWS) que facilita integrações de APIs e a colaboração entre times. **Lidera um time de 3 desenvolvedores**, com mentoria por meio de code reviews e alinhamento técnico. Usa um fluxo de trabalho com IA e cria skills de IA personalizadas para tarefas recorrentes. Trabalha bem com **fusos horários das Américas e da Europa**.',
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
      { title: { en: 'Senior Full Stack Web Developer', 'pt-br': 'Desenvolvedor Web Full Stack Sênior' }, period: { en: '2026 — Present', 'pt-br': '2026 — Atual' } },
      { title: { en: 'Full Stack Web Developer', 'pt-br': 'Desenvolvedor Web Full Stack' }, period: { en: 'Sep 2020 — 2026', 'pt-br': 'set 2020 — 2026' } },
    ],
    description: {
      en: 'Software development for financial services and insurance products. Helped plan and implement a micro-frontend architecture (React, Next.js) with Node.js/TypeScript microservices on AWS.',
      'pt-br':
        'Desenvolvimento de software para serviços financeiros e seguros. Ajudei a planejar e implementar uma arquitetura de micro-frontends (React, Next.js) com microsserviços em Node.js/TypeScript na AWS.',
    },
    projects: [
      {
        name: { en: 'Insurance Sales Integrations', 'pt-br': 'Integrações de Venda de Seguros' },
        period: { en: '2023 — Present', 'pt-br': '2023 — Atual' },
        bullets: [
          {
            en: 'Lead the development and maintenance of **5 microservices** and their front-ends on AWS, powering insurance sales integrations with **10+ partner companies**.',
            'pt-br': 'Lidero o desenvolvimento e a manutenção de **5 microsserviços** e seus front-ends na AWS, que sustentam integrações de venda de seguros com **mais de 10 empresas parceiras**.',
          },
          {
            en: 'Build customer-facing interfaces that integrate with backend APIs and partner services, handling sensitive customer and policy data.',
            'pt-br': 'Desenvolvo interfaces para o cliente final integradas a APIs backend e serviços de parceiros, lidando com dados sensíveis de clientes e apólices.',
          },
          {
            en: 'Lead a **team of 3 developers** and the project roadmap with agile practices; mentor through code reviews, technical alignment and removing blockers.',
            'pt-br': 'Lidero um **time de 3 desenvolvedores** e o roadmap do projeto com práticas ágeis; faço mentoria por meio de code reviews, alinhamento técnico e remoção de bloqueios.',
          },
          {
            en: 'Act as the technical point of reference for partner integrations, working directly with external stakeholders on planning and support.',
            'pt-br': 'Sou a referência técnica nas integrações com parceiros, trabalhando diretamente com stakeholders externos no planejamento e suporte.',
          },
          {
            en: "Own the creation and evolution of the APIs' technical documentation.",
            'pt-br': 'Sou responsável pela criação e evolução da documentação técnica das APIs.',
          },
          {
            en: 'Use **AI-assisted development** and build custom AI skills to standardize recurring tasks across the workflow.',
            'pt-br': 'Uso **desenvolvimento assistido por IA** e crio skills de IA personalizadas para padronizar tarefas recorrentes do fluxo de trabalho.',
          },
          {
            en: 'Proactively propose improvement plans and new projects.',
            'pt-br': 'Proponho de forma proativa planos de melhoria e novos projetos.',
          },
        ],
      },
      {
        name: { en: 'Credit Card & Personal Loans', 'pt-br': 'Cartão de Crédito e Empréstimo Pessoal' },
        period: { en: '2020 — 2023', 'pt-br': '2020 — 2023' },
        bullets: [
          {
            en: 'Built and maintained institutional websites, blogs, landing pages and management systems with **Angular**.',
            'pt-br': 'Desenvolvi e mantive sites institucionais, blogs, landing pages e sistemas de gestão com **Angular**.',
          },
          {
            en: "Improved **SEO** and **web accessibility** across the company's websites.",
            'pt-br': 'Melhorei o **SEO** e a **acessibilidade** dos sites da empresa.',
          },
          {
            en: 'Contributed to product prototypes; planned activities and managed boards and sprints.',
            'pt-br': 'Contribuí com protótipos de produto; planejei atividades e gerenciei quadros e sprints.',
          },
          {
            en: 'Maintained legacy .NET applications.',
            'pt-br': 'Mantive aplicações legadas em .NET.',
          },
        ],
      },
    ],
  },
  {
    company: 'Freelance',
    location: 'Remote',
    roles: [{ title: { en: 'Front-end Web Developer', 'pt-br': 'Desenvolvedor Web Front-end' }, period: { en: 'Mar 2020 — May 2020', 'pt-br': 'mar 2020 — mai 2020' } }],
    bullets: [{ en: 'Translated design prototypes into web pages.', 'pt-br': 'Transformei protótipos de design em páginas web.' }],
  },
  {
    company: 'Pináculo',
    location: 'Taquara, Brazil',
    roles: [{ title: { en: 'Full Stack Web Developer', 'pt-br': 'Desenvolvedor Web Full Stack' }, period: { en: 'May 2019 — Jan 2020', 'pt-br': 'mai 2019 — jan 2020' } }],
    bullets: [
      {
        en: 'Developed and maintained PHP web applications, a WordPress blog and a simple e-commerce site; created prototypes.',
        'pt-br': 'Desenvolvi e mantive aplicações web em PHP, um blog em WordPress e um e-commerce simples; criei protótipos.',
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
