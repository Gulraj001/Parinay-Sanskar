import React from 'react';
import { View, Image, Text, StyleSheet } from 'react-native';
import { heightPercentageToDP } from 'react-native-responsive-screen';

interface CardProps {
  imageUrl?: string;
  title: string;
  description: string;
}

const NoDataFoundCard: React.FC<CardProps> = ({ imageUrl, title, description }) => {
  return (
    <View style={[styles.cardContainer]}>
      <Image
        source={imageUrl}
        style={styles.cardImage}
      />
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardDescription}>{description}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: '#fff',
    borderRadius: 8,
    borderTopRightRadius:0,
    borderTopLeftRadius:0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25, // Adjust shadow opacity as needed
    shadowRadius: 4, // Adjust shadow blur radius as needed
    elevation: 3, // Optional elevation for Android (adjust as needed)
    padding: 16,
  },
  cardImage: {
    width: '100%',
    height: heightPercentageToDP(25), // Adjust image height as desired
    borderRadius: 8,
    resizeMode:'contain',
  },
  cardContent: {
    marginTop: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 16,
  },
});

export default NoDataFoundCard;