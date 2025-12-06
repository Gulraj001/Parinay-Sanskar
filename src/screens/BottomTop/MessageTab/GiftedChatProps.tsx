import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { Avatar, Composer, Day, IMessage, InputToolbar, SendProps } from "react-native-gifted-chat";
import {
    widthPercentageToDP as wp,
    heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import MyIcon from "../../../components/MyIcon";
import { useThemeContext } from "../../../context/ThemeContext";
const { theme, currentThemeApplied } = useThemeContext();


export const renderInputToolbar = (props: any) => {
    return (
      <InputToolbar
        {...props}
        containerStyle={styles.inputToolbar}
        renderComposer={() => (
          <TextInput
            placeholder="Type a message..."
            placeholderTextColor="#999"
            style={styles.textInput}
            multiline
            maxLength={100}
            onChangeText={(text) => props.onTextChanged(text)}
            value={props.text}
          />
        )}
      />
    );
  };
  


 export const renderSend = (props: SendProps<IMessage>) => {
    // List of forbidden textual numbers
    const forbiddenWords = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];

    // Function to check if the text contains any forbidden words or digits
    const containsForbiddenWordsOrDigits = (text: string): boolean => {
        const words = text.toLowerCase().split(' ');

        // Check for alphabetical numbers
        const containsForbiddenWords = words.some(word => forbiddenWords.includes(word));

        // Check for numerical digits
        const containsDigits = /\d/.test(text);

        // Return true if either forbidden words or digits are found
        return containsForbiddenWords || containsDigits;
    };

    return (
        <>
        <TouchableOpacity
            style={{ justifyContent: 'center', alignItems: 'center', height: '100%', marginRight: 10 }}
            onPress={() => {
                if (props.text && props.onSend) {
                    if (containsForbiddenWordsOrDigits(props.text.trim())) {
                        // Show an error if the text contains any forbidden words or digits
                        Alert.alert('Oops! It looks like your message includes numbers. Kindly remove them to proceed.');
                    } else {
                        // If validation passes, send the message
                        props.onSend({ text: props.text.trim() }, true);
                    }
                }
            }}
        >
            <MyIcon name="send" size={24} color="#000" />
        </TouchableOpacity>
        </>
    );
};


export const renderDay = (props: any) => {  
    return (
        <Day
            {...props}
            textStyle={{
                color: currentThemeApplied == "light" ? theme.colors.blackColor : theme.colors.text,
                fontSize: wp("3.5"),
            }}
        />
    );
};


export const renderAvatar = (props: any) => (
    <Avatar
        {...props}
        imageStyle={{
            left: { borderRadius: 15 }, // Style for the left side (receiver)
            right: { borderRadius: 15 }, // Style for the right side (sender)
        }}
    />
);


export const renderTime = (props: any) => {
    // Convert to local time (IST in this case)
    const messageText = props.currentMessage.text || "";

    // ✅ Only render time if message length is more than 4 characters
    if (messageText.length <= 4) {
      return null;
    }
    
    const messageTime = new Date(props.currentMessage.createdAt);

    return (
        <View style={styles.timeContainer}>
            <Text style={styles.timeText}>
                {messageTime.toLocaleTimeString('en-IN', {
                    hour: '2-digit',
                    minute: '2-digit',
                    timeZone: 'Asia/Kolkata', // Set to IST time zone
                })}
            </Text>
        </View>
    );
};





const styles = StyleSheet.create({
    container: {
        backgroundColor: 'red',
    },
    inputToolbarContainer: {
        // borderTopWidth: 0,
        backgroundColor: '#ffffff',
        // height: hp("8"),
        fontSize: wp("5"),
        // paddingTop:hp("10")
    },
    inputToolbarPrimary: {
        color: '#333',
    },
    messageImage: {
        borderRadius: 10,
        resizeMode: 'cover',
        marginBottom: hp('5'),
    },
    timeContainer: {
        margin: 5,
        alignItems: 'flex-end',
        color: '#000',
    },
    timeText: {
        fontSize: 12,
        color: '#000',
        fontWeight: "500"
    },

    inputToolbar: {
        backgroundColor: '#ffffff',
        fontSize: wp("5"),
        padding: 5,
      },
      textInput: {
        flex: 1,
        fontSize: 16,
        color: "#000",
        paddingHorizontal: 10,
        backgroundColor: '#ffffff',
      },
});