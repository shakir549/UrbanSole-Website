let mongoose = require('mongoose');

let Schemea = mongoose.Schema;

let productSchema = new Schemea({
    name: {
        type: String,
        required: true
    },
    productCode: {
        type: String,
        required: true,
        unique: true
    },
    description: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    gender: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    originalPrice: {
        type: Number
    },
    discount: {
        type: Number,
        default: 0
    },
    images: {
        type: [String],
        default: []
    },
    colors: {
        type: [String],
        default: []
    },
    sizes: {
        type: [String],
        default: []
    },
    stock: {
        type: Number,
        required: true,
        default: 0
    },
    isNewProduct: {
        type: Boolean,
        default: false
    },
    isFeatured: {
        type: Boolean,
        default: false
    },
    isBestSeller: {
        type: Boolean,
        default: false
    },
    rating: {
        type: Number,
        default: 0
    },
    reviews: {
        type: Number,
        default: 0
    },
    features: {
        type: [String],
        default: []
    },
    material: {
        type: String
    },
    brand: {
        type: String,
        default: 'Urbansole'
    }
});

module.exports = mongoose.model('Product', productSchema);

