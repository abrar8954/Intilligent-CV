import { Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'

const ProfileCard = ({ icon, txt, onPress }) => {
    return (
        <TouchableOpacity onPress={() => { onPress() }} style={{
            width: '93%', height: 65, backgroundColor: '#fff', shadowColor: "grey", flexDirection: 'row', borderRadius: 10,
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 1,
            shadowRadius: 10,
            elevation: 8,
            alignItems: 'center',
            alignSelf: 'center',
            marginBottom: 8
        }}>
            <Image source={icon} style={{ width: 24, height: 24, tintColor: '#4AA7EF', marginLeft: 15 }} />
            <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginLeft: 10 }}>{txt}</Text>
        </TouchableOpacity>
    )
}

export default ProfileCard;