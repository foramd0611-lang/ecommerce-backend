import express from 'express'
import {
    getAllOrders,
    createOrder,
    getProducts,
    createProduct,
    getUserOrders,
    updateOrderStatus,
} from '../controllers/shop.controller.js'
import { adminMiddleware, authMiddleware } from '../middlewares/auth.middleware.js'

const router = express.Router()

router.get('/products', getProducts)
router.post('/admin/products', authMiddleware, adminMiddleware, createProduct)
router.post('/orders', authMiddleware, createOrder)
router.get('/users/:userId/orders', authMiddleware, getUserOrders)
router.get('/admin/orders', authMiddleware, adminMiddleware, getAllOrders)
router.patch('/admin/orders/:orderId', authMiddleware, adminMiddleware, updateOrderStatus)

export default router
