import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import React from 'react';
import { Image } from 'react-native';
import { FlatList, GestureHandlerRootView } from 'react-native-gesture-handler';
//import Screen4 from './Screen4';
import { useNavigation } from '@react-navigation/native';
const list = [
  { id: 1, Image: require('../assets/image3.png') },
  { id: 2, Image: require('../assets/image4.png') },
  { id: 3, Image: require('../assets/image5.png') },
  { id: 4, Image: require('../assets/image6.png') },
  { id: 5, Image: require('../assets/image7.png') },
  { id: 6, Image: require('../assets/image8.png') },
];
const FigmaHomeScreen = () => {
  const navigation = useNavigation();
  const renderItem = ({ item }: any) => {
    return (
      <TouchableOpacity
        onPress={() => {
          if (item.id === 3) {
            navigation.navigate('Screen4');
          }
        }}
        style={styles.card}
      >
        <Image source={item.Image} style={styles.image} resizeMode="cover" />
      </TouchableOpacity>
    );
  };

  return (
    <GestureHandlerRootView>
      <View
        style={{
          flex: 1,
          backgroundColor: '#ddd',
          flexDirection: 'row',
          justifyContent: 'space-between',
        }}
      >
        <Text
          style={{
            fontSize: 12,
            fontWeight: 'bold',
            marginTop: 10,
            left: 10,
          }}
        >
          Latest Ads
        </Text>
        <Text style={{ marginTop: 8, right: 8, color: '#d40e0eff' }}>
          Reset
        </Text>
      </View>
      <FlatList
        data={list}
        numColumns={2}
        keyExtractor={(item: any) => item.id.toString()}
        renderItem={renderItem}
        columnWrapperStyle={{ justifyContent: 'space-between' }}
        contentContainerStyle={{ paddingHorizontal: 0 }}
      />
    </GestureHandlerRootView>
  );
};

export default FigmaHomeScreen;
const styles = StyleSheet.create({
  card: {
    flex: 1,
    marginTop: 0,
    width: '48%',
    height: 170,
    borderRadius: 0,
  },
  image: {
    width: '100%',
    height: '100%',
  },
});
