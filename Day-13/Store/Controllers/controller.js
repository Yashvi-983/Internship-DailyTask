import Customer from '../Models/Customers.js'
import Order from '../Models/Orders.js'
import Product from '../Models/Products.js' 
import dotenv from 'dotenv'  
import mongoose from "mongoose";
import jwt from 'jsonwebtoken' 

const createUser = async(req, res)=> {
    const { name, phone, email, password, address } = req.body
    const customer = await Customer.create({ name, phone, email, password, address })

    const AccessToken = jwt.sign(
        { customerId: customer._id},
        process.env.ACCESS_TOKEN_SECRET,
        { expiresIn: "15m"}
    )

    const refreshToken = jwt.sign(
        { customerId: customer._id},
        process.env.REFRESH_TOKEN_SECRET,
        { expiresIn: "7d"}
    )

    customer.refreshToken = refreshToken
    await customer.save()

    res.cookie("accessToken", AccessToken, {
            httpOnly: true,
            secure: false,
            sameSite: "strict",
    });
   
    res.cookie("refreshToken", refreshToken, {
        secure: false,
        httpOnly: true,
        sameSite: "strict",
    });

    res.json({ customer})                         
}                                       

const updateUser = async (req, res) => {
    const updated = await Customer.findOneAndUpdate(
        { name: req.params.name},
        req.body,
        {new: true}     
    ).select("-refreshToken")
    if(!updated) return res.status(404).json({message:"Customer not found"})
    res.json({message:"Customer Data Updated.", updated})
}

const deleteUser = async(req, res)=>{
    const deleted = await Customer.findOneAndDelete({name: req.params.name})
    if(!deleted) return res.status(404).json({message:"Customer not found."})
    res.json({message:"Customer Deleted."})
}

const createProduct = async(req, res) => {
    const { p_name, p_category, p_desc, p_price, p_stock } = req.body
    const product = await Product.create({ p_name, p_category, p_desc, p_price, p_stock })
    return res.json({message: "Product created.",product})
}

const updateProduct = async (req, res)=>{
    const updated = await Product.findOneAndUpdate(
        {p_name: req.params.p_name},
        req.body,
        {new: true}
    )
    if(!updated) return res.status(404).json({message:"Produt not found."})
    res.json({message:"Product Updated." ,updated})
}

const deleteProduct = async(req, res)=>{
    const deleted = await Product.findOneAndDelete({p_name: req.params.p_name})
    if(!deleted) return res.status(404).json({message: "Product Doesn't Exist."})
    res.json({message:"Product Deleted"})
}

const createOrder = async(req, res) => {
    const { c_id, products, order_date, status, total_amount } = req.body
    const customer = await Customer.findById(c_id).select('address');
    const order = await Order.create({ c_id, products, order_date, status, total_amount, address: customer.address })
    return res.json({message:"Order placed." ,order})
}

const cart = async (req, res) => {
    const cartdata = await Order.find({ c_id: req.params.c_id})
    res.json({message: cartdata})
}

const cancelOrder = async(req, res)=>{
    const cancel = await Order.findOneAndDelete({c_id: req.params.c_id})
    res.json({message:"Order Cancelled."})
}

const login = async(req, res) => {
    const { email, password } = req.body
    const customer = await Customer.findOne({ email }).select("-password -refreshToken")
    if(!customer) return res.status(404).json({message:'Customer not found!'})
    
    const AccessToken = jwt.sign(
        { customerId: customer._id},
        process.env.ACCESS_TOKEN_SECRET,
        { expiresIn: "15m"}
    )
    const refreshToken = jwt.sign(
        { customerId: customer._id},   
        process.env.REFRESH_TOKEN_SECRET,
        { expiresIn: "7d"}
    )
        
    return res.json({customer, AccessToken, refreshToken })
}                                  

const logout = async(req, res) => {
    const { name, email} = req.body
    const customer = await Customer.findOne({email})
    if(!customer) return res.status(404).json({message:"Customer not found"})
    res.clearCookie('AccessToken')  
    res.clearCookie('refreshToken')  
    res.json({message:"Logged out."})
}

const month_sales = async (req, res)=>{
    try {
            const sales = await Order.aggregate([
            {
                $group:{
                    _id:{
                        month:{ $month: "$order_date" }
                    },
                    total_sales:{$sum: "$total_amount"}
                }
            },
            {$sort:{"_id.month":1}}
        ])
        res.json(sales)
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch sales data" });
    }
}

const cust_order = async (req, res) => {
  try {
    const cust_id = req.params.c_id;
    if (!mongoose.Types.ObjectId.isValid(cust_id)) {
      return res.status(400).json({ error: "Invalid customer id" });
    }

    const orders = await Order.aggregate([
      {
        $match: { c_id: new mongoose.Types.ObjectId(cust_id) }
      },
      {                                                  
        $group: {
          _id: "$c_id",
          total_orders: { $sum: 1 }
        }
      }
    ]);             

    res.json({ message: "No. of orders for this customer", orders });
  } catch (error) {
    console.error("Aggregation error:", error);
    res.status(500).json({ error: "Failed to fetch data" });
  }
}                   

const best_selling = async(req, res) =>{
    try {                                                                              
        const best = await Order.aggregate([
            {
                $unwind:"$products"     
            },
            {
                $group: {
                    _id:"$products.p_id",
                    total_sold: {$sum: "$products.order_qty"}
                }
            },           
            { $sort: { "total_sold": -1}},
            {$limit:5},
            {
                $lookup:{
                    from:"products",
                    localField:"_id",
                    foreignField:"_id",
                    as:"productDetails"
                }
            },
            {$unwind: "$productDetails"}, 
            {
                $project:{
                    _id:0,
                    productId:"$productDetails._id",
                    Name:"$productDetails.p_name",
                    total_sold:1
                }
            }
        ])
        res.json({message:"Top 5 best selling products:" ,best})
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch data" });
    }
}

const averageOrderValue = async (req, res) => {
  try {
    const result = await Order.aggregate([
      {
        $group: {
          _id: null,
          avgOrderValue: { $avg: "$total_amount" }
        }
      }
    ]);
    res.json({ averageOrderValue: result[0]?.avgOrderValue || 0 });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to calculate average order value" });
  }
}

export {month_sales,cust_order, best_selling, averageOrderValue, createUser, updateUser, deleteUser ,createProduct, updateProduct, deleteProduct ,createOrder,cancelOrder ,cart,login, logout}
// {
//     "name":"Ayushiii",  
//     "email":"ayu@gmail.com",
//     "password":"12dfs",
//     "phone":2356465247,              
    // "address":{             
    //         "street":"money plant high street",
    //         "city":"Ahmedabad",
    //         "state":"Gujrat",
    //         "country":"India"
    // }                                                            
//                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  
// {
//     "p_name":" Black Bodycon",
//     "p_category":"Bodycon",
//     "p_desc":"A Black Bodycon",
//     "p_price":"₹1500",
//     "p_stock":100
// }                                                                                                                                                         