import { useMutation, useQuery } from '@tanstack/react-query';
import { APIURL, APIURL1 } from '../environment/apiConfig';
import { AsyncStorageService } from '../utills/asyncstorage';

const fetchAllConversationList = async () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };
  try {
    const myHeaders = new Headers();
    const User = await getUserToken();
    // myHeaders.append('Authorization', `Bearer ${User.token}`);
    const requestOptions: RequestInit = {
      method: "POST",
      headers: myHeaders,
      redirect: "follow"
    };
    const response = await fetch(
      `${APIURL1}/auth/user/allConversationList?senderId=${User.userData.userId}`,
      requestOptions,
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.log('error', error);
  }
};
export const useFetchAllConversationList = () => {
  return useQuery({
    queryKey: ['ConversationList'],
    queryFn: fetchAllConversationList,
  });
};

export const useStarteredUserId = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  const starteredUserIdMutation = useMutation({
    mutationFn: async (formData: any) => {
      const User = await getUserToken();
      const myHeaders = new Headers();
      myHeaders.append('Content-Type', 'application/json'); const requestOptions: RequestInit = {
        method: "POST",
        redirect: "follow"
      };

      const response = await fetch(
        `http://165.22.218.70:8081/auth/user/star?senderId=${User.userData.userId}&receiverId=${formData.starteredUserId}&star=yes`,
        requestOptions,
      );
      const responseData = await response.text();
      
      return responseData;
    },
  });

  return { starteredUserIdMutation };
};




export const useunStarteredUserId = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  const unstarteredUserIdMutation = useMutation({
    mutationFn: async (formData: any) => {
      const User = await getUserToken();
      const myHeaders = new Headers();
      myHeaders.append('Content-Type', 'application/json');
      // myHeaders.append('Authorization', `Bearer ${User.token}`);
      const requestOptions: RequestInit = {
        method: "POST",
        redirect: "follow"
      };

      const response = await fetch(


        `http://165.22.218.70:8081/auth/user/unStar?senderId=${User.userData.userId}&receiverId=${formData.starteredUserId}`,
        requestOptions,
      );
      const responseData = await response.text();
      return responseData;
    },
  });

  return { unstarteredUserIdMutation };
};



const fetchAllStarers = async () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };
  try {
    const myHeaders = new Headers();
    const User = await getUserToken();
    myHeaders.append('Authorization', `Bearer ${User.token}`);
    const raw = '';
    const requestOptions: RequestInit = {
      method: "POST",
      redirect: "follow"
    };
    const response = await fetch(
      `http://165.22.218.70:8081/auth/user/starerList?senderId=${User.userData.userId}`,
      requestOptions,
    );
    const data = await response.json();    
    return data;
  } catch (error) {
    console.log('error', error);
  }
};
export const useFetchAllStarers = () => {
  return useQuery({
    queryKey: ['starers'],
    queryFn: fetchAllStarers,
  });
};

const fetchAllUnreads = async () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };
  try {
    const myHeaders = new Headers();
    const User = await getUserToken();
    // myHeaders.append('Authorization', `Bearer ${User.token}`);
    const requestOptions: RequestInit = {
      method: "POST",
      headers: myHeaders,
      redirect: "follow"
    };
    const response = await fetch(
      `${APIURL1}/auth/user/unReadList?senderId=${User.userData.userId}`,
      requestOptions,
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.log('error', error);
  }
};
export const useFetchAllUnreads = () => {
  return useQuery({
    queryKey: ['unReadList'],
    queryFn: fetchAllUnreads,
  });
};


export const fetchUserreadMessage = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };
  const fetchUserreadMessageMutation = useMutation({
    mutationFn: async (formData: any) => {
      const user = await getUserToken();
      const myHeaders = new Headers();
      myHeaders.append('Content-Type', 'application/json');
      myHeaders.append('Authorization', `Bearer ${user.token}`);

      const requestOptions: RequestInit = {
        method: "POST",
        redirect: "follow"
      };
      return fetch(
        `${APIURL1}/auth/user/read?senderId=${user.userData.userId}&receiverId=${formData.receiverId}`,
        requestOptions,
      ).then(response => response.text());
    },
  });
  return { fetchUserreadMessageMutation };
};

export const fetchConversation = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  const fetchConversationMutation = useMutation({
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
      return fetch(
        `${APIURL}/auth/user/conversation?senderId=${user.userData.userId}&receiverId=${formData.receiverId}`,
        requestOptions,
      ).then(response => response.json());
    },
  });
  return { fetchConversationMutation };
};

export const fetchSendmsg = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  const useSendMessageMutation = useMutation({
    mutationFn: async (formData: any) => {
      const User = await getUserToken();
      const myHeaders = new Headers();
      myHeaders.append('Content-Type', 'application/json');
      console.log(User.token, 'User.token');

      myHeaders.append('Authorization', `Bearer ${User.token}`);
      const raw = JSON.stringify(formData);
      const requestOptions: RequestInit = {
        method: 'POST',
        headers: myHeaders,
        body: raw,
        redirect: 'follow',
      };

      return fetch(`${APIURL}/auth/user/sendmsg`, requestOptions).then(
        response => {
          return response.text();
        },
      );
    },
  });

  return { useSendMessageMutation };
};


const getbyUserOnline = async () => {

  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  try {

    const User = await getUserToken();

    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
      "senderId": User?.userData?.userId,
      "username": User?.userData?.username
    });

    const requestOptions: RequestInit = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow"
    };

    fetch("http://165.22.218.70:8081/auth/user/online", requestOptions)
      .then((response) => response.text())
      .then((result) => console.log(result, ">>>>>>>>>"))
      .catch((error) => console.error(error));
  } catch (error) {
    console.log('error', error);
  }
};
export const useUserOnlineFetch = () => {
  return useQuery({ queryKey: ['online'], queryFn: getbyUserOnline });
};


const getbyUserOffOnline = async () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };
  try {
    const myHeaders = new Headers();
    const User = await getUserToken();

    myHeaders.append('Authorization', `Bearer ${User.token}`);
    const requestOptions: RequestInit = {
      method: "POST",
      redirect: "follow"
    };

    const response = await fetch(
      `http://165.22.218.70:8081/auth/user/offline?senderId=${User.userData.userId}`,
      requestOptions,
    );
    const data = await response.text();
    console.log(data, '>24234234>>>>>>data');

    return data;
  } catch (error) {
    console.log('error', error);
  }
};
export const useUserOffOnlineFetch = () => {
  return useQuery({ queryKey: ['offline'], queryFn: getbyUserOffOnline});
};

// API call to update typing status
export const sendTypingStatus = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  const useSendTypingStatus = useMutation({
    mutationFn: async (formData: any) => {
      const User = await getUserToken();
      const myHeaders = new Headers();
      myHeaders.append('Content-Type', 'application/json'); 
      
      const requestOptions: RequestInit = {
        method: "POST",
        redirect: "follow"
      };

      const response = await fetch(
        `http://165.22.218.70:8081/auth/user/currentStatus?senderId=${User.userData.userId}&currentStatus=${formData.currentStatus}`, requestOptions);
      const responseData = await response.text();
      
      return responseData;
    },
  });

  return { useSendTypingStatus };
};