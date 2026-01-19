import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import React from 'react';
import { Icon, Image } from 'react-native-elements';
import { useNavigation } from '@react-navigation/native';
import { FlatList, GestureHandlerRootView } from 'react-native-gesture-handler';
import Screen9 from './Screen9';
import FigmaScreen10 from './FigmaScreen10';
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
  const localimage1 = require('../assets/image37.png');
  const localimage2 = require('../assets/image38.png');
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
          <Text style={{ marginTop: 6, color: '#080505ff' }}>Free</Text>
          <Image
            source={localimage1}
            style={styles.image2}
            resizeMode="contain"
          />
        </View>
        <View style={styles.Tagbox}>
          <Text style={{ marginTop: 12, color: '#434242ab' }}> #Handbag</Text>
        </View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'flex-start',
            gap: 10,
            top: 85,
            left: 8,
            // bottom: 10,
          }}
        >
          <View style={styles.h1}>
            <Text style={styles.texth1}>#Handbag1</Text>
          </View>
          <View style={styles.h2}>
            <Text style={styles.texth1}>#Handbag2</Text>
          </View>
          <View style={styles.h3}>
            <Text style={styles.texth1}>#Handbag3</Text>
          </View>
        </View>
        <View style={{ top: 60 }}>
          <TouchableOpacity
            onPress={() => Navigation.navigate('FigmaScreen10')}
          >
            <Image
              source={localimage2}
              style={styles.image3}
              resizeMode="contain"
            />
          </TouchableOpacity>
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
    backgroundColor: '#fff',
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
    position: 'absolute',
    top: 335,
    backgroundColor: '#bdb8b86f',
    paddingVertical: 2,
    paddingHorizontal: 10,
    borderRadius: 30,
    //bottom: 50,
    height: 40,
    width: 300,
    left: 24,
  },
  pricebox: {
    marginTop: 10,
    position: 'absolute',
    top: 385,
    backgroundColor: '#bdb8b86f',
    paddingVertical: 2,
    paddingHorizontal: 10,
    borderRadius: 30,
    width: 300,
    left: 24,
    // bottom: 35,
    height: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  Tagbox: {
    marginTop: 10,
    position: 'absolute',
    top: 450,
    backgroundColor: '#bdb8b86f',
    paddingVertical: 2,
    paddingHorizontal: 10,
    borderRadius: 30,
    //bottom: 20,
    height: 40,
    width: 300,
    left: 24,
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
    bottom: 0,
    left: 120,
  },
  image2: {
    height: 100,
    width: 100,
  },
  h1: {
    height: 30,
    width: 80,
    // marginTop: 10,
    borderRadius: 40,
    backgroundColor: '#bdb8b86f',
    alignItems: 'center',
    justifyContent: 'center',
  },
  h2: {
    height: 30,
    width: 80,
    // marginTop: 10,
    borderRadius: 40,
    backgroundColor: '#bdb8b86f',
    alignItems: 'center',
    justifyContent: 'center',
  },
  h3: {
    height: 30,
    width: 80,
    // marginTop: 10,
    borderRadius: 40,
    backgroundColor: '#bdb8b86f',
    alignItems: 'center',
    justifyContent: 'center',
  },
  texth1: {
    fontSize: 10,
  },
  image3: {
    height: 105,
    width: 105,
    left: 8,
  },
});
