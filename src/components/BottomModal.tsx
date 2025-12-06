import React, { ReactNode, useRef } from 'react';
import {
  Modal,
  TouchableOpacity,
  Animated,
  StyleSheet,
  ActivityIndicator,
  Alert,
  ViewStyle,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useThemeContext } from '../context/ThemeContext';

interface BottomModalProps {
  visible?: boolean;
  onClose?: () => void;
  children: ReactNode;
  onRequestClose?: () => void;
  style?: ViewStyle;
}

const BottomModal: React.FC<BottomModalProps> = ({
  visible,
  onClose,
  children,
  onRequestClose,
  style,
}) => {
  const translateY = useRef(new Animated.Value(400)).current;

  const openModal = () => {
    Animated.timing(translateY, {
      toValue: 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  };

  const closeModal = () => {
    Animated.timing(translateY, {
      toValue: 1000,
      duration: 300,
      useNativeDriver: true,
    }).start(onClose);
  };

  React.useEffect(() => {
    if (visible) {
      openModal();
    } else {
      closeModal();
    }
  }, [visible]);

  const { theme } = useThemeContext();

  return (
    <Modal
      onRequestClose={onRequestClose}
      visible={visible}
      transparent
      animationType="none">
      <TouchableOpacity
        activeOpacity={1}
        style={{
          flex: 1,
          justifyContent: 'flex-end',
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
        }}>
        <Animated.View
          style={[
            {
              backgroundColor: '#fff',
              padding: 20,
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20,
              transform: [{ translateY }],
            },
            style,
          ]}>
          {children}
        </Animated.View>
      </TouchableOpacity>
    </Modal>
  );
};

export default BottomModal;
