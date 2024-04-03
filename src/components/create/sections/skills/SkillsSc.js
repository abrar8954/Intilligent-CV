import { View, Text, TouchableOpacity, ScrollView, FlatList } from 'react-native'
import React, { useState } from 'react'
import { Icon } from '@rneui/themed';
import LinearGradient from 'react-native-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import SkillInput from './SkillInput';
import { useNavigation } from '@react-navigation/native';
import ListItemCard from '../../../../reusable_components/components_cards/ListItemCard';

const SkillsSc = () => {
    const [skillDetails, setSkillDetails] = useState({
        skillInfo: '',
        level: '',
    })
    const dispatch = useDispatch();
    const navigation = useNavigation();
    console.log('skillDetails: ', skillDetails);

    const skllDetails = useSelector(state => state.reducerSections.skills);
    console.log('skllDetails: ', skllDetails);


    return (
        <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1, backgroundColor: '#fff' }}>

            <View style={{ display: skllDetails.length == 0 ? 'flex' : 'none', }}>
                <SkillInput from={'fro'} />
            </View>


            <View style={{ flex: 1, marginBottom: 35, marginTop: 18}}>
                <FlatList data={skllDetails} showsVerticalScrollIndicator={false} scrollEnabled={false} renderItem={({ item, index }) => {
                    
                    console.log('item: ', item);
                    return (
                        <View style={{ flex: 1, }}>
                            <ListItemCard index={index} item={item} type={'Skill'} />


                        </View>

                    )
                }} />
            </View>


            <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '', marginBottom: 35, marginTop: 15, justifyContent: 'center', display: skllDetails.length == 0 ? 'none' : 'flex' }}>
                <TouchableOpacity style={{}} onPress={() => {
                    navigation.navigate('SkillInput');
                }}>
                    <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#34BBCE', '#4664BE']} style={{ width: 110, height: 45, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center', borderRadius: 30, alignSelf: 'flex-end', flexDirection: 'row' }}>
                        <Icon
                            name='plus'
                            type='font-awesome'
                            color='#fff'
                            size={20}
                        />
                        <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff', marginLeft: 10 }}>Add</Text>
                    </LinearGradient>
                </TouchableOpacity>

                <TouchableOpacity style={{ marginLeft: 20 }} onPress={() => {
                    navigation.goBack()
                }}>
                    <View style={{ width: 110, height: 45, backgroundColor: 'gray', justifyContent: 'center', alignItems: 'center', borderRadius: 30, alignSelf: 'flex-end', flexDirection: 'row' }}>
                        <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff', marginLeft: 10 }}>Cancel</Text>
                    </View>
                </TouchableOpacity>
            </View>

        </ScrollView>

    )
}

export default SkillsSc;