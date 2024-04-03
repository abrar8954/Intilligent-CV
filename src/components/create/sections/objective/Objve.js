import { View, Text, TextInput, TouchableOpacity } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import LinearGradient from 'react-native-linear-gradient';
import { Icon } from '@rneui/themed';
import { useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import { addObjectiveDetails } from '../../../../../redux/actions';
import { Formik, } from 'formik'
import { validations } from '../../../../../assets';

const Objve = () => {
    const [submit, setSubmit] = useState(false)
    const navigation = useNavigation();
    const objecve = useSelector(state => state.reducerSections.objective);
    console.log('objecve------: ', objecve.paraObjective);
    const [objective, setObjective] = useState({
        paraObjective: objecve.paraObjective,
        // selectedTab: null
    });
    const setVal = useRef(null);


    const dispatch = useDispatch();

    const addDataToRedux = () => {
        dispatch(addObjectiveDetails(objective));
        navigation.goBack();
    }

    useEffect(() => {

        if (objecve) {

            setVal.current('paraObjective',objecve.paraObjective, false)
        }

    }, [objecve]);


    useEffect(() => {
        if (submit) {
            setSubmit(false)
            addDataToRedux()

        }

    }, [objective])

    const addFormikValues = (values) => {
        console.log(values, '---------');

        setObjective({
            ...objective,
            paraObjective: values.paraObjective,

        })

    }


    return (
        <View style={{ flex: 1 }}>

            <Formik
                validationSchema={validations.objValidationSchema}
                initialValues={objecve}
                onSubmit={(values,) => {
                    console.log(values)
                    setSubmit(true)
                    addFormikValues(values)
                }}
            >
                {({ handleChange, handleBlur, handleSubmit, values, errors, isValid, touched,setFieldValue}) => (
                  
                    setVal.current = setFieldValue,
                    <>
                        <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginLeft: 10, marginTop: 28 }}>Objective</Text>
                        <TextInput returnKeyType='done' autoFocus={true} style={{ width: '95%', height: 180, borderWidth: 0.8, borderColor: '#9AA9B1', alignSelf: 'center', marginTop: 5, paddingLeft: 15, borderRadius: 5, fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', textAlignVertical: 'top' }} value={values.paraObjective}

                            onChangeText={
                                handleChange('paraObjective')
                            }

                            multiline={true}

                            onSubmitEditing={() => {

                                if (isValid) {           
                                    handleSubmit()
                                }

                            }}
                        />

                        {errors.paraObjective &&
                            <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginLeft: 10, marginTop: 5 }}>{errors.paraObjective}</Text>
                        }

                        <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '', marginBottom: 35, marginTop: 25, justifyContent: 'center' }}>
                            <TouchableOpacity onPress={() => navigation.navigate('ExampleObj', { from: 'fro' })}>
                                <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#34BBCE', '#4664BE']} style={{ width: 210, height: 45, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center', borderRadius: 30, alignSelf: 'flex-end', flexDirection: 'row' }}>
                                    <Icon
                                        name='folder'
                                        type='font-awesome'
                                        color='#fff'
                                        size={20}
                                    />
                                    <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff', marginLeft: 10 }}>Select Objective</Text>
                                </LinearGradient>
                            </TouchableOpacity>

                            <TouchableOpacity disabled={!isValid} onPress={() => handleSubmit()} style={{ marginLeft: 20 }}>
                                <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#139D7C', '#3EAA59']} style={{ width: 110, height: 45, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center', borderRadius: 30, alignSelf: 'flex-end', flexDirection: 'row' }}>
                                    <Icon
                                        name='check'
                                        type='font-awesome'
                                        color='#fff'
                                        size={20}
                                    />
                                    <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff', marginLeft: 10 }}>Save</Text>
                                </LinearGradient>
                            </TouchableOpacity>
                        </View>
                    </>
                )}
            </Formik>

        </View>
    )
}

export default Objve;