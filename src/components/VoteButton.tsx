"use client";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function VoteButton({ id, apoios }: { id: string; apoios: number }) {
  const [n, setN] = useState(apoios);
  const [feito, setFeito] = useState(false);

  async function apoiar() {
    let d = localStorage.getItem("dispositivo");
    if (!d) { d = crypto.randomUUID(); localStorage.setItem("dispositivo", d); }
    const { data } = await supabase.rpc("apoiar", { p_relato: id, p_dispositivo: d });
    if (typeof data === "number") setN(data);
    setFeito(true);
  }

  return (
    <button className="apoio" onClick={apoiar} disabled={feito}>
      {feito ? "Apoio registrado" : "Isso também acontece comigo"} · {n}
    </button>
  );
}
