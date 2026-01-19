import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import React from 'react';
import { useNavigation } from '@react-navigation/native';
import { unregisterEventHandler } from 'react-native-reanimated/lib/typescript/core';
import { FlatList, GestureHandlerRootView } from 'react-native-gesture-handler';
import { Image } from 'react-native-elements';
const List = [
  {
    id: 1,
    name: 'Sarah Mathew',
    message: 'Good,What is the price?',
    time: '3m ago',
    unread: 4,
    image: require('../assets/image21.png'),
  },
  {
    id: 2,
    name: 'Watch Bros',
    message: 'How is it going',
    time: '15m ago',
    unread: 6,
    image: require('../assets/image22.png'),
  },
  {
    id: 3,
    name: 'Erlan Sadewa ',
    message: 'Aight, noted',
    time: '1h ago',
    unread: 0,
    image: require('../assets/image23.png'),
  },
  {
    id: 4,
    name: 'Athalia Putri',
    message: 'Good morning, did you sleep well?',
    time: '3m ago',
    unread: 12,
    image: require('../assets/image24.png'),
  },
  {
    id: 5,
    name: 'Bargain Hunters',
    message: 'How is it going',
    time: '15m ago',
    unread: 0,
    image: require('../assets/image25.png'),
  },
  {
    id: 6,
    name: 'Joy Bismark',
    message: 'Aight, noted',
    time: '1h ago',
    unread: 0,
    image: require('../assets/image26.png'),
  },
];

const Screen5 = () => {
  const localImage = require('../assets/image5.png');
  const navigation = useNavigation();
  const renderItem = ({ item }: any) => (
    <TouchableOpacity
      style={styles.row}
      onPress={() => {
        if (item.id === 1) {
          navigation.navigate('Screen6');
        }
      }}
    >
      <View>
        <Image source={item.image} style={styles.avatar} />
      </View>
      <View style={styles.textBox}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.message}>{item.message}</Text>
      </View>
      <View style={styles.rightbox}>
        <Text style={styles.time}>{item.time}</Text>
        {item.unread > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgetext}>{item.unread}</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
  return (
    <GestureHandlerRootView>
      <View style={styles.container}>
        <View style={styles.customHeader}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon
              name="arrow-back"
              size={26}
              color="#00000088"
              style={{ bottom: 15 }}
            />
          </TouchableOpacity>
          <View style={{ flexDirection: 'row' }}>
            <Image
              source={localImage}
              style={styles.image}
              resizeMode="contain"
            />
            <Text style={styles.headerTitle}>Latte Smart Bottle</Text>
          </View>
          <Icon
            name="search"
            size={26}
            color="#00000097"
            style={{ marginLeft: 40, bottom: 15 }}
            onPress={() => console.log('Search pressed')}
          />
        </View>

        <FlatList
          data={List}
          keyExtractor={(item: any) => item.id.toString()}
          renderItem={renderItem}
        />
      </View>
    </GestureHandlerRootView>
  );
};

export default Screen5;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
  },
  avatar: {
    width: 55,
    height: 55,
    borderRadius: 27.5,
  },
  textBox: {
    flex: 1,
    marginLeft: 15,
  },
  name: {
    fontSize: 15,
    fontWeight: 'bold',
  },
  message: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
  },
  rightbox: {
    alignItems: 'flex-end',
  },
  time: {
    fontSize: 11,
    color: '#999',
  },
  badge: {
    backgroundColor: '#FFD600',
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 5,
  },
  badgetext: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  customHeader: {
    height: 100,
    backgroundColor: '#f9cf26ff',
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingBottom: 15,
    paddingHorizontal: 12,
  },
  headerTitle: {
    marginLeft: 15,
    fontSize: 20,
    marginTop: 15,
    //fontWeight: 'bold',
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 15,
    marginLeft: 6,
  },
});
