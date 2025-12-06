import React from 'react';
import { View, TextStyle, ViewStyle, Text } from 'react-native';
import {
    heightPercentageToDP as hp,
    widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import BaseText from './BaseText';
import LinearGradient from 'react-native-linear-gradient';

interface ActionCountsDisplays {
    textCounts: number;
}

interface MyComponentProps {
    textCounts: ActionCountsDisplays;
}

const ActionCountsDisplay: React.FC<MyComponentProps> = ({ textCounts }) => {
    return (
        <>
             
             {textCounts > 0 &&
            <LinearGradient
              colors={['#E08C3F', '#D82F8A']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={{ width: 20, height: 20, borderRadius: 22, justifyContent: 'center', alignItems: 'center', alignSelf: 'center' }}>
              <Text style={{ color: '#fff', paddingBottom: 5, fontSize: 16 }}>{textCounts}</Text>
            </LinearGradient>
          }
        </>
    );
};


export default ActionCountsDisplay;
