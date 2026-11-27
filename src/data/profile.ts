import type { Lang } from '../i18n/ui';
import { yearsOfExperience } from './career';

type Localized = Record<Lang, string>;

export const profile = {
  name: 'Eduardo Pisoni',
  fullName: 'Eduardo Henrique Pisoni',
  email: 'eduardohenriquepisoni@gmail.com',
  linkedin: 'https://www.linkedin.com/in/eduardo-pisoni',
  github: 'https://github.com/EduardoPisoni',
  whatsapp: 'https://wa.me/5551997382073',
  whatsappLabel: '+55 51 99738-2073',
  cv: '/cv/Eduardo-Pisoni-Frontend-CV.pdf',
  /** Mostra a faixa amarela de "site em construção" no topo. Mude para false quando o site estiver pronto. */
  underConstruction: true,
};

export const stats: { value: string; label: Localized }[] = [
  { value: `${yearsOfExperience}+`, label: { en: 'years building for the web', 'pt-br': 'anos criando para a web' } },
  { value: '5', label: { en: 'microservices led on AWS', 'pt-br': 'microsserviços liderados na AWS' } },
  { value: '8', label: { en: 'partner integrations', 'pt-br': 'integrações com parceiros' } },
];

export const skillGroups: { title: Localized; items: string[] }[] = [
  {
    title: { en: 'Frontend', 'pt-br': 'Frontend' },
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Angular', 'RxJS', 'Micro-Frontends', 'Tailwind CSS', 'Sass/SCSS', 'HTML5', 'CSS3'],
  },
  {
    title: { en: 'UX, accessibility & performance', 'pt-br': 'UX, acessibilidade e performance' },
    items: ['Web accessibility', 'Responsive design', 'Performance', 'SEO', 'Figma', 'Design to code'],
  },
  {
    title: { en: 'Backend & APIs', 'pt-br': 'Backend e APIs' },
    items: ['Node.js', 'NestJS', 'Express', 'REST APIs', 'Swagger', 'Microservices', 'PostgreSQL', 'MySQL'],
  },
  {
    title: { en: 'Cloud & DevOps', 'pt-br': 'Cloud e DevOps' },
    items: ['AWS', 'Serverless', 'Docker', 'CI/CD', 'Git', 'Azure DevOps'],
  },
  {
    title: { en: 'Quality & process', 'pt-br': 'Qualidade e processo' },
    items: ['Jest', 'Code review', 'Clean Code', 'SOLID', 'Scrum', 'Kanban', 'AI-assisted dev'],
  },
  {
    title: { en: 'Also worked with', 'pt-br': 'Também trabalhei com' },
    items: ['.NET', 'C#', 'Java', 'PHP', 'WordPress'],
  },
];

/** Skills com mais proficiência: aparecem destacadas na seção Skills. */
export const coreSkills = new Set([
  'React',
  'Next.js',
  'TypeScript',
  'JavaScript',
  'Tailwind CSS',
  'HTML5',
  'CSS3',
  'Web accessibility',
  'SEO',
  'Node.js',
  'REST APIs',
  'Microservices',
  'AWS',
  'Git',
]);

/** Em `text`, trechos entre **asteriscos duplos** aparecem em negrito. */
export const journey: { period: Localized; role: Localized; place: string; text: Localized }[] = [
  {
    period: { en: '2020 — Present', 'pt-br': '2020 — Atual' },
    role: { en: 'Senior Full Stack Developer', 'pt-br': 'Desenvolvedor Full Stack Sênior' },
    place: 'Lighthouse',
    text: {
      en: 'Leading **insurance sales integrations** and a **team of 3 developers**; previously built **Angular** websites and systems for credit card and loan products.',
      'pt-br':
        'Lidero **integrações de venda de seguros** e um **time de 3 desenvolvedores**; antes, criei sites e sistemas em **Angular** para produtos de cartão de crédito e empréstimo.',
    },
  },
  {
    period: { en: '2020', 'pt-br': '2020' },
    role: { en: 'Front-end Developer', 'pt-br': 'Desenvolvedor Front-end' },
    place: 'Freelance',
    text: {
      en: 'Translated **design prototypes** into web pages.',
      'pt-br': 'Transformei **protótipos de design** em páginas web.',
    },
  },
  {
    period: { en: '2019 — 2020', 'pt-br': '2019 — 2020' },
    role: { en: 'Full Stack Developer', 'pt-br': 'Desenvolvedor Full Stack' },
    place: 'Pináculo',
    text: {
      en: '**PHP** web applications, a **WordPress** blog and a small e-commerce site.',
      'pt-br': 'Aplicações web em **PHP**, um blog em **WordPress** e um pequeno e-commerce.',
    },
  },
];

export type Project = {
  title: string;
  /** Aceita **negrito**. */
  description: Localized;
  stack: string[];
  live?: string;
  repo?: string;
  /** Marca o card como conteúdo de exemplo até os projetos reais serem adicionados. */
  placeholder?: boolean;
};

// TODO: substituir pelos 2 ou 3 projetos reais.
export const projects: Project[] = [
  {
    title: 'Project One',
    description: {
      en: 'Short description of the **problem** this project solves, your role and the **result**.',
      'pt-br': 'Breve descrição do **problema** que o projeto resolve, seu papel e o **resultado**.',
    },
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    live: '#',
    repo: '#',
    placeholder: true,
  },
  {
    title: 'Project Two',
    description: {
      en: 'Short description of the **problem** this project solves, your role and the **result**.',
      'pt-br': 'Breve descrição do **problema** que o projeto resolve, seu papel e o **resultado**.',
    },
    stack: ['React', 'Node.js', 'PostgreSQL'],
    live: '#',
    repo: '#',
    placeholder: true,
  },
  {
    title: 'Project Three',
    description: {
      en: 'Short description of the **problem** this project solves, your role and the **result**.',
      'pt-br': 'Breve descrição do **problema** que o projeto resolve, seu papel e o **resultado**.',
    },
    stack: ['Astro', 'React', 'Motion'],
    live: '#',
    repo: '#',
    placeholder: true,
  },
];
