import { View, Text, TouchableWithoutFeedback, FlatList, ScrollView, Dimensions, PermissionsAndroid } from 'react-native'
import React, { useEffect, useState } from 'react'
import LinearGradient from 'react-native-linear-gradient';
import { icons } from '../../../assets';
import { useNavigation, useRoute } from '@react-navigation/native';
import CustHeader from '../../reusable_components/CustHeader';
import { useDispatch, useSelector } from 'react-redux';
import ChooseTempCard from '../../reusable_components/components_cards/ChooseTempCard';
import { addProjects, updateExperienceDetails, updateObjectiveDetails, addExpDetails, updateProjectsDetails } from '../../../redux/actions';
import RNFetchBlob from 'react-native-blob-util';
import Spinner from 'react-native-loading-spinner-overlay';
import auth from '@react-native-firebase/auth';
import database from '@react-native-firebase/database';
import { userAnalyticsActionAuth, userAnalyticsActionWithoutAuth, userAnalyticsCvTemplates } from '../../../utilies/helper';

const ChooseTemplate = () => {
    const [selectedTab, setSelectedTab] = useState(0);
    const [selectTemp, setSelectTemp] = useState('');
    const [userDetails, setUserDetails] = useState({
        name: 'xyz',
        image: '',
        jobTitle: '',
        objective: 'xyz..',
        experience: [{ companyNme: 'xyz', jobTitle: 'xyz', startDate: '', endDate: '', Details: '' }],
        education: [{ degree: 'xyz', university: 'xyz', startDate: '', grade: '', year: '' }],
        contact: { address: '', email: '', phone: '' },
        references: [{ refreeName: '', jobtitle: '', companyName: '', email: '', phone: '' }],
        skills: [{ skill: '', level: '' }, { skill: '', level: '' },],
        socialLinks: {
            linkface: '', linkinsta: '', linklinke: '',
            linkgith: '', linktwit: '',
        },
    });
    const notLoggedInUsersInfo = useSelector(state => state.reducerNotLoggedInUsers.notLoggedInUsers);
    console.log('notLoggedInUsersInfo: ', notLoggedInUsersInfo);

    const makeUserdetail = () => {
        setUserDetails({
            ...userDetails,
            name: allDetails.personalDetails.name,
            image: notLoggedInUsersInfo.image,
            jobTitle: allDetails.personalDetails.reqJob,
            objective: allDetails.objective.paraObjective,
            experience: allDetails.experience,
            education: allDetails.education,
            contact: {
                address: allDetails.personalDetails.address, email: allDetails.personalDetails.email,
                phone: allDetails.personalDetails.phone,
            },
            references: allDetails.reference,
            skills: allDetails.skills,
            socialLinks: {
                linkface: allDetails.personalDetails.linkface,
                linkinsta: allDetails.personalDetails.linkinsta, linklinke: allDetails.personalDetails.linklinke,
                linkgith: allDetails.personalDetails.linkgith, linktwit: allDetails.personalDetails.linktwit,
            },
            interests: allDetails.interests,
            activities: allDetails.activities,
            awards: allDetails.awards,
            langs: allDetails.langs,
            projects: allDetails.projects,
        })

    }
    const [pdfSource, setPdfSource] = useState({
        resumeUrl: null,
        templateNme: '',
        templateImg: ''
    });
    const [loadSpinner, setLoadSpinner] = useState(false);
    const navigation = useNavigation();
    const allDetails = useSelector(state => state.reducerSections);
    const epDetails = useSelector(state => state.reducerSections.experience);
    const projDetails = useSelector(state => state.reducerSections.projects);


    const routeItemTmplts = useRoute()?.params?.dataTemplates;
    const [openAiData, setOpenAiData] = useState({
        objectiveParagraph: '',
        experienceParagraph: '',
        projectsParagraph: '',
    });
    const dispatch = useDispatch();
    const randomId = database().ref('/randomData').push().key + 'withoutauth';


    const apiUrlGenerateCV = 'http://192.168.1.6:3030/cv-maker/generate-cv'
    // const apiUrlGenerateCV = 'https://real-erin-skunk-kit.cyclic.cloud/cv-maker/generate-cv'
    const apiUrl = 'https://api.openai.com/v1/engines/text-davinci-002/completions'
    const apiKey = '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';


    useEffect(() => {
        console.log('openAiData ', openAiData);
        if (openAiData.experienceParagraph && openAiData.objectiveParagraph && openAiData.projectsParagraph) {
            updateDataToRedux()
        }

    }, [openAiData])


    const updateDataToRedux = () => {
        console.log("updateDataToRedux");
        dispatch(updateObjectiveDetails(openAiData.objectiveParagraph));

        const experiData = epDetails?.map(item => {

            return { ...item, details: openAiData.experienceParagraph }
        })


        dispatch(updateExperienceDetails(experiData));


        const projData = projDetails?.map(item => {

            return { ...item, desc: openAiData.projectsParagraph }
        })

        dispatch(updateProjectsDetails(projData));

        geneCv()

    }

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

    //For now 'skill_prompt' has commented for the reason we can't generated more than 3 paragraphs at a time.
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

    // useEffect(() => {
    //     console.log('selectTemp: ', selectTemp);
    //     if (selectTemp) {
    //         handleSend()
    //     }
    // }, [selectTemp])


    const seleTemp = (objTmplt) => {
        setLoadSpinner(true)
        console.log('.............Start execution......... ');
        console.log('selectTemp: ', selectTemp);
        console.log('objTmplt: ', objTmplt);

        // getImageFromFireStorage()

        userAnalyticsCvTemplates(objTmplt.name, auth()?.currentUser?.uid ? auth()?.currentUser?.uid : randomId)
        setPdfSource({
            ...pdfSource,
            templateImg: objTmplt.url,
            templateNme: objTmplt.name
        })
        setSelectTemp(objTmplt.name)

        handleSend()
    }

    // const getImageFromFireStorage = async () => {
    //     await storage().ref(`/intelliCVImages/personalDetailsImages/image`).getDownloadURL().then((url) => {
    //         // setUrlImagePr(url);
    //         console.log('urlImgPr', url);
    //     })
    // }


    const handleSend = async () => {
        console.log('handleSend');
        setOpenAiData({
            ...openAiData,
            objectiveParagraph: 'I am a highly driven recent business school graduate seeking a full-time position in finance.',
            experienceParagraph: 'I am a highly driven recent business school graduate seeking a full-time position in finance.',
            projectsParagraph: 'I am a highly driven recent business school graduate seeking a full-time position in finance.'
        })

        // try {
        //     const response = await axios.post(
        //         apiUrl,
        //         {
        //             prompt: objective_prompt,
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

        //     setOpenAiData({
        //         ...openAiData,
        //         objectiveParagraph: text
        //     })

        // } catch (error) {
        //     console.error('Error generating:', error);
        // }


        // try {
        //     const response = await axios.post(
        //         apiUrl,
        //         {
        //             prompt: experience_prompt,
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

        //     setOpenAiData({
        //         ...openAiData,
        //         experienceParagraph: text
        //     })

        // } catch (error) {
        //     console.error('Error generating:', error);
        // }


        // try {
        //     const response = await axios.post(
        //         apiUrl,
        //         {
        //             prompt: project_prompt,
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

        //     setOpenAiData({
        //         ...openAiData,
        //         projectsParagraph: text
        //     })

        // } catch (error) {
        //     console.error('Error generating:', error);
        // }
    }

    const geneCv = () => {
        console.log('match--: ', allDetails.experience[0]?.details && allDetails.objective.paraObjective && allDetails.projects[0]?.desc && allDetails.experience[0]?.details == openAiData.experienceParagraph && allDetails.objective.paraObjective == openAiData.objectiveParagraph
            && allDetails.projects[0]?.desc == openAiData.projectsParagraph);

        // if (allDetails.experience[0]?.details && allDetails.objective.paraObjective && allDetails.projects[0]?.desc && allDetails.experience[0]?.details == openAiData.experienceParagraph && allDetails.objective.paraObjective == openAiData.objectiveParagraph
        //     && allDetails.projects[0]?.desc == openAiData.projectsParagraph) {
        generateCV();
        // }
    }



    useEffect(() => {

        makeUserdetail()

    }, [allDetails])

    useEffect(() => {

        console.log('userDetails: ', userDetails);

    }, [userDetails])



    const generateCV = async () => {
        // console.log('generate CV', selectTemp, "    ", allDetails);
        try {
            fetch(apiUrlGenerateCV, {
                method: 'post',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    userDetails: userDetails,
                    templateName: selectTemp
                })
            }).then(async (response) => {


                // console.log(response, 'response ---');
                const url = await response.json();
                console.log(url, 'url ---');
                // setPdfSource(url);
                setPdfSource({
                    ...pdfSource,
                    resumeUrl: url.url,
                })


            })
        } catch (error) {
            console.log('Error generate CV: ', error);
        }

    }


    useEffect(() => {
        if (pdfSource.resumeUrl && pdfSource.templateImg && pdfSource.templateNme) {
            setLoadSpinner(false)
            navigation.navigate('PdfView', { url: pdfSource.resumeUrl, type: 'choosetemplate', templateImg: pdfSource.templateImg, templateNme: pdfSource.templateNme });
        }
    }, [pdfSource])

    return (
        <View style={{ flex: 1 }}>
            <CustHeader nme={'Choose Template'} />

            <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#34BBCE', '#4664BE']} style={{ flexDirection: 'row', justifyContent: 'space-evenly', backgroundColor: 'red', height: 55, alignItems: 'flex-end', marginTop: 0 }}>
                <TouchableWithoutFeedback onPress={() => {
                    userAnalyticsActionWithoutAuth('All', randomId, 'Choose Template',)

                    if (auth()?.currentUser?.uid) {
                        userAnalyticsActionAuth('All', auth()?.currentUser?.uid, 'Choose Template',)
                    }
                    setSelectedTab(0)
                }}>
                    <Text style={{ fontSize: 18, fontFamily: selectedTab == 0 ? 'Roboto-Medium' : 'Roboto-Regular', lineHeight: 21.09, borderBottomWidth: selectedTab == 0 ? 2.4 : 0, paddingBottom: 14, borderColor: '#B723A0', color: selectedTab == 0 ? '#fff' : '#E5E5E5' }}>All</Text>
                </TouchableWithoutFeedback>

                <TouchableWithoutFeedback onPress={() => {
                    userAnalyticsActionWithoutAuth('Professional', randomId, 'Choose Template',)

                    if (auth()?.currentUser?.uid) {
                        userAnalyticsActionAuth('Professional', auth()?.currentUser?.uid, 'Choose Template',)
                    }
                    setSelectedTab(1)
                }}>
                    <Text style={{ fontSize: 18, fontFamily: selectedTab == 1 ? 'Roboto-Medium' : 'Roboto-Regular', lineHeight: 21.09, borderBottomWidth: selectedTab == 1 ? 2.4 : 0, paddingBottom: 14, borderColor: '#B723A0', color: selectedTab == 1 ? '#fff' : '#E5E5E5' }}>Professional</Text>
                </TouchableWithoutFeedback>

                <TouchableWithoutFeedback onPress={() => {
                    userAnalyticsActionWithoutAuth('Modern', randomId, 'Choose Template',)

                    if (auth()?.currentUser?.uid) {
                        userAnalyticsActionAuth('Modern', auth()?.currentUser?.uid, 'Choose Template',)
                    }
                    setSelectedTab(2)
                }}>
                    <Text style={{ fontSize: 18, fontFamily: selectedTab == 2 ? 'Roboto-Medium' : 'Roboto-Regular', lineHeight: 21.09, borderBottomWidth: selectedTab == 2 ? 2.4 : 0, paddingBottom: 14, borderColor: '#B723A0', color: selectedTab == 2 ? '#fff' : '#E5E5E5' }}>Modern</Text>
                </TouchableWithoutFeedback>

            </LinearGradient>

            {
                selectedTab == 0 ?

                    <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1, }}>
                        <View style={{ paddingTop: 15, flex: 1, alignItems: 'center', paddingHorizontal: 10 }}>

                            <FlatList numColumns={2} data={routeItemTmplts} showsVerticalScrollIndicator={false} scrollEnabled={false} renderItem={({ item, index }) => {
                                return (
                                    <ChooseTempCard item={item} index={index} onPress={(objTmplt) => { /*handleSend()*//*setSelectTemp(txt)*/

                                        seleTemp(objTmplt)
                                    }} />
                                )
                            }} />


                        </View>
                    </ScrollView>

                    :
                    selectedTab == 1 ?


                        <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1, }}>
                            <View style={{ paddingTop: 15, flex: 1, alignItems: 'center' }}>

                                <FlatList numColumns={2} data={routeItemTmplts} showsVerticalScrollIndicator={false} scrollEnabled={false} renderItem={({ item, index }) => {
                                    return (
                                        <ChooseTempCard item={item} index={index} onPress={(txt) => { seleTemp(txt) }} />
                                    )
                                }} />


                            </View>
                        </ScrollView>

                        :


                        <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1, }}>
                            <View style={{ paddingTop: 15, flex: 1, alignItems: 'center' }}>

                                <FlatList numColumns={2} data={routeItemTmplts} showsVerticalScrollIndicator={false} scrollEnabled={false} renderItem={({ item, index }) => {
                                    return (
                                        <ChooseTempCard item={item} index={index} onPress={(txt) => { seleTemp(txt) }} />
                                    )
                                }} />


                            </View>
                        </ScrollView>
            }

            <Spinner
                visible={loadSpinner}
                textContent={'Loading...'}
                textStyle={{ color: '#34BBCE' }}
            />

        </View>
    )
}

export default ChooseTemplate;