import { View, Text, Image, TextInput, TouchableOpacity, ScrollView } from 'react-native'
import React from 'react'
import LinearGradient from 'react-native-linear-gradient';
import CustHeader from '../../../reusable_components/CustHeader';

const Help = () => {

    const tips_strgs = ['Specific rather than general', 'Active rather than passive language', 'Written to express not impress',
        'Target for one page, if you have more experience go for 2 page.', 'Articulate rather than "flowery"', 'Fact-based (quantify and qualify)', 'Make it easy to read and follow, balancing white space, well organized and concise', 'Within headings, list information in reverse chronological order (most recent first)', 'Don\'t use personal pronouns (such as I)', 'Don\'t use a narrative style', 'Don\'t use slang or colloquialisms', 'Include a picture unless you needed.', 'Include age or gender']
    return (
        <ScrollView style={{ flex: 1, backgroundColor: '#fff' }} showsVerticalScrollIndicator={false}>

            <CustHeader nme={'Help'} />

            <View style={{
                width: '95%', height: 510, backgroundColor: '#fff', marginTop: 15, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 1,
                shadowRadius: 10,
                elevation: 8,
                shadowColor: "grey",
                marginBottom: 8

            }}>
                <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#2690ED', '#6144BB']} style={{ height: 60, backgroundColor: 'red', borderTopRightRadius: 15, borderTopLeftRadius: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 8 }}>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff', }}>How to use Intelligent CV Resume builder app?</Text>
                </LinearGradient>

                <View style={{ paddingTop: 18 }}>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', marginLeft: 17, marginBottom: 10 }}>1. Fill all the given sections</Text>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', marginLeft: 17, marginBottom: 10, textAlign: 'left' }}>2. Each section will have <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginLeft: 17, marginBottom: 10, textAlign: 'left' }}>Add and Save buttons</Text></Text>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', marginLeft: 17, marginBottom: 10 }}>3. Use <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginLeft: 17, marginBottom: 10, textAlign: 'left' }}>Add button</Text> to add fields or more content</Text>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', marginLeft: 17, marginBottom: 10 }}>4. After etering all details, <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginLeft: 17, marginBottom: 10, textAlign: 'left' }}>click Save button</Text></Text>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', marginLeft: 17, marginBottom: 10 }}>5. Check help or <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginLeft: 17, marginBottom: 10, textAlign: 'left' }}>example in each section</Text></Text>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', marginLeft: 17, marginBottom: 10 }}>6. To add more sections click <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginLeft: 17, marginBottom: 10, textAlign: 'left' }}>"Add more sections"</Text>. Enable / disable the sections or you can create new section for your requirements. (Check help in "Add more sections" page for more details)</Text>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', marginLeft: 17, marginBottom: 10 }}>7. To change the section order or to rename the section title. Go to <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginLeft: 17, marginBottom: 10, textAlign: 'left' }}>Sort / Rename section</Text>. (check help in that page for more details)</Text>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', marginLeft: 17, marginBottom: 10 }}>8. Finally <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#000', marginLeft: 17, marginBottom: 10, textAlign: 'left' }}>View CV</Text></Text>

                </View>


            </View>

            <View style={{
                width: '95%', height: 480, backgroundColor: '#fff', marginTop: 15, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 1,
                shadowRadius: 10,
                elevation: 8,
                shadowColor: "grey",
                marginBottom: 8

            }}>
                <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#2690ED', '#6144BB']} style={{ height: 60, backgroundColor: 'red', borderTopRightRadius: 15, borderTopLeftRadius: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 8 }}>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff', }}>How to customize my resume / CV design?</Text>
                </LinearGradient>

                <View style={{ paddingTop: 18 }}>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 20 }}>Hope you completed your profile.</Text>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', marginLeft: 17, marginBottom: 10 }}>1. Go to View CV</Text>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', marginLeft: 17, marginBottom: 10, textAlign: 'left' }}>2. Select a resume/CV template</Text>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', marginLeft: 17, marginBottom: 10 }}>3. Select the color</Text>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', marginLeft: 17, marginBottom: 10 }}>4. Click on the preview image to zoom and also to see all pages.</Text>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', marginLeft: 17, marginBottom: 10 }}>5. Text Size: You can change the text size, heading size, name size, font style etc.</Text>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', marginLeft: 17, marginBottom: 10 }}>6. Page Settings: You can set the margin size, paper size like A4 / letter, etc</Text>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginTop: 20 }}>Note: Customization is temporary and will reset to original once you exit the page. So download the resume after Customization.</Text>

                </View>


            </View>


            <View style={{
                width: '95%', height: 350, backgroundColor: '#fff', marginTop: 15, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 1,
                shadowRadius: 10,
                elevation: 8,
                shadowColor: "grey",
                marginBottom: 8

            }}>
                <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#2690ED', '#6144BB']} style={{ height: 60, backgroundColor: 'red', borderTopRightRadius: 15, borderTopLeftRadius: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 8 }}>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff', }}>Download Resume / CV:</Text>
                </LinearGradient>

                <View style={{ paddingTop: 18 }}>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 10 }}>1. Click "Download" button to download the PDF</Text>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 10, textAlign: 'left' }}>2. You get popup message to view the download resume / CV</Text>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 10 }}>3. All download pdf files can be viewed under Downloads menu in App homepage (front page)</Text>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 10 }}>4. All Files are placed in "intelligent CV" folder. Open file manager app go to internal storage "Intelligent CV" folder.</Text>
                </View>


            </View>


            <View style={{
                width: '95%', height: 620, backgroundColor: '#fff', marginTop: 15, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 1,
                shadowRadius: 10,
                elevation: 8,
                shadowColor: "grey",
                marginBottom: 25

            }}>
                <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#2690ED', '#6144BB']} style={{ height: 60, backgroundColor: 'red', borderTopRightRadius: 15, borderTopLeftRadius: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 8 }}>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff', }}>Tips for perfect resume / CV</Text>
                </LinearGradient>

                <View style={{ paddingTop: 18, }}>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 20 }}>How Resume content should be (General Rules)</Text>

                    {tips_strgs.map((item, index) => (
                        <Text key={index} style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', marginLeft: 17, marginBottom: 10 }}>• {item}</Text>
                    ))}
                </View>


            </View>

        </ScrollView>

    )
}

export default Help;