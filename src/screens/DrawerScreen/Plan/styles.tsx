import { StyleSheet } from 'react-native';

const createStyles = () => {
  return StyleSheet.create({
    customContent: {
      marginBottom: 10,
      paddingTop: 20,
      paddingHorizontal: 20,
    },
    activePlanTitle: {
      fontSize: 24,
      fontWeight: '600',
      marginBottom: 20,
    },
    otherPlansTitle: {
      fontSize: 22,
      fontWeight: '600',
      marginVertical: 15,
    },
    plansList: {
      flexGrow: 1,
      marginBottom: 20,
    },
  });
};

export default createStyles;