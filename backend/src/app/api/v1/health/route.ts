import { jsonWithCors, optionsResponse } from '@/lib/cors';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function OPTIONS() {
  return optionsResponse();
}

export async function GET() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return jsonWithCors({
      status: 'ok',
      service: 'hungry-red-nextjs-api',
      database: 'connected',
      timestamp: new Date().toISOString(),
    });
  } catch {
    return jsonWithCors(
      {
        status: 'error',
        service: 'hungry-red-nextjs-api',
        database: 'disconnected',
        timestamp: new Date().toISOString(),
      },
      503,
    );
  }
}
