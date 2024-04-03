import { View, Text, ScrollView } from 'react-native'
import React from 'react'
import { Icon } from '@rneui/themed';
import LinearGradient from 'react-native-linear-gradient';

const ExampleEdu = () => {

  const computer_science_strgs = ['River Brook University, Chicago, IL', '2012'];
  const bachelor_degree_strgs = ['Ohio Dominician University', 'Columbus, OH', '2005 to 2009'];
  const high_school_strgs = ['Fourth Year Senior', 'Concord High School', 'Concord, NH', '2014 to present; GPA 3.8'];
  const do_strings = ['Start with your highest educational attainment.', 'List your education in reverse-chronological order', 'Graduation date is optional if you earned it more than five years ago'];
  const dont_strings = ['Don\'t include your GPA / exam mark if it is very low.', 'Don\'t embelish or falsify things.',];

  return (
    <ScrollView style={{ flex: 1, backgroundColor: '#fff' }} showsVerticalScrollIndicator={false}>


      <View style={{
        width: '95%', height: 250, backgroundColor: '#fff', marginTop: 15, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 1,
        shadowRadius: 10,
        elevation: 8,
        shadowColor: "grey",
        marginBottom: 8

      }}>

        <View style={{ paddingTop: 18 }}>
          <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', marginLeft: 17, marginBottom: 20 }}>Information to include in education section are:</Text>
          <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', marginLeft: 17, marginBottom: 10 }}>1. Type of Degree/Field of Study</Text>
          <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', marginLeft: 17, marginBottom: 10, }}>2. The name of your school & Location of your school or Institute</Text>
          <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', marginLeft: 17, marginBottom: 10 }}>3. GPA (if above 3.5/5.0)</Text>
          <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', marginLeft: 17, marginBottom: 10 }}>4. Your field of study Graduation year (if applicable)</Text>

        </View>
      </View>


      <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#2690ED', '#6144BB']} style={{ height: 60, backgroundColor: 'red', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 8, marginTop: 18 }}>
        <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff', }}>Examples</Text>
      </LinearGradient>


      <View style={{
        width: '95%', height: 200, backgroundColor: '#fff', marginTop: 20, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 1,
        shadowRadius: 10,
        elevation: 8,
        shadowColor: "grey",
        marginBottom: 8

      }}>

        <View style={{ paddingTop: 18 }}>
          <Text style={{ fontSize: 18, fontFamily: 'Roboto-Medium', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 20 }}>MA in English</Text>
          <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 10 }}>Harvard University, Cambridge, MA</Text>
          <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 10, }}>GPA 4.0</Text>
          <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 10 }}>2023</Text>

        </View>
      </View>



      <View style={{
        width: '95%', height: 200, backgroundColor: '#fff', marginTop: 20, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 1,
        shadowRadius: 10,
        elevation: 8,
        shadowColor: "grey",
        marginBottom: 8

      }}>

        <View style={{ paddingTop: 18 }}>
          <Text style={{ fontSize: 18, fontFamily: 'Roboto-Medium', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 20 }}>COMPUTER SCIENCE</Text>

          {computer_science_strgs.map((item, index) => (
            <Text key={index} style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 10 }}>{item}</Text>
          ))}

        </View>
      </View>



      <View style={{
        width: '95%', height: 200, backgroundColor: '#fff', marginTop: 20, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 1,
        shadowRadius: 10,
        elevation: 8,
        shadowColor: "grey",
        marginBottom: 8

      }}>

        <View style={{ paddingTop: 18 }}>

          <Text style={{ fontSize: 18, fontFamily: 'Roboto-Medium', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 20 }}>Bachelor Degree Business Management</Text>

          {bachelor_degree_strgs.map((item, index) => (
            <Text key={index} style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 10 }}>{item}</Text>
          ))}
        </View>
      </View>

      <View style={{
        width: '95%', height: 200, backgroundColor: '#fff', marginTop: 20, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 1,
        shadowRadius: 10,
        elevation: 8,
        shadowColor: "grey",
        marginBottom: 8

      }}>

        <View style={{ paddingTop: 18 }}>

          <Text style={{ fontSize: 18, fontFamily: 'Roboto-Medium', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 20 }}>High School</Text>

          {high_school_strgs.map((item, index) => (
            <Text key={index} style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 10 }}>{item}</Text>
          ))}
        </View>
      </View>


      <View style={{
        width: '95%', height: 410, backgroundColor: '#fff', marginTop: 15, borderRadius: 15, alignSelf: 'center', shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 1,
        shadowRadius: 10,
        elevation: 8,
        shadowColor: "grey",
        marginBottom: 15

      }}>
        <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#2690ED', '#6144BB']} style={{ height: 60, backgroundColor: 'red', borderTopRightRadius: 15, borderTopLeftRadius: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 8 }}>
          <Text style={{ fontSize: 18, fontFamily: 'Roboto-Regular', lineHeight: 21.09, color: '#fff', }}>Help</Text>
        </LinearGradient>

        <View style={{ paddingTop: 18 }}>
          <Text style={{ fontSize: 18, fontFamily: 'Roboto-Medium', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 20 }}>Do</Text>

          {do_strings.map((item, index) => (
            <Text key={index} style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 10 }}>{item}</Text>
          ))}


          <Text style={{ fontSize: 18, fontFamily: 'Roboto-Medium', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 20, marginTop: 24 }}>Don't</Text>

          {dont_strings.map((item, index) => (
            <Text key={index} style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#707B7F', marginLeft: 17, marginBottom: 10 }}>{item}</Text>
          ))}
        </View>


      </View>

    </ScrollView>

  )
}

export default ExampleEdu;