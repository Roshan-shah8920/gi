import express from "express";
import multer from "multer";
import { storage } from "../config/cloudinary.js";
import { addOrUpdateProduct, deleteProduct, getProductByName, getProducts } from "../controller/product.js";
import { searchProducts } from "../controller/productController.js";

const productrouter = express.Router();
const upload = multer({ storage });

// ✅ Add or update product with multiple images
productrouter.post("/add", upload.array("images", 10), addOrUpdateProduct);

// ✅ Get all products
productrouter.get("/product", getProducts);

// ✅ Get single product by name
productrouter.get("/:name", getProductByName);

productrouter.delete("/product/:id", deleteProduct); 

productrouter.get("/search", searchProducts);

export default productrouter;
