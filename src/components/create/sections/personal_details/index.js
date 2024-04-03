import { View, Text } from 'react-native'
import React, { useState } from 'react'
import CustHeader from '../../../../reusable_components/CustHeader';
import SwitchScrProfileCard from '../../../../reusable_components/components_cards/SwitchScrProfileCard';
import { icons } from '../../../../../assets';
import Details from './Details';
import Example from '../education/ExampleEdu';

const PersonalDetails = () => {

  const [selectedTab, setSelectedTab] = useState(0);
  return (
    <View style={{ flex: 1 }}>
      <CustHeader nme={'Personal Details'} />
      <SwitchScrProfileCard icon={icons.personnel} nme1={'Persional Details'} nme2={'Help'} setSelectedTab={(val) => {setSelectedTab(val)}} selectedTab={selectedTab}/>

      {
        selectedTab == 0 ?

          <Details />

          :

          <Example />
      }


    </View>
  )
}

export default PersonalDetails;