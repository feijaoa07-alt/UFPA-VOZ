"use client";
import { useState } from "react";
import { supabase, AREAS, TIPOS } from "@/lib/supabase";

export default function Novo() {
  const [msg, setMsg] = useState("");

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    if (f.get("site")) return; // isca para robôs
    const { error } = await supabase.from("relatos").insert({
      tipo: f.get("tipo"), area: f.get("area"), local: f.get("local") || null,
      titulo: f.get("titulo"), texto: f.get("texto"),
    });
    if (error) return setMsg("Não foi possível enviar. Confira se o título tem 8+ e a descrição 30+ caracteres.");
    form.reset();
    setMsg("Recebido. Seu relato será publicado após revisão.");
  }

  return (
    <form className="form" onSubmit={enviar}>
      <h1>Publicar relato</h1>
      <input name="site" className="isca" tabIndex={-1} autoComplete="off" />
      <label>Tipo <select name="tipo">{Object.entries(TIPOS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></label>
      <label>Área <select name="area">{AREAS.map((a) => <option key={a}>{a}</option>)}</select></label>
      <label>Local no campus <input name="local" maxLength={80} placeholder="Ex.: Biblioteca Central" /></label>
      <label>Título <input name="titulo" required minLength={8} maxLength={120} /></label>
      <label>O que aconteceu e o que deveria melhorar <textarea name="texto" required minLength={30} maxLength={2000} rows={6} /></label>
      <p className="nota">Fale de serviços e estruturas, não de pessoas. Não cite nomes.</p>
      <button className="botao" type="submit">Publicar relato</button>
      {msg && <p role="status" className="aviso">{msg}</p>}
    </form>
  );
}
