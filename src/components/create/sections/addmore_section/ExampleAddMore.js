import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import LinearGradient from 'react-native-linear-gradient';

const ExampleAddMore = () => {
   
    const addmore_strgs1 = ['Click the switch button to enable  / disable section (same as show / hide)', 'Enabled sections switch button are in green color.', 'Go back, you will find the enabled section in profile page.', 'Refferal Cover Letter', 'Journal Submission Cover Letter', 'Student Cover Letter', 'Freshers Cover Letter'];
    const addmore_strgs2 = ['Click "Create new section" button', 'Enter Section Title - Section Heading to display in resume.', 
    'Select Section Type (Simple - simple list similar to interests, language sections. Advanced - Title and description similar to projects section).', 
    'Select Icon', 'Click Save', 'New section will open now and fill the details', 'You can delete this section by going back to add new section page and click delete icon.'];

    return (
        <ScrollView style={{ flex: 1, backgroundColor: '#fff' }} showsVerticalScrollIndicator={false}>



            <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 20, marginTop: 15 }}>You can add any sections to your resume. The most commonly used sectionns are listed with option to enable or disable that section. Incase if you want to add any other section.</Text>


            <View style={{
                width: '95%', height: 450, backgroundColor: '#fff', marginTop: 15, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 1,
                shadowRadius: 10,
                elevation: 8,
                shadowColor: "grey",
                marginBottom: 15

            }}>
                <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#2690ED', '#6144BB']} style={{ height: 60, backgroundColor: 'red', borderTopRightRadius: 15, borderTopLeftRadius: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 8 }}>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff', }}>How to Add New Section</Text>
                </LinearGradient>

                <View style={{ paddingTop: 18 }}>
            

                    {addmore_strgs1.map((item, index) => (
                        <Text key={index} style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginHorizontal: 17, marginBottom: 22, }}>{index + 1}.  {item}</Text>
                    ))}

                </View>


            </View>

            <View style={{
                width: '95%', height: 530, backgroundColor: '#fff', marginTop: 15, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 1,
                shadowRadius: 10,
                elevation: 8,
                shadowColor: "grey",
                marginBottom: 18

            }}>
                <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#2690ED', '#6144BB']} style={{ height: 60, backgroundColor: 'red', borderTopRightRadius: 15, borderTopLeftRadius: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 8 }}>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff', }}>How to Create New section</Text>
                </LinearGradient>

                <View style={{ paddingTop: 18 }}>
            

                    {addmore_strgs2.map((item, index) => (
                        <Text key={index} style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginHorizontal: 17, marginBottom: 22, }}>{index + 1}.  {item}</Text>
                    ))}

                </View>


            </View>

        </ScrollView>

    )
}

export default ExampleAddMore;