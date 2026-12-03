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
    const body = (await request.json()) as Partial<{
      name: string;
      cuisine: string;
      deliveryTime: string;
      deliveryInfo: string;
      discountTag: string;
      isPromoted: boolean;
      rating: number;
    }>;

    const db = getDb();
    const restaurant = db.restaurants.find((item) => item.id === id);
    if (!restaurant) {
      return errorWithCors('Restaurant not found.', 404);
    }

    Object.assign(restaurant, {
      ...(body.name !== undefined ? { name: body.name.trim() } : {}),
      ...(body.cuisine !== undefined ? { cuisine: body.cuisine.trim() } : {}),
      ...(body.deliveryTime !== undefined
        ? { deliveryTime: body.deliveryTime.trim() }
        : {}),
      ...(body.deliveryInfo !== undefined
        ? { deliveryInfo: body.deliveryInfo.trim() }
        : {}),
      ...(body.discountTag !== undefined
        ? { discountTag: body.discountTag.trim() || undefined }
        : {}),
      ...(body.isPromoted !== undefined
        ? { isPromoted: body.isPromoted }
        : {}),
      ...(body.rating !== undefined ? { rating: Number(body.rating) } : {}),
    });

    return jsonWithCors({ restaurant });
  } catch {
    return errorWithCors('Invalid update payload.');
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const db = getDb();
  const idx = db.restaurants.findIndex((item) => item.id === id);

  if (idx === -1) {
    return errorWithCors('Restaurant not found.', 404);
  }

  const [removed] = db.restaurants.splice(idx, 1);
  return jsonWithCors({ deleted: removed });
}
