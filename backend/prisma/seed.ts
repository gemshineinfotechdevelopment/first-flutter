import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../src/generated/prisma/client';
import { seedDatabase } from '../src/lib/store';

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error('DATABASE_URL environment variable is not set.');
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main() {
  const data = seedDatabase();

  for (const location of data.locations) {
    await prisma.deliveryLocation.upsert({
      where: { id: location.id },
      update: { label: location.label, address: location.address },
      create: { id: location.id, label: location.label, address: location.address },
    });
  }

  for (const banner of data.banners) {
    await prisma.banner.upsert({
      where: { id: banner.id },
      update: {
        title: banner.title,
        subtitle: banner.subtitle,
        badgeText: banner.badgeText,
        promoCode: banner.promoCode,
        imageUrl: banner.imageUrl,
      },
      create: {
        id: banner.id,
        title: banner.title,
        subtitle: banner.subtitle,
        badgeText: banner.badgeText,
        promoCode: banner.promoCode,
        imageUrl: banner.imageUrl,
      },
    });
  }

  for (const category of data.categories) {
    await prisma.category.upsert({
      where: { id: category.id },
      update: { title: category.title, imageUrl: category.imageUrl },
      create: { id: category.id, title: category.title, imageUrl: category.imageUrl },
    });
  }

  for (const restaurant of data.restaurants) {
    await prisma.restaurant.upsert({
      where: { id: restaurant.id },
      update: {
        name: restaurant.name,
        imageUrl: restaurant.imageUrl,
        rating: restaurant.rating,
        reviewCount: restaurant.reviewCount,
        deliveryTime: restaurant.deliveryTime,
        cuisine: restaurant.cuisine,
        deliveryInfo: restaurant.deliveryInfo,
        discountTag: restaurant.discountTag ?? null,
        distance: restaurant.distance,
        isPromoted: restaurant.isPromoted,
      },
      create: {
        id: restaurant.id,
        name: restaurant.name,
        imageUrl: restaurant.imageUrl,
        rating: restaurant.rating,
        reviewCount: restaurant.reviewCount,
        deliveryTime: restaurant.deliveryTime,
        cuisine: restaurant.cuisine,
        deliveryInfo: restaurant.deliveryInfo,
        discountTag: restaurant.discountTag ?? null,
        distance: restaurant.distance,
        isPromoted: restaurant.isPromoted,
      },
    });
  }

  for (const dish of data.foodItems) {
    await prisma.foodItem.upsert({
      where: { id: dish.id },
      update: {
        name: dish.name,
        imageUrl: dish.imageUrl,
        price: dish.price,
        originalPrice: dish.originalPrice ?? null,
        rating: dish.rating,
        reviewCountLabel: dish.reviewCountLabel ?? null,
        badgeLabel: dish.badgeLabel ?? null,
        category: dish.category,
        restaurantName: dish.restaurantName,
        description: dish.description,
        isVeg: dish.isVeg,
        isTrending: dish.isTrending,
        isRecommended: dish.isRecommended,
        isSpecial: dish.isSpecial,
        prepTime: dish.prepTime,
      },
      create: {
        id: dish.id,
        name: dish.name,
        imageUrl: dish.imageUrl,
        price: dish.price,
        originalPrice: dish.originalPrice ?? null,
        rating: dish.rating,
        reviewCountLabel: dish.reviewCountLabel ?? null,
        badgeLabel: dish.badgeLabel ?? null,
        category: dish.category,
        restaurantName: dish.restaurantName,
        description: dish.description,
        isVeg: dish.isVeg,
        isTrending: dish.isTrending,
        isRecommended: dish.isRecommended,
        isSpecial: dish.isSpecial,
        prepTime: dish.prepTime,
      },
    });
  }

  for (const order of data.orders) {
    await prisma.order.upsert({
      where: { id: order.id },
      update: {
        customerName: order.customerName,
        customerPhone: order.customerPhone,
        address: order.address,
        restaurantName: order.restaurantName,
        itemsSummary: order.itemsSummary,
        totalAmount: order.totalAmount,
        status: order.status,
      },
      create: {
        id: order.id,
        customerName: order.customerName,
        customerPhone: order.customerPhone,
        address: order.address,
        restaurantName: order.restaurantName,
        itemsSummary: order.itemsSummary,
        totalAmount: order.totalAmount,
        status: order.status,
        createdAt: new Date(order.createdAt),
      },
    });
  }

  for (const contact of data.contacts) {
    await prisma.contactInquiry.upsert({
      where: { id: contact.id },
      update: {
        referenceId: contact.referenceId,
        name: contact.name,
        email: contact.email,
        phone: contact.phone,
        subject: contact.subject,
        message: contact.message,
        status: contact.status,
      },
      create: {
        id: contact.id,
        referenceId: contact.referenceId,
        name: contact.name,
        email: contact.email,
        phone: contact.phone,
        subject: contact.subject,
        message: contact.message,
        status: contact.status,
        createdAt: new Date(contact.createdAt),
      },
    });
  }

  console.log(
    `Seeded Neon DB: ${data.locations.length} locations, ${data.banners.length} banners, ${data.categories.length} categories, ${data.restaurants.length} restaurants, ${data.foodItems.length} food items, ${data.orders.length} orders, ${data.contacts.length} contacts.`,
  );
}

main()
  .catch((err) => {
    console.error('Seed failed:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
