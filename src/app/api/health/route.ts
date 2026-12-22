// src/app/api/health/route.ts
// Polled by the AWC health-check workflow and dashboard. 200 when every part
// works, 503 when one doesn't.
//
// Anyone can open this, so failures are a short code. The provider's own error
// text is only returned with the header `x-health-key: $HEALTH_CHECK_KEY`.
import { timingSafeEqual } from 'node:crypto';
import { prisma } from '@/lib/prisma';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type Check = { ok: true } | { ok: false; error: string; detail?: string };

const fail = (error: string, detail?: string): Check => ({ ok: false, error, detail });

function describe(err: unknown): Check {
  const code = (err as { code?: unknown })?.code;
  const name = err instanceof Error ? err.name : 'unknown';
  console.error('[health]', err);
  return fail(typeof code === 'string' && code ? code : name, err instanceof Error ? err.message : String(err));
}

function hasKey(req: Request): boolean {
  const want = Buffer.from(process.env.HEALTH_CHECK_KEY ?? '');
  const got = Buffer.from(req.headers.get('x-health-key') ?? '');
  return want.length > 0 && want.length === got.length && timingSafeEqual(want, got);
}

async function checkDb(): Promise<Check> {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return { ok: true };
  } catch (err) {
    return describe(err);
  }
}

/** Asks Resend whether the key is still accepted. Sends nothing. */
async function checkResend(): Promise<Check> {
  const key = process.env.RESEND_API_KEY?.trim();
  if (!key) return fail('not-configured', 'RESEND_API_KEY is missing');
  try {
    const res = await fetch('https://api.resend.com/domains', {
      headers: { Authorization: `Bearer ${key}` },
      cache: 'no-store',
      signal: AbortSignal.timeout(10_000),
    });
    if (res.ok || res.status === 429) return { ok: true };
    const body = await res.text();
    // A send-only key can't list domains, but this reply proves it is valid.
    if (body.includes('restricted_api_key')) return { ok: true };
    return fail(res.status < 500 ? 'invalid-key' : `resend-${res.status}`, body.slice(0, 300));
  } catch (err) {
    return describe(err);
  }
}

// Each email check signs in to a provider, so repeat visits share one result.
let last: { at: number; checks: Promise<Record<string, Check>> } | null = null;

async function runChecks(): Promise<Record<string, Check>> {
  const [db, email] = await Promise.all([checkDb(), checkResend()]);
  return { db, email };
}

export async function GET(req: Request) {
  if (!last || Date.now() - last.at > 60_000) last = { at: Date.now(), checks: runChecks() };
  const checks = await last.checks;
  const ok = Object.values(checks).every((c) => c.ok);
  const showDetail = hasKey(req);

  return Response.json(
    {
      ok,
      checks: Object.fromEntries(
        Object.entries(checks).map(([k, c]) => [k, c.ok || showDetail ? c : { ok: false, error: c.error }]),
      ),
      time: new Date().toISOString(),
    },
    { status: ok ? 200 : 503, headers: { 'Cache-Control': 'no-store, max-age=0' } },
  );
}
