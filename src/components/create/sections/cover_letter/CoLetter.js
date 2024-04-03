import { View, Text, Image, TextInput, TouchableOpacity, ScrollView } from 'react-native'
import React, { useEffect, useState, useRef } from 'react'
import { Icon } from '@rneui/themed';
import LinearGradient from 'react-native-linear-gradient';
import CheckBox from 'react-native-check-box'
import RadioButtonRN from 'radio-buttons-react-native';
import { useDispatch, useSelector } from 'react-redux';
import { addCoverLetterDetails } from '../../../../../redux/actions';
import { useNavigation, useRoute } from '@react-navigation/native';
import * as yup from 'yup'
import { Formik, useFormik } from 'formik'
import { validations } from '../../../../../assets';

const CoLetter = () => {
    const [isChecked, setIsChecked] = useState([false, false]);
    const [submit, setSubmit] = useState(false)


    const coLettrDetailsRef = {
        detail: useRef(null),
        radioBtn: useRef(null),
        isCheck: useRef(null),
    };
    const navigation = useNavigation();
    const coleDetails = useSelector(state => state.reducerSections.coverLetter);
    const dispatch = useDispatch();
    const [coLetterDetails, setCoLetterDetails] = useState({
        detail: '',
        radioBtn: '',
        isCheck: [false, false],
    })

    const addDataToRedux = () => {
        dispatch(addCoverLetterDetails(coLetterDetails));
    }

    const data = [
        {
            label: 'Match with Curriculum Vitae'
        },
        {
            label: 'Simple Design'
        }
    ];

    useEffect(() => {
        console.log('coleDetails.detail: ', coleDetails);
        console.log('coleDetails.detailnonono: ', coleDetails.radioBtn);

        if (coleDetails) {
            setCoLetterDetails({
                ...coLetterDetails,
                detail: coleDetails.detail,
                isCheck: coleDetails.isCheck,
                radioBtn: coleDetails.radioBtn
            })
        }


        console.log('coleDetails.detail,,,,: ', coLetterDetails.isCheck);
    }, [coleDetails]);


    const handleItemClick = (index) => {
        const newArrayState = [...coLetterDetails.isCheck]; // create a copy of the array
        newArrayState[index] = !newArrayState[index]; // update the element at the given index
        setCoLetterDetails({
            ...coLetterDetails,
            isCheck: newArrayState
        })
        // setIsChecked(newArrayState); // set the new state of the array
        console.log('BelowisChecked: ', isChecked);
    };


    useEffect(() => {
        if (submit) {
            console.log('yes i am');
            setSubmit(false)
            addDataToRedux()

            navigation.goBack();
        }

    }, [coLetterDetails])

    const addFormikValues = (values) => {
        console.log(values, '---------');

        setCoLetterDetails({
            ...coLetterDetails,
            detail: values.detail,

        })

    }

    return (
        <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1, backgroundColor: '#fff' }}>



            <Formik
                validationSchema={validations.coLetterValidationSchema}
                initialValues={coLetterDetails}
                onSubmit={(values,) => {
                    console.log(values)
                    setSubmit(true)
                    addFormikValues(values)
                }}
            >
                {({ handleChange, handleBlur, handleSubmit, values, errors, isValid, touched, setFieldValue, setValues }) => (
                    <>
                        <TextInput returnKeyType='next' ref={coLettrDetailsRef.detail} style={{ width: '95%', height: 350, borderWidth: 0.8, borderColor: '#9AA9B1', alignSelf: 'center', marginTop: 25, paddingLeft: 15, borderRadius: 5, textAlignVertical: 'top' }} value={values.detail}

                            multiline={true}
                            onChangeText={
                                handleChange('detail')
                            }
                            onSubmitEditing={() => {
                                // coLettrDetailsRef.radioBtn.current.focus()
                                if (isValid) {           
                                    handleSubmit()
                                }
                            }}
                        />

                        {errors.detail &&
                            <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginLeft: 10, marginTop: 5 }}>{errors.detail}</Text>
                        }
                        <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', marginLeft: 18, marginTop: 18 }}>Select Design</Text>

                        <RadioButtonRN
                            // ref={coLettrDetailsRef.radioBtn}
                            data={data}
                            selectedBtn={(e) => {
                                setCoLetterDetails({
                                    ...coLetterDetails,
                                    radioBtn: e.label
                                })
                                console.log(e)
                            }}
                            box={false}
                            circleSize={15}
                            style={{ marginTop: 18, }}
                            textStyle={{ fontSize: 18, fontWeight: '400', color: '#6A7376', }}
                            initial={coLetterDetails.radioBtn == 'Simple Design' ? 2 : 1}
                        />

                        <CheckBox
                            style={{ marginTop: 15, marginLeft: 20 }}
                            onClick={() => {
                                handleItemClick(0);
                            }}
                            isChecked={coLetterDetails?.isCheck[0]}
                            rightText={'Include Photo'}
                            rightTextStyle={{ fontSize: 18, fontWeight: '400', color: '#6A7376', }}
                            checkBoxColor='#0074FF'

                        />

                        <CheckBox
                            style={{ marginTop: 15, marginLeft: 20 }}
                            onClick={() => {
                                handleItemClick(1);
                            }}
                            isChecked={coLetterDetails?.isCheck[1]}
                            rightText={'Include Signature'}
                            rightTextStyle={{ fontSize: 19, fontWeight: '400', color: '#6A7376', }}
                            checkBoxColor='#0074FF'
                        />

                        <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '', marginBottom: 35, marginTop: 45, justifyContent: 'flex-end', paddingRight: 18 }}>

                            <TouchableOpacity disabled={!isValid} onPress={() => handleSubmit()}>
                                <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#139D7C', '#3EAA59']} style={{ width: 110, height: 45, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center', borderRadius: 30, flexDirection: 'row' }}>
                                    <Icon
                                        name='check'
                                        type='font-awesome'
                                        color='#fff'
                                        size={20}
                                    />
                                    <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff', marginLeft: 10 }}>Save</Text>
                                </LinearGradient>
                            </TouchableOpacity>

                            <TouchableOpacity style={{ marginLeft: 20 }} onPress={() => {
                                setCoLetterDetails({
                                    radioBtn: '',
                                    isCheck: [false, false],
                                })

                                setValues({
                                    detail: '',
                                })
                            }}>
                                <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#FF4D2D', '#F64732']} style={{ width: 110, height: 45, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center', borderRadius: 30, flexDirection: 'row' }}>
                                    <Icon
                                        name='cross'
                                        type='entypo'
                                        color='#fff'
                                        size={25}
                                    />
                                    <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff', marginLeft: 10 }}>Clear</Text>
                                </LinearGradient>
                            </TouchableOpacity>

                        </View>
                    </>
                )}
            </Formik>
        </ScrollView>

    )
}

export default CoLetter;