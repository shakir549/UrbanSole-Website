let express = require('express');
let mongoose = require('mongoose');
let Product = require('./productmodel');
require('dotenv').config();

let app = express();
app.use(express.json());

let dbUri = process.env.DBPORT || 'mongodb://localhost:27017/urbansole';
mongoose.connect(dbUri).then(() => {
    console.log("Connected to Database");
}).catch((err) => {
    console.log("Error connecting to Database: ", err);
});

app.listen(2000, () => {
    console.log("Server is running on port 2000");
});

// POST - Create new product
app.post('/products', (req, res) => {
    let newProduct = new Product({
        name: req.body.name,
        productCode: req.body.productCode,
        description: req.body.description,
        category: req.body.category,
        gender: req.body.gender,
        price: req.body.price,
        originalPrice: req.body.originalPrice,
        discount: req.body.discount,
        images: req.body.images,
        colors: req.body.colors,
        sizes: req.body.sizes,
        stock: req.body.stock,
        isNewProduct: req.body.isNewProduct,
        isFeatured: req.body.isFeatured,
        isBestSeller: req.body.isBestSeller,
        rating: req.body.rating,
        reviews: req.body.reviews,
        features: req.body.features,
        material: req.body.material,
        brand: req.body.brand
    });
    newProduct.save().then((product) => {
        res.status(201).send(product);
    }).catch((err) => {
        res.status(400).json({ message: err.message });
    });
});

// GET - Get all products
app.get('/products-select', (req, res) => {
    Product.find()
    .then((data) => {
        res.status(200).json(data);
    }).catch((err) => {
        res.status(500).json({ message: err.message });
    });
});

// GET - Get single product by ID
app.get('/products-select/:id', (req, res) => {
    let id = req.params.id;
    Product.findById(id)
    .then((data) => {
        if (data) {
            res.status(200).json(data);
        } else {
            res.status(404).json({ message: "Product not found" });
        }
    }).catch((err) => {
        res.status(500).json({ message: err.message });
    });
});

// PUT - Update product
app.put('/products-update/:id', (req, res) => {
    Product.findByIdAndUpdate(
        req.query.id,
        {
            name: req.body.name,
            productCode: req.body.productCode,
            description: req.body.description,
            category: req.body.category,
            gender: req.body.gender,
            price: req.body.price,
            originalPrice: req.body.originalPrice,
            discount: req.body.discount,
            images: req.body.images,
            colors: req.body.colors,
            sizes: req.body.sizes,
            stock: req.body.stock,
            isNewProduct: req.body.isNewProduct,
            isFeatured: req.body.isFeatured,
            isBestSeller: req.body.isBestSeller,
            rating: req.body.rating,
            reviews: req.body.reviews,
            features: req.body.features,
            material: req.body.material,
            brand: req.body.brand
        },
        { new: true }
    ).then((data) => {
        res.status(200).json(data);
    }).catch((err) => {
        res.status(400).json({ message: err.message });
    });
});

// DELETE - Delete product
app.delete('/products-delete/:id', (req, res) => {
    let id = req.params.id;
    Product.findByIdAndDelete(id)
    .then((data) => {
        if (data) {
            res.status(200).json({ message: "Product deleted successfully" });
        } else {
            res.status(404).json({ message: "Product not found" });
        }
    }).catch((err) => {
        res.status(400).json({ message: err.message });
    });
});
