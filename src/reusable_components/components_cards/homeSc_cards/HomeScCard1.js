import { View, Text, Image, TouchableOpacity } from 'react-native'
import React from 'react'

const HomeScCard1 = ({ icon, txt, onPress }) => {
 
  return (
    <TouchableOpacity onPress={() => { onPress() }} style={{
      height: 58, width: '22%', backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center', borderRadius: 3, borderColor: 'gray', borderWidth: 0.2,
      marginLeft: 8,
    }}>
     
      <Image source={icon} style={{ width: 28, height: 28 }} />
      <Text style={{ fontSize: 12, fontFamily: 'Roboto-Regular', lineHeight: 14.06, color: '#9F9F9F', marginTop: 5 }}>{txt}</Text>
    </TouchableOpacity>
  )
}

export default HomeScCard1;