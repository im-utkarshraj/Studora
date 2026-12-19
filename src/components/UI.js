import React from 'react';
import { Animated, View, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRoute } from '@react-navigation/native';
import { useHub } from '../context/HubContext';
import { lightColors, darkColors, tabColors } from '../theme';
import { AppText as Text, AppTextInput as TextInput } from './Typography';

export function useColors() {
  const { theme } = useHub();
  const route = useRoute();
  const base = theme === 'dark' ? darkColors : lightColors;
  const tab = tabColors[route?.name];
  if (!tab) return base;
  const accent = theme === 'dark' ? tab.dark : tab;
  return {
    ...base,
    ...accent,
    bg: theme === 'dark' ? base.bg : tab.bg
  };
}
function MotionPressable({ children, onPress, style, accessibilityRole, accessibilityLabel, disabled }) {
  const scale = React.useRef(new Animated.Value(1)).current;
  const animate = value => Animated.spring(scale, {
    toValue: value,
    speed: 24,
    bounciness: 4,
    useNativeDriver: true
  }).start();
  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => animate(0.97)}
      onPressOut={() => animate(1)}
      onHoverIn={() => animate(1.015)}
      onHoverOut={() => animate(1)}
      accessibilityRole={accessibilityRole}
      accessibilityLabel={accessibilityLabel}
      disabled={disabled}
    >
      <Animated.View style={[style, { transform: [{ scale }] }, disabled && { opacity: 0.55 }]}>
        {children}
      </Animated.View>
    </Pressable>
  );
}
export function Screen({ children, style }) {
  const c = useColors();
  return <View style={[{ flex: 1, backgroundColor: c.bg }, style]}>{children}</View>;
}
export function PageHeader({ title, subtitle, right }) {
  const c = useColors();
  return <View style={styles.header}>
    <View style={{ flex: 1 }}>
      <Text style={[styles.title, { color: c.text }]}>{title}</Text>
      {!!subtitle && <Text style={[styles.subtitle, { color: c.muted }]}>{subtitle}</Text>}
    </View>
    {right}
  </View>;
}
export function Card({ children, style }) {
  const c = useColors();
  return <View style={[styles.card, { backgroundColor: c.card, borderColor: c.border }, style]}>{children}</View>;
}
export function PrimaryButton({ title, onPress, icon = 'add', style }) {
  const c = useColors();
  return (
    <MotionPressable onPress={onPress} style={[styles.primaryButton, { backgroundColor: c.primary }, style]} accessibilityRole="button">
      <Ionicons name={icon} size={18} color={c.onPrimary || '#FFFFFF'} />
      <Text style={[styles.primaryText, { color: c.onPrimary || '#FFFFFF' }]}>{title}</Text>
    </MotionPressable>
  );
}
export function EmptyState({ icon = 'file-tray-outline', title, subtitle }) {
  const c = useColors();
  return <View style={styles.empty}>
    <View style={[styles.emptyIcon, { backgroundColor: c.primarySoft }]}><Ionicons name={icon} size={28} color={c.primary} /></View>
    <Text style={[styles.emptyTitle, { color: c.text }]}>{title}</Text>
    <Text style={[styles.emptySub, { color: c.muted }]}>{subtitle}</Text>
  </View>;
}
export function Field({ label, value, onChangeText, placeholder, multiline, keyboardType, style, ...props }) {
  const c = useColors();
  return <View style={{ marginBottom: 16 }}>
    {!!label && <Text style={[styles.label, { color: c.text }]}>{label}</Text>}
    <TextInput
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      placeholderTextColor={c.muted}
      multiline={multiline}
      keyboardType={keyboardType}
      style={[styles.input, { color: c.text, backgroundColor: c.input, borderColor: c.border, height: multiline ? 110 : 52, textAlignVertical: multiline ? 'top' : 'center' }, style]}
      {...props}
    />
  </View>;
}
export function Chip({ label, active, onPress }) {
  const c = useColors();
  return (
    <MotionPressable
      onPress={onPress}
      style={[styles.chip, { backgroundColor: active ? c.primarySoft : c.card, borderColor: active ? c.primary : c.border }]}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      <Text style={{ color: active ? c.primary : c.muted, fontWeight: '700', fontSize: 12 }}>{label}</Text>
    </MotionPressable>
  );
}
export function IconButton({ name, onPress, color }) {
  const c = useColors();
  return <MotionPressable onPress={onPress} style={{ padding: 8 }} accessibilityRole="button"><Ionicons name={name} size={20} color={color || c.muted} /></MotionPressable>;
}
const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingTop: 18, paddingBottom: 14 },
  title: { fontSize: 26, fontWeight: '800', letterSpacing: -0.45 },
  subtitle: { fontSize: 13, marginTop: 4 },
  card: { borderRadius: 18, borderWidth: 1, padding: 16, marginBottom: 12 },
  primaryButton: { minHeight: 50, borderRadius: 14, paddingHorizontal: 18, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  primaryText: { color: '#FFFFFF', fontSize: 14, fontWeight: '800' },
  empty: { alignItems: 'center', paddingVertical: 40, paddingHorizontal: 25 },
  emptyIcon: { width: 62, height: 62, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginBottom: 14 },
  emptyTitle: { fontSize: 16, fontWeight: '800' },
  emptySub: { textAlign: 'center', fontSize: 13, marginTop: 6, lineHeight: 19 },
  label: { fontSize: 13, fontWeight: '800', marginBottom: 8 },
  input: { borderWidth: 1, borderRadius: 13, paddingHorizontal: 14, fontSize: 14 },
  chip: { borderWidth: 1, borderRadius: 30, paddingHorizontal: 14, paddingVertical: 8, marginRight: 8 }
});
