import Link from "next/link";
import { supabase, AREAS, TIPOS, STATUS } from "@/lib/supabase";
import VoteButton from "@/components/VoteButton";

export const revalidate = 60;

export default async function Home({ searchParams }: { searchParams: Promise<{ area?: string }> }) {
  const { area } = await searchParams;
  let q = supabase.from("relatos").select("*").order("apoios", { ascending: false }).limit(30);
  if (area) q = q.eq("area", area);
  const { data: relatos } = await q;

  return (
    <>
      <section className="hero">
        <h1>O que precisa melhorar no campus Guamá?</h1>
        <p>Conte o problema, proponha a solução e veja quantos colegas passam pelo mesmo.</p>
      </section>
      <nav className="filtros">
        <Link href="/" className={!area ? "ativo" : ""}>Tudo</Link>
        {AREAS.map((a) => (
          <Link key={a} href={`/?area=${encodeURIComponent(a)}`} className={area === a ? "ativo" : ""}>{a}</Link>
        ))}
      </nav>
      <section className="feed">
        {!relatos?.length && <p>Nenhum relato publicado nesta área ainda. <Link href="/novo">Envie o primeiro.</Link></p>}
        {relatos?.map((r) => (
          <article key={r.id} className="card" data-tipo={r.tipo}>
            <small>{TIPOS[r.tipo as keyof typeof TIPOS]} em {r.area}{r.local ? `, ${r.local}` : ""} – {STATUS[r.status]}</small>
            <h2>{r.titulo}</h2>
            <p>{r.texto}</p>
            <VoteButton id={r.id} apoios={r.apoios} />
          </article>
        ))}
      </section>
    </>
  );
}
