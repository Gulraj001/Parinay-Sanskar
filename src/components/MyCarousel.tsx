// import React, {useState} from 'react';
// import {View, Text, StyleSheet, Image, FlatList} from 'react-native';
// import {
//   widthPercentageToDP as wp,
//   heightPercentageToDP as hp,
// } from 'react-native-responsive-screen';
// import LinearGradient from 'react-native-linear-gradient';
// import { ImageUtils } from '../utills/ImageUtils';
// import CustomFlatList from './CustomFlatList';

// interface Entry {
//   title: string;
//   illustration: string;
//   name: string;
// }

// const MyCarousel: React.FC = () => {
//   const [currentItemIndex, setCurrentItemIndex] = useState(0);
//   const entries: Entry[] = [
//     {
//       name: 'Ishu~Hrithvi',
//       title: 'Met via Parinay Sanskar and now happily married',
//       illustration:
//        ImageUtils.Img.SUCCESSSTORY7
//     },
//     {
//       name: 'Abhishek~Gunjan',
//       title:
//         'Our love story is very complicated, but its rightly annt bhala to sab bhala . Thanks to Parinay Sanskar App',
//         illustration:
//         ImageUtils.Img.SUCCESSSTORY3
//     },
//   ];

//   const handleScroll = (event: any) => {
//     const {contentOffset} = event.nativeEvent;
//     const index = Math.round(contentOffset.x / wp('100%'));
//     setCurrentItemIndex(index);
//   };

//   return (
//     <React.Fragment>
//       <CustomFlatList
//         data={entries}
//         renderItem={({item}) => (
//           <View style={styles.itemContainer}>
//             <Image
//               source={item.illustration}
//               style={styles.image}
//               resizeMode="contain"
//             />
//             <LinearGradient
//               colors={['transparent', 'rgba(0,0,0,0.5)']}
//               style={styles.overlay}>
//               <Text style={styles.nameText}>{item.name}</Text>
//             </LinearGradient>
//           </View>
//         )}
//         horizontal
//         keyExtractor={(item, index) => index.toString()}
//         showsHorizontalScrollIndicator={false}
//         onScroll={handleScroll}
//         pagingEnabled
//         snapToAlignment="center"
//         decelerationRate="fast"
//       />
//       <View style={styles.titleContainer}>
//         <Text style={styles.titleText}>{entries[currentItemIndex].title}</Text>
//       </View>
//     </React.Fragment>
//   );
// };

// const styles = StyleSheet.create({
//   itemContainer: {
//     width: wp('100%'), // Changed to 100% to ensure full width
//     height: hp('60%'),
//     position: 'relative',
//   },
//   image: {
//     width: '100%',
//     height: '100%',
//   },
//   overlay: {
//     ...StyleSheet.absoluteFillObject,
//     justifyContent: 'flex-end',
//     padding: wp('2%'),
//   },
//   nameText: {
//     fontSize: hp('2.5%'),
//     color: 'white',
//     textAlign: 'center',
//    marginHorizontal:10
//   },
//   titleContainer: {
//     justifyContent: 'center',
//     alignItems: 'center',
//     marginTop: hp('3%'),
//   },
//   titleText: {
//     fontSize: hp('2.5%'),
//     fontWeight: 'bold',
//     color: 'black',
//     textAlign: 'center',
//     paddingHorizontal: wp('5%'),
//     backgroundColor: 'rgba(255, 255, 255, 0.8)',
//     paddingVertical: hp('1%'),
//     borderRadius: 10,
//   },
// });

// export default MyCarousel;


























import React, {useState} from 'react';
import {View, Text, StyleSheet, Image, FlatList, TouchableWithoutFeedback} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import LinearGradient from 'react-native-linear-gradient';
import { ImageUtils } from '../utills/ImageUtils';
import CustomFlatList from './CustomFlatList';

interface Entry {
  title: string;
  illustration: string;
  name: string;
}

const MyCarousel: React.FC = () => {
  const [currentItemIndex, setCurrentItemIndex] = useState(0);
  const entries: Entry[] = [
    {
      name: 'Ishu~Hrithvi',
      title: 'Met via Parinay Sanskar and now happily married',
      illustration:
       ImageUtils.Img.SUCCESSSTORY7
    },
    {
      name: 'Abhishek~Gunjan',
      title:
        'Our love story is very complicated, but its rightly annt bhala to sab bhala . Thanks to Parinay Sanskar App',
        illustration:
        ImageUtils.Img.SUCCESSSTORY3
    },
  ];

  const handleScroll = (event: any) => {
    const {contentOffset} = event.nativeEvent;
    const index = Math.round(contentOffset.x / wp('100%'));
    setCurrentItemIndex(index);
  };

  return (
    <React.Fragment>
      <CustomFlatList
        data={entries}
        renderItem={({item}) => (
          <TouchableWithoutFeedback>
            <View style={styles.fullScreenContainer}>
              <View style={styles.itemContainer}>
                <Image
                  source={item.illustration}
                  style={styles.image}
                  resizeMode="contain"
                />
                <LinearGradient
                  colors={['transparent', 'rgba(0,0,0,0.5)']}
                  style={styles.overlay}>
                  <Text style={styles.nameText}>{item.name}</Text>
                </LinearGradient>
              </View>
              <View style={styles.titleContainer}>
                <Text style={styles.titleText}>{item.title}</Text>
              </View>
            </View>
          </TouchableWithoutFeedback>
        )}
        horizontal
        keyExtractor={(item, index) => index.toString()}
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        pagingEnabled
        snapToAlignment="center"
        decelerationRate="fast"
      />
    </React.Fragment>
  );
};

const styles = StyleSheet.create({
  fullScreenContainer: {
    width: wp('100%'),
    height: hp('100%'),
  },
  itemContainer: {
    width: wp('100%'),
    height: hp('60%'),
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    padding: wp('2%'),
  },
  nameText: {
    fontSize: hp('2.5%'),
    color: 'white',
    textAlign: 'center',
    marginHorizontal: 10
  },
  titleContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: hp('3%'),
  },
  titleText: {
    fontSize: hp('2.5%'),
    fontWeight: 'bold',
    color: 'black',
    textAlign: 'center',
    paddingHorizontal: wp('5%'),
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    paddingVertical: hp('1%'),
    borderRadius: 10,
  },
});

export default MyCarousel;































