const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env.local') });

// We use require for simplicity in a standalone script
const MONGODB_URI = process.env.MONGODB_URI?.replace(/\/+$/, '');

if (!MONGODB_URI) {
    console.error('Please define the MONGODB_URI environment variable inside .env.local');
    process.exit(1);
}

const ProductSchema = new mongoose.Schema({
    title: String,
    price: Number,
    originalPrice: Number,
    discount: String,
    rating: Number,
    reviews: Number,
    trusted: Boolean,
    description: String,
    images: [String],
}, { timestamps: true });

const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema);

const products = [
    {
        title: 'Adrika Pretty Sarees',
        price: 449,
        originalPrice: 649,
        discount: '30%',
        rating: 4.2,
        reviews: 1200,
        trusted: true,
        description: 'Elegant and comfortable saree for all occasions. Made with high quality fabric.',
        images: ['#', '#', '#', '#']
    },
    {
        title: 'Fancy Designer Kurti',
        price: 299,
        originalPrice: 499,
        discount: '40%',
        rating: 3.9,
        reviews: 450,
        trusted: false,
        description: 'Stylish kurti perfect for casual wear. Breathable and soft material.',
        images: ['#', '#']
    },
    {
        title: 'Stylish Men Shirts',
        price: 349,
        originalPrice: 599,
        discount: '42%',
        rating: 4.5,
        reviews: 800,
        trusted: true,
        description: 'Premium quality cotton shirts for men. Regular fit.',
        images: ['#', '#', '#']
    },
    {
        title: 'Classy Handbags',
        price: 599,
        originalPrice: 999,
        discount: '40%',
        rating: 4.1,
        reviews: 300,
        trusted: true,
        description: 'Spacious and trendy handbag. Durable material with multiple compartments.',
        images: ['#', '#']
    },
    {
        title: 'Trendy Sunglasses',
        price: 199,
        originalPrice: 399,
        discount: '50%',
        rating: 3.8,
        reviews: 150,
        trusted: false,
        description: 'UV protection sunglasses. Cool and trendy design.',
        images: ['#']
    },
    {
        title: 'Cotton Bedsheets',
        price: 499,
        originalPrice: 899,
        discount: '44%',
        rating: 4.3,
        reviews: 2000,
        trusted: true,
        description: 'Double bedsheet with pine pillow covers. 100% cotton.',
        images: ['#', '#', '#']
    },
    {
        title: 'Wireless Earbuds',
        price: 799,
        originalPrice: 1599,
        discount: '50%',
        rating: 4.0,
        reviews: 500,
        trusted: true,
        description: 'High bass wireless earbuds with long battery life.',
        images: ['#', '#']
    },
    {
        title: 'Kitchen Container Set',
        price: 249,
        originalPrice: 499,
        discount: '50%',
        rating: 4.6,
        reviews: 1100,
        trusted: true,
        description: 'Airtight containers for kitchen storage. BPA free plastic.',
        images: ['#', '#', '#', '#']
    },
    {
        title: 'Gold Plated Jewellery Set',
        price: 399,
        originalPrice: 1299,
        discount: '69%',
        rating: 4.4,
        reviews: 2500,
        trusted: true,
        description: 'Traditional gold plated necklace set with earrings. Perfect for weddings.',
        images: ['#', '#']
    },
    {
        title: 'Matte Liquid Lipstick',
        price: 149,
        originalPrice: 299,
        discount: '50%',
        rating: 4.1,
        reviews: 6000,
        trusted: true,
        description: 'Long-lasting matte liquid lipstick. Smudge-proof and waterproof.',
        images: ['#']
    },
    {
        title: 'Boys Cotton T-shirt',
        price: 199,
        originalPrice: 399,
        discount: '50%',
        rating: 4.0,
        reviews: 300,
        trusted: false,
        description: 'Soft cotton t-shirt for boys. Breathable and comfortable.',
        images: ['#', '#']
    },
    {
        title: 'Smart Watch Z10',
        price: 999,
        originalPrice: 2999,
        discount: '66%',
        rating: 4.3,
        reviews: 800,
        trusted: true,
        description: 'Bluetooth calling smartwatch with heart rate monitoring.',
        images: ['#', '#']
    },
    {
        title: 'Wall Decor Stickers',
        price: 129,
        originalPrice: 249,
        discount: '48%',
        rating: 4.5,
        reviews: 1500,
        trusted: true,
        description: 'PVC vinyl wall stickers. Easy to apply and remove.',
        images: ['#', '#']
    },
    {
        title: 'Non-Stick Tawa',
        price: 499,
        originalPrice: 899,
        discount: '44%',
        rating: 4.2,
        reviews: 900,
        trusted: true,
        description: 'Aluminium non-stick tawa. Durable and heat resistant.',
        images: ['#']
    },
    {
        title: 'Sofa Cover Set',
        price: 649,
        originalPrice: 1499,
        discount: '56%',
        rating: 3.9,
        reviews: 400,
        trusted: false,
        description: 'Elasticated sofa cover set. Stretchable and washable.',
        images: ['#', '#', '#']
    },
    {
        title: 'Makeup Brush Set',
        price: 299,
        originalPrice: 599,
        discount: '50%',
        rating: 4.3,
        reviews: 2200,
        trusted: true,
        description: 'Professional 12-piece makeup brush set with pouch.',
        images: ['#', '#']
    },
    {
        title: 'Running Shoes for Men',
        price: 549,
        originalPrice: 1199,
        discount: '54%',
        rating: 4.1,
        reviews: 3500,
        trusted: true,
        description: 'Lightweight and comfortable running shoes. Mesh upper for breathability.',
        images: ['#', '#']
    },
    {
        title: 'Anarkali Suit Set',
        price: 899,
        originalPrice: 1999,
        discount: '55%',
        rating: 4.4,
        reviews: 700,
        trusted: true,
        description: 'Rayon printed Anarkali suit with dupatta. Festive wear.',
        images: ['#', '#', '#']
    },
    {
        title: 'Leather Wallet for Men',
        price: 199,
        originalPrice: 499,
        discount: '60%',
        rating: 4.0,
        reviews: 1200,
        trusted: false,
        description: 'Bifold leather wallet. Sleek and stylish design.',
        images: ['#']
    },
    {
        title: 'Kitchen Knife Set',
        price: 149,
        originalPrice: 299,
        discount: '50%',
        rating: 4.5,
        reviews: 500,
        trusted: true,
        description: 'Stainless steel knife set with wooden block.',
        images: ['#', '#']
    },
];

async function seed() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to MongoDB');

        await Product.deleteMany({});
        console.log('Cleared existing products');

        await Product.insertMany(products);
        console.log('Seeded initial products');

        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}

seed();
