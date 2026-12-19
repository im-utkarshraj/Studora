import React from 'react';
import { ScrollView, View, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useHub } from '../context/HubContext';
import { Screen, Card, PrimaryButton, useColors } from '../components/UI';
import { AppText as Text } from '../components/Typography';
import { formatDate } from '../utils';

export default function AssignmentDetailsScreen({ route, navigation }) {
  const c = useColors();
  const { assignments, toggleComplete, deleteAssignment } = useHub();
  const item = assignments.find(x => x.id === route.params?.id);
  if (!item) return <Screen><View style={{ padding: 24 }}><Text style={{ color: c.text }}>Assignment not found.</Text></View></Screen>;
  const remove = () => Alert.alert('Delete assignment?', 'This action cannot be undone.', [{ text: 'Cancel', style: 'cancel' }, { text: 'Delete', style: 'destructive', onPress: () => { deleteAssignment(item.id); navigation.goBack(); } }]);
  return <Screen><ScrollView contentContainerStyle={{ padding: 20 }}>
    <Card>
      <Text style={{ color: c.primary, fontWeight: '800', fontSize: 11 }}>{item.subject}</Text>
      <Text style={{ color: c.text, fontSize: 23, fontWeight: '900', marginTop: 8 }}>{item.title}</Text>
      <Text style={{ color: c.muted, marginTop: 14 }}>Due date: {formatDate(item.dueDate)}</Text>
      <Text style={{ color: c.muted, marginTop: 7 }}>Priority: {item.priority}</Text>
      <Text style={{ color: c.text, fontWeight: '800', marginTop: 20 }}>Description</Text>
      <Text style={{ color: c.muted, lineHeight: 21, marginTop: 7 }}>{item.description || 'No description added.'}</Text>
    </Card>
    <Card>
      <Text style={{ color: c.text, fontWeight: '900', marginBottom: 12 }}>Submission checklist</Text>
      {[['Hard copy', item.hardCopy], ['Soft copy', item.softCopy]].map(([label, done]) => <View key={label} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 7 }}><Ionicons name={done ? 'checkmark-circle' : 'ellipse-outline'} color={done ? c.green : c.muted} size={20} /><Text style={{ color: c.text, marginLeft: 9 }}>{label} {done ? 'ready' : 'pending'}</Text></View>)}
    </Card>
    <PrimaryButton title={item.completed ? 'Mark as pending' : 'Mark as completed'} icon="checkmark-done" onPress={() => { toggleComplete(item.id); navigation.goBack(); }} />
    <TouchableOpacity onPress={remove} style={{ padding: 17, alignItems: 'center' }}><Text style={{ color: c.red, fontWeight: '800' }}>Delete assignment</Text></TouchableOpacity>
  </ScrollView></Screen>;
}
