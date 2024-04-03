import { StyleSheet, Text, View, TextInput, TouchableOpacity, ScrollView, KeyboardAvoidingView } from 'react-native'
import React, { useEffect, useState, useRef } from 'react'
import { Icon } from '@rneui/themed';
import LinearGradient from 'react-native-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import { deleteProjectDetailsItem, addProjects } from '../../../../../redux/actions';
import { useNavigation, useRoute } from '@react-navigation/native';

import { Formik, } from 'formik'
import { validations } from '../../../../../assets';


const ProjInput = ({ from }) => {
    const [submit, setSubmit] = useState(false)

    const projectDetailsRef = {
        title: useRef(null),
        desc: useRef(null),
    };

    const addDataToRedux = () => {
        dispatch(addProjects(projectDetails));
    }

    const navigation = useNavigation();
    const dispatch = useDispatch();
    const routeItem = useRoute()?.params?.item;
    const routeIndex = useRoute()?.params?.index;
    const [projectDetails, setProjectDetails] = useState({
        title: routeItem?.title,
        desc: routeItem?.desc,
    });

    useEffect(() => {
        console.log('routeItem: ', routeItem);
        console.log('routeIndexUseEffect: ', routeIndex);
        if (routeItem) {
            setProjectDetails({
                ...projectDetails,
                title: routeItem.title,
                desc: routeItem.desc
            })
        }

    }, []);



    useEffect(() => {
        if (submit) {
            setSubmit(false)


            if (routeItem) {
                console.log('routeIndex: ', routeIndex);
                dispatch(deleteProjectDetailsItem(routeIndex))
            }
            addDataToRedux()

            if (from != 'fro') {
                navigation.goBack();
            }


        }

    }, [projectDetails])

    const addFormikValues = (values) => {
        console.log(values, '---------');

        setProjectDetails({
            ...projectDetails,
            title: values.title,
            desc: values.desc,

        })

    }


    return (
        // <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        //     style={{ flex: 1, }}>
        <ScrollView style={{ flex: 1, }} showsVerticalScrollIndicator={false}>

            <Formik
                validationSchema={validations.projValidationSchema}
                initialValues={projectDetails}
                onSubmit={(values, { setSubmitting }) => {
                    console.log(values)
                    setSubmit(true)
                    addFormikValues(values)
                }}
            >
                {({ handleChange, handleBlur, handleSubmit, values, errors, isValid, touched, setFieldTouched}) => (
                    <>
                        <View style={{
                            width: '95%', height: errors.title || errors.desc ? 430 : 400, backgroundColor: '#fff', marginTop: 15, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
                            shadowOpacity: 1,
                            shadowRadius: 10,
                            elevation: 8,
                            shadowColor: "grey",
                            marginBottom: 8

                        }}>
                            <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#34BBCE', '#4664BE']} style={{ height: 50, backgroundColor: 'red', borderTopRightRadius: 15, borderTopLeftRadius: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 8 }}>
                                <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff', }}>Project Example</Text>
                                <Icon
                                    name='delete'
                                    type='antdesign'
                                    color='#fff'
                                    size={20}
                                />
                            </LinearGradient>

                            <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginLeft: 10, marginTop: 14 }}>Title</Text>
                            <TextInput returnKeyType='next' ref={projectDetailsRef.title} value={values.title} style={{ width: '95%', height: 45, borderWidth: 0.8, borderColor: '#9AA9B1', alignSelf: 'center', marginTop: 5, paddingLeft: 15, borderRadius: 5 }} placeholder=' XYZ'

                                onChangeText={
                                    handleChange('title')
                                }

                                onChange={() => {
                                    setFieldTouched('title', true)
                                }}
                                onSubmitEditing={() => {
                                    projectDetailsRef.desc.current.focus()
                                }}
                            />

                            {errors.title && touched.title &&
                                <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginLeft: 10, marginTop: 5 }}>{errors.title}</Text>
                            }
                            <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginLeft: 10, marginTop: 28 }}>Description</Text>
                            <TextInput returnKeyType='done' ref={projectDetailsRef.desc} value={values.desc} style={{ width: '95%', height: 180, borderWidth: 0.8, borderColor: '#9AA9B1', alignSelf: 'center', marginTop: 5, paddingLeft: 15, borderRadius: 5, textAlign: 'left', textAlignVertical: 'top' }} multiline={false}

                                onChangeText={
                                    handleChange('desc')
                                }

                                onChange={() => {
                                    setFieldTouched('desc', true)
                                }}

                                onSubmitEditing={() => {

                                    if (isValid) {           
                                        handleSubmit()
                                    }

                                }}
                            />

                            {errors.desc && touched.desc &&
                                <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginLeft: 10, marginTop: 5 }}>{errors.desc}</Text>
                            }
                        </View>

                        <View style={{ alignSelf: 'center', marginTop: 32, flexDirection: 'row', marginBottom: 25 }}>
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
        // </KeyboardAvoidingView>
    )
}

export default ProjInput;
