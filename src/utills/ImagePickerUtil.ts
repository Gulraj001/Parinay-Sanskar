import ImagePicker from 'react-native-image-crop-picker';
type ImageType = any;

export const openGallery = async (): Promise<ImageType | null> => {
  try {
    const options = {
      cropping: true,
      cropperCircleOverlay: true,
      compressImageQuality: 0.7,
      cropperChooseText: 'Select',
      cropperCancelText: 'Cancel',
      includeBase64: true,
    };

    const image = await ImagePicker.openPicker(options);
    return image as ImageType;
  } catch (error) {
    console.log('Error selecting image:', error);
    return null;
  }
};

export const openCamera = async (): Promise<ImageType | null> => {
  try {
    const options = {
      cropping: true,
      cropperCircleOverlay: true,
      compressImageQuality: 0.7,
      cropperChooseText: 'Select',
      cropperCancelText: 'Cancel',
      includeBase64: true,
    };

    const image = await ImagePicker.openCamera(options);
    return image as ImageType;
  } catch (error) {
    console.log('Error taking photo:', error);
    return null;
  }
};
