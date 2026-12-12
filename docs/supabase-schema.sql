-- OPTIONAL FUTURE SUPABASE POSTGRESQL SCHEMA
-- NOT CONNECTED IN V1 (the initial release is a static filesystem portal with zero database).
-- Review and apply only if dynamic editorial workflows are approved later.

CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('viewer', 'author', 'reviewer', 'admin')) DEFAULT 'viewer',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.sources (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  title_hi TEXT,
  issuing_authority TEXT NOT NULL,
  source_type TEXT NOT NULL CHECK (source_type IN (
    'government_order', 'official_portal', 'cm_office', 'department_notice', 'press_release', 'news_report'
  )),
  url TEXT NOT NULL,
  document_number TEXT,
  published_at DATE NOT NULL,
  accessed_at DATE NOT NULL,
  verification_status TEXT NOT NULL CHECK (verification_status IN (
    'verified', 'reported', 'awaiting_confirmation', 'outdated'
  )),
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE public.articles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL,
  language TEXT NOT NULL CHECK (language IN ('hi', 'en')),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL,
  body_mdx TEXT NOT NULL,
  author_id UUID REFERENCES public.profiles(id),
  reviewer_id UUID REFERENCES public.profiles(id),
  editorial_status TEXT NOT NULL CHECK (editorial_status IN (
    'draft', 'review', 'verified', 'published', 'archived'
  )) DEFAULT 'draft',
  verification_status TEXT NOT NULL CHECK (verification_status IN (
    'verified', 'reported', 'awaiting_confirmation', 'outdated'
  )) DEFAULT 'reported',
  translation_slug TEXT,
  published_at TIMESTAMPTZ,
  verified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (language, slug)
);

CREATE TABLE public.article_sources (
  article_id UUID REFERENCES public.articles(id) ON DELETE CASCADE,
  source_id TEXT REFERENCES public.sources(id) ON DELETE RESTRICT,
  PRIMARY KEY (article_id, source_id)
);

CREATE TABLE public.notifications (
  id TEXT PRIMARY KEY,
  title_hi TEXT NOT NULL,
  title_en TEXT NOT NULL,
  summary_hi TEXT NOT NULL,
  summary_en TEXT NOT NULL,
  source_id TEXT REFERENCES public.sources(id),
  verification_status TEXT NOT NULL CHECK (verification_status IN (
    'verified', 'reported', 'awaiting_confirmation', 'outdated'
  )),
  published_at DATE NOT NULL
);

CREATE TABLE public.faqs (
  id TEXT PRIMARY KEY,
  language TEXT NOT NULL CHECK (language IN ('hi', 'en')),
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  verification_status TEXT NOT NULL,
  related_article_slug TEXT
);

CREATE TABLE public.audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id UUID REFERENCES public.profiles(id),
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id TEXT NOT NULL,
  diff JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.article_sources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.faqs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- Public read policies (published content only)
CREATE POLICY "Public read published articles" ON public.articles
  FOR SELECT USING (editorial_status IN ('verified', 'published'));

CREATE POLICY "Public read sources" ON public.sources
  FOR SELECT USING (true);

CREATE POLICY "Public read notifications" ON public.notifications
  FOR SELECT USING (true);

CREATE POLICY "Public read faqs" ON public.faqs
  FOR SELECT USING (true);

-- Strict restriction: audit logs visible only to admins
CREATE POLICY "Admins read audit logs" ON public.audit_logs
  FOR SELECT USING (
    EXISTS (SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin')
  );
