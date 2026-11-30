create table if not exists public.courses (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  category text not null,
  level text not null default 'Beginner',
  duration_minutes integer not null default 60 check (duration_minutes > 0),
  published boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id uuid not null references public.courses(id) on delete cascade,
  progress_percent integer not null default 0 check (progress_percent between 0 and 100),
  created_at timestamptz not null default now(),
  unique (user_id, course_id)
);

create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references auth.users(id) on delete cascade,
  author_name text not null default 'TechSphere member',
  title text not null check (char_length(title) between 5 and 140),
  description text not null default '',
  body text not null check (char_length(body) >= 40),
  category text not null,
  status text not null default 'published' check (status in ('draft', 'published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz
);
alter table public.articles
  add column if not exists author_name text not null default 'TechSphere member';

create index if not exists articles_public_feed_idx
  on public.articles (published_at desc) where status = 'published';
create index if not exists articles_author_idx
  on public.articles (author_id, updated_at desc);

create table if not exists public.discussions (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references auth.users(id) on delete cascade,
  author_name text not null default 'TechSphere member',
  body text not null check (char_length(body) between 10 and 1000),
  created_at timestamptz not null default now()
);
alter table public.discussions
  add column if not exists author_name text not null default 'TechSphere member';

create index if not exists discussions_recent_idx on public.discussions (created_at desc);

create table if not exists public.article_likes (
  user_id uuid not null references auth.users(id) on delete cascade,
  article_id uuid not null references public.articles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, article_id)
);

create table if not exists public.bookmarks (
  user_id uuid not null references auth.users(id) on delete cascade,
  article_id uuid not null references public.articles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, article_id)
);

create table if not exists public.newsletter_subscriptions (
  email text primary key check (email ~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$'),
  created_at timestamptz not null default now()
);

alter table public.courses enable row level security;
alter table public.enrollments enable row level security;
alter table public.articles enable row level security;
alter table public.discussions enable row level security;
alter table public.article_likes enable row level security;
alter table public.bookmarks enable row level security;
alter table public.newsletter_subscriptions enable row level security;

drop policy if exists "Anyone can read published courses" on public.courses;
create policy "Anyone can read published courses"
  on public.courses for select
  using (published = true);

drop policy if exists "Users can read their enrollments" on public.enrollments;
create policy "Users can read their enrollments"
  on public.enrollments for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users can enroll themselves" on public.enrollments;
create policy "Users can enroll themselves"
  on public.enrollments for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can update their enrollments" on public.enrollments;
create policy "Users can update their enrollments"
  on public.enrollments for update
  to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Anyone can read published articles" on public.articles;
create policy "Anyone can read published articles"
  on public.articles for select
  using (status = 'published' or auth.uid() = author_id);

drop policy if exists "Users can create their own articles" on public.articles;
create policy "Users can create their own articles"
  on public.articles for insert
  to authenticated
  with check (auth.uid() = author_id);

drop policy if exists "Users can update their own articles" on public.articles;
create policy "Users can update their own articles"
  on public.articles for update
  to authenticated
  using (auth.uid() = author_id)
  with check (auth.uid() = author_id);

drop policy if exists "Users can delete their own articles" on public.articles;
create policy "Users can delete their own articles"
  on public.articles for delete
  to authenticated
  using (auth.uid() = author_id);

drop policy if exists "Anyone can read discussions" on public.discussions;
create policy "Anyone can read discussions"
  on public.discussions for select
  using (true);

drop policy if exists "Users can create their own discussions" on public.discussions;
create policy "Users can create their own discussions"
  on public.discussions for insert
  to authenticated
  with check (auth.uid() = author_id);

drop policy if exists "Users can delete their own discussions" on public.discussions;
create policy "Users can delete their own discussions"
  on public.discussions for delete
  to authenticated
  using (auth.uid() = author_id);

drop policy if exists "Anyone can read article likes" on public.article_likes;
create policy "Anyone can read article likes"
  on public.article_likes for select
  using (true);

drop policy if exists "Users can like articles as themselves" on public.article_likes;
create policy "Users can like articles as themselves"
  on public.article_likes for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can remove their own article likes" on public.article_likes;
create policy "Users can remove their own article likes"
  on public.article_likes for delete
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users can read their own bookmarks" on public.bookmarks;
create policy "Users can read their own bookmarks"
  on public.bookmarks for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users can create their own bookmarks" on public.bookmarks;
create policy "Users can create their own bookmarks"
  on public.bookmarks for insert
  to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete their own bookmarks" on public.bookmarks;
create policy "Users can delete their own bookmarks"
  on public.bookmarks for delete
  to authenticated
  using (auth.uid() = user_id);

insert into public.courses (title, description, category, level, duration_minutes, published)
select seed.title, seed.description, seed.category, seed.level, seed.duration_minutes, true
from (values
  ('Data Structures, Made Clear', 'Build a solid foundation in arrays, trees, graphs, and the ideas behind them.', 'COMPUTER SCIENCE', 'Beginner', 360),
  ('Frontend Foundations', 'Create responsive, accessible interfaces with modern HTML, CSS, and JavaScript.', 'WEB DEVELOPMENT', 'Beginner', 300),
  ('Problem Solving Patterns', 'Learn reusable techniques for approaching coding interview problems with confidence.', 'INTERVIEW PREP', 'Intermediate', 420),
  ('System Design Essentials', 'Understand the building blocks behind reliable, scalable software systems.', 'SYSTEM DESIGN', 'Intermediate', 480)
) as seed(title, description, category, level, duration_minutes)
where not exists (
  select 1 from public.courses existing where existing.title = seed.title
);

insert into public.courses (title, description, category, level, duration_minutes, published)
select seed.title, seed.description, seed.category, seed.level, seed.duration_minutes, true
from (values
  ('C Programming Fundamentals', 'Learn variables, functions, pointers, and memory with clear, hands-on examples.', 'C PROGRAMMING', 'Beginner', 300),
  ('C++ Core Concepts', 'Explore modern C++ syntax, object-oriented design, and the standard library.', 'C++', 'Beginner', 360),
  ('Java Foundations', 'Build a strong base in Java syntax, classes, collections, and common patterns.', 'JAVA', 'Beginner', 360),
  ('Python for Problem Solving', 'Use readable Python to practice core programming and algorithmic thinking.', 'PYTHON', 'Beginner', 300),
  ('Modern JavaScript', 'Understand the language fundamentals behind interactive web applications.', 'JAVASCRIPT', 'Beginner', 300),
  ('React Fundamentals', 'Build component-based interfaces and learn state, props, and effects.', 'REACT.JS', 'Beginner', 360),
  ('Build APIs with Node.js', 'Create server-side applications with Node.js, routing, and asynchronous patterns.', 'NODE.JS', 'Intermediate', 420),
  ('Database Management Essentials', 'Learn relational data modeling, SQL queries, and practical database design.', 'DATABASE MANAGEMENT', 'Beginner', 360),
  ('Artificial Intelligence Fundamentals', 'Get an accessible introduction to AI concepts and real-world applications.', 'ARTIFICIAL INTELLIGENCE', 'Beginner', 300),
  ('Machine Learning Foundations', 'Understand datasets, model training, evaluation, and common ML workflows.', 'MACHINE LEARNING', 'Beginner', 420),
  ('Cloud Computing Basics', 'Explore cloud infrastructure, deployment concepts, and scalable services.', 'CLOUD COMPUTING', 'Beginner', 300)
) as seed(title, description, category, level, duration_minutes)
where not exists (
  select 1 from public.courses existing where existing.title = seed.title
);
