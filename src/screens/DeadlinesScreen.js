import React, { useMemo, useState } from 'react';
import { ScrollView, View, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useHub } from '../context/HubContext';
import { Screen, PageHeader, Card, PrimaryButton, EmptyState, Chip, useColors } from '../components/UI';
import { formatDate } from '../utils';
import { AppText as Text, AppTextInput as TextInput } from '../components/Typography';

export default function DeadlinesScreen({ navigation }) {
  const c = useColors();
  const { assignments, toggleComplete, deleteAssignment, theme } = useHub();
  const [filter, setFilter] = useState('All');
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => assignments.filter(x => {
    const matches = `${x.title} ${x.subject}`.toLowerCase().includes(query.toLowerCase());
    return matches && (filter === 'All' || (filter === 'Pending' ? !x.completed : x.completed));
  }).sort((a,b) => a.dueDate.localeCompare(b.dueDate)), [assignments, filter, query]);
  const confirmDelete = id => Alert.alert('Delete assignment?', 'This action cannot be undone.', [{ text: 'Cancel', style: 'cancel' }, { text: 'Delete', style: 'destructive', onPress: () => deleteAssignment(id) }]);
  return <Screen>
    <PageHeader title="Deadlines" subtitle="Keep every submission on track." right={<TouchableOpacity onPress={() => navigation.navigate('AssignmentForm')}><Ionicons name="add-circle" size={32} color={c.primary} /></TouchableOpacity>} />
    <View style={{ paddingHorizontal: 20 }}>
      <View style={{ backgroundColor: c.card, borderColor: c.border, borderWidth: 1, borderRadius: 13, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, marginBottom: 13 }}>
        <Ionicons name="search" color={c.muted} size={18} />
        <TextInput value={query} onChangeText={setQuery} placeholder="Search assignments..." placeholderTextColor={c.muted} style={{ flex: 1, color: c.text, padding: 12 }} />
      </View>
      <View style={{ flexDirection: 'row', marginBottom: 8 }}>
        {['All', 'Pending', 'Completed'].map(x => <Chip key={x} label={x} active={filter === x} onPress={() => setFilter(x)} />)}
      </View>
    </View>
    <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 30 }}>
      {filtered.length ? filtered.map(item => <TouchableOpacity key={item.id} onPress={() => navigation.navigate('AssignmentDetails', { id: item.id })}>
        <Card style={{ marginBottom: 10 }}>
          <View style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
            <TouchableOpacity onPress={() => toggleComplete(item.id)} style={{ paddingRight: 11, paddingTop: 2 }}><Ionicons name={item.completed ? 'checkmark-circle' : 'ellipse-outline'} size={23} color={item.completed ? c.green : c.muted} /></TouchableOpacity>
            <View style={{ flex: 1 }}>
              <Text style={{ color: c.text, fontSize: 14, fontWeight: '900', textDecorationLine: item.completed ? 'line-through' : 'none' }}>{item.title}</Text>
              <Text style={{ color: c.muted, fontSize: 11, marginTop: 4 }}>{item.subject}</Text>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginTop: 12, gap: 7 }}>
                <Ionicons name="calendar-outline" color={c.muted} size={14} />
                <Text style={{ color: c.muted, fontSize: 11 }}>{formatDate(item.dueDate)}</Text>
                <View style={{ backgroundColor: item.priority === 'High' ? c.redSoft : item.priority === 'Medium' ? c.secondarySoft : c.greenSoft, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 20 }}>
                  <Text style={{ color: item.priority === 'High' ? c.red : item.priority === 'Medium' ? (theme === 'dark' ? c.secondary : '#8A6500') : c.green, fontSize: 10, fontWeight: '800' }}>{item.priority}</Text>
                </View>
              </View>
            </View>
            <TouchableOpacity onPress={() => confirmDelete(item.id)}><Ionicons name="trash-outline" size={18} color={c.muted} /></TouchableOpacity>
          </View>
        </Card>
      </TouchableOpacity>) : <EmptyState icon="calendar-outline" title="No assignments found" subtitle="Add an assignment or change your search/filter." />}
      <PrimaryButton title="Add new assignment" onPress={() => navigation.navigate('AssignmentForm')} />
    </ScrollView>
  </Screen>;
}
