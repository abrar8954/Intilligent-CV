import { View, Text, TouchableOpacity, Dimensions } from 'react-native'
import React from 'react'
import { Image } from '@rneui/base';

const ChooseTempCard = ({ item, index, onPress }) => {
 
    const {width, height} = Dimensions. get("screen");
    console.log(item.url, '----urlitem---');
    console.log(width, ' :width');
    return (

        <TouchableOpacity onPress={() => { onPress(item) }}>
            <View style={{
                width: width - 200, height: 250, backgroundColor: 'blue', marginBottom: 15,
                marginLeft: 5,
                marginRight: 5

            }}>
               
                <Image source={{uri: 'http://192.168.1.6:3030' + item.url}} style={{ width: '100%', height: '100%' }}   />
                {/* <Image source={{uri: 'https://real-erin-skunk-kit.cyclic.cloud' + item.url}} style={{ width: '100%', height: '100%' }}   /> */}
                <View style={{
                    width: 32 , height: 32, borderRadius: 32 / 2, backgroundColor: '#34BBCE', position: 'absolute', right: 5, top: 5, justifyContent: 'center',
                    alignItems: 'center'
                }}>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Medium', lineHeight: 21.09, color: '#fff' }}>{index + 1}</Text>
                </View>
            </View>

        </TouchableOpacity>
    )
}

export default ChooseTempCard;


