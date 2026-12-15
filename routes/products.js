const express = require('express');

const router = express.Router();

let products = [
    { id: 1, name: "Laptop", price: 1200 },
    { id: 2, name: "Phone", price: 800 }
];

router.get('/', (req, res) => {
    res.json(products);
});

router.post('/', (req, res) => {
    const { name, price } = req.body;

    if (!name || price === undefined) {
        return res.status(400).json({
            message: "Name and price are required"
        });
    }

    const newProduct = {
        id: products.length + 1,
        name,
        price
    };

    products.push(newProduct);

    res.status(201).json(newProduct);
});

router.put('/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const product = products.find(product => product.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    const { name, price } = req.body;

    product.name = name || product.name;
    product.price = price ?? product.price;

    res.json({
        message: "Product updated",
        product
    });
});

router.delete('/:id', (req, res) => {
    const id = parseInt(req.params.id);

    products = products.filter(product => product.id !== id);

    res.json({ message: "Product deleted" });
});

module.exports = router;
