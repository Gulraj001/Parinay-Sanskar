import React, { ReactNode } from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import HeaderComponent from './HeaderComponent';
import GoBackHeaderComponent from './GoBackHeaderComponent';
import { useThemeContext } from '../context/ThemeContext';
interface BackgroundComponentProps {
  children: ReactNode;
  headerShow: boolean;
  contentStyles?: ViewStyle;
  GoBacktitle?: string;
  IconName?: string;
  onPressBack?: () => void;
  matchestitle?: string,
  onlinetext?:string
}

const BackgroundComponent: React.FC<BackgroundComponentProps> = ({
  children,
  headerShow,
  contentStyles,
  GoBacktitle = '',
  IconName,
  onPressBack,
  matchestitle,
  onlinetext
}) => {
  const { theme } = useThemeContext(); // Get the theme from context

  // Determine the background color based on the current theme
  const backgroundColor = theme.colors.background;

  return (
    <View style={[styles.background, { backgroundColor }]}>
      {headerShow ? (
        <HeaderComponent matchestitle={matchestitle }/>
      ) : GoBacktitle ? (
        <GoBackHeaderComponent
          GoBacktitle={GoBacktitle}
          IconName={IconName}
          onPressBack={onPressBack}
          onlinetext={onlinetext}
        />
      ) : null}
      <View style={[styles.content, contentStyles]}>{children}</View>
    </View>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
});

export default BackgroundComponent;
