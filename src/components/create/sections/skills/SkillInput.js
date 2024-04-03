import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Icon } from '@rneui/themed';
import LinearGradient from 'react-native-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import { deleteSkillDetailsItem, addSkills } from '../../../../../redux/actions';
import { useNavigation, useRoute } from '@react-navigation/native';
import RadioForm from 'react-native-simple-radio-button';
import * as yup from 'yup'
import { Formik, } from 'formik'
import { validations } from '../../../../../assets';

const SkillInput = ({ from }) => {
    const [submit, setSubmit] = useState(false)
    console.log('skillDetails: ', skillDetails);
    const value = 'Skills levels are optional. It is used only in creative resume formats. See examples for more information.';

    const addDataToRedux = () => {
        dispatch(addSkills(skillDetails));
    }

    const navigation = useNavigation();
    const dispatch = useDispatch();
    const routeItem = useRoute()?.params?.item;
    const routeIndex = useRoute()?.params?.index;
    const [skillDetails, setSkillDetails] = useState({
        skill: routeItem?.skill,
        // level: 0,
    })

    useEffect(() => {
        console.log('skillDetails: ', skillDetails);
        console.log('routeItem: ', routeItem);
        console.log('routeIndexUseEffect: ', routeIndex);
        if (routeItem) {
            setSkillDetails({
                ...skillDetails,
                skill: routeItem.skill,
                level: routeItem.level
            })

            console.log('skillDetails---------: ', skillDetails.level);
        }

    }, []);

    var radio_props = [
        { label: '1', value: 0 },
        { label: '2', value: 1 },
        { label: '3', value: 2 },
        { label: '4', value: 3 },
        { label: '5', value: 4 },

    ];


    useEffect(() => {
        if (submit) {
            setSubmit(false)
            if (routeItem) {
                console.log('routeIndex: ', routeIndex);
                dispatch(deleteSkillDetailsItem(routeIndex))
            }
            addDataToRedux()

            if (from != 'fro') {
                navigation.goBack();
            }


        }

    }, [skillDetails])

    const addFormikValues = (values) => {
        console.log(values, '---------');

        setSkillDetails({
            ...skillDetails,
            skill: values.skill,
            level: values.level,

        })

    }

    const validationSchema = yup.object().shape({
        skill: yup.string()
            .min(2, "Mininum 2 characters")
            .max(20, "Too Long")
            .required("Skill is required"),


    })


    if (from != 'fro') {
        return (

            <ScrollView style={{ flex: 1, }} showsVerticalScrollIndicator={false}>

                <Formik
                    validationSchema={validations.skillValidationSchema}
                    initialValues={skillDetails}
                    onSubmit={(values, { setSubmitting }) => {
                        console.log(values)
                        setSubmit(true)
                        addFormikValues(values)
                    }}
                >
                    {({ handleChange, handleBlur, handleSubmit, values, errors, isValid, touched, setFieldTouched}) => (
                        <>
                            <View style={{
                                width: '95%', height: errors.skillInfo ? 440 : 410, backgroundColor: '#fff', marginTop: 15, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
                                shadowOpacity: 1,
                                shadowRadius: 10,
                                elevation: 8,
                                shadowColor: "grey",
                                marginBottom: 8

                            }}>

                                <View style={{ width: '95%', backgroundColor: '#D0ECF0', justifyContent: 'center', paddingHorizontal: 18, height: 90, marginVertical: 20, alignSelf: 'center', borderRadius: 8 }}>
                                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Medium', lineHeight: 21.09, color: '#15545C', marginLeft: 15, }}>Note: <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#15545C', }}>{value}</Text></Text>
                                </View>

                                <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#34BBCE', '#4664BE']} style={{ height: 50, backgroundColor: 'red', borderTopRightRadius: 15, borderTopLeftRadius: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 8 }}>
                                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff', }}>Skill Example</Text>
                                    <Icon
                                        name='delete'
                                        type='antdesign'
                                        color='#fff'
                                        size={20}
                                    />
                                </LinearGradient>


                                <TextInput autoFocus={true} style={{ width: '95%', height: 160, borderWidth: 0.8, borderColor: '#9AA9B1', alignSelf: 'center', marginTop: 5, paddingLeft: 15, borderRadius: 5, textAlignVertical: 'top' }} value={values.skill}

                                    onChangeText={
                                        handleChange('skill')
                                    }


                                    onChange={() => {
                                        setFieldTouched('skill', true)
                                    }}

                                    onSubmitEditing={() => {

                                        setSubmit(true)
                                        addFormikValues(values)
                                    }}
                                />
                                {errors.skillInfo && touched.skillInfo &&
                                    <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginLeft: 10, marginTop: 5 }}>{errors.skillInfo}</Text>
                                }

                                <View style={{ flexDirection: 'row', alignItems: 'center', paddingLeft: 18, paddingTop: 25 }}>
                                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', marginRight: 18 }}>Level</Text>

                                    <RadioForm
                                        radio_props={radio_props}
                                        initial={routeItem?.level}
                                        formHorizontal={true}
                                        buttonSize={14}
                                        onPress={(val) => {
                                            setSkillDetails({
                                                ...skillDetails,
                                                level: val
                                            })
                                        }}
                                    />
                                </View>


                            </View>

                            <View style={{ alignSelf: 'center', marginTop: 32, flexDirection: 'row' }}>
                                <TouchableOpacity disabled={!isValid} onPress={() => handleSubmit()}


                                >
                                    <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#139D7C', '#3EAA59']} style={{ width: 110, height: 45, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center', borderRadius: 30, alignSelf: 'flex-end', flexDirection: 'row' }}>
                                        <Icon
                                            name='check'
                                            type='font-awesome'
                                            color='#fff'
                                            size={20}
                                        />
                                        <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff', marginLeft: 10 }}>Submit</Text>
                                    </LinearGradient>
                                </TouchableOpacity>

                                <TouchableOpacity style={{ marginLeft: 20 }} onPress={() => {
                                    navigation.goBack()
                                }}>
                                    <View style={{ width: 110, height: 45, backgroundColor: 'gray', justifyContent: 'center', alignItems: 'center', borderRadius: 30, alignSelf: 'flex-end', flexDirection: 'row' }}>
                                        <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff', marginLeft: 10 }}>Cancel</Text>
                                    </View>
                                </TouchableOpacity>
                            </View>
                        </>
                    )}
                </Formik>


            </ScrollView>

        )
    } else {
        return (

            <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'position'}
                style={{ flex: 1, }}>

                <ScrollView style={{ flex: 1, }} showsVerticalScrollIndicator={false}>

                    <Formik
                        validationSchema={validationSchema}
                        initialValues={skillDetails}
                        onSubmit={(values, { setSubmitting }) => {
                            console.log(values)
                            setSubmit(true)
                            addFormikValues(values)
                        }}
                    >
                        {({ handleChange, handleBlur, handleSubmit, values, errors, isValid, touched, setFieldTouched}) => (
                            <>
                                <View style={{
                                    width: '95%', height: errors.skillInfo ? 440 : 410, backgroundColor: '#fff', marginTop: 15, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
                                    shadowOpacity: 1,
                                    shadowRadius: 10,
                                    elevation: 8,
                                    shadowColor: "grey",
                                    marginBottom: 8

                                }}>

                                    <View style={{ width: '95%', backgroundColor: '#D0ECF0', justifyContent: 'center', paddingHorizontal: 18, height: 90, marginVertical: 20, alignSelf: 'center', borderRadius: 8 }}>
                                        <Text style={{ fontSize: 18, fontFamily: 'Roboto-Medium', lineHeight: 21.09, color: '#15545C', marginLeft: 15, }}>Note: <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#15545C', }}>{value}</Text></Text>
                                    </View>

                                    <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#34BBCE', '#4664BE']} style={{ height: 50, backgroundColor: 'red', borderTopRightRadius: 15, borderTopLeftRadius: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 8 }}>
                                        <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff', }}>Skill Example</Text>
                                        <Icon
                                            name='delete'
                                            type='antdesign'
                                            color='#fff'
                                            size={20}
                                        />
                                    </LinearGradient>


                                    <TextInput autoFocus={true} style={{ width: '95%', height: 160, borderWidth: 0.8, borderColor: '#9AA9B1', alignSelf: 'center', marginTop: 5, paddingLeft: 15, borderRadius: 5, textAlignVertical: 'top' }} value={values.skillInfo}

                                        onChangeText={
                                            handleChange('skillInfo')
                                        }

                                        onChange={() => {
                                            setFieldTouched('skillInfo', true)
                                        }}

                                        onSubmitEditing={() => {

                                            if (isValid) {           
                                                handleSubmit()
                                            }

                                        }}
                                    />
                                    {errors.skillInfo && touched.skillInfo &&
                                        <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginLeft: 10, marginTop: 5 }}>{errors.skillInfo}</Text>
                                    }

                                    <View style={{ flexDirection: 'row', alignItems: 'center', paddingLeft: 18, paddingTop: 25 }}>
                                        <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', marginRight: 18 }}>Level</Text>

                                        <RadioForm
                                            radio_props={radio_props}
                                            initial={routeItem?.level}
                                            formHorizontal={true}
                                            buttonSize={14}
                                            onPress={(val) => {
                                                setSkillDetails({
                                                    ...skillDetails,
                                                    level: val
                                                })
                                            }}
                                        />
                                    </View>


                                </View>

                                <View style={{ alignSelf: 'center', marginTop: 32, flexDirection: 'row' }}>
                                    <TouchableOpacity disabled={!isValid} onPress={() => handleSubmit()}


                                    >
                                        <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#139D7C', '#3EAA59']} style={{ width: 110, height: 45, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center', borderRadius: 30, alignSelf: 'flex-end', flexDirection: 'row' }}>
                                            <Icon
                                                name='check'
                                                type='font-awesome'
                                                color='#fff'
                                                size={20}
                                            />
                                            <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff', marginLeft: 10 }}>Submit</Text>
                                        </LinearGradient>
                                    </TouchableOpacity>

                                    <TouchableOpacity style={{ marginLeft: 20 }} onPress={() => {
                                        navigation.goBack()
                                    }}>
                                        <View style={{ width: 110, height: 45, backgroundColor: 'gray', justifyContent: 'center', alignItems: 'center', borderRadius: 30, alignSelf: 'flex-end', flexDirection: 'row' }}>
                                            <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff', marginLeft: 10 }}>Cancel</Text>
                                        </View>
                                    </TouchableOpacity>
                                </View>
                            </>
                        )}
                    </Formik>

                </ScrollView>
            </KeyboardAvoidingView>
        )

    }


}

export default SkillInput;
