import React from 'react';
import { ScrollView, View, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useHub } from '../context/HubContext';
import { Screen, PageHeader, Card, useColors } from '../components/UI';
import { AppText as Text } from '../components/Typography';
import { formatDate, money, todayString } from '../utils';

function Stat({ icon, label, value, tint }) {
  const c = useColors();
  return <View style={{ flex: 1, backgroundColor: c.card, borderColor: c.border, borderWidth: 1, padding: 14, borderRadius: 16, minHeight: 105 }}>
    <View style={{ width: 34, height: 34, borderRadius: 11, backgroundColor: tint, alignItems: 'center', justifyContent: 'center' }}><Ionicons name={icon} size={18} color={c.primary} /></View>
    <Text style={{ color: c.muted, fontSize: 11, marginTop: 10, fontWeight: '700' }}>{label}</Text>
    <Text style={{ color: c.text, fontSize: 21, fontWeight: '800', marginTop: 2, fontVariant: ['tabular-nums'] }}>{value}</Text>
  </View>;
}

export default function DashboardScreen({ navigation }) {
  const c = useColors();
  const { assignments, expenses, notes } = useHub();
  const pending = assignments.filter(x => !x.completed);
  const dueSoon = [...pending].sort((a,b) => a.dueDate.localeCompare(b.dueDate)).slice(0,3);
  const total = expenses.reduce((sum, x) => sum + Number(x.amount || 0), 0);
  const recentNotes = [...notes].sort((a,b) => b.updatedAt - a.updatedAt).slice(0,2);
  const firstName = 'Student';
  return <Screen>
    <ScrollView contentContainerStyle={{ paddingBottom: 28 }} showsVerticalScrollIndicator={false}>
      <PageHeader title={`Hello, ${firstName} 👋`} subtitle="Your day, organised in one place."
        right={<TouchableOpacity onPress={() => navigation.navigate('Settings')} style={{ width: 42, height: 42, borderRadius: 15, backgroundColor: c.card, borderWidth: 1, borderColor: c.border, alignItems: 'center', justifyContent: 'center' }}><Ionicons name="person-outline" size={20} color={c.text} /></TouchableOpacity>} />
      <View style={{ marginHorizontal: 20, backgroundColor: c.primary, borderRadius: 22, padding: 20, marginBottom: 16 }}>
        <Text style={{ color: c.onPrimary, opacity: 0.82, fontSize: 12, fontWeight: '700' }}>STUDENT COMMAND CENTER</Text>
        <Text style={{ color: c.onPrimary, fontSize: 23, fontWeight: '800', marginTop: 8 }}>Stay focused.{'\n'}Get things done.</Text>
        <Text style={{ color: c.onPrimary, opacity: 0.86, fontSize: 12, marginTop: 8 }}>{pending.length} pending assignments · {notes.length} saved notes</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Deadlines')} style={{ alignSelf: 'flex-start', marginTop: 16, backgroundColor: '#FFFFFF', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 11 }}>
          <Text style={{ color: c.primary, fontWeight: '800', fontSize: 12 }}>View deadlines  →</Text>
        </TouchableOpacity>
      </View>
      <View style={{ flexDirection: 'row', gap: 10, marginHorizontal: 20, marginBottom: 20 }}>
        <Stat icon="calendar-outline" label="PENDING TASKS" value={pending.length} tint={c.primarySoft} />
        <Stat icon="wallet-outline" label="TOTAL EXPENSES" value={money(total)} tint={c.secondarySoft} />
        <Stat icon="document-text-outline" label="MY NOTES" value={notes.length} tint={c.primarySoft} />
      </View>
      <View style={{ marginHorizontal: 20 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <Text style={{ color: c.text, fontSize: 17, fontWeight: '900' }}>Upcoming deadlines</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Deadlines')}><Text style={{ color: c.primary, fontWeight: '800', fontSize: 12 }}>See all</Text></TouchableOpacity>
        </View>
        {dueSoon.length ? dueSoon.map(item => <TouchableOpacity key={item.id} onPress={() => navigation.navigate('AssignmentDetails', { id: item.id })}>
          <Card style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 9 }}>
            <View style={{ width: 42, height: 42, borderRadius: 13, backgroundColor: c.primarySoft, alignItems: 'center', justifyContent: 'center', marginRight: 12 }}><Ionicons name="book-outline" color={c.primary} size={19} /></View>
            <View style={{ flex: 1 }}>
              <Text numberOfLines={1} style={{ color: c.text, fontWeight: '800', fontSize: 13 }}>{item.title}</Text>
              <Text style={{ color: c.muted, fontSize: 11, marginTop: 4 }}>{item.subject} · {formatDate(item.dueDate)}</Text>
            </View>
            <Ionicons name="chevron-forward" color={c.muted} size={18} />
          </Card>
        </TouchableOpacity>) : <Card><Text style={{ color: c.muted }}>All caught up! No pending deadlines.</Text></Card>}
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 10, marginBottom: 10 }}>
          <Text style={{ color: c.text, fontSize: 17, fontWeight: '900' }}>Recent notes</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Notes')}><Text style={{ color: c.primary, fontWeight: '800', fontSize: 12 }}>See all</Text></TouchableOpacity>
        </View>
        {recentNotes.length ? recentNotes.map(note => <TouchableOpacity key={note.id} onPress={() => navigation.navigate('Notes')}>
          <Card style={{ marginBottom: 9 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Ionicons name={note.pinned ? 'bookmark' : 'document-text-outline'} color={c.secondary} size={17} />
              <Text style={{ color: c.text, fontWeight: '800', marginLeft: 8, flex: 1 }}>{note.title}</Text>
              <Text style={{ color: c.muted, fontSize: 10 }}>{note.subject}</Text>
            </View>
            <Text numberOfLines={2} style={{ color: c.muted, fontSize: 12, marginTop: 8 }}>{note.body}</Text>
          </Card>
        </TouchableOpacity>) : <Card><Text style={{ color: c.muted }}>Your saved notes will appear here.</Text></Card>}
      </View>
    </ScrollView>
  </Screen>;
}
