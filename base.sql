-- Remplace les deux e-mails puis exécute dans Supabase > SQL Editor
create table docs (path text primary key, data jsonb not null);
alter table docs enable row level security;
create policy "les deux colocs" on docs for all to authenticated
  using (auth.jwt()->>'email' in ('skiidy@hotmail.fr','skimonleskimo@gmail.com'))
  with check (auth.jwt()->>'email' in ('skiidy@hotmail.fr','skimonleskimo@gmail.com'));
grant select, insert, update, delete on docs to authenticated;
notify pgrst, 'reload schema';
select 'Table docs prête' as resultat, count(*) from docs;
