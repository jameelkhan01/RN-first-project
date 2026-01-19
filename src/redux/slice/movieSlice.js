import { createSlice } from '@reduxjs/toolkit';

const movieSlice = createSlice({
  name: 'movies',
  initialState: {
    list: [
      { id: 1, title: "Avengers" },
      { id: 2, title: "Interstellar" },
    ],
    favorites: [],
  },
  reducers: {
    addToFavorite: (state, action) => {
      state.favorites.push(action.payload);
    }
  }
});

// export const { addToFavorite } = movieSlice.actions;
// export default movieSlice.reducer;
// import { Provider } from 'react-redux';
// import { store } from './src/redux/store/store';
// import { NavigationContainer } from '@react-navigation/native';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

// import Movie from './src/component/Movie';
// import Favorites from './src/sacreens/Favorits';
// const Tab = createBottomTabNavigator();
// const App = () => {
//   return (
//     <Provider store={store}>
//       <NavigationContainer>
//         <Tab.Navigator>
//           <Tab.Screen name="Movies" component={Movie} />
//           <Tab.Screen name="Favorites" component={Favorites} />
//         </Tab.Navigator>
//       </NavigationContainer>
//     </Provider>
//   );
// };

// export default App;

