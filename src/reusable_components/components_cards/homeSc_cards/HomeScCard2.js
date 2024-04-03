import { View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'


const HomeScCard2 = ({ icon, txt, onPress }) => {
    
    return (
        <TouchableOpacity onPress={() => { onPress()}} style={{
            width: '50%', height: 110, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center', borderRadius: 10, shadowColor: "grey",
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 1,
            shadowRadius: 10,
            elevation: 8,
            marginBottom: 15,
            marginHorizontal: 3
        }}>
            <Image source={icon} style={{ width: 40, height: 40, tintColor:'#26B7D1' }} />
            <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#9F9F9F', marginTop: 10 }}>{txt}</Text>
        </TouchableOpacity>
    )
}

export default HomeScCard2