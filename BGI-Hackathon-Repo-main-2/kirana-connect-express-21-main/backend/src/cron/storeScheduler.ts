import cron from 'node-cron';
import User from '../models/User';
import StoreSchedule from '../models/StoreSchedule';
import { Server } from 'socket.io';

export const initStoreScheduler = (io: Server) => {
  // Run every minute
  cron.schedule('* * * * *', async () => {
    try {
      const now = new Date();
      // Adjust to IST or local time appropriately. For simplicity, we use the server's local time string
      const currentTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
      const currentDay = now.getDay(); // 0-6
      const currentDate = now.toISOString().split('T')[0];

      const schedules = await StoreSchedule.find();
      
      for (const schedule of schedules) {
        let shouldBeOpen = true;
        let reason = '';
        let nextOpen = schedule.openTime;

        // 1. Check if Emergency Closed
        if (schedule.isEmergencyClosed) {
          shouldBeOpen = false;
          reason = schedule.emergencyCloseReason || 'Temporarily Closed';
        }
        // 2. Check if Weekly Off
        else if (schedule.weeklyOffDays.includes(currentDay)) {
          shouldBeOpen = false;
          reason = 'Weekly Off';
        }
        // 3. Check if Holiday
        else if (schedule.holidays.some((h: any) => h.date === currentDate)) {
          shouldBeOpen = false;
          reason = 'Holiday Closed';
        }
        // 4. Check time bounds
        else {
          let openT = schedule.openTime;
          let closeT = schedule.closeTime;

          // Check if today is a festival override
          const festival = schedule.festivalTimings.find((f: any) => f.date === currentDate);
          if (festival) {
            openT = festival.openTime;
            closeT = festival.closeTime;
          }

          if (currentTime < openT) {
            shouldBeOpen = false;
            reason = `Opens at ${openT}`;
            nextOpen = openT;
          } else if (currentTime >= closeT) {
            shouldBeOpen = false;
            reason = `Closed at ${closeT}`;
            nextOpen = 'Tomorrow'; // Simplified logic
          }
        }

        // Update the user (shopkeeper) status
        const shopUser = await User.findById(schedule.shopId);
        if (shopUser && (shopUser.isOpen !== shouldBeOpen || shopUser.closeReason !== reason)) {
          shopUser.isOpen = shouldBeOpen;
          shopUser.closeReason = reason;
          shopUser.nextOpenTime = nextOpen;
          await shopUser.save();

          // Broadcast status change
          io.emit('store_status_changed', {
            shopId: shopUser._id,
            isOpen: shouldBeOpen,
            reason: reason,
            nextOpen: nextOpen
          });
        }
      }
    } catch (error) {
      console.error('Store Scheduler Error:', error);
    }
  });

  console.log('Store Auto-Scheduler initialized');
};
