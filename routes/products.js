var express = require('express');
var router = express.Router();

var products = [
    { id: 1, name: 'Laptop', price: 999.99, description: 'Gaming laptop' },
    { id: 2, name: 'Smartphone', price: 699.99, description: 'Flagship phone' }
];

router.get('/', function (req, res) {
    res.json(products);
});

router.get('/:id', function (req, res) {
    var product = products.find(function (item) {
        return item.id === Number(req.params.id);
    });

    if (!product) {
        return res.status(404).json({ message: 'Product not found' });
    }

    return res.json(product);
});

router.post('/', function (req, res) {
    var { name, price, description } = req.body;

    if (!name || typeof price !== 'number') {
        return res.status(400).json({ message: 'Name and numeric price are required' });
    }

    var product = {
        id: products.length ? products[products.length - 1].id + 1 : 1,
        name: name,
        price: price,
        description: description || ''
    };

    products.push(product);
    return res.status(201).json(product);
});

router.put('/:id', function (req, res) {
    var product = products.find(function (item) {
        return item.id === Number(req.params.id);
    });

    if (!product) {
        return res.status(404).json({ message: 'Product not found' });
    }

    var { name, price, description } = req.body;

    if (name !== undefined) product.name = name;
    if (price !== undefined) {
        if (typeof price !== 'number') {
            return res.status(400).json({ message: 'Price must be numeric' });
        }
        product.price = price;
    }
    if (description !== undefined) product.description = description;

    return res.json(product);
});

router.delete('/:id', function (req, res) {
    var index = products.findIndex(function (item) {
        return item.id === Number(req.params.id);
    });

    if (index === -1) {
        return res.status(404).json({ message: 'Product not found' });
    }

    products.splice(index, 1);
    return res.json({ message: 'Product deleted' });
});

module.exports = router;
