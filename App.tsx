import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  Image,
  Text,
  Platform,
  PermissionsAndroid,
  AppRegistry,
  AppState,
} from 'react-native';
import Routes from './src/utills/Navigations/Routes';
import { QueryClient } from '@tanstack/react-query';
import { NativeBaseProvider } from 'native-base';
import NetInfo from '@react-native-community/netinfo';
import notifee, {
  AndroidAction,
  AndroidImportance,
  EventType,
  AndroidStyle,
} from '@notifee/react-native';
import messaging from '@react-native-firebase/messaging';
import { LogBox } from 'react-native';
import { ImageUtils } from './src/utills/ImageUtils';
import { ThemeProvider } from './src/context/ThemeContext';
import { TextEncoder } from 'text-encoding';
import { WebSocketProvider } from './src/screens/BottomTop/MessageTab/ChatService';
import { SearchProfileProvider } from './src/hooks/useSearchCriteria';
import { APIURL, APIURL1 } from './src/environment/apiConfig';
import { AsyncStorageService } from './src/utills/asyncstorage';
import { sendFCMNotification } from './src/request/notificationApi';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { navigate } from './src/utills/Navigations/NavigationService';
import { name as appName } from './app.json';
import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';

LogBox.ignoreLogs(['Warning: ...']);
LogBox.ignoreAllLogs();

// Export queryClient for use in notification handlers
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 24 * 60 * 60 * 1000,
      gcTime: 24 * 60 * 60 * 1000, // Updated from cacheTime to gcTime
    },
  },
});

declare global {
  var stompClient: any;
  var currentUserId: string;
  var fcmToken: string;
  var isAppInForeground: boolean;
  var currentChatUserId: string | null;
  var currentScreen: string | null;
  var processedNotifications: Set<string>;
}

const asyncStoragePersister = createAsyncStoragePersister({
  storage: AsyncStorage,
});

global.TextEncoder = TextEncoder as any;
global.isAppInForeground = true;
global.currentScreen = null;
global.currentChatUserId = null;
global.processedNotifications = new Set<string>();

// Storage keys for conversation history
const NOTIFICATION_STORAGE_KEY = 'notification_history_';
const MAX_MESSAGES_PER_CONVERSATION = 50;

// Save message to history (for chat messages only) - UPDATED FOR NEW FORMAT
const saveMessageToHistory = async (senderId: string, message: any) => {
  try {
    const key = `${NOTIFICATION_STORAGE_KEY}${senderId}`;
    const existingData = await AsyncStorage.getItem(key);
    let messages = existingData ? JSON.parse(existingData) : [];

    // NEW: Normalize message content (support both 'msg' and 'content')
    const normalizedMessage = {
      ...message,
      content: message.content || message.msg || '',
      timestamp: Date.now(),
    };

    messages.push(normalizedMessage);

    if (messages.length > MAX_MESSAGES_PER_CONVERSATION) {
      messages = messages.slice(-MAX_MESSAGES_PER_CONVERSATION);
    }

    await AsyncStorage.setItem(key, JSON.stringify(messages));
    console.log('💾 [NEW FORMAT] Message saved to history:', senderId, 'Content:', normalizedMessage.content);
  } catch (error) {
    console.error('❌ Error saving message history:', error);
  }
};

// Get message history
const getMessageHistory = async (senderId: string) => {
  try {
    const key = `${NOTIFICATION_STORAGE_KEY}${senderId}`;
    const data = await AsyncStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('❌ Error getting message history:', error);
    return [];
  }
};

// Clear message history
const clearMessageHistory = async (senderId: string) => {
  try {
    const key = `${NOTIFICATION_STORAGE_KEY}${senderId}`;
    await AsyncStorage.removeItem(key);
    console.log('🗑️ Message history cleared:', senderId);
  } catch (error) {
    console.error('❌ Error clearing message history:', error);
  }
};

// ✅ NEW: Parse Message object from backend
interface MessageData {
  type: 'chat' | 'general';
  msg: string;
  senderId: string;
  recipientId: string;
  senderUsername: string;
  recipientUsername?: string;
  to?: string;
  priority?: string;
  senderFcmToken?: string;
  senderImage?: string;
}

// ✅ Check if notification is a chat message - UPDATED FOR NEW MESSAGE FORMAT
const isChatNotification = (data: any): boolean => {
  console.log('🔍 [NEW FORMAT] Checking notification type:', JSON.stringify(data));

  // NEW: Backend sends type field directly
  if (data?.type === 'general') {
    console.log('❌ Type is general - NOT a chat');
    return false;
  }

  if (data?.type === 'chat') {
    console.log('✅ Type is chat - IS a chat');
    return true;
  }

  // Fallback: Check if it has chat-specific fields from Message object
  // NEW: Backend sends 'msg' instead of 'content'
  if (data?.senderId && data?.senderUsername && (data?.msg || data?.content) && data?.recipientId) {
    console.log('✅ Has chat fields (senderId, senderUsername, msg/content, recipientId) - IS a chat');
    return true;
  }

  console.log('❌ No type and missing chat fields - NOT a chat');
  return false;
};

// ✅ Generate unique notification ID
const generateNotificationId = (data: any): string => {
  const senderId = data?.senderId || '';
  const timestamp = data?.timestamp || Date.now();
  const content = data?.content || '';
  return `${senderId}-${timestamp}-${content.substring(0, 10)}`;
};


// ✅ Display GENERAL notification (no actions, updates count) - UPDATED FOR NEW FORMAT
const displayGeneralNotification = async (data: any) => {
  try {
    console.log('📢 [NEW FORMAT] Displaying general notification:', JSON.stringify(data));

    const channelId = await notifee.createChannel({
      id: 'general_notifications',
      name: 'General Notifications',
      importance: AndroidImportance.HIGH,
      sound: 'default',
    });

    // NEW: Use 'msg' field from Message object
    const notificationBody = data?.msg || data?.content || data?.message || 'You have a new notification';
    const notificationTitle = data?.senderUsername || 'Notification';

    await notifee.displayNotification({
      id: `general-${Date.now()}`,
      title: notificationTitle,
      body: notificationBody,
      android: {
        channelId,
        color: '#FE5346',
        largeIcon: 'ic_notification',
        pressAction: { id: 'default' },
        showTimestamp: true,
        autoCancel: true,
      },
      data: {
        ...data,
        type: 'general',
        navigateTo: 'NotificationsScreen',
      },
    });

    console.log('✅ [NEW FORMAT] General notification displayed:', notificationTitle, '-', notificationBody);

    // 🔥 CRITICAL: Immediately update notification count
    await queryClient.invalidateQueries({ queryKey: ['notifaction'] });
    await queryClient.refetchQueries({ queryKey: ['notifaction'] });

    console.log('🔄 Notification count updated');
  } catch (error) {
    console.error('❌ Error displaying general notification:', error);
  }
};

// ✅ Display CHAT notification (with Reply & Mark as Read actions) - UPDATED FOR NEW FORMAT
const displayGroupedChatNotification = async (
  senderId: string,
  senderUsername: string,
  data: any
) => {
  try {
    console.log('💬 [NEW FORMAT] Displaying chat notification for:', senderUsername, 'Data:', JSON.stringify(data));

    const history = await getMessageHistory(senderId);

    const channelId = await notifee.createChannel({
      id: 'chat_messages',
      name: 'Chat Messages',
      importance: AndroidImportance.HIGH,
      sound: 'default',
    });

    const actions: AndroidAction[] = [
      {
        title: 'Mark as Read',
        pressAction: { id: 'mark-as-read' },
      },
      {
        title: 'Reply',
        pressAction: { id: 'reply' },
        input: {
          allowFreeFormInput: true,
          placeholder: 'Type your reply...',
        },
      },
    ];

    // NEW: Support both 'msg' and 'content' fields
    const messageContent = data?.msg || data?.content || '';

    const messages = history.map((msg: any) => ({
      text: msg.content || msg.msg || '',
      timestamp: msg.timestamp,
      person: {
        name: msg.isOutgoing ? 'You' : senderUsername,
      },
    }));

    const notificationConfig: any = {
      id: `chat-${senderId}`,
      title: senderUsername,
      body: history.length > 0 ? (history[history.length - 1].content || history[history.length - 1].msg) : messageContent,
      android: {
        channelId,
        actions,
        smallIcon: 'ic_launcher',
        pressAction: { id: 'default' },
        showTimestamp: true,
        tag: `chat-${senderId}`,
        groupSummary: false,
        color: '#FE5346',
        autoCancel: true,
      },
      data: {
        ...data,
        type: 'chat',
        // Normalize data for consistency
        content: messageContent,
        senderFcmToken: data?.to || data?.senderFcmToken,
      },
    };

    if (messages.length > 0) {
      notificationConfig.android.style = {
        type: AndroidStyle.MESSAGING,
        person: {
          name: senderUsername,
        },
        messages: messages,
      };
    }

    await notifee.displayNotification(notificationConfig);
    console.log(`✅ [NEW FORMAT] Chat notification displayed for ${senderUsername} with message: "${messageContent}"`);
  } catch (error) {
    console.error('❌ Error displaying chat notification:', error);
  }
};

// ✅ Handle notification navigation
const handleNotificationNavigation = async (data: any) => {
  console.log('📍 Navigation triggered:', JSON.stringify(data));

  try {
    const notifType = data?.type;

    console.log('📍 Navigation type check:', notifType);

    // PRIORITY 1: General notifications → NotificationsScreen
    if (notifType === 'general' || data?.navigateTo === 'NotificationsScreen') {
      console.log('🧭 → NotificationsScreen (general)');
      setTimeout(() => {
        navigate('NotificationsScreen');
      }, 500);
      return;
    }

    // PRIORITY 2: Chat notifications → MessageScreen
    if (notifType === 'chat') {
      if (!data?.senderId) {
        console.log('⚠️ No senderId for chat navigation');
        return;
      }

      await clearMessageHistory(data.senderId);

      const Chatuser = {
        recipientId: data.senderId,
        userId: data.senderId,
        username: data.senderUsername || 'User',
        fcmToken: data.senderFcmToken || '',
        imageBytes: data.senderImage || null,
        status: 'Online',
      };

      console.log('🧭 → MessageScreen with user:', data.senderUsername);
      setTimeout(() => {
        navigate('Message', {
          screen: 'MessageScreen',
          params: {
            Chatuser: Chatuser,
            activeScreen: 'MessageScreen',
          },
        });
      }, 500);
      return;
    }

    // PRIORITY 3: Custom screen navigation
    if (data?.screen) {
      let params = {};
      try {
        params = typeof data?.params === 'string' ? JSON.parse(data.params) : data?.params || {};
      } catch (err) {
        console.warn('⚠️ Failed to parse params');
      }

      console.log('🧭 → Custom screen:', data.screen);
      setTimeout(() => {
        navigate(data.screen, params);
      }, 500);
      return;
    }

    // Go to NotificationsScreen
    setTimeout(() => {
      navigate('NotificationsScreen');
    }, 500);
  } catch (error) {
    console.error('❌ Navigation error:', error);
  }
};

// ✅ Send reply message (via API + WebSocket) - UPDATED FOR NEW FORMAT
const onSend = async (replyText: string, receiverId: string, senderData: any) => {
  try {
    console.log('📩 [NEW FORMAT] Sending reply:', replyText, 'to:', receiverId);
    console.log('📩 Sender data:', JSON.stringify(senderData));

    const user = await AsyncStorageService.getUser();
    const currentUserId = user?.userData?.userId;

    if (!currentUserId) {
      console.warn('⚠️ currentUserId is null');
      return false;
    }

    const now = new Date();
    const offset = now.getTimezoneOffset() * 60000;
    const localTime = new Date(now.getTime() - offset);
    const isoTime = localTime.toISOString().slice(0, -1);

    const chatMessage = {
      senderId: currentUserId,
      recipientId: receiverId,
      content: replyText.trim(),
      lastMessageTimestamp: isoTime,
    };

    let messageSent = false;

    // 1. HTTP API Call
    try {
      const httpResponse = await fetch(`${APIURL1}/auth/sendmsgForReplay`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`,
        },
        body: JSON.stringify(chatMessage),
      });

      if (httpResponse.ok) {
        const httpResult = await httpResponse.text();
        console.log('✅ HTTP Message sent:', httpResult);
        messageSent = true;
      } else {
        console.error('❌ HTTP Error:', httpResponse.status);
      }
    } catch (httpError) {
      console.error('❌ HTTP Error:', httpError);
    }

    // 2. WebSocket Call
    if (global.stompClient?.connected) {
      try {
        global.stompClient.publish({
          destination: '/app/user/sendmsg',
          body: JSON.stringify(chatMessage),
        });
        console.log('✅ WebSocket Message sent');
        messageSent = true;
      } catch (wsError) {
        console.error('❌ WebSocket Error:', wsError);
      }
    } else {
      console.warn('⚠️ WebSocket not connected - message sent via HTTP only');
    }

    // 3. Send FCM notification to recipient
    // NEW: Extract FCM token from 'to' field or 'senderFcmToken'
    const recipientFcmToken = senderData?.to || senderData?.senderFcmToken;

    if (
      messageSent &&
      recipientFcmToken &&
      recipientFcmToken !== 'string' &&
      recipientFcmToken !== 'null' &&
      recipientFcmToken !== ''
    ) {
      try {
        await sendFCMNotification(
          currentUserId,
          receiverId,
          replyText,
          user?.userData?.username || 'User',
          senderData?.senderUsername || 'User',
          recipientFcmToken,
          'chat' // Send as chat type
        );
        console.log('✅ [NEW FORMAT] FCM notification sent to recipient');
      } catch (fcmError) {
        console.error('❌ FCM notification error:', fcmError);
      }
    }

    // 4. Save reply to history
    await saveMessageToHistory(receiverId, {
      content: replyText,
      msg: replyText,
      senderId: currentUserId,
      senderUsername: user?.userData?.username || 'You',
      isOutgoing: true,
    });

    // 5. Invalidate queries
    queryClient.invalidateQueries({ queryKey: ['ConversationList'] });
    queryClient.invalidateQueries({ queryKey: ['MessageList'] });

    console.log('✅ [NEW FORMAT] Reply sent successfully');
    return messageSent;
  } catch (error) {
    console.error('❌ Error in onSend:', error);
    return false;
  }
};

// ✅ Mark message as read
const markMessageAsRead = async (senderId: string) => {
  try {
    console.log('📖 Marking messages as read from:', senderId);

    const user = await AsyncStorageService.getUser();
    const currentUserId = user?.userData?.userId;

    if (!currentUserId) {
      console.warn('⚠️ currentUserId is null');
      return false;
    }

    const response = await fetch(
      `${APIURL1}/auth/user/read?senderId=${senderId}&receiverId=${currentUserId}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`,
        },
      }
    );

    if (response.ok) {
      const result = await response.text();
      console.log('✅ Marked as read:', result);

      await clearMessageHistory(senderId);

      queryClient.invalidateQueries({ queryKey: ['ConversationList'] });
      queryClient.invalidateQueries({ queryKey: ['unReadList'] });
      queryClient.invalidateQueries({ queryKey: ['MessageList'] });

      return true;
    } else {
      console.error('❌ Mark as read failed:', response.status);
      return false;
    }
  } catch (error) {
    console.error('❌ Error marking as read:', error);
    return false;
  }
};

// ✅ Background event handler (notification actions)
notifee.onBackgroundEvent(async ({ type, detail }) => {
  const data = detail?.notification?.data;
  console.log('[BackgroundEvent] Type:', type, 'Data:', JSON.stringify(data));

  if (!data) return;

  const senderId = String(data.senderId || '');

  if (type === EventType.ACTION_PRESS) {
    const actionId = detail.pressAction?.id;
    console.log('🎬 Action pressed (BG):', actionId);

    if (actionId === 'reply') {
      const replyText = detail.input;

      if (!replyText || replyText.trim() === '') {
        console.warn('⚠️ Empty reply text');
        return;
      }

      console.log('📩 Reply (BG):', replyText);

      const success = await onSend(replyText, senderId, data);

      if (success) {
        await displayGroupedChatNotification(senderId, String(data.senderUsername || ''), data);
      }
    }

    if (actionId === 'mark-as-read') {
      console.log('✅ Marking as read (BG)');
      await markMessageAsRead(senderId);
    }
  }

  if (type === EventType.PRESS) {
    console.log('📱 Notification pressed (BG) - Navigating...');
    await handleNotificationNavigation(data);
  }

  if (type === EventType.DISMISSED) {
    console.log('🗑️ Notification dismissed');
    if (senderId) {
      await clearMessageHistory(senderId);
    }
  }
});

// ✅ Background message handler (handles incoming notifications in background/quit state) - UPDATED FOR NEW FORMAT
const backgroundMessageHandler = async (remoteMessage: any) => {
  console.log('═══════════════════════════════════════════════════════');
  console.log('🔔 [BGHandler] NEW MESSAGE RECEIVED (Background/Quit)');
  console.log('═══════════════════════════════════════════════════════');
  console.log('[BGHandler] Full message:', JSON.stringify(remoteMessage, null, 2));

  const data = remoteMessage?.data || {};
  console.log('[BGHandler] Extracted data:', JSON.stringify(data, null, 2));

  const notificationId = generateNotificationId(data);

  // Prevent duplicate processing
  if (global.processedNotifications.has(notificationId)) {
    console.log('[BGHandler] ⚠️ Duplicate notification ignored');
    return;
  }

  global.processedNotifications.add(notificationId);

  // Clean up old processed IDs
  if (global.processedNotifications.size > 100) {
    const arr = Array.from(global.processedNotifications);
    global.processedNotifications = new Set(arr.slice(-100));
  }

  const isChat = isChatNotification(data);

  console.log('[BGHandler] 🔍 Notification Type Analysis:');
  console.log('  - type field:', data?.type);
  console.log('  - senderId:', data?.senderId);
  console.log('  - recipientId:', data?.recipientId);
  console.log('  - senderUsername:', data?.senderUsername);
  console.log('  - msg:', data?.msg);
  console.log('  - content:', data?.content);
  console.log('  - to (FCM token):', data?.to);
  console.log('  - priority:', data?.priority);
  console.log('  ➡️ isChat:', isChat);

  // 🔥 NEW: Check if this is your own message - DON'T show notification for your own messages
  const user = await AsyncStorageService.getUser();
  const currentUserId = user?.userData?.userId;
  
  if (currentUserId && data?.senderId && String(data.senderId) === String(currentUserId)) {
    console.log('[BGHandler] ⚠️ This is your own message - notification suppressed');
    console.log('  - Your userId:', currentUserId);
    console.log('  - Message senderId:', data.senderId);
    console.log('═══════════════════════════════════════════════════════');
    return;
  }

  // WAIT for Firebase notification to display first (increased delay)
  await new Promise(resolve => setTimeout(resolve, 1500));

  // HANDLE CHAT NOTIFICATIONS
  if (isChat) {
    console.log('[BGHandler] 💬 Processing as CHAT notification');

    // NEW: Support both 'msg' and 'content' fields
    const messageContent = data?.msg || data?.content;

    if (!data.senderUsername || !messageContent || !data.senderId) {
      console.log('[BGHandler] ❌ Invalid chat data - missing required fields');
      console.log('  - senderUsername:', data.senderUsername);
      console.log('  - messageContent:', messageContent);
      console.log('  - senderId:', data.senderId);
      return;
    }

    try {
      // Save to history
      await saveMessageToHistory(String(data.senderId || ''), {
        content: messageContent,
        msg: messageContent,
        senderId: data.senderId,
        senderUsername: data.senderUsername,
        isOutgoing: false,
      });

      // Display Notifee notification with actions
      await displayGroupedChatNotification(String(data.senderId || ''), String(data.senderUsername || ''), data);
      console.log('[BGHandler] ✅ Chat notification displayed successfully');

    } catch (error) {
      console.error('[BGHandler] ❌ Error displaying chat notification:', error);
    }
    console.log('═══════════════════════════════════════════════════════');
    return;
  }

  // HANDLE GENERAL NOTIFICATIONS - Let Firebase handle it, just update count
  console.log('[BGHandler] 📢 Processing as GENERAL notification');

  // Just update notification count in app
  setTimeout(async () => {
    await queryClient.invalidateQueries({ queryKey: ['notifaction'] });
    await queryClient.refetchQueries({ queryKey: ['notifaction'] });
    console.log('[BGHandler] 🔄 Notification count updated');
  }, 500);
  console.log('═══════════════════════════════════════════════════════');
};

messaging().setBackgroundMessageHandler(backgroundMessageHandler);

AppRegistry.registerHeadlessTask(
  'RNFirebaseBackgroundMessage',
  () => backgroundMessageHandler
);

const App = () => {
  const [isConnected, setIsConnected] = useState<boolean | null>(null);
  const [fcmToken, setFcmToken] = useState<string | null>(null);

  const requestUserPermission = async () => {
    try {
      if (Platform.OS === 'android' && Platform.Version >= 33) {
        const permissionGranted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS
        );
        if (permissionGranted !== PermissionsAndroid.RESULTS.GRANTED) {
          console.log('❌ Notification permission denied');
          return;
        }
      }

      const authStatus = await messaging().requestPermission();
      const enabled =
        authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
        authStatus === messaging.AuthorizationStatus.PROVISIONAL;

      if (enabled) {
        console.log('✅ Notification permission granted');
        getFcmToken();
      } else {
        console.log('❌ Notification permission denied');
      }
    } catch (error) {
      console.log('❌ Permission error:', error);
    }
  };

  const getFcmToken = async () => {
    try {
      const token = await messaging().getToken();
      if (token) {
        console.log('🔑 FCM Token:', token);
        setFcmToken(token);
        global.fcmToken = token;
      }
    } catch (error) {
      console.log('❌ FCM token error:', error);
    }
  };


  // ✅ Foreground message handler - UPDATED FOR NEW FORMAT
  useEffect(() => {
    const unsubscribe = messaging().onMessage(async (remoteMessage) => {
      console.log('═══════════════════════════════════════════════════════');
      console.log('🔔 [Foreground] NEW MESSAGE RECEIVED');
      console.log('═══════════════════════════════════════════════════════');
      console.log('🔔 Full message:', JSON.stringify(remoteMessage, null, 2));

      const data = remoteMessage.data || {};
      console.log('🔔 Extracted data:', JSON.stringify(data, null, 2));

      const notificationId = generateNotificationId(data);

      // Prevent duplicate processing
      if (global.processedNotifications.has(notificationId)) {
        console.log('⚠️ Duplicate notification ignored');
        return;
      }

      global.processedNotifications.add(notificationId);

      const isChat = isChatNotification(data);

      console.log('🔔 🔍 Notification Type Analysis:');
      console.log('  - type field:', data?.type);
      console.log('  - senderId:', data?.senderId);
      console.log('  - recipientId:', data?.recipientId);
      console.log('  - senderUsername:', data?.senderUsername);
      console.log('  - msg:', data?.msg);
      console.log('  - content:', data?.content);
      console.log('  - to (FCM token):', data?.to);
      console.log('  - priority:', data?.priority);
      console.log('  ➡️ isChat:', isChat);

      // 🔥 NEW: Check if this is your own message - DON'T show notification for your own messages
      const user = await AsyncStorageService.getUser();
      const currentUserId = user?.userData?.userId;
      
      if (currentUserId && data?.senderId && String(data.senderId) === String(currentUserId)) {
        console.log('⚠️ This is your own message - notification suppressed');
        console.log('  - Your userId:', currentUserId);
        console.log('  - Message senderId:', data.senderId);
        console.log('═══════════════════════════════════════════════════════');
        return;
      }

      // WAIT for Firebase notification to display first (increased delay)
      await new Promise(resolve => setTimeout(resolve, 1500));

      // HANDLE CHAT NOTIFICATIONS
      if (isChat) {
        console.log('🔔 💬 Processing as CHAT notification (foreground)');

        // NEW: Support both 'msg' and 'content' fields
        const messageContent = data?.msg || data?.content;

        if (!data.senderUsername || !messageContent || !data.senderId) {
          console.log('⚠️ Invalid chat data - missing required fields');
          console.log('  - senderUsername:', data.senderUsername);
          console.log('  - messageContent:', messageContent);
          console.log('  - senderId:', data.senderId);
          return;
        }

        // Don't show notification if user is chatting with this person
        if (global.currentChatUserId === data.senderId) {
          console.log('⚠️ User is in chat with sender, notification suppressed');
          console.log('═══════════════════════════════════════════════════════');
          return;
        }

        // Save to history
        await saveMessageToHistory(String(data.senderId || ''), {
          content: messageContent,
          msg: messageContent,
          senderId: data.senderId,
          senderUsername: data.senderUsername,
          isOutgoing: false,
        });

        // Display Notifee notification with actions
        await displayGroupedChatNotification(String(data.senderId || ''), String(data.senderUsername || ''), data);
        console.log('✅ Chat notification displayed successfully');
        console.log('═══════════════════════════════════════════════════════');

        return;
      }

      // HANDLE GENERAL NOTIFICATIONS - Let Firebase handle it, just update count
      console.log('🔔 📢 Processing as GENERAL notification (foreground)');

      // Just update notification count in app
      setTimeout(async () => {
        await queryClient.invalidateQueries({ queryKey: ['notifaction'] });
        await queryClient.refetchQueries({ queryKey: ['notifaction'] });
        console.log('🔔 🔄 Notification count updated');
      }, 500);
      console.log('═══════════════════════════════════════════════════════');
    });

    return unsubscribe;
  }, []);

  // ✅ Foreground event handler (notification actions in foreground)
  useEffect(() => {
    const unsubscribe = notifee.onForegroundEvent(async ({ type, detail }) => {
      const data = detail?.notification?.data;
      console.log('[ForegroundEvent] Type:', type, 'Data:', JSON.stringify(data));

      if (!data) return;

      const senderId = String(data.senderId || '');

      if (type === EventType.ACTION_PRESS) {
        const actionId = detail.pressAction?.id;
        console.log('🎬 Action pressed (FG):', actionId);

        if (actionId === 'reply') {
          const replyText = detail.input;

          if (!replyText || replyText.trim() === '') {
            console.warn('⚠️ Empty reply text');
            return;
          }

          console.log('📩 Reply (FG):', replyText);

          const success = await onSend(replyText, senderId, data);

          if (success) {
            await displayGroupedChatNotification(senderId, String(data.senderUsername || ''), data);
          }
        }

        if (actionId === 'mark-as-read') {
          console.log('✅ Marking as read (FG)');
          await markMessageAsRead(senderId);
        }
      }

      if (type === EventType.PRESS) {
        console.log('📱 Notification pressed (FG) - Navigating...');
        await handleNotificationNavigation(data);
      }

      if (type === EventType.DISMISSED) {
        console.log('🗑️ Notification dismissed');
        if (senderId) {
          await clearMessageHistory(senderId);
        }
      }
    });

    return unsubscribe;
  }, []);

  // ✅ Track app state
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      global.isAppInForeground = nextAppState === 'active';
      console.log('📱 App state:', nextAppState, 'Foreground:', global.isAppInForeground);
    });

    return () => {
      subscription?.remove();
    };
  }, []);

  // Initial setup
  useEffect(() => {
    requestUserPermission();

    NetInfo.fetch().then((state) => {
      setIsConnected(state.isConnected);
    });

    const unsubscribe = NetInfo.addEventListener((state) => {
      setIsConnected(state.isConnected);
    });

    return () => unsubscribe();
  }, []);

  // ✅ Handle initial notification (quit state)
  useEffect(() => {
    messaging()
      .getInitialNotification()
      .then((remoteMessage) => {
        if (remoteMessage) {
          console.log('📱 App opened from notification (quit state):', JSON.stringify(remoteMessage));
          setTimeout(() => {
            handleNotificationNavigation(remoteMessage.data);
          }, 2000);
        }
      });

    notifee.getInitialNotification().then((initialNotification) => {
      if (initialNotification) {
        console.log('📱 App opened from Notifee (quit state):', JSON.stringify(initialNotification));
        setTimeout(() => {
          handleNotificationNavigation(initialNotification.notification.data);
        }, 2000);
      }
    });

    const unsubscribe = messaging().onNotificationOpenedApp((remoteMessage) => {
      console.log('📱 App opened from notification (background):', JSON.stringify(remoteMessage));
      setTimeout(() => {
        handleNotificationNavigation(remoteMessage.data);
      }, 500);
    });

    return unsubscribe;
  }, []);

  if (isConnected === false) {
    return (
      <View style={styles.container}>
        <Image
          resizeMode="contain"
          style={styles.image}
          source={ImageUtils.Img.SEARCH_ENGINE_ICON}
        />
        <Text style={styles.heading}>Whoops!!</Text>
        <Text style={styles.subHeading}>
          No Internet connection found. Check {'\n'} your connection or try again
        </Text>
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <PersistQueryClientProvider
        client={queryClient}
        persistOptions={{ persister: asyncStoragePersister }}>
        <NativeBaseProvider>
          <SearchProfileProvider>
            <ThemeProvider>
              <WebSocketProvider>
                <Routes />
              </WebSocketProvider>
            </ThemeProvider>
          </SearchProfileProvider>
        </NativeBaseProvider>
      </PersistQueryClientProvider>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
  image: {
    width: 200,
    height: 200,
  },
  heading: {
    fontSize: 22,
    color: '#fff',
    marginBottom: 10,
  },
  subHeading: {
    color: '#fff',
    textAlign: 'center',
    marginBottom: 10,
  },
});

export default App;

AppRegistry.registerComponent(appName, () => App);