import { View, Text, Image, TextInput, TouchableOpacity, ScrollView } from 'react-native'
import React from 'react'
import { Icon } from '@rneui/themed';
import LinearGradient from 'react-native-linear-gradient';

const ExampleActivts = () => {
  const computer_science_strgs = ['Farming activities', 'Watching Documentries and Sports over the weekends',];
  const bachelor_degree_strgs = ['President of Humanitarian Society, Musgrave Center.', 'Volunteer, Monthly Gathering of Time Inflicted Survivors',];

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#fff' }} showsVerticalScrollIndicator={false}>



      <View style={{
        width: '95%', height: 130, backgroundColor: '#fff', marginTop: 20, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 1,
        shadowRadius: 10,
        elevation: 8,
        shadowColor: "grey",
        marginBottom: 8

      }}>

        <View style={{ paddingTop: 18 }}>
         

          {computer_science_strgs.map((item, index) => (
            <Text key={index} style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 10 }}>• {item}</Text>
          ))}

        </View>
      </View>



      <View style={{
        width: '95%', height: 150, backgroundColor: '#fff', marginTop: 20, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 1,
        shadowRadius: 10,
        elevation: 8,
        shadowColor: "grey",
        marginBottom: 8

      }}>

        <View style={{ paddingTop: 18 }}>


          {bachelor_degree_strgs.map((item, index) => (
            <Text key={index} style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 10 }}>• {item}</Text>
          ))}
        </View>
      </View>

    </ScrollView>

  )
}

export default ExampleActivts;