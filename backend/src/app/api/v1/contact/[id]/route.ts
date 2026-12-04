import { errorWithCors, jsonWithCors, optionsResponse } from '@/lib/cors';
import { prisma } from '@/lib/prisma';
import { serializeContact } from '@/lib/serializers';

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

    const existing = await prisma.contactInquiry.findUnique({ where: { id } });
    if (!existing) {
      return errorWithCors('Inquiry not found.', 404);
    }

    const inquiry = await prisma.contactInquiry.update({
      where: { id },
      data: { status: body.status },
    });
    return jsonWithCors({ inquiry: serializeContact(inquiry) });
  } catch {
    return errorWithCors('Invalid inquiry status update.');
  }
}
