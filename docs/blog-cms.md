# Journal CMS

Posts are written at **https://yrdly.ng/studio** and stored in the shared Supabase project
(`public.blog_posts`). The public blog (`/blog`, `/blog/[slug]`, sitemap) shows published posts
first, then the built-in articles in `app/blog/articles-*.ts`. If the database is unreachable or in
maintenance, only the built-in articles are shown, so the blog never breaks.

## Add an editor

The editor must already have a YRDLY account (email and password sign-in). An administrator runs, in the Supabase SQL editor:

```sql
insert into public.blog_editors (user_id, note)
select id, 'Journal editor' from auth.users where email = 'editor@example.com';
```

Remove access: `delete from public.blog_editors where user_id = '<id>';`

## How it behaves

- Drafts are visible only to editors. Published posts are public.
- Publishing refreshes `/blog`, the post and the sitemap immediately; otherwise pages refresh within 5 minutes.
- A slug is locked after publishing so links keep working. Unpublish to change it.
- Covers are chosen from the images in `public/images` (a database check allows only `/images/...` paths).
- Security: only the allow-list can write (row level security); there is no service key on the website.
- Schema: `supabase/migrations/20261207120000_blog_cms.sql` in the `yrdly-app` repository.
