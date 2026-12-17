import express from "express"
import { createProduct, getAllProducts, getSingleProduct } from "../controllers/product.controller.js";
import isAdmin from "../middlewares/isAdmin.js";
import isAuthenticated from "../middlewares/isAuthenticated.js"
import { upload } from "../middlewares/multer.middleware.js";
import isVisitor from "../middlewares/isVisitor.js";

const productRouter = express.Router()

productRouter.post("/create-product", upload.single("product_img"), isAuthenticated, isVisitor, isAdmin, createProduct);
productRouter.get("/get-single-product/:id", getSingleProduct);
productRouter.get("/get-all-products", getAllProducts);

export default productRouter;