import prisma from "../config/prisma";

export const getAllProducts = async () => {
  const products = await prisma.product.findMany({
    where: {
      isActive: true,
    },
    include: {
      category: true,
      schools: true,
      images: {
        orderBy: {
          sortOrder: "asc",
        },
      },
      variants: {
        where: {
          isActive: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return products;
};