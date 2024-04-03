import { View, Text, Image, TextInput, TouchableOpacity, ScrollView,} from 'react-native'
import React, { useState, useEffect, useRef } from 'react'
import { Icon } from '@rneui/themed';
import LinearGradient from 'react-native-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import { addExpDetails, deleteExperienceDetailsItem } from '../../../../../redux/actions';
import { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { useNavigation, useRoute } from '@react-navigation/native';
import * as yup from 'yup'
import { Formik, useFormik } from 'formik'
import { validations } from '../../../../../assets';

const ExpInput = ({ from }) => {

    const [submit, setSubmit] = useState(false)
    const setVal = useRef(null);



    const expDetailsRef = {
        compName: useRef(null),
        jobTitle: useRef(null),
        startDate: useRef(null),
        endDate: useRef(null),
        details: useRef(null),
    };


    const navigation = useNavigation();
    const dispatch = useDispatch();
    const routeItem = useRoute()?.params?.item;
    const [expDetails, setExpDetails] = useState({
        compName: routeItem?.compName,
        jobTitle: routeItem?.jobTitle,
        startDate: routeItem?.startDate,
        endDate: routeItem?.endDate,
        details: routeItem?.details,
    })


    const routeIndex = useRoute()?.params?.index;
    const [checkDate, setCheckDate] = useState('');
    const [date, setDate] = useState(new Date(1598051730000));
    const epDetails = useSelector(state => state.reducerSections.experience);

    useEffect(() => {
        console.log('epDetails.length: ', epDetails.length);

        if (checkDate == 'stda') {

            console.log(setVal.current, 'setValue current')
            setVal.current('startDate', `${date.getDate()} / ${date.getMonth()} / ${date.getFullYear()}`, true)


        } else if (checkDate == 'enda') {

            setVal.current('endDate', `${date.getDate()} / ${date.getMonth()} / ${date.getFullYear()}`, true)
        }

    }, [date]);


    useEffect(() => {
        console.log('routeItem: ', routeItem);
        console.log('routeIndexUseEffect: ', routeIndex);
        if (routeItem) {
            setExpDetails({
                ...expDetails,
                compName: routeItem.compName,
                jobTitle: routeItem.jobTitle,
                startDate: routeItem.startDate,
                endDate: routeItem.endDate,
                details: routeItem.details,
            })
        }

    }, []);


    const addDataToRedux = () => {
        dispatch(addExpDetails(expDetails));
    }




    const onChange = (event, selectedDate) => {
        const currentDate = selectedDate;
    
        setDate(currentDate)

    };

    const showMode = (currentMode) => {
        DateTimePickerAndroid.open({
            value: date,
            onChange,
            mode: currentMode,
            is24Hour: true,
        });
    };

    const showDatepicker = () => {
        showMode('date');
    };


    useEffect(() => {
        if (submit) {
            setSubmit(false)
            if (routeItem) {
                console.log('routeIndex: ', routeIndex);
                dispatch(deleteExperienceDetailsItem(routeIndex))
            }
            addDataToRedux()

            if (from != 'fro') {
                navigation.goBack();
            }

        }

    }, [expDetails])

    const addFormikValues = (values) => {
        console.log(values, '---------');

        setExpDetails({
            ...expDetails,
            compName: values.compName,
            jobTitle: values.jobTitle,
            details: values.details,
            startDate: values.startDate,
            endDate: values.endDate
        })


    }


    return (
        // <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        //     style={{ flex: 1, }}>

        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>

            <Formik
                validationSchema={validations.expValidationSchema}
                initialValues={expDetails}
                onSubmit={(values,) => {
                    console.log(values)
                    setSubmit(true)
                    addFormikValues(values)
                }}
            >
                {({ handleChange, handleBlur, handleSubmit, values, errors, isValid, touched, setFieldValue, setFieldTouched, setTouched }) => (
                    <>
                        <View style={{
                            width: '95%', height: errors.compName || errors.details || errors.endDate || errors.startDate || errors.jobTitle ? 600 : 490, backgroundColor: '#fff', marginTop: 15, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
                            shadowOpacity: 1,
                            shadowRadius: 10,
                            elevation: 8,
                            shadowColor: "grey",
                            marginBottom: 8

                        }}>
                            <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#34BBCE', '#4664BE']} style={{ height: 50, backgroundColor: 'red', borderTopRightRadius: 15, borderTopLeftRadius: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 8 }}>
                                <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff', }}>Experience Example</Text>
                            </LinearGradient>

                            <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginLeft: 10, marginTop: 14 }}>Company Name</Text>
                            <TextInput returnKeyType='next' ref={expDetailsRef.compName} autoFocus={true} style={{ width: '95%', height: 45, borderWidth: 0.8, borderColor: '#9AA9B1', alignSelf: 'center', marginTop: 5, paddingLeft: 15, borderRadius: 5 }} placeholder=' XYZ Company' value={values.compName}

                                onChangeText={
                                    handleChange('compName')
                                }

                                onChange={() => {
                                    setFieldTouched('compName', true)
                                }}

                                onSubmitEditing={() => {
                                    expDetailsRef.jobTitle.current.focus()
                                }}
                            />

                            {errors.compName && touched.compName &&
                                <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginLeft: 10, marginTop: 5 }}>{errors.compName}</Text>
                            }

                            <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginLeft: 10, marginTop: 14 }}>Job Title</Text>
                            <TextInput returnKeyType='next' ref={expDetailsRef.jobTitle} style={{ width: '95%', height: 45, borderWidth: 0.8, borderColor: '#9AA9B1', alignSelf: 'center', marginTop: 5, paddingLeft: 15, borderRadius: 5 }} placeholder=' Project Manager' value={values.jobTitle}

                                onChangeText={
                                    handleChange('jobTitle')
                                }
                                onChange={() => {
                                    setFieldTouched('jobTitle', true)
                                }}
                        
                                onSubmitEditing={() => {
                                    expDetailsRef.startDate.current.focus()
                                }}
                            />

                            {errors.jobTitle && touched.jobTitle &&
                                <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginLeft: 10, marginTop: 5 }}>{errors.jobTitle}</Text>
                            }
                            <View style={{ flexDirection: 'row' }}>
                                <View style={{ flex: 1 }}>
                                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginLeft: 10, marginTop: 14 }}>Start Date</Text>
                                    <View style={{ width: '92%', height: 45, borderWidth: 0.8, borderColor: '#9AA9B1', alignSelf: 'center', marginTop: 5, paddingHorizontal: 10, borderRadius: 5, alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' }}>
                                        <TextInput returnKeyType='next' ref={expDetailsRef.startDate} style={{ }} value={values.startDate} placeholder=' 9/7/2023'

                                            onChangeText={
                                                handleChange('startDate')
                                            }
                                            
                                            onChange={() => {
                                                setFieldTouched('startDate', true)
                                            }}
                                            onSubmitEditing={() => {
                                                expDetailsRef.endDate.current.focus()
                                            }}
                                        />

                                        <TouchableOpacity onPress={() => {
                                            setCheckDate('stda')
                                            console.log(setFieldValue, 'seValues----');
                                            setVal.current = setFieldValue
                                            showDatepicker()
                                        }}>
                                            <Icon
                                                name='calendar'
                                                type='font-awesome'
                                                color='#000'
                                                size={20}
                                            />
                                        </TouchableOpacity>

                                    </View>

                                    {errors.startDate && touched.startDate &&
                                        <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginLeft: 10, marginTop: 5 }}>{errors.startDate}</Text>
                                    }
                                </View>

                                <View style={{ flex: 1 }}>
                                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginLeft: 10, marginTop: 14 }}>End Date</Text>
                                    <View style={{ width: '92%', height: 45, borderWidth: 0.8, borderColor: '#9AA9B1', alignSelf: 'center', marginTop: 5, paddingHorizontal: 10, borderRadius: 5, alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' }}>
                                        <TextInput returnKeyType='next' ref={expDetailsRef.endDate} style={{}} value={values.endDate} placeholder=' 9/7/2023'

                                            onChangeText={
                                                handleChange('endDate')
                                            }
                                            onChange={() => {
                                                setFieldTouched('endDate', true)
                                            }}
                                           
                                            onSubmitEditing={() => {
                                                expDetailsRef.details.current.focus()
                                            }}
                                        />

                                        <TouchableOpacity onPress={() => {
                                            setCheckDate('enda')
                                            setVal.current = setFieldValue
                                            showDatepicker()
                                        }}>
                                            <Icon
                                                name='calendar'
                                                type='font-awesome'
                                                color='#000'
                                                size={20}
                                            />
                                        </TouchableOpacity>
                                    </View>
                                    {errors.endDate && touched.endDate &&
                                        <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginLeft: 10, marginTop: 5 }}>{errors.endDate}</Text>
                                    }
                                </View>

                            </View>

                            <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginLeft: 10, marginTop: 28 }}>Details</Text>
                            <TextInput returnKeyType='done' ref={expDetailsRef.details} style={{ width: '95%', height: 120, borderWidth: 0.8, borderColor: '#9AA9B1', alignSelf: 'center', marginTop: 5, paddingLeft: 15, borderRadius: 5, textAlignVertical: 'top' }} value={values.details}

                                multiline={true}
                                onChangeText={
                                    handleChange('details')
                                }
                                onChange={() => {
                                    setFieldTouched('details', true)
                                }}
                               
                                onSubmitEditing={() => {

                                    if (isValid) {
                                        handleSubmit()
                                    }
                                    // setSubmit(true)
                                    // addFormikValues(values)

                                }}
                            />

                            {errors.details && touched.details &&
                                <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginLeft: 10, marginTop: 5 }}>{errors.details}</Text>
                            }
                        </View>

                        <View style={{ alignSelf: 'center', marginTop: 32, flexDirection: 'row', marginBottom: 25 }}>
                            <TouchableOpacity disabled={!isValid} onPress={() => handleSubmit()}>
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
        // </KeyboardAvoidingView>
    )
}

export default ExpInput;