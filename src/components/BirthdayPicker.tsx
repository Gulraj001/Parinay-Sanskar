import React, { useRef, useState } from 'react';
import { View, Button, Text, Platform, TouchableWithoutFeedback } from 'react-native';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useUserDataFetch } from '../request/useRegister';

interface BirthdayPickerProps {
    selectedDate: Date | null;
    onDateChange: (date: Date) => void;
    birthdaytext: any
    style?: any
    mode?: any
    selectedPickerDate?: any
}

const BirthdayPicker: React.FC<BirthdayPickerProps> = ({ onDateChange, birthdaytext, style, mode, selectedPickerDate }) => {
    const [isDatePickerVisible, setDatePickerVisibility] = useState(false);

    const showDatePicker = () => {
        setDatePickerVisibility(true);
    };

    const hideDatePicker = () => {
        setDatePickerVisibility(false);
    };

    const handleConfirm = (date: Date) => {
        onDateChange(date);
        hideDatePicker();
    };

  const { data: userInformation } = useUserDataFetch();

    const maxDate = new Date();
    if (userInformation?.gender === "Male") {
        maxDate.setFullYear(maxDate.getFullYear() - 21); 
    } else if (userInformation?.gender === "Female") {
        maxDate.setFullYear(maxDate.getFullYear() - 18);
    }


    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <TouchableWithoutFeedback onPress={showDatePicker}>
                <View style={[style]}>
                    <Text style={{ top: hp("2.5"), color: selectedPickerDate ? '#000' : '#000', }}>{birthdaytext}</Text>
                </View>
            </TouchableWithoutFeedback>
            <DateTimePickerModal 
                date={new Date(1960, 0, 1)}
                isVisible={isDatePickerVisible}
                mode={mode}
                maximumDate={maxDate}
                onConfirm={handleConfirm}
                onCancel={hideDatePicker}
            />
        </View>
    );
};

export default BirthdayPicker;
