import React, { useCallback } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import MyIcon from '../../../components/MyIcon';
import { useQueryClient } from '@tanstack/react-query';
import Icon from 'react-native-vector-icons/AntDesign';
import AnimatedButton from '../../../components/AnimatedButton';


// Define the types for the props
interface AcceptedActionButtonsProps {
    item: any;
    navigation: any;
    declineMutation: any;
    declineInterestRequestMutation: any;
    AcceptCancelRequestMutation: any;
    queryClient: any;
    userInformation: any;
    handleContactPress?: any
    usecontactViewIdProfileMutation?: any
    setActionFeedback?: (type: 'decline' | null) => void;
}

const AcceptedActionButtons: React.FC<AcceptedActionButtonsProps> = ({
    item,
    navigation,
    declineMutation,
    declineInterestRequestMutation,
    AcceptCancelRequestMutation,
    userInformation,
    handleContactPress,
    usecontactViewIdProfileMutation,
    setActionFeedback
}) => {

    const queryClient = useQueryClient();

    // Function to handle the "Chat" button press
    const handleChatPress = () => {
        navigation.navigate('Message', {
            screen: 'MessageScreen',
            params: { Chatuser: item, activeScreen: 'AcceptedScreen' }
        });
    };

    // Function to handle the "Contact" button press

    // Function to handle the "Decline Interest" button press
    const handleDeclineInterestPress = useCallback(async () => {
        try {
            // Show animation
            if (setActionFeedback) {
                setActionFeedback('decline');
            }

            // Decline interest request mutation
            const declineResponse = await declineInterestRequestMutation.mutateAsync({
                declined_mem: item.userId,
            });

            if (declineResponse) {
                // Accept cancel request mutation
                const acceptResponse = await AcceptCancelRequestMutation.mutateAsync({
                    accepted_mem: item.userId,
                });

                if (acceptResponse) {
                    // Invalidate queries after successful mutations
                    queryClient.invalidateQueries({ queryKey: ['Activity'] });
                    queryClient.invalidateQueries({ queryKey: ['accepteListData'] });
                    queryClient.invalidateQueries({ queryKey: ['declineList'] });
                    queryClient.invalidateQueries({ queryKey: ['theyDeclineList'] });
                }
            }
        } catch (error) {
            console.error('Error handling decline interest press:', error);
        }
    }, [item.userId, declineInterestRequestMutation, AcceptCancelRequestMutation, queryClient, setActionFeedback]);


    return (
        <LinearGradient
            colors={['#E08C3F', '#D82F8A']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.gradient}
        >
            <View style={styles.iconRow}>
                {/* Chat Button */}
                <TouchableOpacity onPress={handleChatPress}>
                    <View style={{ marginLeft: wp('2') }}>
                        <Icon
                            name="message1"
                            size={20}
                            color="#fff"
                        />
                    </View>
                    <Text style={styles.textColor}>Chat</Text>
                </TouchableOpacity>

                {/* Contact Button */}

                <TouchableOpacity>
                    {usecontactViewIdProfileMutation?.isPending ? (
                        <ActivityIndicator
                            size="large"
                            color="#fff"
                        />
                    ) : (
                        <TouchableOpacity
                            onPress={handleContactPress}>
                            <View style={{ marginLeft: wp('4') }}>
                                <MyIcon
                                    name="call"
                                    size={20}
                                    color="#fff"
                                />
                            </View>
                            <Text style={styles.textColor}>
                                Contact
                            </Text>
                        </TouchableOpacity>
                    )}
                </TouchableOpacity>

                {/* Decline Interest Button */}
                <AnimatedButton onPress={handleDeclineInterestPress}>
                    {declineInterestRequestMutation.isPending ? (
                        <ActivityIndicator size="large" color="#fff" />
                    ) : (
                        <>
                            <View style={{ marginLeft: wp('10') }}>
                                <MyIcon name="close" size={20} color="#fff" />
                            </View>
                            <Text style={styles.textColor}>Decline Interest</Text>
                        </>
                    )}
                </AnimatedButton>
            </View>
        </LinearGradient>
    );
};

const styles = StyleSheet.create({
    gradient: {
        height: hp('8.5%'),
        marginTop: hp('1.5'),
        paddingHorizontal: wp('3'),
        paddingVertical: hp('1'),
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

export default AcceptedActionButtons;
