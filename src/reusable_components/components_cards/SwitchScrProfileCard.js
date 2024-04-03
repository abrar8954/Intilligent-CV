import { View, Text, TouchableWithoutFeedback, Image } from 'react-native'
import React from 'react'

const SwitchScrProfileCard = ({ icon, nme1, nme2, setSelectedTab, selectedTab }) => {


    return (
        <View style={{ flexDirection: 'row', backgroundColor: '#fff', height: 60, alignItems: 'flex-end', paddingHorizontal: 22 }}>

            <TouchableWithoutFeedback onPress={() => { setSelectedTab(0) }} >
                <View style={{ flexDirection: 'row' }}>
                    {
                        icon ? <Image source={icon} style={{ width: 24, height: 24, tintColor: '#2599F8', }} /> : ''
                    }

                    <Text style={{ fontSize: 18, fontFamily: selectedTab == 0 ? 'Roboto-Medium' : 'Roboto-Regular', lineHeight: 21.09, borderBottomWidth: selectedTab == 0 ? 2.4 : 0, paddingBottom: 14, borderColor: '#2599F8', color: selectedTab == 0 ? '#2599F8' : '#9AA9B1', marginLeft: 7 }}>{nme1}</Text>
                </View>

            </TouchableWithoutFeedback>

            <View style={{ marginLeft: 50 }}>
                <TouchableWithoutFeedback onPress={() => { setSelectedTab(1) }} >
                    <Text style={{ fontSize: 18, fontFamily: selectedTab == 1 ? 'Roboto-Medium' : 'Roboto-Regular', lineHeight: 21.09, borderBottomWidth: selectedTab == 1 ? 2.4 : 0, paddingBottom: 14, borderColor: '#2599F8', color: selectedTab == 1 ? '#2599F8' : '#9AA9B1' }}>{nme2}</Text>
                </TouchableWithoutFeedback>
            </View>



        </View>

    )
}

export default SwitchScrProfileCard;