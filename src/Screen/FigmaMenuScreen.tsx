import { View, Text } from 'react-native';
import React from 'react';
import { FlatList, GestureHandlerRootView } from 'react-native-gesture-handler';
import { Icon } from 'react-native-elements';
import { Dimensions } from 'react-native';
const { width, height } = Dimensions.get('window');

const list = [
  { id: 1, name: 'My Profile', icon: 'person' },
  { id: 2, name: 'Groups', icon: 'group' },
  { id: 3, name: 'My Ads', icon: 'campaign' },
  { id: 4, name: 'Contacts', icon: 'contacts' },
  { id: 5, name: 'Settings', icon: 'settings' },
  { id: 6, name: 'Privacy Policy', icon: 'policy' },
  { id: 7, name: 'Website', icon: 'language' },
  { id: 8, name: 'Sports', icon: 'sports-soccer' },
  { id: 9, name: 'Logout', icon: 'logout' },
];
const FigmaMenuScreen = () => {
  return (
    <GestureHandlerRootView>
      <View style={{ flex: 1, backgroundColor: '#fff' }}>
        <View style={{ height: 100, backgroundColor: '#FFD700' }}></View>
        <FlatList
          data={list}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                paddingVertical: height * 0.02,
                paddingHorizontal: width * 0.02,
                borderBottomWidth: 1,
                borderColor: '#bfbebeff',
              }}
            >
              <Icon
                name={item.icon}
                size={width * 0.065}
                color="#FFD700"
                style={{ marginLeft: 18 }}
              />
              <Text
                style={{
                  marginLeft: width * 0.04,
                  fontSize: width * 0.045,
                  fontWeight: '400',
                }}
              >
                {item.name}
              </Text>
            </View>
          )}
        />
      </View>
    </GestureHandlerRootView>
  );
};

export default FigmaMenuScreen;
