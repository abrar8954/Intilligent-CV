import { View, TextInput } from 'react-native'
import React from 'react'
import { Icon } from '@rneui/themed';

const AuthTextInput = ({ leftIcon, placeholder, value, keyboardType, onChangeText }) => {
    return (
        <View style={{ borderWidth: .8, marginTop: 20, width: '90%', borderColor: '#34BBCE', borderRadius: 10, alignSelf: 'center' }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', paddingLeft: 15 }}>
                <Icon
                    name= {leftIcon}
                    type='font-awesome'
                    color='#000'
                    size={25}
                />
                <TextInput placeholder={placeholder} style={{ width: '80%', height: 50, marginLeft: 10 }} value={value} keyboardType={keyboardType} onChangeText={(txt) => { onChangeText(txt) }} />
            </View>
        </View>
    )
}

export default AuthTextInput;