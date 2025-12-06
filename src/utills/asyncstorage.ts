import AsyncStorage from '@react-native-async-storage/async-storage';
import EncryptedStorage from 'react-native-encrypted-storage';

export class AsyncStorageService {
  static USER = 'user';

  // Encrypt and store user data securely
  static async setUser(data: any) {
    try {
      // Encrypting data before storing
      const encryptedData = JSON.stringify(data);
      await EncryptedStorage.setItem(AsyncStorageService.USER, encryptedData);
      console.log('User data saved securely.');
    } catch (e) {
      console.error('Error saving user data securely:', e);
    }
  }

  // Decrypt and retrieve user data securely
  static async getUser() {
    try {
      const encryptedData = await EncryptedStorage.getItem(AsyncStorageService.USER);
      if (encryptedData !== null) {
        return JSON.parse(encryptedData);
      }
      return null;
    } catch (e) {
      console.error('Error retrieving user data:', e);
      return Promise.reject(e);
    }
  }

  // Clear user data securely
  static async clearUser() {
    try {
      await EncryptedStorage.removeItem(AsyncStorageService.USER);
      console.log('User data cleared securely.');
    } catch (e) {
      console.error('Error clearing user data securely:', e);
    }
  }
}


export class AsyncStorageServicePartner {
  static USER = 'partnercity';

  static async setUser(data: any) {
    try {
      await AsyncStorage.setItem(AsyncStorageServicePartner.USER, JSON.stringify(data));
      console.log('User data saved successfully.');
    } catch (error) {
      console.error('Error saving user data:', error);
    }
  }

  static async getUser() {
    try {
      const response = await AsyncStorage.getItem(AsyncStorageServicePartner.USER);
      if (response !== null) {
        return JSON.parse(response);
      }
      return null;
    } catch (error) {
      console.error('Error retrieving user data:', error);
      return Promise.reject(error);
    }
  }

  static async clearUser() {
    try {
      await AsyncStorage.removeItem(AsyncStorageServicePartner.USER);
      console.log('User data cleared successfully.');
    } catch (error) {
      console.error('Error clearing user data:', error);
    }
  }
}


export class AsyncStorageServiceEdit {
  static USER = 'cityEdit';

  static async setUser(data: any) {
    try {
      await AsyncStorage.setItem(AsyncStorageServiceEdit.USER, JSON.stringify(data));
      console.log('User data saved successfully.');
    } catch (error) {
      console.error('Error saving user data:', error);
    }
  }

  static async getUser() {
    try {
      const response = await AsyncStorage.getItem(AsyncStorageServiceEdit.USER);
      if (response !== null) {
        return JSON.parse(response);
      }
      return null;
    } catch (error) {
      console.error('Error retrieving user data:', error);
      return Promise.reject(error);
    }
  }

  static async clearUser() {
    try {
      await AsyncStorage.removeItem(AsyncStorageServiceEdit.USER);
      console.log('User data cleared successfully.');
    } catch (error) {
      console.error('Error clearing user data:', error);
    }
  }
}


export class AsyncStorageServiceSearch {
  static USER = 'searchcity';

  static async setUser(data: any) {
    try {
      await AsyncStorage.setItem(AsyncStorageServiceSearch.USER, JSON.stringify(data));
      console.log('User data saved successfully.');
    } catch (error) {
      console.error('Error saving user data:', error);
    }
  }

  static async getUser() {
    try {
      const response = await AsyncStorage.getItem(AsyncStorageServiceSearch.USER);
      if (response !== null) {
        return JSON.parse(response);
      }
      return null;
    } catch (error) {
      console.error('Error retrieving user data:', error);
      return Promise.reject(error);
    }
  }

  static async clearUser() {
    try {
      await AsyncStorage.removeItem(AsyncStorageServiceSearch.USER);
      console.log('User data cleared successfully.');
    } catch (error) {
      console.error('Error clearing user data:', error);
    }
  }
}


export class AsyncStorageServiceFilter {
  static USER = 'searchfilter';

  static async setUser(data: any) {
    try {
      await AsyncStorage.setItem(AsyncStorageServiceFilter.USER, JSON.stringify(data));
      console.log('User data saved successfully.');
    } catch (error) {
      console.error('Error saving user data:', error);
    }
  }

  static async getUser() {
    try {
      const response = await AsyncStorage.getItem(AsyncStorageServiceFilter.USER);
      if (response !== null) {
        return JSON.parse(response);
      }
      return null;
    } catch (error) {
      console.error('Error retrieving user data:', error);
      return Promise.reject(error);
    }
  }

  static async clearUser() {
    try {
      await AsyncStorage.removeItem(AsyncStorageServiceFilter.USER);
      console.log('User data cleared successfully.');
    } catch (error) {
      console.error('Error clearing user data:', error);
    }
  }
}



export class AsyncStorageServiceReferAndEarn {
  static REFER_AND_EARN = 'refer_and_earn';

  // Save referral data
  static async setReferAndEarn(data: any): Promise<void> {
    try {
      await AsyncStorage.setItem(this.REFER_AND_EARN, JSON.stringify(data));
      console.log('Referral data saved successfully.');
    } catch (error) {
      console.error('Error saving referral data:', error);
    }
  }

  // Retrieve referral data
  static async getReferAndEarn(p0: string): Promise<any | null> {
    try {
      const data = await AsyncStorage.getItem(this.REFER_AND_EARN);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error retrieving referral data:', error);
      return null;
    }
  }

  // Clear referral data
  static async clearReferAndEarn(p0: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(this.REFER_AND_EARN);
      console.log('Referral data cleared.');
    } catch (error) {
      console.error('Error clearing referral data:', error);
    }
  }
}