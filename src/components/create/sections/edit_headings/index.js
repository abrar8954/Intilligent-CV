import { View, Text } from 'react-native'
import React, { useState } from 'react'
import CustHeader from '../../../../reusable_components/CustHeader';
import Rearrange from './Rearrange';

const EditHeadings = () => {

    return (
        <View style={{ flex: 1 }}>
            <CustHeader nme={'Edit Headings'} />

                    <Rearrange />


        </View>
    )
}

export default EditHeadings;