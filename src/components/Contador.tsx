"use client";

import { useEffect } from "react";
import { contar, eventoDoLink } from "@/lib/contador";

/** Conta a abertura do site e os cliques nos convites. */
export function Contador() {
  useEffect(() => {
    contar("visita");
    const clique = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      const evento = link && eventoDoLink(link.href);
      if (evento) contar(evento);
    };
    document.addEventListener("click", clique, true);
    return () => document.removeEventListener("click", clique, true);
  }, []);
  return null;
}

/** Conta um quiz terminado, ao abrir o resultado. */
export function ContaFim() {
  useEffect(() => contar("fim"), []);
  return null;
}
