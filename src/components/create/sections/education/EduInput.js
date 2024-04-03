import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native'
import React, { useEffect, useState, useRef } from 'react'
import { Icon } from '@rneui/themed';
import LinearGradient from 'react-native-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import { addEducDetails, addEducationItem, deleteEducationItem, deleteEducationDetailsItem, addEducationItemDetails } from '../../../../../redux/actions';
import EducItemCard from '../../../../reusable_components/components_cards/EducItemCard';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Calendar, LocaleConfig } from 'react-native-calendars';
import EduListItemCard from '../../../../reusable_components/components_cards/ListItemCard';
import { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { ScrollView } from 'react-native-gesture-handler';
import * as yup from 'yup'
import { Formik, } from 'formik'
import { validations } from '../../../../../assets';


const EduInput = ({ from }) => {
    const [submit, setSubmit] = useState(false)
    const [dateCheck, setDateCheck] = useState({
        startDateCheck: false,
        endDateCheck: false,
    })
    const addDataToRedux = () => {
        console.log('educAllDetails_addDataToRedux: ', educDetails);
        dispatch(addEducDetails(educDetails));

    }
    const setVal = useRef(null);
    const handlechnge = useRef(null);

    const navigation = useNavigation();
    const dispatch = useDispatch();
    const routeItem = useRoute()?.params?.item;
    const routeIndex = useRoute()?.params?.index;
    const [educDetails, setEducDetails] = useState({
        course: routeItem?.course,
        school: routeItem?.school,
        grade: routeItem?.grade,
        startDate: routeItem?.startDate,
        endDate: routeItem?.endDate,
        // year: '',
    })
    const educDetailsRef = {
        course: useRef(null),
        school: useRef(null),
        grade: useRef(null),
        startDate: useRef(null),
        endDate: useRef(null),
    };

    const [disability, setDisability] = useState(false);
    const [checkDate, setCheckDate] = useState('');
    const [date, setDate] = useState(new Date(1598051730000));

    // useEffect(() => {

    //     if (checkDate == 'stda') {
    //         console.log('educDetails.startDate: ', educDetails.startDate);

    //         setDateCheck({
    //             ...dateCheck,
    //             startDateCheck: true
    //         })

    //         setEducDetails({
    //             ...educDetails,
    //             startDate: `${date.getDate()} / ${date.getMonth()} / ${date.getFullYear()}`,
    //         })

    //     } else if (checkDate == 'enda') {
    //         setDateCheck({
    //             ...dateCheck,
    //             endDateCheck: true
    //         })

    //         setEducDetails({
    //             ...educDetails,
    //             endDate: `${date.getDate()} / ${date.getMonth()} / ${date.getFullYear()}`,
    //         })
    //     }


    //     console.log('educDetails.startDate: ', educDetails.startDate);

    // }, [date]);


    // useEffect(() => {

    //     handleDate(handleChange)

    // }, [date]);


    // const handleDate = (handleChange) => {

    //     if (checkDate == 'stda') {
    //         console.log('educDetails.startDate: ', educDetails.startDate);
    //         // setEducDetails({
    //         //     ...educDetails,
    //         //     startDate: `${date.getDate()} / ${date.getMonth()} / ${date.getFullYear()}`,
    //         // })
    //         handleChange('startDate')
    //     } else if (checkDate == 'enda') {
    //         // setEducDetails({
    //         //     ...educDetails,
    //         //     endDate: `${date.getDate()} / ${date.getMonth()} / ${date.getFullYear()}`,
    //         // })

    //         handleChange('endDate')
    //     }


    //     console.log('educDetails.startDate: ', educDetails.startDate);
    // }

    useEffect(() => {

        if (checkDate == 'stda') {
            console.log('educDetails.startDate-------: ', educDetails.startDate);

            setVal.current('startDate', `${date.getDate()} / ${date.getMonth()} / ${date.getFullYear()}`, true)
            // handlechnge.current('startDate')

        } else if (checkDate == 'enda') {
            console.log('educDetails.endtDate-------: ', educDetails.startDate);
            setVal.current('endDate', `${date.getDate()} / ${date.getMonth()} / ${date.getFullYear()}`, true)
            // handlechnge.current('endDate')
        }


        // console.log('educDetails.startDate: ', educDetails.startDate);

    }, [date]);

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

    // useEffect(() => {
    //     console.log('routeItem: ', routeItem);
    //     console.log('routeIndexUseEffect: ', routeIndex);
    //     if (routeItem) {
    //         console.log('routeItem1: ', routeItem.course);
    //         setEducDetails({
    //             ...educDetails,
    //             course: routeItem.course,
    //             school: routeItem.school,
    //             grade: routeItem.grade,
    //             startDate: routeItem.startDate,
    //             endDate: routeItem.endDate,

    //         })
    //     }

    // }, [routeItem]);

    // useEffect(() => {
    //     console.log('routeItem: ', routeItem);
    //     console.log('routeIndexUseEffect: ', routeIndex);
    //     if (routeItem) {
    //         setEducDetails({
    //             ...educDetails,
    //             course: routeItem.course,
    //             school: routeItem.school
    //         })
    //     }

    // }, []);

    // useEffect(() => {

    //     if (educDetails.course.length > 0 && educDetails.school.length > 0 && educDetails.grade.length > 0 && educDetails.startDate.length > 0 && educDetails.endDate.length > 0) {

    //         setDisability(true);
    //     } else {

    //         setDisability(false);
    //     }

    // }, [educDetails])


    useEffect(() => {

        if (educDetails?.startDate?.length > 0 && educDetails?.endDate?.length > 0) {

            setDisability(true);
        } else {

            setDisability(false);
        }

    }, [educDetails.startDate, educDetails.endDate])

    const validationSchema = yup.object().shape({
        course: yup.string()
            .min(2, "Mininum 2 characters")
            .max(20, "Too Long")
            .required("Course is required"),

        school: yup.string()
            .min(2, "Mininum 2 characters")
            .max(20, "Too Long")
            .required("School is required"),

        grade: yup.string()
            .min(2, "Mininum 2 characters")
            .max(20, "Too Long")
            .required("Grade is required"),

        startDate: yup.string()
            .min(2, "Mininum 2 characters")
            .max(20, "Too Long")
            .required("Start Date is required"),

        endDate: yup.string()
            .min(2, "Mininum 2 characters")
            .max(20, "Too Long")
            .required("End Date is required"),

    })


    useEffect(() => {
        if (submit) {
            setSubmit(false)
            if (routeItem) {
                console.log('routeIndex: ', routeIndex);
                dispatch(deleteEducationDetailsItem(routeIndex))
            }
            addDataToRedux()

            if (from != 'fro') {
                navigation.goBack();
            }
        }

    }, [educDetails])

    const addFormikValues = (values) => {
        console.log(values, '---------');

        setEducDetails({
            ...educDetails,
            course: values.course,
            school: values.school,
            grade: values.grade,
            startDate: values.startDate,
            endDate: values.endDate
        })

        // navigation.goBack()

    }

    return (
        <ScrollView style={{ flex: 1, }} showsVerticalScrollIndicator={false}>

            <Formik
                validationSchema={validations.educValidationSchema}
                initialValues={educDetails}
                onSubmit={(values, { setSubmitting }) => {
                    console.log(values, '------')
                    setSubmit(true)
                    addFormikValues(values)
                }}
            >
                {({ handleChange, handleBlur, handleSubmit, values, errors, isValid, touched, setFieldValue, setFieldTouched,  }) => (
                    console.log('---errors---- ',errors.course, errors.grade, errors.school, errors.startDate, errors.endDate),
                    <>
                        <View style={{
                            width: '95%', height: errors.course || errors.grade || errors.school || errors.startDate || errors.endDate ? 540 : 438, backgroundColor: '#fff', marginTop: 15, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
                            shadowOpacity: 1,
                            shadowRadius: 10,
                            elevation: 8,
                            shadowColor: "grey",
                            marginBottom: 8

                        }}>

                            <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#34BBCE', '#4664BE']} style={{ height: 50, backgroundColor: 'red', borderTopRightRadius: 15, borderTopLeftRadius: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 8 }}>
                                <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff', }}>Education Example</Text>
                            </LinearGradient>

                            <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginLeft: 10, marginTop: 14 }}>Course / Degree</Text>
                            <TextInput returnKeyType='next' ref={educDetailsRef.course} autoFocus={true} style={{ width: '95%', height: 45, borderWidth: 0.8, borderColor: '#9AA9B1', alignSelf: 'center', marginTop: 5, paddingLeft: 15, borderRadius: 5 }} value={values.course} placeholder=' Software Engineering'

                                onChangeText={
                                    handleChange('course')
                                }

                                onChange={() => {
                                    setFieldTouched('course', true)
                                }}

                                onSubmitEditing={() => {
                                    educDetailsRef.school.current.focus()
                                }}
                            />


                            {errors.course && touched.course && <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginLeft: 10, marginTop: 5 }}>{errors.course}</Text>
                            }

                            <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginLeft: 10, marginTop: 25 }}>School / University</Text>
                            <TextInput returnKeyType='next' ref={educDetailsRef.school} style={{ width: '95%', height: 45, borderWidth: 0.8, borderColor: '#9AA9B1', alignSelf: 'center', marginTop: 5, paddingLeft: 15, borderRadius: 5 }} value={values.school} placeholder=' Abbottabad Uni'

                                onChangeText={
                                    handleChange('school')
                                }

                                onChange={() => {
                                    setFieldTouched('school', true)
                                }}

                                onSubmitEditing={() => {
                                    educDetailsRef.grade.current.focus()
                                }}
                            />

                            {errors.school && touched.school &&
                                <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginLeft: 10, marginTop: 5 }}>{errors.school}</Text>
                            }
                            <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginLeft: 10, marginTop: 25 }}>Grade / Score</Text>
                            <TextInput returnKeyType='next' ref={educDetailsRef.grade} style={{ width: '95%', height: 45, borderWidth: 0.8, borderColor: '#9AA9B1', alignSelf: 'center', marginTop: 5, paddingLeft: 15, borderRadius: 5 }} value={values.grade} placeholder=' 3.5 CGPA'

                                onChangeText={
                                    handleChange('grade')
                                }

                                onChange={() => {
                                    setFieldTouched('grade', true)
                                }}

                                onSubmitEditing={() => {
                                    educDetailsRef.startDate.current.focus()
                                }}
                            />

                            {errors.grade && touched.grade &&
                                <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginLeft: 10, marginTop: 5 }}>{errors.grade}</Text>
                            }
                            <View style={{ flexDirection: 'row' }}>
                                <View style={{ flex: 1 }}>
                                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginLeft: 10, marginTop: 14 }}>Start Date</Text>
                                    <View style={{ width: '92%', height: 45, borderWidth: 0.8, borderColor: '#9AA9B1', alignSelf: 'center', marginTop: 5, paddingHorizontal: 10, borderRadius: 5, alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' }}>
                                        <TextInput returnKeyType='next' ref={educDetailsRef.startDate} value={values.startDate} placeholder=' 9/7/2023'
                                            onChangeText={
                                                handleChange('startDate')
                                            }

                                            onChange={() => {
                                                setFieldTouched('startDate', true)
                                            }}

                                            // onChangeText={(txt) => {
                                            //     setEducDetails({
                                            //         ...educDetails,
                                            //         startDate: txt
                                            //     })
                                            // }}

                                            onSubmitEditing={() => {
                                                educDetailsRef.endDate.current.focus()
                                            }}
                                        />

                                        <TouchableOpacity onPress={() => {
                                            // handlechnge.current = handleChange
                                            setCheckDate('stda')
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

                                    {/* {educDetails?.startDate?.length < 1 && dateCheck.startDateCheck &&
                                        <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginLeft: 10, marginTop: 5 }}>Start Date is required</Text>
                                    } */}

                                    {errors.startDate && touched.startDate &&
                                        <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginLeft: 10, marginTop: 5 }}>{errors.startDate}</Text>
                                    }

                                </View>

                                <View style={{ flex: 1 }}>
                                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginLeft: 10, marginTop: 14 }}>End Date</Text>
                                    <View style={{ width: '92%', height: 45, borderWidth: 0.8, borderColor: '#9AA9B1', alignSelf: 'center', marginTop: 5, paddingHorizontal: 10, borderRadius: 5, alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between' }}>
                                        <TextInput returnKeyType='done' ref={educDetailsRef.endDate} value={values.endDate} placeholder=' 9/7/2023'

                                            onChangeText={
                                                handleChange('endDate')
                                            }
                                            onChange={() => {
                                                setFieldTouched('endDate', true)
                                            }}

                                            onSubmitEditing={() => {

                                                if (isValid) {
                                                    // setSubmit(true)
                                                    // addFormikValues(values)
                                                    console.log('isvalid');
                                                    handleSubmit()
                                                }


                                            }}
                                        />

                                        <TouchableOpacity onPress={() => {
                                            // handlechnge.current = handleChange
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

                        <View style={{ alignSelf: 'center', marginTop: 130, flexDirection: 'row', marginBottom: 25, }} />
                    </>
                )}
            </Formik>

        </ScrollView>

    )
}

export default EduInput;
