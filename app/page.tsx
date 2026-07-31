import Link from "next/link";

export default function Home() {
  return (
    <main className="flex-1">

      <section className=" bg-orange-50 py-10">
        <div className="flex flex-col gap-4 items-center container mx-auto">
          <h1 className="text-5xl font-bold">Receitas bão demais sô</h1>
          <p className="text-xl"> Um monte de receita gostosa pra você fazer em casa, fácil, rápido e saboroso.</p>

          <Link className="bg-orange-500 hover:bg-orange-700 transition-colors text-white font-bold rounded-lg px-3 py-2" href="/receitas">
            Veja Todas as Receitas
          </Link>
        </div>
      </section>


      <section>
        <div className="container mx-auto">
          <h2>Receitas em destaque</h2>

          <Link href="/receitas">
            Ver todas as receitas
          </Link>
        </div>
      </section>
    </main>
  );
}
