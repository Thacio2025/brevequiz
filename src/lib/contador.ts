/** Contador simples: soma 1 por dia em cada evento. Não envia nada sobre a pessoa. */
export type Evento = "visita" | "fim" | "compartilhou" | "grupo" | "direcao" | "diagnostico" | "sessao";

const URL_CONTADOR = "https://qexkjvvovxnxkfrpvtqh.supabase.co/functions/v1/contador";

const LINKS: [string, Evento][] = [
  ["schola-convite.netlify.app", "grupo"],
  ["/direcao-diaria/", "direcao"],
  ["diagnosticoespiritual.com.br", "diagnostico"],
  ["/terapia/", "sessao"],
  ["phone=5561996449753", "sessao"],
  ["wa.me/5561996449753", "sessao"],
];

export function contar(evento: Evento) {
  fetch(`${URL_CONTADOR}?s=quiz&e=${evento}`, { method: "POST", keepalive: true }).catch(() => {});
}

export function eventoDoLink(href: string): Evento | undefined {
  return LINKS.find(([trecho]) => href.includes(trecho))?.[1];
}
