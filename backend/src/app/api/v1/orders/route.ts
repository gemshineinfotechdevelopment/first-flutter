import { errorWithCors, jsonWithCors, optionsResponse } from '@/lib/cors';
import { serializeOrder } from '@/lib/serializers';
import { getSupabase } from '@/lib/supabase';

export const dynamic = 'force-dynamic';

export async function OPTIONS() {
  return optionsResponse();
}

export async function GET() {
  try {
    const supabase = getSupabase();
    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      return errorWithCors(error.message, 500);
    }

    return jsonWithCors({ orders: (data ?? []).map(serializeOrder) });
  } catch (err) {
    return errorWithCors(
      err instanceof Error ? err.message : 'Failed to load orders.',
      500,
    );
  }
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

    const supabase = getSupabase();
    const { data, error } = await supabase
      .from('orders')
      .insert({
        id: `ORD-${Math.floor(1050 + Math.random() * 8900)}`,
        customer_name: body.customerName.trim(),
        customer_phone: body.customerPhone?.trim() || '+91 90000 00000',
        address: body.address?.trim() || '12, MG Road, Bengaluru',
        restaurant_name: body.restaurantName?.trim() || 'Hungry Red Kitchen',
        items_summary: body.itemsSummary.trim(),
        total_amount: Number(body.totalAmount ?? 0),
        status: 'Pending',
      })
      .select('*')
      .single();

    if (error) {
      return errorWithCors(error.message, 500);
    }

    return jsonWithCors({ order: serializeOrder(data) }, 201);
  } catch {
    return errorWithCors('Invalid order payload.');
  }
}
