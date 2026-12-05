import React, { useState } from 'react';
import {
    View, Text, TextInput, Alert, StyleSheet, TouchableOpacity,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Add = ({ navigation, route }) => {
    const [name, setName] = useState('');
    const [cost, setCost] = useState('');
    const [type, setType] = useState('Transport');

    const saveExpense = () => {
        const cleanName = name.trim();
        const amount = Number(cost.trim());

        if (cleanName === '' || !Number.isFinite(amount) || amount <= 0) {
            Alert.alert('Check your expense', 'Enter a name and a cost greater than 0.');
            return;
        }

        const mydata = JSON.parse(route.params.datastring);

        let indexnum = 0;
        if (type === 'Stay') {
            indexnum = 1;
        } else if (type === 'Food') {
            indexnum = 2;
        } else if (type === 'Activities') {
            indexnum = 3;
        }

        const displayName = cleanName[0].toUpperCase() + cleanName.slice(1);
        const matchName = cleanName.toLowerCase();

        const item = {
            key: Date.now().toString(),
            name: displayName,
            cost: amount,
        };

        const saveList = async () => {
            const datastring = JSON.stringify(mydata);

            try {
                await AsyncStorage.setItem('tripExpenses', datastring);
            } catch {
                Alert.alert('Could not save', 'Please try again.');
                return;
            }

            navigation.navigate('Home', {
                budget: route.params.budget,
                datastring: datastring,
            }, { pop: true });
        };

        const combineWith = (existingItem) => {
            const existingName = existingItem.name.trim();
            existingItem.name = existingName[0].toUpperCase() + existingName.slice(1);
            existingItem.cost = Number((existingItem.cost + item.cost).toFixed(2));
            saveList();
        };

        const addSeparate = () => {
            mydata[indexnum].data.push(item);
            saveList();
        };

        // Check the selected category first.
        for (const existingItem of mydata[indexnum].data) {
            if (existingItem.name.trim().toLowerCase() === matchName) {
                combineWith(existingItem);
                return;
            }
        }

        // Check the other categories if there was no match.
        for (const section of mydata) {
            if (section.title === type) {
                continue;
            }

            for (const existingItem of section.data) {
                if (existingItem.name.trim().toLowerCase() === matchName) {
                    Alert.alert(
                        'Expense already exists',
                        `${displayName} is already under ${section.title}. Combine it there or keep it separate under ${type}?`,
                        [
                            { text: 'Cancel', style: 'cancel' },
                            { text: 'Keep Separate', onPress: addSeparate },
                            { text: 'Combine', onPress: () => combineWith(existingItem) },
                        ]
                    );
                    return;
                }
            }
        }

        addSeparate();
    };

    return (
        <View style={styles.container}>
            <View style={styles.card}>
                <Text style={styles.label}>Expense name</Text>
                <TextInput
                    style={styles.input}
                    value={name}
                    onChangeText={setName}
                    placeholder="e.g. Flight"
                    placeholderTextColor="#897A9B"
                />

                <Text style={styles.label}>Estimated cost</Text>
                <View style={styles.amountField}>
                    <Text style={styles.currency}>$</Text>
                    <TextInput
                        style={styles.amountInput}
                        accessibilityLabel="Estimated cost"
                        value={cost}
                        onChangeText={setCost}
                        keyboardType="decimal-pad"
                        placeholder="0.00"
                        placeholderTextColor="#897A9B"
                    />
                </View>

                <Text style={styles.label}>Category</Text>
                <View style={styles.pickerBox}>
                    <Picker selectedValue={type} onValueChange={setType}>
                        <Picker.Item label="Transport" value="Transport" />
                        <Picker.Item label="Stay" value="Stay" />
                        <Picker.Item label="Food" value="Food" />
                        <Picker.Item label="Activities" value="Activities" />
                    </Picker>
                </View>

                <TouchableOpacity style={styles.saveButton} onPress={saveExpense}>
                    <Text style={styles.saveText}>Save Expense</Text>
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
    card: {
        backgroundColor: '#FFFFFF',
        borderColor: '#E7DFF0',
        borderWidth: 1,
        borderRadius: 18,
        padding: 18,
    },
    label: {
        color: '#2C1B41',
        fontSize: 15,
        fontWeight: '600',
        marginBottom: 8,
    },
    input: {
        backgroundColor: '#F7F4FC',
        borderColor: '#DCCDED',
        borderWidth: 1,
        borderRadius: 12,
        padding: 12,
        marginBottom: 16,
        color: '#2C1B41',
        fontSize: 16,
    },
    amountField: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F7F4FC',
        borderColor: '#DCCDED',
        borderWidth: 1,
        borderRadius: 12,
        paddingHorizontal: 12,
        marginBottom: 16,
    },
    currency: {
        color: '#57308A',
        fontSize: 18,
        fontWeight: 'bold',
        marginRight: 8,
    },
    amountInput: {
        flex: 1,
        minHeight: 48,
        color: '#2C1B41',
        fontSize: 16,
    },
    pickerBox: {
        backgroundColor: '#F7F4FC',
        borderColor: '#DCCDED',
        borderWidth: 1,
        borderRadius: 12,
        marginBottom: 18,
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

export default Add;