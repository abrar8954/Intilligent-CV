import { View, Text, } from 'react-native'
import React from 'react'
import { useNavigation } from '@react-navigation/native';
import CustHeader from '../reusable_components/CustHeader';

const Notifications = () => {
    const navigation = useNavigation();

    return (
        <View style={{ flex: 1 }}>
            <CustHeader nme={'Notifications'}/>

            <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', borderBottomWidth: 0.2, borderColor: '#7C7C7C', paddingBottom: 18, paddingLeft: 12, marginTop: 25, width: '92%', alignSelf: 'center' }}>How to create perfect resume?</Text>
            <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', borderBottomWidth: 0.2, borderColor: '#7C7C7C', paddingBottom: 18, paddingLeft: 12, marginTop: 20, width: '92%', alignSelf: 'center' }}>Frequently asked questions in Intelligent CV app.</Text>
        </View>
    )
}

export default Notifications;