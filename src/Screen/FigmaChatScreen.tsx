import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { Icon, Image } from 'react-native-elements';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { FlatList, GestureHandlerRootView } from 'react-native-gesture-handler';
const DATA = [
  {
    id: 1,
    title: 'Latee Smart Bottle',
    image: require('../assets/image5.png'),
  },
  {
    id: 2,
    title: 'Delmo L-Shaped Sofa',
    image: require('../assets/image11.png'),
  },
  {
    id: 3,
    title: 'Rang Rover For Sale',
    image: require('../assets/image12.png'),
  },
  {
    id: 4,
    title: 'MacBook Pro for Sale',
    image: require('../assets/image13.png'),
  },
  {
    id: 5,
    title: 'Best Smartwatch for 2025',
    image: require('../assets/image14.png'),
  },
  {
    id: 6,
    title: 'Premium Quality Handbags',
    image: require('../assets/image16.png'),
  },
  {
    id: 7,
    title: 'Nike Zoom Air Running Shoes',
    image: require('../assets/image17.png'),
  },
  {
    id: 8,
    title: 'Healthy Dogs Pets',
    image: require('../assets/image18.png'),
  },
  {
    id: 9,
    title: 'Brown Dashing Dogs',
    image: require('../assets/image19.png'),
  },
  {
    id: 10,
    title: 'Black Smart Bottle',
    image: require('../assets/image20.png'),
  },
];

const FigmaChatScreen = () => {
  const navigation = useNavigation();
  const renderItem = ({ item }: any) => (
    // <View style={styles.item}>
    <TouchableOpacity
      style={styles.item}
      onPress={() => {
        if (item.id === 1) {
          navigation.navigate('Screen5');
        }
      }}
    >
      <Image source={item.image} style={styles.image} />
      <Text style={styles.title}>{item.title}</Text>
      {item.id <= 3 && (
        <View style={{ position: 'relative', marginLeft: 'auto' }}>
          <Ionicons
            name="chatbox-ellipses-outline"
            size={22}
            color="#151512ab"
          />
          <View
            style={{
              position: 'absolute',
              top: 1,
              right: 1,
              width: 7,
              height: 7,
              borderRadius: 4,
              backgroundColor: '#fdef2dff',
            }}
          />
        </View>
      )}
    </TouchableOpacity>
    // </View>
  );
  return (
    <GestureHandlerRootView>
      <View style={styles.container}>
        <FlatList
          data={DATA}
          keyExtractor={(item: any) => item.id.toString()}
          renderItem={renderItem}
        />
      </View>
    </GestureHandlerRootView>
  );
};

export default FigmaChatScreen;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    flexDirection: 'row',
    marginTop: 5,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 5,
  },
  image: {
    width: 45,
    height: 45,
    borderRadius: 10,
    marginRight: 10,
  },
  title: {
    fontSize: 12,
    fontWeight: 'bold',
    //flexDirection: 'row',
  },
});
