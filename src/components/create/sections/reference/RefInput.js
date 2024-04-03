import { StyleSheet, Text, View, TextInput, TouchableOpacity, KeyboardAvoidingView, ScrollView } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import { Icon } from '@rneui/themed';
import LinearGradient from 'react-native-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import { addReferenceDetails, deleteReferenceDetailsItem } from '../../../../../redux/actions';
import { useNavigation, useRoute } from '@react-navigation/native';
import * as yup from 'yup'
import { Formik } from 'formik'
import { validations } from '../../../../../assets';


const RefInput = ({ from }) => {


    const [submit, setSubmit] = useState(false)
    const [checkErr, setCheckErr] = useState({
        errPhone: 'false',
        errEmail: 'false',
    });

    console.log('checkErr: ', checkErr.errPhone, checkErr.errEmail);
    const referDetailsRef = {
        refreeNme: useRef(null),
        jobTitle: useRef(null),
        compNme: useRef(null),
        phone: useRef(null),
        email: useRef(null),
    };


    const addDataToRedux = () => {
        dispatch(addReferenceDetails(referDetails));
    }
    const navigation = useNavigation();
    const dispatch = useDispatch();
    const routeItem = useRoute()?.params?.item;
    const routeIndex = useRoute()?.params?.index;
    const routeFrom = useRoute()?.params?.from;
    const refDetails = useSelector(state => state.reducerSections.reference);
    const [referDetails, setReferDetails] = useState({
        refreeNme: routeItem?.refreeNme,
        jobTitle: routeItem?.jobTitle,
        compNme: routeItem?.compName,
        phone: routeItem?.phone,
        email: routeItem?.email,
        // errPhone: 'false',
        // errEmail: 'false',
    })

    useEffect(() => {
        console.log('refDetails: ', refDetails);
        console.log('routeItem: ', routeItem);
        console.log('routeIndexUseEffect: ', routeIndex);
        if (routeItem) {
            setReferDetails({
                ...referDetails,
                refreeNme: routeItem?.refreeNme,
                jobTitle: routeItem?.jobTitle,
                compNme: routeItem?.compNme,
                phone: routeItem?.phone,
                email: routeItem?.email
            })
        }


        if (routeFrom == 'fro') {
            setCheckErr({
                ...checkErr,
                errEmail: 'allowed',
                errPhone: 'allowed'
            })
        }

    }, []);


    useEffect(() => {
        if (submit) {
            setSubmit(false)
            if (routeItem) {
                console.log('routeIndex: ', routeIndex);
                dispatch(deleteReferenceDetailsItem(routeIndex))
            }
            addDataToRedux()


            if (from != 'fro') {
                navigation.goBack();
            }

        }

    }, [referDetails])

    const addFormikValues = (values) => {
        console.log(values, '---------');

        setReferDetails({
            ...referDetails,
            refreeNme: values.refreeNme,
            jobTitle: values.jobTitle,
            compNme: values.compNme,
            phone: values.phone,
            email: values.email
        })


    }


    return (



        <ScrollView style={{ flex: 1, backgroundColor: '#fff' }} showsVerticalScrollIndicator={false}>


            <Formik
                validationSchema={validations.refValidationSchema}
                initialValues={referDetails}
                onSubmit={(values,) => {
                    console.log(values)
                    setSubmit(true)
                    addFormikValues(values)
                }}
            >
                {({ handleChange, handleBlur, handleSubmit, values, errors, isValid, touched, setFieldTouched}) => (
                    <>
                        <View style={{
                            width: '95%', height: errors.compNme || errors.email || errors.phone || errors.refreeNme || errors.jobTitle ? 670 : 535, backgroundColor: '#fff', marginTop: 15, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
                            shadowOpacity: 1,
                            shadowRadius: 10,
                            elevation: 8,
                            shadowColor: "grey",
                            marginBottom: 8

                        }}>
                            <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#34BBCE', '#4664BE']} style={{ height: 50, backgroundColor: 'red', borderTopRightRadius: 15, borderTopLeftRadius: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 8 }}>
                                <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff', }}>Reference Example</Text>

                            </LinearGradient>

                            <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginLeft: 10, marginTop: 14 }}>Referee's Name</Text>
                            <TextInput returnKeyType='next' ref={referDetailsRef.refreeNme} autoFocus={true} style={{ width: '95%', height: 45, borderWidth: 0.8, borderColor: '#9AA9B1', alignSelf: 'center', marginTop: 5, paddingLeft: 15, borderRadius: 5 }} value={values.refreeNme} placeholder=' XYZ'



                                onSubmitEditing={() => {
                                    referDetailsRef.jobTitle.current.focus()
                                }}

                                onChange={() => {
                                    setFieldTouched('refreeNme', true)
                                }}

                                onChangeText={

                                    handleChange('refreeNme')

                                } />

                            {errors.refreeNme && touched.refreeNme &&
                                <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginLeft: 10, marginTop: 5 }}>{errors.refreeNme}</Text>
                            }



                            <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginLeft: 10, marginTop: 25 }}>Job Title</Text>
                            <TextInput returnKeyType='next' ref={referDetailsRef.jobTitle} style={{ width: '95%', height: 45, borderWidth: 0.8, borderColor: '#9AA9B1', alignSelf: 'center', marginTop: 5, paddingLeft: 15, borderRadius: 5 }} value={values.jobTitle} placeholder=' Project Manager'


                                onSubmitEditing={() => {
                                    referDetailsRef.compNme.current.focus()
                                }}

                                onChange={() => {
                                    setFieldTouched('jobTitle', true)
                                }}

                                onChangeText={

                                    handleChange('jobTitle')

                                } />


                            {errors.jobTitle && touched.jobTitle &&
                                <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginLeft: 10, marginTop: 5 }}>{errors.jobTitle}</Text>
                            }

                            <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginLeft: 10, marginTop: 25 }}>Company Name</Text>
                            <TextInput returnKeyType='next' ref={referDetailsRef.compNme} style={{ width: '95%', height: 45, borderWidth: 0.8, borderColor: '#9AA9B1', alignSelf: 'center', marginTop: 5, paddingLeft: 15, borderRadius: 5 }} value={values.compNme} placeholder=' XYZ'


                                onSubmitEditing={() => {
                                    referDetailsRef.email.current.focus()
                                }}

                                onChange={() => {
                                    setFieldTouched('compNme', true)
                                }}

                                onChangeText={

                                    handleChange('compNme')

                                } />


                            {errors.compNme && touched.compNme &&
                                <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginLeft: 10, marginTop: 5 }}>{errors.compNme}</Text>
                            }

                            <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginLeft: 10, marginTop: 25 }}>Email</Text>
                            <TextInput returnKeyType='next' ref={referDetailsRef.email} style={{ width: '95%', height: 45, borderWidth: 0.8, borderColor: '#9AA9B1', alignSelf: 'center', marginTop: 5, paddingLeft: 15, borderRadius: 5 }} value={values.email} placeholder=' xyz@gmail.com'


                                onSubmitEditing={() => {
                                    referDetailsRef.phone.current.focus()
                                }}

                                onChange={() => {
                                    setFieldTouched('email', true)
                                }}

                                onChangeText={


                                    handleChange('email')
                                } />

                            {errors.email && touched.email &&
                                <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginLeft: 10, marginTop: 5 }}>{errors.email}</Text>
                            }

                            <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginLeft: 10, marginTop: 25 }}>Phone</Text>
                            <TextInput returnKeyType='done' ref={referDetailsRef.phone} style={{ width: '95%', height: 45, borderWidth: 0.8, borderColor: '#9AA9B1', alignSelf: 'center', marginTop: 5, paddingLeft: 15, borderRadius: 5 }} value={values.phone} placeholder=' 9876543210'
                                onChangeText={


                                    handleChange('phone')
                                }

                                onChange={() => {
                                    setFieldTouched('phone', true)
                                }}

                                onSubmitEditing={() => {

                                
                                    if (isValid) {           
                                        handleSubmit()
                                    }


                                }}
                            />

                            {errors.phone && touched.phone &&
                                <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginLeft: 10, marginTop: 5 }}>{errors.phone}</Text>
                            }
                        </View>



                        <View style={{ alignSelf: 'center', marginTop: 32, flexDirection: 'row', marginBottom: 25 }}>
                            <TouchableOpacity disabled={!isValid} onPress={handleSubmit}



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

                        <View style={{ alignSelf: 'center', marginTop: 130, flexDirection: 'row', marginBottom: 25, }} />
                    </>
                )}
            </Formik>


        </ScrollView>

    )
}

export default RefInput;





