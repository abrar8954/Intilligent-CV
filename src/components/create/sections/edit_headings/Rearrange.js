import { View, Text, TouchableOpacity, ScrollView } from 'react-native'
import React, { useState } from 'react'
import { Icon } from '@rneui/themed';
import LinearGradient from 'react-native-linear-gradient';
import DraggableFlatList, { ScaleDecorator, } from "react-native-draggable-flatlist"
import { useSelector } from 'react-redux';
import { GestureHandlerRootView } from 'react-native-gesture-handler';


const Rearrange = () => {
    const value = 'Touch and Drag the title to rearrange the sections. The order wil be reflected only in the resume/cv templates and not in the profile page.'

    const dataRearrange = useSelector(state => state.reducerSections.rearrange);
    const [data, setData] = useState(dataRearrange);
    console.log('dataRearrange: ', dataRearrange);

    const renderItem = ({ item, drag, isActive }) => {
        console.log('item: ', item);
        return (
            <ScaleDecorator>
                <TouchableOpacity
                    onLongPress={drag}
                    disabled={isActive}
                >
                    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 30, paddingBottom: 22, paddingHorizontal: 18 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                            <Icon
                                name='sort'
                                type='font-awesome'
                                color='#BDBDBD'
                                size={24}
                            />
                            <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', marginLeft: 17, }}>{item.label}</Text>
                        </View>

                        <Icon
                            name='edit'
                            type='font-awesome'
                            color='#707B7F'
                            size={24}
                        />
                    </View>
                </TouchableOpacity>
            </ScaleDecorator>
        );
    };


    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <ScrollView style={{ flex: 1, backgroundColor: '#fff' }} showsVerticalScrollIndicator={false}>
                <View style={{
                    width: '95%', height: 765, backgroundColor: '#fff', marginTop: 15, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
                    shadowOpacity: 1,
                    shadowRadius: 10,
                    elevation: 8,
                    shadowColor: "grey",
                    marginBottom: 30

                }}>
                    <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#2690ED', '#6144BB']} style={{ height: 50, backgroundColor: 'red', borderTopRightRadius: 15, borderTopLeftRadius: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 8 }}>
                        <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff', }}>Rearrange / Edit Headings</Text>
                    </LinearGradient>

                    <DraggableFlatList
                        data={data}
                        onDragEnd={({ data }) => setData(data)}
                        keyExtractor={(item) => item.key}
                        renderItem={renderItem}
                        scrollEnabled={false}
                    />


                    <TouchableOpacity style={{ marginTop: 20 }} onPress={() => {setData(dataRearrange)}}>
                        <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#2690ED', '#6144BB']} style={{ width: 130, height: 40, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center', borderRadius: 30, alignSelf: 'center', flexDirection: 'row', }}>

                            <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff', marginLeft: 10 }}>Reset Order</Text>
                        </LinearGradient>
                    </TouchableOpacity>


                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Medium', lineHeight: 21.09, color: '#000', marginLeft: 15, marginTop: 22 }}>Note: <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', }}>{value}</Text></Text>

                </View>

            </ScrollView>

        </GestureHandlerRootView>

    )
}

export default Rearrange;