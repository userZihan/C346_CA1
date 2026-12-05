import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Budget from './budget';
import Home from './home';
import Add from './add';
import Edit from './edit';

const Stack = createNativeStackNavigator();

const Navigation = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator>
                <Stack.Screen name="Home" component={Home}
                    options={{ headerBackVisible: false }}/>
                <Stack.Screen name="Budget" component={Budget} />
                <Stack.Screen name="Add" component={Add} />
                <Stack.Screen name="Edit" component={Edit} options={{ title: 'Edit Expense' }} />
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default Navigation;