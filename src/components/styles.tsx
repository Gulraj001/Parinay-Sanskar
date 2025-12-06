// styles.ts
import { StyleSheet } from 'react-native';

interface StylesProps {
  color: string;
  fontSize: number;
}

export const createStyles = ({ color, fontSize }: StylesProps) =>
  StyleSheet.create({
    text: {
      fontSize: fontSize,
      color,
    },
    textBold: {
      fontSize: fontSize,
      color,
      fontWeight: 'bold',
    },
    textMedium: {
      fontSize: fontSize,
      color,
      fontWeight: '500',
    },
    textLight: {
      fontSize: fontSize,
      color,
      fontWeight: '300',
    },
    textSemiBold: {
      fontSize: fontSize,
      color,
      fontWeight: '600',
    },
  });
