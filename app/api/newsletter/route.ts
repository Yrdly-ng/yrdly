import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { sendWelcomeEmail, subscribeNewsletterContact } from '@/lib/resend-email';
import { checkRateLimit, recordRateLimit } from '@/lib/supabase-client';

// Validation schema for newsletter signup
const newsletterSchema = z.object({
  email: z.string().trim().toLowerCase().email('Please enter a valid email address'),
  source: z.enum(['newsletter-signup', 'homepage']).default('newsletter-signup'),
});

// Re-use the same Supabase-backed rate limit pattern as register-v2:
// max 5 newsletter signups per IP per event window ('newsletter' as the eventId key)
const RATE_LIMIT_MAX = 5;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate the request body
    const validatedData = newsletterSchema.parse(body);
    const { email, source } = validatedData;

    // ── IP Rate Limiting ──────────────────────────────────────────────────────
    try {
      const forwardedFor = request.headers.get('x-forwarded-for');
      const ip = (
        forwardedFor
          ? forwardedFor.split(',')[0].trim()
          : request.headers.get('x-real-ip') || 'unknown'
      ).substring(0, 45);

      const rateLimitCount = await checkRateLimit(ip, 'newsletter');
      if (rateLimitCount >= RATE_LIMIT_MAX) {
        return NextResponse.json(
 ���q�^