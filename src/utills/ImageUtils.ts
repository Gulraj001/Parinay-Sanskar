import { Platform } from 'react-native';

export class ImageUtils {
  static Img = {
    WELCOME: require('../assets/welcome.png'),
    BACKGROUNDIMG: require('../assets/backgroundimg.png'),
    HANDBANDHAN: require('../assets/handbandhan.png'),
    MYPLANS: require('../assets/check-list.png'),
    HOMEICON: require('../assets/bottomIcon/home.png'),
    SPEECHBUBBLEICON: require('../assets/bottomIcon/speech-bubble.png'),
    MATCHICON: require('../assets/bottomIcon/MachIcon.png'),
    MEMBERSHIPICON1: require('../assets/bottomIcon/lovemail.png'),
    SEARCHICON: require('../assets/bottomIcon/search.png'),
    DEFAUT_PROFILE_WOMAN: require('../assets/ProfileIcon/woman.png'),

    DEFAUT_PROFILE_BOY: require('../assets/ProfileIcon/boy.png'),



    TICK: require('../assets/tick.png'),
    DOUBLE_TICK: require('../assets/doubleTick.png'),
    BLUE_TICK: require('../assets/bluetick.png'),
    RATEUS: require('../assets/rateus.png'),
    INFORMATION: require('../assets/information.png'),
    SORTBY: require('../assets/sortby.png'),
    // SUCCESSSTORY: require('../assets/success Stories.jpg'),
    

    SUCCESSSTORY3: require('../assets/success_stories/3.jpeg'),
    SUCCESSSTORY7: require('../assets/success_stories/7.jpeg'),


    NO_NOTIFICATION: require('../assets/Notfound/no-noti.png'),
    NO_PHONEBOOK: require('../assets/phonebook.png'),

    BLOCK: require('../assets/Block.png'),
    ASTROLOGYICON: require('../assets/astro.png'),
    CUSTOMERERGAGEMENT: require('../assets/customer-engagement.png'),
    WEDDING_PLANNINGICON: require('../assets/wedding-planning.png'),

    FAGUSERICON: require('../assets/faq/user.png'),
    FAGSERCHICON: require('../assets/faq/search.png'),
    FAGMEMBERSHIPICON: require('../assets/faq/membership.png'),
    FAGCHATICON: require('../assets/faq/chat.png'),
    FAGALERTICON: require('../assets/faq/alert.png'),
    FAGCOGWHEELICON: require('../assets/faq/cogwheel.png'),
    FAGCOMMENTSICON: require('../assets/faq/comments.png'),

    REPORTCHECKED: require('../assets/Reportchecked.png'),
    UPLOADIMG: require('../assets/UploadImg.png'),
    SEARCHICONDR: require('../assets/search1.png'),

    NETWORK: require('../assets/network.png'),
    NOTFOUND: require('../assets/network.png'),


    SEARCH_ENGINE_ICON: require('../assets/Notfound/search-engine.png'),
    RECEVIE_MAILICON: require('../assets/Notfound/receive-mail.png'),

    LETTERICON: require('../assets/Notfound/letter.png'),

    CHATLISTNOT: require('../assets/Notfound/chatlistNot.png'),
    CHATLISTNOT1: require('../assets/Notfound/communication.png'),



    DECLINENOT: require('../assets/Notfound/declinedNot.png'),
    ACCEPTNOTICON: require('../assets/Notfound/acceptNot.png'),

    USERBLCOKEDICON: require('../assets/Notfound/acceptNot.png'),
    SHORTLISTICON: require('../assets/Notfound/shortlistedIcon.jpeg'),

    BLOCKEDUSERICON: require('../assets/Notfound/blockedIcon.png'),
    VISITORSSNOTICON: require('../assets/Notfound/visitors.png'),

    YOUTUBEICON: require('../assets/youtube.png'),
    INSTAGRAMICON: require('../assets/instagram.png'),
    FACKBOOKICON: require('../assets/facebook.png'),
    TELEGRAMICON: require('../assets/telegram.png'),
    WHATSAPPCON: require('../assets/whatsapp.png'),






    SNAPCHATICON: require('../assets/snapchat.png'),

    DOWNLOADPDFICON: require('../assets/download-pdf.png'),

    THEMEICON: require('../assets/theme.png'),

    REFEREARNICON: require('../assets/referearn.png'),

    COUPONADDICON: require('../assets/couponsAdd.png'),

    SERCH_PAID: require('../assets/searchPaid.png'),

    SEND_ICON: require('../assets/sendIcon.png'),

    REFERRAL_PROGRAM: require('../assets/referral-program.png'),
   

  };

  static dynamicStyles() { }

  static isIos() {
    return Platform.OS === 'ios';
  }
}
