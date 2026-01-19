import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import React from 'react';
import { Icon, Image } from 'react-native-elements';
import { TextInput } from 'react-native-gesture-handler';

const SecondScreen = () => {
  const localImage = require('../assets/image.png');
  const remoteimage = {
    uri: 'data:image/png;base64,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',
  };
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={20}
    >
      <View
        style={{ flexDirection: 'row', alignItems: 'center', marginTop: 110 }}
      >
        <Image source={localImage} style={styles.image} resizeMode="contain" />
        <Text style={{ fontSize: 40 }}>BuyPe</Text>
      </View>
      <View style={styles.inputContainer}>
        <TouchableOpacity style={styles.countryBox}>
          <Image source={remoteimage} style={styles.flag} />
          <Icon name="chevron-down" type="ionicon" size={16} color="#333" />
        </TouchableOpacity>
        <Text>+92</Text>
        <TextInput
          placeholder=""
          keyboardType="number-pad"
          style={styles.input}
        />
      </View>
      <View
        style={{ flex: 1, alignItems: 'center', justifyContent: 'flex-end' }}
      >
        <Text style={styles.text}>By singing up,you agree to</Text>
        <View style={styles.text1}>
          <TouchableOpacity>
            <Text style={styles.textcolor}>EULA,</Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text style={styles.textcolor}>Terms of Services</Text>
          </TouchableOpacity>
          <Text>and</Text>
          <TouchableOpacity>
            <Text style={styles.textcolor}>Privacy Policy</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.arrowBtn}>
          <Icon name="arrow-forward" color="#070707ff" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

export default SecondScreen;
const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f9cf26ff',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: 100,
    height: 100,
  },
  flag: {
    width: 24,
    height: 16,
    resizeMode: 'contain',
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 16,
    borderRadius: 15,
    borderColor: 'black',
  },
  arrowBtn: {
    marginVertical: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#ddd',
    justifyContent: 'center',
    alignItems: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '85%',
    height: 50,
    borderRadius: 50,
    paddingHorizontal: 10,
    marginTop: 110,
    backgroundColor: '#fff',
  },
  countryBox: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    marginRight: 6,
  },
  text: {
    // position: 'absolute',
    // flex: 1,
    // bottom: 130, // arrowBtn se upar
    fontSize: 14,
    marginTop: 10,
    color: '#000',
  },
  text1: {
    // position: 'absolute',
    flexDirection: 'row',
    // bottom: 108, // arrowBtn se upar
    fontSize: 14,
    color: '#000',
  },
  textcolor: {
    color: 'blue',
  },
});
