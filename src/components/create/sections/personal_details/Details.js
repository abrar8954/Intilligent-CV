import { View, Text, TextInput, ScrollView, Image, TouchableOpacity, Button } from 'react-native'
import React, { useEffect, useState, useRef } from 'react'
import { icons, validations } from '../../../../../assets';
import LinearGradient from 'react-native-linear-gradient';
import { Icon } from '@rneui/themed';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { useDispatch, useSelector } from 'react-redux';
import { addNotLoggedInUsers, addPersonalDetails } from '../../../../../redux/actions';
import * as yup from 'yup'
import { Formik } from 'formik'
import { useNavigation } from '@react-navigation/native';
import SocialMediaLinksInput from '../../../../reusable_components/SocialMediaLinksInput';
import storage from '@react-native-firebase/storage';
import database from '@react-native-firebase/database';
import messaging from '@react-native-firebase/messaging';


const Details = () => {
    const [personalDetails, setPersonalDetails] = useState({
        name: '',
        address: '',
        email: '',
        phone: '',
        image: '',
        reqJob: '',
        linkface: '',
        linktwit: '',
        linkinst: '',
        linklinke: '',
        linkgith: '',
    })

    const personalDetailsRef = {
        name: useRef(null),
        address: useRef(null),
        email: useRef(null),
        phone: useRef(null),
        image: useRef(null),
        reqJob: useRef(null),
        linkface: useRef(null),
        linktwit: useRef(null),
        linkinst: useRef(null),
        linklinke: useRef(null),
        linkgith: useRef(null),
    };

    const [enable, setEnable] = useState(false)
    const perDetails = useSelector(state => state.reducerSections.personalDetails);

    const dispatch = useDispatch();
    // console.log('personalDetails.email: ', personalDetails.email);
    const addDataToRedux = () => {
        console.log('personalDetails: ', personalDetails);
        console.log('enable1: ', enable);

        dispatch(addPersonalDetails(personalDetails));
        console.log('enable2: ', enable);
    }
    const navigation = useNavigation();

    // useEffect(() => {
    //     dispatch(addPersonalDetails(personalDetails));
    // }, [personalDetails]);


    useEffect(() => {
        // console.log('perDetails: ', perDetails);
        // setEnable(false)
        if (perDetails && (perDetails.image !== personalDetails.image || perDetails.address !== personalDetails.address)) {
            setPersonalDetails({
                ...personalDetails,
                image: perDetails.image,
                address: perDetails.address,
                // name: perDetails.name,
                // email: perDetails.email,
                // phone: perDetails.phone
            })
        }


        // console.log('personalDetails.email: ', personalDetails.email);
        // console.log('personalDetails.email: ', personalDetails.name);
        // console.log('personalDetails.email: ', personalDetails.phone);

    }, [perDetails]);


    const phoneRegExp = /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/
    const socialLinksRegex = '^(http|https)://'

    const loginValidationSchema = yup.object().shape({
        email: yup
            .string()
            .email("Please enter valid email")
            .required('Email Address is Required'),

        reqJob: yup.string()
            .min(2, "Mininum 2 characters")
            .max(20, "Too Long")
            .required("Your job is required"),

        phone: yup.string()
            .required("Phone number is required")
            .matches(phoneRegExp, 'Phone number is not valid')
            .min(5, "too short")
            .max(11, "too long"),

        name: yup.string()
            .min(2, "Mininum 2 characters")
            .max(20, "Too Long")
            .required("Your name is required"),

        linkface: yup.string()
            .matches(socialLinksRegex, 'Link is not valid'),

        linkgith: yup.string()
            .matches(socialLinksRegex, 'Link is not valid'),

        linkinst: yup.string()
            .matches(socialLinksRegex, 'Link is not valid'),

        linklinke: yup.string()
            .matches(socialLinksRegex, 'Link is not valid'),

        linktwit: yup.string()
            .matches(socialLinksRegex, 'Link is not valid'),

    })

    const gallery = async () => {
        const result = await launchImageLibrary({ mediaType: 'photo' });
        const image = result.assets.map(img => {
            return img.uri;
        })
        console.log('imageGallery: ', image);
        console.log('result: ', result);
        console.log('imageGalleryimage[0]: ', image[0]);

        setPersonalDetails({
            ...personalDetails,
            image: image[0]
        })

    }


    useEffect(() => {
        console.log('enable3: ', enable);
        if (personalDetails.name || personalDetails.address || personalDetails.email || personalDetails.phone || personalDetails.image) {
            addDataToRedux();
        }
    }, [personalDetails])

    const addFormikValues = (values) => {
        console.log(values, '---------');

        setPersonalDetails({
            ...personalDetails,
            email: values.email,
            phone: values.phone,
            name: values.name,
            reqJob: values.reqJob,
            linkface: values.linkface,
            linkgith: values.linkgith,
            linkinst: values.linkinst,
            linklinke: values.linklinke,
            linktwit: values.linktwit,
        })

        navigation.goBack()

    }

    useEffect(() => {
        console.log('personalDetails.image: ', personalDetails.image);

        if (personalDetails.image) {
            uploadImageToFireStorage(personalDetails.image)
        }

    }, [personalDetails.image])

    const uploadImageToFireStorage = async (image) => {
        
        const imageId = database().ref('/image').push().key;

        storage().ref(`/intelliCVImages/personalDetailsImages/${imageId}`).putFile(image).then(async () => {
            console.log('Uploaded..');
            await storage().ref(`/intelliCVImages/personalDetailsImages/${imageId}`).getDownloadURL().then((url) => {
                
                console.log('urlImgPr', url,);
              
                addNotLoggedInUsersToRedux(url)

            });

        }).catch((err) => {
            console.log(err);
        });


    }


    const addNotLoggedInUsersToRedux = (url) => {
        console.log(url, '-----------------');
        dispatch(addNotLoggedInUsers({
            image: url,

        }));
    }

    return (
        <ScrollView style={{ flex: 1, backgroundColor: '#fff' }} showsVerticalScrollIndicator={false}>

            <Formik
                validationSchema={validations.personalDetailsValidationSchema}
                initialValues={perDetails}
                onSubmit={(values, { setSubmitting }) => {
                    console.log(values)

                    addFormikValues(values)
                }}
            >
                {({ handleChange, handleBlur, handleSubmit, values, errors, isValid, touched, setFieldTouched }) => (
                    <>
                        <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginLeft: 10, marginTop: 10 }}>Name</Text>
                        <TextInput returnKeyType='next' ref={personalDetailsRef.name} autoFocus={true} style={{ width: '95%', height: 45, borderWidth: 0.8, borderColor: '#9AA9B1', alignSelf: 'center', marginTop: 5, paddingLeft: 15, borderRadius: 5 }} value={values.name} placeholder=' xyz88' onChangeText={

                            handleChange('name')
                          
                        }

                            onChange={() => {
                                setFieldTouched('name', true)
                            }}

                            onSubmitEditing={() => {
                                personalDetailsRef.reqJob.current.focus()
                            }}
                        />

                        {console.log(touched, ' :touched')}
                        {console.log(errors, ' :errors')}
                        {errors.name && touched.name &&

                            <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginLeft: 10, marginTop: 5 }}>{errors.name}</Text>
                        }


                        <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginLeft: 10, marginTop: 10 }}>Job Title</Text>
                        <TextInput returnKeyType='next' ref={personalDetailsRef.reqJob} style={{ width: '95%', height: 45, borderWidth: 0.8, borderColor: '#9AA9B1', alignSelf: 'center', marginTop: 5, paddingLeft: 15, borderRadius: 5 }} value={values.reqJob} placeholder=' xyz developer' onChangeText={

                            handleChange('reqJob')
                           
                        }

                            onChange={() => {
                                setFieldTouched('reqJob', true)
                            }}
                            onSubmitEditing={() => {
                                personalDetailsRef.address.current.focus()
                            }}
                        />

                        {errors.reqJob && touched.reqJob &&

                            <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginLeft: 10, marginTop: 5 }}>{errors.reqJob}</Text>
                        }

                        <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginLeft: 10, marginTop: 28 }}>Address</Text>
                        <TextInput returnKeyType='next' ref={personalDetailsRef.address} style={{ width: '95%', height: 200, borderWidth: 0.8, borderColor: '#9AA9B1', alignSelf: 'center', marginTop: 5, paddingLeft: 15, borderRadius: 5, textAlignVertical: 'top', color: '#000' }} multiline={false} value={personalDetails.address} onChangeText={(txt) => {
                            setPersonalDetails({
                                ...personalDetails,
                                address: txt
                            })
                        }}

                            onSubmitEditing={() => {
                                personalDetailsRef.email.current.focus()
                            }}
                        />

                        <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginLeft: 10, marginTop: 28 }}>Email</Text>
                        <TextInput returnKeyType='next' ref={personalDetailsRef.email} style={{ width: '95%', height: 45, borderWidth: 0.8, borderColor: '#9AA9B1', alignSelf: 'center', marginTop: 5, paddingLeft: 15, borderRadius: 5 }} placeholder=' myresume@gmail.com' onBlur={handleBlur('email')}
                            value={values.email}
                            keyboardType="email-address" onChangeText={

                                handleChange('email')

                            }

                            onChange={() => {
                                setFieldTouched('email', true)
                            }}
                            onSubmitEditing={() => {
                                personalDetailsRef.phone.current.focus()
                            }}
                        />

                        {errors.email && touched.email &&
                            <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginLeft: 10, marginTop: 5 }}>{errors.email}</Text>
                        }

                        <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginLeft: 10, marginTop: 28 }}>Phone</Text>
                        <TextInput returnKeyType='next' ref={personalDetailsRef.phone} style={{ width: '95%', height: 45, borderWidth: 0.8, borderColor: '#9AA9B1', alignSelf: 'center', marginTop: 5, paddingLeft: 15, borderRadius: 5, }} value={values.phone} placeholder=' 9876543210' onChangeText={

                            handleChange('phone')

                        }

                            onChange={() => {
                                setFieldTouched('phone', true)
                            }}
                            onSubmitEditing={() => {
                                // handleSubmit()
                                personalDetailsRef.linkface.current.focus()
                            }}
                        />

                        {errors.phone && touched.phone &&
                            <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginLeft: 10, marginTop: 5, }}>{errors.phone}</Text>
                        }


                        <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginLeft: 10, marginTop: 28 }}>Social Media Links</Text>


                        <SocialMediaLinksInput name={'facebook'} personalDetailsRef={personalDetailsRef.linkface} values={values.linkface} onChangeText={handleChange('linkface')} mL={10} onChange={() => { setFieldTouched('linkface', true) }} mT={6}
                            onSubmitEditing={() => personalDetailsRef.linkinst.current.focus()} />
                        {errors.linkface && touched.linkface &&
                            <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginLeft: 10, marginTop: 5, }}>{errors.linkface}</Text>
                        }
                        <SocialMediaLinksInput name={'instagram'} personalDetailsRef={personalDetailsRef.linkinst} values={values.linkinst} onChangeText={handleChange('linkinst')} mL={5} onChange={() => { setFieldTouched('linkinst', true) }} mT={10}
                            onSubmitEditing={() => personalDetailsRef.linktwit.current.focus()} />
                        {errors.linkinst && touched.linkinst &&
                            <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginLeft: 10, marginTop: 5, }}>{errors.linkinst}</Text>
                        }
                        <SocialMediaLinksInput name={'twitter'} personalDetailsRef={personalDetailsRef.linktwit} values={values.linktwit} onChangeText={handleChange('linktwit')} mL={5} onChange={() => { setFieldTouched('linktwit', true) }} mT={10}
                            onSubmitEditing={() => personalDetailsRef.linklinke.current.focus()} />
                        {errors.linktwit && touched.linktwit &&
                            <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginLeft: 10, marginTop: 5, }}>{errors.linktwit}</Text>
                        }
                        <SocialMediaLinksInput name={'linkedin'} personalDetailsRef={personalDetailsRef.linklinke} values={values.linklinke} onChangeText={handleChange('linklinke')} mL={5} onChange={() => { setFieldTouched('linklinke', true) }} mT={10}
                            onSubmitEditing={() => personalDetailsRef.linkgith.current.focus()} />
                        {errors.linklinke && touched.linklinke &&
                            <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginLeft: 10, marginTop: 5, }}>{errors.linklinke}</Text>
                        }
                        <SocialMediaLinksInput name={'github'} personalDetailsRef={personalDetailsRef.linkgith} values={values.linkgith} onChangeText={handleChange('linkgith')} mL={5} onChange={() => { setFieldTouched('linkgith', true) }} mT={10}
                            onSubmitEditing={() => () => personalDetailsRef.image.current.focus()} />
                        {errors.linkgith && touched.linkgith &&
                            <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginLeft: 10, marginTop: 5, }}>{errors.linkgith}</Text>
                        }

                        <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginLeft: 10, marginTop: 28 }}>Photo (Optional)</Text>
                        <View style={{ flexDirection: 'row', marginTop: 8, width: '85%', backgroundColor: '', justifyContent: 'space-between', }}>

                            <TouchableOpacity onPress={() => { gallery() }}>
                                <Image ref={personalDetailsRef.image} source={personalDetails?.image ? { uri: personalDetails?.image } : icons.openGallery} style={{ width: 110, height: 110, marginLeft: 10 }} />
                            </TouchableOpacity>

                            <View style={{}}>
                                <TouchableOpacity onPress={() => { gallery() }}>
                                    <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#34BBCE', '#4664BE']} style={{ width: 110, height: 45, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center', borderRadius: 30, alignSelf: 'flex-end', }}>
                                        <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff' }}>Change</Text>
                                    </LinearGradient>
                                </TouchableOpacity>

                                <TouchableOpacity onPress={() => {
                                    setPersonalDetails({
                                        ...personalDetails,
                                        image: null
                                    })
                                }}>
                                    <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#FF671B', '#FE8C05']} style={{ width: 110, height: 45, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center', borderRadius: 30, alignSelf: 'flex-end', marginTop: 15 }}>
                                        <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff' }}>Remove</Text>
                                    </LinearGradient>
                                </TouchableOpacity>
                            </View>
                        </View>


                        <View style={{ flexDirection: 'row', alignItems: 'center', backgroundColor: '', marginBottom: 35, marginTop: 45, justifyContent: 'center' }}>

                            <TouchableOpacity style={{ marginLeft: 20 }} disabled={!isValid} onPress={() => handleSubmit()}>
                                <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#FF671B', '#FE8C05']} style={{ width: 110, height: 45, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center', borderRadius: 30, alignSelf: 'flex-end', flexDirection: 'row' }}>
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
        </ScrollView>
    )
}

export default Details;
