import React from 'react';
import Icon from 'react-native-vector-icons/Ionicons';
import { useThemeContext } from '../context/ThemeContext';

interface IconProps {
  name?: string;
  size?: number;
  color?: string;
}

const MyIcon: React.FC<IconProps> = ({ name, size, color }) => {

  const { theme } = useThemeContext();

  return <Icon name={name} size={size} color={color ? color : theme.colors.text} />;
};

export default MyIcon;
