import { useQuery } from '@tanstack/react-query';
import { APIURL } from '../environment/apiConfig';
import { AsyncStorageService } from '../utills/asyncstorage';

const recentlyJoined = async () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  try {
    const User = await getUserToken();
    const token = User?.token; // Assuming the token is stored here
    const checkgender = User?.userData?.gender;

    const myHeaders = new Headers();
    myHeaders.append("Authorization", `Bearer ${token}`);

    const requestOptions: RequestInit = {
      method: "GET",
      headers: myHeaders,
      redirect: "follow",
    };

    const response = await fetch(`${APIURL}/auth/user/recentlyJoined?userId=${User.userData.userId}&gender=${checkgender}`, requestOptions);
    const result = await response.json();
    return result;
  } catch (error) {
    console.log('error', error);
  }
};

export const useRecentlyJoinedDataFetch = () => {
  return useQuery({ queryKey: ['recentlyJoined'], queryFn: recentlyJoined });
};

const receivdtList = async () => {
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
      `${APIURL}/auth/user/receivdtList?userId=${User.userData.userId}`,
      requestOptions,
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.log('error', error);
  }
};
export const usereceivdtListDataFetch = () => {
  return useQuery({ queryKey: ['receivdtListData'], queryFn: receivdtList });
};

const sendList = async () => {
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
      `${APIURL}/auth/user/sendList?userId=${User.userData.userId}`,
      requestOptions,
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.log('error', error);
  }
};
export const usesendListDataFetch = () => {
  return useQuery({ queryKey: ['sendListData'], queryFn: sendList });
};

const declineList = async () => {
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
      `${APIURL}/auth/user/declineList?userId=${User.userData.userId}`,
      requestOptions,
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.log('error', error);
  }
};
export const usedeclineListDataFetch = () => {
  return useQuery({ queryKey: ['declineList'], queryFn: declineList });
};

const theyDeclineList = async () => {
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
      `${APIURL}/auth/user/theyDeclineList?theyDeclined=${User.userData.userId}`,
      requestOptions,
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.log('error', error);
  }
};
export const usetheyDeclineListDataFetch = () => {
  return useQuery({ queryKey: ['theyDeclineList'], queryFn: theyDeclineList });
};

const accepteList = async () => {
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
      `${APIURL}/auth/user/accepteList?userId=${User.userData.userId}`,
      requestOptions,
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.log('error', error);
  }
};
export const useaccepteListDataFetch = () => {
  return useQuery({ queryKey: ['accepteListData'], queryFn: accepteList });
};
