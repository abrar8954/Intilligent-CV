import { View, Text, FlatList } from 'react-native'
import React, { useState, useEffect } from 'react'
import { connect,  } from 'react-redux';
import { fetchresumeData } from '../../../../redux/actions';
import { bindActionCreators } from 'redux';
import RecentCard from '../../../reusable_components/components_cards/RecentCard';
import CustHeader from '../../../reusable_components/CustHeader';
import Spinner from 'react-native-loading-spinner-overlay';

const Recent = (props) => {
    const [resumeData, setResumeData] = useState([]);
    const [visibleLoad, setVisibleLoad] = useState(false);


    useEffect(() => {
        setVisibleLoad(true)
    }, [])

    useEffect(() => {
        console.log('props.fetchresumeData(); ');

        props.fetchresumeData();

    }, [])

    useEffect(() => {
        console.log('props.resumeData: ', props.resumeData);

        setResumeData(props.resumeData);

    }, [props.resumeData])


    useEffect(() => {

        setVisibleLoad(false)

    }, [resumeData])


    return (
        <View style={{ flex: 1, backgroundColor: '#fff', }}>

            <CustHeader nme={'Recent CV\'s'} />

            {
                resumeData.length > 1 ?

                    <View style={{ flex: 1, backgroundColor: '#fff', paddingTop: 15, alignItems: 'center', paddingHorizontal: 10 }}>


                        <FlatList numColumns={2} data={resumeData} showsVerticalScrollIndicator={false} scrollEnabled={true} renderItem={({ item, index }) => {
                            return (
                                <RecentCard urlImg={item.resumeImg} url={item.resume} />
                            )
                        }} />
                    </View>

                    :

                    <View style={{ flex: 1, backgroundColor: '#fff', paddingTop: 15, }}>


                        <FlatList numColumns={2} data={resumeData} showsVerticalScrollIndicator={false} scrollEnabled={true} renderItem={({ item, index }) => {
                            return (
                                <RecentCard urlImg={item.resumeImg} url={item.resume} />
                            )
                        }} />
                    </View>

            }



            <Spinner
                visible={visibleLoad}
                textContent={'Loading...'}
                textStyle={{ color: '#34BBCE' }}
            />

        </View>
    )
}

const mapStateToProps = (store) => ({
    resumeData: store.reducerFirebase.resumeData,


})

const mapDispatchProps = (dispatch) => bindActionCreators({ fetchresumeData }, dispatch);

export default connect(mapStateToProps, mapDispatchProps)(Recent);