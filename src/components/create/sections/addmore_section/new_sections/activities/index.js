import { View, } from 'react-native'
import React, { useState } from 'react'
import CustHeader from '../../../../../../reusable_components/CustHeader';
import SwitchScrProfileCard from '../../../../../../reusable_components/components_cards/SwitchScrProfileCard';
import { icons } from '../../../../../../../assets';
import ActivitiesSc from './ActivitiesSc';
import ExampleActivts from './ExampleActivts';

const Activities = () => {
    
    const [selectedTab, setSelectedTab] = useState(0);
    return (
        <View style={{ flex: 1 }}>
            <CustHeader nme={'Activities'} />
            <SwitchScrProfileCard icon={icons.award} nme1={'Activities'} nme2={'Example'} setSelectedTab={(val) => { setSelectedTab(val) }} selectedTab={selectedTab} />

            {
                selectedTab == 0 ?

                    <ActivitiesSc />

                    :

                    <ExampleActivts />
            }


        </View>
    )
}

export default Activities;