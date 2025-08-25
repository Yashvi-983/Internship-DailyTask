import express from 'express'
const router = express.Router()
import {month_sales, best_selling, cust_order, averageOrderValue, createUser, updateUser, deleteUser, cart ,createProduct, updateProduct, deleteProduct ,createOrder,login, logout, cancelOrder } from '../Controllers/controller.js'

router.route('/month-sales').get(month_sales)
router.route('/best-selling').get(best_selling)
router.route('/cust-order/:c_id').get(cust_order)
router.route('/avg-order').get(averageOrderValue)
router.route('/customer').post(createUser)  
router.route('/update-user/:name').patch(updateUser)  
router.route('/delete-user/:name').delete(deleteUser)  
router.route('/product').post(createProduct)
router.route('/update-product/:p_name').patch(updateProduct)  
router.route('/delete-product/:p_name').delete(deleteProduct)  
router.route('/order').post(createOrder)  
router.route('/cancel-order/:c_id').delete(cancelOrder)  
router.route('/cart/:c_id').get(cart)
router.route('/login').post(login)  
router.route('/logout').post(logout)

export default router