import { View, Text, TouchableOpacity, ScrollView } from 'react-native'
import React, { useState } from 'react'
import LinearGradient from 'react-native-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import { addObjectiveDetails,} from '../../../../../redux/actions';
import { useNavigation, useRoute } from '@react-navigation/native';

const ExampleObj = () => {

    const obj_strngs = ['I am a highly driven recent business school graduate seeking a full-time position in finance where i can lend my knowledge, i am a highly driven recent business school graduate seeking a full-time position in finance where i can lend my knowledge.',
    'I seek challenging opportunities where i can fully use my skills for the success of the organization.', 
    'Dedicated and experienced accounting professional with proven success managining financies for mid-size commercial organizations.',
    'To obtain an early entry level ndustry position at a respected organization anutilize the educational qualification i\'ve obtained.',
    'I am experienced software developer relocating to San Francisco in August and looking for employment with fast rowing startup.',
    'Energetic community outreach manager experienced in creating and completing outreach programs in urban commmunities.',
    'To work in an environment which encourages me to succeed and grow professionally.'
]
    const dispatch = useDispatch();
    const navigation = useNavigation();
    const route = useRoute()?.params?.from;
    const selected = useSelector(state => state.reducerSections.objective);
    console.log('selectedTab: ', selected);
    console.log('selectedTab == 0: ', selected?.selectedTab == 0);


    return (
        <ScrollView style={{ flex: 1, backgroundColor: '#fff' }} showsVerticalScrollIndicator={false}>


            <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 28.09, color: '#707B7F', marginHorizontal: 17, marginTop: 12, textAlign: 'left', }}>You use this section as Career Objective or Summary. Both are all basically the same but, there are minor differences. Rename the section as per your choice.</Text>


            <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#2690ED', '#6144BB']} style={{ height: 60, backgroundColor: 'red', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 8, marginTop: 18 }}>
                <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff', }}>Examples: (Click the example to edit)</Text>
            </LinearGradient>


            <TouchableOpacity onPress={() => {

                // dispatch(deleteObjective(0))
                dispatch(addObjectiveDetails({ paraObjective: obj_strngs[0] , selectedTab: 0 }))

                if (route == 'fro') {
                    navigation.goBack();
                }

            }}>
                <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={selected?.selectedTab == 0 ? ['#34BBCE', '#4664BE'] : ['#fff', '#fff']} style={{
                    width: '95%', height: 210, marginTop: 20, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
                    shadowOpacity: 1,
                    shadowRadius: 10,
                    elevation: 8,
                    shadowColor: "grey",
                    marginBottom: 8

                }}>


                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 28.09, color: selected?.selectedTab == 0 ? '#fff' : '#707B7F', marginHorizontal: 8, marginTop: 12, textAlign: 'left', }}>I am a highly driven recent business school graduate seeking a full-time position in finance where i can lend my knowledge, i am a highly driven recent business school graduate seeking a full-time position in finance where i can lend my knowledge.</Text>

                </LinearGradient>
            </TouchableOpacity>


            <TouchableOpacity onPress={() => {

                // dispatch(deleteObjective(0))
                dispatch(addObjectiveDetails({ paraObjective: obj_strngs[1], selectedTab: 1 }))

                if (route == 'fro') {
                    navigation.goBack();
                }

            }}>
                <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={selected?.selectedTab == 1 ? ['#34BBCE', '#4664BE'] : ['#fff', '#fff']} style={{
                    width: '95%', height: 120, marginTop: 20, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
                    shadowOpacity: 1,
                    shadowRadius: 10,
                    elevation: 8,
                    shadowColor: "grey",
                    marginBottom: 8

                }}>


                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 28.09, color: selected?.selectedTab == 1 ? '#fff' : '#707B7F', marginHorizontal: 8, marginTop: 12, textAlign: 'left', }}>I seek challenging opportunities where i can fully use my skills for the success of the organization.</Text>

                </LinearGradient>
            </TouchableOpacity>




            <TouchableOpacity onPress={() => {

                // dispatch(deleteObjective(0))
                dispatch(addObjectiveDetails({ paraObjective: obj_strngs[2], selectedTab: 2 }))

                if (route == 'fro') {
                    navigation.goBack();
                }

            }}>
                <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={selected?.selectedTab == 2 ? ['#34BBCE', '#4664BE'] : ['#fff', '#fff']} style={{
                    width: '95%', height: 150, marginTop: 20, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
                    shadowOpacity: 1,
                    shadowRadius: 10,
                    elevation: 8,
                    shadowColor: "grey",
                    marginBottom: 8

                }}>


                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 28.09, color: selected?.selectedTab == 2 ? '#fff' : '#707B7F', marginHorizontal: 8, marginTop: 12, textAlign: 'left', }}>Dedicated and experienced accounting professional with proven success managining financies for mid-size commercial organizations.</Text>

                </LinearGradient>
            </TouchableOpacity>


            <TouchableOpacity onPress={() => {

                // dispatch(deleteObjective(0))
                dispatch(addObjectiveDetails({ paraObjective: obj_strngs[3], selectedTab: 3 }))

                if (route == 'fro') {
                    navigation.goBack();
                }

            }}>
                <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={selected?.selectedTab == 3 ? ['#34BBCE', '#4664BE'] : ['#fff', '#fff']} style={{
                    width: '95%', height: 120, marginTop: 20, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
                    shadowOpacity: 1,
                    shadowRadius: 10,
                    elevation: 8,
                    shadowColor: "grey",
                    marginBottom: 8

                }}>


                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 28.09, color: selected?.selectedTab == 3 ? '#fff' : '#707B7F', marginHorizontal: 8, marginTop: 12, textAlign: 'left', }}>To obtain an early entry level ndustry position at a respected organization anutilize the educational qualification i've obtained.</Text>

                </LinearGradient>
            </TouchableOpacity>


            <TouchableOpacity onPress={() => {

                // dispatch(deleteObjective(0))
                dispatch(addObjectiveDetails({ paraObjective: obj_strngs[4], selectedTab: 4 }))

                if (route == 'fro') {
                    navigation.goBack();
                }
            }}>
                <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={selected?.selectedTab == 4 ? ['#34BBCE', '#4664BE'] : ['#fff', '#fff']} style={{
                    width: '95%', height: 140, marginTop: 20, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
                    shadowOpacity: 1,
                    shadowRadius: 10,
                    elevation: 8,
                    shadowColor: "grey",
                    marginBottom: 8

                }}>


                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 28.09, color: selected?.selectedTab == 4 ? '#fff' : '#707B7F', marginHorizontal: 8, marginTop: 12, textAlign: 'left', }}>I am experienced software developer relocating to San Francisco in August and looking for employment with fast rowing startup.</Text>

                </LinearGradient>
            </TouchableOpacity>


            <TouchableOpacity onPress={() => {

                // dispatch(deleteObjective(0))
                dispatch(addObjectiveDetails({ paraObjective: obj_strngs[5], selectedTab: 5 }))

                if (route == 'fro') {
                    navigation.goBack();
                }

            }}>
                <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={selected?.selectedTab == 5 ? ['#34BBCE', '#4664BE'] : ['#fff', '#fff']} style={{
                    width: '95%', height: 120, marginTop: 20, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
                    shadowOpacity: 1,
                    shadowRadius: 10,
                    elevation: 8,
                    shadowColor: "grey",
                    marginBottom: 8

                }}>


                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 28.09, color: selected?.selectedTab == 5 ? '#fff' : '#707B7F', marginHorizontal: 8, marginTop: 12, textAlign: 'left', }}>Energetic community outreach manager experienced in creating and completing outreach programs in urban commmunities.</Text>

                </LinearGradient>
            </TouchableOpacity>


            <TouchableOpacity style={{marginBottom: 25}} onPress={() => {

                // dispatch(deleteObjective(0))
                dispatch(addObjectiveDetails({ paraObjective: obj_strngs[6], selectedTab: 6 }))

                if (route == 'fro') {
                    navigation.goBack();
                }

            }}>
                <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={selected?.selectedTab == 6 ? ['#34BBCE', '#4664BE'] : ['#fff', '#fff']} style={{
                    width: '95%', height: 100, marginTop: 20, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
                    shadowOpacity: 1,
                    shadowRadius: 10,
                    elevation: 8,
                    shadowColor: "grey",
                    marginBottom: 8

                }}>


                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 28.09, color: selected?.selectedTab == 6 ? '#fff' : '#707B7F', marginHorizontal: 8, marginTop: 12, textAlign: 'left', }}>To work in an environment which encourages me to succeed and grow professionally.</Text>

                </LinearGradient>
            </TouchableOpacity>



        </ScrollView>

    )
}

export default ExampleObj;