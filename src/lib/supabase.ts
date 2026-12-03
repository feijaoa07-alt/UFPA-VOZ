import { createClient } from "@supabase/supabase-js";

export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export const AREAS = ["Infraestrutura", "Restaurante Universitário", "Transporte", "Biblioteca", "Segurança", "Internet e Wi-Fi", "Secretaria", "Ensino", "Assistência estudantil"];
export const TIPOS = { reclamacao: "Reclamação", sugestao: "Sugestão", elogio: "Elogio" } as const;
export const STATUS: Record<string, string> = { aprovado: "Em análise", encaminhado: "Encaminhado à UFPA", resolvido: "Resolvido" };
