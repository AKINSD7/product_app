const express = require('express');
const Product = require('../Models/Product.model');
const auth = require('../Middleware/Auth.middleware');
const upload = require('../Middleware/upload.middleware');
const cloudinary = require('../config/cloudinary');

const router = express.Router();


// All routes below require JWT
router.get('/', auth, async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

router.get('/:id', auth, async (req, res) => {
  const product = await Product.findById(req.params.id);
  res.json(product);
});

// ✅ CREATE PRODUCT WITH IMAGE UPLOAD
router.post('/', auth, upload.single('image'), async (req, res) => {
  try {
    let imageUrl = null;

    if (req.file) {
      const uploadResult = await cloudinary.uploader.upload(
        `data:${req.file.mimetype};base64,${req.file.buffer.toString('base64')}`,
        { folder: 'products2' }
      );

      imageUrl = uploadResult.secure_url;
    }

    const product = await Product.create({
      ...req.body,
      imageUrl,
      Createdby: req.user.email,
    });

    res.status(201).json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Product creation failed', error: error.message });
  }
});

router.put('/:id', auth, async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(product);
});

router.delete('/:id', auth, async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted successfully' });
});

module.exports = router;