import { View, Text } from 'react-native'
import React, { useState } from 'react'
import CustHeader from '../../../../reusable_components/CustHeader';
import SwitchScrProfileCard from '../../../../reusable_components/components_cards/SwitchScrProfileCard';
import CoLetter from './CoLetter';
import ExampleCoLetter from './ExampleCoLetter';

const CoverLetter= () => {

    const [selectedTab, setSelectedTab] = useState(0);
    return (
        <View style={{ flex: 1 }}>
            <CustHeader nme={'Cover Letter'} />
            <SwitchScrProfileCard icon={''} nme1={'Edit Cover Letter'} nme2={'Example'} setSelectedTab={(val) => { setSelectedTab(val) }} selectedTab={selectedTab} />

            {
                selectedTab == 0 ?

                    <CoLetter />

                    :

                    <ExampleCoLetter />
            }


        </View>
    )
}

export default CoverLetter;