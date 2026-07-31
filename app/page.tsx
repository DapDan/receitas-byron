import Link from "next/link";

export default function Home() {
  return (
    <main className="flex-1">
      <div className="container mx-auto">
        <section>
          <h1>Receitas bão demais sô</h1>
          <p> Um monte de receita gostosa pra você fazer em casa, fácil, rápido e saboroso.</p>

          <Link href="/receitas">
            Veja Todas as Receitas
          </Link>
        </section>
      </div>
    </main>
  );
}
