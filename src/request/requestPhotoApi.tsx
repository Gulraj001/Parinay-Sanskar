import {useMutation} from '@tanstack/react-query';
import {AsyncStorageService} from '../utills/asyncstorage';
import {APIURL} from '../environment/apiConfig';

export const userequestphoto = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  const requestphotoMutation = useMutation({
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

      return fetch(`${APIURL}/auth/user/request`, requestOptions).then(
        response => response.text(),
      );
    },
  });

  return {requestphotoMutation};
};
