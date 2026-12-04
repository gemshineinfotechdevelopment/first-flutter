import { errorWithCors, jsonWithCors, optionsResponse } from '@/lib/cors';
import { prisma } from '@/lib/prisma';
import { serializeFoodItem } from '@/lib/serializers';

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
      price: number;
      originalPrice: number | null;
      isVeg: boolean;
      isSpecial: boolean;
      isRecommended: boolean;
      isTrending: boolean;
      badgeLabel: string;
    }>;

    const existing = await prisma.foodItem.findUnique({ where: { id } });
    if (!existing) {
      return errorWithCors('Dish not found.', 404);
    }

    const dish = await prisma.foodItem.update({
      where: { id },
      data: {
        ...(body.name !== undefined ? { name: body.name.trim() } : {}),
        ...(body.price !== undefined ? { price: Number(body.price) } : {}),
        ...(body.originalPrice !== undefined
          ? {
              originalPrice:
                body.originalPrice === null ? null : Number(body.originalPrice),
            }
          : {}),
        ...(body.isVeg !== undefined ? { isVeg: body.isVeg } : {}),
        ...(body.isSpecial !== undefined ? { isSpecial: body.isSpecial } : {}),
        ...(body.isRecommended !== undefined
          ? { isRecommended: body.isRecommended }
          : {}),
        ...(body.isTrending !== undefined ? { isTrending: body.isTrending } : {}),
        ...(body.badgeLabel !== undefined
          ? { badgeLabel: body.badgeLabel.trim() || null }
          : {}),
      },
    });

    return jsonWithCors({ dish: serializeFoodItem(dish) });
  } catch {
    return errorWithCors('Invalid dish update payload.');
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const existing = await prisma.foodItem.findUnique({ where: { id } });

  if (!existing) {
    return errorWithCors('Dish not found.', 404);
  }

  const removed = await prisma.foodItem.delete({ where: { id } });
  return jsonWithCors({ deleted: serializeFoodItem(removed) });
}
