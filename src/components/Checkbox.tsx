import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

interface CheckboxProps {
    label: string;
    checked: boolean;
    onChange: () => void;
  }
  

  const Checkbox: React.FC<CheckboxProps> = ({ label, checked, onChange }) => {
    return (
    <TouchableOpacity onPress={onChange}>
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <View
          style={{
            width: wp("6"),
            height: hp("3"),
            borderRadius: wp("10"),
            borderWidth: 2,
            borderColor: checked ? '#E1353C' : '#958D8D',
            justifyContent: 'center',
            alignItems: 'center',
            marginRight: 10,
            marginVertical: hp("1")
          }}
        >
          {checked && <View style={{ width: wp("2"), height: hp("1"), backgroundColor: '#E1353C', borderRadius: wp("10") }} />}
        </View>
        <Text style={{ color: "#000", fontWeight: "500" }}>{label}</Text>
      </View>
    </TouchableOpacity>
  );
};


export default Checkbox






// import React, { useState } from 'react';
// import { View, Text, TouchableOpacity } from 'react-native';
// import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';

// interface CheckboxProps {
//   label: string;
//   checked: boolean;
//   onChange: (label: string) => void;
// }

// // Custom checkbox component
// const Checkbox: React.FC<CheckboxProps> = ({ label, checked, onChange }) => {
//     return (
//     <TouchableOpacity onPress={() => onChange(label)}>
//       <View style={{ flexDirection: 'row', alignItems: 'center' }}>
//         <View
//           style={{
//             width: wp("6"),
//             height: hp("3"),
//             borderRadius: wp("10"),
//             borderWidth: 2,
//             borderColor: checked ? '#E1353C' : '#958D8D',
//             justifyContent: 'center',
//             alignItems: 'center',
//             marginRight: 10,
//             marginVertical:hp("1")
//           }}
//         >
//           {checked && <View style={{ width: wp("2"), height: hp("1"), backgroundColor: '#E1353C',  borderRadius: wp("10")}} />}
//         </View>
//         <Text style={{color:"#000",fontWeight:"500"}}>{label}</Text>
//       </View>
//     </TouchableOpacity>
//   );
// };


// export default Checkbox

//  const [checkedItems, setCheckedItems] = useState<boolean[]>([false, false, false, false]);

//     const handleCheckboxChange = (index: number, label: string) => {
//         const newCheckedItems = [...checkedItems];
//         newCheckedItems[index] = !newCheckedItems[index];
//         setCheckedItems(newCheckedItems);
//         console.log(label,"label");
        
//       };

//     const data: string[] = ['All', 'Verified', 'Just Joined', 'Nearby']; // Sample array list data

//  <FlatList
//                                             data={data}
//                                             renderItem={({ item, index }) => (
//                                                 <Checkbox
//                                                     label={item}
//                                                     checked={checkedItems[index]}
//                                                     onChange={(label) => handleCheckboxChange(index, label)}
//                                                 />
//                                             )}
//                                             keyExtractor={(item, index) => index.toString()}
//                                         />
