import Product from "../model/product.model.js";

//  status code
//  200 => resource already exists
//  201 => creat new resourece
// 400 => product or something missing
// 404 => not a found

const registerProduct = async (req, res) => {
  try {
    const { name, description, price, stock, category } = req.body;

    if (!name || !description || price === undefined || stock === undefined) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const product = await Product.create({
      name,
      description,
      price,
      stock,
      category,
    });

    return res
      .status(201)
      .json({ message: "product created successfully", product });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

const getAllProduct = async (req, res) => {
  try {
    //  pagination

    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    const skip = (page - 1) * limit;

    //  filtering

    const filter = { isActive: true };

    // category filter

    if (req.query.category) {
      filter.category = req.query.category;
    }

    //  search by product name

    if (req.query.search) {
      filter.name = {
        $regex: req.query.search,
        $options: "i",
      };
    }

    //  fetch product

    const totalProduct = await Product.countDocuments(filter);

    const products = await Product.find(filter)
      .populate("category", "name")
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    // console.log(AllProduct);

    return res.status(200).json({
      message: "get all product successfully",
      page,
      limit,
      totalPage: Math.ceil(totalProduct / limit),
      products,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

/* 
const getAllProduct = async (req, res) => {
  try {
    // pagination
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    // simple search
    let query = {};

    if (req.query.search) {
      query.name = {
        $regex: req.query.search,
        $options: "i",
      };
    }

    // total count
    const totalProduct = await Product.countDocuments(query);

    // fetch products
    const products = await Product.find(query)
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Products fetched successfully",
      page,
      limit,
      totalPage: Math.ceil(totalProduct / limit),
      products,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};
 */
const getSingleProduct = async (req, res) => {
  try {
    const { productId } = req.params;

    if (!productId) {
      return res.status(400).json({ message: "Product ID is required" });
    }

    const product = await Product.findById(productId).populate(
      "category",
      "name",
    );

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    return res
      .status(200)
      .json({ message: "Product retrieved successfully", product });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

const UpdateProduct = async (req, res) => {
  try {
    const { productId } = req.params;
    const { name, description, price, stock } = req.body;

    const updatedProduct = await Product.findByIdAndUpdate(
      productId,
      req.body,
      {
        new: true,
      },
    );
    if (!updatedProduct) {
      return res.status(404).json({ message: "Product not found" });
    }
    return res
      .status(200)
      .json({ message: "Product update successfully", updatedProduct });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const { productId } = req.params;

    const productdelet = await Product.findByIdAndDelete(
      productId,
      { isActive: false },
      { new: true },
    );
    return res
      .status(200)
      .json({ message: "Product delete successfully", productdelet });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};
export {
  registerProduct,
  getAllProduct,
  getSingleProduct,
  UpdateProduct,
  deleteProduct,
};
