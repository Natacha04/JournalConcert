/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'; 
import Formulaire from './src/components/Formulaire';
import ConcertComponent from './src/components/ConcertComponent';

const Tab = createBottomTabNavigator();

function App() {
 
  return (
      <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Formulaire" component={Formulaire} />
        <Tab.Screen name="Concerts" component={ConcertComponent} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

export default App;
