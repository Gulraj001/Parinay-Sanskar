import { useMutation, useQuery } from '@tanstack/react-query';
import { APIURL } from '../environment/apiConfig';
import { AsyncStorageService } from '../utills/asyncstorage';

export const useRazorpayPayment = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  const razorpayPaymentMutation = useMutation({
    mutationFn: async (formData: any) => {
      const user = await getUserToken();
      const myHeaders = new Headers();
      myHeaders.append('Content-Type', 'application/json');
      myHeaders.append('Authorization', `Bearer ${user.token}`);

      const raw = JSON.stringify(formData);
      const requestOptions: RequestInit = {
        method: 'POST',
        headers: myHeaders,
        body: raw,
        redirect: 'follow',
      };

      return fetch(`${APIURL}/auth/user/razorpay/payment`, requestOptions).then(
        response => {
          return response.json();
        },
      );
    },
  });

  return { razorpayPaymentMutation };
};

const fetchUserSubscriptionStatus = async () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };
  try {
    const myHeaders = new Headers();
    const User = await getUserToken();
    console.log(User.token, 'User.token');

    myHeaders.append('Authorization', `Bearer ${User.token}`);
    const requestOptions: RequestInit = {
      method: 'POST',
      headers: myHeaders,
      redirect: 'follow',
    };
    const response = await fetch(
      `${APIURL}/auth/user/subscription/status?userId=${User.userData.userId}`,
      requestOptions,
    );
    const data = await response.json();
    console.log('subscription status data ======>>>>>>', data)
    return data;
  } catch (error) {
    console.log('error', error);
  }
};

export const useFetchUserSubscriptionStatus = () => {
  return useQuery({
    queryKey: ['subscription'],
    queryFn: fetchUserSubscriptionStatus,
  });
};


export const usecontactViewIdProfile = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  const usecontactViewIdProfileMutation = useMutation({
    mutationFn: async (formData: any) => {
      const user = await getUserToken();
      const myHeaders = new Headers();
      myHeaders.append('Authorization', `Bearer ${user.token}`);

      const requestOptions: RequestInit = {
        method: "POST",
        headers: myHeaders,
        redirect: "follow"
      };

      return fetch(
        `${APIURL}/auth/user/ContactView?userId=${formData.userId}&contactViewId=${formData.contactViewId}`,
        requestOptions,
      ).then(response => response.text());
    },
  });

  return { usecontactViewIdProfileMutation };
};


export const updateViewCount = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  const updateViewCountMutation = useMutation({
    mutationFn: async (formData: any) => {
      const user = await getUserToken();
      const myHeaders = new Headers();
      myHeaders.append('Authorization', `Bearer ${user.token}`);

      const requestOptions: RequestInit = {
        method: "POST",
        headers: myHeaders,
        redirect: "follow"
      };

      return fetch(
        `${APIURL}/auth/user/ContactCountCheck?userId=${formData.userId}&contactViewId=${formData.contactViewId}`,
        requestOptions,
      ).then(response => response.text());
    },
  });

  return { updateViewCountMutation };
};



const fetchUserActivePlan = async () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };
  try {
    const myHeaders = new Headers();
    const User = await getUserToken();
    myHeaders.append('Authorization', `Bearer ${User.token}`);
    const requestOptions: RequestInit = {
      method: "GET",
      headers: myHeaders,
      redirect: "follow"
    };
    const response = await fetch(
      `${APIURL}/auth/user/myActivePlan?userId=${User.userData.userId}`,
      requestOptions,
    );
    const data = await response.json();

    console.log('Active Plan Data ======>>>', data);
    
    return data;
  } catch (error) {
    console.log('error', error);
  }
};

export const useActivePlanQuery = () => {
  return useQuery({
    queryKey: ['myActivePlan'],
    queryFn: fetchUserActivePlan,
  });
};
