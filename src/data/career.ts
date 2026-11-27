/** Início da carreira (primeiro emprego como dev: Pináculo, maio de 2019). */
export const CAREER_START = new Date(2019, 4, 1);

/** Anos completos entre `start` e `now`. */
export function fullYearsSince(start: Date, now = new Date()): number {
  let years = now.getFullYear() - start.getFullYear();
  const beforeAnniversary =
    now.getMonth() < start.getMonth() || (now.getMonth() === start.getMonth() && now.getDate() < start.getDate());
  if (beforeAnniversary) years--;
  return Math.max(0, years);
}

/**
 * Anos de experiência. O site é estático, então o valor é calculado no build:
 * um novo deploy (ou rebuild agendado na Vercel) atualiza o número.
 */
export const yearsOfExperience = fullYearsSince(CAREER_START);
