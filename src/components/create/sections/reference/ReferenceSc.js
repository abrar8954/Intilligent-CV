import { View, Text, TouchableOpacity, ScrollView, FlatList, KeyboardAvoidingView } from 'react-native'
import React, { useState } from 'react'
import { Icon } from '@rneui/themed';
import LinearGradient from 'react-native-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import { addReferenceDetails } from '../../../../../redux/actions';
import ListItemCard from '../../../../reusable_components/components_cards/ListItemCard';
import RefInput from './RefInput';
import { useNavigation, useRoute } from '@react-navigation/native';

const ReferenceSc = () => {

    const navigation = useNavigation();
    const refDetails = useSelector(state => state.reducerSections.reference);                   

    return (
        <ScrollView style={{ flex: 1, backgroundColor: '#fff' }} showsVerticalScrollIndicator={false}>

            <View style={{ display: refDetails.length == 0 ? 'flex' : 'none', }}>
                <RefInput from={'fro'} />
            </View>

            <View style={{ flex: 1, marginBottom: 35, marginTop: 18, }}>
                <FlatList data={refDetails} showsVerticalScrollIndicator={false} scrollEnabled={false} renderItem={({ item, index }) => {

                    console.log('item: ', item);
                    return (
                        <View style={{ flex: 1, }}>
                            <ListItemCard index={index} item={item} type={'Refer'} />


                        </View>

                    )
                }} />
            </View>


            <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '', marginBottom: 35, marginTop: 15, justifyContent: 'center', display: refDetails.length == 0 ? 'none' : 'flex' }}>
                <TouchableOpacity style={{}} onPress={() => {
                    navigation.navigate('RefInput');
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

export default ReferenceSc;