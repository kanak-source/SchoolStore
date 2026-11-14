import prisma from "../config/prisma";

interface ProductFilters {
  search?: string;
  category?: string;
  school?: string;
}

export const getAllProducts = async (filters: ProductFilters = {}) => {
  const { search, category, school } = filters;

  const products = await prisma.product.findMany({
    where: {
      isActive: true,

      ...(search && {
        OR: [
          {
            name: {
              contains: search,
              mode: "insensitive",
            },
          },
          {
            description: {
              contains: search,
              mode: "insensitive",
            },
          },
        ],
      }),

      ...(category && {
        category: {
          slug: category,
        },
      }),

      ...(school && {
        schools: {
          some: {
            slug: school,
          },
        },
      }),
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

export const getProductBySlug = async (slug: string) => {
  return prisma.product.findUnique({
    where: {
      slug,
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
        orderBy: {
          name: "asc",
        },
      },
      reviews: {
        include: {
          user: {
            select: {
              id: true,
              name: true,
            },
          },
        },
        orderBy: {
          createdAt: "desc",
        },
      },
    },
  });
};