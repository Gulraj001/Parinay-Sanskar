import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import BackgroundComponent from '../../../components/BackgroundComponent';
import Container from '../../../components/Container';
import PlanCard from '../../../components/PlanCard';
import createStyles from './styles';
import BaseText from '../../../components/BaseText';
import { useThemeContext } from '../../../context/ThemeContext';
import { useActivePlanQuery } from '../../../request/razorpayApi';
import { useIsFocused } from '@react-navigation/native';
import { useQueryClient } from '@tanstack/react-query';
import LoadingSpinner from '../../../components/LoadingSpinner';
import CustomButton from '../../../components/CustomButton';
import CustomFlatList from '../../../components/CustomFlatList';

const PlanScreen: React.FC = ({ navigation }: any) => {
  const isFocused = useIsFocused();
  const queryClient = useQueryClient();


  const { data: currentPlanData, isLoading: isLoading } = useActivePlanQuery();

  console.log('currentPlanData ===>>>', currentPlanData);
  
 
  const styles = createStyles();


  const [activePlan, setActivePlan] = useState({
    title: 'VIP Membership',
    price: '₹625',
    duration: '90 Days',
    services: ['40 Contacts View', 'Advanced Search', 'Priority Support'],
  });

  const [plans, setPlans] = useState([
    {
      title: 'Luxe Membership',
      price: '₹399',
      duration: '30 Days',
      services: ['20 Contacts View', 'Basic Search'],
    },
    {
      title: 'VIP Membership',
      price: '₹625',
      duration: '90 Days',
      services: ['40 Contacts View', 'Advanced Search', 'Priority Support'],
    },
    {
      title: 'Signature Membership',
      price: '₹999',
      duration: '180 Days',
      services: ['Unlimited Contacts View', 'Advanced Search', 'Profile Highlight'],
    },
  ]);

  const handleUpgrade = (plan: any) => {
    setActivePlan(plan);
  };

  const { theme, currentThemeApplied } = useThemeContext()


  useEffect(() => {
    queryClient.invalidateQueries({ queryKey: ['myActivePlan'] });
  }, [isFocused])

  return (
    <BackgroundComponent
      GoBacktitle="Plans & Services"
      headerShow={false}
      onPressBack={() => {
        navigation.goBack();
        navigation.openDrawer();
      }}
      contentStyles={styles.customContent}
    >
      {isLoading  ? (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <LoadingSpinner />
        </View>
      ) : (
        <Container style={{ marginHorizontal: 0, flex: 1, gap:15 }}>
          <BaseText color={currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text} style={styles.activePlanTitle} text={"Active Plan"} />
          <CustomFlatList
            showsVerticalScrollIndicator={false}
            data={currentPlanData}
            keyExtractor={(item) => item.title}
            renderItem={({ item }) => (
              <PlanCard
                ErrorMessage={item?.message}
                checkPlan={item?.message == "No active subscription found"}
                title={`${item?.type} Membership`}
                price={`${item.price} Rs`}
                duration={`${item?.duration} Days`}
                enddate={item?.endDate}
                services={item?.description}
                onUpgrade={() => { }}
                active={true}
              />
            )}
            contentContainerStyle={styles.plansList}
            ListEmptyComponent={() => (
              <PlanCard
                ErrorMessage={"No active subscription found"}
                checkPlan={true}
                active={true}
              />
            )}
          />

          <CustomButton
            colors={['#E08C3F', '#D82F8A']}
            onPress={() => {
              navigation.navigate('Subscribe', {
                screen: 'SubscribeScreen',
              });
            }}
            title={'Upgrade'} disabled={false}
          />
        </Container>
      )}
    </BackgroundComponent>
  );
};

export default PlanScreen;
