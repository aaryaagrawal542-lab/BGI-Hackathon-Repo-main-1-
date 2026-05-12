import express from 'express';
import Shop from '../models/Shop';
import { SHOPS } from '../mockData';

const router = express.Router();

// Get all shops
router.get('/', async (req, res) => {
  try {
    const shops = await Shop.find();
    if (shops.length === 0) return res.json(SHOPS);
    res.json(shops);
  } catch (error) {
    console.error('DB Error, returning mock data:', error);
    res.json(SHOPS);
  }
});

// Get shop by ID
router.get('/:id', async (req, res) => {
  try {
    const shop = await Shop.findById(req.params.id);
    if (!shop) {
      const mockShop = SHOPS.find(s => s._id === req.params.id);
      if (mockShop) return res.json(mockShop);
      return res.status(404).json({ message: 'Shop not found' });
    }
    res.json(shop);
  } catch (error) {
    const mockShop = SHOPS.find(s => s._id === req.params.id);
    if (mockShop) return res.json(mockShop);
    res.status(500).json({ message: 'Error fetching shop', error });
  }
});

// Create a shop (simplified for now)
router.post('/', async (req, res) => {
  try {
    const newShop = new Shop(req.body);
    const savedShop = await newShop.save();
    res.status(201).json(savedShop);
  } catch (error) {
    res.status(400).json({ message: 'Error creating shop', error });
  }
});

export default router;
