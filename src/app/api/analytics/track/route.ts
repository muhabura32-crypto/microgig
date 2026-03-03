import { NextRequest, NextResponse } from 'next/server';
import { rateLimit } from '@/lib/security';

export async function POST(request: NextRequest) {
  // Rate limit check
  const ip = request.headers.get('x-forwarded-for') || 'unknown';
  if (!rateLimit(`analytics_${ip}`, 60, 60000)) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
  }

  try {
    const { events, sessionId } = await request.json();

    // Validate input
    if (!events || !Array.isArray(events) || !sessionId) {
      return NextResponse.json({ error: 'Invalid data' }, { status: 400 });
    }

    // Process events (in production, store in database or analytics service)
    const processed = events.map((event: any) => ({
      ...event,
      sessionId,
      processedAt: new Date().toISOString(),
    }));

    // Log for debugging (in production, use proper analytics storage)
    console.log('[Analytics]', JSON.stringify({
      eventCount: processed.length,
      sessionId,
      eventTypes: processed.map((e: any) => e.type),
    }));

    return NextResponse.json({ success: true, processed: processed.length });
  } catch (error) {
    console.error('Analytics error:', error);
    return NextResponse.json({ error: 'Internal error' }, { status: 500 });
  }
}
