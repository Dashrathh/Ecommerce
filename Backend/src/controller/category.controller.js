import Category from "../model/category.model.js";

const createCategory = async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(401).json({ message: "all field are required" });
    }

    const exists = await Category.findOne({ name });
    

    const create = await Category.create({ name });
    return res
      .status(201)
      .json({ message: "category created successfully", create });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

// get All category

const getAllCategory = async (req, res) => {
  try {
    const allCategory = await Category.find();
    return res
      .status(200)
      .json({ message: "All categories retrieved successfully", allCategory });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

export { createCategory, getAllCategory };
