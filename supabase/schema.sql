create table relatos (
  id uuid primary key default gen_random_uuid(),
  criado_em timestamptz not null default now(),
  tipo text not null check (tipo in ('reclamacao','sugestao','elogio')),
  area text not null,
  local text,
  titulo text not null check (char_length(titulo) between 8 and 120),
  texto text not null check (char_length(texto) between 30 and 2000),
  status text not null default 'pendente' check (status in ('pendente','aprovado','encaminhado','resolvido','rejeitado')),
  apoios int not null default 0
);
create table apoios (
  relato_id uuid references relatos on delete cascade,
  dispositivo text not null,
  primary key (relato_id, dispositivo)
);
alter table relatos enable row level security;
alter table apoios enable row level security;

create policy "ler publicados" on relatos for select
  using (status in ('aprovado','encaminhado','resolvido'));
create policy "enviar relato" on relatos for insert
  with check (status = 'pendente' and apoios = 0);

create or replace function apoiar(p_relato uuid, p_dispositivo text)
returns int language plpgsql security definer set search_path = public as $$
declare n int;
begin
  if not exists (select 1 from relatos where id = p_relato and status in ('aprovado','encaminhado','resolvido')) then
    raise exception 'relato indisponível';
  end if;
  insert into apoios values (p_relato, p_dispositivo) on conflict do nothing;
  if found then update relatos set apoios = apoios + 1 where id = p_relato; end if;
  select apoios into n from relatos where id = p_relato;
  return n;
end $$;
grant execute on function apoiar(uuid, text) to anon;
