import { View, } from 'react-native'
import React, { useState } from 'react'
import CustHeader from '../../../../../../reusable_components/CustHeader';
import SwitchScrProfileCard from '../../../../../../reusable_components/components_cards/SwitchScrProfileCard';
import { icons } from '../../../../../../../assets';
import AwardsSc from './AwardsSc';
import ExampleAwards from './ExampleAwards';

const Awards = () => {

    const [selectedTab, setSelectedTab] = useState(0);
    return (
        <View style={{ flex: 1 }}>
            <CustHeader nme={'Achievements & Awards'} />
            <SwitchScrProfileCard icon={icons.award} nme1={'Achievements & Awards'} nme2={'Example'} setSelectedTab={(val) => { setSelectedTab(val) }} selectedTab={selectedTab} />

            {
                selectedTab == 0 ?

                    <AwardsSc />

                    :

                    <ExampleAwards />
            }


        </View>
    )
}

export default Awards;