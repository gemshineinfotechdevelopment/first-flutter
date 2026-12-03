import { errorWithCors, jsonWithCors, optionsResponse } from '@/lib/cors';
import { getDb } from '@/lib/store';

export async function OPTIONS() {
  return optionsResponse();
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params;
    const body = (await request.json()) as { status?: 'New' | 'Resolved' };
    if (body.status !== 'New' && body.status !== 'Resolved') {
      return errorWithCors('Status must be New or Resolved.');
    }

    const db = getDb();
    const inquiry = db.contacts.find((item) => item.id === id);
    if (!inquiry) {
      return errorWithCors('Inquiry not found.', 404);
    }

    inquiry.status = body.status;
    return jsonWithCors({ inquiry });
  } catch {
    return errorWithCors('Invalid inquiry status update.');
  }
}
