import React, { useState } from 'react';
import { ScrollView, View, Alert } from 'react-native';
import { useHub } from '../context/HubContext';
import { Screen, Field, PrimaryButton, Chip, useColors } from '../components/UI';
import { todayString } from '../utils';
import { AppText as Text } from '../components/Typography';

export default function ExpenseFormScreen({ navigation }) {
  const c = useColors();
  const { addExpense } = useHub();
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Food');
  const [date, setDate] = useState(todayString());
  const [note, setNote] = useState('');
  const save = () => {
    if (!title.trim() || !amount || Number(amount) <= 0 || !date.match(/^\d{4}-\d{2}-\d{2}$/)) {
      Alert.alert('Invalid details', 'Enter a title, valid amount and date (YYYY-MM-DD).'); return;
    }
    addExpense({ title: title.trim(), amount: Number(amount), category, date, note: note.trim() });
    navigation.goBack();
  };
  return <Screen><ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 20 }}>
    <Text style={{ color: c.muted, fontSize: 13, marginBottom: 18 }}>Record a purchase or daily expense.</Text>
    <Field label="Expense name *" value={title} onChangeText={setTitle} placeholder="e.g. Lunch" />
    <Field label="Amount (₹) *" value={amount} onChangeText={setAmount} placeholder="e.g. 120" keyboardType="decimal-pad" />
    <Text style={{ color: c.text, fontWeight: '800', marginBottom: 9 }}>Category</Text>
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginBottom: 17 }}>{['Food', 'Travel', 'Study', 'Shopping', 'Other'].map(x => <Chip key={x} label={x} active={category === x} onPress={() => setCategory(x)} />)}</View>
    <Field label="Date (YYYY-MM-DD)" value={date} onChangeText={setDate} placeholder="2026-12-14" />
    <Field label="Note (optional)" value={note} onChangeText={setNote} placeholder="Add a short note..." multiline />
    <PrimaryButton title="Save expense" icon="checkmark" onPress={save} />
  </ScrollView></Screen>;
}
