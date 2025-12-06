import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, FlatList } from 'react-native';
import BackgroundComponent from '../../../components/BackgroundComponent';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import Container from '../../../components/Container';
import ToggleButton from '../../../components/ToggleButton';
import CustomFlatList from '../../../components/CustomFlatList';

interface AppNotificationScreenProps {
    navigation: any; // Adjust type according to navigation prop type
}
interface NotificationData {
    title: any; // Adjust type according to NotificationData prop type
    subTitle: any;
    id:any
}
const DATA: NotificationData[] = [
    {
        id:1,
        title: 'Daily Recommendations',
        subTitle: "Daily notification for new recommendations based on your preferences"
    },
    {
        id:2,
        title: 'Just Joined',
        subTitle: "Daily notification for newly joined members who match your preferences"
    },
    {
        id:3,
        title: 'Pending Interests',
        subTitle: "weekly notification reminding you to respond to your pending interests Expiring Interests"
    },
    {
        id:4,
        title: 'Expiring Interests',
        subTitle: "Weekly notification about interests which will be expiring within 7 days"
    },
    
];

const Item: React.FC<NotificationData> = ({ title, subTitle }) => (
    <View style={{ flexDirection: "row", justifyContent: 'space-between', alignItems: 'center', marginBottom: 25, borderBottomColor: 'aliceblue', borderBottomWidth: 1 }}>
        <View style={{ width: wp('70%'), paddingBottom: 25 }}>
            <Text style={{ color: "#fff", marginBottom: 10, fontWeight: '600', fontSize: 18 }}>{title}</Text>
            <Text style={{ color: "#fff", fontSize: 16 }}>{subTitle}</Text>
        </View>
        <View>
            <ToggleButton />
        </View>
    </View>
);

const AppNotificationScreen: React.FC<AppNotificationScreenProps> = ({ navigation }) => {

    return (
        <BackgroundComponent GoBacktitle="App Notification" headerShow={false} contentStyles={styles.customContent}>

            <Container style={{marginBottom:hp('8')}}>

                <CustomFlatList
                    data={DATA}
                    renderItem={({ item }) => <Item title={item.title} subTitle={item.subTitle} id={undefined} />}
                    keyExtractor={(_, index) => index.toString()}
                />
            </Container>
        </BackgroundComponent>
    );
};

const styles = StyleSheet.create({
    customContent: {
        paddingTop: hp('5%'),
    },
});

export default AppNotificationScreen;
