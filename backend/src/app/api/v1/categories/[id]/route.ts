import { errorWithCors, jsonWithCors, optionsResponse } from '@/lib/cors';
import { getDb } from '@/lib/store';

export async function OPTIONS() {
  return optionsResponse();
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const db = getDb();
  const idx = db.categories.findIndex((item) => item.id === id);

  if (idx === -1) {
    return errorWithCors('Category not found.', 404);
  }

  const [removed] = db.categories.splice(idx, 1);
  return jsonWithCors({ deleted: removed });
}
