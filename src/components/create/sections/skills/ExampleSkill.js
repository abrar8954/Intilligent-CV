import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import LinearGradient from 'react-native-linear-gradient';

const ExampleSkill = () => {
   
    const example1 = ['Sales', 'Team building', 'Problem Solving', 'Decision Making'];
    const example2 = ['HTML (Level 5)', 'JAVA (Level 4)', 'Oracle (Level 2)'];
    const do_strings = ['Skills are extremely important to match with the job description', 'Include Language Skills also', 'Do Include Soft Skills'];
    const dont_strings = ['Don\'t Include Obvious Skills', 'Don\'t type like paragraphs.',];
    const help_strings = ['Intermediate', 'Advanced', 'Expert'];

    return (
        <ScrollView style={{ flex: 1, backgroundColor: '#fff' }} showsVerticalScrollIndicator={false}>


            <View style={{
                width: '95%', height: 210, backgroundColor: '#fff', marginTop: 15, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 1,
                shadowRadius: 10,
                elevation: 8,
                shadowColor: "grey",
                marginBottom: 15

            }}>
                <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#2690ED', '#6144BB']} style={{ height: 60, backgroundColor: 'red', borderTopRightRadius: 15, borderTopLeftRadius: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 8 }}>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff', }}>Example 1</Text>
                </LinearGradient>

                <View style={{ paddingTop: 18 }}>


                    {example1.map((item, index) => (
                        <Text key={index} style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 10 }}>{item}</Text>
                    ))}


                </View>


            </View>

            <View style={{
                width: '95%', height: 410, backgroundColor: '#fff', marginTop: 15, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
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
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 24 }}>In creative resumes, to represent skills visually using bar graphs or charts, levels are used.</Text>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Medium', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 10 }}>Level 1,2 <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 10 }}> Beginner</Text></Text>
                    {help_strings.map((item, index) => (
                        <Text key={index} style={{ fontSize: 18, fontFamily: 'Roboto-Medium', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 15 }}>Level {index + 2} <Text key={index} style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 10 }}>  {item}</Text></Text>
                    ))}

                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginTop: 24 }}>So, select the levels accordingly when you fill the data.</Text>

                </View>


            </View>

            <View style={{
                width: '95%', height: 210, backgroundColor: '#fff', marginTop: 15, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 1,
                shadowRadius: 10,
                elevation: 8,
                shadowColor: "grey",
                marginBottom: 15

            }}>
                <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#2690ED', '#6144BB']} style={{ height: 60, backgroundColor: 'red', borderTopRightRadius: 15, borderTopLeftRadius: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 8 }}>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff', }}>Example 2</Text>
                </LinearGradient>

                <View style={{ paddingTop: 18 }}>


                    {example2.map((item, index) => (
                        <Text key={index} style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 10 }}>{item}</Text>
                    ))}


                </View>


            </View>

            <View style={{
                width: '95%', height: 410, backgroundColor: '#fff', marginTop: 15, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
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
                        <Text key={index} style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 22, marginBottom: 15 }}>{item}</Text>
                    ))}


                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Medium', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 20, marginTop: 24 }}>Don't</Text>
                   

                    {dont_strings.map((item, index) => (
                        <Text key={index} style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 22, marginBottom: 15 }}>{item}</Text>
                    ))}
                </View>


            </View>

        </ScrollView>

    )
}

export default ExampleSkill;