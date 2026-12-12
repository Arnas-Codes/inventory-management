import { prisma } from "../db/prisma.js";
import { asyncHandler } from "../middleware/globalErrorHandler.js";

export const createProduct = asyncHandler(async (req, res, next) => {
  const { name, price, stock, categoryId } = req.body;

  const product = await prisma.product.create({
    data: {
      name,
      price,
      stock,
      category: { connect: { id: categoryId } },
    },
    include: {
      category: { select: { id: true, name: true } },
    },
  });
  res.status(201).json({ status: "ok", data: product });
});

export const getProducts = asyncHandler(async (req, res, next) => {
  const products = await prisma.product.findMany({
    where: { deletedAt: null },
    include: {
      category: { select: { id: true, name: true } },
    },
    orderBy: [{ createdAt: "desc" }, { id: "asc" }],
  });
  res.status(200).json({ status: "ok", data: products });
});
