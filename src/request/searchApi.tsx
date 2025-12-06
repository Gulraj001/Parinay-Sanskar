import {useMutation} from '@tanstack/react-query';
import {AsyncStorageService} from '../utills/asyncstorage';
import {APIURL} from '../environment/apiConfig';
import {useCustomNavigation} from '../components/useCustomNavigation';
import Toast from 'react-native-toast-message';

export const useFilterProfileId = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  const filterprofileId = useMutation({
    mutationFn: async (formData: any) => {
      
      const User = await getUserToken();

      const checkgender = User?.userData?.gender;
      
      const myHeaders = new Headers();
      myHeaders.append('Content-Type', 'application/json');
      myHeaders.append('Authorization', `Bearer ${User.token}`);

      const requestOptions: RequestInit = {
        method: 'POST',
        headers: myHeaders,
        redirect: 'follow',
      };

      return fetch(
        `${APIURL}/auth/user/getUser?userId=${formData.userId}&gender=${checkgender}`,
        requestOptions,
      )
        .then(response => {
          return response.json();
        })
        .then((result: any) => {
          return result;
        });
    },
  });

  return {filterprofileId};
};


export const useFetchUserProfiles = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  const fetchUserProfiles = useMutation({
    mutationFn: async (formData: any) => {
      const User = await getUserToken();
      const checkgender = User?.userData?.gender;
      
      const myHeaders = new Headers();
      myHeaders.append('Content-Type', 'application/json');
      myHeaders.append('Authorization', `Bearer ${User.token}`);

      const requestOptions: RequestInit = {
        method: 'POST',
        headers: myHeaders,
        redirect: 'follow',
      };
      
      return fetch(
        `${APIURL}/auth/user/getUsers?userId=${User.userData.userId}&gender=${checkgender}&otherId=${formData.otherId}`,
        requestOptions,
      )
        .then(response => response.json())
        .then((result: any) => {
          return result;
        });
    },
  });

  return { fetchUserProfiles };
};
