import { useMutation, useQuery } from '@tanstack/react-query';
import { APIURL } from '../environment/apiConfig';
import { AsyncStorageService } from '../utills/asyncstorage';

export const sendInterest = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  const sendInterestMutation = useMutation({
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

      return fetch(
        `${APIURL}/auth/user/send?userId=${user.userData.userId}&send_mem=${formData.send_mem}`,
        requestOptions,
      ).then(response => response.text());
    },
  });

  return { sendInterestMutation };
};

export const useShortlist = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  const shortlistMutation = useMutation({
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
      return fetch(
        `${APIURL}/auth/user/shortlist?userId=${user.userData.userId}&shortlisted_mem=${formData.shortlisted_mem}`,
        requestOptions,
      ).then(response => response.text());
    },
  });

  return { shortlistMutation };
};

export const useUnShortlist = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  const useunShortlistMutation = useMutation({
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
      return fetch(
        `${APIURL}/auth/user/unshortlist?userId=${user.userData.userId}&shortlisted_mem=${formData.shortlisted_mem}`,
        requestOptions,
      ).then(response => response.text());
    },
  });

  return { useunShortlistMutation };
};

export const useDecline = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  const declineMutation = useMutation({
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

      return fetch(
        `${APIURL}/auth/user/blocked?userId=${user.userData.userId}&blocked_mem=${formData.blocked_mem}`,
        requestOptions,
      ).then(response => response.text());
    },
  });

  return { declineMutation };
};

export const useCancelRequest = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  const cancelRequestMutation = useMutation({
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
      return fetch(
        `${APIURL}/auth/user/cancel?userId=${user.userData.userId}&send_mem=${formData.send_mem}`,
        requestOptions,
      ).then(response => response.text());
    },
  });

  return { cancelRequestMutation };
};

export const useAcceptRequest = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  const acceptRequestMutation = useMutation({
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
      return fetch(
        `${APIURL}/auth/user/accept?userId=${user.userData.userId}&accepted_mem=${formData.accepted_mem}`,
        requestOptions,
      ).then(response => response.text());
    },
  });

  return { acceptRequestMutation };
};

export const useAcceptCancel = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  const AcceptCancelRequestMutation = useMutation({
    mutationFn: async (formData: any) => {
      const user = await getUserToken();
      const myHeaders = new Headers();
      myHeaders.append('Content-Type', 'application/json');
      myHeaders.append('Authorization', `Bearer ${user.token}`);

      const raw = JSON.stringify(formData);
      const requestOptions: RequestInit = {
        method: 'POST',
        headers: myHeaders,
        redirect: 'follow',
      };

      return fetch(
        `${APIURL}/auth/user/unAccept?userId=${user.userData.userId}&accepted_mem=${formData.accepted_mem}`,
        requestOptions,
      ).then(response => response.text());
    },
  });

  return { AcceptCancelRequestMutation };
};


export const useunReceivedRequest = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  const unReceivedRequestMutation = useMutation({
    mutationFn: async (formData: any) => {
      const user = await getUserToken();
      const myHeaders = new Headers();
      myHeaders.append('Authorization', `Bearer ${user.token}`);
      const requestOptions: RequestInit = {
        method: "POST",
        headers: myHeaders,
        redirect: "follow"
      };
      return fetch(
        `${APIURL}/auth/user/unReceived?userId=${user.userData.userId}&received_mem=${formData.declined_mem}`,
        requestOptions,
      ).then(response => response.text());
    },
  });

  return { unReceivedRequestMutation };
};

export const useDeclineInterestRequest = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  const declineInterestRequestMutation = useMutation({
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
      return fetch(
        `${APIURL}/auth/user/decline?userId=${user.userData.userId}&declined_mem=${formData.declined_mem}&reason=${formData.reason}`,
        requestOptions,
      ).then(response => response.text());
    },
  });

  return { declineInterestRequestMutation };
};


export const useunDeclineRequest = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  const undeclineRequestRequestMutation = useMutation({
    mutationFn: async (formData: any) => {
      const user = await getUserToken();
      const myHeaders = new Headers();
      myHeaders.append('Content-Type', 'application/json');
      myHeaders.append('Authorization', `Bearer ${user.token}`);

      const raw = JSON.stringify(formData);
      const requestOptions: RequestInit = {
        method: "POST",
        headers: myHeaders,
        redirect: "follow"
      };
      return fetch(
        `${APIURL}/auth/user/unDecline?userId=${user.userData.userId}&declined_mem=${formData.declined_mem}`,
        requestOptions,
      ).then(response => response.text());
    },
  });

  return { undeclineRequestRequestMutation };
};


export const useunBlockedRequest = () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };

  const unBlockedRequestMutation = useMutation({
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
      return fetch(
        `${APIURL}/auth/user/unBlocked?userId=${user.userData.userId}&blocked_mem=${formData.blocked_mem}`,
        requestOptions,
      ).then(response => response.text());
    },
  });

  return { unBlockedRequestMutation };
};

const ActivityDrawer = async () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };
  try {
    const myHeaders = new Headers();
    const User = await getUserToken();

    myHeaders.append('Authorization', `Bearer ${User.token}`);
    const requestOptions: RequestInit = {
      method: 'GET',
      headers: myHeaders,
      redirect: 'follow',
    };
    const response = await fetch(
      `${APIURL}/auth/user/Activity?userId=${User.userData.userId}`,
      requestOptions,
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.log('error', error);
  }
};
export const useActivityDrawer = () => {
  return useQuery({ queryKey: ['Activity'], queryFn: ActivityDrawer });
};

const shortlistedList = async () => {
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
      `${APIURL}/auth/user/shortList?userId=${User.userData.userId}`,
      requestOptions,
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.log('error', error);
  }
};
export const useshortlistedList = () => {
  return useQuery({ queryKey: ['shortList'], queryFn: shortlistedList });
};


const theyshortlistedList = async () => {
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
      `${APIURL}/auth/user/theyShortList?theyShortlisted=${User.userData.userId}`,
      requestOptions,
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.log('error', error);
  }
};
export const usetheyshortlistedList = () => {
  return useQuery({ queryKey: ['theyShortList'], queryFn: theyshortlistedList });
};


const blockListList = async () => {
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
      `${APIURL}/auth/user/blockList?userId=${User.userData.userId}`,
      requestOptions,
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.log('error', error);
  }
};
export const useblockListList = () => {
  return useQuery({ queryKey: ['blockList'], queryFn: blockListList });
};



const ApiphotoHideList = async () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };
  try {
    const myHeaders = new Headers();
    const User = await getUserToken();

    myHeaders.append('Authorization', `Bearer ${User.token}`);
    const requestOptions: RequestInit = {
      method: 'GET',
      headers: myHeaders,
      redirect: 'follow',
    };
    const response = await fetch(
      `${APIURL}/auth/user/photoHideList?userId=${User.userData.userId}`,
      requestOptions,
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.log('error', error);
  }
};

export const useApiphotoHideList = () => {
  return useQuery({ queryKey: ['photohideList'], queryFn: ApiphotoHideList });
};


const ApiphotoHoroList = async () => {
  const getUserToken = async () => {
    const user = await AsyncStorageService.getUser();
    return user;
  };
  try {
    const myHeaders = new Headers();
    const User = await getUserToken();

    myHeaders.append('Authorization', `Bearer ${User.token}`);
    const requestOptions: RequestInit = {
      method: 'GET',
      headers: myHeaders,
      redirect: 'follow',
    };
    const response = await fetch(
      `${APIURL}/auth/user/photoHoroList?userId=${User.userData.userId}`,
      requestOptions,
    );
    const data = await response.json();
    return data;
  } catch (error) {
    console.log('error', error);
  }
};
export const useApiphotoHoroList = () => {
  return useQuery({ queryKey: ['photoHoroList'], queryFn: ApiphotoHoroList });
};


