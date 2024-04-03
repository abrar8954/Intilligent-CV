import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import LinearGradient from 'react-native-linear-gradient';

const ExampleRef = () => {

    const ref_strings1 = ['Georgette Browning', 'Administrative Manager', 'BDL Company', 'gbrowing@gmail.com'];
    const ref_strings2 = ['Karen Dolan', 'Human Resources Manager', 'XYZ Company', 'kdolan@gmail.com'];
    const do_strings = ['Choose the right reference, one who knows your abilities and work ethic well', 'Makesure your references details are correct and up to date with their full name contact numbers', 'Graduation date is optional if you earned it more than five years ago'];
    const dont_strings = ['Don\'t include your GPA / exam mark if it is very low.', 'Don\'t embelish or falsify things.',];
    return (
        <ScrollView style={{ flex: 1, backgroundColor: '#fff' }} showsVerticalScrollIndicator={false}>

            <View style={{
                width: '95%', height: 160, backgroundColor: '#fff', marginTop: 20, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 1,
                shadowRadius: 10,
                elevation: 8,
                shadowColor: "grey",
                marginBottom: 8

            }}>

                <View style={{ paddingTop: 18 }}>

                    {ref_strings1.map((item, index) => (
                        <Text key={index} style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 10 }}>{item}</Text>
                    ))}

                </View>
            </View>



            <View style={{
                width: '95%', height: 160, backgroundColor: '#fff', marginTop: 20, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 1,
                shadowRadius: 10,
                elevation: 8,
                shadowColor: "grey",
                marginBottom: 8

            }}>

                <View style={{ paddingTop: 18 }}>

                    {ref_strings2.map((item, index) => (
                        <Text key={index} style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 10 }}>{item}</Text>
                    ))}

                </View>
            </View>




            <View style={{
                width: '95%', height: 470, backgroundColor: '#fff', marginTop: 15, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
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
                        <Text key={index} style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 10 }}>{item}</Text>
                    ))}

                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Medium', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 20, marginTop: 24 }}>Don't</Text>
               
                    {dont_strings.map((item, index) => (
                        <Text key={index} style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 10 }}>{item}</Text>
                    ))}
                </View>


            </View>

        </ScrollView>

    )
}

export default ExampleRef;