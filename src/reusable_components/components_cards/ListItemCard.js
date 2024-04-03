import { View, Text, Image, TextInput, TouchableOpacity, ScrollView, FlatList } from 'react-native'
import { Icon } from '@rneui/themed';
import LinearGradient from 'react-native-linear-gradient';
import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { addEducDetails, addEducationItem, deleteEducationItem, deleteEducationDetailsItem, addEducationItemDetails, deleteExperienceDetailsItem, deleteSkillDetailsItem, deleteReferenceDetailsItem, deleteProjectDetailsItem, deleteInterestDetailsItem, deleteActivitiesDetailsItem, deleteAwardsDetailsItem, deleteLangsDetailsItem } from '../../../redux/actions';
import { useNavigation } from '@react-navigation/native';

const ListItemCard = ({ index, item, type }) => {
    const navigation = useNavigation();

    console.log('type: ', type);
    const dispatch = useDispatch();

    return (
        <View style={{
            height: 90, backgroundColor: '#fff', width: '95%', borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 1,
            shadowRadius: 10,
            elevation: 8,
            shadowColor: "grey",
            marginBottom: 6,
            alignItems: 'center',
            paddingLeft: 15,
            flexDirection: 'row',
            justifyContent: 'space-between',
            paddingHorizontal: 20,
            marginTop: 6
        }}>

            {
                console.log('type1: ', type == 'Educ')
            }
            {

                type == 'Educ' ?
                    <View>
                        <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', }}>Education {index + 1}</Text>
                        <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginTop: 8 }}>{item.course}</Text>
                    </View>

                    :

                    type == 'Exp' ?
                        <View>
                            <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', }}>Experience {index + 1}</Text>
                            <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginTop: 8 }}>{item.compName}</Text>
                        </View>

                        :

                        type == 'Skill' ?

                            <View>
                                <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', }}>Skill {index + 1}</Text>
                                <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginTop: 8 }}>{item.skill}</Text>
                            </View>

                            :


                            type == 'Refer' ?
                                <View>
                                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', }}>Reference {index + 1}</Text>
                                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginTop: 8 }}>{item.refreeNme}</Text>
                                </View>

                                :

                                type == 'Proj' ?

                                    <View>
                                        <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', }}>Project {index + 1}</Text>
                                        <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginTop: 8 }}>{item.title}</Text>
                                    </View>

                                    :


                                    type == 'Acti' ?

                                        <View>
                                            <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', }}>Activity {index + 1}</Text>
                                            <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginTop: 8 }}>{item.activts}</Text>
                                        </View>

                                        :


                                        type == 'Awrd' ?
                                            <View>
                                                <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', }}>Award {index + 1}</Text>
                                                <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginTop: 8 }}>{item.awrds}</Text>
                                            </View>

                                            :

                                            type == 'Lang' ?

                                                <View>
                                                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', }}>Language {index + 1}</Text>
                                                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginTop: 8 }}>{item.langs}</Text>
                                                </View>
                                                :

                                                <View>
                                                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', }}>Interest {index + 1}</Text>
                                                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginTop: 8 }}>{item.interest}</Text>
                                                </View>


            }

            <View style={{ justifyContent: 'center', backgroundColor: '' }}>
                <TouchableOpacity style={{}} onPress={() => {
                    if (type == 'Educ') {
                        dispatch(deleteEducationDetailsItem(index))
                    } else if (type == 'Exp') {
                        dispatch(deleteExperienceDetailsItem(index))
                    } else if (type == 'Skill') {
                        dispatch(deleteSkillDetailsItem(index))
                    } else if (type == 'Refer') {
                        dispatch(deleteReferenceDetailsItem(index))
                    } else if (type == 'Inter') {
                        dispatch(deleteInterestDetailsItem(index))
                    } else if (type == 'Acti') {
                        dispatch(deleteActivitiesDetailsItem(index))
                    } else if (type == 'Awrd') {
                        dispatch(deleteAwardsDetailsItem(index))
                    } else if (type == 'Lang') {
                        dispatch(deleteLangsDetailsItem(index))
                    } else {
                        dispatch(deleteProjectDetailsItem(index))
                    }


                }}>

                    <Icon
                        name='delete'
                        type='antdesign'
                        color='#000'
                        size={25}
                    />
                </TouchableOpacity>

                <TouchableOpacity style={{ marginTop: 22 }} onPress={() => {
                    if (type == 'Educ') {
                        navigation.navigate('EduInput', { item: item, index: index, })
                    } else if (type == 'Exp') {
                        navigation.navigate('ExpInput', { item: item, index: index })
                    } else if (type == 'Skill') {
                        navigation.navigate('SkillInput', { item: item, index: index })
                    } else if (type == 'Refer') {
                        navigation.navigate('RefInput', { item: item, index: index, from: 'fro' })
                    } else if (type == 'Proj') {
                        navigation.navigate('ProjInput', { item: item, index: index })
                    } else if (type == 'Acti') {
                        navigation.navigate('ActivitiesInput', { item: item, index: index, from: 'fro' })
                    } else if (type == 'Awrd') {
                        navigation.navigate('AwardsInput', { item: item, index: index })
                    } else if (type == 'Lang') {
                        navigation.navigate('LangsInput', { item: item, index: index })
                    } else {
                        navigation.navigate('InterestInput', { item: item, index: index })

                    }
                }}>

                    <Icon
                        name='edit'
                        type='antdesign'
                        color='#000'
                        size={25}
                    />
                </TouchableOpacity>
            </View>
        </View >
    )
}

export default ListItemCard;