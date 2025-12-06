import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

interface DropdownProps {
    label: string;
    value: string | null;
    onSelect: (value: string) => void;
    options: string[];
}

const Dropdown: React.FC<DropdownProps> = ({ label, value, onSelect, options }) => {
    const [showOptions, setShowOptions] = useState(false);

    const toggleOptions = () => {
        setShowOptions(!showOptions);
    };

    const handleSelect = (selectedValue: string) => {
        onSelect(selectedValue);
        toggleOptions();
    };

    return (
        <View style={styles.inputContainer}>
            <Text style={{ color: "#000" }}>{label}</Text>
            <TouchableOpacity style={styles.input} onPress={toggleOptions}>
                <Text style={{ color: "#000" }}>{value || '- Select -'}</Text>
            </TouchableOpacity>
            {showOptions && (
                <View style={styles.optionsContainer}>
                    {options.map((option, index) => (
                        <TouchableOpacity
                            key={index}
                            style={styles.optionItem}
                            onPress={() => handleSelect(option)}
                        >
                            <Text style={{ color: "#000" }}>{option}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            )}
        </View>
    );
};

const HeightRangeInput: React.FC = () => {
    const [minHeight, setMinHeight] = useState<string | null>(null);
    const [maxHeight, setMaxHeight] = useState<string | null>(null);
    const [minHeightOptions, setMinHeightOptions] = useState<string[]>([]);
    const [maxHeightOptions, setMaxHeightOptions] = useState<string[]>([]);

    // Generating minimum height options starting from 5'5" up to 7'0"
    const generateMinHeightOptions = () => {
        const options = [];
        for (let feet = 4; feet <= 7; feet++) {
            for (let inches = 0; inches <= 11; inches++) {
                options.push(`${feet}'${inches}"`);
            }
        }
        return options;
    };

    // Generating maximum height options up to 5'4"
    const generateMaxHeightOptions = () => {
        const options = [];
        for (let feet = 5; feet <= 7; feet++) {
            for (let inches = 0; inches <= 11; inches++) {
                options.push(`${feet}'${inches}"`);
            }
        }
        return options;
    };

    // Set minimum height options when component mounts
    useEffect(() => {
        setMinHeightOptions(generateMinHeightOptions());
        setMaxHeightOptions(generateMaxHeightOptions());
    }, []);

    return (
        <React.Fragment>
            <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: hp("2") }}>
                <Dropdown
                    label="Min Height"
                    value={minHeight}
                    onSelect={setMinHeight}
                    options={minHeightOptions}
                />
                <Dropdown
                    label="Max Height"
                    value={maxHeight}
                    onSelect={setMaxHeight}
                    options={maxHeightOptions}
                />
            </View>
        </React.Fragment>
    );
};

const styles = StyleSheet.create({
    inputContainer: {
        marginTop: hp(1)
    },
    input: {
        borderBottomWidth: 1,
        borderBottomColor: '#000',
        padding: hp("2"),
        width:wp("40")
    },
    optionsContainer: {
        borderBottomColor: '#000',
        marginTop: 5,
    },
    optionItem: {
        padding: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#000',
    },
});

export default HeightRangeInput;
