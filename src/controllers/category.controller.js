import { prisma } from "../db/prisma.js";
import { asyncHandler } from "../middleware/globalErrorHandler.js";

// create a new category
export const createCategory = asyncHandler(async (req, res, next) => {
  const { name } = req.body;

  if (typeof name !== "string" || name.trim() === "") {
    return res
      .status(400)
      .json({ status: "error", message: "Name is required" });
  }

  const category = await prisma.category.create({
    data: {
      name: name.trim(),
    },
  });

  res.status(201).json({ status: "ok", data: category });
});

// retrieve all categories
export const getCategories = asyncHandler(async (req, res, next) => {
  const categories = await prisma.category.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });
  res.json({ status: "ok", data: categories });
});
