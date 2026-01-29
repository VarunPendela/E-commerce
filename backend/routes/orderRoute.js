import express from 'express'
import {placeorder,placeorderRazorpay,placeorderStripe,allorders,userOrders,updateStatus,verifyStripe, verifyRazorPay} from '../controllers/orderController.js'
import adminAuth from './middleware/adminAuth.js'
import authUser from '../middleware/auth.js'

const orderRouter=express.Router()

//Admin features
orderRouter.post('/list',adminAuth,allorders)
orderRouter.post('/status',adminAuth,updateStatus)

//Payment features
orderRouter.post('/place',authUser,placeorder)
orderRouter.post('/stripe',authUser,placeorderStripe)
orderRouter.post('/razorpay',authUser,placeorderRazorpay)

//userfeature
orderRouter.post('/userorders',authUser,userOrders)
//verify payment
orderRouter.post('/verifyStripe',authUser,verifyStripe)
orderRouter.post('/verifyRazorPay',authUser,verifyRazorPay)

export default orderRouter