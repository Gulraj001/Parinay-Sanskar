import React, { useCallback, useEffect, useState } from 'react';
import {
  Text,
  StyleSheet,
  View,
  TouchableOpacity,
  ScrollView,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import BackgroundComponent from '../../../components/BackgroundComponent';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import Checkbox from '../../../components/Checkbox';
import CustomButton from '../../../components/CustomButton';
import Container from '../../../components/Container';
import {
  useMultiSelect,
} from '../../../components/MultiSelectExample';
import { APIURL } from '../../../environment/apiConfig';
import { AsyncStorageService } from '../../../utills/asyncstorage';
import { useCustomNavigation } from '../../../components/useCustomNavigation';
import CustomModal from '../../../components/CustomModal';
import { useFetchUserSubscriptionStatus } from '../../../request/razorpayApi';
import MyIcon from '../../../components/MyIcon';
import BaseText from '../../../components/BaseText';
import { useSubscriptionServiceQuery } from '../../../request/referearn';
import LoadingSpinner from '../../../components/LoadingSpinner';
import { useSearchContext } from '../../../hooks/useSearchCriteria';
import { useSortUsers } from '../../../request/sortUserService';
import CustomFlatList from '../../../components/CustomFlatList';
import { useFocusEffect } from '@react-navigation/native';
import { range } from 'lodash';

const IncomeData: string[] = ['High to low', 'Low to High']; // Sample array list data
const HeightMix: string[] = ['Max to Min', 'Min to Max']; // Sample array list data
const Agedata: string[] = ['High to low', 'Low to High']; // Sample array list data

const SortByScreen: React.FC = ({ route }) => {
  const {  } = route.params || [];
  const { data: subscriptionStatus, isLoading: isDataLoading, refetch: refetchSubscriptionStatus } = useFetchUserSubscriptionStatus();

  const [output, setOutput] = useState<string>('');
  const navigation = useCustomNavigation();

  const handlePress = (type: string) => {
    setOutput(type);
  };

  const [selectedIndex, setSelectedIndex] = React.useState<number | null>(null);
  const {sortUser} = useSortUsers()
  const [isApplying, setIsApplying] = useState(false);
  const handleCheckboxChange = (index: number, label: string) => {
    setSelectedIndex(index);
  };


  const { Filterdata,setFilterdata, setSortByCriteria } = useSearchContext();

  const userIdsSortBy = Filterdata?.map(
    (item: { userId: { toString: () => any } }) => item.userId.toString().trim()
  );

  

  const [incomeData, setIncomeData] = useState<string>();


  const {
    data: subscriptionServiceData,
    isError,
    error,
    refetch: refetchSubscriptionService
  } = useSubscriptionServiceQuery();


  useFocusEffect(
      useCallback(() => {
        refetchSubscriptionService();  // 🔁 Real-time refetch
        refetchSubscriptionStatus();   // 🔁 Real-time refetch
      }, [])
    );
    
    useEffect(() => {
      console.log('🔁 sortby screen subscriptionServiceData:', subscriptionServiceData);
      console.log('🔁 sortby screen subscriptionStatus:', subscriptionStatus);
    }, [subscriptionServiceData, subscriptionStatus]);



  const advancedSortingrData = subscriptionServiceData?.["Sorting"];


  const sortingSubscriptionStatus = advancedSortingrData == false ? "false" : subscriptionStatus




  const [isModalVisible, setModalVisible] = useState(false);

  const toggleModal = () => setModalVisible(!isModalVisible);

  const handleCancel = () => toggleModal();

  const handleApply = async()=>{
    try {
      setIsApplying(true);
      
      const sortByType = output.toLowerCase(); // "income", "age", "height"
      
      console.log('sortByType ======>>>',sortByType );
      
      const result = await sortUser.mutateAsync({
        sortBy: sortByType,
        range: incomeData || '',
      });

      

      console.log('result sort api:::::', result)
      if (result.length > 0) {
        setFilterdata(result);
        setSortByCriteria({
  sortBy: sortByType,
  range: incomeData || '',
});
        navigation.navigate('Home', {
          screen: 'HomeScreen',
          params: { 
            // navigateFrom: "SortByScreen",
            sortByCriteria:{
              sortBy: sortByType,
              range: incomeData || '',
            } 
          },
        });
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsApplying(false);
    }
  }
  
  
  return (
    <BackgroundComponent
      headerShow={false}
      GoBacktitle="Sort By"
      contentStyles={styles.customContent}
      onPressBack={() => {
        navigation.goBack();
      }}>

      <CustomModal
        onBackButtonPress={() => setModalVisible(!isModalVisible)}
        cancelokCheck
        isVisible={isModalVisible}
        onCancelPress={handleCancel}
        onOkPress={() => { }}
        modalStyle={{ height: hp('28'), borderRadius: wp('5'), justifyContent: 'center', alignItems: 'center', marginTop: hp("25") }}
      >
        <View style={{ justifyContent: 'center', alignItems: 'center' }}>
          <BaseText text='Get Premium' style={{ fontSize: wp("6"), fontWeight: "600" }} color='#000' />
          <BaseText text={`It seems like you're not subscribed. Please upgrade to access these features.`} style={styles.deductText} color='#000' />
          <CustomButton gradient={{ width: wp("40"), height: hp('5') }}
            colors={['#E08C3F', '#D82F8A']}
            onPress={() => {
              setModalVisible(false);
              navigation.navigate('Subscribe', {
                screen: 'SubscribeScreen',
              });
            }}
            title={'Upgrade'}
            disabled={false}
            buttonTextStyle={{ fontSize: wp("4") }}
          />
        </View>
      </CustomModal>

      <>
        {isDataLoading ? <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <LoadingSpinner />
        </View> : <>
          <View
            style={[
              {
                flexDirection: 'row',
                flex: 1,
              },
            ]}>
            <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
              <TouchableOpacity
                activeOpacity={0.8}
                style={[
                  styles.touchableOpacity,
                  {
                    backgroundColor: output === 'Income' ? '#fff' : '#e6e6e6',
                  },
                ]}
                onPress={() => {
                  if (sortingSubscriptionStatus == true) {
                    handlePress('Income')
                  } else {
                    setModalVisible(true);
                  }
                }}>
                <Text style={[styles.text]}>Income</Text>
                {sortingSubscriptionStatus == true ?
                  null : <View style={styles.activefilerStyle}>
                    <MyIcon name='lock-closed-sharp' color='#e64272' size={20} />
                  </View>}
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.8}
                style={[
                  styles.touchableOpacity,
                  {
                    backgroundColor:
                      output === 'Height Min' ? '#fff' : '#e6e6e6',
                  },
                ]}
                onPress={() => {
                  if (sortingSubscriptionStatus == true) {
                    handlePress('Height')
                  } else {
                    setModalVisible(true);
                  }
                }}>
                <Text style={[styles.text]}>Height</Text>
                {sortingSubscriptionStatus == true ?
                  null : <View style={styles.activefilerStyle}>
                    <MyIcon name='lock-closed-sharp' color='#e64272' size={20} />
                  </View>}
              </TouchableOpacity>
              <TouchableOpacity
                activeOpacity={0.8}
                style={[
                  styles.touchableOpacity,
                  {
                    backgroundColor: output === 'Age' ? '#fff' : '#e6e6e6',
                  },
                ]}
                onPress={() => {
                  if (sortingSubscriptionStatus == true) {
                    handlePress('Age')
                  } else {
                    setModalVisible(true);
                  }
                }}>
                <Text style={[styles.text]}>Age</Text>
                {sortingSubscriptionStatus == true ?
                  null : <View style={styles.activefilerStyle}>
                    <MyIcon name='lock-closed-sharp' color='#e64272' size={20} />
                  </View>}
              </TouchableOpacity>
            </ScrollView>

            <View style={{ flex: 1.5, backgroundColor: '#fff' }}>
              {(() => {
                switch (output) {
                  case 'Age':
                    return (
                      <View
                        style={{
                          marginHorizontal: wp('5'),
                          marginVertical: hp('3'),
                        }}>
                        <CustomFlatList
                          data={Agedata}
                          renderItem={({ item, index }) => (
                            <Checkbox
                              label={item}
                              checked={index === selectedIndex}
                              onChange={() => {
                                handleCheckboxChange(index, item);
                                setIncomeData(item);
                                // console.log(item, "item");

                              }}
                            />
                          )}
                          keyExtractor={(item, index) => index.toString()}
                        />
                      </View>
                    );
                  case 'Height':
                    return (
                      <View
                        style={{
                          marginHorizontal: wp('5'),
                          marginVertical: hp('3'),
                        }}>
                        <CustomFlatList
                          data={HeightMix}
                          renderItem={({ item, index }) => (
                            <Checkbox
                              label={item}
                              checked={index === selectedIndex}
                              onChange={() => {
                                handleCheckboxChange(index, item);
                                // console.log(item, "item");
                                const datatype = item == "Max to Min" ? "high to low" : "low to high"

                                console.log('datatype ====>>>>',datatype);
                                
                                setIncomeData(datatype);
                              }}
                            />
                          )}
                          keyExtractor={(item, index) => index.toString()}
                        />
                      </View>
                    );

                  case 'Income':
                    return (
                      <View
                        style={{
                          marginHorizontal: wp('5'),
                          marginVertical: hp('3'),
                        }}>
                        <CustomFlatList
                          data={IncomeData}
                          renderItem={({ item, index }) => (
                            <Checkbox
                              label={item}
                              checked={index === selectedIndex}
                              onChange={() => {
                                handleCheckboxChange(index, item);
                                setIncomeData(item);
                              }}
                            />
                          )}
                          keyExtractor={(item, index) => index.toString()}
                        />
                      </View>
                    );

                  default:
                    return null;
                }
              })()}
            </View>
          </View>
          <Container style={{ paddingVertical: hp("2"), paddingBottom: hp("3") }}>
            <CustomButton
              colors={['#E08C3F', '#D82F8A']}
              onPress={handleApply}
              title={
                isApplying ? (
                  <ActivityIndicator size="large" color="#fff" />
                ) : (
                  'APPLY'
                )
              }
              disabled={isApplying}
            />
          </Container>
        </>}

      </>
    </BackgroundComponent>
  );
};

const styles = StyleSheet.create({
  customContent: {
    paddingTop: hp('0%'),
    flex: 1,
    backgroundColor: '#e6e6e6'
  },

  touchableOpacity: {
    borderBottomWidth: 1,
    flexDirection: "row",
    paddingLeft: wp("3"),
  },

  text: {
    color: '#000',
    marginVertical: 20,
    fontSize: wp('4.5'),
    width: wp('28'),
    textAlign: 'left',
  },

  activefilerStyle: {
    flex: 1, alignItems: "flex-end",
    justifyContent: "center",
    right: wp("1")
  },

  // Contact
  deductText: {
    color: '#000',
    fontSize: wp('4%'),
    textAlign: 'center',
    marginTop: hp('3'),
    marginBottom: hp('3'),
  },
  viewText: {
    color: 'red',
    fontSize: wp('5%'),
    fontWeight: '700',
    textDecorationLine: 'underline',
    marginTop: hp('3%'),
    textAlign: 'center',
  },
});

export default SortByScreen;
