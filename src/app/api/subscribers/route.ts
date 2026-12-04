// src/app/api/subscribers/route.ts
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { randomBytes } from 'crypto';
import { requireAdmin } from '@/lib/requireAdmin';

export const runtime = 'nodejs';

type Interest = 'Blog' | 'Teaching';
type SubscriberPostBody = { email?: string; name?: string; interests?: string[] | string; location?: string | null; };

function bad(status: number, error: string) {
  return NextResponse.json({ error }, { status });
}

// Admin only: the full subscriber list (emails, names, locations).
export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;

  const subscribers = await prisma.subscriber.findMany({
    orderBy: { subscribedAt: 'desc' },
  });
  return NextResponse.json(subscribers);
}

export async function POST(req: Request) {
  const url = new URL(req.url);
  const debug = url.searchParams.get('debug') === '1';

  try {
    const body = (await req.json()) as SubscriberPostBody;
    if (debug) console.log('[subscribers:POST] raw body:', body);

    const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
    if (!email) return bad(400, 'Email is required');

    const name = (body?.name ?? 'Anonymous').toString().trim();

    const normalizedInterests =
      Array.isArray(body?.interests) ? body!.interests
      : typeof body?.interests === 'string' ? body!.interests.split(',').map(t => t.trim())
      : [];

    if (!normalizedInterests.length) return bad(400, 'Select at least one interest');

    const interests = normalizedInterests.filter(Boolean) as Interest[];
    const location = (body?.location ?? '').toString();

    const unsubscribeToken = randomBytes(24).toString('hex');

    // Someone who unsubscribed earlier keeps their row (email is unique), so
    // signing up again reactivates it instead of failing on the unique email.
    const existing = await prisma.subscriber.findUnique({ where: { email } });
    if (existing && !existing.unsubscribedAt) {
      return bad(409, 'This email is already subscribed.');
    }

    const sub = existing
      ? await prisma.subscriber.update({
          where: { id: existing.id },
          data: {
            name,
            interests,
            location,
            unsubscribeToken,
            unsubscribedAt: null,
            subscribedAt: new Date(),
          },
        })
      : await prisma.subscriber.create({
          data: { email, name, interests, location, unsubscribeToken },
        });

    // Send welcome email (tokenized unsubscribe). Never fail the subscription if email fails.
    try {
      const { resend } = await import('@/lib/resend');
      if (resend) {
        const { sendWelcomeEmail } = await import('@/lib/email/sendWelcomeEmail');
        await sendWelcomeEmail({
          to: sub.email,
          name: sub.name,
          unsubscribeToken: sub.unsubscribeToken ?? undefined,
        });
      } else if (debug) {
        console.warn('[subscribers:POST] Skipping email: RESEND_API_KEY missing.');
      }
    } catch (e) {
      console.error('[subscribers:POST] welcome email failed:', e);
    }

    return NextResponse.json(sub, { status: 201 });
  } catch (e: any) {
    if (e?.code === 'P2002' || /Unique constraint/i.test(String(e?.message))) {
      return bad(409, 'This email is already subscribed.');
    }
    console.error('[subscribers:POST] unhandled error:', e);
    return bad(500, 'Server error');
  }
}
