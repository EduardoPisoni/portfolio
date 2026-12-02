/**
 * Ajudantes do Umami. Tudo aqui é opcional: se o script do Umami não carregou (dev, bloqueador de
 * anúncios, outro domínio), as funções não fazem nada.
 */

export type UmamiData = Record<string, string | number | boolean>;

declare global {
  interface Window {
    umami?: {
      track: (event: string, data?: UmamiData) => void;
      identify: (data: UmamiData) => void;
    };
  }
}

/** Registra um evento no Umami, se o script estiver carregado. */
export const track = (event: string, data?: UmamiData) => window.umami?.track(event, data);

/** Executa `cb` assim que o Umami estiver disponível (ou nunca, se ele não carregar). */
function whenUmami(cb: () => void) {
  if (window.umami) return cb();
  window.addEventListener('load', () => window.umami && cb(), { once: true });
}

/**
 * Dados do navegador que ajudam a separar visitas reais de robôs (scanners de e-mail, ATS, crawlers):
 * um IP de data center com fuso `UTC` ou `webdriver: true` é quase sempre automatizado; um fuso
 * europeu com idioma `de-DE` é quase sempre uma pessoa.
 */
export function visitorContext(): UmamiData {
  const nav = navigator;
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'unknown';
  const webdriver = nav.webdriver === true;
  const headless = /headless/i.test(nav.userAgent);

  // Sinais de navegador automatizado. Cada um sozinho já é bem suspeito:
  // - viewport maior que a tela: impossível num navegador real (a janela cabe na tela); acontece
  //   quando um script define o tamanho da janela e deixa a tela no padrão do headless (800x600);
  // - fuso UTC: padrão de servidor; pessoas usam o fuso local (ex.: Europe/London, não UTC).
  const reasons: string[] = [];
  if (window.innerWidth > screen.width + 10 || window.innerHeight > screen.height + 10) reasons.push('viewport>screen');
  if (tz === 'UTC' || tz === 'Etc/UTC') reasons.push('tz-utc');
  if (webdriver) reasons.push('webdriver');
  if (headless) reasons.push('headless');

  return {
    bot: reasons.length > 0,
    botReasons: reasons.join(',') || 'none',
    tz,
    lang: nav.language || 'unknown',
    langs: (nav.languages ?? []).slice(0, 3).join(','),
    screen: `${screen.width}x${screen.height}`,
    viewport: `${window.innerWidth}x${window.innerHeight}`,
    touch: nav.maxTouchPoints > 0,
    webdriver,
    headless,
  };
}

/**
 * Envia o contexto do visitante para o Umami:
 * - como dados da sessão (aba "Properties" do visitante);
 * - como propriedades de todos os cliques `data-umami-event` (ex.: `cv-open` passa a ter `bot`, `tz`...).
 */
export function trackVisitorContext() {
  const ctx = visitorContext();

  // Os cliques do Umami leem os atributos `data-umami-event-*` na hora do clique.
  document.querySelectorAll<HTMLElement>('[data-umami-event]').forEach((el) => {
    for (const key of ['bot', 'botReasons', 'tz', 'lang', 'screen'] as const) {
      el.setAttribute(`data-umami-event-${key}`, String(ctx[key]));
    }
  });

  whenUmami(() => {
    try {
      window.umami?.identify(ctx);
    } catch {
      // Versões antigas do script sem `identify`: os cliques já levam o contexto.
    }
  });
}

/**
 * Eventos de leitura, que um robô de passagem dificilmente dispara:
 * - `read-30s` / `read-90s`: tempo com a aba visível na página;
 * - `scroll-50` / `scroll-90`: rolagem real até a metade / quase o fim da página.
 */
export function trackEngagement() {
  const timeMarks = [30, 90];
  let visibleSeconds = 0;
  const timer = window.setInterval(() => {
    if (document.visibilityState !== 'visible') return;
    visibleSeconds++;
    if (visibleSeconds === timeMarks[0]) {
      track(`read-${timeMarks.shift()}s`);
      if (!timeMarks.length) window.clearInterval(timer);
    }
  }, 1000);

  const scrollMarks = [50, 90];
  const onScroll = () => {
    const { scrollHeight } = document.documentElement;
    if (scrollHeight <= window.innerHeight) return;
    const depth = ((window.scrollY + window.innerHeight) / scrollHeight) * 100;
    while (scrollMarks.length && depth >= scrollMarks[0]) track(`scroll-${scrollMarks.shift()}`);
    if (!scrollMarks.length) window.removeEventListener('scroll', onScroll);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
}
