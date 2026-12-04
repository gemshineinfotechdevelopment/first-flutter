import { jsonWithCors, optionsResponse } from '@/lib/cors';
import { prisma } from '@/lib/prisma';
import { serializeOrder } from '@/lib/serializers';

export const dynamic = 'force-dynamic';

export async function OPTIONS() {
  return optionsResponse();
}

export async function GET() {
  const [
    orders,
    totalRestaurants,
    totalDishes,
    totalCategories,
    openInquiries,
  ] = await Promise.all([
    prisma.order.findMany({ orderBy: { createdAt: 'desc' } }),
    prisma.restaurant.count(),
    prisma.foodItem.count(),
    prisma.category.count(),
    prisma.contactInquiry.count({ where: { status: 'New' } }),
  ]);

  const totalRevenue = orders
    .filter((order) => order.status !== 'Cancelled')
    .reduce((sum, order) => sum + order.totalAmount, 0);

  const activeOrders = orders.filter(
    (order) => order.status !== 'Delivered' && order.status !== 'Cancelled',
  ).length;

  return jsonWithCors({
    totalRevenue,
    totalOrders: orders.length,
    activeOrders,
    totalRestaurants,
    totalDishes,
    totalCategories,
    openInquiries,
    recentOrders: orders.slice(0, 5).map(serializeOrder),
  });
}
