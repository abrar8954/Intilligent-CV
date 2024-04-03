import { View, Text } from 'react-native'
import React, { useState } from 'react'
import CustHeader from '../../../../reusable_components/CustHeader';
import SwitchScrProfileCard from '../../../../reusable_components/components_cards/SwitchScrProfileCard';
import Project from './Project';
import ExampleProj from './ExampleProj';

const Projects = () => {

    const [selectedTab, setSelectedTab] = useState(0);
    return (
        <View style={{ flex: 1 }}>
            <CustHeader nme={'Projects'} />
            <SwitchScrProfileCard icon={''} nme1={'Projects'} nme2={'Example'} setSelectedTab={(val) => { setSelectedTab(val) }} selectedTab={selectedTab} />

            {
                selectedTab == 0 ?

                    <Project />

                    :

                    <ExampleProj />
            }


        </View>
    )
}

export default Projects;