import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { APIURL, APIURL1 } from '../environment/apiConfig';
import { AsyncStorageService } from '../utills/asyncstorage';

const NotificationList = async () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };
  try {
    const myHeaders = new Headers();
    const User = await getUserToken();

    console.log('user token in notification list', User.token);
    
    myHeaders.append('Authorization', `Bearer ${User.token}`);
    const requestOptions: RequestInit = {
      method: 'POST',
      headers: myHeaders,
      redirect: 'follow',
    };
    const response = await fetch(
      `${APIURL}/auth/user/notificationList?userId=${User.userData.userId}`,
      requestOptions,
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.log('error', error);
  }
};
export const useNotificationListDataFetch = () => {
  return useQuery({ queryKey: ['notifaction'], queryFn: NotificationList });
};


// UPDATED: Notification Visit API - Now handles plain text response
const notifactionVisitApi = async () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };
  try {
    const myHeaders = new Headers();
    const User = await getUserToken();

    myHeaders.append('Authorization', `Bearer ${User.token}`);
    const requestOptions: RequestInit = {
      method: 'POST',
      headers: myHeaders,
      redirect: 'follow',
    };
    const response = await fetch(
      `${APIURL}/auth/user/notifactionVisit?userId=${User.userData.userId}`,
      requestOptions,
    );
    
    // Handle plain text response instead of JSON
    const text = await response.text();
    console.log('Notification visit response:', text);
    
    // Return structured object
    return { 
      success: true, 
      message: text,
      status: response.status 
    };
  } catch (error) {
    console.log('error', error);
    throw error;
  }
};

// Export as mutation hook for POST operation
export const useNotificationVisit = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: notifactionVisitApi,
    onSuccess: (data) => {
      console.log('Notification marked as visited:', data.message);
      queryClient.invalidateQueries({ queryKey: ['notifaction'] });
    },
    onError: (error) => {
      console.error('Failed to mark notification as visited:', error);
    },
  });
};

// Keep old export for backward compatibility (if used elsewhere)
export const usenotifactionVisitDataFetch = () => {
  return useQuery({ 
    queryKey: ['notifactionVisit'], 
    queryFn: notifactionVisitApi,
    enabled: false, // Don't run automatically
  });
};


const userOAuth20token = async () => {
  try {
    const requestOptions: RequestInit = {
      method: "GET",
      redirect: "follow"
    };
    const response = await fetch(
      `${APIURL}/token`,
      requestOptions,
    );
    const data = await response.text();
    return data;
  } catch (error) {
    console.log('error', error);
  }
};
export const userOAuth20tokenFetch = () => {
  return useQuery({ queryKey: ['tokenOAuth20'], queryFn: userOAuth20token });
};



// sendFCMNotification.js

// export interface FCMNotificationPayload {
//   message: {
//     token: string;
//     notification: {
//       title: string;
//       body: string;
//     };
//      data?: {
//       receiverId?: string;
//     };
//   };
// }

export const sendFCMNotification = async (
  senderId: string,
  recipientId: string,
  content: string,
  senderUsername: string,
  recipientUsername?: string,
  fcmToken?: string,
  type?: string
) => {
  const myHeaders = new Headers();
  myHeaders.append("Content-Type", "application/json");

  const raw = JSON.stringify({
    senderId,
    recipientId,
    content,
    senderUsername,
    recipientUsername,
    fcmToken,
    type: type || "general"
  });

  const requestOptions: RequestInit = {
    method: "POST",
    headers: myHeaders,
    body: raw,
    redirect: "follow",
  };

  console.log("📬 Sending notification with payload:::::", raw);

  try {
    const response = await fetch(`${APIURL1}/auth/pushNotification/send`, requestOptions);
    const result = await response.json();
    console.log("📬 Notification response:", result);
  } catch (error) {
    console.error("❌ Error sending notification:", error);
  }
};