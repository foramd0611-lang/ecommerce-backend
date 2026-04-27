import { addProduct, products } from '../data/store.js'
import { Order } from '../models/order.model.js'

const TAX_RATE = 0.08
const ORDER_STATUSES = ['confirmed', 'processing', 'shipped', 'delivered']

const buildOrderId = () => `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`

const normalizeItems = (items = []) => {
    return items
        .map((item) => {
            const product = item.product && typeof item.product === 'object' ? item.product : null
            const matchedProduct =
                products.find(
                    (entry) =>
                        entry.id === item.productId ||
                        entry.id === item.id ||
                        entry.id === item.sku ||
                        (product && (entry.id === product.productId || entry.id === product.id)),
                ) || null

            const productId =
                item.productId ||
                item.id ||
                item.sku ||
                (product ? product.productId || product.id : undefined) ||
                matchedProduct?.id
            const name =
                item.name ||
                item.title ||
                item.productName ||
                (product ? product.name || product.title : undefined) ||
                matchedProduct?.name
            const category = item.category || (product ? product.category : '') || matchedProduct?.category || ''
            const image = item.image || (product ? product.image : '') || matchedProduct?.image || ''
            const price =
                Number(
                    item.price ??
                    item.unitPrice ??
                    item.amount ??
                    (product ? product.price : 0) ??
                    matchedProduct?.price ??
                    0,
                ) || 0
            const quantity = Number(item.quantity ?? item.qty ?? item.count ?? 0) || 0

            if (!productId || !name || quantity <= 0) {
                return null
            }

            return {
                productId: String(productId),
                name: String(name),
                category: category ? String(category) : '',
                image: image ? String(image) : '',
                price,
                quantity,
                lineTotal: Number((price * quantity).toFixed(2)),
            }
        })
        .filter(Boolean)
}

export const getProducts = async (req, res) => {
    try {
        return res.status(200).json({
            success: true,
            products,
        })
    } catch (err) {
        console.error('Get products error:', err)
        return res.status(500).json({ success: false, message: 'Unable to fetch products' })
    }
}

export const createProduct = async (req, res) => {
    try {
        const body = req.body && typeof req.body === 'object' ? req.body : {}
        const payload =
            body.product && typeof body.product === 'object'
                ? body.product
                : body.payload && typeof body.payload === 'object'
                    ? body.payload
                    : body

        const product = addProduct(payload)

        if (!product) {
            return res.status(400).json({
                success: false,
                message: 'Please provide a valid product name, category, image, and price',
            })
        }

        return res.status(201).json({
            success: true,
            message: 'Product created successfully',
            product,
            products,
        })
    } catch (err) {
        console.error('Create product error:', err)
        return res.status(500).json({ success: false, message: 'Unable to create product' })
    }
}

const pickItemsFromPayload = (payload = {}) => {
    if (Array.isArray(payload.items)) return payload.items
    if (Array.isArray(payload.cartItems)) return payload.cartItems
    if (Array.isArray(payload.orderItems)) return payload.orderItems
    if (payload.cart && Array.isArray(payload.cart.items)) return payload.cart.items
    if (payload.checkout && Array.isArray(payload.checkout.items)) return payload.checkout.items
    if (payload.data && Array.isArray(payload.data.items)) return payload.data.items
    return []
}

export const createOrder = async (req, res) => {
    try {
        const body = req.body && typeof req.body === 'object' ? req.body : {}
        const payload =
            body.order && typeof body.order === 'object'
                ? body.order
                : body.payload && typeof body.payload === 'object'
                    ? body.payload
                    : body

        const items = pickItemsFromPayload(payload)
        const { shippingAddress = {}, paymentMethod = {} } = payload
        const normalizedItems = normalizeItems(items)

        if (normalizedItems.length === 0) {
            return res.status(400).json({
                success: false,
                message: `Cart is empty or invalid items payload (received: ${items.length})`,
            })
        }

        const subtotal = Number(
            normalizedItems.reduce((sum, item) => sum + item.lineTotal, 0).toFixed(2),
        )
        const tax = Number((subtotal * TAX_RATE).toFixed(2))
        const total = Number((subtotal + tax).toFixed(2))

        const order = await Order.create({
            orderId: buildOrderId(),
            userId: req.user._id,
            items: normalizedItems,
            subtotal,
            tax,
            total,
            shippingAddress: {
                fullName: shippingAddress.fullName || '',
                street: shippingAddress.street || '',
                city: shippingAddress.city || '',
                postalCode: shippingAddress.postalCode || '',
            },
            paymentMethod: {
                type: paymentMethod.type || 'card',
                cardLast4: paymentMethod.cardLast4 || '',
                expiryDate: paymentMethod.expiryDate || '',
            },
            status: 'confirmed',
        })

        return res.status(201).json({
            success: true,
            message: 'Payment successful. Order saved.',
            order,
        })
    } catch (err) {
        console.error('Create order error:', err)
        return res.status(500).json({ success: false, message: 'Unable to place order' })
    }
}

export const getUserOrders = async (req, res) => {
    try {
        const { userId } = req.params

        if (String(req.user._id) !== String(userId)) {
            return res.status(403).json({ success: false, message: 'Forbidden' })
        }

        const orders = await Order.find({ userId }).sort({ createdAt: -1 })
        return res.status(200).json({ success: true, orders })
    } catch (err) {
        console.error('Get orders error:', err)
        return res.status(500).json({ success: false, message: 'Unable to fetch orders' })
    }
}

export const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .sort({ createdAt: -1 })
            .populate('userId', 'name email role')

        return res.status(200).json({ success: true, orders })
    } catch (err) {
        console.error('Get all orders error:', err)
        return res.status(500).json({ success: false, message: 'Unable to fetch orders' })
    }
}

export const updateOrderStatus = async (req, res) => {
    try {
        const { orderId } = req.params
        const { status } = req.body || {}

        if (!ORDER_STATUSES.includes(status)) {
            return res.status(400).json({ success: false, message: 'Invalid order status' })
        }

        const order = await Order.findOneAndUpdate(
            { orderId },
            { status },
            { new: true },
        ).populate('userId', 'name email role')

        if (!order) {
            return res.status(404).json({ success: false, message: 'Order not found' })
        }

        return res.status(200).json({
            success: true,
            message: 'Order status updated',
            order,
        })
    } catch (err) {
        console.error('Update order status error:', err)
        return res.status(500).json({ success: false, message: 'Unable to update order' })
    }
}
