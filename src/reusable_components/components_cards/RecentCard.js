import { View, Text, Dimensions, TouchableOpacity, PermissionsAndroid, Image, } from 'react-native'
import React from 'react'
import Pdf from 'react-native-pdf'
import { Icon } from '@rneui/themed';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import RNFetchBlob from 'react-native-blob-util';

const RecentCard = ({ url, urlImg }) => {
    const navigation = useNavigation();
    const {width, height} = Dimensions. get("screen");
    console.log('url: ', url);

    const docPath = RNFetchBlob.fs.dirs.DocumentDir;
    // handle download PDF function
    const handleDownload = async (urlvalue) => {
        // const url =
        //     'https://www.forteachersforstudents.com.au/site/wp-content/uploads/KidsMedia/RemembranceDay/pdfs/remembrance-day-facts.pdf';

        const url = urlvalue;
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
                handleDownload(url)
            } else {
                console.log('Camera permission denied');
            }
        } catch (err) {
            console.warn(err);
        }

    };

    return (
        <View style={{
            width: width - 200, height: 260, backgroundColor: '#fff', borderRadius: 10, shadowColor: "grey",
            shadowOffset: { width: 0, height: 0 },
            shadowOpacity: 1,
            shadowRadius: 10,
            elevation: 8,
            marginBottom: 15,
            marginLeft: 5,
            marginRight: 5,
        }}>
            {/* <Pdf
                trustAllCerts={false}
                source={{ uri: url }}
                onLoad={() => console.log('PDF loaded')}
                onError={(error) => console.error('Error while loading PDF', error)}
                style={{
                    width: '100%', height: 215, borderTopLeftRadius: 10, borderTopRightRadius: 10
                }}
            /> */}
            <Image source={{ uri: 'https://real-erin-skunk-kit.cyclic.cloud' + urlImg}} style={{  width: '100%', height: 215, borderTopLeftRadius: 10, borderTopRightRadius: 10 }} />
            <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#34BBCE', '#4664BE']} style={{ width: '100%', height: 45, backgroundColor: '#f1e4ca', borderBottomLeftRadius: 10, borderBottomRightRadius: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 18 }}>
                <TouchableOpacity onPress={() => { navigation.navigate('PdfView', { url: url, type: 'recent' }) }}>
                    <Icon
                        name='eye'
                        type='font-awesome'
                        color='#000'
                        size={20}
                    />
                </TouchableOpacity>

                <TouchableOpacity onPress={() => { permissionRES() }}>
                    <Icon
                        name='download'
                        type='font-awesome'
                        color='#000'
                        size={20}
                    />
                </TouchableOpacity>
            </LinearGradient>
        </View>
    )
}

export default RecentCard