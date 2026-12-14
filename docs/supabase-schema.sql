-- City Connect CSC Lead Generation Portal — Supabase PostgreSQL Schema
-- Owner: MOHD KASEEM | City: Moradabad, Uttar Pradesh | Domain: cityconnectmbd.com

-- 1. Admin profiles (linked to Supabase Auth users)
CREATE TABLE IF NOT EXISTS public.csc_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('admin', 'staff')) DEFAULT 'staff',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Business & Homepage Settings (single-row editable config)
CREATE TABLE IF NOT EXISTS public.csc_settings (
  id TEXT PRIMARY KEY DEFAULT 'default',
  centre_name TEXT NOT NULL DEFAULT 'City Connect',
  owner_name TEXT NOT NULL DEFAULT 'MOHD KASEEM',
  phone TEXT NOT NULL DEFAULT '9760440055',
  whatsapp TEXT NOT NULL DEFAULT '919760440055',
  email TEXT NOT NULL DEFAULT '',
  website_url TEXT NOT NULL DEFAULT 'https://cityconnectmbd.com',
  address_hi TEXT NOT NULL DEFAULT 'पता एडमिन पैनल से अपडेट करें, मुरादाबाद, उत्तर प्रदेश',
  address_en TEXT NOT NULL DEFAULT 'Update full street address in Admin Panel, Moradabad, Uttar Pradesh',
  google_maps_url TEXT NOT NULL DEFAULT '',
  google_business_profile_url TEXT NOT NULL DEFAULT '',
  business_hours_hi TEXT NOT NULL DEFAULT 'सोमवार–शनिवार: सुबह 9:30 से शाम 7:30 बजे (अपडेट करें)',
  business_hours_en TEXT NOT NULL DEFAULT 'Mon–Sat: 9:30 AM – 7:30 PM (update in Admin)',
  hero_headline_hi TEXT NOT NULL DEFAULT 'आपकी सभी डिजिटल सेवाएं, अब आपके अपने शहर में',
  hero_headline_en TEXT NOT NULL DEFAULT 'All Your Digital & CSC Services, Right Here in Moradabad',
  hero_subtitle_hi TEXT NOT NULL DEFAULT 'सिटी कनेक्ट (City Connect) मुरादाबाद में ऑनलाइन फॉर्म, प्रमाण पत्र, पैन कार्ड, सरकारी योजना सहायता और डिजिटल दस्तावेज़ सेवाओं के लिए आपका स्थानीय सेवा केंद्र है।',
  hero_subtitle_en TEXT NOT NULL DEFAULT 'City Connect is your local digital service centre in Moradabad for online forms, certificates, PAN card assistance, scheme guidance, and document services.',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Manageable CSC Services
CREATE TABLE IF NOT EXISTS public.csc_services (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  category TEXT NOT NULL CHECK (category IN (
    'identity', 'government_schemes', 'certificates', 'jobs_exams', 'banking_utility', 'document_services'
  )),
  title_hi TEXT NOT NULL,
  title_en TEXT NOT NULL,
  description_hi TEXT NOT NULL,
  description_en TEXT NOT NULL,
  icon_name TEXT NOT NULL DEFAULT 'FileText',
  requires_authorization_note BOOLEAN NOT NULL DEFAULT false,
  authorization_note_hi TEXT NOT NULL DEFAULT '',
  authorization_note_en TEXT NOT NULL DEFAULT '',
  is_active BOOLEAN NOT NULL DEFAULT true,
  is_popular BOOLEAN NOT NULL DEFAULT false,
  sort_order INTEGER NOT NULL DEFAULT 100,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Customer Lead Enquiries
CREATE TABLE IF NOT EXISTS public.csc_enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name TEXT NOT NULL CHECK (char_length(customer_name) BETWEEN 2 AND 100),
  phone TEXT NOT NULL CHECK (phone ~ '^[6-9][0-9]{9}$'),
  service_slug TEXT NOT NULL,
  service_name TEXT NOT NULL,
  preferred_contact TEXT NOT NULL CHECK (preferred_contact IN ('whatsapp', 'call')) DEFAULT 'whatsapp',
  message TEXT NOT NULL DEFAULT '' CHECK (char_length(message) <= 600),
  consent_given BOOLEAN NOT NULL CHECK (consent_given = true),
  status TEXT NOT NULL CHECK (status IN ('new', 'contacted', 'in_progress', 'completed', 'cancelled')) DEFAULT 'new',
  internal_notes TEXT NOT NULL DEFAULT '' CHECK (char_length(internal_notes) <= 1000),
  source_page TEXT NOT NULL DEFAULT '/',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_csc_enquiries_status ON public.csc_enquiries(status);
CREATE INDEX IF NOT EXISTS idx_csc_enquiries_service ON public.csc_enquiries(service_slug);
CREATE INDEX IF NOT EXISTS idx_csc_enquiries_created_at ON public.csc_enquiries(created_at DESC);

-- Enable Row Level Security (RLS)
ALTER TABLE public.csc_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.csc_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.csc_services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.csc_enquiries ENABLE ROW LEVEL SECURITY;

-- Public read access for non-sensitive settings & active services only
CREATE POLICY "Public read csc_settings" ON public.csc_settings
  FOR SELECT USING (true);

CREATE POLICY "Public read active csc_services" ON public.csc_services
  FOR SELECT USING (is_active = true);

-- Anonymous visitors may INSERT enquiries only (never SELECT/UPDATE/DELETE)
CREATE POLICY "Public insert csc_enquiries" ON public.csc_enquiries
  FOR INSERT WITH CHECK (consent_given = true);

-- Admins can read/update/delete enquiries, services, and settings
CREATE POLICY "Admins manage csc_enquiries" ON public.csc_enquiries
  FOR ALL USING (
    EXISTS (SELECT 1 FROM public.csc_profiles WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Admins manage csc_services" ON public.csc_services
  FOR ALL USING (
    EXISTS (SELECT 1 FROM public.csc_profiles WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Admins manage csc_settings" ON public.csc_settings
  FOR ALL USING (
    EXISTS (SELECT 1 FROM public.csc_profiles WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Users read own profile" ON public.csc_profiles
  FOR SELECT USING (id = auth.uid());

-- Seed default settings row
INSERT INTO public.csc_settings (id) VALUES ('default')
ON CONFLICT (id) DO NOTHING;
