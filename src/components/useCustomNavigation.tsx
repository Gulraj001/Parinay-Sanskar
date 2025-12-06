import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

export const useCustomNavigation = () => {
  const navigation = useNavigation<NativeStackNavigationProp<any>>();
  return navigation;
};
