import { View, } from 'react-native'
import React, { useState } from 'react'
import ExampleInterest from './ExampleInterest';
import InterestSc from './InterestsSc';
import CustHeader from '../../../../../../reusable_components/CustHeader';
import SwitchScrProfileCard from '../../../../../../reusable_components/components_cards/SwitchScrProfileCard';
import { icons } from '../../../../../../../assets';

const Interests = () => {

    const [selectedTab, setSelectedTab] = useState(0);
    return (
        <View style={{ flex: 1 }}>
            <CustHeader nme={'Interests'} />
            <SwitchScrProfileCard icon={icons.interest} nme1={'Interests'} nme2={'Example'} setSelectedTab={(val) => { setSelectedTab(val) }} selectedTab={selectedTab} />

            {
                selectedTab == 0 ?

                    <InterestSc />

                    :

                    <ExampleInterest />
            }


        </View>
    )
}

export default Interests;