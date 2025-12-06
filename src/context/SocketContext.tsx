import React, { createContext, useEffect, useRef, ReactNode } from 'react';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

// Define the context type
interface SocketContextType {
    stompClient: Client | null;
}

// Create the context with the defined type
const SocketContext = createContext<SocketContextType>({ stompClient: null });

interface SocketProviderProps {
    children: ReactNode;
}

const SocketProvider: React.FC<SocketProviderProps> = ({ children }) => {
    const stompClient = useRef<Client | null>(null);
    const socketUrl = 'http://165.22.218.70:8081/ws';

    useEffect(() => {
        // Initialize the STOMP client
        const socket = new SockJS(socketUrl);
        stompClient.current = new Client({
            webSocketFactory: () => socket as WebSocket,
            debug: (str) => console.log(str),
            reconnectDelay: 5000,
            heartbeatIncoming: 4000,
            heartbeatOutgoing: 4000,
        });

        // Connect to the socket
        stompClient.current.onConnect = () => {
            console.log('Socket connected');

            stompClient.current?.publish({
                destination: '/app/chatHistory',
                body: JSON.stringify({
                    senderId: 'VV1049',
                    recipientId: 'VV3444',
                }),
            });

            stompClient.current?.subscribe('/user/queue/chatHistory', (message) => {
                console.log('Receiving messages:', message.body);
            });
        };

        stompClient.current.onStompError = (frame) => {
            console.error('Broker reported error: ' + frame.headers['message']);
            console.error('Additional details: ' + frame.body);
        };

        stompClient.current.activate();

        // return () => {
        //     // Cleanup the connection when the app is closed or the component is unmounted
        //     stompClient.current?.deactivate();
        //     console.log('Socket disconnected');
        // };
    }, []);

    return (
        <SocketContext.Provider value={{ stompClient: stompClient.current }}>
            {children}
        </SocketContext.Provider>
    );
};

export { SocketProvider, SocketContext };
