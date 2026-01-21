/*

//  order structure :)
 ↓
Product stock check
 ↓
Total amount calculate
 ↓
Order create
 ↓
Stock reduce
 ↓
Cart clear

*/

//

import Cart from "../model/Cart.model.js";
import Category from "../model/category.model.js";
import Order from "../model/oder.model.js";
import Product from "../model/product.model.js";
import Cart from "../model/Cart.model.js";

const placrOrder = async (req, res) => {
  try {
    const userId = req.user.id;

    // user cart

    const cart = await Cart.findOne({ user: userId }).populate("items.product");

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    let totalammount = 0;

    const orderItem = cart.items.map((item) => {
      totalammount += item.product.price * item.quntity;

      return {
        product: item.product._id,
        quntity: item.quntity,
        price: item.product.price,
      };
    });

    const order = await Order.create({
      user: userId,
      items: orderItem,
      totalammount,
    });

    await Cart.findOneAndDelete({ user: userId });
    res.status(201).json({
      message: "Order placed successfully",
    });
  } catch (error) {
    return res.status(201).json({ message: "server error", error });
  }
};

//   get my order

const getMyorder = async (req, res) => {
  try {
    const userId = req.user.id;

    const order = (
      await Order.find({ user: userId }).populate("item.product")
    ).sort({ createdAt: -1 });

    return res.status(200).json({ message: "Order fetched" }, order);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

//  getSingle Order

const getSingleOrder = async (req, res) => {
  try {
    const { ordeId } = req.params;
    const order = await Order.findById(req.params.id).populate("item.product");

    if (!order) {
      return res.status(404).json({ message: "order not found" });
    }
    res.status(200).json({ order });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

export { placrOrder, getMyorder, getSingleOrder };
