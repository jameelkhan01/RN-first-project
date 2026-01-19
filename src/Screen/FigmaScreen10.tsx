import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Icon, Image } from 'react-native-elements';
import { useNavigation } from '@react-navigation/native';
import { FlatList, GestureHandlerRootView } from 'react-native-gesture-handler';
const list = [
  { id: 1, name: 'College Friends', image: require('../assets/image39.png') },
  { id: 2, name: 'My Family', image: require('../assets/heart.png') },
  { id: 3, name: 'Office Friend', image: require('../assets/image40.png') },
];

const FigmaScreen10 = () => {
  const navigation = useNavigation();
  return (
    <GestureHandlerRootView>
      <SafeAreaView style={{ flex: 1, borderStartColor: '#fff' }}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon
              name="arrow-back"
              color="#121111ff"
              size={22}
              style={{ marginLeft: 5 }}
            />
          </TouchableOpacity>
          <Text style={{ fontSize: 20, marginLeft: 8 }}>Groups</Text>
        </View>
        <View
          style={{
            height: 40,
            width: '80%',
            justifyContent: 'space-between',
            backgroundColor: '#fffbc4ff',
            borderRadius: 30,
            paddingHorizontal: 15,
            flexDirection: 'row',
            alignItems: 'center',
            marginTop: 15,
            // marginLeft: 35,
            alignSelf: 'center',
          }}
        >
          <Text style={{ marginTop: 6, color: '#504e4eff' }}>Search</Text>
          <Icon
            name="search"
            color="#6c6868e6"
            size={22}
            style={{
              marginLeft: 18,
              marginTop: 8,
            }}
          />
        </View>
        <FlatList
          data={list}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.groupItem}>
              <Image
                source={item.image}
                style={styles.groupImage}
                style={[
                  styles.groupImage,
                  item.id === 2 && { tintColor: '#bfbbbbff' },
                ]}
              />
              <Text style={styles.groupText}>{item.name}</Text>
            </View>
          )}
        />
      </SafeAreaView>
    </GestureHandlerRootView>
  );
};

export default FigmaScreen10;
const styles = StyleSheet.create({
  header: {
    height: 100,
    backgroundColor: '#FFD700',
    flexDirection: 'row',
    alignItems: 'center',
  },
  groupItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
  },

  groupImage: {
    width: 40,
    height: 40,
    marginRight: 10,
  },

  groupText: {
    fontSize: 16,
  },
});
