// storageUtils.ts
import EncryptedStorage from 'react-native-encrypted-storage';

// Function to store the token securely
export const storeUserToken = async (token: string) => {
  try {
    await EncryptedStorage.setItem('userToken', token);  // Store token securely
    console.log("Token stored successfully");
  } catch (error) {
    console.error("Failed to store token:", error);
  }
};

// Function to retrieve the stored token
export const getUserToken = async () => {
  try {
    const token = await EncryptedStorage.getItem('userToken');
    if (token) {
      return JSON.parse(token);
    }
    return null;
  } catch (error) {
    console.error("Failed to retrieve token:", error);
    return null;
  }
};
