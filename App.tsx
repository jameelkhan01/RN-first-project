import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import FigmaHomeScreen from './src/Screen/FigmaHomeScreen';
import FigmaChatScreen from './src/Screen/FigmaChatScreen';
import FigmaAddScreen from './src/Screen/FigmaAddScreen';
import FigmaMenuScreen from './src/Screen/FigmaMenuScreen';
import Icon from 'react-native-vector-icons/Ionicons';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Screen4 from './src/Screen/Screen4';
import Screen5 from './src/Screen/Screen5';
import Screen6 from './src/Screen/Screen6';
import Screen7 from './src/Screen/Screen7';
import Screen8 from './src/Screen/Screen8';
import Screen9 from './src/Screen/Screen9';
import FigmaScreen10 from './src/Screen/FigmaScreen10';
const Stack = createNativeStackNavigator();

const Tab = createBottomTabNavigator();
function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="HomeScreen"
        component={FigmaHomeScreen}
        options={{
          headerShown: true,
          headerStyle: {
            backgroundColor: '#f9cf26ff',
            // height: 120,
          },
          headerTitle: () => null,
          headerLeft: () => (
            <Icon
              name="search"
              size={24}
              color="#00000097"
              style={{ marginLeft: 10, marginTop: 20 }}
              onPress={() => console.log('Search pressed')}
            />
          ),
          headerRight: () => (
            <Icon
              name="notifications-outline"
              size={22}
              color="#121211e5"
              style={{
                marginRight: 10,
                marginTop: 20,
              }}
            />
          ),
        }}
      />

      <Stack.Screen
        name="Screen4"
        component={Screen4}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}
function ChatStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="ChatScreen"
        component={FigmaChatScreen}
        options={{
          headerShown: true,
          headerStyle: {
            backgroundColor: '#f9cf26ff',
          },
          headerTitle: () => null,
          headerLeft: () => (
            <Icon
              name="search"
              size={24}
              color="#00000097"
              style={{ marginLeft: 10, marginTop: 20 }}
              onPress={() => console.log('Search pressed')}
            />
          ),
          headerRight: () => (
            <Icon
              name="notifications-outline"
              size={22}
              color="#121211e5"
              style={{
                marginRight: 10,
                marginTop: 20,
              }}
            />
          ),
        }}
      />
      <Stack.Screen
        name="Screen5"
        component={Screen5}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Screen6"
        component={Screen6}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Screen7"
        component={Screen7}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Screen8"
        component={Screen8}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Screen9"
        component={Screen9}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="FigmaScreen10"
        component={FigmaScreen10}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}
const App = () => {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerStyle: {
            // backgroundColor: '#f9cf26ff',
            // height: 100,
          },
          headerShown: false,
          headerTitle: () => null,
          tabBarShowLabel: false,
          tabBarStyle: {
            backgroundColor: '#f9cf26ff',
            height: 55,
          },
        }}
      >
        <Tab.Screen
          name="Home"
          component={HomeStack}
          options={{
            // tabBarStyle: {
            //   backgroundColor: '#f9cf26ff',
            //   height: 55,
            // },
            tabBarIcon: ({ focused }) => (
              <Icon name={focused ? 'home' : 'home-outline'} size={22} />
            ),
          }}
        />
        <Tab.Screen
          name="Chats"
          component={ChatStack}
          options={{
            headerStyle: {
              backgroundColor: '#f9cf26ff',
              height: 100,
            },
            //headerShown: false,
            headerTitle: () => null,
            tabBarShowLabel: false,
            // tabBarStyle: {
            //   backgroundColor: '#f9cf26ff',
            //   height: 55,
            // },
            tabBarIcon: ({ focused }) => (
              <Icon
                name={focused ? 'chatbox-ellipses' : 'chatbox-ellipses-outline'}
                size={22}
              />
            ),
            headerLeft: () => (
              <Icon
                name="search"
                size={24}
                color="#00000097"
                style={{ marginLeft: 10, marginTop: 20 }}
                onPress={() => console.log('Search pressed')}
              />
            ),
            headerRight: () => (
              <Icon
                name="notifications-outline"
                size={22}
                color="#121211e5"
                style={{
                  marginRight: 10,
                  marginTop: 20,
                }}
              />
            ),
          }}
        />
        <Tab.Screen
          name="Add"
          component={FigmaAddScreen}
          options={{
            tabBarIcon: ({ focused }) => (
              <Icon name={focused ? 'heart' : 'heart-outline'} size={22} />
            ),
          }}
        />
        <Tab.Screen
          name="Menu"
          component={FigmaMenuScreen}
          options={{
            tabBarIcon: ({ focused }) => (
              <Icon name={focused ? 'menu' : 'menu-outline'} size={22} />
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
};

export default App;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 10, // header ke neeche space
    alignItems: 'center',
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
});
