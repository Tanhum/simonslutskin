alter table public.artworks
  add column if not exists collection text not null default 'main';

alter table public.artworks
  drop constraint if exists artworks_collection_check;

alter table public.artworks
  add constraint artworks_collection_check
  check (collection in ('main', 'external'));

alter table public.artworks
  alter column description set default '';

alter table public.artworks
  drop constraint if exists artworks_description_check,
  drop constraint if exists artworks_description_collection_check;

alter table public.artworks
  add constraint artworks_description_collection_check
  check (
    (collection = 'main' and char_length(description) between 1 and 1000)
    or (collection = 'external' and char_length(description) between 0 and 1000)
  );
