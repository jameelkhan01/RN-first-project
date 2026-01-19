import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
} from 'react-native';
import { CountdownCircleTimer } from 'react-native-countdown-circle-timer';
import React, { useState, useEffect } from 'react';
import { TextInput } from 'react-native-gesture-handler';
import { Icon } from 'react-native-elements';

const ThirdScreen = () => {
  const localImage = require('../assets/image.png');
  const localImage1 = require('../assets/image1.png');
  const localImage2 = require('../assets/image2.png');

  return (
    //<KeyboardAvoidingView
    //style={styles.container}
    //behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    //keyboardVerticalOffset={20}
    //>
    <View
      style={styles.container}
      // style={{
      //   flexDirection: 'row',
      //   flex: 1,
      //   marginTop: 120,
      //   //justifyContent: 'center',
      //   //alignItems: 'center',
      // }}
    >
      <View
        style={{
          flexDirection: 'row',
          marginTop: 120,
          alignItems: 'center',
          left: 17,
        }}
      >
        <Image source={localImage} style={styles.image} resizeMode="contain" />
        <Text style={{ fontSize: 40 }}>BuyPe</Text>
      </View>
      <View style={styles.main}>
        <Image
          source={localImage1}
          style={styles.imagestyle}
          resizeMode="contain"
        />
        <Text style={{ fontSize: 18 }}>+971 50400 0000</Text>
      </View>
      <View style={styles.otpcontainer}>
        <TextInput
          style={styles.otpBox}
          maxLength={1}
          keyboardType="number-pad"
        />
        <TextInput
          style={styles.otpBox}
          maxLength={1}
          keyboardType="number-pad"
        />
        <TextInput
          style={styles.otpBox}
          maxLength={1}
          keyboardType="number-pad"
        />
        <TextInput
          style={styles.otpBox}
          maxLength={1}
          keyboardType="number-pad"
        />
      </View>
      <View style={styles.timerWrap}>
        <CountdownCircleTimer
          isPlaying
          duration={60}
          size={70}
          strokeWidth={6}
          colors={'#fff'}
        >
          {({ remainingTime }) => (
            <Text style={styles.timerText}>{remainingTime}</Text>
          )}
        </CountdownCircleTimer>
      </View>

      <View style={styles.arrowimage}>
        <TouchableOpacity>
          <Icon name="arrow-back" size={20} color="#333" />
        </TouchableOpacity>
      </View>
      <View style={styles.arrowBtn}>
        <TouchableOpacity>
          <Icon name="arrow-forward" color="#f9cf26ff" />
        </TouchableOpacity>
      </View>
    </View>
    //</KeyboardAvoidingView>
  );
};

export default ThirdScreen;
const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f9cf26ff',
    flex: 1,
  },
  image: {
    width: 100,
    height: 100,
    left: 17,
  },
  otpBox: {
    width: 55,
    height: 55,
    backgroundColor: '#fff',
    borderRadius: 8,
    marginHorizontal: 8,
    textAlign: 'center',
    fontSize: 20,
  },
  otpcontainer: {
    //flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 40,
  },
  imagestyle: {
    width: 35,
    height: 35,
    marginTop: 20,
  },
  main: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  arrowimage: {
    marginTop: 180,
    flexDirection: 'row',
    left: 10,
  },
  arrowBtn: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#ddddddc7',
    justifyContent: 'center',
    alignItems: 'center',
    left: 145,
    bottom: 60,
    flexDirection: 'row',
  },

  timerWrap: {
    top: 80,
    alignSelf: 'center',
  },

  timerText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
