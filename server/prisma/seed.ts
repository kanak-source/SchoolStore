import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not defined");
}

const adapter = new PrismaPg({
  connectionString,
});

const prisma = new PrismaClient({
  adapter,
});

async function main() {
  console.log("Starting database seed...");

  // -------------------------
  // Categories
  // -------------------------

  const uniforms = await prisma.category.upsert({
    where: { slug: "uniforms" },
    update: {},
    create: {
      name: "Uniforms",
      slug: "uniforms",
      description: "School uniforms, shirts, trousers, skirts and blazers.",
    },
  });

  const books = await prisma.category.upsert({
    where: { slug: "books" },
    update: {},
    create: {
      name: "Books",
      slug: "books",
      description: "School textbooks, workbooks and academic books.",
    },
  });

  const footwear = await prisma.category.upsert({
    where: { slug: "footwear" },
    update: {},
    create: {
      name: "Footwear",
      slug: "footwear",
      description: "School shoes and required footwear.",
    },
  });

  const stationery = await prisma.category.upsert({
    where: { slug: "stationery" },
    update: {},
    create: {
      name: "Stationery",
      slug: "stationery",
      description: "Notebooks, pens, pencils and school supplies.",
    },
  });

  const accessories = await prisma.category.upsert({
    where: { slug: "accessories" },
    update: {},
    create: {
      name: "Accessories",
      slug: "accessories",
      description: "Belts, ties, socks and other school accessories.",
    },
  });

  // -------------------------
  // Schools
  // -------------------------

  const schoolA = await prisma.school.upsert({
    where: { slug: "the-bohras-global-school" },
    update: { name: "THE BOHRAS GLOBAL SCHOOL", isActive: true },
    create: {
      name: "THE BOHRAS GLOBAL SCHOOL",
      slug: "the-bohras-global-school",
    },
  });

  await prisma.store.upsert({
    where: { name: "Goyal Books and Dress" },
    update: { address: "Mandawar Road, Near Power House, Mahwa, Dausa" },
    create: {
      name: "Goyal Books and Dress",
      address: "Mandawar Road, Near Power House, Mahwa, Dausa",
    },
  });

  for (const [name, colour] of [
    ["Tilak House", "Red"],
    ["Gandhi House", "Green"],
    ["Sunflower House", "Yellow"],
    ["Berry House", "Blue"],
  ]) {
    await prisma.house.upsert({
      where: { schoolId_name: { schoolId: schoolA.id, name } },
      update: { colour },
      create: { schoolId: schoolA.id, name, colour },
    });
  }

  // -------------------------
  // Product 1: Shoes
  // -------------------------

  await prisma.product.upsert({
    where: { slug: "black-school-shoes" },
    update: { schools: { set: [{ id: schoolA.id }] } },
    create: {
      name: "Black School Shoes",
      slug: "black-school-shoes",
      description:
        "Comfortable black school shoes suitable for everyday school use.",

      categoryId: footwear.id,

      schools: {
        connect: [{ id: schoolA.id }],
      },

      variants: {
        create: [
          {
            name: "Size 5",
            size: "5",
            colour: "Black",
            sku: "SHOE-BLK-05",
            price: 799,
            stockQuantity: 8,
          },
          {
            name: "Size 6",
            size: "6",
            colour: "Black",
            sku: "SHOE-BLK-06",
            price: 799,
            stockQuantity: 4,
          },
          {
            name: "Size 7",
            size: "7",
            colour: "Black",
            sku: "SHOE-BLK-07",
            price: 799,
            stockQuantity: 0,
          },
          {
            name: "Size 8",
            size: "8",
            colour: "Black",
            sku: "SHOE-BLK-08",
            price: 799,
            stockQuantity: 6,
          },
        ],
      },
    },
  });

  // -------------------------
  // Product 2: Notebook
  // -------------------------

  await prisma.product.upsert({
    where: { slug: "school-notebook" },
    update: {},
    create: {
      name: "School Notebook",
      slug: "school-notebook",
      description: "Standard ruled notebook suitable for school use.",

      categoryId: stationery.id,

      variants: {
        create: [
          {
            name: "Standard",
            sku: "NOTE-STD-001",
            price: 60,
            stockQuantity: 40,
          },
        ],
      },
    },
  });

  // -------------------------
  // Product 3: School Shirt
  // -------------------------

  await prisma.product.upsert({
    where: { slug: "bohras-school-shirt" },
    update: { schools: { set: [{ id: schoolA.id }] } },
    create: {
      name: "Bohras School Shirt",
      slug: "bohras-school-shirt",
      description: "Development sample school shirt for THE BOHRAS GLOBAL SCHOOL.",

      categoryId: uniforms.id,

      schools: {
        connect: [{ id: schoolA.id }],
      },

      variants: {
        create: [
          {
            name: "Size 30",
            size: "30",
            colour: "White",
            sku: "TBGS-SHIRT-30",
            price: 450,
            stockQuantity: 5,
          },
          {
            name: "Size 32",
            size: "32",
            colour: "White",
            sku: "TBGS-SHIRT-32",
            price: 475,
            stockQuantity: 3,
          },
          {
            name: "Size 34",
            size: "34",
            colour: "White",
            sku: "TBGS-SHIRT-34",
            price: 475,
            stockQuantity: 0,
          },
        ],
      },
    },
  });

  console.log("Database seeded successfully.");
}

main()
  .catch((error) => {
    console.error("Database seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
