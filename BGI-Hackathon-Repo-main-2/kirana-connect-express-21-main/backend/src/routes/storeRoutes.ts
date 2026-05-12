import express from 'express';
import StoreSchedule from '../models/StoreSchedule';
import User from '../models/User';

const router = express.Router();

// Get Store Schedule
router.get('/:shopId', async (req, res) => {
  try {
    let schedule = await StoreSchedule.findOne({ shopId: req.params.shopId });
    if (!schedule) {
      // Create default if not exists
      schedule = await StoreSchedule.create({ shopId: req.params.shopId });
    }
    res.json(schedule);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching schedule', error });
  }
});

// Update Store Schedule (Admin or Shopkeeper)
router.put('/:shopId', async (req, res) => {
  try {
    const schedule = await StoreSchedule.findOneAndUpdate(
      { shopId: req.params.shopId },
      req.body,
      { new: true, upsert: true }
    );
    res.json({ message: 'Schedule updated successfully', schedule });
  } catch (error) {
    res.status(500).json({ message: 'Error updating schedule', error });
  }
});

// Get Live Shop Status
router.get('/:shopId/live-status', async (req, res) => {
  try {
    const shopUser = await User.findById(req.params.shopId);
    if (!shopUser) return res.status(404).json({ message: 'Shop not found' });
    
    res.json({
      isOpen: shopUser.isOpen,
      closeReason: shopUser.closeReason,
      nextOpenTime: shopUser.nextOpenTime
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching live status', error });
  }
});

export default router;
