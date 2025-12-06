import { useQuery } from '@tanstack/react-query';
import { APIURL } from '../environment/apiConfig';
import { AsyncStorageService } from '../utills/asyncstorage';

const phonebookList = async () => {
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
      headers: myHeaders,
      redirect: "follow"
    };
    const response = await fetch(
      `${APIURL}/auth/user/phonebookList?userId=${User.userData.userId}`,
      requestOptions,
    );
    const data = await response.json();
    // console.log('phonebookList data:::', data) 
    return data;
  } catch (error) {
    console.log('error', error);
  }
};
export const usephonebookListFetch = () => {
  return useQuery({ queryKey: ['phonebook'], queryFn: phonebookList });
};
