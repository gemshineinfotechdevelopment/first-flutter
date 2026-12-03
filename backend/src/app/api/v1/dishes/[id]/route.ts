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
      price: number;
      originalPrice: number | null;
      isVeg: boolean;
      isSpecial: boolean;
      isRecommended: boolean;
      isTrending: boolean;
      badgeLabel: string;
    }>;

    const db = getDb();
    const dish = db.foodItems.find((item) => item.id === id);
    if (!dish) {
      return errorWithCors('Dish not found.', 404);
    }

    Object.assign(dish, {
      ...(body.name !== undefined ? { name: body.name.trim() } : {}),
      ...(body.price !== undefined ? { price: Number(body.price) } : {}),
      ...(body.originalPrice !== undefined
        ? {
            originalPrice:
              body.originalPrice === null ? undefined : Number(body.originalPrice),
          }
        : {}),
      ...(body.isVeg !== undefined ? { isVeg: body.isVeg } : {}),
      ...(body.isSpecial !== undefined ? { isSpecial: body.isSpecial } : {}),
      ...(body.isRecommended !== undefined
        ? { isRecommended: body.isRecommended }
        : {}),
      ...(body.isTrending !== undefined ? { isTrending: body.isTrending } : {}),
      ...(body.badgeLabel !== undefined
        ? { badgeLabel: body.badgeLabel.trim() || undefined }
        : {}),
    });

    return jsonWithCors({ dish });
  } catch {
    return errorWithCors('Invalid dish update payload.');
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const db = getDb();
  const idx = db.foodItems.findIndex((item) => item.id === id);

  if (idx === -1) {
    return errorWithCors('Dish not found.', 404);
  }

  const [removed] = db.foodItems.splice(idx, 1);
  return jsonWithCors({ deleted: removed });
}
