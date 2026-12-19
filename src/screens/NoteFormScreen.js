import React, { useState } from 'react';
import { ScrollView, View, Alert } from 'react-native';
import { useHub } from '../context/HubContext';
import { Screen, Field, PrimaryButton, Chip, useColors } from '../components/UI';
import { AppText as Text } from '../components/Typography';

export default function NoteFormScreen({ navigation, route }) {
  const c = useColors();
  const { notes, addNote, editNote } = useHub();
  const existing = notes.find(x => x.id === route.params?.id);
  const [title, setTitle] = useState(existing?.title || '');
  const [subject, setSubject] = useState(existing?.subject || '');
  const [body, setBody] = useState(existing?.body || '');
  const [pinned, setPinned] = useState(existing?.pinned || false);
  const save = () => {
    if (!title.trim() || !subject.trim() || !body.trim()) { Alert.alert('Missing details', 'Please fill title, subject and note content.'); return; }
    const item = { ...(existing || {}), title: title.trim(), subject: subject.trim(), body: body.trim(), pinned };
    existing ? editNote(item) : addNote(item);
    navigation.goBack();
  };
  return <Screen><ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 20 }}>
    <Text style={{ color: c.muted, fontSize: 13, marginBottom: 18 }}>{existing ? 'Update your saved note.' : 'Write down something important.'}</Text>
    <Field label="Note title *" value={title} onChangeText={setTitle} placeholder="e.g. Important exam points" />
    <Field label="Subject / Category *" value={subject} onChangeText={setSubject} placeholder="e.g. Artificial Intelligence" />
    <Field label="Note content *" value={body} onChangeText={setBody} placeholder="Start writing your note..." multiline style={{ minHeight: 180 }} />
    <View style={{ flexDirection: 'row', marginBottom: 20 }}><Chip label={pinned ? '★ Pinned note' : 'Pin this note'} active={pinned} onPress={() => setPinned(!pinned)} /></View>
    <PrimaryButton title={existing ? 'Update note' : 'Save note'} icon="checkmark" onPress={save} />
  </ScrollView></Screen>;
}
