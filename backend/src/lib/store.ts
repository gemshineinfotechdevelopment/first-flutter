import type {
  Banner,
  Category,
  ContactInquiry,
  DeliveryLocation,
  FoodItem,
  OrderRecord,
  Restaurant,
} from '@/types/hungry-red';

export interface HungryRedDatabase {
  locations: DeliveryLocation[];
  banners: Banner[];
  categories: Category[];
  restaurants: Restaurant[];
  foodItems: FoodItem[];
  orders: OrderRecord[];
  contacts: ContactInquiry[];
}

export const seedDatabase = (): HungryRedDatabase => ({
  locations: [
    { id: 'loc_1', label: 'Home', address: '12, MG Road, Bengaluru' },
    { id: 'loc_2', label: 'Work', address: '420 Tech Park Phase 2, Indiranagar' },
    { id: 'loc_3', label: 'Riverside Loft', address: '88 Koramangala 4th Block, Apt 14B' },
    { id: 'loc_4', label: 'Campus', address: 'North Quad Student Center, Gate 3' },
  ],
  banners: [
    {
      id: 'ban_1',
      title: 'Fresh & Delicious\nFood Delivered!',
      subtitle: 'On all biryanis & thalis • Today only',
      badgeText: 'FLAT 40% OFF • HUNGRY40',
      promoCode: 'HUNGRY40',
      imageUrl:
        'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1000&q=80',
    },
    {
      id: 'ban_2',
      title: 'Wood-Fired Pizza\nWeekend Fiesta!',
      subtitle: 'Buy 1 get 1 free on artisanal pizzas',
      badgeText: 'WEEKEND SPECIAL • PIZZA2X',
      promoCode: 'PIZZA2X',
      imageUrl:
        'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1000&q=80',
    },
    {
      id: 'ban_3',
      title: 'Zero Delivery Fee\nAll Week Long!',
      subtitle: 'Order from top-rated kitchens near you',
      badgeText: 'FREE DELIVERY • FREERED',
      promoCode: 'FREERED',
      imageUrl:
        'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=80',
    },
  ],
  categories: [
    {
      id: 'cat_south_indian',
      title: 'South Indian',
      imageUrl:
        'https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 'cat_north_indian',
      title: 'North Indian',
      imageUrl:
        'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 'cat_starters',
      title: 'Starters',
      imageUrl:
        'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 'cat_biryani',
      title: 'Biryani',
      imageUrl:
        'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 'cat_pizza',
      title: 'Pizza',
      imageUrl:
        'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 'cat_burger',
      title: 'Burger',
      imageUrl:
        'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 'cat_chinese',
      title: 'Chinese',
      imageUrl:
        'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 'cat_desserts',
      title: 'Desserts',
      imageUrl:
        'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=400&q=80',
    },
    {
      id: 'cat_beverages',
      title: 'Beverages',
      imageUrl:
        'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=400&q=80',
    },
  ],
  restaurants: [
    {
      id: 'rest_1',
      name: 'Nizam Royal Biryani House',
      imageUrl:
        'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
      rating: 4.9,
      reviewCount: 2340,
      deliveryTime: '25-30 min',
      cuisine: 'Biryani • North Indian • Kebabs',
      deliveryInfo: 'Free delivery above ₹299',
      discountTag: '40% OFF up to ₹120',
      distance: '1.4 km',
      isPromoted: true,
    },
    {
      id: 'rest_2',
      name: 'Dakshin Spice Kitchen',
      imageUrl:
        'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=800&q=80',
      rating: 4.7,
      reviewCount: 1150,
      deliveryTime: '15-20 min',
      cuisine: 'South Indian • Dosa • Filter Coffee',
      deliveryInfo: 'Free delivery • Pure Veg',
      discountTag: '20% OFF',
      distance: '0.9 km',
      isPromoted: false,
    },
    {
      id: 'rest_3',
      name: 'Napoli Firehouse Pizza',
      imageUrl:
        'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
      rating: 4.8,
      reviewCount: 1420,
      deliveryTime: '20-25 min',
      cuisine: 'Pizza • Italian • Starters',
      deliveryInfo: 'Free delivery above ₹299',
      discountTag: 'Flat ₹80 OFF',
      distance: '1.2 km',
      isPromoted: true,
    },
    {
      id: 'rest_4',
      name: 'Flame & Bun Craft Burgers',
      imageUrl:
        'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=800&q=80',
      rating: 4.6,
      reviewCount: 980,
      deliveryTime: '22-28 min',
      cuisine: 'Burger • American • Beverages',
      deliveryInfo: '₹29 delivery • Fast dispatch',
      distance: '1.9 km',
      isPromoted: false,
    },
    {
      id: 'rest_5',
      name: 'Red Lantern Wok Express',
      imageUrl:
        'https://images.unsplash.com/photo-1552566626-2d907dab0dff?auto=format&fit=crop&w=800&q=80',
      rating: 4.5,
      reviewCount: 760,
      deliveryTime: '22-28 min',
      cuisine: 'Chinese • Starters • Noodles',
      deliveryInfo: 'Free delivery above ₹249',
      distance: '1.6 km',
      isPromoted: false,
    },
    {
      id: 'rest_6',
      name: 'Sugar Bloom Patisserie',
      imageUrl:
        'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=800&q=80',
      rating: 4.8,
      reviewCount: 890,
      deliveryTime: '15-20 min',
      cuisine: 'Desserts • Bakery • Beverages',
      deliveryInfo: '20% OFF on Desserts',
      distance: '1.4 km',
      isPromoted: false,
    },
  ],
  foodItems: [
    {
      id: 'food_special_1',
      name: 'Hyderabadi Dum Biryani',
      imageUrl:
        'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=600&q=80',
      price: 199,
      originalPrice: 299,
      rating: 4.8,
      reviewCountLabel: '2.3k',
      badgeLabel: "CHEF'S SPECIAL • -30%",
      category: 'Biryani',
      restaurantName: 'Nizam Royal Biryani House',
      description: 'Slow-cooked saffron basmati rice with aromatic spices',
      isVeg: false,
      isSpecial: true,
      isRecommended: true,
      isTrending: true,
      prepTime: '30 min',
    },
    {
      id: 'food_pop_1',
      name: 'Masala Dosa',
      imageUrl:
        'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=600&q=80',
      price: 129,
      rating: 4.7,
      badgeLabel: 'Bestseller',
      category: 'South Indian',
      restaurantName: 'Dakshin Spice Kitchen',
      description: 'Golden crispy dosa with spiced potato, chutney & sambar',
      isVeg: true,
      isSpecial: false,
      isRecommended: true,
      isTrending: true,
      prepTime: '15 min',
    },
    {
      id: 'food_pop_2',
      name: 'Chicken Biryani',
      imageUrl:
        'https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=600&q=80',
      price: 249,
      rating: 4.8,
      category: 'Biryani',
      restaurantName: 'Nizam Royal Biryani House',
      description: 'Royal dum-cooked chicken biryani served with raita',
      isVeg: false,
      isSpecial: false,
      isRecommended: true,
      isTrending: true,
      prepTime: '30 min',
    },
    {
      id: 'food_list_1',
      name: 'Paneer Tikka Platter',
      imageUrl:
        'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80',
      price: 199,
      originalPrice: 259,
      rating: 4.6,
      badgeLabel: '-23%',
      category: 'Starters',
      restaurantName: 'Nizam Royal Biryani House',
      description: 'Char-grilled cottage cheese cubes marinated in tandoori spices',
      isVeg: true,
      isSpecial: false,
      isRecommended: true,
      isTrending: false,
      prepTime: '25 min',
    },
    {
      id: 'food_list_2',
      name: 'Farmhouse Pizza',
      imageUrl:
        'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=600&q=80',
      price: 299,
      rating: 4.5,
      category: 'Pizza',
      restaurantName: 'Napoli Firehouse Pizza',
      description: 'Loaded with crisp peppers, mushrooms, onions & mozzarella',
      isVeg: true,
      isSpecial: false,
      isRecommended: true,
      isTrending: false,
      prepTime: '25 min',
    },
    {
      id: 'food_extra_1',
      name: 'Double Smash Burger',
      imageUrl:
        'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=600&q=80',
      price: 189,
      rating: 4.7,
      category: 'Burger',
      restaurantName: 'Flame & Bun Craft Burgers',
      description: 'Aged cheddar, caramelized onions & house smoky glaze',
      isVeg: false,
      isSpecial: false,
      isRecommended: false,
      isTrending: true,
      prepTime: '18 min',
    },
    {
      id: 'food_extra_2',
      name: 'Szechuan Hakka Noodles',
      imageUrl:
        'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80',
      price: 169,
      rating: 4.5,
      category: 'Chinese',
      restaurantName: 'Red Lantern Wok Express',
      description: 'Wok-tossed noodles with crisp veggies & toasted sesame',
      isVeg: true,
      isSpecial: false,
      isRecommended: false,
      isTrending: false,
      prepTime: '18 min',
    },
    {
      id: 'food_extra_3',
      name: 'Molten Choco Lava Cake',
      imageUrl:
        'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80',
      price: 119,
      rating: 4.9,
      badgeLabel: '20% OFF',
      category: 'Desserts',
      restaurantName: 'Sugar Bloom Patisserie',
      description: 'Warm Belgian dark chocolate center with vanilla bean dust',
      isVeg: true,
      isSpecial: false,
      isRecommended: false,
      isTrending: true,
      prepTime: '12 min',
    },
    {
      id: 'food_extra_4',
      name: 'Iced Caramel Cold Brew',
      imageUrl:
        'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80',
      price: 109,
      rating: 4.6,
      category: 'Beverages',
      restaurantName: 'Sugar Bloom Patisserie',
      description: 'Slow-steeped arabica espresso over cream and caramel',
      isVeg: true,
      isSpecial: false,
      isRecommended: false,
      isTrending: true,
      prepTime: '10 min',
    },
  ],
  orders: [
    {
      id: 'ORD-1042',
      customerName: 'Aarav Sharma',
      customerPhone: '+91 98765 43210',
      address: '12, MG Road, Bengaluru',
      restaurantName: 'Nizam Royal Biryani House',
      itemsSummary: '2x Hyderabadi Dum Biryani, 1x Paneer Tikka Platter',
      totalAmount: 597,
      status: 'Preparing',
      createdAt: new Date(Date.now() - 18 * 60000).toISOString(),
    },
    {
      id: 'ORD-1041',
      customerName: 'Priya Nair',
      customerPhone: '+91 98450 11223',
      address: '420 Tech Park Phase 2, Indiranagar',
      restaurantName: 'Dakshin Spice Kitchen',
      itemsSummary: '2x Masala Dosa, 1x Iced Caramel Cold Brew',
      totalAmount: 367,
      status: 'Out for Delivery',
      createdAt: new Date(Date.now() - 35 * 60000).toISOString(),
    },
    {
      id: 'ORD-1040',
      customerName: 'Rohan Verma',
      customerPhone: '+91 99001 55443',
      address: '88 Koramangala 4th Block, Apt 14B',
      restaurantName: 'Napoli Firehouse Pizza',
      itemsSummary: '1x Farmhouse Pizza, 1x Molten Choco Lava Cake',
      totalAmount: 418,
      status: 'Delivered',
      createdAt: new Date(Date.now() - 120 * 60000).toISOString(),
    },
  ],
  contacts: [
    {
      id: 'con_1',
      referenceId: 'HR-88412',
      name: 'Meera Krishnan',
      email: 'meera@dakshin.in',
      phone: '+91 98111 22334',
      subject: 'Restaurant Onboarding',
      message: 'We would like to add our Indiranagar branch to Hungry Red.',
      status: 'New',
      createdAt: new Date(Date.now() - 90 * 60000).toISOString(),
    },
  ],
});

const globalForStore = globalThis as unknown as {
  hungryRedDb?: HungryRedDatabase;
};

/**
 * Shared in-memory repository for local development.
 * Replace each helper with Prisma (PostgreSQL) or Mongoose (MongoDB) queries for production.
 */
export function getDb(): HungryRedDatabase {
  if (!globalForStore.hungryRedDb) {
    globalForStore.hungryRedDb = seedDatabase();
  }
  return globalForStore.hungryRedDb;
}
