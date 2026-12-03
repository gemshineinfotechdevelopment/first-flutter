import { jsonWithCors, optionsResponse } from '@/lib/cors';
import { getDb } from '@/lib/store';

export async function OPTIONS() {
  return optionsResponse();
}

export async function GET() {
  const db = getDb();
  const totalRevenue = db.orders
    .filter((order) => order.status !== 'Cancelled')
    .reduce((sum, order) => sum + order.totalAmount, 0);

  const activeOrders = db.orders.filter(
    (order) => order.status !== 'Delivered' && order.status !== 'Cancelled',
  ).length;

  const openInquiries = db.contacts.filter((c) => c.status === 'New').length;

  return jsonWithCors({
    totalRevenue,
    totalOrders: db.orders.length,
    activeOrders,
    totalRestaurants: db.restaurants.length,
    totalDishes: db.foodItems.length,
    totalCategories: db.categories.length,
    openInquiries,
    recentOrders: db.orders.slice(0, 5),
  });
}
