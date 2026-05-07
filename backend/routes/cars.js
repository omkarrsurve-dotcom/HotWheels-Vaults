const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Car = require('../models/Car');
const { protect } = require('../middleware/auth');

// Multer setup for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = 'uploads/';
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, `car-${Date.now()}${path.extname(file.originalname)}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const types = /jpeg|jpg|png|gif|webp/;
    if (types.test(path.extname(file.originalname).toLowerCase()) && types.test(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'));
    }
  }
});

// GET all cars for logged-in user
router.get('/', protect, async (req, res) => {
  try {
    const { category, condition, search, sortBy, isFavorite } = req.query;
    let query = { user: req.user._id };

    if (category && category !== 'All') query.category = category;
    if (condition && condition !== 'All') query.condition = condition;
    if (isFavorite === 'true') query.isFavorite = true;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { series: { $regex: search, $options: 'i' } },
        { color: { $regex: search, $options: 'i' } }
      ];
    }

    let sortOption = { createdAt: -1 };
    if (sortBy === 'name') sortOption = { name: 1 };
    if (sortBy === 'year') sortOption = { year: -1 };
    if (sortBy === 'price') sortOption = { price: -1 };

    const cars = await Car.find(query).sort(sortOption);
    const total = await Car.countDocuments({ user: req.user._id });
    const favorites = await Car.countDocuments({ user: req.user._id, isFavorite: true });
    const forSale = await Car.countDocuments({ user: req.user._id, isForSale: true });

    res.json({ cars, stats: { total, favorites, forSale } });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET single car
router.get('/:id', protect, async (req, res) => {
  try {
    const car = await Car.findOne({ _id: req.params.id, user: req.user._id });
    if (!car) return res.status(404).json({ message: 'Car not found' });
    res.json(car);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST create car
router.post('/', protect, upload.single('image'), async (req, res) => {
  try {
    const carData = { ...req.body, user: req.user._id };
    if (req.file) carData.image = req.file.filename;
    if (carData.price) carData.price = parseFloat(carData.price);
    if (carData.year) carData.year = parseInt(carData.year);
    carData.isForSale = carData.isForSale === 'true';
    carData.isFavorite = carData.isFavorite === 'true';

    const car = await Car.create(carData);
    res.status(201).json({ message: 'Car added to collection!', car });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT update car
router.put('/:id', protect, upload.single('image'), async (req, res) => {
  try {
    const car = await Car.findOne({ _id: req.params.id, user: req.user._id });
    if (!car) return res.status(404).json({ message: 'Car not found' });

    const updateData = { ...req.body };
    if (req.file) updateData.image = req.file.filename;
    if (updateData.price) updateData.price = parseFloat(updateData.price);
    if (updateData.year) updateData.year = parseInt(updateData.year);
    if (updateData.isForSale !== undefined) updateData.isForSale = updateData.isForSale === 'true' || updateData.isForSale === true;
    if (updateData.isFavorite !== undefined) updateData.isFavorite = updateData.isFavorite === 'true' || updateData.isFavorite === true;

    const updatedCar = await Car.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true });
    res.json({ message: 'Car updated!', car: updatedCar });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PATCH toggle favorite
router.patch('/:id/favorite', protect, async (req, res) => {
  try {
    const car = await Car.findOne({ _id: req.params.id, user: req.user._id });
    if (!car) return res.status(404).json({ message: 'Car not found' });
    car.isFavorite = !car.isFavorite;
    await car.save();
    res.json({ message: `${car.isFavorite ? 'Added to' : 'Removed from'} favorites`, car });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE car
router.delete('/:id', protect, async (req, res) => {
  try {
    const car = await Car.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    if (!car) return res.status(404).json({ message: 'Car not found' });
    res.json({ message: 'Car removed from collection' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
