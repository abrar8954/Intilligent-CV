import { View, Text, ScrollView } from 'react-native'
import React from 'react'

const ExampleProj = () => {
    const value = 'Touch and Drag the title to rearrange the sections. The order wil be reflected only in the resume/cv templates and not in the profile page.'
    return (
        <ScrollView style={{ flex: 1, backgroundColor: '#fff' }} showsVerticalScrollIndicator={false}>

            <View style={{
                width: '95%', height: 300, backgroundColor: '#fff', marginTop: 20, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 1,
                shadowRadius: 10,
                elevation: 8,
                shadowColor: "grey",
                marginBottom: 8

            }}>


                <Text style={{ fontSize: 18, fontFamily: 'Roboto-Medium', lineHeight: 28.09, color: '#707B7F', marginLeft: 17, marginBottom: 20, marginTop: 14 }}>Systems Engineering</Text>
                <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 28.09, color: '#707B7F', marginLeft: 17, marginBottom: 20 }}>Let design and multi natioonal roolout of robust, scalable and secure electronic data interchange (EDI) and point-of-sale systems for clients includind Citigroup and McDonald's.</Text>
                <Text style={{ fontSize: 18, fontFamily: 'Roboto-Medium', lineHeight: 28.09, color: '#707B7F', marginLeft: 15, }}>Results: <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 28.09, color: '#707B7F', }}>Completed projects up to two months ahead of schedule, as much as $1.2M under budget an to universal cleint acclaim.</Text></Text>



            </View>

            <View style={{
                width: '95%', height: 200, backgroundColor: '#fff', marginTop: 20, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
                shadowOpacity: 1,
                shadowRadius: 10,
                elevation: 8,
                shadowColor: "grey",
                marginBottom: 15

            }}>


                <Text style={{ fontSize: 18, fontFamily: 'Roboto-Medium', lineHeight: 28.09, color: '#707B7F', marginLeft: 17, marginBottom: 20, marginTop: 14 }}>Database Developments</Text>
                <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 28.09, color: '#707B7F', marginLeft: 17, marginBottom: 20 }}>Guided Teams in the development of RDBMS.</Text>
                <Text style={{ fontSize: 18, fontFamily: 'Roboto-Medium', lineHeight: 28.09, color: '#707B7F', marginLeft: 15, }}>Results: <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 28.09, color: '#707B7F', }}>Improved the consistency, recoverability and accessability of data.</Text></Text>


            </View>

        </ScrollView>

    )
}

export default ExampleProj;