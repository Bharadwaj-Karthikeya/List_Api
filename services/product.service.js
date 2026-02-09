import { Product } from "../models/product.model.js";

export const listProductsService = async (req, res) => {
  try {
    const products = await Product.find(); 
    res.json(products);
    } catch (error) {   
        console.error(`Error fetching products: ${error.message}`);
        res.status(500).json({ message: "Server Error" });
    }
};

export const listProductsPageService = async (page, limit) => {
    page = page <1 ? 1 : page;
    limit = limit > 5 ? 5 : limit;

    const skip = (page - 1) * limit;

    const [products, total] = await Promise.all([
    Product.find()
        .sort({_id : 1})
        .skip(skip)
        .limit(limit),
    Product.countDocuments()
    ]);

    return {
        products,
        total,
        page,
        pages: Math.ceil(total / limit)
    };
}