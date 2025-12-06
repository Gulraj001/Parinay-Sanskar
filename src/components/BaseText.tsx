import React from 'react';
import { Text, TextProps, TextStyle } from 'react-native';
import { createStyles } from './styles';
import { useThemeContext } from '../context/ThemeContext';

interface BaseTextProps extends TextProps {
    text?: string;
    textType?: 'regular' | 'bold' | 'medium' | 'light' | 'semi-bold';
    color?: string;
    fontSize?: number;
    children?: React.ReactNode;
}

const BaseText: React.FC<BaseTextProps> = ({
    text,
    children,
    textType = 'regular',
    color,
    fontSize,
    style,
    ...props
}) => {
    const { theme } = useThemeContext();

    const styles = createStyles({ color: color ?? theme.colors.text, fontSize });

    let textStyle: TextStyle;
    switch (textType) {
        case 'bold':
            textStyle = styles.textBold;
            break;
        case 'medium':
            textStyle = styles.textMedium;
            break;
        case 'light':
            textStyle = styles.textLight;
            break;
        default:
            textStyle = styles.text;
            break;
    }

    return (
        <Text style={[textStyle, style]} {...props}>
            {children || text}
        </Text>
    );
};

export default BaseText;
