import { yearsOfExperience } from '../data/career';

export const languages = {
  en: 'English',
  'pt-br': 'Português',
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

export const ui = {
  en: {
    'meta.title': 'Eduardo Pisoni · Senior Full Stack Engineer',
    'meta.description':
      'Senior full stack engineer with {years}+ years building web applications with React, Next.js, TypeScript and Node.js on AWS, with a focus on frontend. Open to remote work.',

    'nav.about': 'About',
    'nav.skills': 'Skills',
    'nav.projects': 'Projects',
    'nav.contact': 'Contact',
    'nav.cv': 'Resume',
    'banner.construction': 'This site is under construction. Some content is still being added.',
    'banner.constructionShort': 'Site under construction',
    'nav.skip': 'Skip to content',
    'nav.menu': 'Menu',
    'nav.lang': 'Language',

    'hero.greeting': "Hi, I'm",
    'hero.role': 'Senior Full Stack Engineer · Frontend focus',
    'hero.tagline':
      'I build **fast, accessible** web interfaces with **React, Next.js and TypeScript**, and the **Node.js APIs on AWS** behind them, backed by **{years}+ years** of experience.',
    'hero.status': 'Open to remote work · UTC-3',
    'hero.contact': 'Contact me',
    'hero.cv': 'View CV',

    'cv.metaTitle': 'Resume · Eduardo Pisoni',
    'cv.metaDescription':
      'Resume of Eduardo Pisoni, senior full stack engineer focused on frontend, working with React, Next.js, TypeScript, Node.js and AWS.',
    'cv.back': 'Back to portfolio',
    'cv.download': 'Download PDF',
    'cv.downloadNote': 'PDF version in English',
    'cv.summary': 'Summary',
    'cv.experience': 'Experience',
    'cv.skills': 'Technical skills',
    'cv.education': 'Education',
    'cv.courses': 'Courses & certifications',
    'cv.languages': 'Languages',
    'cv.location': 'Novo Hamburgo, Brazil',
    'cv.workMode': '**Remote** ·Contractor (B2B) or via EOR · UTC-3, overlapping with US and EU time zones',

    'about.title': 'About me',
    'about.p1':
      "I'm a developer from southern Brazil who fell in love with the web while studying IT in high school. Since then I've spent **{years}+ years turning ideas into products people actually use**: from small business websites to insurance platforms that serve thousands of customers.",
    'about.p2':
      'Today I **lead a team of three developers**, helping shape a **micro-frontend and microservices architecture on AWS** and building the interfaces and **REST APIs** that connect customers to **10+ insurance partners**, processing thousands of transactions a day. We cut new-partner onboarding from **about 2 months to 1–2 weeks**. I care about the details: **clear code, accessible UIs** and smooth collaboration with everyone involved.',
    'about.p3':
      "Outside of work, I'm studying Software Engineering and always experimenting with new tools, including **AI-assisted workflows**. I'm also passionate about **music and books**, and there's rarely a day without either.",
    'about.p4': "I'm now looking for **an international team** where I can keep growing and making an impact.",
    'about.photoAlt': 'Photo of Eduardo Pisoni',
    'about.journey': 'Journey',
    'about.more': 'Learn more',
    'about.present': 'Present',

    'skills.title': 'Skills',
    'skills.intro': 'The tools I use every day to ship **reliable products**, from the **interface** down to the **cloud**.',
    'skills.core': 'core skill',
    'skills.coreLabel': 'Core',
    'skills.legend': '= where I have the most experience',

    'projects.title': 'Projects',
    'projects.intro': 'A selection of things I have built.',
    'projects.live': 'Live site',
    'projects.code': 'Source code',
    'projects.placeholder': 'Placeholder',
    'projects.screenshot': 'Screenshot of',
    'projects.lighthouse': 'Google Lighthouse scores',
    'projects.lh.performance': 'Performance',
    'projects.lh.accessibility': 'Accessibility',
    'projects.lh.bestPractices': 'Best practices',
    'projects.lh.seo': 'SEO',

    'contact.title': "Let's work together",
    'contact.intro':
      "I'm open to **remote opportunities with international teams**, as a **contractor (B2B) or via EOR**. Send me a message and I'll get back to you **within 24 hours**.",
    'contact.name': 'Name',
    'contact.email': 'Email',
    'contact.message': 'Message',
    'contact.send': 'Send message',
    'contact.sending': 'Sending…',
    'contact.success': 'Thanks! Your message was sent. I will reply soon.',
    'contact.error': 'Something went wrong. Please try again or email me directly.',
    'contact.invalid': 'Please fill in all fields with a valid email.',
    'contact.or': 'Or reach me directly',
    'contact.honeypot': 'Leave this field empty',

    'footer.built': 'Designed and built by Eduardo Pisoni with Astro, React and Tailwind CSS.',
    'footer.top': 'Back to top',
  },
  'pt-br': {
    'meta.title': 'Eduardo Pisoni · Engenheiro Full Stack Sênior',
    'meta.description':
      'Engenheiro full stack sênior com mais de {years} anos criando aplicações web com React, Next.js, TypeScript e Node.js na AWS, com foco em frontend. Disponível para trabalho remoto.',

    'nav.about': 'Sobre',
    'nav.skills': 'Habilidades',
    'nav.projects': 'Projetos',
    'nav.contact': 'Contato',
    'nav.cv': 'Currículo',
    'banner.construction': 'Este site está em construção. Alguns conteúdos ainda estão sendo adicionados.',
    'banner.constructionShort': 'Site em construção',
    'nav.skip': 'Pular para o conteúdo',
    'nav.menu': 'Menu',
    'nav.lang': 'Idioma',

    'hero.greeting': 'Oi, eu sou',
    'hero.role': 'Engenheiro Full Stack Sênior · Foco em frontend',
    'hero.tagline':
      'Crio interfaces web **rápidas e acessíveis** com **React, Next.js e TypeScript**, e as **APIs em Node.js na AWS** por trás delas, com **mais de {years} anos** de experiência.',
    'hero.status': 'Disponível para trabalho remoto · UTC-3',
    'hero.contact': 'Fale comigo',
    'hero.cv': 'Ver currículo',

    'cv.metaTitle': 'Currículo · Eduardo Pisoni',
    'cv.metaDescription':
      'Currículo de Eduardo Pisoni, engenheiro full stack sênior com foco em frontend, que trabalha com React, Next.js, TypeScript, Node.js e AWS.',
    'cv.back': 'Voltar ao portfólio',
    'cv.download': 'Baixar PDF',
    'cv.downloadNote': 'Versão em PDF em inglês',
    'cv.summary': 'Resumo',
    'cv.experience': 'Experiência',
    'cv.skills': 'Habilidades técnicas',
    'cv.education': 'Formação',
    'cv.courses': 'Cursos e certificações',
    'cv.languages': 'Idiomas',
    'cv.location': 'Novo Hamburgo, Brasil',
    'cv.workMode': '**Remoto** ·PJ ou via EOR (Employer of Record) · UTC-3, com horário compatível com EUA e Europa',

    'about.title': 'Sobre mim',
    'about.p1':
      'Sou um desenvolvedor do sul do Brasil que se apaixonou pela web durante o curso técnico de informática. Desde então, passei **mais de {years} anos transformando ideias em produtos que as pessoas realmente usam**: de sites para pequenas empresas a plataformas de seguros que atendem milhares de clientes.',
    'about.p2':
      'Hoje **lidero um time de três desenvolvedores**, ajudando a construir uma **arquitetura de micro-frontends e microsserviços na AWS** e desenvolvendo as interfaces e as **APIs REST** que conectam clientes a **mais de 10 parceiros de seguros**, processando milhares de transações por dia. Reduzimos a entrada de um novo parceiro de **cerca de 2 meses para 1 a 2 semanas**. Eu me importo com os detalhes: **código claro, interfaces acessíveis** e uma boa colaboração com todos os envolvidos.',
    'about.p3':
      'Fora do trabalho, curso Engenharia de Software e estou sempre testando ferramentas novas, incluindo **fluxos de trabalho com IA**. Também sou apaixonado por **música e livros**, e raramente passo um dia sem um dos dois.',
    'about.p4': 'Agora busco **um time internacional** onde eu possa continuar crescendo e gerando impacto.',
    'about.photoAlt': 'Foto de Eduardo Pisoni',
    'about.journey': 'Trajetória',
    'about.more': 'Saiba mais',
    'about.present': 'Atual',

    'skills.title': 'Habilidades',
    'skills.intro': 'As ferramentas que uso no dia a dia para entregar **produtos confiáveis**, da **interface** até a **nuvem**.',
    'skills.core': 'principal',
    'skills.coreLabel': 'Principal',
    'skills.legend': '= onde tenho mais experiência',

    'projects.title': 'Projetos',
    'projects.intro': 'Uma seleção de coisas que construí.',
    'projects.live': 'Ver site',
    'projects.code': 'Código-fonte',
    'projects.placeholder': 'Exemplo',
    'projects.screenshot': 'Captura de tela do projeto',
    'projects.lighthouse': 'Notas no Google Lighthouse',
    'projects.lh.performance': 'Performance',
    'projects.lh.accessibility': 'Acessibilidade',
    'projects.lh.bestPractices': 'Boas práticas',
    'projects.lh.seo': 'SEO',

    'contact.title': 'Vamos trabalhar juntos',
    'contact.intro':
      'Estou aberto a **oportunidades remotas com times internacionais**, como **PJ ou via EOR (Employer of Record)**. Me mande uma mensagem e respondo **em até 24 horas**.',
    'contact.name': 'Nome',
    'contact.email': 'E-mail',
    'contact.message': 'Mensagem',
    'contact.send': 'Enviar mensagem',
    'contact.sending': 'Enviando…',
    'contact.success': 'Obrigado! Sua mensagem foi enviada. Respondo em breve.',
    'contact.error': 'Algo deu errado. Tente novamente ou me mande um e-mail.',
    'contact.invalid': 'Preencha todos os campos com um e-mail válido.',
    'contact.or': 'Ou fale comigo diretamente',
    'contact.honeypot': 'Deixe este campo vazio',

    'footer.built': 'Criado e desenvolvido por Eduardo Pisoni com Astro, React e Tailwind CSS.',
    'footer.top': 'Voltar ao topo',
  },
} as const;

export type UIKey = keyof (typeof ui)['en'];

/** Valores dinâmicos que podem aparecer nos textos como {nome}. */
const vars: Record<string, string> = {
  years: String(yearsOfExperience),
};

/** Substitui {nome} pelos valores dinâmicos (ex.: {years}). */
export function interpolate(text: string): string {
  return text.replace(/\{(\w+)\}/g, (m, name: string) => vars[name] ?? m);
}

export function useTranslations(lang: Lang) {
  return (key: UIKey): string => interpolate(ui[lang][key] ?? ui[defaultLang][key]);
}

export function getLang(locale: string | undefined): Lang {
  return locale && locale in languages ? (locale as Lang) : defaultLang;
}
