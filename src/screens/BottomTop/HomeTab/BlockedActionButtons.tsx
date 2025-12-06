import React, { useCallback, useMemo } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import MyIcon from '../../../components/MyIcon';
import { useQueryClient } from '@tanstack/react-query';
import Icon from 'react-native-vector-icons/AntDesign';
import Toast from 'react-native-toast-message';
import Iconblock from 'react-native-vector-icons/Entypo';
import { useActivityDrawer } from '../../../request/quickaction';
import AnimatedButton from '../../../components/AnimatedButton';


// Define the types for the props
interface BlockedActionButtonsProps {
    item: any;
    declineMutation: any;
    unBlockedRequestMutation: any;
    queryClient: any;
    userInformation: any;
    usecontactViewIdProfileMutation?: any;
    blockedCheck?: any;
    unBlockeonPress?: any;
    setActionFeedback?: (type: 'unblock' | null) => void;
}

const BlockedActionButtons: React.FC<BlockedActionButtonsProps> = ({
    item,
    declineMutation,
    unBlockedRequestMutation,
    blockedCheck,
    unBlockeonPress,
    setActionFeedback,
  }) => {
    const queryClient = useQueryClient();
  
    const handleDecline = useCallback(async () => {
      try {
        const data = await declineMutation.mutateAsync({ blocked_mem: item.userId });
        if (data) {
          queryClient.invalidateQueries({ queryKey: ['Activity'] });
          queryClient.invalidateQueries({ queryKey: ['blockList'] });
        }
      } catch (error) {
        console.error('Decline Error:', error);
      }
    }, [declineMutation, queryClient, item.userId]);
  
    // Memoized button content
    const ActionButton = useMemo(() => {
      const isPending = blockedCheck ? unBlockedRequestMutation.isPending : declineMutation.isPending;
      const handlePress = () => {
        if (blockedCheck && setActionFeedback) {
          setActionFeedback('unblock');
        }
        if (blockedCheck) {
          unBlockeonPress();
        } else {
          handleDecline();
        }
      };
      const text = blockedCheck ? 'Unblock' : 'Ignore';
      const marginLeft = wp(blockedCheck ? '4' : '3');
  
      return (
        <AnimatedButton onPress={handlePress} disabled={isPending}>
          {isPending ? (
            <ActivityIndicator size="large" color="#fff" />
          ) : (
            <>
              <View style={{ marginLeft }}>
                <Iconblock name="block" size={20} color="#fff" />
              </View>
              <Text style={styles.textColor}>{text}</Text>
            </>
          )}
        </AnimatedButton>
      );
    }, [blockedCheck, unBlockedRequestMutation.isPending, declineMutation.isPending, unBlockeonPress, handleDecline, setActionFeedback]);
  
    return (
      <LinearGradient colors={['#E08C3F', '#D82F8A']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.gradient}>
        <View style={[styles.iconRow, { justifyContent: 'center' }]}>{ActionButton}</View>
      </LinearGradient>
    );
  };
  

const styles = StyleSheet.create({
    gradient: {
        height: hp('8.5%'),
        marginTop: hp('1'),
    },
    iconRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginHorizontal: wp('5'),
        marginTop: hp('1'),
        marginBottom: hp('0.5'),
    },
    textColor: {
        color: '#fff',
        fontSize: wp('3.5'),
        marginTop: hp('0.8'),
    },
});

export default BlockedActionButtons;
