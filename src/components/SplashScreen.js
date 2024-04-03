import { View, Text } from 'react-native'
import React from 'react'
import CircularProgress from 'react-native-circular-progress-indicator';
import LinearGradient from 'react-native-linear-gradient';

const SplashScreen = () => {
    return (
        <View style={{ flex: 1 }}>
            <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#34BBCE', '#4664BE']} style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#569A75'  }}>
                <CircularProgress
                    value={100}
                    radius={25}
                    duration={3000}
                    progressValueColor={'#fff'}
                    maxValue={100}
                    activeStrokeWidth={3}
                    activeStrokeColor={'#fff'}
                />

                <Text style={{ fontSize: 18, color: '#fff', fontFamily: 'Roboto-Medium', marginTop: 10 }}>Intelligent CV</Text>
            </LinearGradient>

        </View>
    )
}

export default SplashScreen;