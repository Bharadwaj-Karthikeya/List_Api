import express from "express";
import { 
    listProductsPageController, 
    createProductController 
} from "../controllers/product.controller.js";

const productRoutes = express.Router();

productRoutes.get("/list", listProductsPageController);
productRoutes.post("/", createProductController);

export default productRoutes;