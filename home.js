import React, { useEffect, useState } from 'react';
import {
    View, Text, SectionList, TouchableOpacity, StyleSheet, Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { datasource } from './data';

const Home = ({ navigation, route }) => {
    const [savedBudget, setSavedBudget] = useState(null);
    const [savedExpenses, setSavedExpenses] = useState(JSON.stringify(datasource));
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadTrip = async () => {
            try {
                const budgetText = await AsyncStorage.getItem('tripBudget');
                const expensesText = await AsyncStorage.getItem('tripExpenses');

                if (budgetText !== null) {
                    setSavedBudget(Number(budgetText));
                }

                if (expensesText !== null) {
                    setSavedExpenses(expensesText);
                }
            } catch {
                Alert.alert('Could not load your trip', 'Please reopen the app and try again.');
            }

            setLoading(false);
        };

        loadTrip();
    }, []);

    const budget = route.params?.budget ?? savedBudget;
    const datastring = route.params?.datastring ?? savedExpenses;
    const mydata = JSON.parse(datastring);

    let totalExpenses = 0;

    for (const section of mydata) {
        for (const item of section.data) {
            totalExpenses += item.cost;
        }
    }

    let balanceText = 'Set a budget to see how much is left';
    let overBudget = false;

    if (budget !== null) {
        const balance = Number((budget - totalExpenses).toFixed(2));
        overBudget = balance < 0;

        if (overBudget) {
            balanceText = 'Over budget by $' + Math.abs(balance).toFixed(2);
        } else {
            balanceText = 'Budget left: $' + balance.toFixed(2);
        }
    }

    const showSummary = () => {
        const budgetText = budget === null
            ? 'No trip budget set'
            : 'Trip budget: $' + budget.toFixed(2);

        Alert.alert(
            'Trip Summary',
            `${budgetText}\nPlanned expenses: $${totalExpenses.toFixed(2)}\n${balanceText}`
        );
    };

    const clearBudget = () => {
        Alert.alert('Clear trip budget?', 'Your planned expenses will stay.', [
            { text: 'Cancel', style: 'cancel' },
            {
                text: 'Clear Budget',
                style: 'destructive',
                onPress: async () => {
                    try {
                        await AsyncStorage.removeItem('tripBudget');
                        setSavedBudget(null);
                        navigation.setParams({ budget: null });
                    } catch {
                        Alert.alert('Could not clear your budget', 'Please try again.');
                    }
                },
            },
        ]);
    };

    if (loading) {
        return (
            <View style={styles.container}>
                <Text>Loading your trip...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.budgetCard}>
                <Text style={styles.budgetLabel}>Trip budget</Text>
                <Text style={styles.budget}>
                    {budget === null ? 'No budget set' : '$' + budget.toFixed(2)}
                </Text>

                <View style={styles.budgetBreakdown}>
                    <Text style={styles.budgetLabel}>
                        Planned expenses: ${totalExpenses.toFixed(2)}
                    </Text>

                    <Text style={[
                        styles.balance,
                        { color: overBudget ? '#FFD0E0' : '#FFFFFF' },
                    ]}>
                        {balanceText}
                    </Text>
                </View>

                <TouchableOpacity
                    style={styles.budgetButton}
                    onPress={() => navigation.navigate('Budget', {
                        budget: budget,
                        datastring: datastring,
                    })}
                >
                    <Text style={styles.budgetButtonText}>
                        {budget === null ? 'Set Trip Budget' : 'Edit Trip Budget'}
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.budgetButton, styles.summaryButton]}
                    onPress={showSummary}
                >
                    <Text style={styles.budgetButtonText}>View Summary</Text>
                </TouchableOpacity>
                {budget !== null && (
                    <TouchableOpacity
                        style={[styles.budgetButton, styles.summaryButton]}
                        onPress={clearBudget}
                    >
                        <Text style={[styles.budgetButtonText, { color: '#FFD0E0' }]}>
                            Clear Budget
                        </Text>
                    </TouchableOpacity>
                )}
            </View>

            <View style={styles.listTop}>
                <Text style={styles.listTitle}>Planned expenses</Text>

                <TouchableOpacity
                    style={styles.addButton}
                    onPress={() => navigation.navigate('Add', {
                        budget: budget,
                        datastring: datastring,
                    })}
                >
                    <Text style={styles.addButtonText}>+ Add Expense</Text>
                </TouchableOpacity>
            </View>

            <SectionList
                sections={mydata}
                stickySectionHeadersEnabled={false}
                renderSectionHeader={({ section }) => (
                    <Text style={styles.header}>{section.title}</Text>
                )}
                renderItem={({ item, index, section }) => (
                    <TouchableOpacity
                        style={styles.row}
                        onPress={() => navigation.navigate('Edit', {
                            budget: budget,
                            datastring: datastring,
                            name: item.name,
                            cost: item.cost,
                            index: index,
                            type: section.title,
                        })}
                    >
                        <Text style={styles.expenseName}>{item.name}</Text>
                        <Text style={styles.expenseCost}>${item.cost.toFixed(2)}</Text>
                        <Text style={styles.chevron}>›</Text>
                    </TouchableOpacity>
                )}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 18,
        backgroundColor: '#F7F4FC',
    },
    budgetCard: {
        backgroundColor: '#3B225C',
        borderRadius: 22,
        padding: 22,
        marginBottom: 22,
    },
    budgetLabel: {
        color: '#E4D7F5',
        fontSize: 15,
        fontWeight: '600',
    },
    budget: {
        color: '#FFFFFF',
        fontSize: 34,
        fontWeight: 'bold',
        marginTop: 6,
        marginBottom: 16,
    },
    budgetBreakdown: {
        marginBottom: 16,
    },
    balance: {
        marginTop: 6,
        fontSize: 18,
        fontWeight: 'bold',
    },
    budgetButton: {
        alignSelf: 'flex-start',
        backgroundColor: '#583B79',
        borderRadius: 10,
        paddingVertical: 10,
        paddingHorizontal: 14,
    },
    budgetButtonText: {
        color: '#FFFFFF',
        fontWeight: '600',
    },
    summaryButton: {
        marginTop: 8,
    },
    listTop: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 6,
    },
    listTitle: {
        flex: 1,
        marginRight: 10,
        color: '#2C1B41',
        fontSize: 18,
        fontWeight: 'bold',
    },
    addButton: {
        backgroundColor: '#713DC4',
        borderRadius: 12,
        paddingVertical: 10,
        paddingHorizontal: 12,
    },
    addButtonText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
    },
    header: {
        backgroundColor: '#EDE3FA',
        color: '#4F3079',
        fontWeight: 'bold',
        borderRadius: 10,
        marginTop: 12,
        marginBottom: 6,
        paddingVertical: 9,
        paddingHorizontal: 12,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderColor: '#E7DFF0',
        borderWidth: 1,
        borderRadius: 12,
        padding: 14,
        marginBottom: 6,
    },
    expenseName: {
        flex: 1,
        marginRight: 10,
        color: '#2C1B41',
        fontSize: 15,
    },
    expenseCost: {
        color: '#57308A',
        fontSize: 15,
        fontWeight: 'bold',
    },
    chevron: {
        marginLeft: 10,
        color: '#7857A0',
        fontSize: 20,
    },
});

export default Home;