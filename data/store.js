export const products = [
    {
        id: 'vision-tab-pro-max',
        name: 'Vision Tab Pro Max',
        category: 'Tablets',
        price: 1299,
        image:
            'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=1200&q=80',
        description:
            'M3 Neural Engine, Liquid Retina display, and pro-level performance for creators.',
        specs: {
            processor: 'M3 Ultra',
            battery: '22 hours',
            display: '14 inch XDR OLED',
            storage: '256GB',
        },
    },
    {
        id: 'sonicflow-wireless',
        name: 'SonicFlow Wireless',
        category: 'Audio',
        price: 249,
        image:
            'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80',
        description:
            'Adaptive noise cancellation with spatial sound and premium comfort.',
        specs: {
            processor: 'Sonic A2',
            battery: '40 hours',
            display: 'N/A',
            storage: 'N/A',
        },
    },
    {
        id: 'cura-watch-v2',
        name: 'Cura Watch v2',
        category: 'Wearables',
        price: 399,
        image:
            'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=80',
        description:
            'Advanced health sensors and a refined titanium finish.',
        specs: {
            processor: 'Cura S9',
            battery: '14 days',
            display: 'AMOLED',
            storage: '32GB',
        },
    },
    {
        id: 'echo-sphere-gen-5',
        name: 'Echo Sphere Gen 5',
        category: 'Smart Home',
        price: 129,
        image:
            'https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&w=1200&q=80',
        description:
            'Room-filling audio and smart assistant controls in one device.',
        specs: {
            processor: 'Echo Core',
            battery: 'Plug-in',
            display: 'LED ring',
            storage: '16GB',
        },
    },
    {
        id: 'pro-glide-mouse',
        name: 'Pro Glide Mouse',
        category: 'Accessories',
        price: 59,
        image:
            'https://images.unsplash.com/photo-1613141411244-0e4ac259d217?auto=format&fit=crop&w=1200&q=80',
        description:
            'Ergonomic precision mouse for productivity and gaming.',
        specs: {
            processor: 'OpticSense 4',
            battery: '60 days',
            display: 'N/A',
            storage: 'N/A',
        },
    },
    {
        id: 'aurora-keyboard',
        name: 'Aurora Mechanical Keyboard',
        category: 'Accessories',
        price: 179,
        image:
            'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80',
        description:
            'Hot-swappable keys, ultra-low latency, and a soft ambient glow.',
        specs: {
            processor: 'Aurora Switchboard',
            battery: 'Wired / Wireless',
            display: 'RGB backlight',
            storage: 'Profiles onboard',
        },
    },
    {
        id: 'luma-cam-4k',
        name: 'Luma Cam 4K',
        category: 'Cameras',
        price: 699,
        image:
            'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80',
        description:
            'Creator-focused mirrorless camera with superb autofocus and color depth.',
        specs: {
            processor: 'Luma Vision Pro',
            battery: '580 shots',
            display: '3 inch flip LCD',
            storage: 'Dual SD',
        },
    },
    {
        id: 'nebula-vr-one',
        name: 'Nebula VR One',
        category: 'Gaming',
        price: 899,
        image:
            'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?auto=format&fit=crop&w=1200&q=80',
        description:
            'Standalone mixed-reality headset with a wide field of view and precise hand tracking.',
        specs: {
            processor: 'XR Neural One',
            battery: '3 hours',
            display: 'Dual 4K panels',
            storage: '128GB',
        },
    },
    {
        id: 'pulse-dock-pro',
        name: 'Pulse Dock Pro',
        category: 'Workstation',
        price: 249,
        image:
            'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
        description:
            'A full-featured desktop hub with power delivery, dual displays, and high-speed I/O.',
        specs: {
            processor: 'Pulse Hub X',
            battery: 'Plug-powered',
            display: 'Dual monitor support',
            storage: '10 ports',
        },
    },
    {
        id: 'halo-speaker-mini',
        name: 'Halo Speaker Mini',
        category: 'Audio',
        price: 99,
        image:
            'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=1200&q=80',
        description:
            'Compact room speaker with punchy bass and a 360-degree sound profile.',
        specs: {
            processor: 'Halo Audio Core',
            battery: '12 hours',
            display: 'Touch controls',
            storage: 'Bluetooth 5.3',
        },
    },
]

const slugify = (value) =>
    String(value || '')
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '')

const buildUniqueProductId = (name) => {
    const baseId = slugify(name) || `product-${Date.now()}`
    let nextId = baseId
    let suffix = 1

    while (products.some((product) => product.id === nextId)) {
        nextId = `${baseId}-${suffix}`
        suffix += 1
    }

    return nextId
}

export const addProduct = (payload = {}) => {
    const name = String(payload.name || '').trim()
    const category = String(payload.category || '').trim()
    const description = String(payload.description || '').trim()
    const image = String(payload.image || '').trim()
    const price = Number(payload.price)
    const specs = payload.specs && typeof payload.specs === 'object' ? payload.specs : {}

    if (!name || !category || !image || !Number.isFinite(price) || price <= 0) {
        return null
    }

    const product = {
        id: buildUniqueProductId(name),
        name,
        category,
        price,
        image,
        description,
        specs: {
            processor: String(specs.processor || '').trim(),
            battery: String(specs.battery || '').trim(),
            display: String(specs.display || '').trim(),
            storage: String(specs.storage || '').trim(),
        },
        rating: Number(payload.rating) > 0 ? Number(payload.rating) : 4.5,
        reviews: Number(payload.reviews) >= 0 ? Number(payload.reviews) : 0,
    }

    products.unshift(product)
    return product
}

let cartItems = [
    { productId: 'vision-tab-pro-max', quantity: 1 },
    { productId: 'sonicflow-wireless', quantity: 1 },
]

const TAX_RATE = 0.08

const buildCartItem = (entry) => {
    const product = products.find((item) => item.id === entry.productId)
    if (!product) {
        return null
    }

    const lineTotal = Number((product.price * entry.quantity).toFixed(2))

    return {
        productId: entry.productId,
        quantity: entry.quantity,
        lineTotal,
        product,
    }
}

export const getCart = () => {
    const items = cartItems.map(buildCartItem).filter(Boolean)
    const subtotal = Number(items.reduce((acc, item) => acc + item.lineTotal, 0).toFixed(2))
    const tax = Number((subtotal * TAX_RATE).toFixed(2))
    const total = Number((subtotal + tax).toFixed(2))

    return {
        items,
        summary: { subtotal, tax, total },
    }
}

export const setCartItem = (productId, quantity) => {
    const product = products.find((item) => item.id === productId)
    if (!product) {
        return false
    }

    const existingIndex = cartItems.findIndex((item) => item.productId === productId)

    if (quantity <= 0) {
        cartItems = cartItems.filter((item) => item.productId !== productId)
        return true
    }

    if (existingIndex >= 0) {
        cartItems[existingIndex].quantity = quantity
        return true
    }

    cartItems.push({ productId, quantity })
    return true
}

export const clearCart = () => {
    cartItems = []
}
