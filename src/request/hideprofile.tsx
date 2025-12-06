import { useMutation } from '@tanstack/react-query';
import { APIURL } from '../environment/apiConfig';
import { AsyncStorageService } from '../utills/asyncstorage';

export const useProfileActions = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  const hideProfile = useMutation({
    mutationFn: async (formData: any) => {
      const User = await getUserToken();      
      const myHeaders = new Headers();
      myHeaders.append("Authorization", `Bearer ${User.token}`);

      const raw = JSON.stringify(formData);

      const requestOptions: RequestInit = {
        method: "POST",
        headers: myHeaders,
        body: raw,
        redirect: "follow"
      };

      return fetch(`${APIURL}/auth/user/hide?userId=${formData.userId}&days=${formData.days}`, requestOptions)
        .then((response) => {
          if (!response.ok) {
            throw new Error('Network response was not ok');
          }
          return response.text()
        });
    },
    onSuccess: (data) => {
    },
    onError: (error) => {
      console.log(error, "error");

    },

  });


  const unhideProfile = useMutation({
    mutationFn: async (formData: any) => {
      const User = await getUserToken();
      const myHeaders = new Headers();
      myHeaders.append("Authorization", `Bearer ${User.token}`);

      const raw = JSON.stringify(formData);

      const requestOptions: RequestInit = {
        method: "POST",
        headers: myHeaders,
        body: raw,
        redirect: "follow"
      };

      return fetch(`${APIURL}/auth/user/unhide?userId=${formData.userId}`, requestOptions)
        .then((response) => {
          if (!response.ok) {
            throw new Error('Network response was not ok');
          }
          return response.text()
        });
    },
    onSuccess: (data) => {
    },
    onError: (error) => {

    },

  });

  return { hideProfile, unhideProfile };
};
