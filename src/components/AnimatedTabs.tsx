import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import Animated, { useSharedValue, withTiming } from 'react-native-reanimated';
import { responsiveFontSize } from 'react-native-responsive-dimensions';

const { width } = Dimensions.get('window');

interface Tab {
    label: string;
    content: React.ReactNode;
}

interface AnimatedTabsProps {
    tabs: Tab[];
    activeTabIndex?: number; // Active tab index passed as a prop
    onTabChange?: (index: number) => void; // Callback function for when the active tab changes
}

const AnimatedTabs: React.FC<AnimatedTabsProps> = ({ tabs, activeTabIndex, onTabChange }) => {
    const [activeTab, setActiveTab] = React.useState(activeTabIndex);
    const tabIndicatorPosition = useSharedValue(0);

    useEffect(() => {
        setActiveTab(activeTabIndex); // Update local state if activeTabIndex prop changes
        tabIndicatorPosition.value = withTiming(activeTabIndex * (width / tabs.length), { duration: 300 });
    }, [activeTabIndex]);

    const handleTabPress = (index: number) => {
        setActiveTab(index);
        onTabChange(index); // Notify the parent about the change
        tabIndicatorPosition.value = withTiming(index * (width / tabs.length), { duration: 300 });
    };

    return (
        <View style={styles.container}>
            <View style={styles.tabContainer}>
                {tabs.map((tab, index) => (
                    <TouchableOpacity
                        key={index}
                        activeOpacity={0.8}
                        style={[
                            styles.tabButton,
                            activeTab === index && styles.activeTabButton,
                        ]}
                        onPress={() => handleTabPress(index)}
                    >
                        <Text style={activeTab === index ? styles.activeTabText : styles.inactiveTabText}>
                            {tab.label}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            {/* Tab content */}
            <View style={{ flex: 1 }}>
                {tabs[activeTab].content}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    tabContainer: {
        flexDirection: 'row',
        width: width,
        justifyContent: 'space-around',
    },
    tabButton: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#e64272',
        paddingVertical: 15,
        borderBottomWidth: 4,
        borderColor: '#fff',
    },
    activeTabButton: {
        borderBottomWidth: 4,
        borderColor: 'yellow',
    },
    activeTabText: {
        fontSize: responsiveFontSize(2),
        textTransform: 'none',
        color: "#fff",
    },
    inactiveTabText: {
        fontSize: responsiveFontSize(2),
        textTransform: 'none',
        color: "#fff",
    },
});

export default AnimatedTabs;
