import express from 'express';
import jwt from 'jsonwebtoken';
import User from '../models/User';
import Session from '../models/Session';

const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || 'your_super_secret_jwt_key';
const REFRESH_SECRET = process.env.REFRESH_SECRET || 'your_super_secret_refresh_key';

// Mock OTP storage (In production, use Redis or a DB)
const otpCache = new Map<string, string>();

// 1. Send OTP
router.post('/send-otp', async (req, res) => {
  try {
    const { phone } = req.body;
    if (!phone) return res.status(400).json({ message: 'Phone number is required' });

    // For demo numbers, we don't need to send a real SMS
    const demoNumbers = ['9000000001', '9000000002', '9000000003', '9000000004'];
    let otp = '123456'; // Default for demo

    if (!demoNumbers.includes(phone)) {
      otp = Math.floor(100000 + Math.random() * 900000).toString();
      // Here you would call Twilio/Firebase to send the real OTP
      console.log(`REAL OTP for ${phone}: ${otp}`);
    }

    otpCache.set(phone, otp);
    res.json({ message: 'OTP sent successfully', demo: demoNumbers.includes(phone) });
  } catch (error) {
    res.status(500).json({ message: 'Error sending OTP', error });
  }
});

// 2. Verify OTP & Login
router.post('/verify-otp', async (req, res) => {
  try {
    const { phone, otp, deviceId, deviceInfo } = req.body;
    if (!phone || !otp) return res.status(400).json({ message: 'Phone and OTP are required' });

    const cachedOtp = otpCache.get(phone);
    if (cachedOtp !== otp) {
      return res.status(400).json({ message: 'Invalid OTP' });
    }

    // OTP verified, find or create user
    let user = await User.findOne({ phone });
    if (!user) {
      // Auto-assign roles based on demo numbers if new
      let role: any = 'customer';
      if (phone === '9000000002') role = 'shopkeeper';
      if (phone === '9000000003') role = 'rider';
      if (phone === '9000000004') role = 'admin';

      user = new User({
        phone,
        role,
        isVerified: true,
        isDemo: ['9000000001', '9000000002', '9000000003', '9000000004'].includes(phone)
      });
      await user.save();
    }

    // Generate Tokens
    const accessToken = jwt.sign({ userId: user._id, role: user.role }, JWT_SECRET, { expiresIn: '1h' });
    const refreshToken = jwt.sign({ userId: user._id }, REFRESH_SECRET, { expiresIn: '7d' });

    // Save Session
    const session = new Session({
      userId: user._id,
      deviceId: deviceId || 'unknown',
      deviceInfo: deviceInfo || 'unknown',
      refreshToken
    });
    await session.save();

    otpCache.delete(phone);

    res.json({
      message: 'Login successful',
      user: {
        id: user._id,
        phone: user.phone,
        role: user.role,
        name: user.name
      },
      accessToken,
      refreshToken
    });
  } catch (error) {
    res.status(500).json({ message: 'Error verifying OTP', error });
  }
});

// 3. Refresh Token
router.post('/refresh-token', async (req, res) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) return res.status(401).json({ message: 'Refresh token required' });

    const decoded: any = jwt.verify(refreshToken, REFRESH_SECRET);
    const session = await Session.findOne({ userId: decoded.userId, refreshToken, isActive: true });

    if (!session) return res.status(403).json({ message: 'Invalid refresh token session' });

    const user = await User.findById(decoded.userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const newAccessToken = jwt.sign({ userId: user._id, role: user.role }, JWT_SECRET, { expiresIn: '1h' });
    res.json({ accessToken: newAccessToken });
  } catch (error) {
    res.status(403).json({ message: 'Token refresh failed', error });
  }
});

// 4. Logout
router.post('/logout', async (req, res) => {
  try {
    const { refreshToken } = req.body;
    await Session.findOneAndUpdate({ refreshToken }, { isActive: false });
    res.json({ message: 'Logged out successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Logout failed', error });
  }
});

export default router;
