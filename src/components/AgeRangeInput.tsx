import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

interface AgeInputProps {
    label: string;
    value: string;
    onChangeText: (text: string) => void;
    placeholder:string,
    defaultValue?:any
}

interface AgeRangeInputProps {
    minAge: any;
    maxAge: any;
    onMinAgeChange: (text: any) => void;
    onMaxAgeChange: (text: any) => void;
    defaultValuemin:any
    defaultValuemax:any
}

const AgeInput: React.FC<AgeInputProps> = ({ label, value,placeholder, onChangeText,defaultValue }) => {
    return (
        <View style={styles.inputContainer}>
            <Text style={{ color: "#000"}}>{label}</Text>
            <TextInput
                style={styles.input}
                value={value}
                onChangeText={onChangeText}
                keyboardType="numeric"
                maxLength={2}
                placeholderTextColor={"#000"}
                placeholder={placeholder}
                defaultValue={defaultValue}
            />
        </View>
    );
};

const AgeRangeInput: React.FC<AgeRangeInputProps> = ({ minAge, maxAge, onMinAgeChange, onMaxAgeChange,defaultValuemin,defaultValuemax}) => {
    return (
        <React.Fragment>
            <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
                <AgeInput
                    label="Minimum Age"
                    value={minAge}
                    onChangeText={onMinAgeChange}
                    placeholder="18"
                    defaultValue={defaultValuemin}
                />
                <AgeInput
                    label="Minimum Age"
                    value={maxAge}
                    onChangeText={onMaxAgeChange}
                    placeholder="33"
                    defaultValue={defaultValuemax}
                />
            </View>
        </React.Fragment>
    );
};

const styles = StyleSheet.create({
    inputContainer: {
 
    },
    input: {
        borderBottomWidth: 1,
        padding: 10,
        color: "#000",
        width: wp("40"),
        marginBottom:hp("1")

    },
});

export default AgeRangeInput;
