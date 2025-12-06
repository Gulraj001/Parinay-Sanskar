import React, { forwardRef } from 'react';
import {
  FlatList,
  FlatListProps,
  RefreshControl,
  ViewStyle,
  StyleProp,
} from 'react-native';

type CustomFlatListProps<T> = FlatListProps<T> & {
  refreshing?: boolean;
  onRefresh?: () => void;
  contentContainerStyle?: StyleProp<ViewStyle>;
  style?: StyleProp<ViewStyle>;
  scrollEnabled?: boolean;
};

function CustomFlatListInner<T>(
  {
    refreshing = false,
    onRefresh,
    ...restProps
  }: CustomFlatListProps<T>,
  ref: React.Ref<FlatList<T>>
) {
  return (
    <FlatList
      ref={ref}
      refreshControl={
        onRefresh ? (
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        ) : undefined
      }
      showsVerticalScrollIndicator={false}
      showsHorizontalScrollIndicator={false}
      keyboardShouldPersistTaps="never"
      initialNumToRender={10}
      onEndReachedThreshold={0.5}
      decelerationRate="normal"
      snapToAlignment="start"
      scrollEnabled={true}
      {...restProps}
    />
  );
}

const CustomFlatList = forwardRef(CustomFlatListInner) as <T>(
  props: CustomFlatListProps<T> & { ref?: React.Ref<FlatList<T>> }
) => React.ReactElement;

export default CustomFlatList;



















// import React, { forwardRef } from 'react';
// import {
//   FlatList,
//   FlatListProps,
//   RefreshControl,
//   ViewStyle,
//   StyleProp,
// } from 'react-native';

// type CustomFlatListProps<T> = FlatListProps<T> & {
//   refreshing?: boolean;
//   onRefresh?: () => void;
//   contentContainerStyle?: StyleProp<ViewStyle>;
//   style?: StyleProp<ViewStyle>;
//   scrollEnabled?: boolean;
// };

// function CustomFlatListInner<T>(
//   {
//     refreshing = false,
//     onRefresh,
//     ...restProps
//   }: CustomFlatListProps<T>,
//   ref: React.Ref<FlatList<T>>
// ) {
//   return (
//     <FlatList
//       ref={ref}
//       {...restProps}
//       refreshControl={
//         onRefresh ? (
//           <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
//         ) : undefined
//       }
//       showsVerticalScrollIndicator={false}
//       showsHorizontalScrollIndicator={false}
//       keyboardShouldPersistTaps="never"
//       initialNumToRender={10}
//       onEndReachedThreshold={0.5}
//       decelerationRate="normal"
//       snapToAlignment="start"
//       scrollEnabled={true}
//       {...restProps}
//     />
//   );
// }

// const CustomFlatList = forwardRef(CustomFlatListInner) as <T>(
//   props: CustomFlatListProps<T> & { ref?: React.Ref<FlatList<T>> }
// ) => React.ReactElement;

// export default CustomFlatList;
