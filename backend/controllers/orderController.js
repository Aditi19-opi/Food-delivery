import orderModel from "../models/ordermodel.js";
import userModel from "../models/userModel.js";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// const getOrder = async (req, res) => {
//   try {
//     let orderData = await orderModel.findById(req.body.userId);
//     // let cartData = orderData.cartData;
//     res.json({ success: true, orderData });
//   } catch (error) {
//     console.log(error);
//     res.json({ success: false, message: "Error" });
//   }
// };

// placing user order from frontend
const placeOrder = async (req, res) => {
  const frontend_url = "http://localhost:5174";
  try {
    if (!req.body.items || req.body.items.length === 0) {
      return res.json({ success: false, message: "Cart is empty" });
    }

    let totalAmount = 0;
    req.body.items.forEach((item) => {
      totalAmount += item.price * item.quantity;
    });

    const newOrder = new orderModel({
      userId: req.body.userId,
      items: req.body.items,
      amount: totalAmount,
      address: req.body.address,
    });
    await newOrder.save();
    await userModel.findByIdAndUpdate(req.body.userId, { cartData: {} });
    console.log(req.userId);

    const line_item = req.body.items.map((item) => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: item.name,
        },
        unit_amount: item.price * 100,
      },
      quantity: item.quantity,
    }));

    line_item.push({
      price_data: {
        currency: "usd",
        product_data: {
          name: "Delivery Charges",
        },
        unit_amount: 29 * 100,
      },
      quantity: 1,
    });

    const session = await stripe.checkout.sessions.create({
      line_items: line_item,
      mode: "payment",
      success_url: `${frontend_url}/verify?success=true&orderId=${newOrder._id}`,
      cancel_url: `${frontend_url}/verify?success=false&orderId=${newOrder._id}`,
    });

    res.json({ success: true, session_url: session.url });
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

const verifyOrder = async (req, res) => {
  const { orderId, success } = req.body;
  try {
    if (success === "true") {
      await orderModel.findByIdAndUpdate(orderId, { payment: true });
      res.json({ success: true, message: "Paid" });
    }
    else {
      await orderModel.findByIdAndDelete(orderId)
      res.json({ success: false, message: "Not Paid" });

    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

// user order for frontend
const userOrder = async (req, res) => {
  try {
    const order = await orderModel.find({userId: req.body.userId})
    res.json({success:true, data:order})
  } catch (error) {
    console.log(error)
    res.json({success:true, message:"Error"})
  }
}

// list order for admin
const listOrder = async (req, res) => {
  try {
    const order = await orderModel.find({})
    res.json({success:true, data:order})

  } catch (error) {
    console.log(error)
    res.json({success:true, message:"Error"})
    
  }
}
// update the order status
const updateStatus = async (req, res) => {
  try {
    await orderModel.findByIdAndUpdate(req.body.orderId,{status:req.body.status})
    res.json({success:true, message:"Status updated"})
  } catch (error ) {
    console.log(error);
    res.json({success:true, message:"Error"})

  }

}

export { placeOrder, verifyOrder, userOrder, listOrder, updateStatus };
