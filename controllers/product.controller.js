import { 
    listProductsService, 
    listProductsPageService 
} from "../services/product.service.js"

export const listProductsPageController = async (req, res) => {
  try {
    
    let page = parseInt(req.query.page, 10) || 1;
    let limit = parseInt(req.query.limit, 10) || 5;

    console.log(`Page: ${page}, Limit: ${limit}`);

    const products = await listProductsPageService(page, limit);

    res.json(products);
    } catch (error) {
        console.error(`Error in controller: ${error.message}`);
        res.status(500).json({ message: "Server Error" });
    }
};

export const createProductController = async (req, res, next) => {
  try {
    const product = await createProductService(req.body);

    res.status(201).json({
      success: true,
      data: product
    });
  } catch (error) {
    next(error);
  }
};