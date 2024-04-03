import { Text, TouchableOpacity} from 'react-native'
import React from 'react'

const AuthBtn = ({ title, textcolor, onPress, disability }) => {
    return (
        <TouchableOpacity disabled={disability ? false : true} style={{ width: '90%', height: 60, backgroundColor: '#34BBCE', marginTop: 40, borderRadius: 10, justifyContent: 'center', alignItems: 'center', alignSelf: 'center', }} onPress={() => { onPress() }}>
            <Text style={{ color: textcolor, fontSize: 20, fontWeight: '600' }}>{title}</Text>
        </TouchableOpacity>
    )
}

export default AuthBtn;