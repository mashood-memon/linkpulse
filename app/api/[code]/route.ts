import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';
import { redis } from '@/lib/redis';

export async function GET(request: Request, context: { params: Promise<{ code: string }> }) {
  const { code } = await context.params;

  try {
    // 1. Check Cache first
    const cachedUrl = await redis.get(code);

    if (cachedUrl) {
      // Async log the click to the DB so we don't block the redirect
      prisma.link.findUnique({ where: { code } }).then((link) => {
        if (link) {
          prisma.click.create({ data: { linkId: link.id } }).catch(console.error);
        }
      });
      return NextResponse.redirect(cachedUrl);
    }

    // 2. Cache miss, query DB
    const link = await prisma.link.findUnique({
      where: { code },
    });

    if (!link) {
      return new NextResponse('Not Found', { status: 404 });
    }

    // Log the click
    await prisma.click.create({
      data: {
        linkId: link.id,
      },
    });

    // Populate cache for future requests
    await redis.set(code, link.url);

    return NextResponse.redirect(link.url);
  } catch (error) {
    console.error('Error redirecting:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
