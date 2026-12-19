import React from 'react';
import { Animated, Easing, ScrollView, View, TouchableOpacity, Alert, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useHub } from '../context/HubContext';
import { Screen, PageHeader, Card, useColors } from '../components/UI';
import { AppText as Text } from '../components/Typography';

function ThemeSwitch({ value, onValueChange, colors }) {
  const progress = React.useRef(new Animated.Value(value ? 1 : 0)).current;
  React.useEffect(() => {
    Animated.timing(progress, {
      toValue: value ? 1 : 0,
      duration: 150,
      easing: Easing.linear,
      useNativeDriver: true
    }).start();
  }, [progress, value]);
  const translateX = progress.interpolate({ inputRange: [0, 1], outputRange: [3, 25] });
  return (
    <Pressable
      onPress={onValueChange}
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      accessibilityLabel="Dark appearance"
      style={{ width: 52, height: 30, borderRadius: 16, backgroundColor: value ? colors.primary : colors.border, justifyContent: 'center' }}
    >
      <Animated.View style={{
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: colors.card,
        transform: [{ translateX }]
      }} />
    </Pressable>
  );
}

function SettingRow({ icon, title, subtitle, right, onPress }) {
  const c = useColors();
  return <TouchableOpacity onPress={onPress} activeOpacity={onPress ? 0.7 : 1} style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 14 }}>
    <View style={{ width: 40, height: 40, borderRadius: 13, backgroundColor: c.primarySoft, alignItems: 'center', justifyContent: 'center', marginRight: 12 }}><Ionicons name={icon} color={c.secondary} size={19} /></View>
    <View style={{ flex: 1 }}><Text style={{ color: c.text, fontWeight: '800', fontSize: 13 }}>{title}</Text>{!!subtitle && <Text style={{ color: c.muted, fontSize: 11, marginTop: 3 }}>{subtitle}</Text>}</View>
    {right || <Ionicons name="chevron-forward" color={c.muted} size={18} />}
  </TouchableOpacity>;
}
export default function SettingsScreen() {
  const c = useColors();
  const { theme, toggleTheme, resetDemo, assignments, expenses, notes } = useHub();
  return <Screen><PageHeader title="Settings" subtitle="Make Studora work for you." />
    <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 30 }}>
      <Card>
        <Text style={{ color: c.muted, fontSize: 11, fontWeight: '800', marginBottom: 4 }}>PREFERENCES</Text>
        <SettingRow
          icon="moon-outline"
          title="Dark appearance"
          subtitle="Switch between light and dark theme"
          right={
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <Text style={{ color: c.primary, fontWeight: '700', fontSize: 12 }}>
                {theme === 'dark' ? 'Dark' : 'Light'}
              </Text>
              <ThemeSwitch value={theme === 'dark'} onValueChange={toggleTheme} colors={c} />
            </View>
          }
        />
      </Card>
      <Card>
        <Text style={{ color: c.muted, fontSize: 11, fontWeight: '800', marginBottom: 4 }}>YOUR DATA</Text>
        <SettingRow icon="cloud-offline-outline" title="Offline-first storage" subtitle="Your data is saved on this device" right={<Ionicons name="checkmark-circle" color={c.green} size={20} />} />
        <View style={{ height: 1, backgroundColor: c.border }} />
        <SettingRow icon="stats-chart-outline" title="Stored records" subtitle={`${assignments.length} assignments · ${expenses.length} expenses · ${notes.length} notes`} right={<Ionicons name="chevron-forward" color={c.muted} size={18} />} />
        <View style={{ height: 1, backgroundColor: c.border }} />
        <SettingRow icon="refresh-outline" title="Restore sample data" subtitle="Reload the starter demo records" onPress={() => Alert.alert('Restore sample data?', 'This will replace your current records with sample data.', [{ text: 'Cancel', style: 'cancel' }, { text: 'Restore', onPress: resetDemo }])} />
      </Card>
      <Card style={{ alignItems: 'center', paddingVertical: 22 }}>
        <View style={{ width: 54, height: 54, borderRadius: 18, backgroundColor: c.primary, alignItems: 'center', justifyContent: 'center' }}><Ionicons name="school" color={c.onPrimary} size={27} /></View>
        <Text style={{ color: c.text, fontSize: 17, fontWeight: '900', marginTop: 12 }}>Studora</Text>
        <Text style={{ color: c.muted, fontSize: 11, marginTop: 4 }}>Student Command Center · Version 1.0.0</Text>
        <Text style={{ color: c.muted, fontSize: 10, marginTop: 12, textAlign: 'center' }}>Built with React Native and Expo.</Text>
      </Card>
    </ScrollView>
  </Screen>;
}
