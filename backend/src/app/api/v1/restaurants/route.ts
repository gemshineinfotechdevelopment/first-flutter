import { errorWithCors, jsonWithCors, optionsResponse } from '@/lib/cors';
import { getDb } from '@/lib/store';

export async function OPTIONS() {
  return optionsResponse();
}

export async function GET() {
  const db = getDb();
  return jsonWithCors({ restaurants: db.restaurants });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string;
      imageUrl?: string;
      rating?: number;
      deliveryTime?: string;
      cuisine?: string;
      deliveryInfo?: string;
      discountTag?: string;
      distance?: string;
      isPromoted?: boolean;
    };

    if (!body.name?.trim() || !body.cuisine?.trim()) {
      return errorWithCors('Restaurant name and cuisine are required.');
    }

    const db = getDb();
    const restaurant = {
      id: `rest_${Date.now()}`,
      name: body.name.trim(),
      imageUrl:
        body.imageUrl?.trim() ||
        'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
      rating: Number(body.rating ?? 4.5),
      reviewCount: 1,
      deliveryTime: body.deliveryTime?.trim() || '25-30 min',
      cuisine: body.cuisine.trim(),
      deliveryInfo: body.deliveryInfo?.trim() || 'Free delivery above ₹299',
      discountTag: body.discountTag?.trim() || undefined,
      distance: body.distance?.trim() || '1.5 km',
      isPromoted: Boolean(body.isPromoted),
    };

    db.restaurants.unshift(restaurant);
    return jsonWithCors({ restaurant }, 201);
  } catch {
    return errorWithCors('Invalid restaurant payload.');
  }
}
