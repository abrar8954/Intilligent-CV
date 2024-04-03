import { View, Text, TextInput, TouchableOpacity, } from 'react-native'
import { Icon } from '@rneui/themed';
import LinearGradient from 'react-native-linear-gradient';
import React from 'react'

const EducItemCard = ({dispatch, educAllDetails, course, school, grade, year, index, item}) => {
    
    return (
        <View style={{
            width: '95%', height: 438, backgroundColor: '#fff', marginTop: 15, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 1,
            shadowRadius: 10,
            elevation: 8,
            shadowColor: "grey",
            marginBottom: 8

        }}>
            <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#34BBCE', '#4664BE']} style={{ height: 50, backgroundColor: 'red', borderTopRightRadius: 15, borderTopLeftRadius: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 8 }}>
                <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff', }}>Education 1</Text>
                <TouchableOpacity onPress={() => { dispatch() }}>
                    <Icon
                        name='delete'
                        type='antdesign'
                        color='#fff'
                        size={20}
                    />
                </TouchableOpacity>
            </LinearGradient>

            <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginLeft: 10, marginTop: 14 }}>Course / Degree</Text>
            <TextInput style={{ width: '95%', height: 45, borderWidth: 0.8, borderColor: '#9AA9B1', alignSelf: 'center', marginTop: 5, paddingLeft: 15, borderRadius: 5 }} value={educAllDetails[index].course} placeholder='Software Engineering' onChangeText={(txt) => {
                course(txt)
            }} />

            <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginLeft: 10, marginTop: 25 }}>School / University</Text>
            <TextInput style={{ width: '95%', height: 45, borderWidth: 0.8, borderColor: '#9AA9B1', alignSelf: 'center', marginTop: 5, paddingLeft: 15, borderRadius: 5 }} placeholder='Abbottabad Uni' onChangeText={(txt) => {
               school(txt)
            }} />

            <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginLeft: 10, marginTop: 25 }}>Grade / Score</Text>
            <TextInput style={{ width: '95%', height: 45, borderWidth: 0.8, borderColor: '#9AA9B1', alignSelf: 'center', marginTop: 5, paddingLeft: 15, borderRadius: 5 }} placeholder='3.5 CGPA' onChangeText={(txt) => {
                grade(txt)
            }} />

            <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginLeft: 10, marginTop: 25 }}>Year</Text>
            <TextInput style={{ width: '95%', height: 45, borderWidth: 0.8, borderColor: '#9AA9B1', alignSelf: 'center', marginTop: 5, paddingLeft: 15, borderRadius: 5 }} keyboardType='numeric' placeholder='2023' onChangeText={(txt) => {
                year(txt)
            }} />
        </View>
    )
}

export default EducItemCard