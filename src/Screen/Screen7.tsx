import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  TextInput,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Image } from 'react-native-elements';
import Entypo from 'react-native-vector-icons/Entypo';
import { NativeGesture } from 'react-native-gesture-handler/lib/typescript/handlers/gestures/nativeGesture';
import Screen8 from './Screen8';
//import Screen7 from './Screen7';
const messages = [
  {
    id: 1,
    text: 'Hi Chris Mathew',
    type: 'in',
    time: '2:55 PM',
    image: require('../assets/image27.png'),
  },
  {
    id: 2,
    text: 'Is this still available?',
    type: 'in',
    time: '2:55 PM',
    image: require('../assets/image27.png'),
  },
  { id: 3, text: 'Hey Sarah', type: 'out', time: '2:55 PM' },
  { id: 4, text: 'Yes still this is available', type: 'out', time: '2:56 PM' },
];

const Screen7 = () => {
  const navigation = useNavigation();
  const localImage = require('../assets/image27.png');
  const localImage1 = require('../assets/image28.png');
  const localImage2 = require('../assets/image29.png');
  return (
    <View style={styles.container}>
      <View style={styles.headerstyle}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon
            name="arrow-back"
            size={26}
            color="#00000088"
            style={{ bottom: 15, flexDirection: 'row' }}
          />
        </TouchableOpacity>
        <View style={{ flexDirection: 'row' }}>
          <Image
            source={localImage}
            style={styles.Image}
            resizeMode="contain"
          />
        </View>
        <View style={{ left: 8 }}>
          <Text style={{ fontSize: 20 }}>Sara Mathew</Text>
          <Text style={{ color: '#171616ce' }}>online</Text>
        </View>
        <View style={{ marginLeft: 127, marginBottom: 13 }}>
          <Entypo name="dots-three-vertical" size={26} />
        </View>
      </View>
      <FlatList
        data={messages}
        keyExtractor={(item: any) => item.id.toString()}
        renderItem={({ item }: any) => (
          <View
            style={[
              styles.bubble,
              item.type === 'out' ? styles.out : styles.in,
              {
                flexDirection: 'row',
                alignItems: 'flex-start',
                justifyContent: 'flex-start',
              },
            ]}
          >
            {item.image && <Image source={item.image} style={styles.image} />}
            <Text>{item.text}</Text>
            <Text style={styles.time}>{item.time}</Text>
          </View>
        )}
      />
      <View
        style={{
          bottom: 90,
          flexDirection: 'row',
          borderRadius: 50,
          justifyContent: 'center',
          backgroundColor: '#f4ededd2',
          height: 53,
        }}
      >
        <Image
          source={localImage1}
          style={styles.image1}
          resizeMode="contain"
        />
        <TouchableOpacity onPress={() => navigation.navigate('Screen8')}>
          <Image
            source={localImage2}
            style={styles.image2}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>
      <View style={styles.bottomBar}>
        <Ionicons name="happy-outline" size={22} color="#888" />

        <TextInput placeholder="Type here..." style={styles.input} />

        <Ionicons
          name="attach-outline"
          size={22}
          color="#888"
          style={{ marginHorizontal: 10 }}
        />

        <Ionicons name="mic-outline" size={22} color="#888" />

        {/* <TouchableOpacity
          onPress={() => navigation.navigate('Screen7')}
          style={styles.sendBtn}
        >
          <Ionicons name="send" size={18} color="#000" />
        </TouchableOpacity> */}
      </View>
    </View>
  );
};

export default Screen7;
const styles = StyleSheet.create({
  headerstyle: {
    height: 100,
    backgroundColor: '#FFD600',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  Image: {
    height: 55,
    width: 55,
  },
  bubble: {
    margin: 10,
    padding: 10,
    borderRadius: 10,
    maxWidth: '75%',
  },
  in: { backgroundColor: '#fff', alignSelf: 'flex-start' },
  out: { backgroundColor: '#FFD600', alignSelf: 'flex-end' },

  time: { fontSize: 10, alignSelf: 'flex-end' },

  inputBar: {
    height: 55,
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 10,
    left: 10,
    right: 10,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 30,
    paddingHorizontal: 12,
    height: 52,
    elevation: 6,
  },

  input: {
    flex: 1,
    height: 40,
    marginHorizontal: 8,
  },
  sendBtn: {
    width: 38,
    height: 38,
    backgroundColor: '#FFD600',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: 35,
    height: 35,
    marginTop: 5,
    borderRadius: 10,
  },
  image1: {
    width: 25,
    height: 25,
    marginTop: 10,
  },
  image2: {
    width: 25,
    height: 25,
    marginLeft: 10,
    marginTop: 10,
  },
  // input: { flex: 1, height: 40 },
});
