import { StyleSheet, Text, View, Image, TouchableOpacity, ScrollView } from 'react-native'
import React, { useEffect, useState } from 'react'
import LinearGradient from 'react-native-linear-gradient';
import { icons } from '../../../assets';
import { useNavigation } from '@react-navigation/native';
import ProfileCard from '../../reusable_components/components_cards/ProfileCard';
import CustHeader from '../../reusable_components/CustHeader';
import { useDispatch, useSelector, connect } from 'react-redux';
import axios from 'axios';
import Spinner from 'react-native-loading-spinner-overlay';
import { bindActionCreators } from 'redux';
import { fetchresumeData } from '../../../redux/actions';
import auth from '@react-native-firebase/auth';
import database from '@react-native-firebase/database';
import { userAnalyticsActionAuth, userAnalyticsActionWithoutAuth } from '../../../utilies/helper';


const Profile = (props) => {
    const navigation = useNavigation();
    const [data, setData] = useState({});
    const [loadSpinner, setLoadSpinner] = useState(false);
    const [user, setUser] = useState('');
    const [initializing, setInitializing] = useState(true);
    const allDetails = useSelector(state => state.reducerSections);
    // console.log('allDetails1: ', allDetails);

    useEffect(() => {

        const subscriber = auth().onAuthStateChanged(onAuthStateChanged);
        return subscriber; // unsubscribe on unmount
    }, []);

    function onAuthStateChanged(user) {
        setUser(user);
        if (initializing) setInitializing(false);
    }

    const addMoreSec = useSelector(state => state.reducerSections.addMoreSection);
    const apiUrl = 'https://api.openai.com/v1/engines/text-davinci-002/completions'
    const apiUrlTemplates = 'http://192.168.0.104/cv-maker/get-all-templates'

    const apiKey = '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';
    const randomId = database().ref('/randomData').push().key + 'withoutauth';


    const prompt = `Make Resume for me with this information and add more detail in these below fields: Experience: Company Name: ${allDetails.experience[0]?.compName} Job Title: ${allDetails.experience[0]?.jobTitle} 
    Start Date: ${allDetails.experience[0]?.startDate} End Date: ${allDetails.experience[0]?.endDate} Details: ${allDetails.experience[0]?.details}, 
    Objective: Paragraph:  ${allDetails.objective.paraObjective}, Projects: Title:  ${allDetails.projects[0]?.title} 
    Description: ${allDetails.projects[0]?.desc} Title:  ${allDetails.projects[1]?.title} Description: ${allDetails.projects[1]?.desc}, 
    Skills: Skill 1: ${allDetails.skills[0]?.skillInfo} Skill 2: ${allDetails.skills[1]?.skillInfo} Skill 3: ${allDetails.skills[2]?.skillInfo} 
    Skill 4: ${allDetails.skills[3]?.skillInfo}, Education: Course: ${allDetails.education[0]?.course} University/School: ${allDetails.education[0]?.school} Grade/Score: ${allDetails.education[0]?.grade} 
    Year: ${allDetails.education[0]?.year} Personal Detail: Name: ${allDetails.personalDetails.name} Address: ${allDetails.personalDetails.address} Email: ${allDetails.personalDetails.email} 
    Phone: ${allDetails.personalDetails.phone} Reference: Refree’s Name: ${allDetails.reference[0]?.refreeNme} Job Title: ${allDetails.reference[0]?.jobTitle} Company Name: ${allDetails.reference[0]?.compNme} 
    Email: ${allDetails.reference[0]?.phone} Phone: ${allDetails.reference[0]?.email}.`;

    // console.log(prompt);



    const objective_prompt = `Education: 
    Course: ${allDetails.education[0]?.course}
    University/School: ${allDetails.education[0]?.school}
    Grade/Score: ${allDetails.education[0]?.grade}
    Year: ${allDetails.education[0]?.year}
    
    Experience: 
    Company Name: ${allDetails.experience[0]?.compName}
    Job Title: ${allDetails.experience[0]?.jobTitle}
    Start Date: ${allDetails.experience[0]?.startDate}
    End Date: ${allDetails.experience[0]?.endDate}
    Details: ${allDetails.experience[0]?.details}
    
    Skills: 
    Skill 1: ${allDetails.skills[0]?.skillInfo}
    Skill 2: ${allDetails.skills[1]?.skillInfo}
    Skill 3: ${allDetails.skills[2]?.skillInfo} 
    
    Generate objective paragraph for above information.`
    // console.log(objective_prompt);


    const experience_prompt = `Experience: 
    Company Name: ${allDetails.experience[0]?.compName}
    Job Title: ${allDetails.experience[0]?.jobTitle}
    Start Date: ${allDetails.experience[0]?.startDate}
    End Date: ${allDetails.experience[0]?.endDate}
    
    Generate paragraph with above detail`
    // console.log(experience_prompt);


    // const skills_prompt = `Skills: 
    // Skill 1: React Native 
    // Skill 2: React
    // Skill 3: Javascript 
    // Generate little paragraph for all above skills?`
    // console.log(skills_prompt);


    const project_prompt = `Education: 
    Course: ${allDetails.education[0]?.course}
    University/School: ${allDetails.education[0]?.school}
    Grade/Score: ${allDetails.education[0]?.grade}
    Year: ${allDetails.education[0]?.year}
    
    Experience: 
    Company Name: ${allDetails.experience[0]?.compName}
    Job Title: ${allDetails.experience[0]?.jobTitle}
    Start Date: ${allDetails.experience[0]?.startDate}
    End Date: ${allDetails.experience[0]?.endDate}
    Details: ${allDetails.experience[0]?.details}
    
    Skills: 
    Skill 1: ${allDetails.skills[0]?.skillInfo}
    Skill 2: ${allDetails.skills[1]?.skillInfo}
    Skill 3: ${allDetails.skills[2]?.skillInfo}

    Projects: 
    Project 1 Title:  ${allDetails.projects[0]?.title}
    Project 2 Title: ${allDetails.projects[1]?.title}

    Generate paragraph for above information.?`
    // console.log(project_prompt);


    const handleSend = async () => {

        try {
            const response = await axios.post(
                apiUrl,
                {
                    prompt: objective_prompt,
                    max_tokens: 1024,
                    temperature: 0.5
                },
                {
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${apiKey}`,
                    },
                }

            );

            const text = response.data.choices[0].text;
            console.log('text: ', text);

        } catch (error) {
            console.error('Error generating:', error);
        }


        try {
            const response = await axios.post(
                apiUrl,
                {
                    prompt: experience_prompt,
                    max_tokens: 1024,
                    temperature: 0.5
                },
                {
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${apiKey}`,
                    },
                }

            );

            const text = response.data.choices[0].text;
            console.log('text: ', text);

        } catch (error) {
            console.error('Error generating:', error);
        }


        // try {
        //     const response = await axios.post(
        //         apiUrl,
        //         {
        //             prompt: skills_prompt,
        //             max_tokens: 1024,
        //             temperature: 0.5
        //         },
        //         {
        //             headers: {
        //                 'Content-Type': 'application/json',
        //                 'Authorization': `Bearer ${apiKey}`,
        //             },
        //         }

        //     );

        //     const text = response.data.choices[0].text;
        //     console.log('text: ', text);

        // } catch (error) {
        //     console.error('Error generating:', error);
        // }


        try {
            const response = await axios.post(
                apiUrl,
                {
                    prompt: project_prompt,
                    max_tokens: 1024,
                    temperature: 0.5
                },
                {
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${apiKey}`,
                    },
                }

            );

            const text = response.data.choices[0].text;
            console.log('text: ', text);

        } catch (error) {
            console.error('Error generating:', error);
        }
    }

    useEffect(() => {
        console.log('data: ', data);
        setLoadSpinner(false)
        if (data.length > 0) {
            navigation.navigate('ChooseTemplate', { dataTemplates: data })
        }
    }, [data])

    const getTemplates = async () => {

        setLoadSpinner(true)
        console.log('templates.arrayBuffer: ');

        try {
            const response = await fetch('http://192.168.1.6:3030/cv-maker/get-all-templates');
            const templates = await response.json();

            console.log('templates.arrayBuffer: ', templates);

            setData(templates);



        } catch (error) {
            console.error('Error fetching data:', error);
        }

    }


    return (
        <View style={{ flex: 1 }}>

            <CustHeader nme={'Profile'} />

            <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1, backgroundColor: '#fff', paddingTop: 27, marginBottom: 55 }}>

                <View style={{ flex: 1, paddingBottom: 35 }}>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#7C7C7C', marginLeft: 25, }}>Sections</Text>
                    <View style={{ borderBottomWidth: 0.2, borderColor: '#7C7C7C', width: '85%', alignSelf: 'flex-end', marginRight: 25, marginTop: 5, marginBottom: 15 }} />
                    <ProfileCard icon={icons.personnel} txt={'Personal Details'} onPress={() => {
                        userAnalyticsActionWithoutAuth('Personal Details', randomId, 'Profile',)

                        if (auth()?.currentUser?.uid) {
                            userAnalyticsActionAuth('Personal Details', auth()?.currentUser?.uid, 'Profile',)
                        }
                        navigation.navigate('PersonalDetails')
                    }} />
                    <ProfileCard icon={icons.education} txt={'Education'} onPress={() => {
                        userAnalyticsActionWithoutAuth('Education', randomId, 'Profile',)

                        if (auth()?.currentUser?.uid) {
                            userAnalyticsActionAuth('Education', auth()?.currentUser?.uid, 'Profile',)
                        }
                        navigation.navigate('Education')
                    }} />
                    <ProfileCard icon={icons.experience} txt={'Experience'} onPress={() => {
                        userAnalyticsActionWithoutAuth('Experience', randomId, 'Profile',)

                        if (auth()?.currentUser?.uid) {
                            userAnalyticsActionAuth('Experience', auth()?.currentUser?.uid, 'Profile',)
                        }
                        navigation.navigate('Experience')
                    }} />
                    <ProfileCard icon={icons.skills} txt={'Skills'} onPress={() => {
                        userAnalyticsActionWithoutAuth('Personal Details', randomId, 'Profile',)

                        if (auth()?.currentUser?.uid) {
                            userAnalyticsActionAuth('Personal Details', auth()?.currentUser?.uid, 'Profile',)
                        }
                        navigation.navigate('Skills')
                    }} />
                    <ProfileCard icon={icons.objective} txt={'Objective'} onPress={() => {
                        userAnalyticsActionWithoutAuth('Objective', randomId, 'Profile',)

                        if (auth()?.currentUser?.uid) {
                            userAnalyticsActionAuth('Objective', auth()?.currentUser?.uid, 'Profile',)
                        }
                        navigation.navigate('Objective')
                    }} />
                    {
                        addMoreSec.reference &&
                        <ProfileCard icon={icons.reference} txt={'Reference'} onPress={() => {
                            userAnalyticsActionWithoutAuth('Reference', randomId, 'Profile',)
                            if (auth()?.currentUser?.uid) {
                                userAnalyticsActionAuth('Reference', auth()?.currentUser?.uid, 'Profile',)
                            }
                            navigation.navigate('Reference')
                        }} />
                    }

                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#7C7C7C', marginLeft: 25, marginTop: 35 }}>More Sections</Text>
                    <View style={{ borderBottomWidth: 0.2, borderColor: '#7C7C7C', width: '85%', alignSelf: 'flex-end', marginRight: 25, marginTop: 5, marginBottom: 15 }} />
                    {
                        addMoreSec.interests &&
                        <ProfileCard icon={icons.interest} txt={'Interests'} onPress={() => {
                            userAnalyticsActionWithoutAuth('Interests', randomId, 'Profile',)

                            if (auth()?.currentUser?.uid) {
                                userAnalyticsActionAuth('Interests', auth()?.currentUser?.uid, 'Profile',)
                            }
                            navigation.navigate('Interests')
                        }} />
                    }

                    {
                        addMoreSec.activities &&
                        <ProfileCard icon={icons.activity} txt={'Activities'} onPress={() => {
                            userAnalyticsActionWithoutAuth('Activities', randomId, 'Profile',)

                            if (auth()?.currentUser?.uid) {
                                userAnalyticsActionAuth('Activities', auth()?.currentUser?.uid, 'Profile',)
                            }
                            navigation.navigate('Activities')
                        }} />
                    }

                    {
                        addMoreSec.achievement_awards &&
                        <ProfileCard icon={icons.award} txt={'Achievements and Awards'} onPress={() => {
                            userAnalyticsActionWithoutAuth('Achievements and Awards', randomId, 'Profile',)

                            if (auth()?.currentUser?.uid) {
                                userAnalyticsActionAuth('Achievements and Awards', auth()?.currentUser?.uid, 'Profile',)
                            }
                            navigation.navigate('Awards')
                        }} />
                    }

                    {
                        addMoreSec.languages &&
                        <ProfileCard icon={icons.language} txt={'Languages'} onPress={() => {
                            userAnalyticsActionWithoutAuth('Languages', randomId, 'Profile',)

                            if (auth()?.currentUser?.uid) {
                                userAnalyticsActionAuth('Languages', auth()?.currentUser?.uid, 'Profile',)
                            }
                            navigation.navigate('Languages')
                        }} />
                    }

                    {
                        addMoreSec.projects &&
                        <ProfileCard icon={icons.projects} txt={'Projects'} onPress={() => {
                            userAnalyticsActionWithoutAuth('Projects', randomId, 'Profile',)

                            if (auth()?.currentUser?.uid) {
                                userAnalyticsActionAuth('Projects', auth()?.currentUser?.uid, 'Profile',)
                            }
                            navigation.navigate('Projects')
                        }} />
                    }

                    {
                        addMoreSec.coverLetter &&
                        <ProfileCard icon={icons.letter} txt={'Cover Letter'} onPress={() => {
                            userAnalyticsActionWithoutAuth('Cover Letter', randomId, 'Profile',)

                            if (auth()?.currentUser?.uid) {
                                userAnalyticsActionAuth('Cover Letter', auth()?.currentUser?.uid, 'Profile',)
                            }
                            navigation.navigate('CoverLetter')
                        }} />
                    }

                    <ProfileCard icon={icons.add} txt={'Add More Section'} onPress={() => { navigation.navigate('AddMoreSection') }} />

                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#7C7C7C', marginLeft: 25, marginTop: 35 }}>Manage Sections</Text>
                    <View style={{ borderBottomWidth: 0.2, borderColor: '#7C7C7C', width: '85%', alignSelf: 'flex-end', marginRight: 25, marginTop: 5, marginBottom: 15 }} />
                    <ProfileCard icon={icons.edit} txt={'Rearrange/Edit Headings'} onPress={() => {

                        userAnalyticsActionWithoutAuth('Rearrange/Edit Headings', randomId, 'Profile',)
                        if (auth()?.currentUser?.uid) {
                            userAnalyticsActionAuth('Rearrange/Edit Headings', auth()?.currentUser?.uid, 'Profile',)
                        }
                        navigation.navigate('EditHeadings')
                    }} />
                    {
                        user ? <ProfileCard icon={icons.recent} txt={'Recent CV\'s'} onPress={() => { navigation.navigate('Recent', { resumeImgs: data }) }} /> : <></>
                    }

                    <ProfileCard icon={icons.help} txt={'Help'} onPress={() => {
                        userAnalyticsActionWithoutAuth('Help', randomId, 'Profile',)
                        if (auth()?.currentUser?.uid) {
                            userAnalyticsActionAuth('Help', auth()?.currentUser?.uid, 'Profile',)
                        }
                        navigation.navigate('Help')
                    }} />
                </View>

            </ScrollView>

            <TouchableOpacity style={{ backgroundColor: '#34BBCE', position: 'absolute', bottom: 0, width: '100%' }} onPress={

                () => {
                    userAnalyticsActionWithoutAuth('View CV', randomId, 'Profile',)

                    if (auth()?.currentUser?.uid) {
                        userAnalyticsActionAuth('View CV', auth()?.currentUser?.uid, 'Profile',)
                    }
                    getTemplates()
                }

            }>
                <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#34BBCE', '#4664BE']} style={{
                    height: 55, backgroundColor: '#fff', flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '100%'
                }}>
                    <Image source={icons.eye} style={{ width: 28, height: 28, tintColor: '#fff', marginLeft: 15 }} />
                    <Text style={{ fontSize: 21, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff', marginLeft: 10 }}>View CV</Text>
                </LinearGradient>
            </TouchableOpacity>

            <Spinner
                visible={loadSpinner}
                textContent={'Loading...'}
                textStyle={{ color: '#34BBCE' }}
            />
        </View>
    )
}

const mapStateToProps = (store) => ({
    resumeData: store.reducerFirebase.resumeData,


})

const mapDispatchProps = (dispatch) => bindActionCreators({ fetchresumeData }, dispatch);
export default connect(mapStateToProps, mapDispatchProps)(Profile);




