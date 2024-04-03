import { View, Text, ScrollView } from 'react-native'
import React from 'react'

const ExampleLangs = () => {
  
  const computer_science_strgs = ['English', 'German', 'Spanish'];
  const bachelor_degree_strgs = ['Read-English, Italian', 'Write-English German',];
 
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
        width: '95%', height: 130, backgroundColor: '#fff', marginTop: 20, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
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

export default ExampleLangs;