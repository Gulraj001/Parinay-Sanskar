import { QueryClient, useMutation, useQuery, useQueryClient, UseQueryOptions } from '@tanstack/react-query';
import { APIURL } from '../environment/apiConfig';
import { AsyncStorageService } from '../utills/asyncstorage';
import { queryClient } from '../../App';
import { homeProfilesCache } from '../hooks/useCachedAllMatches';




export const useFetchAllMatches = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  const fetchAllMatchesData = useMutation ({
    
    mutationFn: async (formData: any) => {      
      const User = await getUserToken();
      const checkgender = User?.userData?.gender;

      const myHeaders = new Headers();
      myHeaders.append('Content-Type', 'application/json');
      myHeaders.append('Authorization', `Bearer ${User.token}`);

      const requestOptions: RequestInit = {
        method: 'POST',
        headers: myHeaders,
        body: "",
        redirect: 'follow',
      };
      

      const response = await fetch(`${APIURL}/auth/user/allMatches?userId=${User.userData.userId}&gender=${checkgender}`, requestOptions);
      const result = await response.json();

      queryClient.setQueryData(['allMatches'], result);
      await homeProfilesCache.set(result);

      return result;
    },
  });

  return { fetchAllMatchesData };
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
    const requestOptions: RequestInit = {
      method: 'POST',
      headers: myHeaders,
      redirect: 'follow',
    };
    const response = await fetch(
      `${APIURL}auth/user/starers?userId=${User.userData.userId}`,
      requestOptions,
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.log('error', error);
  }
};
export const useFetchAllStarers = () => {
  return useQuery({ queryKey: ['allstarers'], queryFn: fetchAllStarers });
};

const fetchAllUnreads = async () => {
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
      `${APIURL}auth/user/unreads?userId=${User.userData.userId}`,
      requestOptions,
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.log('error', error);
  }
};
export const useFetchAllUnreads = () => {
  return useQuery({ queryKey: ['allunreads'], queryFn: fetchAllUnreads });
};



const fetchAllactivityCount = async () => {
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
      `${APIURL}/auth/user/activityCount?userId=${User.userData.userId}`,
      requestOptions,
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.log('error', error);
  }
};
export const useFetchAllactivityCount = () => {
  return useQuery({ queryKey: ['activityCount'], queryFn: fetchAllactivityCount });
};
