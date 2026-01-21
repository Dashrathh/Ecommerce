import Cart from "../model/Cart.model.js";
import Product from "../model/product.model.js";

const addToCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId, quantity } = req.body;
    //  check product exited or not
    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({ message: "Product not found " });
    }
    //  stock check
    if (product.stock < quantity) {
      return res.status(400).json({ messgae: "Not enough Stock" });
    }

    // check user cart already or not
    let cart = await Cart.findOne({ userId });

    // agar cart nhi hai to naya banao

    if (!cart) {
      cart = await cart.Create({
        userId,
        items: [{ product: productId, quantity }],
        //   agar cart hai already ya nhi
      });
    } else {
      //cart hai -> product already hai ya nhi
      const item = await cart.item.find(
        (i) => i.product.toString() === productId,
      );

      if (item) {
        //  product already have then quenty increased
        item.quantity += quantity;
        cart.item.push({ product: productId, quantity });
      }
      await cart.save();
    }

    return res.status(201).json({ message: "product added into cart" });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

//  update Cart Item

const updateCartItem = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId, quantity } = req.body;

    if (!quantity <= 0) {
      return res.status(400).json({ message: "invalid quantity" });
    }

    const cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      return res.status(401).json({ message: "cart is empty" });
    }

    const item = cart.item.find(
      (item) => item.product.toString() === productId,
    );

    item.quantity = quantity;

    return res.status(200).json({
      message: "Cart updated",
      cart,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

// delete cart

const deleteProduct = async (req, res) => {
  try {
    const userId = req.user.id;
    await Cart.findAndDeleted({ user: userId });

    return res.status(200).json({
      message: "Cart deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

const getMyCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const cart = await Cart.findOne({ user: userId });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    return res.status(200).json({
      message: "Cart retrieved successfully",
      cart,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
};

export { addToCart, updateCartItem, deleteProduct, getMyCart };
