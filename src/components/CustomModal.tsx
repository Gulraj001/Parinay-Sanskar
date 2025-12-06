import React, { ReactNode } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextStyle } from 'react-native';
import Modal from 'react-native-modal';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import MyKeyboardAvoidingView from './MyKeyboardAvoidingView';

interface CustomModalProps {
  isVisible?: boolean;
  onOkPress?: () => void;
  onCancelPress?: () => void;
  children?: ReactNode;
  modalStyle?: TextStyle;
  modalContainer?: TextStyle;
  cancelokCheck?: boolean;
  onBackButtonPress?: () => void;
}

const CustomModal: React.FC<CustomModalProps> = ({
  isVisible,
  onOkPress,
  onCancelPress,
  children,
  modalStyle,
  cancelokCheck,
  modalContainer,
  onBackButtonPress,
}) => {
  return (
    <Modal onBackButtonPress={onBackButtonPress}
      isVisible={isVisible}
      animationIn="fadeIn"
      animationOut="fadeOut"
      backdropOpacity={0.5}
      style={[styles.modalContainer, modalContainer]}
      onBackdropPress={onCancelPress}  // Dismiss modal when backdrop is pressed
    >
      <MyKeyboardAvoidingView>
      <View style={[styles.modal, modalStyle]}>
        {children}
        {!cancelokCheck && (
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.button, styles.cancelButton]}
              onPress={onCancelPress}
            >
              <Text style={styles.buttonText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.button, styles.okButton]} onPress={onOkPress}>
              <Text style={styles.buttonText}>OK</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
      </MyKeyboardAvoidingView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalContainer: {
    paddingTop:30,
    margin: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modal: {
    backgroundColor: '#fff',
    padding: 22,
    borderRadius: 4,
    borderColor: 'rgba(0, 0, 0, 0.1)',
    height: hp('85%'),
    width: wp('90%'),
    
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: hp(5),
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginLeft: 10,
    borderRadius: 4,
  },
  cancelButton: {
    backgroundColor: '#e64272',
  },
  okButton: {
    backgroundColor: '#e64272',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
});

export default CustomModal;
