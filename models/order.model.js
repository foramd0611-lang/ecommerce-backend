import { Schema, model } from 'mongoose'

const orderItemSchema = new Schema(
    {
        productId: { type: String, required: true },
        name: { type: String, required: true },
        category: { type: String, default: '' },
        image: { type: String, default: '' },
        price: { type: Number, required: true, min: 0 },
        quantity: { type: Number, required: true, min: 1 },
        lineTotal: { type: Number, required: true, min: 0 },
    },
    { _id: false },
)

const orderSchema = new Schema(
    {
        orderId: { type: String, required: true, unique: true },
        userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
        items: {
            type: [orderItemSchema],
            validate: {
                validator: (value) => Array.isArray(value) && value.length > 0,
                message: 'Order must include at least one item',
            },
        },
        subtotal: { type: Number, required: true, min: 0 },
        tax: { type: Number, required: true, min: 0 },
        total: { type: Number, required: true, min: 0 },
        shippingAddress: {
            fullName: { type: String, default: '' },
            street: { type: String, default: '' },
            city: { type: String, default: '' },
            postalCode: { type: String, default: '' },
        },
        paymentMethod: {
            type: { type: String, default: 'card' },
            cardLast4: { type: String, default: '' },
            expiryDate: { type: String, default: '' },
        },
        status: {
            type: String,
            enum: ['confirmed', 'processing', 'shipped', 'delivered'],
            default: 'confirmed',
        },
    },
    { timestamps: true },
)

export const Order = model('Order', orderSchema)
