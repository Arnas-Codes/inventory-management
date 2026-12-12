import { Router } from "express";
import { validateProduct } from "../middleware/validateProduct.js";
import { createProduct } from "../controllers/product.controller.js";
import { getProducts } from "../controllers/product.controller.js";
const router = Router();

router.get("/", getProducts);
router.post("/", validateProduct, createProduct);

// router.get("/:id", (req, res) => {
//   res.send(`Get product ${req.params.id}`);
// });

// router.post("/", (req, res) => {
//   res.send("Create product");
// });

// router.put("/:id", (req, res) => {
//   res.send(`Update product ${req.params.id}`);
// });

// router.delete("/:id", (req, res) => {
//   res.send(`Delete product ${req.params.id}`);
// });

export default router;
