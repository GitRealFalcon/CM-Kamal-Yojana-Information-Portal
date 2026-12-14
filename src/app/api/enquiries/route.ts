import { NextResponse } from 'next/server';
import { buildWhatsAppLink, DEFAULT_WHATSAPP } from '@/lib/business';
import { EnquiryCreateSchema, sanitizeText } from '@/lib/csc-schemas';
import { checkRateLimit, getClientIp } from '@/lib/rate-limit';
import { createAnonSupabase, createServiceSupabase } from '@/lib/supabase';

const SENSITIVE_PATTERN = /\b\d{12}\b/; // Basic guard against accidental 12-digit Aadhaar entry

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rl = checkRateLimit(`enquiry:${ip}`, 8, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: 'Too many requests. Please try again in a minute.' },
      { status: 429, headers: { 'Retry-After': String(rl.retryAfterSeconds) } },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const parsed = EnquiryCreateSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      { error: firstIssue?.message || 'Please check your enquiry details.' },
      { status: 400 },
    );
  }

  const data = parsed.data;
  const cleanName = sanitizeText(data.customerName, 100);
  const cleanMessage = sanitizeText(data.message, 600);

  if (SENSITIVE_PATTERN.test(cleanMessage)) {
    return NextResponse.json(
      { error: 'For your safety, please do not enter Aadhaar numbers or 12-digit ID numbers in this form.' },
      { status: 400 },
    );
  }

  const whatsappText = `नमस्ते City Connect! मुझे "${data.serviceName}" सेवा के लिए जानकारी चाहिए।\nनाम: ${cleanName}\nमोबाइल: ${data.phone}${cleanMessage ? `\nसंदेश: ${cleanMessage}` : ''}`;
  const whatsappUrl = buildWhatsAppLink(DEFAULT_WHATSAPP, whatsappText);

  const db = createServiceSupabase() ?? createAnonSupabase();
  if (!db) {
    return NextResponse.json(
      {
        error:
          'Database connection is not configured yet. Please contact us directly by phone or WhatsApp at 9760440055.',
        whatsappUrl,
        configured: false,
      },
      { status: 503 },
    );
  }

  const { data: inserted, error } = await db
    .from('csc_enquiries')
    .insert({
      customer_name: cleanName,
      phone: data.phone,
      service_slug: sanitizeText(data.serviceSlug, 120),
      service_name: sanitizeText(data.serviceName, 160),
      preferred_contact: data.preferredContact,
      message: cleanMessage,
      consent_given: true,
      status: 'new',
      source_page: sanitizeText(data.sourcePage || '/', 120),
    })
    .select('id, created_at')
    .single();

  if (error) {
    return NextResponse.json(
      { error: 'Unable to save your enquiry right now. Please call or WhatsApp 9760440055.' },
      { status: 500 },
    );
  }

  // Optional server-side owner notification webhook (never leaks customer data to client logs).
  const webhookUrl = process.env.LEAD_NOTIFICATION_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          event: 'new_csc_enquiry',
          id: inserted.id,
          service: data.serviceName,
          preferredContact: data.preferredContact,
          customerName: cleanName,
          phone: data.phone,
          createdAt: inserted.created_at,
        }),
      });
    } catch {
      // Do not fail customer submission if notification webhook fails.
    }
  }

  return NextResponse.json(
    {
      ok: true,
      id: inserted.id,
      whatsappUrl,
      message: 'Your enquiry has been submitted successfully.',
    },
    { status: 201 },
  );
}
