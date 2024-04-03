import { StyleSheet, Text, View, Image, StatusBar, ScrollView, Modal, Alert, TouchableOpacity, TouchableWithoutFeedback, Button, Pressable } from 'react-native'
import React, { useState, useEffect } from 'react'
import LinearGradient from 'react-native-linear-gradient';
import HomeScCard1 from '../reusable_components/components_cards/homeSc_cards/HomeScCard1';
import { icons } from '../../assets';
import HomeScCard2 from '../reusable_components/components_cards/homeSc_cards/HomeScCard2';
import HomeScCard3 from '../reusable_components/components_cards/homeSc_cards/HomeScCard3';
import { useNavigation } from '@react-navigation/native'
import Share from 'react-native-share';
import { connect, useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import auth from '@react-native-firebase/auth';
import { reload } from '../../redux/actions';
import { bindActionCreators } from 'redux';
import { userAnalyticsAction, userAnalyticsActionAuth, userAnalyticsActionWithoutAuth } from '../../utilies/helper';
import database from '@react-native-firebase/database';

// import OpenAI from "openai";
// require("dotenv").config();
// import {API_KEY} from '@env';
// import config from '../../config';


const Home = (props) => {
    const [modalVisible, setModalVisible] = useState(false);
    const [data, setData] = useState({});
    const navigation = useNavigation();
    const url = "https://awesome.contents.com/";
    const title = "Awesome Contents";
    const message = "Please check this out.";
    const allDetails = useSelector(state => state.reducerSections);
    console.log('allDetails: ', allDetails);

    const apiUrl = 'https://api.openai.com/v1/engines/text-davinci-002/completions'

    const apiKey = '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';

    const randomId = database().ref('/shopData').push().key + 'withoutauth';


    useEffect(() => {
        console.log('props.reload()');
        props.reload()
        console.log('props.reload(): ', props.resumeData);
    }, [])


    // const API_KEY = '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';

    // const apiKey = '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';



    //method 2
    // const fetchData = async (input) => {
    //     const response = await axios.post(
    //         "https://api.openai.com/v1/engines/text-davinci-002/completions",
    //         {
    //             prompt: `Complete this sentence: "${input}"`,
    //             model: 'text-davinci-003',
    //             max_tokens: 1024,
    //             temperature: 0.5
    //         },
    //         {
    //             headers: {
    //                 "Content-Type": "application/json",
    //                 "Authorization": `Bearer ${API_KEY}`,
    //             },
    //         }
    //     );
    //     console.log('response.data.choices[0].text: ', response.data.choices[0].text);
    //     return response.data.choices[0].text;
    // };


    //method 1
    // console.log('config.API_KEY: ', config.API_KEY);

    // console.log('process.env.OPEN_AI_APIKEY: ', API_KEY);
    // const openai = new OpenAI({
    //     apiKey: config.API_KEY,
    // });

    // const [prompt, setPrompt] = useState("Get some animals name");
    // const [apiResponse, setApiResponse] = useState("");
    // const [loading, setLoading] = useState(false);

    // const handleSubmit = async (e) => {

    //     setLoading(true);
    //     try {
    //         const result = await openai.chat.completions.create({
    //             model: "text-davinci-003",
    //             prompt: prompt,
    //             temperature: 0.5,
    //             max_tokens: 4000,
    //         });
    //         console.log("response", result.data.choices[0].text);
    //         setApiResponse(result?.data.choices[0].text);
    //     } catch (e) {
    //         console.log(e);
    //         setApiResponse("Something is going wrong, Please try again.");
    //     }
    //     setLoading(false);
    // };


    // async function sendPrompt(prompt) {

    //     fetch('https://api.openai.com/v1/engines/text-davinci-002/completions//send-prompt', {
    //         method: 'post',
    //         headers: {
    //             'Content-Type': 'application/json',
    //             'Authentication': `Bearer ${apiKey}`,
    //         },
    //         body: JSON.stringify({
    //             animal: prompt

    //         })
    //     })



    //     // const response = await axios.post(
    //     //     "https://api.openai.com/v1/engines/text-davinci-002/completions//send-prompt",
    //     //     {
    //     //         animal: prompt
    //     //     },
    //     //     {
    //     //         headers: {
    //     //             "Content-Type": "application/json",
    //     //             "Authorization": `Bearer ${apiKey}`,
    //     //         },
    //     //     }
    //     // );
    //     // console.log('response.data.choices[0].text: ', response.data.choices[0].text);

    // }


    const prompt = `Make me Resume with this detail: ${allDetails.education[0]?.course}, ${allDetails.education[0]?.school}, ${allDetails.education[0]?.grade},
    ${allDetails.education[0]?.year}, ${allDetails.objective.paraObjective},  ${allDetails.experience[0]?.compName},  
   ${allDetails.experience[0]?.jobTitle}, ${allDetails.experience[0]?.startDate}, ${allDetails.experience[0]?.endDate}, 
   ${allDetails.experience[0]?.details}, ${allDetails.personalDetails.address}, ${allDetails.personalDetails.email} ${allDetails.personalDetails.name}, ${allDetails.personalDetails.phone}.`;

    // console.log(prompt);





    const handleSend = async () => {
        // const prompt = `${allDetails.education.course} ${allDetails.education.school} ${allDetails.education.grade}
        //   ${allDetails.education.year} ${allDetails.objective.paraObjective}  ${allDetails.experience.compName}  
        //  ${allDetails.objective.jobTitle} ${allDetails.experience.startDate} ${allDetails.experience.endDate} 
        //  ${allDetails.experience.details} ${allDetails.personalDetails.address} ${allDetails.personalDetails.email}`;

        try {
            const response = await axios.post(
                apiUrl,
                {
                    prompt: prompt,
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
            console.log(text, '000000000000000000');
            setData({ ...data, text });
            console.log(data, 'datadata000000000000000000');
            // setTextInput('')
        } catch (error) {
            console.error('Error generating:', error);
        }
    }



    const options = {
        title,
        url,
        message,
    };


    const share = async (customOptions = options) => {
        try {
            await Share.open(customOptions);
        } catch (err) {
            console.log(err);
        }
    };

    const signOut = () => {

        auth()
            .signOut()
            .then(() => console.log('User signed out!'));
    }


    return (
        <View style={{ flex: 1 }}>
            <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#34BBCE', '#4664BE']} style={{ height: 75, justifyContent: 'center', alignItems: 'center', }}>
                <Text style={{ fontSize: 18, fontFamily: 'Roboto-Medium', lineHeight: 21.09, color: '#fff' }}>Intelligent CV</Text>
            </LinearGradient>

            <ScrollView style={{ flex: 1, paddingBottom: 10, backgroundColor: '#fff', }} showsVerticalScrollIndicator={false}>

                <View style={{ width: '100%', flexDirection: 'row', marginTop: 10, paddingHorizontal: 10, backgroundColor: '', paddingVertical: 3 }}>
                    <HomeScCard1 icon={icons.share} txt={'Share'} onPress={() => {

                        userAnalyticsActionWithoutAuth('Share', randomId, 'Home',)
                        userAnalyticsActionAuth('Share', auth()?.currentUser?.uid, 'Home',)
                        share() /*handleSend()*/
                    }} />
                    <HomeScCard1 icon={icons.like} txt={'Follow'} onPress={() => {
                        userAnalyticsActionWithoutAuth('Follow', randomId, 'Home',)

                        if (auth()?.currentUser?.uid) {
                            userAnalyticsActionAuth('Follow', auth()?.currentUser?.uid, 'Home',)
                        }
                        setModalVisible(true)
                    }} />
                    <HomeScCard1 icon={icons.notificationBell} txt={'Notifications'} onPress={() => {
                        userAnalyticsActionWithoutAuth('Notifications', randomId, 'Home',)

                        if (auth()?.currentUser?.uid) {
                            userAnalyticsActionAuth('Notifications', auth()?.currentUser?.uid, 'Home',)
                        }

                        navigation.navigate('Notifications')
                    }} />
                    <HomeScCard1 icon={icons.settingGears} txt={'Settings'} onPress={() => {
                        userAnalyticsActionWithoutAuth('Settings', randomId, 'Home',)
                        userAnalyticsActionAuth('Settings', auth()?.currentUser?.uid, 'Home',)
                        navigation.navigate('Settings')
                    }} />
                </View>


                <View style={{ width: '95%', height: 300, borderColor: 'gray', borderWidth: 1, alignSelf: 'center', marginTop: 12 }}>

                </View>


                <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#7C7C7C', marginLeft: 22, marginTop: 12 }}>Resume/CV</Text>
                <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 8, paddingHorizontal: 22 }}>

                    <HomeScCard2 icon={icons.create} txt={'Create'} onPress={() => {

                        if (auth()?.currentUser?.uid) {
                            userAnalyticsActionAuth('Create', auth()?.currentUser?.uid, 'Home',)
                        }
                        userAnalyticsActionWithoutAuth('Create', randomId, 'Home',)

                        navigation.navigate('Profile')
                    }} />
                    {/* <Pressable onPress={() => { navigation.navigate('Profile') }} style={({ pressed }) => [
                        {
                            backgroundColor: pressed ? '#e8e1e1' : '#fff',
                        },
                        {
                            width: '50%', height: 110, justifyContent: 'center', alignItems: 'center', borderRadius: 10, shadowColor: "grey",
                            shadowOffset: { width: 0, height: 0 },
                            shadowOpacity: 1,
                            shadowRadius: 10,
                            elevation: 8,
                            marginBottom: 15,
                            marginHorizontal: 3
                        }
                    ]} >
                        <Image source={icons.create} style={{ width: 40, height: 40, tintColor: '#26B7D1' }} />
                        <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#9F9F9F', marginTop: 10 }}>Create</Text>
                    </Pressable> */}
                    <HomeScCard2 icon={icons.download} txt={'Downloads'} onPress={() => {
                        userAnalyticsActionWithoutAuth('Downloads', randomId, 'Home',)
                        if (auth()?.currentUser?.uid) {
                            userAnalyticsActionAuth('Downloads', auth()?.currentUser?.uid, 'Home',)
                        }
                        navigation.navigate('Downloads')
                    }} />
                </View>


                <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#7C7C7C', marginLeft: 22, marginTop: 12 }}>Pdf Tools</Text>
                <View style={{ flexDirection: 'row', justifyContent: 'center', marginTop: 8, paddingHorizontal: 22, }}>
                    <HomeScCard3 icon={icons.merge} txt={'Merge PDF'} onPress={() => { signOut()
                        userAnalyticsActionWithoutAuth('Merge PDF', randomId, 'Home',)

                        if (auth()?.currentUser?.uid) {
                            userAnalyticsActionAuth('Merge PDF', auth()?.currentUser?.uid, 'Home',)
                        }
                    }} />
                    <HomeScCard3 icon={icons.split} txt={'Split PDF'} onPress={() => {
                        userAnalyticsActionWithoutAuth('Split PDF', randomId, 'Home',)

                        if (auth()?.currentUser?.uid) {
                            userAnalyticsActionAuth('Split PDF', auth()?.currentUser?.uid, 'Home',)
                        }
                    }} />
                    <HomeScCard3 icon={icons.compressedFile} txt={'Compress PDF'} onPress={() => {
                        userAnalyticsActionWithoutAuth('Compress PDF', randomId, 'Home',)

                        if (auth()?.currentUser?.uid) {
                            userAnalyticsActionAuth('Compress PDF', auth()?.currentUser?.uid, 'Home',)
                        }
                    }} />
                </View>

                <View style={{ flexDirection: 'row', marginTop: 5, paddingHorizontal: 16, }}>
                    <HomeScCard3 icon={icons.pdfFile} txt={'Image to PDF'} onPress={() => {
                        userAnalyticsActionWithoutAuth('Image to PDF', randomId, 'Home',)

                        if (auth()?.currentUser?.uid) {
                            userAnalyticsActionAuth('Image to PDF', auth()?.currentUser?.uid, 'Home',)
                        }
                    }} />
                    <HomeScCard3 icon={icons.more} txt={'More'} onPress={() => {
                        userAnalyticsActionWithoutAuth('More', randomId, 'Home',)

                        if (auth()?.currentUser?.uid) {
                            userAnalyticsActionAuth('More', auth()?.currentUser?.uid, 'Home',)
                        }
                    }} />

                </View>

            </ScrollView>

            <Modal
                animationType="slide"
                transparent={true}
                onDismiss={true}
                visible={modalVisible}

                onRequestClose={() => {
                    // Alert.alert('Modal has been closed.');
                    setModalVisible(!modalVisible);
                }}
            >
                <TouchableOpacity style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', alignItems: 'center', justifyContent: 'center', }} onPressOut={() => { setModalVisible(false) }}>

                    <TouchableWithoutFeedback>

                        <View style={{ width: '95%', height: 250, backgroundColor: '#fff', alignSelf: 'center', }}>
                            <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 18.09, color: '#7C7C7C', alignSelf: 'center', marginTop: 18 }}>Follow Us</Text>
                            <View style={{ flexDirection: 'row', paddingLeft: 25, justifyContent: 'space-around', paddingTop: 30, }}>

                                <TouchableOpacity>
                                    <Image source={icons.twitter} style={{ width: 45, height: 45, }} />
                                </TouchableOpacity>

                                <Image source={icons.instagram} style={{ width: 45, height: 45, }} />
                                <Image source={icons.telegram} style={{ width: 45, height: 45, }} />
                            </View>
                            <Image source={icons.facebook} style={{ width: 45, height: 45, marginLeft: '17%', marginTop: 40 }} />
                        </View>

                    </TouchableWithoutFeedback>

                </TouchableOpacity>

            </Modal>



        </View>

    )
}


const mapStateToProps = (store) => ({
    resumeData: store.reducerFirebase.resumeData,


})

const mapDispatchProps = (dispatch) => bindActionCreators({ reload }, dispatch);

export default connect(mapStateToProps, mapDispatchProps)(Home);
