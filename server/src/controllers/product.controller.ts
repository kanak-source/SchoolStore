import type { Request, Response } from "express";
import {
  getAllProducts,
  getProductBySlug,
} from "../services/product.service";

export const getProducts = async (req: Request, res: Response) => {
  try {
    const search =
      typeof req.query.search === "string" ? req.query.search : undefined;

    const category =
      typeof req.query.category === "string"
        ? req.query.category
        : undefined;

    const school =
      typeof req.query.school === "string"
        ? req.query.school
        : undefined;

    const products = await getAllProducts({
      search,
      category,
      school,
    });

    res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    console.error("Failed to fetch products:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch products",
    });
  }
};

export const getProduct = async (req: Request, res: Response) => {
  try {
    const slug = req.params.slug;

if (!slug || Array.isArray(slug)) {
  return res.status(400).json({
    success: false,
    message: "Invalid product slug",
  });
}

const product = await getProductBySlug(slug);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    console.error("Failed to fetch product:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch product",
    });
  }
};