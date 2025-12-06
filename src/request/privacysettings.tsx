import { useMutation } from '@tanstack/react-query';
import { APIURL } from '../environment/apiConfig';
import { useState } from 'react';
import { AsyncStorageService } from '../utills/asyncstorage';

export const usePrivacyActions = () => {
    const getUserToken = async () => {
        const user = await AsyncStorageService.getUser();
        return user;
    };
    const hidePhoneNumber = useMutation({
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
    
          return fetch(`${APIURL}/auth/user/hidePhoneNumber?userId=${User.userData.userId}&hideStage=${formData.hideStage}`, requestOptions)
            .then((response) => {
              if (!response.ok) {
                throw new Error('Network response was not ok');
              }
              return response.text()
            });
        },
        onSuccess: (data) => {
            console.log(data,"data");
            
        },
        onError: (error) => {
    
        },
    
      });
    


      const albumPrivacy = useMutation({
        mutationFn: async (formData: any) => {
        const User = await getUserToken();
          const myHeaders = new Headers();
          myHeaders.append("Authorization", `Bearer ${User.token}`);
          const requestOptions: RequestInit = {
            method: "POST",
            headers: myHeaders,
            redirect: "follow"
          };
          
          console.log('User.userData.userId ====>>>', User.userData.userId);
          console.log('formData.hideStage ====>>>', formData.hideStage);
          

          return fetch(`${APIURL}/auth/user/albumPrivacy?userId=${User.userData.userId}&albumPrivacy=${formData.hideStage}`, requestOptions)
            .then(async (response) => {
               const responseText = await response.text();
              console.log("response in album privacy =====>>", responseText);
              
              return responseText
            });
        },
        onSuccess: (data) => {
        },
        onError: (error) => {
    
        },
    
      });



      const profileVisibility = useMutation({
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
    
          return fetch(`${APIURL}/auth/user/profileVisibility?userId=${User.userData.userId}&profileVisibility=${formData.hideStage}`, requestOptions)
            .then((response) => {
              return response.text()
            });
        },
        onSuccess: (data) => {
        },
        onError: (error) => {
    
        },
    
      });
    return { hidePhoneNumber, albumPrivacy, profileVisibility };
};
