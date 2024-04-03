import { View, Text } from 'react-native'
import React, { useState } from 'react'
import CustHeader from '../../../../reusable_components/CustHeader';
import SwitchScrProfileCard from '../../../../reusable_components/components_cards/SwitchScrProfileCard';
import { icons } from '../../../../../assets';
import AddSections from './AddSections';
import ExampleAddMore from './ExampleAddMore';

const AddMoreSection = () => {
    
    const [selectedTab, setSelectedTab] = useState(0);
    return (
        <View style={{ flex: 1 }}>
            <CustHeader nme={'Add More Section'} />
            <SwitchScrProfileCard icon={icons.education} nme1={'Add More Section'} nme2={'Example'} setSelectedTab={(val) => { setSelectedTab(val) }} selectedTab={selectedTab} />

            {
                selectedTab == 0 ?

                    <AddSections />

                    :

                    <ExampleAddMore />
            }


        </View>
    )
}

export default AddMoreSection;