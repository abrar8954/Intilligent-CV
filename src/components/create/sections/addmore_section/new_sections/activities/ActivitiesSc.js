import { View, Text, TouchableOpacity, ScrollView, Modal, FlatList } from 'react-native'
import React, { useState, useEffect } from 'react'
import { Icon } from '@rneui/themed';
import LinearGradient from 'react-native-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { useNavigation } from '@react-navigation/native';
import ListItemCard from '../../../../../../reusable_components/components_cards/ListItemCard';
import ActivitiesInput from './ActivitiesInput';

const ActivitiesSc = () => {
    const [expDetails, setExpDetails] = useState({
        compName: '',
        jobTitle: '',
        startDate: '',
        endDate: '',
        details: '',
    })
   
    const [modalVisible, setModalVisible] = useState(false);
    const navigation = useNavigation();

    const actiDetails = useSelector(state => state.reducerSections.activities);
    console.log('actiDetails: ', actiDetails);

    return (
        <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1, backgroundColor: '#fff' }}>
           
            <View style={{ display: actiDetails.length == 0 ? 'flex' : 'none', }}>
                <ActivitiesInput from={'fro'} />
            </View>


            <View style={{ flex: 1, marginBottom: 35 }}>
                <FlatList data={actiDetails} showsVerticalScrollIndicator={false} scrollEnabled={false} renderItem={({ item, index }) => {

                    return (
                        <View style={{ flex: 1, }}>
                            <ListItemCard index={index} item={item} type={'Acti'} />
                        </View>

                    )
                }} />
            </View >


            <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '', marginBottom: 35, marginTop: 15, justifyContent: 'center', display: actiDetails.length == 0 ? 'none' : 'flex' }}>
                <TouchableOpacity style={{}} onPress={() => {
                    navigation.navigate('ActivitiesInput');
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

            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => {
                    Alert.alert('Modal has been closed.');
                    setModalVisible(!modalVisible);
                }}>
                <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', }}>

                    <View style={{ width: '80%', height: '20%', backgroundColor: '#fff', borderRadius: 20, borderWidth: 2, borderColor: '#34BBCE', justifyContent: 'center' }}>






                        <View style={{ flexDirection: 'row', justifyContent: 'space-evenly', }}>
                            <TouchableOpacity style={{}} onPress={() => {
                                setModalVisible(false);
                                setExpDetails('')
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


                            <TouchableOpacity style={{}} onPress={() => {
                                setModalVisible(false);
                                navigation.goBack()
                            }}>
                                <View style={{ width: 110, height: 45, backgroundColor: 'gray', justifyContent: 'center', alignItems: 'center', borderRadius: 30, alignSelf: 'flex-end', flexDirection: 'row' }}>
                                    <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff', marginLeft: 10 }}>Cancel</Text>
                                </View>
                            </TouchableOpacity>


                        </View>


                    </View>

                </View>
            </Modal>
        </ScrollView>

    )
}

export default ActivitiesSc;