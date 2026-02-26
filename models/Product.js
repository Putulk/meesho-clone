import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please provide a title for this product.'],
    },
    price: {
        type: Number,
        required: [true, 'Please provide a price.'],
    },
    originalPrice: {
        type: Number,
    },
    discount: {
        type: String,
    },
    rating: {
        type: Number,
        default: 0,
    },
    reviews: {
        type: Number,
        default: 0,
    },
    trusted: {
        type: Boolean,
        default: false,
    },
    description: {
        type: String,
    },
    category: {
        type: String,
        required: [true, 'Please provide a category for this product.'],
        index: true,
    },
    images: {
        type: [String],
        default: ['#'],
    },
}, {
    timestamps: true,
});

export default mongoose.models.Product || mongoose.model('Product', ProductSchema);
