import { View, Text, TouchableOpacity, ScrollView } from 'react-native'
import React, { useState, useEffect } from 'react'
import LinearGradient from 'react-native-linear-gradient';
import ToggleSwitch from 'toggle-switch-react-native'
import { useDispatch, useSelector } from 'react-redux';
import { addMoreSections } from '../../../../../redux/actions';

const AddSections = () => {

    const [allToggleSwitch, setAllToggleSwitch] = useState({
        interests: false,
        achievement_awards: false,
        activities: false,
        publications: false,
        languages: false,
        additionalInform: false,
        projects: true,
        reference: true,
        signature: false,
        coverLetter: true,
    })

    console.log('allToggleSwitch.projects: ', allToggleSwitch.projects);
    const dispatch = useDispatch();
    const addMoreSec = useSelector(state => state.reducerSections.addMoreSection);

    const addDataToRedux = () => {
        dispatch(addMoreSections(allToggleSwitch));
    }

    useEffect(() => {
        addDataToRedux();
    }, [allToggleSwitch]);


    useEffect(() => {
        if (addMoreSec) {
            setAllToggleSwitch(addMoreSec);
        }
    }, []);

    const value = 'Click Toggle/Switch button to add/remove the section';
    const value0 = 'If the section you need is not present in the abovelist, you can create your own custom section';

    return (
        <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1, backgroundColor: '#fff', }}>
            <View style={{
                width: '95%', height: 1050, backgroundColor: '#fff', marginTop: 15, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 1,
                shadowRadius: 10,
                elevation: 8,
                shadowColor: "grey",
                marginBottom: 70

            }}>
                <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#2690ED', '#6144BB']} style={{ height: 50, backgroundColor: 'red', borderTopRightRadius: 15, borderTopLeftRadius: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 8 }}>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff', }}>Add More Section</Text>
                </LinearGradient>



                <View style={{ width: '95%', backgroundColor: '#D0ECF0', justifyContent: 'center', paddingHorizontal: 18, height: 90, marginVertical: 20, alignSelf: 'center', borderRadius: 8 }}>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Medium', lineHeight: 21.09, color: '#15545C', marginLeft: 15, }}>Note: <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#15545C', }}>{value}</Text></Text>
                </View>

                <View style={{ borderBottomWidth: 0.2, borderColor: '#7C7C7C', width: '92%', alignSelf: 'center' }} />
                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 18, paddingBottom: 18, paddingHorizontal: 18 }}>

                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', }}>Interests</Text>

                    <ToggleSwitch
                        isOn={allToggleSwitch.interests}
                        onColor="#11D0CB"
                        offColor="#CCCCCC"
                        labelStyle={{ color: "black", fontWeight: "900" }}
                        size="medium"
                        onToggle={isOn => {
                            setAllToggleSwitch({
                                ...allToggleSwitch,
                                interests: !allToggleSwitch.interests
                            })

                            console.log("changed to : ", isOn)
                        }}
                    />
                </View>
                <View style={{ borderBottomWidth: 0.2, borderColor: '#7C7C7C', width: '92%', alignSelf: 'center' }} />

                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 18, paddingBottom: 18, paddingHorizontal: 18 }}>

                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', }}>Achievement & Awards</Text>


                    <ToggleSwitch
                        isOn={allToggleSwitch.achievement_awards}
                        onColor="#11D0CB"
                        offColor="#CCCCCC"
                        labelStyle={{ color: "black", fontWeight: "900" }}
                        size="medium"
                        onToggle={isOn => {
                            setAllToggleSwitch({
                                ...allToggleSwitch,
                                achievement_awards: !allToggleSwitch.achievement_awards
                            })
                            console.log("changed to : ", isOn)
                        }}
                    />
                </View>
                <View style={{ borderBottomWidth: 0.2, borderColor: '#7C7C7C', width: '92%', alignSelf: 'center' }} />


                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 18, paddingBottom: 18, paddingHorizontal: 18 }}>

                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', }}>Activities</Text>


                    <ToggleSwitch
                        isOn={allToggleSwitch.activities}
                        onColor="#11D0CB"
                        offColor="#CCCCCC"
                        labelStyle={{ color: "black", fontWeight: "900" }}
                        size="medium"
                        onToggle={isOn => {
                            setAllToggleSwitch({
                                ...allToggleSwitch,
                                activities: !allToggleSwitch.activities
                            })
                            console.log("changed to : ", isOn)
                        }}
                    />
                </View>
                <View style={{ borderBottomWidth: 0.2, borderColor: '#7C7C7C', width: '92%', alignSelf: 'center' }} />



                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 18, paddingBottom: 18, paddingHorizontal: 18 }}>

                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', }}>Publications</Text>

                    <ToggleSwitch
                        isOn={allToggleSwitch.publications}
                        onColor="#11D0CB"
                        offColor="#CCCCCC"
                        labelStyle={{ color: "black", fontWeight: "900" }}
                        size="medium"
                        onToggle={isOn => {
                            setAllToggleSwitch({
                                ...allToggleSwitch,
                                publications: !allToggleSwitch.publications
                            })
                            console.log("changed to : ", isOn)
                        }}
                    />
                </View>
                <View style={{ borderBottomWidth: 0.2, borderColor: '#7C7C7C', width: '92%', alignSelf: 'center' }} />


                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 18, paddingBottom: 18, paddingHorizontal: 18 }}>

                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', }}>Languages</Text>


                    <ToggleSwitch
                        isOn={allToggleSwitch.languages}
                        onColor="#11D0CB"
                        offColor="#CCCCCC"
                        labelStyle={{ color: "black", fontWeight: "900" }}
                        size="medium"
                        onToggle={isOn => {
                            setAllToggleSwitch({
                                ...allToggleSwitch,
                                languages: !allToggleSwitch.languages
                            })
                            console.log("changed to : ", isOn)
                        }}
                    />
                </View>
                <View style={{ borderBottomWidth: 0.2, borderColor: '#7C7C7C', width: '92%', alignSelf: 'center' }} />


                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 18, paddingBottom: 18, paddingHorizontal: 18 }}>

                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', }}>Additional Information</Text>


                    <ToggleSwitch
                        isOn={allToggleSwitch.additionalInform}
                        onColor="#11D0CB"
                        offColor="#CCCCCC"
                        labelStyle={{ color: "black", fontWeight: "900" }}
                        size="medium"
                        onToggle={isOn => {
                            setAllToggleSwitch({
                                ...allToggleSwitch,
                                additionalInform: !allToggleSwitch.additionalInform
                            })
                            console.log("changed to : ", isOn)
                        }}
                    />
                </View>
                <View style={{ borderBottomWidth: 0.2, borderColor: '#7C7C7C', width: '92%', alignSelf: 'center' }} />


                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 18, paddingBottom: 18, paddingHorizontal: 18 }}>

                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', }}>Projects</Text>


                    <ToggleSwitch
                        isOn={allToggleSwitch.projects}
                        onColor="#11D0CB"
                        offColor="#CCCCCC"
                        labelStyle={{ color: "black", fontWeight: "900" }}
                        size="medium"
                        onToggle={isOn => {
                            setAllToggleSwitch({
                                ...allToggleSwitch,
                                projects: !allToggleSwitch.projects
                            })
                            console.log("changed to : ", isOn)
                        }}
                    />
                </View>
                <View style={{ borderBottomWidth: 0.2, borderColor: '#7C7C7C', width: '92%', alignSelf: 'center' }} />

                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 18, paddingBottom: 18, paddingHorizontal: 18 }}>

                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', }}>References</Text>


                    <ToggleSwitch
                        isOn={allToggleSwitch.reference}
                        onColor="#11D0CB"
                        offColor="#CCCCCC"
                        labelStyle={{ color: "black", fontWeight: "900" }}
                        size="medium"
                        onToggle={isOn => {
                            setAllToggleSwitch({
                                ...allToggleSwitch,
                                reference: !allToggleSwitch.reference
                            })
                            console.log("changed to : ", isOn)
                        }}
                    />
                </View>
                <View style={{ borderBottomWidth: 0.2, borderColor: '#7C7C7C', width: '92%', alignSelf: 'center' }} />


                <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 18, paddingBottom: 18, paddingHorizontal: 18 }}>

                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', }}>Cover Letter</Text>


                    <ToggleSwitch
                        isOn={allToggleSwitch.coverLetter}
                        onColor="#11D0CB"
                        offColor="#CCCCCC"
                        labelStyle={{ color: "black", fontWeight: "900" }}
                        size="medium"
                        onToggle={isOn => {
                            setAllToggleSwitch({
                                ...allToggleSwitch,
                                coverLetter: !allToggleSwitch.coverLetter
                            })
                            console.log("changed to : ", isOn)
                        }}
                    />
                </View>
                <View style={{ borderBottomWidth: 0.2, borderColor: '#7C7C7C', width: '92%', alignSelf: 'center' }} />


                <View style={{
                    width: '95%', height: 250, backgroundColor: '#fff', marginTop: 35, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
                    shadowOpacity: 1,
                    shadowRadius: 10,
                    elevation: 8,
                    shadowColor: "grey",

                }}>

                    <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#2690ED', '#6144BB']} style={{ height: 50, backgroundColor: 'red', borderTopRightRadius: 15, borderTopLeftRadius: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 8 }}>
                        <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff', }}>Create New Section</Text>
                    </LinearGradient>

                    <View style={{ width: '95%', backgroundColor: '#D0ECF0', justifyContent: 'center', paddingHorizontal: 18, height: 90, marginVertical: 20, alignSelf: 'center', borderRadius: 8 }}>
                        <Text style={{ fontSize: 18, fontFamily: 'Roboto-Medium', lineHeight: 21.09, color: '#15545C', marginLeft: 15, }}>Note: <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#15545C', }}>{value0}</Text></Text>
                    </View>


                    <TouchableOpacity style={{ marginTop: 20 }}>
                        <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#34BBCE', '#4664BE']} style={{ width: '95%', height: 40, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center', borderRadius: 30, alignSelf: 'center', flexDirection: 'row' }}>
                            <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff', marginLeft: 10 }}>Create New Section</Text>
                        </LinearGradient>
                    </TouchableOpacity>

                </View>


            </View>





        </ScrollView>

    )
}

export default AddSections;