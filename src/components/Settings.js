import { View, Text, Image, TouchableOpacity, Linking } from 'react-native'
import React from 'react'
import LinearGradient from 'react-native-linear-gradient';
import { icons } from '../../assets';

const Settings = () => {
    return (
        <View style={{ flex: 1 }}>
            <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#34BBCE', '#4664BE']} style={{ height: 75, justifyContent: 'center', alignItems: 'center', }}>
                <Text style={{ fontSize: 18, fontFamily: 'Roboto-Medium', lineHeight: 21.09, color: '#fff' }}>Settings</Text>
            </LinearGradient>

            <View style={{ flex: 1 }}>
                <View style={{ height: 180, backgroundColor: '', paddingTop: 18 }}>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', borderBottomWidth: 0.2, borderColor: '#7C7C7C', paddingBottom: 14, paddingLeft: 12 }}>Export Profiles</Text>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', borderBottomWidth: 0.2, borderColor: '#7C7C7C', paddingBottom: 14, paddingLeft: 12, marginTop: 15 }}>Import Profiles</Text>

                    <View style={{ marginTop: 15 }}>
                        <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', paddingBottom: 4, paddingLeft: 12 }}>Paper Size</Text>
                        <Text style={{ fontSize: 12, fontFamily: 'Roboto-Regular', lineHeight: 14.06, color: '#7C7C7C', borderBottomWidth: 0.2, borderColor: '#7C7C7C', paddingBottom: 14, paddingLeft: 12 }}>A4</Text>
                    </View>

                </View>

                <View style={{ marginTop: 10 }}>
                    <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 18.09, color: '#7C7C7C', alignSelf: 'center' }}>Follow Us</Text>
                    <View style={{ flexDirection: 'row', paddingLeft: 25, justifyContent: 'space-around', paddingTop: 20, }}>
                        <Image source={icons.twitter} style={{ width: 45, height: 45, }} />
                        <TouchableOpacity onPress={() => { Linking.openURL('https://www.instagram.com/') }}>
                            <Image source={icons.instagram} style={{ width: 45, height: 45, }} />
                        </TouchableOpacity>
                        <Image source={icons.telegram} style={{ width: 45, height: 45, }} />
                    </View>
                    <Image source={icons.facebook} style={{ width: 45, height: 45, marginLeft: '17%', marginTop: 28 }} />
                    <View style={{ borderBottomWidth: 0.2, borderColor: '#7C7C7C', width: '100%', marginTop: 35 }} />
                </View>
            </View>


        </View>
    )
}

export default Settings