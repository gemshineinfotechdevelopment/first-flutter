import { errorWithCors, jsonWithCors, optionsResponse } from '@/lib/cors';
import { prisma } from '@/lib/prisma';
import { serializeRestaurant } from '@/lib/serializers';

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

    const existing = await prisma.restaurant.findUnique({ where: { id } });
    if (!existing) {
      return errorWithCors('Restaurant not found.', 404);
    }

    const restaurant = await prisma.restaurant.update({
      where: { id },
      data: {
        ...(body.name !== undefined ? { name: body.name.trim() } : {}),
        ...(body.cuisine !== undefined ? { cuisine: body.cuisine.trim() } : {}),
        ...(body.deliveryTime !== undefined
          ? { deliveryTime: body.deliveryTime.trim() }
          : {}),
        ...(body.deliveryInfo !== undefined
          ? { deliveryInfo: body.deliveryInfo.trim() }
          : {}),
        ...(body.discountTag !== undefined
          ? { discountTag: body.discountTag.trim() || null }
          : {}),
        ...(body.isPromoted !== undefined
          ? { isPromoted: body.isPromoted }
          : {}),
        ...(body.rating !== undefined ? { rating: Number(body.rating) } : {}),
      },
    });

    return jsonWithCors({ restaurant: serializeRestaurant(restaurant) });
  } catch {
    return errorWithCors('Invalid update payload.');
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const existing = await prisma.restaurant.findUnique({ where: { id } });

  if (!existing) {
    return errorWithCors('Restaurant not found.', 404);
  }

  const removed = await prisma.restaurant.delete({ where: { id } });
  return jsonWithCors({ deleted: serializeRestaurant(removed) });
}
