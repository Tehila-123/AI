import * as React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack'
import HomeScreen from '../../app/(tabs)/Home';
import ChatScreen from '../../components/ui/ChatScreen';
import SubscriptionScreen from './SubscriptionScreen';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();
export default function App(){
    return (
        <NavigationContainer>
            <Stack.Navigator
            initialRouteName='Home'
            screenOptions={{
                headerShown:false
            }}>
           <Stack.Screen name="Home" component={HomeScreen}/>
           <Stack.Screen name="Chat" component={ChatScreen}/>
           <Stack.Screen name="Subscription" component={SubscriptionScreen}/>
        </Stack.Navigator>
        </NavigationContainer>
    );
}