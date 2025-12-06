import { useMutation, useQuery } from '@tanstack/react-query';
import { APIURL } from '../environment/apiConfig';
import { AsyncStorageService } from '../utills/asyncstorage';


export const uselookingforMeListDataFetch = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  const lookingforMeList = useMutation({
    mutationFn: async (formData: any) => {      
      const User = await getUserToken();
      if (!User?.token) {
        throw new Error("User token is missing");
      }

      const checkgender = User?.userData?.gender;
      const userId = User?.userData?.userId;

      if (!userId || !checkgender) {
        throw new Error("User ID or gender is missing");
      }

      const myHeaders = new Headers();
      myHeaders.append("Content-Type", "application/json");
      myHeaders.append("Authorization", `Bearer ${User.token}`);

      const requestOptions: RequestInit = {
        method: "POST",
        headers: myHeaders,
        body: "",
        redirect: "follow",
      };

      try {
        const response = await fetch(`${APIURL}/auth/user/lookingforMe?userId=${userId}&gender=${checkgender}`, requestOptions);
        
        if (!response.ok) {
          throw new Error(`API Error: ${response.status} ${response.statusText}`);
        }

        const result = await response.json();
        return result;
      } catch (error) {
        console.error("API call failed:", error);
        throw error;
      }
    },
  });

  return { lookingforMeList };
};





