alter table public.vatar_submissions
add column if not exists campaign text;

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conname = 'vatar_submissions_campaign_check'
      and conrelid = 'public.vatar_submissions'::regclass
  ) then
    alter table public.vatar_submissions
    add constraint vatar_submissions_campaign_check
    check (campaign is null or campaign in (
      '30 Trillion', '20 Trillion', '500 Billion',
      '60 Billion', '100 Trillion', '500 Trillion'
    ));
  end if;
end $$;