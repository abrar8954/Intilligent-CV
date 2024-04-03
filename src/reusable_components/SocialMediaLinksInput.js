import { View, Text, TextInput } from 'react-native'
import React from 'react'
import { Icon } from '@rneui/themed';

const SocialMediaLinksInput = ({ personalDetailsRef, values, onChangeText, name, mL, onChange, mT, onSubmitEditing, focus }) => {
    return (

        <View style={{ width: '95%', height: 45, borderRadius: 5, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, borderWidth: 0.8, borderColor: '#9AA9B1', alignSelf: 'center', marginTop: mT }}>
            <Icon
                name={name}
                type='font-awesome'
                color='#000'
                size={25}
            />

            <TextInput returnKeyType='next' ref={personalDetailsRef} style={{ width: '90%', height: 45, alignSelf: 'center', marginTop: 5, paddingLeft: 15, borderRadius: 5, marginLeft: mL }}
                value={values}
                placeholder=' Enter Link'
                onChangeText={onChangeText}
                onChange={onChange}
                onSubmitEditing={onSubmitEditing}
            />
        </View>

    )
}

export default SocialMediaLinksInput;