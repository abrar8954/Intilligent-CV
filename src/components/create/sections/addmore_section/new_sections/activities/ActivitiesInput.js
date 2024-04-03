import { View, Text, TextInput, TouchableOpacity, ScrollView, } from 'react-native'
import React, { useState, useEffect, } from 'react'
import { Icon } from '@rneui/themed';
import LinearGradient from 'react-native-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation, useRoute } from '@react-navigation/native';
import * as yup from 'yup'
import { Formik, } from 'formik'
import { addActivities, deleteActivitiesDetailsItem } from '../../../../../../../redux/actions';
import { validations } from '../../../../../../../assets';

const ActivitiesInput = ({ from }) => {

    const [submit, setSubmit] = useState(false)


    const navigation = useNavigation();
    const dispatch = useDispatch();
    const routeItem = useRoute()?.params?.item;
    const [activities, setActivities] = useState({activts: routeItem?.activts})

    const routeIndex = useRoute()?.params?.index;


    const addDataToRedux = () => {
        dispatch(addActivities(activities));
    }



    useEffect(() => {
        if (submit) {
            setSubmit(false)
            if (routeItem) {
                console.log('routeIndex: ', routeIndex);
                dispatch(deleteActivitiesDetailsItem(routeIndex))
            }
            addDataToRedux()

            if (from != 'fro') {
                navigation.goBack();
            }

        }

    }, [activities])

    const addFormikValues = (values) => {
        console.log(values, '---------');

        setActivities({
            ...activities,
            activts: values.activts
        })


    }


    return (

        <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>

            <Formik
                validationSchema={validations.activtsValidationSchema}
                initialValues={activities}
                onSubmit={(values,) => {
                    console.log(values)
                    setSubmit(true)
                    addFormikValues(values)
                }}
            >
                {({ handleChange, handleBlur, handleSubmit, values, errors, isValid, touched, }) => (
                    <>
                        <View style={{
                            width: '95%', height: errors.activts ? 250 : 220, backgroundColor: '#fff', marginTop: 15, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
                            shadowOpacity: 1,
                            shadowRadius: 10,
                            elevation: 8,
                            shadowColor: "grey",
                            marginBottom: 8

                        }}>
                            <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#34BBCE', '#4664BE']} style={{ height: 50, backgroundColor: 'red', borderTopRightRadius: 15, borderTopLeftRadius: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 8 }}>
                                <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff', }}>Activities Example</Text>
                            </LinearGradient>

                            <TextInput returnKeyType='done' autoFocus={true} style={{ width: '95%', height: 110, borderWidth: 0.8, borderColor: '#9AA9B1', alignSelf: 'center',  marginTop: 26, paddingLeft: 15, borderRadius: 5, textAlignVertical: 'top' }} placeholder=' ' value={values.activts}

                                onChangeText={
                                    handleChange('activts')
                                }
                                onSubmitEditing={() => {
                                    // setSubmit(true)
                                    // addFormikValues(values)

                                    if (isValid) {           
                                        handleSubmit()
                                    }
                                }}
                            />

                            {errors.activts &&
                                <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginLeft: 10, marginTop: 5 }}>{errors.activts}</Text>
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

export default ActivitiesInput;