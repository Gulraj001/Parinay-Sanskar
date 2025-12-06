import { useMutation, useQuery } from "@tanstack/react-query";
import { APIURL } from "../environment/apiConfig";
import { AsyncStorageService } from "../utills/asyncstorage";
import { Platform } from "react-native";

export const UseruploadImage = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  const User_uploadImage = useMutation({
    mutationFn: async (image: any) => {
      const User = await getUserToken();
      const myHeaders = new Headers();
      myHeaders.append("Authorization", `Bearer ${User.token}`);

      const formdata = new FormData();
      formdata.append('image', {
        uri: image.path,
        type: image.mime,
        name: 'image.jpg',
      });

      const requestOptions: RequestInit = {
        method: "POST",
        headers: myHeaders,
        body: formdata,
        redirect: "follow"
      };

      fetch(`${APIURL}/auth/user/uploadImage?userId=${User.userData.userId}`, requestOptions)
        .then(response => {
          return response.text();
        })
    }
  });

  return { User_uploadImage };
}



const userImages = async (userId?: any) => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };
  try {
    const User = await getUserToken();
    const myHeaders = new Headers();
    myHeaders.append("Authorization", `Bearer ${User.token}`);

    const requestOptions: RequestInit = {
      method: "GET",
      headers: myHeaders,
      redirect: "follow"
    };

    const response = await fetch(`${APIURL}/auth/user/userImages?userId=${User.userData.userId}`, requestOptions);
    const result = await response.json();

    return result;
  } catch (error) {
    console.error("error", error);
    throw error; // Rethrow the error to be caught by the caller
  }
};

export const userGetImages = () => {
  return useQuery({ queryKey: ["userImages"], queryFn: userImages });
};


export const fetchUserImagesById = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  const getUserImagesRequest = useMutation({
    mutationFn: async (formData: any) => {
      const User = await getUserToken();
      const myHeaders = new Headers();
      myHeaders.append('Content-Type', 'application/json');
      myHeaders.append('Authorization', `Bearer ${User.token}`);
      const requestOptions: RequestInit = {
        method: "GET",
        headers: myHeaders,
        redirect: "follow"
      };

      return fetch(`${APIURL}/auth/user/userImages?userId=${formData.userId}`, requestOptions).then(
        response => {
          return response.json();
        },
      );
    },
  });

  return { getUserImagesRequest };
};



export const UserSetprofilePhoto = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  const setprofilePhoto = useMutation({
    mutationFn: async (id: any) => {
      const User = await getUserToken();
      const myHeaders = new Headers();
      myHeaders.append("Authorization", `Bearer ${User.token}`);

      const requestOptions: RequestInit = {
        method: "PUT",
        headers: myHeaders,
        redirect: "follow"
      };

      return fetch(`${APIURL}/auth/user/SetprofilePhoto?userId=${User.userData.userId}&id=${id}`, requestOptions)
        .then(response => {
          return response.text();
        })
    },
  });

  return { setprofilePhoto };
}


export const UserdeletePhotoById = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  const deletePhotoById = useMutation({
    mutationFn: async (id: any) => {
      const User = await getUserToken();
      const myHeaders = new Headers();
      myHeaders.append("Authorization", `Bearer ${User.token}`);

      const requestOptions: RequestInit = {
        method: "DELETE",
        headers: myHeaders,
        redirect: "follow"
      };

      return fetch(`${APIURL}/auth/user/deletePhotoById?userId=${User.userData.userId}&id=${id}`, requestOptions)
        .then(response => {
          return response.text();
        })
    },
  });

  return { deletePhotoById };
}



export const useFeedbackMutation = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  const feedbackMutation = useMutation({
    mutationFn: async (body: any) => {
      const User = await getUserToken();
      const myHeaders = new Headers();
      myHeaders.append("Content-Type", "application/json");
      myHeaders.append("Authorization", `Bearer ${User.token}`);
      const requestOptions: RequestInit = {
        method: "POST",
        headers: myHeaders,
        body: body,
        redirect: "follow"
      };

      return fetch(`${APIURL}/auth/user/feedback`, requestOptions)
        .then(response => {
          return response.text();
        })
    },
  });

  return { feedbackMutation };
}