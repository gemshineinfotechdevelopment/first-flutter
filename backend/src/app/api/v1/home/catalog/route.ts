import { jsonWithCors, optionsResponse } from '@/lib/cors';
import { prisma } from '@/lib/prisma';
import {
  serializeBanner,
  serializeCategory,
  serializeFoodItem,
  serializeLocation,
  serializeRestaurant,
} from '@/lib/serializers';

export const dynamic = 'force-dynamic';

export async function OPTIONS() {
  return optionsResponse();
}

export async function GET() {
  const [banners, categories, restaurants, foodItems, locations] = await Promise.all([
    prisma.banner.findMany({ orderBy: { createdAt: 'asc' } }),
    prisma.category.findMany({ orderBy: { createdAt: 'asc' } }),
    prisma.restaurant.findMany({ orderBy: { createdAt: 'desc' } }),
    prisma.foodItem.findMany({ orderBy: { createdAt: 'desc' } }),
    prisma.deliveryLocation.findMany({ orderBy: { createdAt: 'asc' } }),
  ]);

  return jsonWithCors({
    banners: banners.map(serializeBanner),
    categories: categories.map(serializeCategory),
    restaurants: restaurants.map(serializeRestaurant),
    foodItems: foodItems.map(serializeFoodItem),
    locations: locations.map(serializeLocation),
  });
}
