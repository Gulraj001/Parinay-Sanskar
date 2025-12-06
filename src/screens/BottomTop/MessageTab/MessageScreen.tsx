import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  View,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
  Text,
  Alert,
  BackHandler,
  TextInput,
  TouchableWithoutFeedback,
  Animated,
} from 'react-native';

interface IMessage {
  _id: number | string;
  text: string;
  createdAt: Date | string;
  user: {
    _id: string;
    name: string;
    avatar: string;
  };
  messageSent?: boolean;
  messageDelivered?: boolean;
  messageSeen?: boolean;
  repliedTo?: {
    text: string;
    senderId: string;
    senderName: string;
  } | null;
}
import BackgroundComponent from '../../../components/BackgroundComponent';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Container from '../../../components/Container';
import { fetchUserreadMessage } from '../../../request/allMessageApi';
import { useUserDataFetch } from '../../../request/useRegister';
import { useCustomNavigation } from '../../../components/useCustomNavigation';
import { useQueryClient } from '@tanstack/react-query';
import { useFetchUserProfiles } from '../../../request/searchApi';
import Toast from 'react-native-toast-message';
import { useFocusEffect, useIsFocused } from '@react-navigation/native';
import { sendFCMNotification } from '../../../request/notificationApi';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { Profile_URL } from '../../../environment/apiConfig';
import { useThemeContext } from '../../../context/ThemeContext';
import LoadingSpinner from '../../../components/LoadingSpinner';
import { useWebSocket } from './ChatService';
import { useSearchContext } from '../../../hooks/useSearchCriteria';
import FastImage from 'react-native-fast-image';
import { ImageUtils } from '../../../utills/ImageUtils';
import CustomFlatList from '../../../components/CustomFlatList';
import moment from 'moment';
import { debounce } from 'lodash';
import { chatCache } from '../../../utills/chatCache';

const MessageScreen: React.FC = ({ route }) => {
  const queryClient = useQueryClient();
  const { theme, currentThemeApplied } = useThemeContext();
  const isFocused = useIsFocused();
  const { setFilterdata } = useSearchContext();
  const { Chatuser, activeScreen } = route.params;

  const { stompClient, isConnected, subscribeToTypingStatus, sendTypingStatus, markMessageDelivered, markMessageRead } = useWebSocket();
  const [loading, setLoading] = useState(true);
  const { fetchUserProfiles } = useFetchUserProfiles();

  const navigation = useCustomNavigation();
  const { data: userInformation, isLoading: loadingStatus } = useUserDataFetch();
  const { fetchUserreadMessageMutation } = fetchUserreadMessage();

  const currentUserId = userInformation?.userId;
  const [messages, setMessages] = useState<IMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [repliedMessage, setRepliedMessage] = useState(null);
  const [remoteTypingStatus, setRemoteTypingStatus] = useState<{
    senderId: string;
    receiverId: string;
    typing: string;
  } | null>(null);
  const shouldShowInitialLoader = loadingStatus || (loading && messages.length === 0);
  const showInlineLoader = loading && messages.length > 0;

  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const currentRecipientId = Chatuser?.recipientId || Chatuser?.userId;
  const connectionRetryRef = useRef(0);
  const maxRetries = 3;

  const subscriptionsRef = useRef<any[]>([]);
  const isInitializedRef = useRef(false);
  const isMountedRef = useRef(true);

  // Hydrate cached messages immediately for faster initial paint
  useEffect(() => {
    let isActive = true;

    const hydrateMessagesFromCache = async () => {
      if (!currentUserId || !currentRecipientId) return;
      try {
        const cachedMessages = await chatCache.getMessages(currentUserId, currentRecipientId);
        if (isActive && cachedMessages.length > 0) {
          setMessages(prev => (prev.length > 0 ? prev : cachedMessages));
        }
      } catch (error) {
        console.warn('⚠️ Unable to hydrate chat cache:', error);
      }
    };

    hydrateMessagesFromCache();

    return () => {
      isActive = false;
    };
  }, [currentUserId, currentRecipientId]);

  // Persist latest messages for offline-first feel
  useEffect(() => {
    if (!currentUserId || !currentRecipientId) return;
    if (!messages.length) return;

    chatCache.setMessages(currentUserId, currentRecipientId, messages);
  }, [messages, currentUserId, currentRecipientId]);

  // Better WebSocket ready check
  const isWebSocketReady = () => {
    if (!stompClient?.current) {
      console.warn('⚠️ stompClient is null');
      return false;
    }
    if (!stompClient.current.connected) {
      console.warn('⚠️ STOMP connection not established');
      return false;
    }
    return true;
  };

  // More robust connection wait
  const waitForConnection = async (timeoutMs = 10000): Promise<boolean> => {
    const startTime = Date.now();
    const checkInterval = 200; // Increased from 100ms to 200ms for stability
    let lastLogTime = startTime;

    while (Date.now() - startTime < timeoutMs) {
      if (!isMountedRef.current) {
        console.log('⚠️ Component unmounted during connection wait');
        return false;
      }

      // Add periodic logging
      if (Date.now() - lastLogTime > 2000) {
        console.log(`⏳ Waiting for connection... ${Math.round((Date.now() - startTime) / 1000)}s`);
        lastLogTime = Date.now();
      }

      if (isWebSocketReady()) {
        console.log('✅ WebSocket connection ready');
        // Add small delay to ensure stability
        await new Promise(resolve => setTimeout(resolve, 300));
        return true;
      }

      await new Promise(resolve => setTimeout(resolve, checkInterval));
    }

    console.error('❌ WebSocket connection timeout after', timeoutMs, 'ms');
    return false;
  };

  //  Cleanup all subscriptions
  const cleanupSubscriptions = useCallback(() => {
    console.log('🧹 Cleaning up subscriptions:', subscriptionsRef.current.length);
    subscriptionsRef.current.forEach(subscription => {
      try {
        if (subscription && typeof subscription.unsubscribe === 'function') {
          subscription.unsubscribe();
        }
      } catch (error) {
        console.error('❌ Error unsubscribing:', error);
      }
    });
    subscriptionsRef.current = [];
  }, []);

  //  Typing status with connection check
  const debouncedHandleTextChange = useCallback(
    debounce((text: string, recipientId: string) => {
      if (!recipientId || !isConnected || !isWebSocketReady()) {
        console.warn('⚠️ Cannot send typing - not connected');
        return;
      }

      const status = text.trim().length > 0 ? 'typing' : 'idle';
      console.log('📝 Sending typing status:', { currentUserId, recipientId, status });

      try {
        sendTypingStatus(currentUserId, recipientId, status);

        if (status === 'typing') {
          if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
          typingTimeoutRef.current = setTimeout(() => {
            console.log('⏰ Auto-clearing typing status');
            sendTypingStatus(currentUserId, recipientId, 'idle');
          }, 3000);
        }
      } catch (error) {
        console.error('❌ Error sending typing status:', error);
      }
    }, 500),
    [sendTypingStatus, currentUserId, isConnected]
  );

  const handleTextChange = useCallback(
    (text: string) => {
      setInputText(text);
      const recipientId = Chatuser?.recipientId || Chatuser?.userId;

      if (!recipientId || !isConnected) return;

      debouncedHandleTextChange(text, recipientId);
    },
    [Chatuser, debouncedHandleTextChange, isConnected]
  );

  // Fetch chat history with better error handling
  const getData = async (): Promise<boolean> => {
    try {
      if (!isWebSocketReady()) {
        console.warn('⚠️ WebSocket not ready in getData');
        return false;
      }

      console.log('📡 Fetching chat history...');

      return new Promise((resolve, reject) => {
        const timeoutId = setTimeout(() => {
          reject(new Error('Chat history fetch timeout'));
        }, 10000); // 10 second timeout

        try {
          stompClient.current.publish({
            destination: '/app/chatHistory',
            body: JSON.stringify({
              senderId: currentUserId,
              recipientId: Chatuser.recipientId || Chatuser?.userId,

            }),
          });

          const subscription = stompClient.current.subscribe('/user/queue/chatHistory', message => {
            clearTimeout(timeoutId);

            try {
              const chatData = JSON.parse(message.body);
              const transformedMessages = chatData.map((msg: any) => ({
                _id: msg.id,
                text: msg.content,
                createdAt: Array.isArray(msg.lastMessageTimestamp)
                  ? new Date(
                    msg.lastMessageTimestamp[0],
                    msg.lastMessageTimestamp[1] - 1,
                    msg.lastMessageTimestamp[2],
                    msg.lastMessageTimestamp[3] || 0,
                    msg.lastMessageTimestamp[4] || 0,
                    msg.lastMessageTimestamp[5] || 0
                  )
                  : msg.lastMessageTimestamp
                    ? new Date(msg.lastMessageTimestamp)
                    : new Date(),
                user: {
                  _id: msg.senderId,
                  name: msg.senderId === currentUserId ? 'You' : Chatuser?.username,
                  avatar:
                    Chatuser?.imageBytes == null
                      ? Profile_URL
                      : `${Chatuser?.imageBytes}`,
                },
                messageSent: msg.messageSent ?? true,
                messageDelivered: msg.messageDelivered ?? false,
                messageSeen: msg.messageSeen ?? false,
                repliedTo: msg.repliedTo
                  ? {
                    text: msg.repliedTo.text,
                    senderId: msg.repliedTo.senderId,
                    senderName: msg.repliedTo.senderName,
                  }
                  : null,
              }));

              if (isMountedRef.current) {
                setMessages(transformedMessages);
                console.log('✅ Chat history loaded:', transformedMessages.length, 'messages');

                // Mark unread messages from other user as read when opening chat
                const unreadMessages = transformedMessages.filter(
                  (msg: any) => msg.user._id !== currentUserId && !msg.messageSeen
                );

                if (unreadMessages.length > 0 && isFocused && markMessageRead) {
                  console.log(`📖 Marking ${unreadMessages.length} messages as read`);
                  unreadMessages.forEach((msg: any) => {
                    setTimeout(() => {
                      if (markMessageRead) {
                        markMessageRead({ id: msg._id, senderId: msg.user._id, recipientId: currentUserId, content: msg.text });
                      }
                    }, 500);
                  });
                }
              }

              resolve(true);
            } catch (parseError) {
              console.error('❌ Error parsing chat history:', parseError);
              reject(parseError);
            }
          });

          subscriptionsRef.current.push(subscription);
        } catch (publishError) {
          clearTimeout(timeoutId);
          reject(publishError);
        }
      });
    } catch (error) {
      console.error('❌ Error fetching chat history:', error);
      // Toast.show({
      //   type: 'error',
      //   text1: 'Failed to load messages',
      //   text2: error.message || 'Please try again',
      // });
      return false;
    }
  };

  // Subscribe to incoming messages with better error handling
  const subscribeToMessages = async (): Promise<boolean> => {
    try {
      if (!isWebSocketReady()) {
        console.warn('⚠️ WebSocket not ready for subscription');
        return false;
      }

      console.log('🔔 Subscribing to messages...');

      const subscription = stompClient.current.subscribe(
        `/user/${currentUserId}/queue/messages`,
        message => {
          try {
            const newMessage = JSON.parse(message.body);

            // Backend sends updates in two ways:
            // 1. /delivered → Full ChatMessage with messageDelivered=true
            // 2. /read → ChatNotification (id, senderId, recipientId, content)

            console.log('📨 Raw message received:', JSON.stringify(newMessage));

            // Determine message type based on structure
            const hasTimestamp = newMessage.lastMessageTimestamp &&
              (Array.isArray(newMessage.lastMessageTimestamp) ||
                typeof newMessage.lastMessageTimestamp === 'string' ||
                typeof newMessage.lastMessageTimestamp === 'number');

            // Check if this is a status update (delivered or read)
            // Status updates have lastMessageTimestamp = null
            // They are for messages WE sent (senderId = us)
            const isStatusUpdate = !hasTimestamp && newMessage.senderId === currentUserId;

            if (isStatusUpdate) {
              console.log('📬 Status update received for message:', newMessage.id,
                'delivered:', newMessage.messageDelivered, 'seen:', newMessage.messageSeen);

              setMessages(prev => {
                console.log('🔍 Searching in', prev.length, 'messages for:', newMessage.id, 'content:', newMessage.content);

                let found = false;
                let tempIdToReplace: string | number | null = null;
                
                const updated = prev.map(msg => {
                  // Try to match by ID first
                  if (msg._id === newMessage.id) {
                    found = true;
                    const updatedMsg = {
                      ...msg,
                      _id: newMessage.id, // Update to real ID from backend
                      messageDelivered: newMessage.messageDelivered !== undefined ? newMessage.messageDelivered : msg.messageDelivered,
                      messageSeen: newMessage.messageSeen !== undefined ? newMessage.messageSeen : msg.messageSeen,
                    };
                    console.log('🔄 Updated message by ID:', msg._id);
                    return updatedMsg;
                  }

                  // Fallback: Match by content for recently sent messages
                  // This handles the case where we have temp ID but backend has real ID
                  // Check if it's a temp ID (either number timestamp or string random)
                  const isTempId = typeof msg._id === 'number' ||
                    (typeof msg._id === 'string' && msg._id.includes('.'));
                  const contentMatches = msg.text === newMessage.content;
                  const senderMatches = msg.user._id === currentUserId;

                  if (!found && isTempId && contentMatches && senderMatches) {
                    found = true;
                    tempIdToReplace = msg._id;
                    const updatedMsg = {
                      ...msg,
                      _id: newMessage.id, // Update to real ID from backend
                      messageDelivered: newMessage.messageDelivered !== undefined ? newMessage.messageDelivered : msg.messageDelivered,
                      messageSeen: newMessage.messageSeen !== undefined ? newMessage.messageSeen : msg.messageSeen,
                    };
                    console.log('🔄 Updated message by content match:', msg._id, '→', newMessage.id);
                    return updatedMsg;
                  }

                  return msg;
                });

                if (!found) {
                  console.warn('⚠️ Message not found in state:', newMessage.id, 'content:', newMessage.content);
                  console.warn('📋 Current messages:', prev.slice(0, 3).map(m => ({
                    id: m._id,
                    text: m.text,
                    sender: m.user._id,
                    isNumber: typeof m._id === 'number',
                    age: typeof m._id === 'number' ? Date.now() - m._id : 'N/A'
                  })));
                }

                // Remove duplicates: if we replaced a temp ID with a real ID,
                // ensure no other message has the same real ID
                const deduplicated = tempIdToReplace !== null
                  ? updated.filter((msg, index) => {
                      // Keep the first occurrence of the real ID, remove any others
                      const firstIndex = updated.findIndex(m => m._id === newMessage.id);
                      if (msg._id === newMessage.id && index !== firstIndex) {
                        console.log('🗑️ Removing duplicate message with ID:', msg._id);
                        return false;
                      }
                      return true;
                    })
                  : updated;

                // Force new array reference to trigger re-render
                return [...deduplicated];
              });
              return;
            }

            // Handle new incoming messages (must have lastMessageTimestamp)
            if (!newMessage.lastMessageTimestamp) {
              console.warn('⚠️ Message without timestamp, ignoring:', newMessage);
              return;
            }

            console.log('✅ Processing new message:', newMessage.id);

            const transformedMessage = {
              _id: newMessage.id,
              text: newMessage.content,
              createdAt: Array.isArray(newMessage.lastMessageTimestamp)
                ? new Date(
                  newMessage.lastMessageTimestamp[0],
                  newMessage.lastMessageTimestamp[1] - 1,
                  newMessage.lastMessageTimestamp[2],
                  newMessage.lastMessageTimestamp[3] || 0,
                  newMessage.lastMessageTimestamp[4] || 0,
                  newMessage.lastMessageTimestamp[5] || 0
                )
                : new Date(newMessage.lastMessageTimestamp),
              user: {
                _id: newMessage.senderId,
                name:
                  newMessage.senderId === currentUserId
                    ? 'You'
                    : Chatuser?.username,
                avatar:
                  Chatuser?.imageBytes == null
                    ? Profile_URL
                    : `${Chatuser?.imageBytes}`,
              },
              messageSent: newMessage.messageSent ?? true,
              messageDelivered: newMessage.messageDelivered ?? false,
              messageSeen: newMessage.messageSeen ?? false,
              repliedTo: newMessage.repliedTo
                ? {
                  text: newMessage.repliedTo.text,
                  senderId: newMessage.repliedTo.senderId,
                  senderName: newMessage.repliedTo.senderName,
                }
                : null,
            };

            if (isMountedRef.current) {
              setMessages(prev => {
                const exists = prev.some(msg => msg._id === transformedMessage._id);
                if (exists) {
                  console.log('⚠️ Duplicate message detected, skipping');
                  return prev;
                }
                console.log('✅ New message received');

                // Auto-mark as delivered if it's from another user and we're in the chat
                if (transformedMessage.user._id !== currentUserId && isFocused && markMessageDelivered) {
                  setTimeout(() => {
                    // Backend only needs the id field to look up the message
                    if (markMessageDelivered) {
                      markMessageDelivered({
                        id: newMessage.id,
                        senderId: newMessage.senderId,
                        recipientId: newMessage.recipientId,
                        content: newMessage.content
                      });
                    }
                  }, 100);
                }

                return [transformedMessage, ...prev];
              });
            }
          } catch (parseError) {
            console.error('❌ Error parsing incoming message:', parseError);
          }
        }
      );

      subscriptionsRef.current.push(subscription);
      return true;
    } catch (error) {
      console.error('❌ Error subscribing to messages:', error);
      return false;
    }
  };

  const connectWebSocket = async () => {
    try {
      // Prevent multiple initializations
      if (isInitializedRef.current) {
        console.log('⚠️ Already initialized, skipping');
        return;
      }

      console.log('🔌 Connecting to WebSocket...');
      setLoading(true);

      // Give the WebSocket more time to establish connection
      const connected = await waitForConnection(10000); // Increased from 8000ms to 10000ms

      if (!connected) {
        console.error('❌ Connection failed');

        if (connectionRetryRef.current < maxRetries) {
          connectionRetryRef.current++;
          console.log(`🔄 Retry ${connectionRetryRef.current}/${maxRetries}`);
          // Keep loading state TRUE during retry
          setTimeout(() => {
            connectWebSocket();
          }, 2000);
          return; // Don't set loading to false yet
        } else {
          // Only set loading to false when all retries are exhausted
          setLoading(false);
          // Toast.show({
          //   type: 'error',
          //   text1: 'Connection Failed',
          //   text2: 'Unable to connect to chat server',
          // });
          return;
        }
      }

      // Cleanup old subscriptions before creating new ones
      cleanupSubscriptions();

      // Sequential initialization with error handling
      const historyLoaded = await getData();
      if (!historyLoaded) {
        console.error('❌ Failed to load chat history');

        // Retry logic for chat history
        if (connectionRetryRef.current < maxRetries) {
          connectionRetryRef.current++;
          console.log(`🔄 Retrying chat history ${connectionRetryRef.current}/${maxRetries}`);
          setTimeout(() => {
            isInitializedRef.current = false; // Reset to allow retry
            connectWebSocket();
          }, 2000);
          return;
        }

        setLoading(false);
        // Toast.show({
        //   type: 'error',
        //   text1: 'Failed to Load Messages',
        //   text2: 'Please try again',
        // });
        return;
      }

      const messagesSubscribed = await subscribeToMessages();
      if (!messagesSubscribed) {
        console.error('❌ Failed to subscribe to messages');

        // Retry logic for message subscription
        if (connectionRetryRef.current < maxRetries) {
          connectionRetryRef.current++;
          console.log(`🔄 Retrying message subscription ${connectionRetryRef.current}/${maxRetries}`);
          setTimeout(() => {
            isInitializedRef.current = false; // Reset to allow retry
            connectWebSocket();
          }, 2000);
          return;
        }

        setLoading(false);
        // Toast.show({
        //   type: 'error',
        //   text1: 'Subscription Failed',
        //   text2: 'Please try again',
        // });
        return;
      }

      // Only mark as initialized after EVERYTHING succeeds
      isInitializedRef.current = true;
      connectionRetryRef.current = 0; // Reset retry counter on success
      setLoading(false);
      console.log('✅ Chat fully initialized');

    } catch (error) {
      console.error('❌ Error connecting WebSocket:', error);

      // Retry on unexpected errors
      if (connectionRetryRef.current < maxRetries) {
        connectionRetryRef.current++;
        console.log(`🔄 Retrying after error ${connectionRetryRef.current}/${maxRetries}`);
        setTimeout(() => {
          isInitializedRef.current = false;
          connectWebSocket();
        }, 2000);
        return;
      }

      setLoading(false);
      // Toast.show({
      //   type: 'error',
      //   text1: 'Connection Error',
      //   text2: 'Failed to initialize chat',
      // });
    }
  };

  // Send message with connection check
  const onSend = async (newMessages = []) => {
    try {
      if (!isWebSocketReady()) {
        // Toast.show({
        //   type: 'error',
        //   text1: 'Not Connected',
        //   text2: 'Reconnecting...',
        // });
        await connectWebSocket();
        return;
      }

      const message = newMessages[0];
      const now = new Date();
      const offset = now.getTimezoneOffset() * 60000;
      const localTime = new Date(now.getTime() - offset);
      const isoTime = localTime.toISOString().slice(0, -1);

      const chatMessage = {
        senderId: currentUserId,
        recipientId: Chatuser?.recipientId || Chatuser?.userId,
        content: message.text,
        lastMessageTimestamp: isoTime,
        repliedTo: repliedMessage
          ? {
            text: repliedMessage.text,
            senderId: repliedMessage.user._id,
            senderName: repliedMessage.user.name,
          }
          : null,
      };

      stompClient.current?.publish({
        destination: '/app/user/sendmsg',
        body: JSON.stringify(chatMessage),
      });

      queryClient.invalidateQueries({ queryKey: ['ConversationList'] });
      queryClient.invalidateQueries({ queryKey: ['starers'] });
      queryClient.invalidateQueries({ queryKey: ['unReadList'] });

      setMessages(previousMessages => [
        ...newMessages.map(msg => ({
          ...msg,
          messageSent: true,
          messageDelivered: false,
          messageSeen: false,
          repliedTo: repliedMessage
            ? {
              text: repliedMessage?.text,
              senderId: repliedMessage?.user?._id,
              senderName: repliedMessage?.user?.name,
            }
            : null,
        })),
        ...previousMessages,
      ]);
      setRepliedMessage(null);

      const recipientFcmToken = Chatuser?.fcmToken;
      if (recipientFcmToken && recipientFcmToken !== 'string' && recipientFcmToken !== 'null') {
        console.log('📬 Sending FCM notification');
        sendFCMNotification(
          currentUserId,
          Chatuser?.recipientId || Chatuser?.userId,
          message?.text,
          userInformation?.username,
          Chatuser?.username,
          recipientFcmToken,
          'chat'
        );
      }
    } catch (error) {
      console.error('❌ Error sending message:', error);
      // Toast.show({
      //   type: 'error',
      //   text1: 'Failed to send message',
      //   text2: 'Please try again',
      // });
    }
  };

  useEffect(() => {
    if (!isFocused || !currentUserId) {
      console.log('⚠️ Not focused or no user ID');
      return;
    }

    if (!isInitializedRef.current && !loading) {
      console.log('🚀 Starting chat initialization...');
      connectWebSocket();
    }
  }, [isFocused, currentUserId]);

  useEffect(() => {
    if (isConnected && !isInitializedRef.current && isFocused && currentUserId) {
      console.log('🔄 Connection established, initializing chat...');
      connectWebSocket();
    }
  }, [isConnected, isFocused, currentUserId]);

  useEffect(() => {
    if (!isFocused && isInitializedRef.current) {
      console.log('👋 Screen lost focus - marking for re-initialization');
      isInitializedRef.current = false;
    }
  }, [isFocused]);

  useEffect(() => {
    if (isFocused && currentRecipientId) {
      // Set global current chat user to suppress notifications
      global.currentChatUserId = currentRecipientId;
      console.log('📍 Set current chat user:', currentRecipientId);

      // Mark all unread messages as read when viewing chat
      if (isWebSocketReady() && messages.length > 0) {
        const unreadMessages = messages.filter(
          msg => msg.user._id !== currentUserId && !msg.messageSeen
        );

        if (unreadMessages.length > 0 && markMessageRead) {
          console.log(`📖 Marking ${unreadMessages.length} visible messages as read`);
          unreadMessages.forEach(msg => {
            setTimeout(() => {
              if (markMessageRead) {
                markMessageRead({
                  id: msg._id,
                  senderId: msg.user._id,
                  recipientId: currentUserId,
                  content: msg.text
                });
              }
            }, 300);
          });
        }
      }
    }

    return () => {
      // Clear when leaving chat
      global.currentChatUserId = null;
      console.log('📍 Cleared current chat user');
    };
  }, [isFocused, currentRecipientId, messages.length]);

  useEffect(() => {
    isMountedRef.current = true;

    return () => {
      console.log('🧹 Component unmounting - cleaning up');
      isMountedRef.current = false;
      cleanupSubscriptions();
      debouncedHandleTextChange.cancel();
      if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
      if (currentRecipientId && isConnected && isWebSocketReady()) {
        try {
          sendTypingStatus(currentUserId, currentRecipientId, 'idle');
        } catch (error) {
          console.warn('⚠️ Error clearing typing status on unmount:', error);
        }
      }
      isInitializedRef.current = false;
    };
  }, []);

  useFocusEffect(
    React.useCallback(() => {
      if (!currentUserId || !isConnected || !isWebSocketReady()) {
        console.warn('⚠️ Cannot subscribe to typing - not ready');
        return;
      }

      console.log('🔔 Subscribing to typing events');
      const unsubscribe = subscribeToTypingStatus(currentUserId, typingEvent => {
        if (typingEvent.senderId === currentRecipientId) {
          setRemoteTypingStatus(typingEvent);
          setTimeout(() => {
            setRemoteTypingStatus(prev => {
              if (prev?.senderId === typingEvent.senderId && prev?.typing === 'typing') {
                return { ...prev, typing: 'idle' };
              }
              return prev;
            });
          }, 5000);
        }
      });

      return () => {
        console.log('❌ Unsubscribing from typing events');
        unsubscribe();
        setRemoteTypingStatus(null);
      };
    }, [currentUserId, isConnected, subscribeToTypingStatus, currentRecipientId])
  );

  useFocusEffect(
    useCallback(() => {
      const handleBackPress = () => {
        navigation.navigate('MessageListScreen', {});
        return true;
      };
      BackHandler.addEventListener('hardwareBackPress', handleBackPress);
      return () => BackHandler.removeEventListener('hardwareBackPress', handleBackPress);
    }, [navigation])
  );

  const handleDeleteMessage = async (message: IMessage) => {
    try {
      const response = await fetch(
        `http://165.22.218.70:8081/auth/DeleteMsg?id=${message._id}`,
        { method: 'POST', redirect: 'follow' }
      );
      const result = await response.text();
      setMessages(messages.filter(msg => msg._id !== message._id));
      console.log('✅ Message deleted');
    } catch (error) {
      console.error('❌ Error deleting message:', error);
    }
  };

  const onPressAvatar = () => {
    fetchUserProfiles.mutate(
      { otherId: `${Chatuser.recipientId || Chatuser?.userId}` },
      {
        onSuccess: data => {
          if (
            data.message === 'User not found' ||
            data.message === 'User profile is hidden'
          ) {
            Toast.show({ type: 'error', text1: data.message });
          } else {
            navigation.navigate('Home', {
              screen: 'HomeScreen',
              params: { navigateFrom: 'MessageListScreen' },
            });
            setFilterdata([data]);
          }
        },
      }
    );
  };

  useEffect(() => {
    fetchUserreadMessageMutation.mutate(
      { receiverId: Chatuser.recipientId },
      {
        onSuccess(data) {
          if (data == 'Read successfully') {
            queryClient.invalidateQueries({ queryKey: ['ConversationList'] });
            queryClient.invalidateQueries({ queryKey: ['starers'] });
            queryClient.invalidateQueries({ queryKey: ['unReadList'] });
          }
        },
      }
    );
  }, [isFocused]);

  useEffect(() => {
    const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', Keyboard.dismiss);
    return () => keyboardDidHideListener.remove();
  }, []);

  useEffect(() => {
    if (isFocused) {
      queryClient.invalidateQueries({ queryKey: ['subscription'] });
    }
  }, [isFocused]);

  const QuickReplies = ({ onSelect }) => {
    const suggestions = ['Namaste', 'Nice to meet you', 'How are you?'];
    return (
      <View style={{ flexDirection: 'row', justifyContent: 'center', paddingHorizontal: wp('3%'), paddingVertical: hp('1%') }}>
        {suggestions.map((text, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => onSelect(text)}
            style={{
              backgroundColor: '#f0f0f0',
              paddingVertical: hp('1%'),
              paddingHorizontal: wp('4%'),
              borderRadius: wp('6%'),
              marginHorizontal: wp('1%'),
              marginVertical: hp('0.5%'),
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 1 },
              shadowOpacity: 0.1,
              shadowRadius: 2,
              elevation: 1,
            }}>
            <Text style={{ fontSize: wp('3.5%'), color: '#555' }}>{text}</Text>
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  const forbiddenWords = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];

  const containsForbiddenWordsOrDigits = (text: string): boolean => {
    const words = text.toLowerCase().split(/\s+/);
    const containsForbiddenWords = words.some(word => forbiddenWords.includes(word));
    const containsDigits = /\d/.test(text);
    return containsForbiddenWords || containsDigits;
  };

  const sendMessage = () => {
    const trimmedText = inputText.trim();
    if (!trimmedText) return;

    if (containsForbiddenWordsOrDigits(trimmedText)) {
      Alert.alert('Restricted Message', 'You cannot send messages containing numbers.');
      return;
    }

    const newMessage = {
      _id: Date.now(),
      text: trimmedText,
      createdAt: new Date().toISOString(),
      user: {
        _id: currentUserId,
        name: userInformation?.username || 'You',
        avatar: userInformation?.profileImage || '',
      },
    };

    onSend([newMessage]);
    setInputText('');
  };

  const groupMessagesWithDate = () => {
    const grouped = [];
    let lastDate = '';
    const sortedMessages = [...messages].sort(
      (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    );

    sortedMessages.forEach(msg => {
      const msgDate = moment(msg.createdAt).format('MMMM D, YYYY');
      if (msgDate !== lastDate) {
        grouped.push({ type: 'date', id: `date-${msgDate}`, date: msgDate });
        lastDate = msgDate;
      }
      grouped.push({ ...msg, type: 'message' });
    });

    return grouped.reverse();
  };

  const ChatBubble = ({ message, currentUserId }) => {
    const isCurrentUser = message.user._id === currentUserId;

    const handleMessageLongPress = () => {
      if (isCurrentUser) {
        Alert.alert('Delete Message', 'Are you sure you want to delete this message?', [
          { text: 'Delete', onPress: () => handleDeleteMessage(message), style: 'destructive' },
          { text: 'Cancel', style: 'cancel' },
        ]);
      } else {
        setRepliedMessage(message);
      }
    };

    // Render tick marks for sent messages
    const renderTickMarks = () => {
      if (!isCurrentUser) return null;

      if (message.messageSeen) {
        // Double blue tick (read)
        return (
          <Text style={{ fontSize: 14, color: '#4FC3F7', marginLeft: 4 }}>✓✓</Text>
        );
      } else if (message.messageDelivered) {
        // Double grey tick (delivered)
        return (
          <Text style={{ fontSize: 14, color: '#999', marginLeft: 4 }}>✓✓</Text>
        );
      } else if (message.messageSent) {
        // Single grey tick (sent)
        return (
          <Text style={{ fontSize: 14, color: '#999', marginLeft: 4 }}>✓</Text>
        );
      }
      return null;
    };

    return (
      <View style={{ flexDirection: 'row', justifyContent: isCurrentUser ? 'flex-end' : 'flex-start', marginVertical: 4, paddingHorizontal: 10, alignItems: 'flex-end' }}>
        {!isCurrentUser && (
          <TouchableOpacity onPress={onPressAvatar}>
            <FastImage source={{ uri: message.user.avatar }} style={{ width: 35, height: 35, borderRadius: 20, marginRight: 6 }} resizeMode={FastImage.resizeMode.cover} />
          </TouchableOpacity>
        )}
        <View style={{ maxWidth: '75%' }}>
          <TouchableWithoutFeedback onLongPress={handleMessageLongPress}>
            <View style={{ backgroundColor: isCurrentUser ? '#DCF8C5' : '#fff', padding: 10, borderRadius: 10, borderTopLeftRadius: isCurrentUser ? 10 : 0, borderTopRightRadius: isCurrentUser ? 0 : 10 }}>
              {message.repliedTo && (
                <View style={{ borderLeftWidth: 3, borderLeftColor: '#888', paddingLeft: 6, marginBottom: 5 }}>
                  <Text style={{ fontSize: 12, fontWeight: '600', color: '#333' }}>
                    {message.repliedTo.senderName === currentUserId ? 'You' : message.repliedTo.senderName}
                  </Text>
                  <Text style={{ fontSize: 12, color: '#666' }}>{message.repliedTo.text}</Text>
                </View>
              )}
              <Text style={{ fontSize: 15, color: '#000' }}>{message.text}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 4, alignSelf: 'flex-end' }}>
                <Text style={{ fontSize: 10, color: '#000' }}>
                  {new Date(message.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </Text>
                {renderTickMarks()}
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, marginBottom: hp('1') }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <BackgroundComponent
        onlinetext={Chatuser?.status == 'Online' ? 'Online' : 'Offline'}
        contentStyles={{ backgroundColor: currentThemeApplied == 'light' ? theme.colors.background : theme.colors.background }}
        GoBacktitle={Chatuser?.username || 'Chat'}
        headerShow={false}
        onPressBack={() => {
          navigation.navigate('Message', { screen: `MessageListScreen` });
          queryClient.invalidateQueries({ queryKey: ['ConversationList'] });
          queryClient.invalidateQueries({ queryKey: ['starers'] });
          queryClient.invalidateQueries({ queryKey: ['unReadList'] });
        }}>
        {shouldShowInitialLoader ? (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <LoadingSpinner subMessage="Loading your conversations... 💬" />
          </View>
        ) : (
          <Container style={{ flex: 1, borderRadius: wp('5'), marginHorizontal: wp('0') }}>
            <CustomFlatList
              showsVerticalScrollIndicator={false}
              data={groupMessagesWithDate()}
              keyExtractor={item => (item.type === 'date' ? item.id : item._id.toString())}
              renderItem={({ item }) =>
                item.type === 'date' ? (
                  <Text style={{ textAlign: 'center', color: 'gray', marginVertical: 10, fontSize: 13 }}>{item.date}</Text>
                ) : (
                  <ChatBubble message={item} currentUserId={currentUserId} />
                )
              }
              inverted
              contentContainerStyle={{ paddingVertical: hp('2') }}
            />
            {remoteTypingStatus && remoteTypingStatus.typing === 'typing' && remoteTypingStatus.senderId === currentRecipientId && (
              <TypingIndicatorAnimated username={Chatuser?.username} />
            )}

            {inputText.length === 0 && !repliedMessage && (
              <QuickReplies
                onSelect={text => {
                  const newMessage = { _id: Math.random().toString(), text, createdAt: new Date(), user: { _id: currentUserId } };
                  onSend([newMessage]);
                  setInputText('');
                }}
              />
            )}

            {repliedMessage && (
              <View style={{ backgroundColor: '#f0f0f0', padding: 8, marginHorizontal: 10, borderLeftWidth: 4, borderLeftColor: '#888', borderRadius: 5, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontWeight: 'bold', color: '#000' }}>{repliedMessage.user.name}</Text>
                  <Text style={{ color: '#444' }} numberOfLines={1}>{repliedMessage.text}</Text>
                </View>
                <TouchableOpacity onPress={() => setRepliedMessage(null)}>
                  <Text style={{ fontSize: 28, color: '#000', paddingHorizontal: 10 }}>×</Text>
                </TouchableOpacity>
              </View>
            )}

            <View style={styles.inputContainer}>
              <TextInput value={inputText} onChangeText={handleTextChange} style={styles.input} placeholder="Type a message..." placeholderTextColor="#888" />
              <TouchableOpacity onPress={sendMessage} style={styles.sendButton}>
                <FastImage source={ImageUtils.Img.SEND_ICON} style={{ width: 24, height: 24 }} resizeMode={FastImage.resizeMode.cover} />
              </TouchableOpacity>
            </View>
            {(showInlineLoader || !messages.length) && (
              <View style={styles.loadingOverlay} pointerEvents="none">
                <LoadingSpinner subMessage="Syncing latest messages from server..." />
              </View>
            )}
          </Container>
        )}
      </BackgroundComponent>
    </KeyboardAvoidingView>
  );
};

const TypingIndicatorAnimated = ({ username }) => {
  const dot1 = useRef(new Animated.Value(0)).current;
  const dot2 = useRef(new Animated.Value(0)).current;
  const dot3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animateDot = (dot, delay) => {
      return Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(dot, { toValue: 1, duration: 400, useNativeDriver: true }),
          Animated.timing(dot, { toValue: 0, duration: 400, useNativeDriver: true }),
        ])
      );
    };

    const animation1 = animateDot(dot1, 0);
    const animation2 = animateDot(dot2, 200);
    const animation3 = animateDot(dot3, 400);

    animation1.start();
    animation2.start();
    animation3.start();

    return () => {
      animation1.stop();
      animation2.stop();
      animation3.stop();
    };
  }, []);

  const dotStyle = animatedValue => ({
    opacity: animatedValue,
    transform: [{ translateY: animatedValue.interpolate({ inputRange: [0, 1], outputRange: [0, -8] }) }],
  });

  return (
    <View style={styles.typingIndicatorFixed}>
      <View style={styles.typingBubble}>
        <Text style={styles.typingText}>{username || 'User'} is typing</Text>
        <View style={styles.typingDots}>
          <Animated.View style={[styles.typingDot, dotStyle(dot1)]} />
          <Animated.View style={[styles.typingDot, dotStyle(dot2)]} />
          <Animated.View style={[styles.typingDot, dotStyle(dot3)]} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: wp('2'),
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e5e5e5',
  },
  input: {
    flex: 1,
    backgroundColor: '#eee',
    borderRadius: wp('6'),
    paddingHorizontal: wp('4'),
    paddingVertical: hp('1'),
    fontSize: wp('3.5'),
    color: '#000',
  },
  sendButton: {
    marginLeft: wp('2'),
    paddingHorizontal: wp('3'),
  },
  typingIndicatorFixed: {
    left: 0,
    right: 0,
    paddingHorizontal: wp('3'),
    paddingVertical: hp('0.5'),
  },
  typingBubble: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: wp('3'),
    paddingVertical: hp('1'),
    borderRadius: wp('5'),
    alignSelf: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 2,
  },
  typingText: {
    fontSize: wp('3.2'),
    color: '#666',
    fontStyle: 'italic',
    marginRight: wp('1.5'),
  },
  typingDots: {
    flexDirection: 'row',
    gap: wp('0.8'),
    alignItems: 'flex-end',
    height: wp('3'),
    paddingBottom: 2,
  },
  typingDot: {
    width: wp('1.2'),
    height: wp('1.2'),
    borderRadius: wp('0.6'),
    backgroundColor: '#888',
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.7)',
    borderRadius: wp('5'),
    paddingHorizontal: wp('4'),
  },
});

export default MessageScreen;