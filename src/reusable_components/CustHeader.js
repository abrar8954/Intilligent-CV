import { View, Text, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import LinearGradient from 'react-native-linear-gradient';
import { icons } from '../../assets';
import { useNavigation } from '@react-navigation/native';

const CustHeader = ({nme}) => {
    const navigation = useNavigation();
    
    return (
        <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#34BBCE', '#4664BE']} style={{ height: 74, alignItems: 'center', flexDirection: 'row' }}>

            <TouchableOpacity onPress={() => { navigation.goBack() }}>
                <Image source={icons.backArrow} style={{ width: 22, height: 22, tintColor: '#fff', marginLeft: 25 }} />
            </TouchableOpacity>
            <View style={{ flex: 1, alignItems: 'center' }}>
                <Text style={{ fontSize: 18, fontFamily: 'Roboto-Medium', lineHeight: 21.09, color: '#fff' }}>{nme}</Text>
            </View>

        </LinearGradient>
    )
}

export default CustHeader;