import { View, Text } from 'react-native'
import React, { useState } from 'react'
import CustHeader from '../../../../../../reusable_components/CustHeader';
import SwitchScrProfileCard from '../../../../../../reusable_components/components_cards/SwitchScrProfileCard';
import { icons } from '../../../../../../../assets';
import ExampleLangs from './ExampleLangs';
import LangsSc from './LangsSc';

const Langs = () => {
   
    const [selectedTab, setSelectedTab] = useState(0);
    return (
        <View style={{ flex: 1 }}>
            <CustHeader nme={'Languages'} />
            <SwitchScrProfileCard icon={icons.award} nme1={'Languagess'} nme2={'Example'} setSelectedTab={(val) => { setSelectedTab(val) }} selectedTab={selectedTab} />

            {
                selectedTab == 0 ?

                    <LangsSc />

                    :

                    <ExampleLangs />
            }


        </View>
    )
}

export default Langs;