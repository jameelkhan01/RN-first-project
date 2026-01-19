import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import React from 'react';
import { Icon, Image } from 'react-native-elements';
import { useNavigation } from '@react-navigation/native';
import { FlatList, GestureHandlerRootView } from 'react-native-gesture-handler';
import Screen9 from './Screen9';
const list = [
  { id: 1, Image: require('../assets/image30.png') },
  { id: 2, Image: require('../assets/image31.png') },
  { id: 3, Image: require('../assets/image32.png') },
  { id: 4, Image: require('../assets/image33.png') },
  { id: 5, Image: require('../assets/image34.png') },
  { id: 6, Image: require('../assets/image35.png') },
];
const Screen8 = () => {
  const Navigation = useNavigation();
  const localimage = require('../assets/Button.png');
  const localimage1 = require('../assets/image36.png');
  return (
    <GestureHandlerRootView>
      <View style={styles.container}>
        <View style={styles.header}>
          <View style={{ flexDirection: 'row', marginTop: 30, marginLeft: 10 }}>
            <TouchableOpacity onPress={() => Navigation.goBack()}>
              <Icon name="arrow-back" color="#1d1919ff" size={28} />
            </TouchableOpacity>
            <Text style={{ fontSize: 25, marginLeft: 10 }}>Create Ad</Text>
          </View>
        </View>
        <FlatList
          data={list}
          keyExtractor={(item: any) => item.id.toString()}
          numColumns={3}
          contentContainerStyle={{ padding: 10 }}
          columnWrapperStyle={{ justifyContent: 'space-between' }}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Image source={item.Image} style={styles.image} />
              {item.id === 1 && (
                <View style={styles.plusBox}>
                  <Icon name="add" size={35} color="#111010ff" />
                </View>
              )}
            </View>
          )}
        />
        <View style={styles.titleebox}>
          <Text style={{ marginTop: 12, color: '#434242ab' }}>Title</Text>
        </View>
        <View style={styles.pricebox}>
          <Text style={{ marginTop: 6, color: '#434242ab' }}>Add price</Text>
          <TouchableOpacity onPress={() => Navigation.navigate('Screen9')}>
            <Image
              source={localimage1}
              style={styles.image2}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
        <View style={styles.Tagbox}>
          <Text style={{ marginTop: 12, color: '#434242ab' }}>Add #Tags</Text>
        </View>
        <Image source={localimage} style={styles.image1} resizeMode="contain" />
      </View>
    </GestureHandlerRootView>
  );
};

export default Screen8;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ddd',
  },
  header: {
    backgroundColor: '#FFD600',
    height: 100,
  },
  image: {
    width: 100,
    height: 100,
  },
  card: {
    marginBottom: 8,
    position: 'relative',
  },
  titleebox: {
    marginTop: 10,
    backgroundColor: '#bdb8b86f',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 30,
    bottom: 50,
    height: 50,
  },
  pricebox: {
    marginTop: 10,
    backgroundColor: '#bdb8b86f',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 30,
    bottom: 35,
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  Tagbox: {
    marginTop: 10,
    backgroundColor: '#bdb8b86f',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 30,
    bottom: 20,
    height: 50,
  },
  plusBox: {
    position: 'absolute',
    top: 35,
    left: 35,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image1: {
    height: 100,
    width: 100,
    bottom: 10,
    left: 120,
  },
  image2: {
    height: 100,
    width: 100,
  },
});
