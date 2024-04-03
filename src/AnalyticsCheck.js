import { View, Button } from 'react-native';
import analytics from '@react-native-firebase/analytics';
import React, { useEffect } from 'react'
// import { firebase } from '@react-native-firebase/analytics';

const AnalyticsCheck = () => {
    // useEffect(() => {
    //     setAnalyticsLog()
    // }, [])

    // const setAnalyticsLog = async () => {
    //     await firebase.analytics().setAnalyticsCollectionEnabled(true);
    // }

    return (
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <Button
                title="Add To Basket"
                onPress={async () =>
                    await analytics().logEvent('basket', {
                        id: 3745092,
                        item: 'mens grey t-shirt',
                        description: ['round neck', 'long sleeved'],
                        size: 'L',
                    })
                }
            />
            <View style={{ marginTop: 20 }} />
            <Button
                title="Press me"
                // Logs in the firebase analytics console as "select_content" event
                // only accepts the two object properties which accept strings.
                onPress={async () =>
                    await analytics().logSelectContent({
                        content_type: 'clothing',
                        item_id: 'abcd',
                    })
                }
            />
        </View>
    )
}

export default AnalyticsCheck