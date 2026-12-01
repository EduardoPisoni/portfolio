import type { Lang } from '../i18n/ui';
import { yearsOfExperience } from './career';
import blocomaxImg from '../assets/projects/blocomax.png';
import bibliImg from '../assets/projects/bibli.png';
import strcommentsImg from '../assets/projects/strcomments.png';

type Localized = Record<Lang, string>;

export const profile = {
  name: 'Eduardo Pisoni',
  fullName: 'Eduardo Henrique Pisoni',
  email: 'eduardohenriquepisoni@gmail.com',
  linkedin: 'https://www.linkedin.com/in/eduardo-pisoni',
  github: 'https://github.com/EduardoPisoni',
  cv: '/cv/Eduardo-Pisoni-Full-Stack-CV.pdf',
  /** Mostra a faixa amarela de "site em construção" no topo. Mude para false quando o site estiver pronto. */
  underConstruction: false,
};

export const stats: { value: string; label: Localized }[] = [
  { value: `${yearsOfExperience}+`, label: { en: 'years building for the web', 'pt-br': 'anos criando para a web' } },
  { value: '5', label: { en: 'microservices led on AWS', 'pt-br': 'microsserviços liderados na AWS' } },
  { value: '10+', label: { en: 'partner integrations', 'pt-br': 'integrações com parceiros' } },
];

export const skillGroups: { title: Localized; items: string[] }[] = [
  {
    title: { en: 'Frontend', 'pt-br': 'Frontend' },
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Angular', 'RxJS', 'Astro', 'Vue', 'Micro-Frontends', 'Tailwind CSS', 'Sass/SCSS', 'HTML5', 'CSS3'],
  },
  {
    title: { en: 'UX, accessibility & performance', 'pt-br': 'UX, acessibilidade e performance' },
    items: ['Web accessibility', 'SEO', 'Responsive design', 'Performance', 'Figma', 'Design to code'],
  },
  {
    title: { en: 'Backend & APIs', 'pt-br': 'Backend e APIs' },
    items: ['Node.js', 'NestJS', 'Express', 'REST APIs', 'Swagger', 'Microservices', 'PostgreSQL', 'MySQL'],
  },
  {
    title: { en: 'Cloud & DevOps', 'pt-br': 'Cloud e DevOps' },
    items: ['AWS', 'Serverless', 'Vercel', 'Firebase', 'Docker', 'CI/CD', 'Git', 'Azure DevOps'],
  },
  {
    title: { en: 'Quality, process & leadership', 'pt-br': 'Qualidade, processo e liderança' },
    items: ['Jest', 'Code review', 'Clean Code', 'SOLID', 'Scrum', 'Kanban', 'Architecture design', 'Mentoring', 'Stakeholder management', 'AI-assisted dev', 'Claude Code', 'Codex'],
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
  'Responsive design',
  'Node.js',
  'REST APIs',
  'Microservices',
  'AWS',
  'Git',
  'CI/CD',
  'Jest',
  'Code review',
  'Scrum',
]);

/** Em `text`, trechos entre **asteriscos duplos** aparecem em negrito. */
export const journey: {
  period: Localized;
  role: Localized;
  place: string;
  text: Localized;
  /** Mostra o botão "Saiba mais", que leva a esta empresa na página do currículo. */
  cvLink?: boolean;
}[] = [
  {
    period: { en: '2020 — Present', 'pt-br': '2020 — Atual' },
    role: { en: 'Senior Full Stack Engineer', 'pt-br': 'Engenheiro Full Stack Sênior' },
    place: 'Lighthouse',
    cvLink: true,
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
  /** Nome próprio (igual nos dois idiomas) ou título traduzido. */
  title: string | Localized;
  /** Aceita **negrito**. */
  description: Localized;
  stack: string[];
  live?: string;
  repo?: string;
  /** Print do projeto em 16:9 (ideal 1600 × 900), salvo em src/assets/projects/. */
  image?: ImageMetadata;
  /** Notas do Lighthouse (0–100), mostradas como anéis no card. */
  lighthouse?: { performance: number; accessibility: number; bestPractices: number; seo: number };
  /** Esconde o card do site sem apagar os dados. */
  hidden?: boolean;
  /** Marca o card como conteúdo de exemplo até os projetos reais serem adicionados. */
  placeholder?: boolean;
};

export const projects: Project[] = [
  {
    title: 'Blocomax',
    description: {
      en: 'Corporate website for a **construction company**, showcasing completed projects and turning visitors into **quote requests**. Built solo from scratch with Claude Code.',
      'pt-br': 'Site institucional para uma **empresa de construção**, com a vitrine de obras concluídas e contatos para **pedidos de orçamento**. Desenvolvido sozinho do zero com o Claude Code.',
    },
    stack: ['Astro', 'Vue', 'TypeScript', 'Firebase Hosting'],
    live: 'https://blocomax-institucional.web.app/',
    repo: 'https://github.com/EduardoPisoni/blocomax-institucional',
    image: blocomaxImg,
    lighthouse: { performance: 98, accessibility: 100, bestPractices: 100, seo: 100 },
  },
  {
    title: { en: 'Librarian Consultant', 'pt-br': 'Bibliotecária Consultora' },
    description: {
      en: 'Website for a **librarian consultant**, presenting her collection-management services and making it easy for schools and companies to **request a quote**. Built solo from scratch with Claude Code and Codex.',
      'pt-br': 'Site de divulgação para uma **bibliotecária consultora**, apresentando os serviços de gestão de acervos e facilitando o **pedido de orçamento** por escolas e empresas. Desenvolvido sozinho do zero com o Claude Code e o Codex.',
    },
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'],
    // TODO: trocar pelo domínio definitivo quando a cliente comprar.
    live: 'https://bibli-app.vercel.app/',
    repo: 'https://github.com/EduardoPisoni/bibli-app',
    image: bibliImg,
    lighthouse: { performance: 98, accessibility: 100, bestPractices: 100, seo: 100 },
  },
  {
    title: 'strcomments',
    description: {
      en: 'Web tool that generates **structured code comments** in a few clicks, created to speed up a **daily task at work**. A personal, non-commercial project, built entirely by me.',
      'pt-br': 'Ferramenta web que gera **comentários estruturados para código** em poucos cliques, criada para agilizar uma **tarefa do dia a dia no trabalho**. Projeto pessoal, sem fins comerciais, feito inteiramente por mim.',
    },
    stack: ['JavaScript', 'HTML', 'CSS', 'Bootstrap'],
    live: 'https://strcomments.web.app/',
    image: strcommentsImg,
    // Escondido até o projeto ser melhorado.
    hidden: true,
    // TODO: voltar com o link quando o código for enviado (hoje o repositório só tem o README).
    // repo: 'https://github.com/EduardoPisoni/strcomments',
  },
];
