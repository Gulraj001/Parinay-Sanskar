import { useMutation } from '@tanstack/react-query';
import { useCustomNavigation } from '../components/useCustomNavigation';
import { APIURL } from '../environment/apiConfig';
import { AsyncStorageService } from '../utills/asyncstorage';

export const useFilterUsers = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  const filterUsers = useMutation({
    mutationFn: async (formData: any) => {
      const { ...cleanedFormData } = formData;

      console.log(cleanedFormData,">>>>>>>>>>>>>>>cleanedFormData in filter api file");
      

      const User = await getUserToken();

      console.log('User token in filter api file =====>>>>>', User.token);
      
      const myHeaders = new Headers();
      myHeaders.append('Content-Type', 'application/json');
      myHeaders.append('Authorization', `Bearer ${User.token}`);

      const raw = JSON.stringify(cleanedFormData);

      console.log('raw in filter====>>>>',raw);
      


      const requestOptions: RequestInit = {
        method: 'POST',
        headers: myHeaders,
        body: raw,
        redirect: 'follow',
      };
      

      return fetch(`${APIURL}/auth/user/filter`, requestOptions)
        .then(response => {

          return response.json();
        })
        .then((result: any) => {
          return result;
        });
    },
  });

  return { filterUsers };
};

export const useSearchCriteriaUsers = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };
  const searchCriteriauser = useMutation({
    mutationFn: async (formData: any) => {

      const {...cleanedFormData } = formData;

      const User = await getUserToken();
      const myHeaders = new Headers();
      myHeaders.append('Content-Type', 'application/json');
      myHeaders.append('Authorization', `Bearer ${User.token}`);

      console.log(cleanedFormData,">>>>>>>>>>>>>cleanedFormData");
      
      const raw = JSON.stringify(cleanedFormData);

      console.log('raw in search=====>>>', raw);
      
      
      const requestOptions: RequestInit = {
        method: 'POST',
        headers: myHeaders,
        body: raw,
        redirect: 'follow',
      };

      return fetch(`${APIURL}/auth/user/searchCriteria`, requestOptions)
        .then(response => {
          return response.json();
        })
        .then((result: any) => {
          return result;
        });
    },
  });

  return { searchCriteriauser };
};
