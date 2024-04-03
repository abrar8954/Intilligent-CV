import { View, Text, Image, TextInput, TouchableOpacity, ScrollView } from 'react-native'
import React from 'react'
import { Icon } from '@rneui/themed';
import LinearGradient from 'react-native-linear-gradient';

const ExampleAwards = () => {
   
    const do_strings = ['Achievements come in different forms.', 'Include your certifications.', 'Emphasize on numbers rather than just details',]
    const dont_strings = ['Dont\'t leave out non-work related achievements.',]

    return (
        <ScrollView style={{ flex: 1, backgroundColor: '#fff' }} showsVerticalScrollIndicator={false}>


            <View style={{
                width: '95%', height: 300, backgroundColor: '#fff', marginTop: 15, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 1,
                shadowRadius: 10,
                elevation: 8,
                shadowColor: "grey",
                marginBottom: 15

            }}>

                <View style={{ paddingTop: 18 }}>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#a5afb7', marginLeft: 17,  marginBottom: 22}}>ADMINISTRATIVE ASSISSTANT</Text>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#707B7F', marginLeft: 30, marginRight: 17, marginBottom: 15 }}>•  Created a more efficient Word database for forms, letters and documents, which decreased production time by 20%.</Text>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#707B7F', marginLeft: 27, marginRight: 17, }}>•  Instituted systems and procedures for general accounting and human resource functions, which brought more consistency and reduced mistakes.</Text>
                </View>


            </View>

            <View style={{
                width: '95%', height: 300, backgroundColor: '#fff', marginTop: 15, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 1,
                shadowRadius: 10,
                elevation: 8,
                shadowColor: "grey",
                marginBottom: 15

            }}>

                <View style={{ paddingTop: 18 }}>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#a5afb7', marginLeft: 17, marginBottom: 22}}>Marketing Manager</Text>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#707B7F', marginLeft: 30, marginRight: 17, marginBottom: 15 }}>•  Promoted company and increased sales by coordinating and attending trade shows.</Text>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#707B7F', marginLeft: 27, marginRight: 17, }}>•  Assissted and arranged meetings between EVPs and their 200+ departmental employees.</Text>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#707B7F', marginLeft: 27, marginRight: 17, }}>•  Trained new sales representatives.</Text>
                </View>


            </View>


            <View style={{
                width: '95%', height: 400, backgroundColor: '#fff', marginTop: 15, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 1,
                shadowRadius: 10,
                elevation: 8,
                shadowColor: "grey",
                marginBottom: 15

            }}>
                <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#2690ED', '#6144BB']} style={{ height: 60, backgroundColor: 'red', borderTopRightRadius: 15, borderTopLeftRadius: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 8 }}>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff', }}>Help</Text>
                </LinearGradient>

                <View style={{ paddingTop: 18 }}>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Medium', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 20 }}>Do</Text>
                 
                    {do_strings.map((item, index) => (
                         <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 10, }}>• {item}</Text>
                    ))}

                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Medium', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 20, marginTop: 24 }}>Don't</Text>

                    {dont_strings.map((item, index) => (
                        <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 10, }}>• {item}</Text>
                    ))}
                </View>


            </View>




        </ScrollView>

    )
}

export default ExampleAwards;