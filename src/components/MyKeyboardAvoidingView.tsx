import React from 'react';
import { KeyboardAvoidingView, ScrollView, View, StyleSheet, Platform, KeyboardAvoidingViewProps } from 'react-native';

interface MyKeyboardAvoidingViewProps extends KeyboardAvoidingViewProps {
  children: React.ReactNode;
}

const MyKeyboardAvoidingView: React.FC<MyKeyboardAvoidingViewProps> = ({ children, ...props }) => {
  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'} enabled {...props}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ flexGrow: 1, }}>
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
  },
});

export default MyKeyboardAvoidingView;
