const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

/**
 * Converte trechos marcados com **negrito** em <strong> destacado.
 * O restante do texto é escapado; use com `set:html={rich(texto)}`.
 */
export function rich(text: string): string {
  return escapeHtml(text).replace(/\*\*(.+?)\*\*/g, '<strong class="font-semibold text-fg">$1</strong>');
}
