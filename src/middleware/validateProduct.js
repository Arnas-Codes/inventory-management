function isBlankOrNullish(value) {
  return value === undefined || value === null || (typeof value === "string" && value.trim() === "");
}

export function validateProduct(req, res, next) {
  const { name, price, stock, categoryId } = req.body ?? {};
  const errors = {};

  if (typeof name !== "string" || name.trim().length === 0) {
    errors.name = "Name is required and must be a non-empty string.";
  } else if (name.trim().length > 120) {
    errors.name = "Name must be 120 characters or fewer.";
  }

  const parsedPrice = Number(price);
  if (isBlankOrNullish(price) || typeof price === "boolean" || !Number.isFinite(parsedPrice) || parsedPrice < 0) {
    errors.price = "Price must be a valid number greater than or equal to 0.";
  }

  const parsedStock = Number(stock);
  if (isBlankOrNullish(stock) || typeof stock === "boolean" || !Number.isInteger(parsedStock) || parsedStock < 0) {
    errors.stock = "Stock must be an integer greater than or equal to 0.";
  }

  const parsedCategoryId = Number(categoryId);
  if (
    isBlankOrNullish(categoryId) ||
    typeof categoryId === "boolean" ||
    !Number.isInteger(parsedCategoryId) ||
    parsedCategoryId <= 0
  ) {
    errors.categoryId = "Category ID must be a positive integer.";
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ error: "Validation failed", details: errors });
  }

  req.body = {
    name: name.trim(),
    price: parsedPrice,
    stock: parsedStock,
    categoryId: parsedCategoryId,
  };

  next();
}