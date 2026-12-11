import { STATUS_CODES } from "node:http";

export function notFound(_req, res) {
  res.status(404).json({
    status: "error",
    message: "Route not found",
  });
}

export function errorHandler(error, _req, res, next) {
  if (res.headersSent) {
    return next(error);
  }

  // Prisma: Unique constraint violation
  if (error.code === "P2002") {
    return res.status(409).json({
      status: "error",
      message: "A record with this value already exists",
    });
  }

  // Prisma: Foreign key constraint violation
  if (error.code === "P2003") {
    return res.status(409).json({
      status: "error",
      message: "Invalid or conflicting record reference",
    });
  }

  // Prisma: Required record not found
  if (error.code === "P2025") {
    return res.status(404).json({
      status: "error",
      message: "Required record not found",
    });
  }

  // General errors
  const status =
    Number.isInteger(error.status) &&
    error.status >= 400 &&
    error.status < 500
      ? error.status
      : 500;

  if (status === 500) {
    console.error(error);
  }

  res.status(status).json({
    status: "error",
    message: STATUS_CODES[status] ?? "Request Failed",
  });
}