import { StyleSheet, Text, TouchableOpacity, View, Image, Alert, ToastAndroid } from 'react-native'
import React, { useState, useEffect } from 'react'
import { useNavigation, useRoute } from '@react-navigation/native';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import database from '@react-native-firebase/database';
import AuthTextInput from '../../reusable_components/AuthTextInput';
import AuthBtn from '../../reusable_components/AuthBtn';
import ChooseTemplate from '../create/ChooseTemplate';
import Spinner from 'react-native-loading-spinner-overlay';
import Toast from 'react-native-simple-toast';
import { userAnalyticsCvSave, userAnalyticsLoginOrRegister } from '../../../utilies/helper';

const SignIn = () => {
    const [value, setValue] = useState(null);
    const navigation = useNavigation();
    const [firestoreData, setFirestoreData] = useState({

    });
    const [password, setPassword] = useState('');
    const [email, setEmail] = useState('')
    const [user, setUser] = useState('');
    const [initializing, setInitializing] = useState(true);
    const [visibleLoad, setVisibleLoad] = useState(false);
    const routeUrl = useRoute()?.params?.url;
    const routeResumeImg = useRoute()?.params?.resumeImg;
    const routeResumeTmpltNme = useRoute()?.params?.resumeTmpltNme;
    const [checkErr, setCheckErr] = useState({
        errPassword: 'false',
        errEmail: 'false',
    });
    const [disability, setDisability] = useState(false);
    const randomId = database().ref('/shopData').push().key + 'withoutauth';

    console.log('routeUrl: ', routeUrl);

    useEffect(() => {
        console.log(email, password, '-----emailpassword');
    }, [email, password])

    useEffect(() => {

        const subscriber = auth().onAuthStateChanged(onAuthStateChanged);
        return subscriber; // unsubscribe on unmount
    }, []);

    function onAuthStateChanged(user) {
        setUser(user);
        if (initializing) setInitializing(false);
    }




    function signIn() {
        setVisibleLoad(true);

        const resumeId = database().ref('/resumeData').push().key;

        auth().signInWithEmailAndPassword(email, password)
            .then((userCredentials) => {
                const user = userCredentials.user;
                console.log('Signed In with:', user.email);

                userAnalyticsCvSave(routeResumeTmpltNme, auth()?.currentUser?.uid)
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
                            Toast.show('Resume\'s Saved', Toast.LONG,);
                            navigation.goBack()
                            console.log('Logged In Successful!');
                        })

            }).catch(
                (e) => {
                    setVisibleLoad(false)
                    Alert.alert('Incorrect', 'Your email/password is incorrect!', [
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

        if (checkErr.errEmail == 'allowed' && checkErr.errPassword == 'allowed' && email.length > 0) {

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
            <Text style={{ marginTop: 40, color: '#34BBCE', fontSize: 35, fontFamily: 'Roboto-Medium', }}>SignIn</Text>

            <View style={{ marginTop: 30, }} />
            <AuthTextInput placeholder={'Enter Email'} leftIcon={'envelope'} value={email} onChangeText={(txt) => { setEmail(txt) }} />
            {checkErr.errEmail == 'true' || email.length < 0 ?
                <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginTop: 5 }}>Email not correct..</Text>
                :
                null
            }
            <AuthTextInput placeholder={'Enter Password'} leftIcon={'key'} value={password} onChangeText={(txt) => { setPassword(txt) }} keyboardType={'visible-password'} />
            {checkErr.errPassword == 'true' || email.length < 0 ?
                <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: 'red', marginTop: 5 }}>Password not correct..</Text>
                :
                null
            }
            <AuthBtn disability={disability} title={'Continue'} textcolor={'#fff'} onPress={() => {
                
                userAnalyticsLoginOrRegister(randomId)
                signIn()}} />

            <TouchableOpacity style={{ marginTop: 20 }} onPress={() => navigation.navigate('SignUp', { url: routeUrl, resumeImg: routeResumeImg, resumeTmpltNme: routeResumeTmpltNme, })}>
                <Text style={{ color: '#A0A0A0', fontSize: 18, }}>Create account!</Text>
            </TouchableOpacity>

            <Spinner
                visible={visibleLoad}
                textContent={'Loading...'}
                textStyle={{ color: '#34BBCE' }}
            />
        </View>
    )

}


export default (SignIn);
