import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import { Icon } from '@rneui/themed';
import LinearGradient from 'react-native-linear-gradient';

const ExampleCoLetter = () => {
   
    const sample__coletter_strgs = ['Internship Cover Lettter', 'Career Cover Letter', 'Response for advertised job opening', 'Refferal Cover Letter', 'Journal Submission Cover Letter', 'Student Cover Letter', 'Freshers Cover Letter'];

    return (
        <ScrollView style={{ flex: 1, backgroundColor: '#fff' }} showsVerticalScrollIndicator={false}>



            <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 20, marginTop: 15 }}>Note:This is just an example to help  you write a cover letter. Read the content carefully and change it to match your resume. Check typographical errors and grammer. Write a unique cover letter for every job you appply to.</Text>


            <View style={{
                width: '95%', height: 460, backgroundColor: '#fff', marginTop: 15, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 1,
                shadowRadius: 10,
                elevation: 8,
                shadowColor: "grey",
                marginBottom: 15

            }}>
                <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#2690ED', '#6144BB']} style={{ height: 60, backgroundColor: 'red', borderTopRightRadius: 15, borderTopLeftRadius: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 8 }}>
                    <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff', }}>Select sample cover letter</Text>
                </LinearGradient>

                <View style={{ paddingTop: 18 }}>

                    {sample__coletter_strgs.map((item, index) => (
                        <Text key={index} style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginHorizontal: 17, marginBottom: 15, borderBottomWidth: 0.2, borderColor: '#707B7F', paddingBottom: 15}}>{item}</Text>
                    ))}

                </View>


            </View>

        </ScrollView>

    )
}

export default ExampleCoLetter;