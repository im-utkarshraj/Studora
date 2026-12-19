import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';

const HubContext = createContext(null);
const STORAGE_KEY = '@student_hub_v1';

const initialData = {
  assignments: [
    { id: 'a1', title: 'React Native UI Assignment', subject: 'Mobile Application Development', dueDate: '2026-12-18', priority: 'High', description: 'Create a responsive mobile app interface.', hardCopy: false, softCopy: false, completed: false, createdAt: Date.now() },
    { id: 'a2', title: 'Cloud Computing Report', subject: 'Cloud Computing', dueDate: '2026-12-22', priority: 'Medium', description: 'Prepare the report and submit the PDF.', hardCopy: true, softCopy: false, completed: false, createdAt: Date.now() }
  ],
  expenses: [
    { id: 'e1', title: 'Lunch', amount: 80, category: 'Food', date: '2026-12-14', note: 'College canteen' },
    { id: 'e2', title: 'Auto fare', amount: 50, category: 'Travel', date: '2026-12-13', note: '' }
  ],
  notes: [
    { id: 'n1', title: 'React Native Hooks', subject: 'Mobile App Development', body: 'useState manages component state. useEffect handles side effects and lifecycle-related work.', pinned: true, updatedAt: Date.now() },
    { id: 'n2', title: 'Cloud key terms', subject: 'Cloud Computing', body: 'IaaS, PaaS and SaaS are the three main cloud service models.', pinned: false, updatedAt: Date.now() }
  ],
  theme: 'light',
  currency: '₹'
};

export function HubProvider({ children }) {
  const [data, setData] = useState(initialData);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);
        if (saved) setData({ ...initialData, ...JSON.parse(saved) });
      } catch (e) {
        console.warn('Could not load saved Studora data', e);
      } finally {
        setReady(true);
      }
    })();
  }, []);

  useEffect(() => {
    if (ready) AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data)).catch(e => console.warn(e));
  }, [data, ready]);

  const update = (key, value) => setData(prev => ({ ...prev, [key]: value }));
  const addAssignment = item => update('assignments', [{ ...item, id: Date.now().toString(), createdAt: Date.now() }, ...data.assignments]);
  const editAssignment = item => update('assignments', data.assignments.map(x => x.id === item.id ? item : x));
  const deleteAssignment = id => update('assignments', data.assignments.filter(x => x.id !== id));
  const addExpense = item => update('expenses', [{ ...item, id: Date.now().toString() }, ...data.expenses]);
  const deleteExpense = id => update('expenses', data.expenses.filter(x => x.id !== id));
  const addNote = item => update('notes', [{ ...item, id: Date.now().toString(), updatedAt: Date.now() }, ...data.notes]);
  const editNote = item => update('notes', data.notes.map(x => x.id === item.id ? { ...item, updatedAt: Date.now() } : x));
  const deleteNote = id => update('notes', data.notes.filter(x => x.id !== id));
  const toggleTheme = () => update('theme', data.theme === 'dark' ? 'light' : 'dark');
  const toggleComplete = id => update('assignments', data.assignments.map(x => x.id === id ? { ...x, completed: !x.completed } : x));

  const scheduleReminder = async (title, dateString) => {
    try {
      const permission = await Notifications.requestPermissionsAsync();
      if (permission.status !== 'granted') return false;
      const date = new Date(`${dateString}T09:00:00`);
      if (date.getTime() <= Date.now()) return false;
      await Notifications.scheduleNotificationAsync({
        content: { title: 'Studora reminder', body: `${title} is due today.` },
        trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date }
      });
      return true;
    } catch (e) {
      console.warn('Notification scheduling failed', e);
      return false;
    }
  };

  const value = useMemo(() => ({
    ...data, ready, addAssignment, editAssignment, deleteAssignment,
    addExpense, deleteExpense, addNote, editNote, deleteNote,
    toggleTheme, toggleComplete, scheduleReminder,
    resetDemo: () => setData(initialData)
  }), [data, ready]);

  return <HubContext.Provider value={value}>{children}</HubContext.Provider>;
}

export const useHub = () => useContext(HubContext);
