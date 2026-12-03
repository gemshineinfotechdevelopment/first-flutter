import { jsonWithCors, optionsResponse } from '@/lib/cors';

export async function OPTIONS() {
  return optionsResponse();
}

export async function GET() {
  return jsonWithCors({
    status: 'ok',
    service: 'hungry-red-nextjs-api',
    timestamp: new Date().toISOString(),
  });
}
