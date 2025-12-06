import { APIURL } from '../environment/apiConfig';
import { useState } from 'react';
import { AsyncStorageService } from '../utills/asyncstorage';
import Toast from 'react-native-toast-message';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useCustomNavigation } from '../components/useCustomNavigation';
import { SCREENS } from '../components/screen-enums';
import RNRestart from 'react-native-restart';

export const useRegister = () => {
  const registerUser = useMutation({
    mutationFn: (body: any) => {
      console.log(body, 'body');

      const myHeaders = new Headers();
      myHeaders.append('Content-Type', 'application/json');

      const raw = JSON.stringify(body);

      console.log('raw in register ======>>>>>', raw);
      

      const requestOptions: RequestInit = {
        method: 'POST',
        headers: myHeaders,
        body: raw,
        redirect: 'follow',
      };

      return fetch(`${APIURL}/auth/register`, requestOptions).then(response => {
        return response.text();
      });
    },
  });

  return { registerUser };
};

export const useLogin = () => {
  const loginUser = useMutation({
    mutationFn: (body: any) => {
      const myHeaders = new Headers();
      myHeaders.append('Content-Type', 'application/json');

      const raw = JSON.stringify(body);

      console.log('raw in login mutation:', raw);
      

      const requestOptions: RequestInit = {
        method: 'POST',
        headers: myHeaders,
        body: raw,
        redirect: 'follow',
      };

      return fetch(`${APIURL}/auth/login`, requestOptions).then(response => {
        return response.json();
      });
    },
  });
  return { loginUser };
};

export const phonesendOtp = () => {
  const sendOTP = useMutation({
    mutationFn: (phoneNumber: string) => {
      const myHeaders = new Headers();
      myHeaders.append('Content-Type', 'application/json');

      const raw = JSON.stringify({
        phoneNumber: phoneNumber,
      });

      const requestOptions: RequestInit = {
        method: 'POST',
        headers: myHeaders,
        body: raw,
        redirect: 'follow',
      };

      return fetch(`${APIURL}/auth/sentOtp`, requestOptions).then(response => {
        return response.text();
      });
    },
  });

  return { sendOTP };
};

export const SignupPhone = () => {
  const signupphoneNumber = useMutation({
    mutationFn: (phoneNumber: string) => {
      const myHeaders = new Headers();
      myHeaders.append('Content-Type', 'application/json');

      const raw = JSON.stringify({
        phoneNumber: phoneNumber,
      });

      const requestOptions: RequestInit = {
        method: 'POST',
        headers: myHeaders,
        body: raw,
        redirect: 'follow',
      };

      return fetch(`${APIURL}/auth/sendOtp`, requestOptions).then(response => {
        return response.text();
      });
    },
    onSuccess: data => { },
    onError: error => { },
  });

  return { signupphoneNumber };
};

export const verifyOtp = () => {
  const Verify_Otp = useMutation({
    mutationFn: (formData: any) => {
      const myHeaders = new Headers();
      myHeaders.append('Content-Type', 'application/json');

      const raw = JSON.stringify(formData);

      const requestOptions: RequestInit = {
        method: 'POST',
        headers: myHeaders,
        body: raw,
        redirect: 'follow',
      };

      return fetch(`${APIURL}/auth/verifyOtp`, requestOptions).then(response => {
        return response.text();
      });
    },
    onSuccess: data => { },
    onError: error => { },
  });

  return { Verify_Otp };
};



export const useResendOtp = () => {
  const Resend_Otp = useMutation({
    mutationFn: (formData: any) => {
      const myHeaders = new Headers();
      myHeaders.append('Content-Type', 'application/json');

      const raw = JSON.stringify(formData);

      const requestOptions: RequestInit = {
        method: 'POST',
        headers: myHeaders,
        body: raw,
        redirect: 'follow',
      };

      return fetch(`${APIURL}/auth/resend`, requestOptions).then(response => response.json());
    },
  });

  return { Resend_Otp };
};




export const ChangePassword = () => {
  const navigation = useCustomNavigation();
  const change_Password = useMutation({
    mutationFn: (formData: any) => {
      const myHeaders = new Headers();
      myHeaders.append('Content-Type', 'application/json');

      const raw = JSON.stringify(formData);

      const requestOptions: RequestInit = {
        method: 'POST',
        headers: myHeaders,
        body: raw,
        redirect: 'follow',
      };

      return fetch(`${APIURL}/auth/changePasswordOtp`, requestOptions).then(
        response => {
          return response.json();
        },
      );
    },
    onSuccess: data => {
      if (data.Success) {
        Toast.show({
          type: 'success',
          text1: `${data.Message}`,
        });
        navigation.navigate(SCREENS.Login);
      } else {
        Toast.show({
          type: 'error',
          text2: `${data.Message}`,
        });
      }
    },
    onError: error => { },
  });

  return { change_Password };
};

export const UserUpdate = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  const user_Update = useMutation({
    mutationFn: async (formData: any) => {
      const User = await getUserToken();
      const myHeaders = new Headers();
      myHeaders.append('Content-Type', 'application/json');
      myHeaders.append('Authorization', `Bearer ${User.token}`);
      console.log(formData, 'formData');

      const raw = JSON.stringify(formData);
      const requestOptions: RequestInit = {
        method: 'POST',
        headers: myHeaders,
        body: raw,
        redirect: 'follow',
      };

      return fetch(`${APIURL}/auth/user/updateUser`, requestOptions).then(
        response => {
          return response.text();
        },
      );
    },
  });

  return { user_Update };
};

export const UpdatePassword = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  const updatePassword = useMutation({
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
        `${APIURL}/auth/user/change-password?userId=${User.userData.userId}&&oldPassword=${formData.oldPassword}&newPassword=${formData.newPassword}`,
        requestOptions,
      ).then(response => {
        return response.text();
      });
    },
  });

  return { updatePassword };
};

export const DeleteProfile = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  const deleteProfile = useMutation({
    mutationFn: async (formData: any) => {
      const User = await getUserToken();
      const myHeaders = new Headers();
      myHeaders.append('Authorization', `Bearer ${User.token}`);
      const requestOptions: RequestInit = {
        method: 'POST',
        headers: myHeaders,
        redirect: 'follow',
      };
      return fetch(
        `${APIURL}/auth/user/delete?userId=${User.userData.userId}&issue=${formData.issue[0].text}`,
        requestOptions,
      ).then(response => {
        return response.text();
      });
    },
  });

  return { deleteProfile };
};

const getbyUser = async () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };
  try {
    const myHeaders = new Headers();
    const User = await getUserToken();
    if (User.token) {
      const checkgender = User?.userData?.gender == "Male" ? "Female" : "Male";
      
      myHeaders.append('Authorization', `Bearer ${User.token}`);
      const requestOptions: RequestInit = {
        method: 'POST',
        headers: myHeaders,
        redirect: 'follow',
      };
      const response = await fetch(
        `${APIURL}/auth/user/getUser?userId=${User.userData.userId}&gender=${checkgender}`,
        requestOptions,
      );
      const data = await response.json();
      if (data.message == "User not found") {
        AsyncStorageService.clearUser();
        setTimeout(() => {
          RNRestart.restart();
        }, 1000);
      } else {
        return data;
      }

    }
  } catch (error) {
    AsyncStorageService.clearUser();
    setTimeout(() => {
      RNRestart.restart();
    }, 1000);
    console.log('error', error);
  }
};
export const useUserDataFetch = () => {
  return useQuery({ queryKey: ['userdata'], queryFn: getbyUser });
};





const logoutUser = async () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };
  try {
    const myHeaders = new Headers();
    const User = await getUserToken();
    if (User.token) {
      myHeaders.append('Authorization', `Bearer ${User.token}`);
      const requestOptions: RequestInit = {
        method: 'POST',
        headers: myHeaders,
        redirect: 'follow',
      };
      const response = await fetch(
        `${APIURL}/auth/user/logout?userId=${User.userData.userId}`,
        requestOptions,
      );
      const data = await response.text();
      return data;
    }
  } catch (error) {
    console.log('error', error);
  }
};

export const useLogoutDataFetch = () => {
  return useQuery({ queryKey: ['logout'], queryFn: logoutUser });
};