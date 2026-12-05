import React, { useState } from 'react';
import {
    View, Text, TextInput, Alert, StyleSheet, TouchableOpacity,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Edit = ({ navigation, route }) => {
    const [name, setName] = useState(route.params.name);
    const [cost, setCost] = useState(route.params.cost.toString());
    const [type, setType] = useState(route.params.type);

    const index = route.params.index;

    const getSectionIndex = (category) => {
        if (category === 'Stay') return 1;
        if (category === 'Food') return 2;
        if (category === 'Activities') return 3;
        return 0;
    };

    const oldSection = getSectionIndex(route.params.type);

    const saveList = async (mydata) => {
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

    const saveExpense = () => {
        const cleanName = name.trim();
        const amount = Number(cost.trim());

        if (cleanName === '' || !Number.isFinite(amount) || amount <= 0) {
            Alert.alert('Check your expense', 'Enter a name and a cost greater than 0.');
            return;
        }

        const mydata = JSON.parse(route.params.datastring);
        const newSection = getSectionIndex(type);

        const item = {
            key: mydata[oldSection].data[index].key,
            name: cleanName[0].toUpperCase() + cleanName.slice(1),
            cost: amount,
        };

        if (oldSection === newSection) {
            mydata[oldSection].data[index] = item;
        } else {
            mydata[oldSection].data.splice(index, 1);
            mydata[newSection].data.push(item);
        }

        saveList(mydata);
    };

    const deleteExpense = () => {
        Alert.alert('Delete expense?', 'Are you sure you want to delete this expense?', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Delete',
                onPress: () => {
                    const mydata = JSON.parse(route.params.datastring);
                    mydata[oldSection].data.splice(index, 1);
                    saveList(mydata);
                },
            },
        ]);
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
                    <Text style={styles.saveText}>Save Changes</Text>
                </TouchableOpacity>

                <TouchableOpacity style={styles.deleteButton} onPress={deleteExpense}>
                    <Text style={styles.deleteText}>Delete Expense</Text>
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

    deleteButton: {
        marginTop: 10,
        paddingVertical: 13,
        alignItems: 'center',
        backgroundColor: '#FFF0F4',
        borderColor: '#EBC5D1',
        borderWidth: 1,
        borderRadius: 12,
    },
    deleteText: {
        color: '#9A3052',
        fontSize: 15,
        fontWeight: 'bold',
    },
});

export default Edit;