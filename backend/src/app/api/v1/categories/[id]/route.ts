import { errorWithCors, jsonWithCors, optionsResponse } from '@/lib/cors';
import { prisma } from '@/lib/prisma';
import { serializeCategory } from '@/lib/serializers';

export async function OPTIONS() {
  return optionsResponse();
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const existing = await prisma.category.findUnique({ where: { id } });

  if (!existing) {
    return errorWithCors('Category not found.', 404);
  }

  const removed = await prisma.category.delete({ where: { id } });
  return jsonWithCors({ deleted: serializeCategory(removed) });
}
