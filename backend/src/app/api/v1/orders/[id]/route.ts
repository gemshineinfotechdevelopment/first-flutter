import { errorWithCors, jsonWithCors, optionsResponse } from '@/lib/cors';
import { getDb } from '@/lib/store';
import type { OrderStatus } from '@/types/hungry-red';

const validStatuses: OrderStatus[] = [
  'Pending',
  'Preparing',
  'Out for Delivery',
  'Delivered',
  'Cancelled',
];

export async function OPTIONS() {
  return optionsResponse();
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await context.params;
    const body = (await request.json()) as { status?: OrderStatus };

    if (!body.status || !validStatuses.includes(body.status)) {
      return errorWithCors('Valid order status is required.');
    }

    const db = getDb();
    const order = db.orders.find((item) => item.id === id);
    if (!order) {
      return errorWithCors('Order not found.', 404);
    }

    order.status = body.status;
    return jsonWithCors({ order });
  } catch {
    return errorWithCors('Invalid order status payload.');
  }
}
