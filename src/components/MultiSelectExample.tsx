import React, { useState } from 'react';
import { casteOptions, subcasteOptions } from '../screens/DrawerScreen/SettingTab/DropdownValues';

export const religionData = [{
    id: 'All',
    name: 'All'
}, {
    id: 'Hindu',
    name: 'Hindu'
}, {
    id: 'Sikh',
    name: 'Sikh'
}, {
    id: 'Muslim',
    name: 'Muslim'
}, {
    id: 'Christian',
    name: 'Christian'
}, {
    id: 'Bahai',
    name: 'Bahai'
}, {
    id: 'Buddhist',
    name: 'Benue'
},
];

export const motherData = [{
    id: 'All',
    name: 'All'
}, {
    id: 'Hindu-Delhi',
    name: 'Hindu-Delhi'
}, {
    id: 'Hindu-Up/Uk',
    name: 'Hindu-Up/Uk'
}, {
    id: 'Hindu-MP/CG',
    name: 'Hindu-MP/CG'
}, {
    id: 'Hindu-Bihar/Jharkhand',
    name: 'Hindu-Bihar/Jharkhand'
}, {
    id: 'Bengali',
    name: 'Bengali'
}, {
    id: 'Punjabi',
    name: 'Punjabi'
}, {
    id: 'Gujarti',
    name: 'Gujarti'
}, {
    id: 'Oriya',
    name: 'Oriya'
},
{
    id: 'Hindu-Rajasthan',
    name: 'Hindu-Rajasthan'
},
{
    id: 'Assamese',
    name: 'Assamese'
},
{
    id: 'English',
    name: 'English'
},
];


export const castGroupData = casteOptions.map((option: any, index: any) => ({
    id: `${option}`,
    name: option
}));

export const subCasteData = subcasteOptions.map((option: any, index: any) => ({
    id: `${option}`,
    name: option
}));


export const useMultiSelect = () => {
    const [religionselectedItems, setreligionSelectedItems] = useState<string[]>([]);
    const [motherselectedItems, setmotherSelectedItems] = useState<string[]>([]);
    const [castGroupselectedItems, setcastGroupSelectedItems] = useState<string[]>([]);
    const [subCasteselectedItems, setsubcasteSelectedItems] = useState<string[]>([]);

    const onSelectedItemsChange = (religionselectedItems: string[]) => {
        setreligionSelectedItems(religionselectedItems);
    };
    const onSelectedItemsChange1 = (motherselectedItems: string[]) => {
        setmotherSelectedItems(motherselectedItems)
    };
    const onSelectedItemsChange2 = (castGroupselectedItems: string[]) => {
        setcastGroupSelectedItems(castGroupselectedItems)
    };
    const onSelectedItemsChange3 = (subCasteselectedItems: string[]) => {
        setsubcasteSelectedItems(subCasteselectedItems)
    };
    return { religionselectedItems, motherselectedItems, castGroupselectedItems, subCasteselectedItems, onSelectedItemsChange, onSelectedItemsChange1, onSelectedItemsChange2, onSelectedItemsChange3 };
};
