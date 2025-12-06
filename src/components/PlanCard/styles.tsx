import { StyleSheet } from 'react-native';

const createStyles = () => {
  return StyleSheet.create({
    card: {
        marginBottom: 20,
        padding: 10,
        borderRadius: 10,
        elevation: 3,
        backgroundColor: '#fff',
      },
      activeCard: {
        borderWidth: 2,
        borderColor: '#E08C3F',
      },
      inactiveCard: {
        borderWidth: 1,
        borderColor: '#ddd',
      },
      title: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
      },
      activeTitle: {
        color: '#E08C3F',
        textAlign:"center",
      },
      price: {
        fontSize: 16,
        marginLeft:10,
        color : "#000"
      },
      duration: {
        fontSize: 16,
        marginLeft:10,
        color : "#000"
      },
      servicesTitle: {
        fontSize: 14,
        fontWeight: '800',
        marginTop: 5,
        marginBottom: 5,
        color : "#000"
      },
      serviceItem: {
        fontSize: 14,
        marginLeft:10,
        color : "#000"
      },
      upgradeButton: {
        marginTop: 10,
        paddingVertical: 10,
        borderRadius: 5,
        alignItems: 'center',
      },
      upgradeButtonText: {
        color: '#fff',
        fontSize: 14,
        fontWeight: '500',
      },
  });
};

export default createStyles;