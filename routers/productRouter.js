import express from 'express';
import { createProduct, deleteProduct, getAllProducts, getProductById, updateProduct } from '../controllers/productController.js';

const productRouter = express.Router()

productRouter.post( "/",createProduct)
productRouter.get("/",getAllProducts)

productRouter.get("/search", async (req,res) => {
    res.json({ message : "serch endpoint" })
})
productRouter.get("/:productId",getProductById)
productRouter.delete("/:productId",deleteProduct)
productRouter.put("/:productId",updateProduct)

export default productRouter