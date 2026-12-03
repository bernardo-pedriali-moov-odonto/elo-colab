import { Link } from "wouter";

export default function NotFound() {
  return (
    <main className="flex min-h-[100dvh] w-full items-center justify-center bg-[#F7F5F2] px-6 text-[#514B46]">
      <div className="w-full max-w-md border border-[#D0C7BE] bg-white p-8 text-center">
        <p className="editorial-label">ERRO 404</p>
        <h1 className="mt-4 text-3xl font-light tracking-[-.03em]">
          Página não encontrada
        </h1>
        <p className="mt-3 text-sm leading-6 text-[#7A7069]">
          O endereço que você acessou não existe ou foi movido.
        </p>
        <Link
          href="/"
          className="elo-cta mt-7 inline-flex items-center justify-center rounded-sm bg-[#B28A67] px-6 py-3.5 text-[10px] font-medium uppercase tracking-[.14em] text-[#F7F5F2] transition-colors hover:bg-[#9C7756] focus-ring"
        >
          Voltar para a página inicial
        </Link>
      </div>
    </main>
  );
}
