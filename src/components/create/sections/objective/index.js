import { View, Text } from 'react-native'
import React, { useState } from 'react'
import CustHeader from '../../../../reusable_components/CustHeader';
import SwitchScrProfileCard from '../../../../reusable_components/components_cards/SwitchScrProfileCard';
import Objve from './Objve';
import ExampleObj from './ExampleObj';

const Objective = () => {
    
    const [selectedTab, setSelectedTab] = useState(0);
    return (
        <View style={{ flex: 1 }}>
            <CustHeader nme={'Objective'} />
            <SwitchScrProfileCard icon={''} nme1={'Objective'} nme2={'Example'} setSelectedTab={(val) => { setSelectedTab(val) }} selectedTab={selectedTab} />

            {
                selectedTab == 0 ?

                    <Objve />

                    :

                    <ExampleObj />
            }


        </View>
    )
}

export default Objective;