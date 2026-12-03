import { errorWithCors, jsonWithCors, optionsResponse } from '@/lib/cors';
import { getDb } from '@/lib/store';

export async function OPTIONS() {
  return optionsResponse();
}

export async function GET() {
  const db = getDb();
  return jsonWithCors({ orders: db.orders });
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

    const db = getDb();
    const order = {
      id: `ORD-${Math.floor(1050 + Math.random() * 8900)}`,
      customerName: body.customerName.trim(),
      customerPhone: body.customerPhone?.trim() || '+91 90000 00000',
      address: body.address?.trim() || '12, MG Road, Bengaluru',
      restaurantName: body.restaurantName?.trim() || 'Hungry Red Kitchen',
      itemsSummary: body.itemsSummary.trim(),
      totalAmount: Number(body.totalAmount ?? 0),
      status: 'Pending' as const,
      createdAt: new Date().toISOString(),
    };

    db.orders.unshift(order);
    return jsonWithCors({ order }, 201);
  } catch {
    return errorWithCors('Invalid order payload.');
  }
}
