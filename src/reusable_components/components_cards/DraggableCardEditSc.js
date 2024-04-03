import { View, Text, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import DraggableFlatList, { ScaleDecorator, } from "react-native-draggable-flatlist"
import { useSelector } from 'react-redux';
import { Icon } from '@rneui/themed';

const DraggableCardEditSc = () => {
  const dataRearrange = useSelector(state => state.reducerSections.rearrange);
  const [data, setData] = useState(dataRearrange);


  const renderItem = ({ item, drag, isActive }) => {
    console.log('item: ', item);
    return (
      <ScaleDecorator>
        <TouchableOpacity
          onLongPress={drag}
          disabled={isActive}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 30, paddingBottom: 22, paddingHorizontal: 18 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Icon
                name='sort'
                type='font-awesome'
                color='#BDBDBD'
                size={24}
              />
              <Text style={{ fontSize: 18, fontFamily: 'Roboto-Light', lineHeight: 21.09, color: '#000', marginLeft: 17, }}>{item.label}</Text>
            </View>

            <Icon
              name='edit'
              type='font-awesome'
              color='#707B7F'
              size={24}
            />
          </View>
        </TouchableOpacity>
      </ScaleDecorator>
    );
  };


  return (
    <DraggableFlatList
      data={data}
      onDragEnd={({ data }) => setData(data)}
      keyExtractor={(item) => item.key}
      renderItem={renderItem}
      scrollEnabled={false}
    />

  )
}

export default DraggableCardEditSc;