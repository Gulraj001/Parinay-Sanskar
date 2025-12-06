import React, { useEffect, useState } from 'react';
import {
  FlatList,
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from 'react-native';
import MyIcon from './MyIcon';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import BottomModal from './BottomModal';
import { ImageUtils } from '../utills/ImageUtils';
import { responsiveFontSize } from 'react-native-responsive-dimensions';
import CustomFlatList from './CustomFlatList';

interface Item {
  id: number;
  title: string;
  url: string;
  question: any[];
}

const FAQComponents: React.FC = () => {

  const data: Item[] = [
    {
      id: 1,
      title: 'GETTING STARTED AND LOGIN',
      url: ImageUtils.Img.FAGUSERICON,
      question: [
        {
          id: '1',
          title: 'GETTING STARTED AND LOGIN',
          Q1: 'How can I register on Parinay Sanskar?',
          Ans: "To register, click on the 'Sign Up' button on the homepage and provide the required information.",
        },
        {
          id: '2',
          Q1: 'I forgot my password. How can I reset and log in?',
          Ans: "Click on 'Forgot password' -> enter registered phone number to receive an OTP -> enter the OTP, then create a new password and confirm it. You can then successfully reset your password.",
        },
        {
          id: '3',
          Q1: 'How can I log in to Parinay Sanskar?',
          Ans: "Open the Parinay Sanskar app, enter your registered phone number and password, then click on 'Login'.",
        },
        {
          id: '4',
          Q1: 'How can I log out?',
          Ans: "To log out, click on the three horizontal lines at the top left corner of your home page, scroll down, then click 'Logout'.",
        },
        {
          id: '5',
          Q1: 'How can I change my password?',
          Ans: "Click on the three horizontal lines on the top left corner -> scroll down and click on 'Settings' -> click on 'Change Password' -> create a new password and confirm it.",
        },
        {
          id: '6',
          Q1: 'How can I change my phone number on my profile?',
          Ans: "Click on 'Edit Profile' -> click on the edit icon in the contact info section -> enter your new contact number and click on the 'Save' button.",
        },
      ],
    },
    {
      id: 2,
      title: 'SEARCH AND RECOMMENDATIONS',
      url: ImageUtils.Img.FAGSERCHICON,
      question: [
        {
          id: '1',
          Q1: 'How can I search for profiles of my choice?',
          Ans: "Click on the search icon on the dashboard, then enter the search criteria and click on the 'Search' button.",
        },
        {
          id: '2',
          Q1: 'Photographs and content added but not showing on the site?',
          Ans: 'Any content or photographs are verified by the QA team and only then made live. If the photo or content is inappropriate, it will be removed or modified.',
        },
        {
          id: '3',
          Q1: 'What can I search for on the site?',
          Ans: "You can search for photos, videos, and content in addition to other members' profiles using search filters such as age, height, religion, education, etc.",
        },
        {
          id: '4',
          Q1: 'How can I search using a User ID?',
          Ans: 'On the search page, enter the User ID in the search box and click on the search icon to find a specific profile.',
        },
      ],
    },
    {
      id: 3,
      title: 'MEMBERSHIP AND SERVICES',
      url: ImageUtils.Img.FAGMEMBERSHIPICON,
      question: [
        {
          id: '1',
          Q1: 'What are the benefits of upgrading to Paid membership?',
          Ans: 'By upgrading the profile to a Paid membership, you can (depending on the plan purchased):\n- View up to 3x more matches daily\n- Unlock access to advanced search\n- Get unlimited voice and video calling\n- Get direct contacts or instant view of phone/email address & spotlights.',
        },
        {
          id: '2',
          Q1: 'How can I upgrade to Paid membership?',
          Ans: "Click on the three horizontal lines on the top left corner -> scroll down and click on 'UPGRADE' or click on the subscribe icon present in the footer on the dashboard. Then, view the membership plans and benefits. You may choose from multiple methods for payment, with a safe and secure payment gateway for online transactions.",
        },
        {
          id: '3',
          Q1: 'How can I make payment online?',
          Ans: "Click on the three horizontal lines on the top left corner -> scroll down and click on 'UPGRADE' or click on the subscribe icon present in the footer on the dashboard. Then, view the membership plans and benefits. You may choose from multiple methods for payment, with a safe and secure payment gateway for online transactions.",
        },
        {
          id: '4',
          Q1: 'What are the offers or discounts available on my profile?',
          Ans: 'Our team reaches out to you through mailers and calls from time to time with the discounts and offers on your profile. To check the current discount/offers, check the upgrade section in your profile.',
        },
        {
          id: '5',
          Q1: 'Payment has been declined, however, money has been deducted. What should I do now?',
          Ans: "Please don't worry if your payment has been declined, however, money has been deducted while making an online payment. Kindly check with your bank if the amount deducted has not been credited back. If your bank confirms that the amount deducted has not been credited back, please mail your bank statement reflecting the payment deduction to us. Our finance team will check and take necessary action at their end.",
        },
      ],
    },

    {
      id: 4,
      title: 'INTRODUCING FREE CHAT ON PARINAY SANSKAR',
      url: ImageUtils.Img.FAGCOMMENTSICON,
      question: [
        {
          id: '1',
          Q1: 'Can a free member chat without making a payment?',
          Ans: 'Yes, chat is free for all users on Parinay Sanskar. You can chat with an unlimited number of profiles with no hidden charges or costs.',
        },
        {
          id: '2',
          Q1: "Can I chat without getting an 'Acceptance' from another person?",
          Ans: 'Yes, you can send a message to other users when sending an EOI. After that, you can send two more messages. After receiving an Acceptance, you can send unlimited messages to other profiles.',
        },
        {
          id: '3',
          Q1: 'Can I chat with declined members?',
          Ans: 'No, if the other user has declined your interest (EOI), you cannot chat with that user.',
        },
        {
          id: '4',
          Q1: 'Is there a limit on the number of profiles a free member can chat with?',
          Ans: 'No, you can chat with an unlimited number of profiles after receiving an Acceptance from other users.',
        },
        {
          id: '5',
          Q1: 'Can I send a message to profiles where I am filtered?',
          Ans: 'Yes, but the message along with interest will land in the Filtered Inbox.',
        },
      ],
    },
    {
      id: 5,
      title: 'PRIVACY AND SETTINGS',
      url: ImageUtils.Img.FAGCOGWHEELICON,
      question: [
        {
          id: '1',
          Q1: 'How can I delete my profile on Parinay Sanskar?',
          Ans: "Click on the three horizontal lines on the top left corner -> scroll down and click on 'Settings' -> click on 'Delete Account' -> provide a reason -> click on the 'Delete' button.",
        },
        {
          id: '2',
          Q1: 'How can I hide my profile?',
          Ans: "We understand you may want to pause your partner search while not deleting your profile. Use the 'Hide Profile' option. To unhide your profile, go to 'Settings' and select 'Unhide Profile'.",
        },
        {
          id: '3',
          Q1: 'Can I also set privacy settings on my profile?',
          Ans: "Yes, you can use the profile privacy options according to your needs. Go to the 'Settings' option and select the profile visibility option you want.",
        },
        {
          id: '4',
          Q1: 'Can I control who can visit my profile on the site?',
          Ans: "Yes, you can use the profile privacy options according to your needs. Go to 'Settings' and select the profile visibility option.",
        },
        {
          id: '5',
          Q1: 'How can I see the recent visitors of my profile?',
          Ans: "You can check who visited your profile in the last 7 days by clicking on the 'Visitors' option on your dashboard. This allows you to see the visitors who match your Desired Partner Preferences.",
        },
      ],
    },
    {
      id: 6,
      title: 'CONTACT AND RESPONSE',
      url: ImageUtils.Img.FAGCHATICON,
      question: [
        {
          id: '1',
          Q1: 'What is a direct contact?',
          Ans: 'Direct contacts are those contacts deducted when the member views the contact information of other profiles. The count is limited and varies according to the membership plan taken.',
        },
        {
          id: '2',
          Q1: 'Does a member’s last online status matter?',
          Ans: 'Yes. When sending interest to people you like, you should check their last online status. People who are recently online and more active are expected to respond quicker.',
        },
        {
          id: '3',
          Q1: 'Where and how can I set my Desired Partner Preference?',
          Ans: "Click on the three horizontal lines on the top left corner -> click on 'Partner Preferences' -> then fill in your desirable partner preferences.",
        },
        {
          id: '4',
          Q1: 'I am getting interests from irrelevant profiles. What can I do?',
          Ans: 'You can set ‘Filters’ based on your criteria so that only relevant people can contact you. People not meeting your criteria will be filtered out.',
        },
        {
          id: '5',
          Q1: 'Can I filter out or restrict certain people from contacting me?',
          Ans: "Yes, you can set ‘Filters’ on your criteria so that only relevant people can contact you. People not meeting your criteria will be filtered out. This option is available at the bottom of the 'My Desired Partner' page.",
        },
        {
          id: '6',
          Q1: 'What does accepting, declining, or canceling interest with a member mean?',
          Ans: "Accepting interest means you want to approach/proceed/communicate with the other member. Declining interest means you don't want further communication with the other member. Canceling interest means you've changed your mind post sending interest and do not wish to continue further communication with the member. Cancellation of interest can happen at any point in time.",
        },
      ],
    },
    {
      id: 7,
      title: 'FRAUD ALERT',
      url: ImageUtils.Img.FAGALERTICON,
      question: [
        {
          id: '1',
          Q1: 'How can I recognize and avoid fraud?',
          Ans: 'Parinay Sanskar verifies every user’s mobile number and ensures each user profile undergoes basic screening. While we do our best to identify and delete inappropriate profiles, some users may deliberately enter incorrect information or misrepresent themselves and get their profiles live on the site.',
        },
        {
          id: '2',
          Q1: 'I have reported a profile. What is the expected resolution time?',
          Ans: 'You will be notified about the action taken via email within 24 working hours.',
        },
        {
          id: '3',
          Q1: "What do you mean by 'Block/Ignore Profile'? When should I use this feature?",
          Ans: "You can choose to block a profile if you do not wish the profile holder to contact you. These profiles will be moved to your blocked members list. Go to the profile of the user you want to block and click on 'ignore'.",
        },
        {
          id: '4',
          Q1: 'Profile has been deleted due to Terms of Use violation. What does this mean?',
          Ans: 'Random checks are performed on profiles that seem to violate our terms of use. We seek documents from these profiles to verify their credentials. Any profile that fails to provide the relevant documents is deleted from the website.',
        },
        {
          id: '5',
          Q1: 'How do I report suspected or fraudulent profiles?',
          Ans: "Click on the three horizontal lines on the top left corner -> scroll down and click on 'Settings' -> click on 'Report a problem' -> drop a message or attachment and click on the 'Send' icon.",
        },
        {
          id: '6',
          Q1: 'Why has my profile been suspended?',
          Ans: 'Your profile has been suspended by our Quality & Assurance team during a random check, and an email has been sent to your registered email ID. Please share the required documents to make your profile live on the Parinay Sanskar platform.',
        },
      ],
    },
  ];

  const [deleteProfilemodalVisible, setdeleteProfilemodalVisible] =
    useState(false);
  const [Oueandans, setQueandAns] = useState<string[]>([]);


  const renderItem = ({ item }: { item: Item }) => (
    <View
      style={{
        marginVertical: wp('3'),
        marginHorizontal: wp('2.5'),
      }}>
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => {
          setdeleteProfilemodalVisible(true);
          setQueandAns(item.question);
          sethederTitle(item.title);
        }}
        style={{
          width: wp('45'),
          backgroundColor: '#e56567',
          paddingVertical: wp('5'),
          borderRadius: wp('2'),
          paddingHorizontal:wp("3"),
          height: hp('17'),
        }}>
        <View style={{ alignItems: 'center', marginBottom: hp('2') }}>
          <Image
            resizeMode="contain"
            source={item.url}
            style={styles.image}
          />
        </View>
        <Text
          style={{
            color: '#FFF',
            textAlign: 'center',
            fontSize: responsiveFontSize(1.5)
          }}>
          {item.title}
        </Text>
      </TouchableOpacity>
    </View>
  );

  const [expandedItems, setExpandedItems] = useState<{ [key: string]: boolean }>(
    {},
  );

  const toggleAnswer = (id: string) => {
    setExpandedItems(prevState => ({
      ...prevState,
      [id]: !prevState[id],
    }));
  };

  const [hederTitle, sethederTitle] = useState('');

  const renderItem1 = ({ item }: { item: any }) => {
    const isExpanded = expandedItems[item.id];
    const heightValue = new Animated.Value(isExpanded ? hp("40") : 0);

    const toggleHeight = () => {
      Animated.timing(heightValue, {
        toValue: isExpanded ? 0 : hp("0"),
        duration: 300,
        useNativeDriver: false,
      }).start();
    };

    if (expandedItems == undefined) {
      return toggleHeight();
    }
    return (
      <TouchableOpacity onPress={() => toggleAnswer(item.id)}>
        <View style={styles.questionContainer}>
          <Text style={styles.questionText}>
            {' '}
            Q{item.id} : {item.Q1}
          </Text>
        </View>
        <Animated.View style={[styles.answerContainer, { maxHeight: heightValue }]}>
          <Text style={styles.answerText}>Ans : {item.Ans}</Text>
        </Animated.View>
      </TouchableOpacity>
    );
  };

  const ListHeaderComponent = (item: any) => (
    <React.Fragment>
      <View style={{ alignItems: 'flex-end' }}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => {
            setdeleteProfilemodalVisible(false);
          }}>
          <MyIcon name="close-circle" size={30} color="#000" />
        </TouchableOpacity>
      </View>
      <View style={{ marginBottom: hp('5') }}>
        <Text
          style={{
            fontSize: 20,
            fontWeight: '500',
            color: '#000',
            textAlign: 'center',
          }}>
          {hederTitle}
        </Text>
      </View>
    </React.Fragment>
  );

  return (
    <View style={{ marginBottom: hp('8') }}>
      <BottomModal
        visible={deleteProfilemodalVisible}
        onClose={() => setdeleteProfilemodalVisible(false)}>
        <CustomFlatList
          data={Oueandans}
          renderItem={renderItem1}
          keyExtractor={(_, index) => index.toString()}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={ListHeaderComponent}
        />
      </BottomModal>
      <CustomFlatList
        showsVerticalScrollIndicator={false}
        data={data}
        renderItem={renderItem}
        keyExtractor={item => item.id.toString()}
        numColumns={2}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  image: {
    width: wp('15%'),
    height: hp('5%'),
  },
  questionContainer: {
    backgroundColor: '#e6e6e6',
    padding: 10,
  },
  questionText: {
    fontSize: responsiveFontSize(2),
    color: '#000',
  },
  answerContainer: {
    backgroundColor: '#f0f0f0',
    padding: hp("1.5"),
    overflow: 'hidden',
  },
  answerText: {
    fontSize: responsiveFontSize(2),
  },
  headingStyle: {
    fontSize: responsiveFontSize(2),
    color: '#000',
    textAlign: 'center',
  },
});

export default FAQComponents;
