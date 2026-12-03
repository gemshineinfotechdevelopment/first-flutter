import { errorWithCors, jsonWithCors, optionsResponse } from '@/lib/cors';
import { getDb } from '@/lib/store';

export async function OPTIONS() {
  return optionsResponse();
}

export async function GET() {
  const db = getDb();
  return jsonWithCors({ categories: db.categories });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      title?: string;
      imageUrl?: string;
    };
    const title = body.title?.trim();
    const imageUrl = body.imageUrl?.trim();

    if (!title || !imageUrl) {
      return errorWithCors('Both title and imageUrl are required.');
    }

    const db = getDb();
    const category = {
      id: `cat_${Date.now()}`,
      title,
      imageUrl,
    };
    db.categories.push(category);

    return jsonWithCors({ category }, 201);
  } catch {
    return errorWithCors('Invalid request body.');
  }
}
