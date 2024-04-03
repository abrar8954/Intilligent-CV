import { View, Text } from 'react-native'
import React, { useState } from 'react'
import CustHeader from '../../../../reusable_components/CustHeader';
import SwitchScrProfileCard from '../../../../reusable_components/components_cards/SwitchScrProfileCard';
import { icons } from '../../../../../assets';
import ReferenceSc from './ReferenceSc';
import ExampleRef from './ExampleRef';

const Reference = () => {
    const [selectedTab, setSelectedTab] = useState(0);
    return (
        <View style={{ flex: 1 }}>
            <CustHeader nme={'Reference'} />
            <SwitchScrProfileCard icon={icons.education} nme1={'Reference'} nme2={'Example'} setSelectedTab={(val) => { setSelectedTab(val) }} selectedTab={selectedTab} />

            {
                selectedTab == 0 ?

                    <ReferenceSc />

                    :

                    <ExampleRef />
            }


        </View>
    )
}

export default Reference;