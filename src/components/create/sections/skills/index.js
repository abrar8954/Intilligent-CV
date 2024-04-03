import { View, Text } from 'react-native'
import React, { useState } from 'react'
import CustHeader from '../../../../reusable_components/CustHeader';
import SwitchScrProfileCard from '../../../../reusable_components/components_cards/SwitchScrProfileCard';
import { icons } from '../../../../../assets';
import SkillsSc from './SkillsSc';
import ExampleSkill from './ExampleSkill';

const Skills = () => {
   
    const [selectedTab, setSelectedTab] = useState(0);
    return (
        <View style={{ flex: 1 }}>
            <CustHeader nme={'Skills'} />
            <SwitchScrProfileCard icon={icons.skills} nme1={'Skills'} nme2={'Example'} setSelectedTab={(val) => { setSelectedTab(val) }} selectedTab={selectedTab} />

            {
                selectedTab == 0 ?

                    <SkillsSc />

                    :

                    <ExampleSkill />
            }


        </View>
    )
}

export default Skills;