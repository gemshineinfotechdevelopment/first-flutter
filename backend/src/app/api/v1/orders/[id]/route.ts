import { errorWithCors, jsonWithCors, optionsResponse } from '@/lib/cors';
import { prisma } from '@/lib/prisma';
import { serializeOrder } from '@/lib/serializers';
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

    const existing = await prisma.order.findUnique({ where: { id } });
    if (!existing) {
      return errorWithCors('Order not found.', 404);
    }

    const order = await prisma.order.update({
      where: { id },
      data: { status: body.status },
    });
    return jsonWithCors({ order: serializeOrder(order) });
  } catch {
    return errorWithCors('Invalid order status payload.');
  }
}
