import { View, Text, Image, TextInput, TouchableOpacity, ScrollView, Modal, FlatList, KeyboardAvoidingView } from 'react-native'
import React, { useState, useEffect, useRef } from 'react'
import { Icon } from '@rneui/themed';
import LinearGradient from 'react-native-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { useNavigation, useRoute } from '@react-navigation/native';
import * as yup from 'yup'
import { Formik, } from 'formik'
import { addAwards, deleteAwardsDetailsItem } from '../../../../../../../redux/actions';
import { validations } from '../../../../../../../assets';

const AwardsInput = ({ from }) => {

    const [submit, setSubmit] = useState(false)


    const navigation = useNavigation();
    const dispatch = useDispatch();
    const routeItem = useRoute()?.params?.item;
    const [awards, setAwards] = useState({awrds: routeItem?.awrds})

    const routeIndex = useRoute()?.params?.index;
    const epDetails = useSelector(state => state.reducerSections.experience);



    useEffect(() => {
        console.log('routeItem: ', routeItem);
        console.log('routeIndexUseEffect: ', routeIndex);
        if (routeItem) {
            // setExpDetails({
            //     ...expDetails,
            //     compName: routeItem.compName,
            //     jobTitle: routeItem.jobTitle,
            //     startDate: routeItem.startDate,
            //     endDate: routeItem.endDate,
            //     details: routeItem.details,
            // })
        }

    }, []);


    const addDataToRedux = () => {
        dispatch(addAwards(awards));
    }



    useEffect(() => {
        if (submit) {
            setSubmit(false)
            if (routeItem) {
                console.log('routeIndex: ', routeIndex);
                dispatch(deleteAwardsDetailsItem(routeIndex))
            }
            addDataToRedux()

            if (from != 'fro') {
                navigation.goBack();
            }

        }

    }, [awards])

    const addFormikValues = (values) => {
        console.log(values, '---------');

        setAwards({
            ...awards,
            awrds: values.awrds
        })


    }

    const validationSchema = yup.object().shape({
        awrds: yup.string()
            .min(2, "Mininum 2 characters")
            .max(20, "Too Long")
            .required("Awards and Achiements details is required"),


    })

    return (

        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>

            <Formik
                validationSchema={validations.awrdsValidationSchema}
                initialValues={awards}
                onSubmit={(values, { setSubmitting }) => {
                    console.log(values)
                    setSubmit(true)
                    addFormikValues(values)
                }}
            >
                {({ handleChange, handleBlur, handleSubmit, values, errors, isValid, touched, }) => (
                    <>
                        <View style={{
                            width: '95%', height: errors.awrds ? 250 : 220, backgroundColor: '#fff', marginTop: 15, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
                            shadowOpacity: 1,
                            shadowRadius: 10,
                            elevation: 8,
                            shadowColor: "grey",
                            marginBottom: 8

                        }}>
                            <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#34BBCE', '#4664BE']} style={{ height: 50, backgroundColor: 'red', borderTopRightRadius: 15, borderTopLeftRadius: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 8 }}>
                                <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff', }}>Achievements & Awards Example</Text>
                            </LinearGradient>

                            <TextInput returnKeyType='done' autoFocus={true} style={{ width: '95%', height: 110, borderWidth: 0.8, borderColor: '#9AA9B1', alignSelf: 'center',  marginTop: 26, paddingLeft: 15, borderRadius: 5, textAlignVertical: 'top' }} placeholder=' ' value={values.awrds}

                                onChangeText={
                                    handleChange('awrds')
                                }
                                onSubmitEditing={() => {
                                    // setSubmit(true)
                                    // addFormikValues(values)
                                    if (isValid) {           
                                        handleSubmit()
                                    }
                                }}
                            />

                            {errors.awrds &&
                                <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginLeft: 10, marginTop: 5 }}>{errors.awrds}</Text>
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

                        <View style={{ alignSelf: 'center', marginTop: 130, flexDirection: 'row', marginBottom: 25, }} />
                    </>
                )}
            </Formik>
        </ScrollView>
    )
}

export default AwardsInput;