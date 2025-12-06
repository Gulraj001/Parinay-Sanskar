import { useMutation, useQuery } from '@tanstack/react-query';
import { APIURL } from '../environment/apiConfig';
import { AsyncStorageService } from '../utills/asyncstorage';

export const partnerPreferenceadd = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  const partner_Preference_Add = useMutation({
    mutationFn: async (formData: any) => {
      const User = await getUserToken();
      const myHeaders = new Headers();
      myHeaders.append('Content-Type', 'application/json');
      console.log(User.token, 'User.token');

      myHeaders.append('Authorization', `Bearer ${User.token}`);
      const raw = JSON.stringify(formData);

      console.log('raw in pp ====>>>', raw);
      
      const requestOptions: RequestInit = {
        method: 'POST',
        headers: myHeaders,
        body: raw,
        redirect: 'follow',
      };

      return fetch(
        `${APIURL}/auth/user/PartnerPreference`,
        requestOptions,
      ).then(response => {
        return response.text();
      });
    },
  });

  return { partner_Preference_Add };
};

const fetchPartnerPreference = async () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };
  try {
    const myHeaders = new Headers();
    console.log('myHeaders ====>', myHeaders);
    
    const User = await getUserToken();
    console.log(User.token, 'User.token');

    myHeaders.append('Authorization', `Bearer ${User.token}`);
    const requestOptions: RequestInit = {
      method: 'POST',
      headers: myHeaders,
      redirect: 'follow',
    };
    const response = await fetch(
      `${APIURL}/auth/user/GetPartnerPreference?userId=${User.userData.userId}`,
      requestOptions,
    );
    const data = await response.json();

    console.log('pp data =========>>>>>>');
    
    return data;
  } catch (error) {
    console.log('error', error);
  }
};
export const usePartnerPreferenceFetch = () => {
  return useQuery({
    queryKey: ['userPreferences'],
    queryFn: fetchPartnerPreference,
  });
};
