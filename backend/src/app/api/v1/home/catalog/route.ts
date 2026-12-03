import { jsonWithCors, optionsResponse } from '@/lib/cors';
import { getDb } from '@/lib/store';

export async function OPTIONS() {
  return optionsResponse();
}

export async function GET() {
  const db = getDb();
  return jsonWithCors({
    banners: db.banners,
    categories: db.categories,
    restaurants: db.restaurants,
    foodItems: db.foodItems,
    locations: db.locations,
  });
}
