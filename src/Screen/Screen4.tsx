import { View, Text, StyleSheet, Dimensions, StatusBar } from 'react-native';
import React from 'react';
import { Image, TouchableOpacity } from 'react-native';
const { height } = Dimensions.get('window');
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

const Screen4 = () => {
  const navigation = useNavigation();
  const localImage = require('../assets/image5.png');
  const localImage1 = require('../assets/image9.png');
  return (
    //<SafeAreaView>
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      {/* {<StatusBar translucent backgroundColor="transparent" />} */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-back" size={26} color="#000" />
        </TouchableOpacity>
      </View>
      <Image source={localImage} style={styles.Image} resizeMode="cover" />
      <View
        style={{
          left: 20,
          paddingTop: 19,
          position: 'absolute',
          top: 399,
        }}
      >
        <Text style={{ fontSize: 15, fontWeight: 'bold' }}>AED 150.00</Text>
        <Text style={{ fontSize: 10 }}>Latte Smart Bottle</Text>
      </View>
      <View>
        <Image
          source={localImage1}
          style={styles.image1}
          resizeMode="contain"
        />
      </View>
      <View style={{ left: 10, bottom: 12 }}>
        <Text>#Tags</Text>
        <Text style={{ color: '#285dfaff', fontSize: 11, top: 5 }}>
          #BestBottle #SmallBottle ProBottle
        </Text>
      </View>
    </SafeAreaView>
    //</SafeAreaView>
  );
};

export default Screen4;
const styles = StyleSheet.create({
  Image: {
    width: '100%',
    height: 450,
    marginHorizontal: 0,
    marginTop: -43,
  },
  image1: {
    height: 115,
    width: 115,
    left: 10,
    marginTop: 25,
  },
  header: {
    position: 'absolute',
    top: 9,
    left: 0,
    right: 0,
    height: 50,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 5,
    zIndex: 999,
  },
});
