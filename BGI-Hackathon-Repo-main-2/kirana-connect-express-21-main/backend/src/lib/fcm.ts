import admin from 'firebase-admin';
import Notification from '../models/Notification';

// Initialize Firebase Admin (Only if credentials exist)
try {
  if (!admin.apps.length) {
    // In a real startup MVP, load serviceAccountKey.json
    // For this dev environment, we use a try-catch to allow local dev without keys
    admin.initializeApp({
      credential: admin.credential.applicationDefault() 
    });
    console.log('Firebase Admin Initialized');
  }
} catch (error) {
  console.log('Firebase Admin not initialized (Missing credentials). Falling back to mock notifications.');
}

export const sendPushNotification = async (
  userId: string, 
  role: string, 
  title: string, 
  body: string, 
  type: string, 
  fcmToken?: string,
  relatedId?: string
) => {
  try {
    // 1. Save to Database
    const notification = await Notification.create({
      userId,
      role,
      title,
      body,
      type,
      relatedId
    });

    // 2. Send via FCM if token and admin app exist
    if (fcmToken && admin.apps.length) {
      const message = {
        notification: { title, body },
        data: { type, relatedId: relatedId || '' },
        token: fcmToken
      };
      const response = await admin.messaging().send(message);
      
      // Update DB with FCM message ID
      notification.fcmMessageId = response;
      await notification.save();
      return { success: true, messageId: response };
    }

    return { success: true, mock: true, dbId: notification._id };
  } catch (error) {
    console.error('Error sending notification:', error);
    return { success: false, error };
  }
};
