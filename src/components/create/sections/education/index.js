import { View, Text } from 'react-native'
import React, { useState } from 'react'
import CustHeader from '../../../../reusable_components/CustHeader';
import SwitchScrProfileCard from '../../../../reusable_components/components_cards/SwitchScrProfileCard';
import { icons } from '../../../../../assets';
import Educ from './Educ';
import Example from './ExampleEdu';

const Education = () => {
   
    const [selectedTab, setSelectedTab] = useState(0);
    return (
        <View style={{ flex: 1 }}>
            <CustHeader nme={'Education'} />
            <SwitchScrProfileCard icon={icons.education} nme1={'Education'} nme2={'Example'} setSelectedTab={(val) => { setSelectedTab(val) }} selectedTab={selectedTab} />

            {
                selectedTab == 0 ?

                    <Educ />

                    :

                    <Example />
            }


        </View>
    )
}

export default Education;