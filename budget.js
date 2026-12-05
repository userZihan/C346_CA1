import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert,TouchableOpacity, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { datasource } from './data';

const Budget = ({ navigation, route }) => {
    const currentBudget = route?.params?.budget ?? null;
    const [budget, setBudget] = useState(
        currentBudget === null ? '' : currentBudget.toString()
    );

    const startPlanning = async () => {
        const amount = Number(budget.trim());

        if (!Number.isFinite(amount) || amount <= 0) {
            Alert.alert('Invalid budget', 'Enter an amount greater than 0.');
            return;
        }

        let datastring;

        try {
            datastring = await AsyncStorage.getItem('tripExpenses');
        } catch {
            Alert.alert('Could not load expenses', 'Please try again.');
            return;
        }

        if (datastring === null) {
            datastring = JSON.stringify(datasource);
        }

        try {
            await AsyncStorage.setItem('tripBudget', amount.toString());
        } catch {
            Alert.alert('Could not save your budget', 'Please try again.');
            return;
        }

        navigation.navigate('Home', { budget: amount, datastring: datastring,  }, { pop: true });
    };

    return (
        <View style={styles.container}>
            <View style={styles.intro}>
                <Text style={styles.title}>
                    {currentBudget === null ? 'Set Trip Budget' : 'Edit Trip Budget'}
                </Text>
                <Text style={styles.subtitle}>
                    Enter how much you plan to spend on this trip.
                </Text>
            </View>

            <View style={styles.card}>
                <Text style={styles.label}>Budget amount</Text>

                <View style={styles.amountField}>
                    <Text style={styles.currency}>$</Text>
                    <TextInput
                        style={styles.input}
                        accessibilityLabel="Budget amount"
                        placeholder="500.00"
                        placeholderTextColor="#897A9B"
                        keyboardType="decimal-pad"
                        value={budget}
                        onChangeText={setBudget}
                    />
                </View>

                <TouchableOpacity
                    style={styles.saveButton}
                    onPress={startPlanning}
                >
                    <Text style={styles.saveText}>Save Budget</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 18,
        backgroundColor: '#F7F4FC',
    },
    intro: {
        backgroundColor: '#3B225C',
        borderRadius: 22,
        padding: 22,
        marginBottom: 16,
    },
    title: {
        color: '#FFFFFF',
        fontSize: 27,
        fontWeight: 'bold',
    },
    subtitle: {
        color: '#E4D7F5',
        fontSize: 15,
        marginTop: 6,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 18,
        borderWidth: 1,
        borderColor: '#E7DFF0',
        padding: 18,
    },
    label: {
        color: '#2C1B41',
        fontSize: 15,
        fontWeight: '600',
        marginBottom: 8,
    },
    amountField: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F7F4FC',
        borderWidth: 1,
        borderColor: '#DCCDED',
        borderRadius: 12,
        paddingHorizontal: 14,
        marginBottom: 16,
    },
    currency: {
        color: '#57308A',
        fontSize: 22,
        fontWeight: 'bold',
        marginRight: 8,
    },
    input: {
        flex: 1,
        minHeight: 54,
        color: '#2C1B41',
        fontSize: 22,
    },
    saveButton: {
        backgroundColor: '#713DC4',
        borderRadius: 12,
        alignItems: 'center',
        paddingVertical: 14,
    },
    saveText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default Budget;