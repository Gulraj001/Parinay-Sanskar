import React, { createContext, useContext, useEffect, useRef, useState, ReactNode, useCallback } from 'react';
import SockJS from 'sockjs-client';
import { Client, IMessage, StompSubscription } from '@stomp/stompjs';

const socketUrl = 'http://165.22.218.70:8081/ws';

interface ITypingPayload {
  senderId: string;
  receiverId: string;
  typing: string;
}

interface IMessagePayload {
  id?: number;
  chatId?: string;
  senderId: string;
  recipientId: string;
  content: string;
  lastMessageTimestamp?: string | number[];
  receipt?: number;
  status?: string | null;
  messageSent?: boolean;
  messageDelivered?: boolean;
  messageSeen?: boolean;
  replyToMessageId?: string | null;
  deletedForSender?: boolean;
  deletedForReceiver?: boolean;
  deletedForAll?: boolean;
  repliedTo?: {
    messageId?: string;
    senderId: string;
    text: string;
    senderName?: string;
  } | null;
}

interface IWebSocketContext {
  stompClient: React.MutableRefObject<Client | null>;
  isConnected: boolean;
  sendTypingStatus: (senderId: string, receiverId: string, typing: string) => void;
  subscribeToTypingStatus: (userId: string, callback: (status: ITypingPayload) => void) => () => void;
  subscribeToMessages: (userId: string, callback: (message: IMessagePayload) => void) => () => void;
  sendMessage: (chatMessage: IMessagePayload) => void;
  markMessageDelivered: (message: IMessagePayload) => void;
  markMessageRead: (message: IMessagePayload) => void;
}

const WebSocketContext = createContext<IWebSocketContext | null>(null);

export const useWebSocket = () => {
  const context = useContext(WebSocketContext);
  if (!context) {
    throw new Error('useWebSocket must be used inside a WebSocketProvider');
  }
  return context;
};

export const WebSocketProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const stompClient = useRef<Client | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  const subscriptions = useRef<Map<string, StompSubscription>>(new Map());
  const pendingSubscriptions = useRef<Map<string, (message: IMessage) => void>>(new Map());

  const connectWebSocket = useCallback(() => {
    if (stompClient.current?.connected) {
      console.log('WebSocket already connected');
      return;
    }

    const socket = new SockJS(socketUrl);

    stompClient.current = new Client({
      webSocketFactory: () => socket,
      reconnectDelay: 3000,
      debug: str => console.log('WebSocket Debug:', str),
      heartbeatIncoming: 4000,
      heartbeatOutgoing: 4000,
      onConnect: () => {
        console.log('✅ WebSocket Connected');
        setIsConnected(true);

        // 🔥 MAKE GLOBALLY ACCESSIBLE FOR NOTIFICATION HANDLERS
        global.stompClient = stompClient.current;
        console.log('✅ WebSocket set to global.stompClient');

        // Process pending subscriptions
        pendingSubscriptions.current.forEach((callback, destination) => {
          if (!subscriptions.current.has(destination)) {
            const subscription = stompClient.current?.subscribe(destination, callback);
            if (subscription) {
              subscriptions.current.set(destination, subscription);
              console.log(`✅ Subscribed to pending: ${destination}`);
            }
          }
        });
        pendingSubscriptions.current.clear();
      },
      onDisconnect: () => {
        console.log('⚡️ WebSocket Disconnected');
        setIsConnected(false);
        subscriptions.current.clear();
        
        // Clear global reference
        global.stompClient = null;
      },
      onStompError: frame => {
        console.error('❌ WebSocket STOMP Error', frame);
      },
    });

    stompClient.current.activate();
  }, []);

  const subscribeToDestination = useCallback(
    (destination: string, callback: (message: any) => void) => {
      if (subscriptions.current.has(destination)) {
        console.log(`Already subscribed to: ${destination}`);
        return () => {};
      }

      const messageCallback = (message: IMessage) => {
        if (!message.body) return;
        try {
          const parsedData = JSON.parse(message.body);
          console.log(`📨 Received on ${destination}:`, parsedData);
          callback(parsedData);
        } catch (error) {
          console.error('Error parsing message body:', error);
        }
      };

      if (stompClient.current?.connected) {
        const subscription = stompClient.current.subscribe(destination, messageCallback);
        subscriptions.current.set(destination, subscription);
        console.log(`✅ Subscribed to: ${destination}`);
        return () => {
          subscription.unsubscribe();
          subscriptions.current.delete(destination);
          console.log(`Unsubscribed from: ${destination}`);
        };
      } else {
        pendingSubscriptions.current.set(destination, messageCallback);
        console.log(`Pending subscription to: ${destination}`);
        return () => {
          pendingSubscriptions.current.delete(destination);
        };
      }
    },
    []
  );

  const sendTypingStatus = useCallback(
    (senderId: string, receiverId: string, typing: string) => {
      const payload: ITypingPayload = { senderId, receiverId, typing };
      if (stompClient.current?.connected) {
        stompClient.current.publish({
          destination: '/app/typing',
          body: JSON.stringify(payload),
        });
        console.log('✅ Sent typing payload:', payload);
      } else {
        console.warn('Cannot send typing status - WebSocket not connected');
      }
    },
    []
  );

  const subscribeToTypingStatus = useCallback(
    (userId: string, callback: (status: ITypingPayload) => void) => {
      const destination = `/user/${userId}/queue/typing`;
      console.log(`🔔 Setting up typing subscription for: ${destination}`);
      return subscribeToDestination(destination, callback);
    },
    [subscribeToDestination]
  );

  const subscribeToMessages = useCallback(
    (userId: string, callback: (message: IMessagePayload) => void) => {
      return subscribeToDestination(`/user/${userId}/queue/messages`, callback);
    },
    [subscribeToDestination]
  );

  const sendMessage = useCallback((chatMessage: IMessagePayload) => {
    if (stompClient.current?.connected) {
      stompClient.current.publish({
        destination: '/app/user/sendmsg',
        body: JSON.stringify(chatMessage),
      });
      console.log('✅ Sent chat message:', chatMessage);
    } else {
      console.warn('Cannot send message - WebSocket not connected');
    }
  }, []);

  const markMessageDelivered = useCallback((message: IMessagePayload) => {
    console.log('🟢 markMessageDelivered called with:', message);
    if (stompClient.current?.connected) {
      stompClient.current.publish({
        destination: '/app/delivered',
        body: JSON.stringify(message),
      });
      console.log('✅ Sent delivered status to backend for message:', message.id);
    } else {
      console.warn('❌ Cannot mark delivered - WebSocket not connected');
    }
  }, []);

  const markMessageRead = useCallback((message: IMessagePayload) => {
    console.log('🔵 markMessageRead called with:', message);
    if (stompClient.current?.connected) {
      stompClient.current.publish({
        destination: '/app/read',
        body: JSON.stringify(message),
      });
      console.log('✅ Sent read status to backend for message:', message.id);
    } else {
      console.warn('❌ Cannot mark read - WebSocket not connected');
    }
  }, []);

  useEffect(() => {
    connectWebSocket();

    return () => {
      subscriptions.current.forEach((subscription, destination) => {
        try {
          subscription.unsubscribe();
        } catch {}
        console.log(`Unsubscribed from: ${destination}`);
      });
      subscriptions.current.clear();
      pendingSubscriptions.current.clear();

      try {
        stompClient.current?.deactivate();
      } catch {}
      console.log('🛑 WebSocket client deactivated.');
      setIsConnected(false);
      
      // Clear global reference
      global.stompClient = null;
    };
  }, [connectWebSocket]);

  return (
    <WebSocketContext.Provider
      value={{
        stompClient,
        isConnected,
        sendTypingStatus,
        subscribeToTypingStatus,
        subscribeToMessages,
        sendMessage,
        markMessageDelivered,
        markMessageRead,
      }}
    >
      {children}
    </WebSocketContext.Provider>
  );
};