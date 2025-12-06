// src/utils/notificationHandler.ts

import { Platform, PermissionsAndroid } from 'react-native';
import notifee, { AndroidImportance, EventType } from '@notifee/react-native';
import messaging from '@react-native-firebase/messaging';
import { AsyncStorageService } from '../utills/asyncstorage';
import { APIURL1 } from '../environment/apiConfig';

export const requestNotificationPermission = async () => {
  if (Platform.OS === 'android' && Platform.Version >= 33) {
    const permission = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS);
    if (permission !== PermissionsAndroid.RESULTS.GRANTED) return;
  }

  const authStatus = await messaging().requestPermission();
  const enabled =
    authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
    authStatus === messaging.AuthorizationStatus.PROVISIONAL;

  if (enabled) getFcmToken();
};

const getFcmToken = async () => {
  try {
    const token = await messaging().getToken();
    console.log('FCM Token:', token);
  } catch (err) {
    console.error('FCM token error:', err);
  }
};

const displayNotification = async (notification: { title: string; body: string; data?: any }) => {
  const channelId = await notifee.createChannel({
    id: 'default',
    name: 'Default Channel',
    importance: AndroidImportance.HIGH,
  });

  await notifee.displayNotification({
    title: notification.title,
    body: notification.body,
    data: notification.data,
    android: {
      channelId,
      smallIcon: 'ic_launcher',
      actions: [
        { title: 'Reply', pressAction: { id: 'reply' }, input: true },
        { title: 'Mark as Read', pressAction: { id: 'mark-as-read' } },
        { title: 'Mute', pressAction: { id: 'mute' } },
      ],
    },
  });
};

const onSend = async (replyText: string, receiverId: string) => {
  const now = new Date();
  const isoTime = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, -1);

  const user = await AsyncStorageService.getUser();
  const currentUserId = user?.userData?.userId;

  const chatMessage = {
    senderId: currentUserId,
    recipientId: receiverId,
    content: replyText,
    lastMessageTimestamp: isoTime,
  };

  try {
    const response = await fetch(`${APIURL1}/auth/user/sendmsg`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(chatMessage),
    });
    const result = await response.text();
    console.log('Message sent via HTTP POST:', result);
  } catch (error) {
    console.error('Failed to send message via HTTP POST:', error);
  }
};

const markMessageAsRead = async (receiverId: string) => {
  try {
    const user = await AsyncStorageService.getUser();
    const myHeaders = new Headers();
    myHeaders.append('Content-Type', 'application/json');
    myHeaders.append('Authorization', `Bearer ${user.token}`);

    const response = await fetch(
      `${APIURL1}/auth/user/read?senderId=${user.userData.userId}&receiverId=${receiverId}`,
      { method: 'POST', headers: myHeaders }
    );
    const result = await response.text();
    console.log('Message marked as read:', result);
  } catch (error) {
    console.error('Error marking message as read:', error);
  }
};

const notifyUserDataStatus = async (senderId: string) => {
  try {
    const response = await fetch(`${APIURL1}/auth/user/dataStatus?senderId=${senderId}&dataStatus=on`, {
      method: 'POST',
    });
    const result = await response.text();
    console.log('User data status updated:', result);
  } catch (error) {
    console.error('Error updating user data status:', error);
  }
};

export const initializeNotificationHandlers = () => {
  notifee.onForegroundEvent(async ({ type, detail }) => {
    const { notification, pressAction, input } = detail;
    if (!notification) return;
    const receiverId = notification.data?.receiverId;

    if (type === EventType.ACTION_PRESS) {
      if (pressAction.id === 'reply' && input && receiverId) {
        await onSend(input, receiverId);
      } else if (pressAction.id === 'mark-as-read' && receiverId) {
        await markMessageAsRead(receiverId);
      } else if (pressAction.id === 'mute') {
        console.log('Muted notifications for user:', receiverId);
      }
    }
  });

  notifee.onBackgroundEvent(async ({ type, detail }) => {
    const { notification, pressAction, input } = detail;
    if (!notification) return;
    const receiverId = notification.data?.receiverId;

    if (type === EventType.ACTION_PRESS) {
      if (pressAction.id === 'reply' && input && receiverId) {
        await onSend(input, receiverId);
      } else if (pressAction.id === 'mark-as-read' && receiverId) {
        await markMessageAsRead(receiverId);
      } else if (pressAction.id === 'mute') {
        console.log('Muted from background:', receiverId);
      }
    }
  });

  // Foreground FCM Message Handler
  messaging().onMessage(async remoteMessage => {
    if (remoteMessage.notification) {
      await displayNotification({
        title: remoteMessage.notification.title || '',
        body: remoteMessage.notification.body || '',
        data: remoteMessage.data,
      });

      const senderId = remoteMessage?.data?.senderId;
      if (senderId) {
        await notifyUserDataStatus(senderId);
      }
    }
  });

  // Background FCM Message Handler
  messaging().setBackgroundMessageHandler(async remoteMessage => {
    const senderId = remoteMessage?.data?.senderId;
    if (senderId) {
      await notifyUserDataStatus(senderId);
    }
  });
};
