import { View, Text, Image, TextInput, TouchableOpacity, ScrollView, FlatList } from 'react-native'
import React, { useState } from 'react'
import { Icon } from '@rneui/themed';
import LinearGradient from 'react-native-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import { addProjects } from '../../../../../redux/actions';
import ProjInput from './ProjInput';
import ListItemCard from '../../../../reusable_components/components_cards/ListItemCard';
import { useNavigation } from '@react-navigation/native';

const Project = () => {
    const [projectDetails, setProjectDetails] = useState({
        title: '',
        desc: '',
    });

    const projDetails = useSelector(state => state.reducerSections.projects);
    const dispatch = useDispatch();
    const navigation = useNavigation();

    return (
        <ScrollView style={{ flex: 1, backgroundColor: '#fff' }} showsVerticalScrollIndicator={false}>
        

            <View style={{ display: projDetails.length == 0 ? 'flex' : 'none', }}>
                <ProjInput from={'fro'} />
            </View>

            <View style={{ flex: 1, marginBottom: 35, marginTop: 18 }}>
                <FlatList data={projDetails} showsVerticalScrollIndicator={false} scrollEnabled={false} renderItem={({ item, index }) => {
                  
                    console.log('item: ', item);
                    return (
                        <View style={{ flex: 1, }}>
                            <ListItemCard index={index} item={item} type={'Proj'} />


                        </View>

                    )
                }} />
            </View>


            <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '', marginBottom: 35, marginTop: 15, justifyContent: 'center', display: projDetails.length == 0 ? 'none' : 'flex' }}>
                <TouchableOpacity style={{}} onPress={() => {
                    navigation.navigate('ProjInput');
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

export default Project;