const express = require('express');
const app = express();
const mongoose = require('mongoose');
const PORT = process.env.PORT || 3000;
const product = require('./Models/productSchema');

app.use(express.json());

mongoose.connect('mongodb://localhost:27017/product_app') .then(() => {
  console.log('Connected to MongoDB');
}).catch((err) => {
  console.error('Failed to connect to MongoDB', err);
}); 

app.post('/api/products', async (req, res) => {
    const Product = product;
    try {
        const newProduct = new Product(req.body);
        const savedProduct = await newProduct.save();
        res.status(201).json(savedProduct);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});


app.get('/api/products', async (req, res) => {
    const Product = product;
    try {
        const products = await Product.find();
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


app.get('/api/products/:id', async (req, res) => {
    const Product = product;
    try {
        const product = await Product.findById(req.params.id);  
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


app.put('/api/products/:id', async (req, res) => {
    const Product = product;
    try {
        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,   
            { new: true }
        );
        if (!updatedProduct) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.status(200).json(updatedProduct);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }   
});

app.delete('/api/products/:id', async (req, res) => {
    const Product = product;    
    try {
        const deletedProduct = await Product.findByIdAndDelete(req.params.id);
        if (!deletedProduct) {
            return res.status(404).json({ message: 'Product not found' });
        }
        res.status(200).json({ message: 'Product deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});









app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

app.get('/', (req, res) => {
  res.send('Hello, World!');
});


