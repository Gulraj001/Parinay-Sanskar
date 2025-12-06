import {useMutation, useQuery} from '@tanstack/react-query';
import {AsyncStorageService} from '../utills/asyncstorage';
import {APIURL} from '../environment/apiConfig';


const usevisitListProfile = async () => {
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
      `${APIURL}/auth/user/visitList?visitorUserId=${User.userData.userId}`,
      requestOptions,
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.log('error', error);
  }
};
export const usevisitProfileDataFetch = () => {
  return useQuery({
    queryKey: ['visitListProfile'],
    queryFn: usevisitListProfile,
  });
};

const usematchingVisiterList = async () => {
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
      `${APIURL}/auth/user/matchingVisiterList?visitorUserId=${User.userData.userId}`,
      requestOptions,
    );
    const data = await response.json();
    return data?.reverse();
  } catch (error) {
    console.log('error', error);
  }
};
export const matchingVisiterListDataFetch = () => {
  return useQuery({
    queryKey: ['matchingVisiterList'],
    queryFn: usematchingVisiterList,
  });
};

export const useVisitViewProfile = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  const visitProfileMutation = useMutation({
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
        `${APIURL}/auth/user/visitProfile?visitorUserId=${user.userData.userId}&visitedProfileId=${formData.visitedProfileId}`,
        requestOptions,
      ).then(response => response.text());
    },
  });

  return {visitProfileMutation};
};

const iVisitList = async () => {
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
      `${APIURL}/auth/user/iVisitList?visitedProfileId=${User.userData.userId}`,
      requestOptions,
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.log('error', error);
  }
};
export const useIvisitedProfileId = () => {
  return useQuery({
    queryKey: ['iVisitList'],
    queryFn: iVisitList,
  });
};
