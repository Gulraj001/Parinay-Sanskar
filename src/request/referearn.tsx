// import { useQuery } from "@tanstack/react-query";
// import { APIURL } from "../environment/apiConfig";
// import { AsyncStorageService } from "../utills/asyncstorage";


// const getAllCuponCodeList = async () => {
//     const getUserToken = async () => {
//         const user = await AsyncStorageService.getUser();
//         return user;
//     };

//     try {
//         const myHeaders = new Headers();
//         const User = await getUserToken();

//         myHeaders.append('Authorization', `Bearer ${User.token}`);

//         const requestOptions: RequestInit = {
//             method: 'POST',
//             headers: myHeaders,
//             redirect: 'follow',
//         };

//         const response = await fetch(
//             `${APIURL}/auth/user/getAllCuponCode?userId=${User.userData.userId}`,
//             requestOptions
//         );

//         const result = await response.json();
//         console.log(result);

//         return result
//     } catch (error) {
//         console.error('Error fetching coupon codes:', error);
//     }
// };

// export const usegetAllCuponCode = () => {
//     return useQuery({
//         queryKey: ['cuponcode'],
//         queryFn: getAllCuponCodeList,
//         staleTime: 1000 * 60 * 10,
//         refetchOnWindowFocus: false,
//     });
// };


// const getAllgetRefferalCodelList = async () => {
//     const getUserToken = async () => {
//         const user = await AsyncStorageService.getUser();
//         return user;
//     };
//     try {
//         const myHeaders = new Headers();
//         const User = await getUserToken();

//         myHeaders.append('Authorization', `Bearer ${User.token}`);
//         const requestOptions: RequestInit = {
//             method: "POST",
//             headers: myHeaders,
//             redirect: "follow"
//         };

//         const response = await fetch(
//             `${APIURL}/auth/user/getRefferalCode?userId=${User.userData.userId}`,
//             requestOptions,
//         );
//         const data = await response.json();
//         return data;
//     } catch (error) {
//         console.log('error', error);
//     }
// };
// export const useAllgetRefferalCode = () => {
//     return useQuery({
//         queryKey: ['refferal'],
//         queryFn: getAllgetRefferalCodelList,
//         staleTime: 1000 * 60 * 10,
//         refetchOnWindowFocus: false,
//     });
// };


// const getsubscriptionDetails = async () => {
//     const getUserToken = async () => {
//         const user = await AsyncStorageService.getUser();
//         return user;
//     };
//     try {
//         const myHeaders = new Headers();
//         const User = await getUserToken();

//         myHeaders.append('Authorization', `Bearer ${User.token}`);
//         const requestOptions: RequestInit = {
//             method: "POST",
//             headers: myHeaders,
//             redirect: "follow"
//         };

//         const response = await fetch(
//             `${APIURL}/auth/user/subscriptionDetails?userId=${User.userData.userId}`,
//             requestOptions,
//         );
//         const data = await response.json();
//         console.log('subscription data::::::', data)
//         const updatedData = data?.map((item: any) => {
//             if (item.type === "Astro" || item.type === "Relationship Counseller") {
//                 const { discountAmount, ...rest } = item;
//                 return rest; 
//             }
//             return item;
//         });

//         return updatedData;
//     } catch (error) {
//         console.log('error', error);
//     }
// };
// export const usergetsubscriptionDetails = () => {
//     return useQuery({
//         queryKey: ['subscriptionDetails'],
//         queryFn: getsubscriptionDetails,
//         staleTime: 1000 * 60 * 10,
//         refetchOnWindowFocus: false,
//     });
// };


// const getSubscriptionData = async () => {
//     const getUserData = async () => {
//         const userInfo = await AsyncStorageService.getUser();
//         return userInfo;
//     };

//     try {
//         const authorizationHeaders = new Headers();
//         const userInfo = await getUserData();

//         authorizationHeaders.append('Authorization', `Bearer ${userInfo.token}`);
//         const requestOptions: RequestInit = {
//             method: "GET",
//             headers: authorizationHeaders,
//             redirect: "follow"
//         };

//         const response = await fetch(
//             `${APIURL}/auth/user/subscriptionService?userId=${userInfo.userData.userId}`,
//             requestOptions,
//         );
//         const data = await response.json();
//         return data;
//     } catch (error) {
//         console.log('error', error);
//     }
// };

// export const useSubscriptionServiceQuery = () => {
//     return useQuery({
//         queryKey: ['subscriptionService'],
//         queryFn: getSubscriptionData,
//         staleTime: 1000 * 60 * 10,
//         refetchOnWindowFocus: false,
//     });
// };






















import { useQuery } from "@tanstack/react-query";
import { APIURL } from "../environment/apiConfig";
import { AsyncStorageService } from "../utills/asyncstorage";


const getAllCuponCodeList = async () => {
    const getUserToken = async () => {
        const user = await AsyncStorageService.getUser();
        return user;
    };

    try {
        const myHeaders = new Headers();
        const User = await getUserToken();

        myHeaders.append('Authorization', `Bearer ${User.token}`);

        const requestOptions: RequestInit = {
            method: 'POST',
            headers: myHeaders,
            redirect: 'follow',
        };

        const response = await fetch(
            `${APIURL}/auth/user/getAllCuponCode?userId=${User.userData.userId}`,
            requestOptions
        );

        const result = await response.json();
        console.log(result);

        return result
    } catch (error) {
        console.error('Error fetching coupon codes:', error);
    }
};

export const usegetAllCuponCode = () => {
    return useQuery({
        queryKey: ['cuponcode'],
        queryFn: getAllCuponCodeList,
        staleTime: 1000 * 60 * 10,
        refetchOnWindowFocus: false,
    });
};


const getAllgetRefferalCodelList = async () => {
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
            `${APIURL}/auth/user/getRefferalCode?userId=${User.userData.userId}`,
            requestOptions,
        );
        const data = await response.json();
        return data;
    } catch (error) {
        console.log('error', error);
    }
};
export const useAllgetRefferalCode = () => {
    return useQuery({
        queryKey: ['refferal'],
        queryFn: getAllgetRefferalCodelList,
        staleTime: 1000 * 60 * 10,
        refetchOnWindowFocus: false,
    });
};


const getsubscriptionDetails = async () => {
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
            `${APIURL}/auth/user/subscriptionDetails?userId=${User.userData.userId}`,
            requestOptions,
        );
        const data = await response.json();
        console.log('subscription data::::::', data)

        if (!Array.isArray(data)) {
      console.warn('⚠️ Unexpected subscription response. Returning empty array.');
      return []; // ✅ Return empty array fallback if not array
    }
        const updatedData = data?.map((item: any) => {
            if (item.type === "Astro" || item.type === "Relationship Counseller") {
                const { discountAmount, ...rest } = item;
                return rest; 
            }
            return item;
        });

        return updatedData ?? [];
    } catch (error) {
        console.log('subscription error', error);
         return [];
    }
};
export const usergetsubscriptionDetails = () => {
    return useQuery({
        queryKey: ['subscriptionDetails'],
        queryFn: getsubscriptionDetails,
        staleTime: 1000 * 60 * 10,
        refetchOnWindowFocus: false,
    });
};


const getSubscriptionData = async () => {
    const getUserData = async () => {
        const userInfo = await AsyncStorageService.getUser();
        return userInfo;
    };

    try {
        const authorizationHeaders = new Headers();
        const userInfo = await getUserData();

        authorizationHeaders.append('Authorization', `Bearer ${userInfo.token}`);
        const requestOptions: RequestInit = {
            method: "GET",
            headers: authorizationHeaders,
            redirect: "follow"
        };

        const response = await fetch(
            `${APIURL}/auth/user/subscriptionService?userId=${userInfo.userData.userId}`,
            requestOptions,
        );
        const data = await response.json();
        return data;
    } catch (error) {
        console.log('error', error);
    }
};

export const useSubscriptionServiceQuery = () => {
    return useQuery({
        queryKey: ['subscriptionService'],
        queryFn: getSubscriptionData,
        staleTime: 1000 * 60 * 10,
        refetchOnWindowFocus: false,
    });
};
