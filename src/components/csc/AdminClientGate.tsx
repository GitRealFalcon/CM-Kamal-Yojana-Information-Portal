'use client';

import { useEffect, useState } from 'react';
import { DEFAULT_SERVICES, DEFAULT_SETTINGS, type CscService, type SiteSettings } from '@/lib/business';
import { createBrowserSupabase, isSupabaseConfigured } from '@/lib/supabase';
import { AdminDashboard } from './AdminDashboard';
import { AdminLoginForm } from './AdminLoginForm';

export function AdminClientGate() {
  const [checking, setChecking] = useState(true);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);
  const [services, setServices] = useState<CscService[]>(DEFAULT_SERVICES);
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SETTINGS);
  const configured = isSupabaseConfigured();

  useEffect(() => {
    let active = true;
    const db = createBrowserSupabase();
    if (!db) {
      Promise.resolve().then(() => {
        if (active) setChecking(false);
      });
      return () => {
        active = false;
      };
    }

    db.auth
      .getSession()
      .then(async ({ data }) => {
        if (!active) return;
        const user = data.session?.user;
        if (!user) {
          setChecking(false);
          return;
        }
        const { data: profile } = await db
          .from('csc_profiles')
          .select('role')
          .eq('id', user.id)
          .maybeSingle();

        if (profile?.role !== 'admin') {
          setChecking(false);
          return;
        }

        const [{ data: srvData }, { data: setData }] = await Promise.all([
          db.from('csc_services').select('*').order('sort_order', { ascending: true }),
          db.from('csc_settings').select('*').eq('id', 'default').maybeSingle(),
        ]);

        if (!active) return;
        if (srvData && srvData.length > 0) {
          setServices(
            srvData.map((row) => ({
              id: String(row.id),
              slug: String(row.slug),
              category: row.category,
              titleHi: String(row.title_hi),
              titleEn: String(row.title_en),
              descriptionHi: String(row.description_hi),
              descriptionEn: String(row.description_en),
              iconName: String(row.icon_name ?? 'FileText'),
              requiresAuthorizationNote: Boolean(row.requires_authorization_note),
              authorizationNoteHi: String(row.authorization_note_hi ?? ''),
              authorizationNoteEn: String(row.authorization_note_en ?? ''),
              isActive: Boolean(row.is_active),
              isPopular: Boolean(row.is_popular),
              sortOrder: Number(row.sort_order ?? 100),
            })),
          );
        }
        if (setData) {
          setSettings({
            id: 'default',
            centreName: String(setData.centre_name ?? DEFAULT_SETTINGS.centreName),
            ownerName: String(setData.owner_name ?? DEFAULT_SETTINGS.ownerName),
            phone: String(setData.phone ?? DEFAULT_SETTINGS.phone),
            whatsapp: String(setData.whatsapp ?? DEFAULT_SETTINGS.whatsapp),
            email: String(setData.email ?? ''),
            websiteUrl: String(setData.website_url ?? DEFAULT_SETTINGS.websiteUrl),
            addressHi: String(setData.address_hi ?? DEFAULT_SETTINGS.addressHi),
            addressEn: String(setData.address_en ?? DEFAULT_SETTINGS.addressEn),
            googleMapsUrl: String(setData.google_maps_url ?? ''),
            googleBusinessProfileUrl: String(setData.google_business_profile_url ?? ''),
            businessHoursHi: String(setData.business_hours_hi ?? DEFAULT_SETTINGS.businessHoursHi),
            businessHoursEn: String(setData.business_hours_en ?? DEFAULT_SETTINGS.businessHoursEn),
            heroHeadlineHi: String(setData.hero_headline_hi ?? DEFAULT_SETTINGS.heroHeadlineHi),
            heroHeadlineEn: String(setData.hero_headline_en ?? DEFAULT_SETTINGS.heroHeadlineEn),
            heroSubtitleHi: String(setData.hero_subtitle_hi ?? DEFAULT_SETTINGS.heroSubtitleHi),
            heroSubtitleEn: String(setData.hero_subtitle_en ?? DEFAULT_SETTINGS.heroSubtitleEn),
          });
        }
        setAdminEmail(user.email || 'Admin');
        setChecking(false);
      })
      .catch(() => {
        if (active) setChecking(false);
      });

    return () => {
      active = false;
    };
  }, []);

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100 text-sm text-slate-600">
        Loading Admin...
      </div>
    );
  }

  if (!adminEmail) {
    return (
      <AdminLoginForm
        supabaseConfigured={configured}
        onSignedIn={(email) => setAdminEmail(email)}
      />
    );
  }

  return (
    <AdminDashboard
      adminEmail={adminEmail}
      initialServices={services}
      initialSettings={settings}
      onSignedOut={() => setAdminEmail(null)}
    />
  );
}
