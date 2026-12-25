import type { Metadata } from "next";
import Link from "next/link";

const titulo = "Acídia: quando rezar parece não adiantar";
const descricao =
  "O que é a acídia, como Evágrio Pôntico a descreveu no século IV e um jeito simples de começar a enfrentá-la.";
const endereco = "https://brevequiz.netlify.app/acidia";

export const metadata: Metadata = {
  title: titulo,
  description: descricao,
  alternates: { canonical: endereco },
  openGraph: { title: titulo, description: descricao, url: endereco, type: "article", locale: "pt_BR" },
};

export default function AcidiaPage() {
  return (
    <main className="min-h-screen px-4 py-10 sm:py-16 max-w-xl mx-auto">
      <article>
        <h1 className="text-3xl sm:text-4xl font-bold leading-tight text-balance text-[var(--foreground)] mb-6">
          {titulo}
        </h1>
        <div className="space-y-5 text-lg leading-relaxed text-[var(--foreground)]">
          <p>
            Você senta para rezar e logo lembra de outra coisa. Olha o relógio. Pensa que em outro lugar, com outras
            pessoas, seria mais fácil.
          </p>
          <p>
            Evágrio Pôntico, monge do século IV, conhecia bem isso. No Tratado Prático (capítulo 12), ele conta que o
            monge com acídia acha que o sol não anda, fica olhando pela janela e começa a detestar o lugar onde mora e o
            trabalho que faz.
          </p>
          <p>
            A acídia parece preguiça, mas às vezes a pessoa com acídia faz coisas demais. Só não consegue ficar onde
            precisa estar.
          </p>
          <p>
            Um começo: escolha uma oração curta e um horário, e não mude nenhum dos dois por uma semana. Se der vontade
            de parar, termine só aquela oração.
          </p>
          <p>
            Se o desânimo dura semanas e tira o sono ou a vontade de viver, procure também um médico ou psicólogo. Em
            crise, ligue <a href="tel:188" className="font-bold underline underline-offset-4">188</a>.
          </p>
          <p>Quer ver qual dos oito pensamentos aparece mais em você? Faça o quiz grátis:</p>
        </div>
        <Link
          href="/quiz"
          className="mt-6 flex items-center justify-center min-h-[48px] w-full px-6 py-4 rounded-lg bg-[var(--ochre)] text-[var(--foreground)] font-bold hover:bg-[var(--ochre-hover)] transition-colors focus:outline-none focus:ring-2 focus:ring-[var(--ochre)] focus:ring-offset-2"
        >
          Fazer o quiz
        </Link>
      </article>
    </main>
  );
}
