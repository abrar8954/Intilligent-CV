import { StyleSheet, Text, TouchableOpacity, View, Image, ToastAndroid, Alert } from 'react-native'
import React, { useState, useEffect } from 'react'
import { useNavigation, useRoute } from '@react-navigation/native';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import database from '@react-native-firebase/database';
import AuthTextInput from '../../reusable_components/AuthTextInput';
import AuthBtn from '../../reusable_components/AuthBtn';
import Spinner from 'react-native-loading-spinner-overlay';
import Toast from 'react-native-simple-toast';
import { userAnalyticsCvSave, userAnalyticsLoginOrRegister } from '../../../utilies/helper';

const SignUp = () => {
    const [value, setValue] = useState(null);
    const navigation = useNavigation();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [userName, setUserName] = useState('');
    const [user, setUser] = useState('');
    const [initializing, setInitializing] = useState(true);
    const [visibleLoad, setVisibleLoad] = useState(false);
    const routeUrl = useRoute()?.params?.url;
    console.log('routeUrl----: ', routeUrl);
    const routeResumeImg = useRoute()?.params?.resumeImg;
    const routeResumeTmpltNme = useRoute()?.params?.resumeTmpltNme;
    const [checkErr, setCheckErr] = useState({
        errPassword: 'false',
        errEmail: 'false',
    });
    const [valOnZero, setValOnZero] = useState({
        pass: 'false',
        ema: 'false',
        use: 'false',
    });

    const [disability, setDisability] = useState(false);
    const randomId = database().ref('/shopData').push().key + 'withoutauth';

    useEffect(() => {
        const subscriber = auth().onAuthStateChanged(onAuthStateChanged);
        return subscriber; // unsubscribe on unmount
    }, []);

    function onAuthStateChanged(user) {
        setUser(user);
        if (initializing) setInitializing(false);
    };

    function onRegister() {
        setVisibleLoad(true);
        const resumeId = database().ref('/resumeData').push().key;

        auth().createUserWithEmailAndPassword(email, password)
            .then(() => {
                setVisibleLoad(false);

                userAnalyticsCvSave(routeResumeTmpltNme, auth()?.currentUser?.uid)
                firestore().collection("users_resume_app")
                    .doc(auth().currentUser.uid)
                    .set({
                        email,
                        userName,
                        password,

                    }).then(
                        () => {

                            console.log('Created Account Successful!');
                        })


                firestore().collection("recentResume")
                    .doc(auth().currentUser.uid)
                    .collection("recentResume")
                    .doc(resumeId)
                    .set({
                    
                        resume: /*'http://192.168.1.5:3030' + routeUrl*/routeUrl,
                        resumeId: resumeId,
                        resumeImg: routeResumeImg,
                        resumeTmpltNme: routeResumeTmpltNme,

                    }).then(
                        () => {
                            setVisibleLoad(false)
                            console.log('Created Account Successful!');
                            Toast.show('Resume\'s Saved', Toast.LONG,);
                            // navigation.navigate('PdfView', { url: routeUrl })
                            navigation.goBack()
                            navigation.goBack()
                            navigation.goBack()
                            
                        })
            }).catch(
                (e) => {
                    setVisibleLoad(false)
                    Alert.alert('Invalid', 'Something is wrong!', [
                        
                        { text: 'OK', onPress: () => console.log('OK Pressed') },
                    ]);
                    console.log('Created Account Failed!', e);
                }
            )
    }



    useEffect(() => {
        if (email)
            emailValid(email);
    }, [email,])



    useEffect(() => {

        if (password) {
            passwordValidation(password);
        }


    }, [password])


    useEffect(() => {

        if (checkErr.errEmail == 'allowed' && checkErr.errPassword == 'allowed' && email.length > 0 && password.length >= 6 && userName.length >= 3 && userName.length <= 23) {

            setDisability(true);
        } else {

            setDisability(false);
        }

    }, [password, email, checkErr])


    const passwordValidation = (password) => {
        console.log('password: ', password);

        if (!(password.length > 5)) {
            console.log("Not Valid");
            setCheckErr({
                ...checkErr,
                errPassword: 'true'
            })

        } else {
            console.log("Valid");
            setCheckErr({
                ...checkErr,
                errPassword: 'allowed'
            })

        }

    }


    const emailValid = emailPr => {
        let re = /\S+@\S+\.\S+/;
        let regex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/im;


        if (re.test(emailPr) || regex.test(emailPr)) {
            setCheckErr({
                ...checkErr,
                errEmail: 'allowed'
            })

            console.log("Valid");
        } else {
            setCheckErr({
                ...checkErr,
                errEmail: 'true'
            })

            console.log("Not Valid");
        }
    };


    
    return (
        <View style={{ flex: 1, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' }}>
            <Text style={{ marginTop: 40, color: '#34BBCE', fontSize: 35, fontFamily: 'Roboto-Medium', }}>SignUp</Text>

            <View style={{ marginTop: 30, }} />
            <AuthTextInput placeholder={'UserName'} leftIcon={'user'} value={userName} onChangeText={(txt) => { setUserName(txt) }}/>
            { userName.length > 20 || userName.length < 3 && userName ?
                <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginLeft: 10, marginTop: 5 }}>Name not correct..</Text>
                :
                null
            }
            <AuthTextInput placeholder={'Email'} leftIcon={'envelope'} value={email} onChangeText={(txt) => { setEmail(txt) }} />
            {checkErr.errEmail == 'true' || email.length < 0 && email ?
                <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginTop: 5 }}>Email not correct..</Text>
                :
                null
            }
            <AuthTextInput placeholder={'Password'} leftIcon={'key'} value={password} onChangeText={(txt) => { setPassword(txt) }} keyboardType={'visible-password'} />
            {checkErr.errPassword == 'true' || password.length <= 5 && password ?
                <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginTop: 5 }}>Password not correct..</Text>
                :
                null
            }
            <AuthBtn disability={disability} title={'Continue'} textcolor={'#fff'} onPress={() => {
                userAnalyticsLoginOrRegister(randomId)
                onRegister()}} />

            <TouchableOpacity style={{ marginTop: 20 }} onPress={() => navigation.navigate('SignIn')}>
                <Text style={{ color: '#A0A0A0', fontSize: 18, }}>SignIn!</Text>
            </TouchableOpacity>

            <Spinner
                visible={visibleLoad}
                textContent={'Loading...'}
                textStyle={{ color: '#34BBCE' }}
            />
        </View>
    )


}


export default SignUp;