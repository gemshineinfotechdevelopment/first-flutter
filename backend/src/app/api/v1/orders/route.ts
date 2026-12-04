import { errorWithCors, jsonWithCors, optionsResponse } from '@/lib/cors';
import { prisma } from '@/lib/prisma';
import { serializeOrder } from '@/lib/serializers';

export const dynamic = 'force-dynamic';

export async function OPTIONS() {
  return optionsResponse();
}

export async function GET() {
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: 'desc' },
  });
  return jsonWithCors({ orders: orders.map(serializeOrder) });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      customerName?: string;
      customerPhone?: string;
      address?: string;
      restaurantName?: string;
      itemsSummary?: string;
      totalAmount?: number;
    };

    if (!body.customerName?.trim() || !body.itemsSummary?.trim()) {
      return errorWithCors('customerName and itemsSummary are required.');
    }

    const order = await prisma.order.create({
      data: {
        id: `ORD-${Math.floor(1050 + Math.random() * 8900)}`,
        customerName: body.customerName.trim(),
        customerPhone: body.customerPhone?.trim() || '+91 90000 00000',
        address: body.address?.trim() || '12, MG Road, Bengaluru',
        restaurantName: body.restaurantName?.trim() || 'Hungry Red Kitchen',
        itemsSummary: body.itemsSummary.trim(),
        totalAmount: Number(body.totalAmount ?? 0),
        status: 'Pending',
      },
    });

    return jsonWithCors({ order: serializeOrder(order) }, 201);
  } catch {
    return errorWithCors('Invalid order payload.');
  }
}
