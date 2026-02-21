//placing order using COD method
import orderModel from '../models/orderModel.js'
import userModel from '../models/userModel.js';
import Stripe from 'stripe'
import razorpay from 'razorpay'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const RazorpayInstance=new razorpay({
      key_id:process.env.RAZORPAY_KEY_ID,
      key_secret:process.env.RAZORPAY_KEY_SECRET
})



import jwt from "jsonwebtoken";

//global variable
const currency = 'inr'
const deliveryCharge = 10

const placeOrder = async (req, res) => {
      try {
            const { userId, items, amount, address } = req.body;


            const orderData = {
                  userId,
                  items,
                  address,
                  amount,
                  paymentMethod: 'cod',
                  payment: false,
                  date: Date.now()

            }

            const newOrder = new orderModel(orderData);
            await newOrder.save();
            await userModel.findByIdAndUpdate(userId, { cartData: {} })
            res.json({ success: true, message: 'Order Placed' })
      } catch (error) {
            console.log(error);
            res.json({ success: false, message: error.message });
      }
}

//placing order using Stripe method
const placeOrderStripe = async (req, res) => {
      try {
            const { userId, items, amount, address } = req.body;
            const { origin } = req.headers;
            const orderData = {
                  userId,
                  items,
                  address,
                  amount,
                  paymentMethod: 'stripe',
                  payment: false,
                  date: Date.now()

            }
            const newOrder = new orderModel(orderData);
            await newOrder.save();

            const line_items = items.map((item) => ({
                  price_data: {
                        currency: currency,
                        product_data: {
                              name: item.name
                        },
                        unit_amount: item.price * 100,

                  },
                  quantity: item.quantity
            }))
            line_items.push({
                  price_data: {
                        currency: currency,
                        product_data: {
                              name: 'Delivery charges'
                        },
                        unit_amount: deliveryCharge * 100,

                  },
                  quantity: 1
            })
            const session = await stripe.checkout.sessions.create({
                  success_url: `${origin}/verify?success=true&orderId=${newOrder._id}`,
                  cancel_url: `${origin}/verify?success=false&orderId=${newOrder._id}`,
                  line_items,
                  mode: 'payment'
            })
            res.json({ success: true, session_url: session.url })

      } catch (error) {
            console.log(error);
            res.json({ success: false, message: error.message });
      }
}

//verify stripe

const verifyStripe = async (req, res) => {
      const { userId, success, orderId } = req.body;
      try {
            if (success === 'true') {
                  await orderModel.findByIdAndUpdate(orderId, { payment: true })
                  await orderModel.findByIdAndUpdate(userId, { cartData: {} })
                  res.json({ success: true });
            } else {
                  await orderModel.findByIdAndDelete(orderId);
                  res.json({ success: false });
            }
      } catch (error) {
            console.log(error);
            res.json({ success: false, message: error.message });
      }
}

//verify razorpay
const verifyRazorpay=async(req,res)=>{
      try {
            
            const{userId,razorpay_order_id}=req.body;
            const orderInfo=await RazorpayInstance.orders.fetch(razorpay_order_id);
            if(orderInfo.status==='paid'){
                  await orderModel.findByIdAndUpdate(orderInfo.receipt,{payment:true})
                  await userModel.findByIdAndUpdate(userId,{cartData:{}})
                  res.json({success:true,message:'Payment successfull'})
            }else{
                   res.json({success:false,message:'Payment failed'})
            }
      } catch (error) {
            
      }
}

//placing order using Razorpay method
const placeOrderRazorpay = async (req, res) => {

        try {
             const { userId, items, amount, address } = req.body;
            
            const orderData = {
                  userId,
                  items,
                  address,
                  amount,
                  paymentMethod: 'Razorpay',
                  payment: false,
                  date: Date.now()

            }
            const newOrder = new orderModel(orderData);
            await newOrder.save();

            const options={
                  amount:amount,
                  currency:currency.toUpperCase(),
                  receipt:newOrder._id.toString()
            }
            await RazorpayInstance.orders.create(options,(error,order)=>{
                if(error){
                  console.log(error);
                  return res.json({success:false ,message:error});
                }
                res.json({success:true ,order})
            })
        } catch (error) {
            console.log(error);
            res.json({ success: false, message: error.message });
        }
}

//All order for Admin pannel
const allOrders = async (req, res) => {
      try {
            const orders = await orderModel.find({});
            res.json({ success: true, orders });
      } catch (error) {
            console.log(error);
            res.json({ success: false, message: error.message });
      }
}

//user order data for frontend
const userOrders = async (req, res) => {
      try {
            const token = req.headers.token;
            //   const {userId}=req.body;
            if (!token) {
                  return res.json({ success: false, message: "Not Authorized" });
            }
            const token_decode = jwt.verify(token, process.env.JWT_SECRET);
            const orders = await orderModel.find({ userId: token_decode.id });
            res.json({ success: true, orders });
      } catch (error) {
            console.log(error);
            res.json({ success: false, message: error.message });
      }
}

//update order status form admin pannel
const updateStatus = async (req, res) => {
      try {
            const { orderId, status } = req.body;
            await orderModel.findByIdAndUpdate(orderId, { status })
            res.json({ success: true, message: 'status updated' })
      } catch (error) {
            console.log(error);
            res.json({ success: false, message: error.message });
      }
}

export { verifyRazorpay,verifyStripe, placeOrder, placeOrderRazorpay, placeOrderStripe, allOrders, updateStatus, userOrders }