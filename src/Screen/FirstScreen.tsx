import { View, Text, StyleSheet, Image } from 'react-native';
import React from 'react';

const FirstScreen = () => {
  const localImage = require('../assets/image.png');
  return (
    <View style={styles.container}>
      <Image source={localImage} style={styles.image} resizeMode="contain" />
      <Text style={styles.text}>BuyPe</Text>
      <View style={styles.text1}>
        <Text>From</Text>
        <Text>Ekibyte</Text>
        <Text>3.X.X</Text>
      </View>
      <View style={styles.bottomLine} />
    </View>
  );
};

export default FirstScreen;
const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f9cf26ff',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 25,
  },
  text1: {
    position: 'absolute',
    bottom: 30,
  },
  image: {
    width: 100,
    height: 100,
  },
  bottomLine: {
    position: 'absolute',
    bottom: 10,
    width: 110,
    height: 5,
    backgroundColor: '#000',
    borderRadius: 3,
  },
});
