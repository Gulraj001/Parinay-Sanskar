import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import Main from './Main';
import CustomDrawerContent from './CustomDrawer';

// Import all screens directly
import SettingsScreen from '../../screens/DrawerScreen/SettingTab/SettingsScreen';
import PhonebookScreen from '../../screens/DrawerScreen/PhonebookTab/PhonebookScreen';
import ProfileEditScreen from '../../screens/DrawerScreen/SettingTab/ProfileEditScreen';
import PartnerPreference from '../../screens/DrawerScreen/PartnerPreferenceTab/PartnerPreference';
import Faqscreen from '../../screens/DrawerScreen/SettingTab/Faqscreen';
import AppNotificationScreen from '../../screens/DrawerScreen/SettingTab/AppNotificationScreen';
import PricacySettings from '../../screens/DrawerScreen/SettingTab/PricacySettings';
import ChangePasswordScreen from '../../screens/DrawerScreen/SettingTab/ChangePasswordScreen';
import MyProfileScreen from '../../screens/DrawerScreen/SettingTab/MyProfileScreen';
import ReportScreen from '../../screens/DrawerScreen/SettingTab/ReportScreen';
import ShortlistScreen from '../../screens/DrawerScreen/ShortListTab/ShortlistScreen';
import HelpSupport from '../../screens/DrawerScreen/SettingTab/HelpSupport';
import AboutusScreen from '../../screens/DrawerScreen/SettingTab/AboutusScreen';
import StatusScreen from '../../screens/DrawerScreen/SuccessStoriesTab/StatusScreen';
import AstrologyScreen from '../../screens/DrawerScreen/AstrologyTab/AstrologyScreen';
import AstrologyScreen2 from '../../screens/DrawerScreen/AstrologyTab/AstrologyScreen2';
import AboutMeScreen from '../../screens/DrawerScreen/SettingTab/AboutMeScreen';
import PartnerPreferenceView from '../../screens/DrawerScreen/PartnerPreferenceTab/PartnerPreferenceView';
import SelectProfileScreen from '../../screens/DrawerScreen/SettingTab/SelectProfileScreen';
import CitieswithcountryScreen from '../../screens/DrawerScreen/SettingTab/CitieswithcountryScreen';
import RelationshipcounselorScreen from '../../screens/DrawerScreen/AstrologyTab/RelationshipcounselorScreen';
import WeddingplannerScreen from '../../screens/DrawerScreen/AstrologyTab/WeddingplannerScreen';
import ThemeScreen from '../../screens/DrawerScreen/ThemeTab/ThemeScreen';
import ReferEarnScreen from '../../screens/DrawerScreen/ReferEarn/ReferEarnScreen';
import PrivacyPolicyScreen from '../../screens/DrawerScreen/SettingTab/PrivacyPolicyScreen';
import TermsConditionsScreen from '../../screens/DrawerScreen/SettingTab/TermsConditionsScreen';
import BlocklistScreen from '../../screens/DrawerScreen/ShortListTab/BlocklistScreen';
import PlanScreen from '../../screens/DrawerScreen/Plan/PlanScreen';
import SubscribeScreen from '../../screens/BottomTop/SubscribeTab/SubscribeScreen';

const Drawer = createDrawerNavigator();

const screens = {
  SettingsScreen,
  PhonebookScreen,
  ProfileEditScreen,
  PartnerPreference,
  Faqscreen,
  AppNotificationScreen,
  PricacySettings,
  ChangePasswordScreen,
  MyProfileScreen,
  ReportScreen,
  ShortlistScreen,
  HelpSupport,
  AboutusScreen,
  StatusScreen,
  AstrologyScreen,
  AstrologyScreen2,
  AboutMeScreen,
  PartnerPreferenceView,
  SelectProfileScreen,
  CitieswithcountryScreen,
  RelationshipcounselorScreen,
  WeddingplannerScreen,
  ThemeScreen,
  ReferEarnScreen,
  PrivacyPolicyScreen,
  TermsConditionsScreen,
  BlocklistScreen,
  PlanScreen,
  SubscribeScreen
};

const DrawerNavigator: React.FC = () => (
  <Drawer.Navigator drawerContent={props => <CustomDrawerContent {...props} />}>
    <Drawer.Screen name="Main" component={Main} options={{ headerShown: false }} />
    {Object.entries(screens).map(([name, component]) => (
      <Drawer.Screen key={name} name={name} component={component} options={{ headerShown: false }} />
    ))}
  </Drawer.Navigator>
);

export default DrawerNavigator;
