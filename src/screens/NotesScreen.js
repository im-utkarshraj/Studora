import React, { useMemo, useState } from 'react';
import { ScrollView, View, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useHub } from '../context/HubContext';
import { Screen, PageHeader, Card, PrimaryButton, EmptyState, useColors } from '../components/UI';
import { AppText as Text, AppTextInput as TextInput } from '../components/Typography';

export default function NotesScreen({ navigation }) {
  const c = useColors();
  const { notes, deleteNote, editNote } = useHub();
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => [...notes].filter(x => `${x.title} ${x.subject} ${x.body}`.toLowerCase().includes(query.toLowerCase())).sort((a,b) => Number(b.pinned)-Number(a.pinned) || b.updatedAt-a.updatedAt), [notes, query]);
  const remove = id => Alert.alert('Delete note?', 'This note will be permanently removed.', [{ text: 'Cancel', style: 'cancel' }, { text: 'Delete', style: 'destructive', onPress: () => deleteNote(id) }]);
  return <Screen>
    <PageHeader title="My Notes" subtitle="Your ideas and study material." right={<TouchableOpacity onPress={() => navigation.navigate('NoteForm')}><Ionicons name="add-circle" size={32} color={c.primary} /></TouchableOpacity>} />
    <View style={{ paddingHorizontal: 20 }}>
      <View style={{ backgroundColor: c.card, borderColor: c.border, borderWidth: 1, borderRadius: 13, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, marginBottom: 14 }}>
        <Ionicons name="search" color={c.muted} size={18} /><TextInput value={query} onChangeText={setQuery} placeholder="Search notes..." placeholderTextColor={c.muted} style={{ flex: 1, color: c.text, padding: 12 }} />
      </View>
    </View>
    <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 30 }}>
      {filtered.length ? <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' }}>{filtered.map(note => <Card key={note.id} style={{ width: '48.3%', minHeight: 178, marginBottom: 12 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View style={{ width: 32, height: 32, borderRadius: 10, backgroundColor: c.secondarySoft, alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name="document-text" color={c.primary} size={18} />
          </View>
          <TouchableOpacity onPress={() => editNote({ ...note, pinned: !note.pinned })}><Ionicons name={note.pinned ? 'bookmark' : 'bookmark-outline'} color={note.pinned ? c.orange : c.muted} size={18} /></TouchableOpacity>
        </View>
        <Text numberOfLines={2} style={{ color: c.text, fontWeight: '900', fontSize: 13, marginTop: 12 }}>{note.title}</Text>
        <Text numberOfLines={1} style={{ color: c.primary, fontSize: 10, fontWeight: '800', marginTop: 5 }}>{note.subject}</Text>
        <Text numberOfLines={3} style={{ color: c.muted, fontSize: 11, lineHeight: 16, marginTop: 9, flex: 1 }}>{note.body}</Text>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 }}>
          <TouchableOpacity onPress={() => navigation.navigate('NoteForm', { id: note.id })}><Text style={{ color: c.primary, fontWeight: '800', fontSize: 11 }}>Edit</Text></TouchableOpacity>
          <TouchableOpacity onPress={() => remove(note.id)}><Text style={{ color: c.red, fontWeight: '800', fontSize: 11 }}>Delete</Text></TouchableOpacity>
        </View>
      </Card>)}</View> : <EmptyState icon="document-text-outline" title="No notes found" subtitle="Create notes for subjects, ideas and reminders." />}
      <PrimaryButton title="Create a note" onPress={() => navigation.navigate('NoteForm')} />
    </ScrollView>
  </Screen>;
}
