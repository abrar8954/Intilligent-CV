import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import { Icon } from '@rneui/themed';
import LinearGradient from 'react-native-linear-gradient';

const ExampleExp = () => {

    const exp_strings1 = ['Start with your current or most recent job. (in reverse order)', 'Write work  experience section so that it\'s relevant to ypur target job.',
        , 'Include only paid work (full-time, part-time, self-employment, iternships, etc.)', 'Your job title, Company name, location, Dates worked are compulsory.', 'Include a brief description with inportant tasks and achievements.'];
    const exp_strings2 = ['Sales Associate', 'Kohl\'s, Mentor, Ohio', 'May 2009 - Present', 'Greeted customers and made them feel welcome, operated cash register, stocked and organized the men\'s department.'];
    const do_strings = ['Tailor Your Work Experience Section to Each Job', 'Job Description should be 2 to 3 line or it should be list', 'Your Resume / CV should be 1 page or 2 page if you have more experience.', 'Job description is optional for older or irrelavent work experience to applied job', 'Do Check Grammer, Punctuation, and Spellinng']
    const dont_strings = ['Dont\'t Put Too Much Info in Your Work Experience Scetion', 'Don\'t Use Multiple Fonts or Colors']

    return (
        <ScrollView style={{ flex: 1, backgroundColor: '#fff' }} showsVerticalScrollIndicator={false}>

            <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 28.09, color: '#707B7F', marginHorizontal: 17, marginTop: 12, textAlign: 'left', marginBottom: 18 }}>If you have previous work experience, this is the most important section for you.</Text>

            {exp_strings1.map((item, index) => (
                <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', marginHorizontal: 27, marginBottom: 15, }}>{index + 1}.  {item}</Text>
            ))}


            <View style={{
                width: '95%', height: 300, backgroundColor: '#fff', marginTop: 15, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 1,
                shadowRadius: 10,
                elevation: 8,
                shadowColor: "grey",
                marginBottom: 15

            }}>

                <View style={{ paddingTop: 18 }}>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, }}>ADMINISTRATIVE ASSISSTANT</Text>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 24, marginTop: 5 }}>Red Fox / Fairfax, VA/ 2010 - 2013</Text>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#707B7F', marginLeft: 30, marginRight: 17, marginBottom: 15 }}>Managed an active calender of appointments, filed expense reports, and composed and prepared confidential correspondence</Text>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#707B7F', marginLeft: 27, marginRight: 17, }}>Handled all domestic and international travel reservations, cutting the company's travel expenses by 12%</Text>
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
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, }}>EXECUTIVE ASSISSTANT</Text>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 24, marginTop: 5 }}>Paxway, Inc / Fairfax, VA / 2013 - Present</Text>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#707B7F', marginLeft: 30, marginRight: 17, marginBottom: 15 }}>Manage and prioritize our partners' schedulescto ensure tat thier time is focused on critical, strategic issues</Text>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#707B7F', marginLeft: 27, marginRight: 17, }}>Coordinate communications, track and follow up on requests, and identify those of importance which require immediate attention</Text>
                </View>


            </View>


            <View style={{
                width: '95%', height: 200, backgroundColor: '#fff', marginTop: 20, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 1,
                shadowRadius: 10,
                elevation: 8,
                shadowColor: "grey",
                marginBottom: 8

            }}>

                <View style={{ paddingTop: 18 }}>

                    {exp_strings2.map((item, index) => (
                        <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 10 }}>{item}</Text>
                    ))}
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
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, }}>Literature Instructer</Text>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginTop: 5 }}>2015-present</Text>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginRight: 17, marginTop: 5, marginBottom: 24, }}>Department of English, University of Illinois</Text>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#707B7F', marginLeft: 27, marginRight: 17, marginBottom: 15, }}>Instructor of record for two sections of literature, including Major American Authors and Introduction to Poverty per semester.</Text>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#707B7F', marginLeft: 27, marginRight: 17, }}>Integrated multimedia and humanities approaches to teaching literature using film and instructional technology.</Text>
                </View>


            </View>


            <View style={{
                width: '95%', height: 570, backgroundColor: '#fff', marginTop: 15, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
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
                        <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 10, }}>{item}</Text>
                    ))}

                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Medium', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 20, marginTop: 24 }}>Don't</Text>

                    {dont_strings.map((item, index) => (
                        <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 10, }}>{item}</Text>
                    ))}
                </View>


            </View>


            <View style={{
                width: '95%', height: 150, backgroundColor: '#fff', marginTop: 20, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 1,
                shadowRadius: 10,
                elevation: 8,
                shadowColor: "grey",
                marginBottom: 25

            }}>

                <View style={{ paddingTop: 18 }}>

                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginTop: 10 }}>This section name can e Experience, Work Experience, Employment History or Work History. You can rename it as per your requirements</Text>

                </View>
            </View>



        </ScrollView>

    )
}

export default ExampleExp;