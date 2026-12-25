import { redirect } from "next/navigation";
import Link from "next/link";
import { LOGISMOI, LOGISMOI_IDS, type LogismoiId } from "@/data/logismoi";
import { ContaFim } from "@/components/Contador";
import { CTA, CTA_CONVERSA, CTA_DIRECAO, CTA_GRUPO } from "@/app/config";

interface ResultadoPageProps {
  searchParams: Promise<{ dominant?: string }>;
}

function isValidDominant(value: string): value is LogismoiId {
  return LOGISMOI_IDS.includes(value as LogismoiId);
}

export default async function ResultadoPage({ searchParams }: ResultadoPageProps) {
  const params = await searchParams;
  const dominantParam = params.dominant?.toLowerCase();

  if (!dominantParam || !isValidDominant(dominantParam)) {
    redirect("/quiz");
  }

  const info = LOGISMOI[dominantParam as LogismoiId];

  return (
    <main className="min-h-screen px-4 py-10 max-w-xl mx-auto flex flex-col">
      <div className="text-center mb-10">
        <p className="text-sm uppercase tracking-wider text-[var(--brown-light)] mb-2">
          Seu logismoi dominante
        </p>
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[var(--foreground)] mb-4">
          {info.name}
        </h1>
        <p className="text-lg text-[var(--brown)] text-balance leading-relaxed mb-6">
          {info.resultPhrase}
        </p>
        <div className="bg-[var(--sand)]/50 rounded-xl p-4 sm:p-5 text-left border border-[var(--sand)]">
          <p className="text-xs uppercase tracking-wider text-[var(--ochre)] font-semibold mb-2">
            Antídoto dos Padres
          </p>
          <p className="text-[var(--foreground)] leading-relaxed">
            {info.antidote}
          </p>
        </div>
      </div>

      <ContaFim />

      {/* Próximo passo: exame completo */}
      <section className="mb-10 text-center">
        <p className="text-[var(--brown)] mb-4 leading-relaxed">
          Este quiz é curto e mostra só o pensamento que mais apareceu. O Diagnóstico Espiritual tem 96 afirmações e olha os oito. O resultado completo custa R$ 47.
        </p>
        <Link
          href={CTA.url}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-full px-6 py-4 rounded-lg bg-[var(--ochre)] text-[var(--foreground)] font-semibold hover:bg-[var(--ochre-hover)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--ochre)] focus:ring-offset-2 text-center"
        >
          {CTA.label}
        </Link>
      </section>

      {/* Grupo grátis */}
      <section className="mb-8 p-4 rounded-xl border border-[var(--sand)] bg-[var(--sand)]/20">
        <p className="text-sm font-semibold text-[var(--foreground)] mb-1">
          Quer rezar todo dia?
        </p>
        <p className="text-sm text-[var(--brown)] mb-3">
          O grupo grátis da Schola no WhatsApp manda a oração da manhã às 5h. É silencioso: ninguém escreve nele.
        </p>
        <Link
          href={CTA_GRUPO.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center min-h-[44px] px-5 py-2.5 rounded-lg border-2 border-[var(--ochre)] text-[var(--foreground)] font-medium hover:bg-[var(--ochre)]/10 transition-colors text-sm"
        >
          {CTA_GRUPO.label}
        </Link>
      </section>

      {/* Direção diária */}
      <section className="mb-8 p-4 rounded-xl border border-[var(--sand)] bg-[var(--sand)]/20">
        <p className="text-sm font-semibold text-[var(--foreground)] mb-1">
          Quer continuar?
        </p>
        <p className="text-sm text-[var(--brown)] mb-3">
          Eu mando um áudio curto por dia no seu WhatsApp, com uma história dos Padres do Deserto e uma pergunta para você levar. São dez dias.
        </p>
        <Link
          href={CTA_DIRECAO.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center min-h-[44px] px-5 py-2.5 rounded-lg border-2 border-[var(--ochre)] text-[var(--foreground)] font-medium hover:bg-[var(--ochre)]/10 transition-colors text-sm"
        >
          {CTA_DIRECAO.label}
        </Link>
      </section>

      {/* Teaser mentoria */}
      <section className="mb-8 p-4 rounded-xl border border-[var(--sand)] bg-[var(--sand)]/20">
        <p className="text-sm font-semibold text-[var(--foreground)] mb-1">
          Quer aprofundar com acompanhamento?
        </p>
        <p className="text-sm text-[var(--brown)] mb-3">
          Na sessão, o Thácio conversa com você sobre o que apareceu aqui.
        </p>
        <Link
          href={CTA_CONVERSA.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-5 py-2.5 rounded-lg border-2 border-[var(--ochre)] text-[var(--ochre)] font-medium hover:bg-[var(--ochre)]/10 transition-colors text-sm"
        >
          {CTA_CONVERSA.label}
        </Link>
      </section>

      <div className="mt-auto w-full max-w-sm mx-auto">
        <Link
          href="/"
          className="block text-center text-sm text-[var(--brown)] hover:text-[var(--foreground)]"
        >
          Voltar ao início
        </Link>
      </div>
    </main>
  );
}
