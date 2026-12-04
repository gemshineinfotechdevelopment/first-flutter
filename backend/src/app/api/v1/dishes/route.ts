import { errorWithCors, jsonWithCors, optionsResponse } from '@/lib/cors';
import { prisma } from '@/lib/prisma';
import { serializeFoodItem } from '@/lib/serializers';

export const dynamic = 'force-dynamic';

export async function OPTIONS() {
  return optionsResponse();
}

export async function GET() {
  const dishes = await prisma.foodItem.findMany({
    orderBy: { createdAt: 'desc' },
  });
  return jsonWithCors({ dishes: dishes.map(serializeFoodItem) });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string;
      imageUrl?: string;
      price?: number;
      originalPrice?: number;
      rating?: number;
      badgeLabel?: string;
      category?: string;
      restaurantName?: string;
      description?: string;
      isVeg?: boolean;
      isSpecial?: boolean;
      isRecommended?: boolean;
      isTrending?: boolean;
      prepTime?: string;
    };

    if (!body.name?.trim() || !body.category?.trim() || body.price === undefined) {
      return errorWithCors('Dish name, category, and price are required.');
    }

    const dish = await prisma.foodItem.create({
      data: {
        id: `food_${Date.now()}`,
        name: body.name.trim(),
        imageUrl:
          body.imageUrl?.trim() ||
          'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=600&q=80',
        price: Number(body.price),
        originalPrice: body.originalPrice ? Number(body.originalPrice) : null,
        rating: Number(body.rating ?? 4.6),
        badgeLabel: body.badgeLabel?.trim() || null,
        category: body.category.trim(),
        restaurantName: body.restaurantName?.trim() || 'Hungry Red Kitchen',
        description:
          body.description?.trim() || 'Freshly prepared with signature spices',
        isVeg: Boolean(body.isVeg ?? true),
        isSpecial: Boolean(body.isSpecial),
        isRecommended: Boolean(body.isRecommended ?? true),
        isTrending: Boolean(body.isTrending),
        prepTime: body.prepTime?.trim() || '20 min',
      },
    });

    return jsonWithCors({ dish: serializeFoodItem(dish) }, 201);
  } catch {
    return errorWithCors('Invalid dish payload.');
  }
}
