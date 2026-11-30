# TechSphere

**Learn. Code. Create. Share.**

TechSphere is a responsive, multi-page technical learning and blogging starter. The pages are separate URLs and share a common responsive navigation, theme switcher, and authentication dialog:

- `index.html` — homepage, topics, featured sample articles/authors, newsletter
- `explore.html` — topic directory linking to separate topic pages
- `category-python.html` — dedicated Python article page; each topic has its own page
- `tutorials.html` — searchable course catalog and enrollment
- `coding.html` — daily question and sandboxed HTML/CSS/JavaScript preview
- `community.html` — discussions
- `write.html` — publish and save article drafts
- `dashboard.html` — enrollments, your articles, reading and quiz progress, coding practice stats, and achievements
- `bookmarks.html` — saved articles

## Local setup

Requirements: Node.js 20+ and a Supabase project.

1. In Supabase, run [`supabase/schema.sql`](supabase/schema.sql) in the SQL Editor.
2. Configure the API server:

   ```powershell
   Set-Location backend
   Copy-Item .env.example .env
   ```

   Set `SUPABASE_URL` and `SUPABASE_ANON_KEY` in `backend/.env` for frontend authentication and database access. The server exposes only these public values through `GET /api/config`; browser database requests use the anon key and are protected by the schema's row-level security policies. Set `SUPABASE_SERVICE_ROLE_KEY` only on the server if you want Supabase-backed newsletter signup. Never put the service-role key in frontend code or commit `.env`.
4. Install and start the Express server:

   ```powershell
   npm.cmd install
   npm.cmd start
   ```

5. Open `http://localhost:3000`. Add that origin to the Supabase Auth URL configuration.

The server exposes `GET /api/health`, `GET /api/config`, and a rate-limited `POST /api/newsletter`. The coding page's HTML/CSS/JavaScript preview runs in a sandboxed iframe and is never executed by the server.

## Implemented with Supabase configured

- Email/password sign-up, login, password reset, and logout. Auth sessions persist and restore after reloads in the same browser; users sign in separately on each device.
- Course browsing, search, topic filters, enrollment, and dashboard progress.
- A 14-course tutorial preview with working topic links, search, and filters even before Supabase is configured.
- Article publishing, drafts, editing, deletion, article likes, bookmarks, and sharing.
- Article-specific multiple-choice quizzes for the built-in sample guides.
- Browser-local tracking of articles read, topic quiz attempts, best scores, progress, and achievement badges.
- A browser-local sample-guide reading list with dashboard links back to each topic page.
- Community discussion posting and deletion of your own posts.
- Newsletter signup through the Express API.
- Deep navy default theme with a light/dark switch and saved browser preference.
- Twenty-five rotating, scored coding questions (including 15 new questions) plus a sandboxed browser preview. Coding attempts, correct answers, and unique solved questions are saved in the current browser and shown on the dashboard.

The 14 built-in sample guides each include an article-specific quiz, and every topic page has its own local illustration. Reading progress, the sample-guide reading list, quiz progress, coding challenge stats, and achievement badges are saved in the current browser and are not synced between devices. These guides, quizzes, illustrations, homepage article cards, and contributor names are demonstration content. Published community articles, categories, tutorials, discussions, and account data use the configured Supabase project.

The Tutorials page shows local sample learning paths when Supabase is not configured, its course table is empty, or the course query fails. Those cards link to the matching topic guides; account-based course enrollment still requires a working Supabase setup.

## Deployment

Deploy the Node app to a host that supports Node.js 20+, and configure `SUPABASE_URL` and `SUPABASE_ANON_KEY` as server environment variables. Configure `SUPABASE_SERVICE_ROLE_KEY` only if using the server-side newsletter integration. Ensure Supabase Auth redirect URLs include the deployed origin. Do not deploy `.env`.

This starter still needs a React/Vite migration and additional requested production features, including comment threads/replies, user profile management and avatars, follow/notifications, challenge history/leaderboards, and the admin dashboard. Newsletter abuse protection is IP-rate-limited at the API; add CAPTCHA/verification before a public launch.
