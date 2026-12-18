import { createHash } from 'node:crypto';
import { NextResponse } from 'next/server';
import { z } from 'zod';
import { contactSchema } from '@/lib/validations/contact';
import { connectToDatabase } from '@/lib/db/mongoose';
import { rateLimit } from '@/lib/utils/rate-limit';
import { Inquiry } from '@/models/Inquiry';

const MAX_BODY_BYTES = 16 * 1024;
const MIN_FILL_MS = 3000; // humans don't complete the form in under 3 seconds

const json = (body, status = 200, headers) => NextResponse.json(body, { status, headers });

function clientIp(request) {
  const forwarded = request.headers.get('x-forwarded-for');
  return forwarded?.split(',')[0].trim() || request.headers.get('x-real-ip') || 'unknown';
}

const hashIp = (ip) =>
  createHash('sha256').update(`${process.env.IP_HASH_SALT ?? ''}:${ip}`).digest('hex');

export async function POST(request) {
  if (!request.headers.get('content-type')?.includes('application/json')) {
    return json({ ok: false, error: 'Unsupported content type.' }, 415);
  }
  if (Number(request.headers.get('content-length') ?? 0) > MAX_BODY_BYTES) {
    return json({ ok: false, error: 'Request is too large.' }, 413);
  }

  let body;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) return json({ ok: false, error: 'Request is too large.' }, 413);
    body = JSON.parse(raw);
  } catch {
    return json({ ok: false, error: 'Invalid request body.' }, 400);
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return json({ ok: false, error: 'Invalid request body.' }, 400);
  }

  // Spam traps: a filled honeypot or an impossibly fast submission gets a
  // normal-looking success response so bots learn nothing.
  const { website, startedAt, ...fields } = body;
  const elapsed = Date.now() - Number(startedAt);
  if (website || !Number.isFinite(elapsed) || elapsed < MIN_FILL_MS) {
    return json({ ok: true }, 201);
  }

  const ip = clientIp(request);
  const limit = rateLimit(`contact:${ip}`);
  if (!limit.ok) {
    return json(
      { ok: false, error: 'Too many messages in a short time. Please try again later.' },
      429,
      { 'Retry-After': String(limit.retryAfter) },
    );
  }

  const parsed = contactSchema.safeParse(fields);
  if (!parsed.success) {
    return json(
      { ok: false, error: 'Please check the highlighted fields.', fieldErrors: z.flattenError(parsed.error).fieldErrors },
      400,
    );
  }

  if (!process.env.MONGODB_URI) {
    console.error('[contact] MONGODB_URI is not set — inquiry not stored');
    return json({ ok: false, error: 'Our contact form is temporarily unavailable. Please try again shortly.' }, 503);
  }

  try {
    await connectToDatabase();
    // Only validated, string-typed fields reach the database (no operator injection).
    const data = Object.fromEntries(Object.entries(parsed.data).filter(([, v]) => v !== ''));
    await Inquiry.create({
      ...data,
      meta: { ipHash: hashIp(ip), userAgent: request.headers.get('user-agent')?.slice(0, 300) },
    });
    return json({ ok: true }, 201);
  } catch (err) {
    console.error('[contact] failed to store inquiry:', err?.message);
    return json({ ok: false, error: 'Something went wrong on our side. Please try again in a moment.' }, 500);
  }
}
