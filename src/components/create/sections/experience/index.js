import { View, Text } from 'react-native'
import React, { useState } from 'react'
import CustHeader from '../../../../reusable_components/CustHeader';
import SwitchScrProfileCard from '../../../../reusable_components/components_cards/SwitchScrProfileCard';
import { icons } from '../../../../../assets';
import ExpSc from './ExpSc';
import ExampleExp from './ExampleExp';

const Experience = () => {

    const [selectedTab, setSelectedTab] = useState(0);
    return (
        <View style={{ flex: 1 }}>
            <CustHeader nme={'Experience'} />
            <SwitchScrProfileCard icon={icons.education} nme1={'Experience'} nme2={'Example'} setSelectedTab={(val) => { setSelectedTab(val) }} selectedTab={selectedTab} />

            {
                selectedTab == 0 ?

                    <ExpSc />

                    :

                    <ExampleExp />
            }


        </View>
    )
}

export default Experience;