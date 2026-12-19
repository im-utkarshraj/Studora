import React, { useState } from 'react';
import { ScrollView, View, TouchableOpacity, Alert } from 'react-native';
import { useHub } from '../context/HubContext';
import { Screen, Field, PrimaryButton, Chip, useColors } from '../components/UI';
import { todayString } from '../utils';
import { AppText as Text } from '../components/Typography';

export default function AssignmentFormScreen({ navigation, route }) {
  const c = useColors();
  const { addAssignment, scheduleReminder } = useHub();
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [dueDate, setDueDate] = useState(todayString());
  const [priority, setPriority] = useState('Medium');
  const [description, setDescription] = useState('');
  const [hardCopy, setHardCopy] = useState(false);
  const [softCopy, setSoftCopy] = useState(false);
  const save = async () => {
    if (!title.trim() || !subject.trim() || !dueDate.match(/^\d{4}-\d{2}-\d{2}$/)) {
      Alert.alert('Check details', 'Please enter title, subject and date in YYYY-MM-DD format.'); return;
    }
    addAssignment({ title: title.trim(), subject: subject.trim(), dueDate, priority, description: description.trim(), hardCopy, softCopy, completed: false });
    const scheduled = await scheduleReminder(title.trim(), dueDate);
    Alert.alert('Saved', scheduled ? 'Assignment saved and reminder scheduled.' : 'Assignment saved successfully.');
    navigation.goBack();
  };
  return <Screen>
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ padding: 20, paddingBottom: 35 }}>
      <Text style={{ color: c.muted, fontSize: 13, marginBottom: 18 }}>Add the details of your upcoming submission.</Text>
      <Field label="Assignment title *" value={title} onChangeText={setTitle} placeholder="e.g. React Native project" />
      <Field label="Subject *" value={subject} onChangeText={setSubject} placeholder="e.g. Mobile Application Development" />
      <Field label="Due date * (YYYY-MM-DD)" value={dueDate} onChangeText={setDueDate} placeholder="2026-12-20" />
      <Text style={{ color: c.text, fontWeight: '800', marginBottom: 9 }}>Priority</Text>
      <View style={{ flexDirection: 'row', marginBottom: 18 }}>{['Low', 'Medium', 'High'].map(x => <Chip key={x} label={x} active={priority === x} onPress={() => setPriority(x)} />)}</View>
      <Field label="Description" value={description} onChangeText={setDescription} placeholder="Add instructions or extra details..." multiline />
      <Text style={{ color: c.text, fontWeight: '800', marginBottom: 10 }}>Submission checklist</Text>
      <View style={{ flexDirection: 'row', gap: 9, marginBottom: 22 }}>
        <Chip label={hardCopy ? '✓ Hard copy' : 'Hard copy'} active={hardCopy} onPress={() => setHardCopy(!hardCopy)} />
        <Chip label={softCopy ? '✓ Soft copy' : 'Soft copy'} active={softCopy} onPress={() => setSoftCopy(!softCopy)} />
      </View>
      <PrimaryButton title="Save assignment" icon="checkmark" onPress={save} />
    </ScrollView>
  </Screen>;
}
