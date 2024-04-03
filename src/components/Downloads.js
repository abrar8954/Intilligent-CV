import { View, Text, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native';
import CustHeader from '../reusable_components/CustHeader';


const Downloads = () => {
    const navigation = useNavigation();

    return (
        <View style={{ flex: 1 }}>
            <CustHeader nme={'Downloads'}/>

            <View style={{ flex: 1, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center' }}>
                <View>
                    <Text style={{ fontSize: 24, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#999999' }}>No items found. Create new</Text>
                    <TouchableOpacity style={{width: 85, height: 34, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center', borderRadius: 30, alignSelf: 'flex-end', marginTop: 8}}>
                        <Text style={{ fontSize: 14, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff' }}>Create</Text>
                    </TouchableOpacity>
                </View>

            </View>


        </View>
    )
}

export default Downloads;