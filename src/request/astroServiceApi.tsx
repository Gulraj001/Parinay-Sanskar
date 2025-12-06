import { useMutation, useQuery } from '@tanstack/react-query';
import { AsyncStorageService } from '../utills/asyncstorage';
import { APIURL } from '../environment/apiConfig';

export const userastroService = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  const user_astroService = useMutation({
    mutationFn: async (formData: any) => {
      const User = await getUserToken();
      const myHeaders = new Headers();
      myHeaders.append('Content-Type', 'application/json');
      myHeaders.append('Authorization', `Bearer ${User.token}`);

      const raw = JSON.stringify(formData);
      const requestOptions: RequestInit = {
        method: 'POST',
        headers: myHeaders,
        body: raw,
        redirect: 'follow',
      };

      return fetch(`${APIURL}/auth/user/astro`, requestOptions).then(
        response => {
          return response.text();
        },
      );
    },
  });

  return { user_astroService };
};

export const astroVisitApiCall = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  const useastroVisitApiFetch = useMutation({
    mutationFn: async (formData: any) => {
      const User = await getUserToken();
      const myHeaders = new Headers();
      myHeaders.append('Content-Type', 'application/json');
      myHeaders.append('Authorization', `Bearer ${User.token}`);

      const requestOptions: RequestInit = {
        method: 'POST',
        headers: myHeaders,
        redirect: 'follow',
      };

      return fetch(
        `${APIURL}/auth/user/astroVisit?userId=${User.userData.userId}`,
        requestOptions,
      ).then(response => {
        return response.text();
      });
    },
  });

  return { useastroVisitApiFetch };
};



export const userrelationshipCounslor = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  const user_relationshipCounslor = useMutation({
    mutationFn: async (formData: any) => {
      const User = await getUserToken();
      const myHeaders = new Headers();
      myHeaders.append('Content-Type', 'application/json');
      myHeaders.append('Authorization', `Bearer ${User.token}`);

      const raw = JSON.stringify(formData);
      const requestOptions: RequestInit = {
        method: 'POST',
        headers: myHeaders,
        body: raw,
        redirect: 'follow',
      };

      return fetch(`${APIURL}/auth/user/relationshipCounslor`, requestOptions).then(
        response => {
          return response.text();
        },
      );
    },
  });

  return { user_relationshipCounslor };
};


export const userweddingPlanner = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  const user_weddingPlanner = useMutation({
    mutationFn: async (formData: any) => {
      const User = await getUserToken();
      const myHeaders = new Headers();
      myHeaders.append('Content-Type', 'application/json');
      myHeaders.append('Authorization', `Bearer ${User.token}`);

      const raw = JSON.stringify(formData);
      const requestOptions: RequestInit = {
        method: 'POST',
        headers: myHeaders,
        body: raw,
        redirect: 'follow',
      };

      return fetch(`${APIURL}/auth/user/weddingPlanner`, requestOptions).then(
        response => {
          return response.text();
        },
      );
    },
  });

  return { user_weddingPlanner };
};