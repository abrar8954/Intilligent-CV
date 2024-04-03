
import 'react-native-gesture-handler'
import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
  Easing,
  LogBox
} from 'react-native';
import { NavigationContainer, } from '@react-navigation/native';
// import { createNativeStackNavigator, } from '@react-navigation/native-stack';
import { CardStyleInterpolators, createStackNavigator, } from '@react-navigation/stack';
import Home from './src/components/Home';
import Profile from './src/components/create/Profile';
import LinearGradient from 'react-native-linear-gradient';
import Settings from './src/components/Settings';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Downloads from './src/components/Downloads';
import Notifications from './src/components/Notifications';
import ChooseTemplate from './src/components/create/ChooseTemplate';
import PersonalDetails from './src/components/create/sections/personal_details';
import Education from './src/components/create/sections/education';
import Objective from './src/components/create/sections/objective';
import Projects from './src/components/create/sections/projects';
import Reference from './src/components/create/sections/reference';
import CoverLetter from './src/components/create/sections/cover_letter';
import EditHeadings from './src/components/create/sections/edit_headings';
import AddMoreSection from './src/components/create/sections/addmore_section';
import Experience from './src/components/create/sections/experience';
import Skills from './src/components/create/sections/skills';
import Help from './src/components/create/sections/Help';
import ExampleEdu from './src/components/create/sections/education/ExampleEdu';
import ExampleObj from './src/components/create/sections/objective/ExampleObj';
import { Provider } from 'react-redux';
import store from './redux/store';
import 'react-native-gesture-handler';
import EduInput from './src/components/create/sections/education/EduInput';
import ExpInput from './src/components/create/sections/experience/ExpInput';
import SkillInput from './src/components/create/sections/skills/SkillInput';
import RefInput from './src/components/create/sections/reference/RefInput';
import ProjInput from './src/components/create/sections/projects/ProjInput';
import PdfView from './src/components/PdfView';
import SplashScreen from './src/components/SplashScreen';
import SignIn from './src/components/auth/Signin';
import SignUp from './src/components/auth/Signup';
import Recent from './src/components/create/sections/Recent';
import { InteractionManager } from 'react-native';
import Interests from './src/components/create/sections/addmore_section/new_sections/interests';
import Awards from './src/components/create/sections/addmore_section/new_sections/awards_achievemes';
import Activities from './src/components/create/sections/addmore_section/new_sections/activities';
import Langs from './src/components/create/sections/addmore_section/new_sections/langs';
import AwardsInput from './src/components/create/sections/addmore_section/new_sections/awards_achievemes/AwardsInput';
import InterestInput from './src/components/create/sections/addmore_section/new_sections/interests/InterestInput';
import LangsInput from './src/components/create/sections/addmore_section/new_sections/langs/LangsInput';
import ActivitiesInput from './src/components/create/sections/addmore_section/new_sections/activities/ActivitiesInput';
// import { library } from '@fortawesome/fontawesome-svg-core'
// import { faLock, faAirFreshener, faAnchor, faHouse, faShareNodes,  } from '@fortawesome/free-solid-svg-icons';

// library.add(faLock, faAirFreshener, faAnchor, faHouse, faShareNodes );
// const Stack = createNativeStackNavigator();
const Stack = createStackNavigator();

function App() {
  const [splashScreen, setSplashScreen] = useState(true);
  let myTimeout;

  useEffect(() => {
    LogBox.ignoreAllLogs(true)
  }, [])

  useEffect(() => {
    setTimeout(() => { setSplashScreen(false) }, 3000)
  }, [])


  if (splashScreen) {
    return (
      <SplashScreen />
    )
  }

  const config = {
    animation: 'spring',
    config: {
      stiffness: 1000,
      damping: 50,
      mass: 3,
      overshootClamping: false,
      restDisplacementThreshold: 0.01,
      restSpeedThreshold: 0.01
    }
  }

  const closeConfig = {
    animation: 'timing',
    config: {
      duration: 200,
      easing: Easing.linear,
    }
  }




  return (
    <Provider store={store}>

      <NavigationContainer>
        <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#34BBCE', '#4664BE']} style={{ height: 20, justifyContent: 'center', alignItems: 'center', }}>
          <StatusBar
            animated={true}
            translucent={true} backgroundColor={'transparent'}
          />
        </LinearGradient>
        <SafeAreaProvider>
          <Stack.Navigator screenOptions={{
            headerShown: false,
            gestureEnabled: true,
            // transitionSpec: {
            //   open: config,
            //   close: closeConfig,
            // },
            cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
          }} >
            <Stack.Screen name="Home" component={Home} />
            <Stack.Screen name="Profile" component={Profile} />
            <Stack.Screen name="Settings" component={Settings} />
            <Stack.Screen name="Downloads" component={Downloads} />
            <Stack.Screen name="Notifications" component={Notifications} />
            <Stack.Screen name="ChooseTemplate" component={ChooseTemplate} />
            <Stack.Screen name="PersonalDetails" component={PersonalDetails} />
            <Stack.Screen name="Education" component={Education} />
            <Stack.Screen name="Objective" component={Objective} />
            <Stack.Screen name="Projects" component={Projects} />
            <Stack.Screen name="EditHeadings" component={EditHeadings} />
            <Stack.Screen name="Reference" component={Reference} />
            <Stack.Screen name="CoverLetter" component={CoverLetter} />
            <Stack.Screen name="AddMoreSection" component={AddMoreSection} />
            <Stack.Screen name="Experience" component={Experience} />
            <Stack.Screen name="Skills" component={Skills} />
            <Stack.Screen name="Help" component={Help} />
            <Stack.Screen name="ExampleObj" component={ExampleObj} />
            <Stack.Screen name="EduInput" component={EduInput} />
            <Stack.Screen name="ExpInput" component={ExpInput} />
            <Stack.Screen name="SkillInput" component={SkillInput} />
            <Stack.Screen name="RefInput" component={RefInput} />
            <Stack.Screen name="ProjInput" component={ProjInput} />
            <Stack.Screen name="PdfView" component={PdfView} />
            <Stack.Screen name="SignIn" component={SignIn} />
            <Stack.Screen name="SignUp" component={SignUp} />
            <Stack.Screen name="Recent" component={Recent} />
            <Stack.Screen name="Interests" component={Interests} />
            <Stack.Screen name="Activities" component={Activities} />
            <Stack.Screen name="Awards" component={Awards} />
            <Stack.Screen name="Languages" component={Langs} />
            <Stack.Screen name="AwardsInput" component={AwardsInput} />
            <Stack.Screen name="InterestInput" component={InterestInput} />
            <Stack.Screen name="LangsInput" component={LangsInput} />
            <Stack.Screen name="ActivitiesInput" component={ActivitiesInput} />
          </Stack.Navigator>
        </SafeAreaProvider>
      </NavigationContainer>
    </Provider>

    // <View style={{flex: 1, justifyContent: 'center', alignItems: 'center'}}>
    //   <Text>Hi there!</Text>
    // </View>
  );
}



export default App;
