import { createClient } from "@supabase/supabase-js";

// Usa só o endereço raiz do projeto, mesmo que a variável tenha sido colada com /rest/v1 ou com barra no final
const url = new URL(process.env.NEXT_PUBLIC_SUPABASE_URL!.trim()).origin;

export const supabase = createClient(url, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!.trim());

export const AREAS = ["Infraestrutura", "Restaurante Universitário", "Transporte", "Biblioteca", "Segurança", "Internet e Wi-Fi", "Secretaria", "Ensino", "Assistência estudantil"];
export const TIPOS = { reclamacao: "Reclamação", sugestao: "Sugestão", elogio: "Elogio" } as const;
export const STATUS: Record<string, string> = { aprovado: "Em análise", encaminhado: "Encaminhado à UFPA", resolvido: "Resolvido" };
