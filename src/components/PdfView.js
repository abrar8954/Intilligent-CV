import { View, Text, Dimensions, ScrollView, TouchableOpacity, PermissionsAndroid, Modal, TouchableWithoutFeedback, Image } from 'react-native'
import React, { useState, useEffect } from 'react';
import Pdf from 'react-native-pdf';
import { Icon } from '@rneui/themed';
import { useNavigation, useRoute } from '@react-navigation/native';
import RNFetchBlob from 'react-native-blob-util';
import LinearGradient from 'react-native-linear-gradient';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import database from '@react-native-firebase/database';
import { userAnalyticsCvDownload, userAnalyticsCvSave } from '../../utilies/helper';
import LottieView from "lottie-react-native";

const PdfView = ({ pdfSource }) => {
    const [user, setUser] = useState('');
    const [initializing, setInitializing] = useState(true);
    const [modalVisible, setModalVisible] = useState(false);
    const routeUrl = useRoute()?.params?.url;
    const routeType = useRoute()?.params?.type;
    const routeResumeImg = useRoute()?.params?.templateImg;
    const routeResumeTmpltNme = useRoute()?.params?.templateNme;
    const routeItemTmplts = useRoute()?.params?.templtImgs;
    console.log('routeItemTmplts: ', routeItemTmplts);
    console.log('routeUrl: ', routeUrl);
    console.log('routeResumeImg: ', routeResumeImg);
    console.log('routeResumeTmpltNme: ', routeResumeTmpltNme);
    const navigation = useNavigation();
    const randomId = database().ref('/randomData').push().key + 'withoutauth';


    useEffect(() => {

        const subscriber = auth().onAuthStateChanged(onAuthStateChanged);
        return subscriber; // unsubscribe on unmount
    }, []);

    function onAuthStateChanged(user) {
        setUser(user);
        if (initializing) setInitializing(false);
    }

    const docPath = RNFetchBlob.fs.dirs.DocumentDir;
    // handle download PDF function
    const handleDownload = async (urlvalue) => {
        // const url =
        //     'https://www.forteachersforstudents.com.au/site/wp-content/uploads/KidsMedia/RemembranceDay/pdfs/remembrance-day-facts.pdf';

        // const url = 'https://real-erin-skunk-kit.cyclic.cloud' + routeUrl;
        userAnalyticsCvDownload(routeResumeTmpltNme, auth()?.currentUser?.uid ? auth()?.currentUser?.uid : randomId)
        const url = /*'http://192.168.1.3:3030' + routeUrl*/routeUrl;

        const path = `${docPath}/Warren.pdf`;
        await RNFetchBlob.config({
            path: path,
            fileCache: true,
            addAndroidDownloads: {
                useDownloadManager: true,
                notification: true,
                title: 'Pds downloaded successfully! Click to view',
                description: 'A PDF file.',
                mime: 'application/pdf',
            },
        })
            .fetch('GET', url)
            .then(async res => {
                if (res && res.info().status === 200) {
                    console.log(res);
                }
            })
            .catch(error => console.log(error));
    };


    const permissionRES = async () => {
        try {
            const granted = await PermissionsAndroid.request(
                PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
                {
                    title: 'Cool Photo App Camera Permission',
                    message:
                        'Cool Photo App needs access to your camera ' +
                        'so you can take awesome pictures.',
                    buttonNeutral: 'Ask Me Later',
                    buttonNegative: 'Cancel',
                    buttonPositive: 'OK',
                },
            );
            if (granted === PermissionsAndroid.RESULTS.GRANTED) {
                console.log('You can use it');
                handleDownload()
            } else {
                console.log('Camera permission denied');
            }
        } catch (err) {
            console.warn(err);
        }

    };

    const saveResume = () => {
        userAnalyticsCvSave(routeResumeTmpltNme, auth()?.currentUser?.uid)
        setModalVisible(true)
        console.log('saveResume2');
        const resumeId = database().ref('/resumeData').push().key;
        firestore().collection("recentResume")
            .doc(auth()?.currentUser?.uid)
            .collection("recentResume")
            .doc(resumeId)
            .set({
                // resume: 'https://real-erin-skunk-kit.cyclic.cloud' + routeUrl,
                resume: /*'http://192.168.1.3:3030' + */ routeUrl,
                resumeId: resumeId,
                resumeImg: routeResumeImg,
                resumeTmpltNme: routeResumeTmpltNme,

            }).then(
                () => {

                    console.log('Saved Resume Successful!');

                })
    }


    return (
        <View style={{ flex: 1 }}>
            <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#34BBCE', '#4664BE']} style={{}}>


                <View style={{ height: 65, backgroundColor: '', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 22 }}>

                    <TouchableOpacity onPress={() => { navigation.goBack() }}>
                        <Icon
                            name='arrow-left'
                            type='font-awesome'
                            color='#000'
                            size={25}
                        />
                    </TouchableOpacity>


                    <TouchableOpacity onPress={() => { permissionRES() }}>
                        <Icon
                            name='download'
                            type='font-awesome'
                            color='#000'
                            size={25}
                        />
                    </TouchableOpacity>

                </View>

            </LinearGradient>

            <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>

                <View style={{
                    flex: 1,
                    justifyContent: 'flex-start',
                    alignItems: 'center',
                    marginTop: 8,
                    paddingHorizontal: 5
                }}>

                    <Pdf
                        trustAllCerts={false}
                        source={{ uri: routeUrl/* routeType == "recent" ? routeUrl : 'http://192.168.1.3:3030' + routeUrl*/ }}
                        onLoad={() => console.log('PDF loaded')}
                        onError={(error) => console.error('Error while loading PDF', error)}
                        style={{
                            flex: 1,
                            width: Dimensions.get('window').width,
                            height: Dimensions.get('window').height,
                        }}
                    />

                </View>

            </ScrollView>

            {
                routeType == "recent" ?

                    <></>

                    :

                    <TouchableOpacity onPress={() => { !user ? navigation.navigate('SignIn', { url: routeUrl, resumeImg: routeResumeImg, resumeTmpltNme: routeResumeTmpltNme, }) : saveResume() }} style={{ backgroundColor: '#4664BE', width: 48, height: 48, borderRadius: 48 / 2, position: 'absolute', justifyContent: 'center', alignItems: 'center', bottom: 18, right: 18 }}>
                        <Icon
                            name='save'
                            type='font-awesome'
                            color='#fff'
                            size={25}
                        />
                    </TouchableOpacity>

            }



            <Modal
                animationType="fade"
                transparent={true}
                onDismiss={true}
                visible={modalVisible}

                onRequestClose={() => {
                    // Alert.alert('Modal has been closed.');
                    setModalVisible(!modalVisible);
                }}
            >
                <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', alignItems: 'center', justifyContent: 'center', }}>



                    <View style={{ width: '75%', height: 290, backgroundColor: '#fbfbfb', alignSelf: 'center', }}>
                        {/* <Image source={icons.saveSuccess} style={{ width: '100%', height: 150 }} /> */}
                        <LottieView style={{width: 220, height: 130, alignSelf: 'center'}} source={require('../../assets/animations/successful.json')} autoPlay/>
                        <Text style={{ fontSize: 25, fontFamily: 'Roboto-Medium', color: '#000', marginTop: 18, alignSelf: 'center' }}>Saved</Text>

                        <TouchableOpacity style={{ alignSelf: 'center', marginTop: 32 }} onPress={() => { setModalVisible(false) }}>
                            <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#34BBCE', '#4664BE']} style={{ width: 90, height: 45, justifyContent: 'center', alignItems: 'center', borderRadius: 30, }}>
                                <Text style={{ fontSize: 16, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff', }}>OK</Text>
                            </LinearGradient>
                        </TouchableOpacity>
                    </View>




                </View>

            </Modal>

        </View>

    )
}

export default PdfView;