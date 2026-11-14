import type { Request, Response } from "express";
import { getAllProducts } from "../services/product.service";

export const getProducts = async (req: Request, res: Response) => {
  try {
    const products = await getAllProducts();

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