import React from 'react';
import {View, Text} from 'react-native';
import {BaseToast, ErrorToast} from 'react-native-toast-message';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

interface ToastConfig {
  [key: string]: React.ComponentType<any>;
}

const toastConfig: ToastConfig = {
  success: (props: any) => (
    <React.Fragment>
      <BaseToast
        {...props}
        style={{
          borderLeftColor: 'transform',
          width: wp(100),
          backgroundColor: '#d1226c',
        }}
        contentContainerStyle={{paddingHorizontal: 20}}
        text1Style={{
          fontSize: 15,
          fontWeight: '400',
          color: '#fff',
        }}
        text2Style={{
          fontSize: 15,
          fontWeight: '400',
          color: '#fff',
        }}
      />
    </React.Fragment>
  ),
  error: (props: any) => (
    <ErrorToast
      {...props}
      style={{
        borderLeftColor: 'transform',
        width: wp(100),
        backgroundColor: 'orange',
        borderRadius: 0,
      }}
      contentContainerStyle={{paddingHorizontal: 20}}
      text1Style={{
        fontSize: 15,
        fontWeight: '400',
        fontFamily: 'Montserrat-SemiBold',
        color: '#fff',
      }}
      text2Style={{
        fontSize: 15,
        fontWeight: '400',
        fontFamily: 'Montserrat-SemiBold',
        color: '#fff',
      }}
    />
  ),
  tomatoToast: (props: any) => (
    <View style={{backgroundColor: 'tomato', padding: 10}}>
      <Text style={{color: '#fff', fontSize: 18}}>{props.title}</Text>
      <Text style={{color: '#fff', fontSize: 16}}>{props.message}</Text>
    </View>
  ),
};

export default toastConfig;
