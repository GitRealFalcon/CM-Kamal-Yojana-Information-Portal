'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Download,
  LogOut,
  Phone,
  MessageCircle,
  Trash2,
  Plus,
  Save,
  RefreshCw,
} from 'lucide-react';
import {
  SERVICE_CATEGORY_LABELS,
  STATUS_LABELS,
  buildTelLink,
  buildWhatsAppLink,
  type CscService,
  type EnquiryStatus,
  type LeadEnquiry,
  type ServiceCategory,
  type SiteSettings,
} from '@/lib/business';
import { sanitizeText } from '@/lib/csc-schemas';
import { createBrowserSupabase } from '@/lib/supabase';

interface AdminDashboardProps {
  adminEmail: string;
  initialServices: CscService[];
  initialSettings: SiteSettings;
  onSignedOut?: () => void;
}

interface LeadStats {
  total: number;
  new: number;
  contacted: number;
  in_progress: number;
  completed: number;
  cancelled: number;
}

function escapeCsvCell(value: unknown): string {
  let str = String(value ?? '').replace(/\r?\n/g, ' ');
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  return `"${str.replace(/"/g, '""')}"`;
}

export function AdminDashboard({
  adminEmail,
  initialServices,
  initialSettings,
  onSignedOut,
}: AdminDashboardProps) {
  const [tab, setTab] = useState<'leads' | 'services' | 'settings'>('leads');
  const [enquiries, setEnquiries] = useState<LeadEnquiry[]>([]);
  const [stats, setStats] = useState<LeadStats>({
    total: 0,
    new: 0,
    contacted: 0,
    in_progress: 0,
    completed: 0,
    cancelled: 0,
  });
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [serviceFilter, setServiceFilter] = useState<string>('all');
  const [loadingLeads, setLoadingLeads] = useState(true);
  const [toast, setToast] = useState<string | null>(null);

  const [services, setServices] = useState<CscService[]>(initialServices);
  const [newService, setNewService] = useState({
    slug: '',
    category: 'document_services' as ServiceCategory,
    titleHi: '',
    titleEn: '',
    descriptionHi: '',
    descriptionEn: '',
    iconName: 'FileText',
    requiresAuthorizationNote: false,
    authorizationNoteHi: '',
    authorizationNoteEn: '',
    isActive: true,
    isPopular: false,
    sortOrder: 150,
  });

  const [settings, setSettings] = useState<SiteSettings>(initialSettings);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const fetchLeads = useCallback(async () => {
    const db = createBrowserSupabase();
    if (!db) return { rows: [] as LeadEnquiry[], nextStats: { total: 0, new: 0, contacted: 0, in_progress: 0, completed: 0, cancelled: 0 } };

    let query = db
      .from('csc_enquiries')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(500);

    if (statusFilter !== 'all') query = query.eq('status', statusFilter);
    if (serviceFilter !== 'all') query = query.eq('service_slug', serviceFilter);

    const [{ data }, { data: allStatuses }] = await Promise.all([
      query,
      db.from('csc_enquiries').select('status'),
    ]);

    const rows: LeadEnquiry[] = (data ?? []).map((r) => ({
      id: String(r.id),
      customerName: String(r.customer_name),
      phone: String(r.phone),
      serviceSlug: String(r.service_slug),
      serviceName: String(r.service_name),
      preferredContact: r.preferred_contact === 'call' ? 'call' : 'whatsapp',
      message: String(r.message ?? ''),
      consentGiven: Boolean(r.consent_given),
      status: String(r.status) as EnquiryStatus,
      internalNotes: String(r.internal_notes ?? ''),
      sourcePage: String(r.source_page ?? '/'),
      createdAt: String(r.created_at),
      updatedAt: String(r.updated_at),
    }));

    const nextStats: LeadStats = {
      total: allStatuses?.length ?? 0,
      new: 0,
      contacted: 0,
      in_progress: 0,
      completed: 0,
      cancelled: 0,
    };
    for (const row of allStatuses ?? []) {
      const s = String(row.status) as keyof LeadStats;
      if (s in nextStats && s !== 'total') nextStats[s] += 1;
    }

    return { rows, nextStats };
  }, [statusFilter, serviceFilter]);

  useEffect(() => {
    let active = true;
    fetchLeads()
      .then(({ rows, nextStats }) => {
        if (!active) return;
        setEnquiries(rows);
        setStats(nextStats);
      })
      .finally(() => {
        if (active) setLoadingLeads(false);
      });
    return () => {
      active = false;
    };
  }, [fetchLeads]);

  const reloadLeads = async () => {
    setLoadingLeads(true);
    try {
      const { rows, nextStats } = await fetchLeads();
      setEnquiries(rows);
      setStats(nextStats);
    } finally {
      setLoadingLeads(false);
    }
  };

  const handleLogout = async () => {
    const db = createBrowserSupabase();
    if (db) await db.auth.signOut();
    if (onSignedOut) onSignedOut();
  };

  const updateEnquiry = async (id: string, patch: { status?: EnquiryStatus; internalNotes?: string }) => {
    const db = createBrowserSupabase();
    if (!db) return;
    const dbPatch: Record<string, unknown> = { updated_at: new Date().toISOString() };
    if (patch.status !== undefined) dbPatch.status = patch.status;
    if (patch.internalNotes !== undefined) {
      dbPatch.internal_notes = sanitizeText(patch.internalNotes, 1000);
    }
    const { error } = await db.from('csc_enquiries').update(dbPatch).eq('id', id);
    if (!error) {
      showToast('Enquiry updated.');
      reloadLeads();
    } else {
      showToast('Failed to update enquiry.');
    }
  };

  const deleteEnquiry = async (id: string) => {
    if (!window.confirm('Delete this lead permanently?')) return;
    const db = createBrowserSupabase();
    if (!db) return;
    const { error } = await db.from('csc_enquiries').delete().eq('id', id);
    if (!error) {
      showToast('Lead deleted.');
      reloadLeads();
    }
  };

  const exportCsv = () => {
    const headers = [
      'ID',
      'Created At',
      'Customer Name',
      'Phone',
      'Service',
      'Preferred Contact',
      'Status',
      'Message',
      'Internal Notes',
      'Source Page',
    ];
    const rows = enquiries.map((r) =>
      [
        r.id,
        r.createdAt,
        r.customerName,
        r.phone,
        r.serviceName,
        r.preferredContact,
        r.status,
        r.message,
        r.internalNotes,
        r.sourcePage,
      ]
        .map(escapeCsvCell)
        .join(','),
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `city-connect-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const saveService = async (srv: Partial<CscService> & { slug: string; titleHi: string; titleEn: string }) => {
    const db = createBrowserSupabase();
    if (!db) return false;
    const id = srv.id || `srv-${Date.now()}`;
    const { error } = await db.from('csc_services').upsert({
      id,
      slug: srv.slug,
      category: srv.category ?? 'document_services',
      title_hi: sanitizeText(srv.titleHi, 160),
      title_en: sanitizeText(srv.titleEn, 160),
      description_hi: sanitizeText(srv.descriptionHi || '', 500),
      description_en: sanitizeText(srv.descriptionEn || '', 500),
      icon_name: sanitizeText(srv.iconName || 'FileText', 40),
      requires_authorization_note: Boolean(srv.requiresAuthorizationNote),
      authorization_note_hi: sanitizeText(srv.authorizationNoteHi || '', 300),
      authorization_note_en: sanitizeText(srv.authorizationNoteEn || '', 300),
      is_active: srv.isActive ?? true,
      is_popular: srv.isPopular ?? false,
      sort_order: srv.sortOrder ?? 100,
      updated_at: new Date().toISOString(),
    });
    if (!error) {
      showToast('Service saved.');
      const { data } = await db.from('csc_services').select('*').order('sort_order', { ascending: true });
      if (data) {
        setServices(
          data.map((row) => ({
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
      return true;
    }
    showToast('Failed to save service.');
    return false;
  };

  const deleteService = async (id: string) => {
    if (!window.confirm('Delete this service?')) return;
    const db = createBrowserSupabase();
    if (!db) return;
    const { error } = await db.from('csc_services').delete().eq('id', id);
    if (!error) {
      setServices((prev) => prev.filter((s) => s.id !== id));
      showToast('Service deleted.');
    }
  };

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    const db = createBrowserSupabase();
    if (!db) return;
    const { error } = await db.from('csc_settings').upsert({
      id: 'default',
      centre_name: sanitizeText(settings.centreName, 80),
      owner_name: sanitizeText(settings.ownerName, 80),
      phone: settings.phone.replace(/\D/g, '').slice(-10),
      whatsapp: settings.whatsapp.replace(/\D/g, ''),
      email: settings.email.trim(),
      website_url: settings.websiteUrl.trim(),
      address_hi: sanitizeText(settings.addressHi, 300),
      address_en: sanitizeText(settings.addressEn, 300),
      google_maps_url: settings.googleMapsUrl.trim(),
      google_business_profile_url: settings.googleBusinessProfileUrl.trim(),
      business_hours_hi: sanitizeText(settings.businessHoursHi, 200),
      business_hours_en: sanitizeText(settings.businessHoursEn, 200),
      hero_headline_hi: sanitizeText(settings.heroHeadlineHi, 200),
      hero_headline_en: sanitizeText(settings.heroHeadlineEn, 200),
      hero_subtitle_hi: sanitizeText(settings.heroSubtitleHi, 400),
      hero_subtitle_en: sanitizeText(settings.heroSubtitleEn, 400),
      updated_at: new Date().toISOString(),
    });
    if (!error) {
      showToast('Settings saved successfully.');
    } else {
      showToast('Failed to save settings.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
        <div className="container-editorial flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0F4C81] text-white font-bold text-sm">
              CC
            </div>
            <div className="min-w-0">
              <p className="truncate font-bold text-[#0F2A44] text-sm sm:text-base">
                City Connect Admin
              </p>
              <p className="truncate text-xs text-slate-500">{adminEmail}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/" className="hidden sm:inline-flex min-h-[36px] items-center rounded-lg border border-slate-300 px-3 text-xs font-medium hover:bg-slate-100">
              View Website
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-300 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="container-editorial py-8 space-y-6">
        {toast ? (
          <div role="status" className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-900">
            {toast}
          </div>
        ) : null}

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { label: 'Total Leads', value: stats.total, cls: 'text-[#0F2A44]' },
            { label: 'New', value: stats.new, cls: 'text-blue-700' },
            { label: 'Contacted', value: stats.contacted, cls: 'text-amber-700' },
            { label: 'In Progress', value: stats.in_progress, cls: 'text-purple-700' },
            { label: 'Completed', value: stats.completed, cls: 'text-emerald-700' },
            { label: 'Cancelled', value: stats.cancelled, cls: 'text-slate-600' },
          ].map((s) => (
            <div key={s.label} className="rounded-xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-medium text-slate-500">{s.label}</p>
              <p className={`mt-1 text-2xl font-bold ${s.cls}`}>{s.value}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
          {([
            ['leads', 'Customer Leads'],
            ['services', 'Manage Services'],
            ['settings', 'Business Settings & Homepage'],
          ] as const).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`min-h-[40px] rounded-lg px-4 text-sm font-semibold transition-colors ${
                tab === key
                  ? 'bg-[#0F4C81] text-white'
                  : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {tab === 'leads' ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4">
              <div className="flex flex-wrap items-center gap-3">
                <select
                  aria-label="Filter by status"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="min-h-[38px] rounded-lg border border-slate-300 bg-white px-3 text-sm"
                >
                  <option value="all">All Statuses</option>
                  {(Object.keys(STATUS_LABELS) as EnquiryStatus[]).map((st) => (
                    <option key={st} value={st}>{STATUS_LABELS[st].en}</option>
                  ))}
                </select>
                <select
                  aria-label="Filter by service"
                  value={serviceFilter}
                  onChange={(e) => setServiceFilter(e.target.value)}
                  className="min-h-[38px] rounded-lg border border-slate-300 bg-white px-3 text-sm"
                >
                  <option value="all">All Services</option>
                  {services.map((srv) => (
                    <option key={srv.slug} value={srv.slug}>{srv.titleEn}</option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={reloadLeads}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 px-3 text-sm hover:bg-slate-100"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Refresh</span>
                </button>
              </div>
              <button
                type="button"
                onClick={exportCsv}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#15803D] px-4 text-sm font-semibold text-white hover:bg-[#166534]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Export CSV</span>
              </button>
            </div>

            {loadingLeads ? (
              <p className="py-8 text-center text-sm text-slate-500">Loading enquiries...</p>
            ) : enquiries.length === 0 ? (
              <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
                No customer enquiries found for the selected filters.
              </div>
            ) : (
              <div className="space-y-3">
                {enquiries.map((lead) => (
                  <LeadCard
                    key={lead.id}
                    lead={lead}
                    whatsappNumber={settings.whatsapp}
                    onUpdate={updateEnquiry}
                    onDelete={deleteEnquiry}
                  />
                ))}
              </div>
            )}
          </div>
        ) : null}

        {tab === 'services' ? (
          <div className="space-y-6">
            <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
              <h2 className="text-lg font-bold text-[#0F2A44]">Add New Service</h2>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                <input
                  placeholder="Slug (e.g. passport-assistance)"
                  value={newService.slug}
                  onChange={(e) => setNewService((p) => ({ ...p, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-') }))}
                  className="min-h-[40px] rounded-lg border border-slate-300 px-3 text-sm"
                />
                <select
                  value={newService.category}
                  onChange={(e) => setNewService((p) => ({ ...p, category: e.target.value as ServiceCategory }))}
                  className="min-h-[40px] rounded-lg border border-slate-300 bg-white px-3 text-sm"
                >
                  {(Object.keys(SERVICE_CATEGORY_LABELS) as ServiceCategory[]).map((cat) => (
                    <option key={cat} value={cat}>{SERVICE_CATEGORY_LABELS[cat].en}</option>
                  ))}
                </select>
                <input
                  placeholder="Title (Hindi)"
                  value={newService.titleHi}
                  onChange={(e) => setNewService((p) => ({ ...p, titleHi: e.target.value }))}
                  className="min-h-[40px] rounded-lg border border-slate-300 px-3 text-sm"
                />
                <input
                  placeholder="Title (English)"
                  value={newService.titleEn}
                  onChange={(e) => setNewService((p) => ({ ...p, titleEn: e.target.value }))}
                  className="min-h-[40px] rounded-lg border border-slate-300 px-3 text-sm"
                />
                <input
                  placeholder="Description (Hindi)"
                  value={newService.descriptionHi}
                  onChange={(e) => setNewService((p) => ({ ...p, descriptionHi: e.target.value }))}
                  className="min-h-[40px] rounded-lg border border-slate-300 px-3 text-sm"
                />
                <input
                  placeholder="Description (English)"
                  value={newService.descriptionEn}
                  onChange={(e) => setNewService((p) => ({ ...p, descriptionEn: e.target.value }))}
                  className="min-h-[40px] rounded-lg border border-slate-300 px-3 text-sm"
                />
              </div>
              <button
                type="button"
                onClick={async () => {
                  const ok = await saveService(newService);
                  if (ok) {
                    setNewService({
                      slug: '',
                      category: 'document_services',
                      titleHi: '',
                      titleEn: '',
                      descriptionHi: '',
                      descriptionEn: '',
                      iconName: 'FileText',
                      requiresAuthorizationNote: false,
                      authorizationNoteHi: '',
                      authorizationNoteEn: '',
                      isActive: true,
                      isPopular: false,
                      sortOrder: 150,
                    });
                  }
                }}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#0F4C81] px-4 text-sm font-semibold text-white hover:bg-[#0B3A63]"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>Save Service</span>
              </button>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
              <table className="w-full min-w-[640px] text-sm">
                <thead className="bg-slate-50 text-left text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Service</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Active</th>
                    <th className="px-4 py-3">Popular</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {services.map((srv) => (
                    <tr key={srv.id}>
                      <td className="px-4 py-3">
                        <p className="font-semibold text-[#0F2A44]">{srv.titleEn}</p>
                        <p className="text-xs text-slate-500">{srv.titleHi}</p>
                      </td>
                      <td className="px-4 py-3 text-xs text-slate-600">
                        {SERVICE_CATEGORY_LABELS[srv.category]?.en}
                      </td>
                      <td className="px-4 py-3">
                        <input
                          type="checkbox"
                          aria-label={`Active ${srv.titleEn}`}
                          checked={srv.isActive}
                          onChange={(e) => saveService({ ...srv, isActive: e.target.checked })}
                        />
                      </td>
                      <td className="px-4 py-3">
                        <input
                          type="checkbox"
                          aria-label={`Popular ${srv.titleEn}`}
                          checked={srv.isPopular}
                          onChange={(e) => saveService({ ...srv, isPopular: e.target.checked })}
                        />
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => deleteService(srv.id)}
                          aria-label={`Delete ${srv.titleEn}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : null}

        {tab === 'settings' ? (
          <form onSubmit={saveSettings} className="rounded-xl border border-slate-200 bg-white p-6 space-y-5">
            <h2 className="text-lg font-bold text-[#0F2A44]">
              Business Details, Hours &amp; Homepage Content
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {([
                ['centreName', 'Centre Name'],
                ['ownerName', 'Owner Name'],
                ['phone', 'Phone (10 digits)'],
                ['whatsapp', 'WhatsApp Number (with 91)'],
                ['email', 'Verified Contact Email (optional)'],
                ['websiteUrl', 'Website URL'],
                ['addressHi', 'Street Address (Hindi)'],
                ['addressEn', 'Street Address (English)'],
                ['googleMapsUrl', 'Google Maps URL (https://...)'],
                ['googleBusinessProfileUrl', 'Google Business Profile URL (https://...)'],
                ['businessHoursHi', 'Business Hours (Hindi)'],
                ['businessHoursEn', 'Business Hours (English)'],
                ['heroHeadlineHi', 'Homepage Headline (Hindi)'],
                ['heroHeadlineEn', 'Homepage Headline (English)'],
                ['heroSubtitleHi', 'Homepage Intro (Hindi)'],
                ['heroSubtitleEn', 'Homepage Intro (English)'],
              ] as const).map(([key, label]) => (
                <div key={key}>
                  <label htmlFor={`set-${key}`} className="mb-1 block text-xs font-semibold text-slate-700">
                    {label}
                  </label>
                  <input
                    id={`set-${key}`}
                    value={String(settings[key] ?? '')}
                    onChange={(e) => setSettings((prev) => ({ ...prev, [key]: e.target.value }))}
                    className="w-full min-h-[40px] rounded-lg border border-slate-300 px-3 text-sm"
                  />
                </div>
              ))}
            </div>
            <button
              type="submit"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F4C81] px-6 text-sm font-semibold text-white hover:bg-[#0B3A63]"
            >
              <Save className="h-4 w-4" aria-hidden="true" />
              <span>Save Settings</span>
            </button>
          </form>
        ) : null}
      </main>
    </div>
  );
}

function LeadCard({
  lead,
  whatsappNumber,
  onUpdate,
  onDelete,
}: {
  lead: LeadEnquiry;
  whatsappNumber: string;
  onUpdate: (id: string, patch: { status?: EnquiryStatus; internalNotes?: string }) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}) {
  const [notes, setNotes] = useState(lead.internalNotes);
  const waHref = buildWhatsAppLink(
    lead.phone || whatsappNumber,
    `नमस्ते ${lead.customerName}! City Connect CSC से आपके "${lead.serviceName}" अनुरोध के संबंध में संपर्क कर रहे हैं।`,
  );

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-base font-bold text-[#0F2A44]">{lead.customerName}</p>
          <p className="text-xs text-slate-500">
            {lead.serviceName} · Preferred: <strong>{lead.preferredContact}</strong> ·{' '}
            {new Date(lead.createdAt).toLocaleString('en-IN')}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label={`Status for ${lead.customerName}`}
            value={lead.status}
            onChange={(e) => onUpdate(lead.id, { status: e.target.value as EnquiryStatus })}
            className={`min-h-[34px] rounded-lg border px-2.5 text-xs font-semibold ${STATUS_LABELS[lead.status]?.className || ''}`}
          >
            {(Object.keys(STATUS_LABELS) as EnquiryStatus[]).map((st) => (
              <option key={st} value={st}>{STATUS_LABELS[st].en}</option>
            ))}
          </select>
          <a
            href={buildTelLink(lead.phone)}
            className="inline-flex min-h-[34px] items-center gap-1 rounded-lg bg-[#0F4C81] px-2.5 text-xs font-semibold text-white"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{lead.phone}</span>
          </a>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[34px] items-center gap-1 rounded-lg bg-[#15803D] px-2.5 text-xs font-semibold text-white"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => onDelete(lead.id)}
            aria-label={`Delete lead ${lead.customerName}`}
            className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {lead.message ? (
        <p className="rounded-lg bg-slate-50 p-3 text-sm text-slate-700">{lead.message}</p>
      ) : null}

      <div className="flex flex-col sm:flex-row gap-2">
        <input
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Add internal follow-up notes..."
          className="flex-1 min-h-[36px] rounded-lg border border-slate-300 px-3 text-xs"
        />
        <button
          type="button"
          onClick={() => onUpdate(lead.id, { internalNotes: notes })}
          className="min-h-[36px] rounded-lg border border-slate-300 px-3 text-xs font-semibold hover:bg-slate-100"
        >
          Save Note
        </button>
      </div>
    </div>
  );
}
