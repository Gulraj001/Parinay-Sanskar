import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

const socketUrl = 'http://165.22.218.70:8081/ws'; // Update with your WebSocket server URL

class WebSocketService {
  static stompClient = null;

  static connect(callback) {
    const socket = new SockJS(socketUrl);
    this.stompClient = new Client({
      webSocketFactory: () => socket,
      debug: (str) => console.log(str, 'WebSocket Debug'),
      reconnectDelay: 2000,
      onConnect: () => {
        console.log('Connected to WebSocket');
        callback(); // Callback to fetch data after successful connection
      },
      onDisconnect: () => console.log('Disconnected from WebSocket'),
      onStompError: (frame) => console.error('STOMP Error:', frame),
      heartbeatIncoming: 4000,
      heartbeatOutgoing: 4000,
    });

    this.stompClient.activate();
  }

  static subscribeToMessages(userId, callback) {
    if (this.stompClient?.connected) {
      this.stompClient.subscribe(`/user/${userId}/queue/messages`, (message) => {
        const newMessage = JSON.parse(message.body);
        callback(newMessage);
      });
    }
  }

  static sendMessage(chatMessage) {
    if (this.stompClient?.connected) {
      this.stompClient.publish({
        destination: '/app/user/sendmsg',
        body: JSON.stringify(chatMessage),
      });
    }
  }

  static disconnect() {
    if (this.stompClient) {
      this.stompClient.deactivate();
      console.log('WebSocket client deactivated.');
    }
  }
}

export default WebSocketService;
