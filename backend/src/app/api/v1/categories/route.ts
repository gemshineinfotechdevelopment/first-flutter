import { errorWithCors, jsonWithCors, optionsResponse } from '@/lib/cors';
import { prisma } from '@/lib/prisma';
import { serializeCategory } from '@/lib/serializers';

export const dynamic = 'force-dynamic';

export async function OPTIONS() {
  return optionsResponse();
}

export async function GET() {
  const categories = await prisma.category.findMany({
    orderBy: { createdAt: 'asc' },
  });
  return jsonWithCors({ categories: categories.map(serializeCategory) });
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

    const category = await prisma.category.create({
      data: {
        id: `cat_${Date.now()}`,
        title,
        imageUrl,
      },
    });

    return jsonWithCors({ category: serializeCategory(category) }, 201);
  } catch {
    return errorWithCors('Invalid request body.');
  }
}
