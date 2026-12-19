import React, { useMemo, useState } from 'react';
import { ScrollView, View, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useHub } from '../context/HubContext';
import { Screen, PageHeader, Card, PrimaryButton, EmptyState, Chip, useColors } from '../components/UI';
import { formatDate, money } from '../utils';
import { AppText as Text, AppTextInput as TextInput } from '../components/Typography';

const categories = ['All', 'Food', 'Travel', 'Study', 'Shopping', 'Other'];
const categoryIcon = { Food: 'fast-food-outline', Travel: 'bus-outline', Study: 'book-outline', Shopping: 'cart-outline', Other: 'ellipsis-horizontal-circle-outline' };
export default function ExpensesScreen({ navigation }) {
  const c = useColors();
  const { expenses, deleteExpense } = useHub();
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => expenses.filter(x => (category === 'All' || x.category === category) && `${x.title} ${x.category}`.toLowerCase().includes(query.toLowerCase())), [expenses, category, query]);
  const total = expenses.reduce((s,x) => s + Number(x.amount || 0), 0);
  const remove = id => Alert.alert('Delete expense?', 'Remove this expense record?', [{ text: 'Cancel', style: 'cancel' }, { text: 'Delete', style: 'destructive', onPress: () => deleteExpense(id) }]);
  return <Screen>
    <PageHeader title="Expenses" subtitle="Understand where your money goes." right={<TouchableOpacity onPress={() => navigation.navigate('ExpenseForm')}><Ionicons name="add-circle" size={32} color={c.primary} /></TouchableOpacity>} />
    <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 30 }}>
      <View style={{ backgroundColor: c.primary, padding: 20, borderRadius: 20, marginBottom: 16 }}>
        <Text style={{ color: c.onPrimary, opacity: 0.82, fontSize: 12, fontWeight: '700' }}>TOTAL RECORDED EXPENSES</Text>
        <Text style={{ color: c.onPrimary, fontSize: 30, fontWeight: '800', marginTop: 7, fontVariant: ['tabular-nums'] }}>{money(total)}</Text>
        <Text style={{ color: c.onPrimary, opacity: 0.86, fontSize: 12, marginTop: 4 }}>{expenses.length} transactions recorded</Text>
      </View>
      <View style={{ backgroundColor: c.card, borderColor: c.border, borderWidth: 1, borderRadius: 13, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, marginBottom: 13 }}>
        <Ionicons name="search" color={c.muted} size={18} /><TextInput value={query} onChangeText={setQuery} placeholder="Search expenses..." placeholderTextColor={c.muted} style={{ flex: 1, color: c.text, padding: 12 }} />
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 14 }}>{categories.map(x => <Chip key={x} label={x} active={category === x} onPress={() => setCategory(x)} />)}</ScrollView>
      <Text style={{ color: c.text, fontSize: 17, fontWeight: '900', marginBottom: 10 }}>Transactions</Text>
      {filtered.length ? filtered.map(item => <Card key={item.id} style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 9 }}>
        <View style={{ width: 42, height: 42, borderRadius: 13, backgroundColor: c.secondarySoft, alignItems: 'center', justifyContent: 'center', marginRight: 12 }}><Ionicons name={categoryIcon[item.category] || categoryIcon.Other} size={19} color={c.secondary} /></View>
        <View style={{ flex: 1 }}>
          <Text style={{ color: c.text, fontWeight: '900', fontSize: 13 }}>{item.title}</Text>
          <Text style={{ color: c.muted, fontSize: 11, marginTop: 4 }}>{item.category} · {formatDate(item.date)}</Text>
        </View>
        <View style={{ alignItems: 'flex-end' }}><Text style={{ color: c.text, fontWeight: '800', fontVariant: ['tabular-nums'] }}>{money(item.amount)}</Text><TouchableOpacity onPress={() => remove(item.id)}><Text style={{ color: c.red, fontSize: 10, marginTop: 5 }}>Delete</Text></TouchableOpacity></View>
      </Card>) : <EmptyState icon="wallet-outline" title="No expenses found" subtitle="Add a transaction to start tracking your spending." />}
      <PrimaryButton title="Add expense" onPress={() => navigation.navigate('ExpenseForm')} />
    </ScrollView>
  </Screen>;
}
