import { NextResponse } from 'next/server';
import { isEmailConfigured } from '@/lib/env';

export async function GET() {
  return NextResponse.json({ status: 'ok', time: new Date().toISOString(), emailConfigured: isEmailConfigured() }, {
    headers: { 'Cache-Control': 'no-store' }
  });
}
