import type {
  Banner,
  Category,
  ContactInquiry,
  DeliveryLocation,
  FoodItem,
  OrderRecord,
  OrderStatus,
  Restaurant,
} from '@/types/hungry-red';

export function serializeCategory(row: {
  id: string;
  title: string;
  imageUrl: string;
}): Category {
  return {
    id: row.id,
    title: row.title,
    imageUrl: row.imageUrl,
  };
}

export function serializeBanner(row: {
  id: string;
  title: string;
  subtitle: string;
  badgeText: string;
  promoCode: string;
  imageUrl: string;
}): Banner {
  return {
    id: row.id,
    title: row.title,
    subtitle: row.subtitle,
    badgeText: row.badgeText,
    promoCode: row.promoCode,
    imageUrl: row.imageUrl,
  };
}

export function serializeLocation(row: {
  id: string;
  label: string;
  address: string;
}): DeliveryLocation {
  return {
    id: row.id,
    label: row.label,
    address: row.address,
  };
}

export function serializeRestaurant(row: {
  id: string;
  name: string;
  imageUrl: string;
  rating: number;
  reviewCount: number;
  deliveryTime: string;
  cuisine: string;
  deliveryInfo: string;
  discountTag: string | null;
  distance: string;
  isPromoted: boolean;
}): Restaurant {
  return {
    id: row.id,
    name: row.name,
    imageUrl: row.imageUrl,
    rating: row.rating,
    reviewCount: row.reviewCount,
    deliveryTime: row.deliveryTime,
    cuisine: row.cuisine,
    deliveryInfo: row.deliveryInfo,
    ...(row.discountTag ? { discountTag: row.discountTag } : {}),
    distance: row.distance,
    isPromoted: row.isPromoted,
  };
}

export function serializeFoodItem(row: {
  id: string;
  name: string;
  imageUrl: string;
  price: number;
  originalPrice: number | null;
  rating: number;
  reviewCountLabel: string | null;
  badgeLabel: string | null;
  category: string;
  restaurantName: string;
  description: string;
  isVeg: boolean;
  isTrending: boolean;
  isRecommended: boolean;
  isSpecial: boolean;
  prepTime: string;
}): FoodItem {
  return {
    id: row.id,
    name: row.name,
    imageUrl: row.imageUrl,
    price: row.price,
    ...(row.originalPrice !== null ? { originalPrice: row.originalPrice } : {}),
    rating: row.rating,
    ...(row.reviewCountLabel ? { reviewCountLabel: row.reviewCountLabel } : {}),
    ...(row.badgeLabel ? { badgeLabel: row.badgeLabel } : {}),
    category: row.category,
    restaurantName: row.restaurantName,
    description: row.description,
    isVeg: row.isVeg,
    isTrending: row.isTrending,
    isRecommended: row.isRecommended,
    isSpecial: row.isSpecial,
    prepTime: row.prepTime,
  };
}

export function serializeOrder(row: {
  id: string;
  customerName: string;
  customerPhone: string;
  address: string;
  restaurantName: string;
  itemsSummary: string;
  totalAmount: number;
  status: string;
  createdAt: Date;
}): OrderRecord {
  return {
    id: row.id,
    customerName: row.customerName,
    customerPhone: row.customerPhone,
    address: row.address,
    restaurantName: row.restaurantName,
    itemsSummary: row.itemsSummary,
    totalAmount: row.totalAmount,
    status: row.status as OrderStatus,
    createdAt: row.createdAt.toISOString(),
  };
}

export function serializeContact(row: {
  id: string;
  referenceId: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: string;
  createdAt: Date;
}): ContactInquiry {
  return {
    id: row.id,
    referenceId: row.referenceId,
    name: row.name,
    email: row.email,
    phone: row.phone,
    subject: row.subject,
    message: row.message,
    status: row.status as 'New' | 'Resolved',
    createdAt: row.createdAt.toISOString(),
  };
}
