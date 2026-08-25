create table public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  nome text not null,
  email text not null,
  empresa text,
  telefone text,
  servico text,
  mensagem text,
  created_at timestamptz not null default now()
);

alter table public.contact_submissions enable row level security;

-- Permitir que qualquer visitante envie um orçamento (formulário público)
create policy "Anyone can submit a contact form"
  on public.contact_submissions
  for insert
  to anon, authenticated
  with check (true);

-- Ninguém lê pelo cliente — somente admin via dashboard do backend
-- (sem policy de SELECT = bloqueado para anon/authenticated)

create index contact_submissions_created_at_idx on public.contact_submissions (created_at desc);