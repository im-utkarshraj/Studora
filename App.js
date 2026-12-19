import React from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useFonts } from 'expo-font';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, Animated, Easing, StyleSheet, Text as NativeText, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { HubProvider, useHub } from './src/context/HubContext';
import { lightColors, darkColors, tabColors } from './src/theme';
import { poppinsFonts } from './src/components/Typography';
import DashboardScreen from './src/screens/DashboardScreen';
import DeadlinesScreen from './src/screens/DeadlinesScreen';
import ExpensesScreen from './src/screens/ExpensesScreen';
import NotesScreen from './src/screens/NotesScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import AssignmentFormScreen from './src/screens/AssignmentFormScreen';
import ExpenseFormScreen from './src/screens/ExpenseFormScreen';
import NoteFormScreen from './src/screens/NoteFormScreen';
import AssignmentDetailsScreen from './src/screens/AssignmentDetailsScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function TabIcon({ routeName, focused, color, size, theme }) {
  const progress = React.useRef(new Animated.Value(focused ? 1 : 0)).current;
  const hover = React.useRef(new Animated.Value(0)).current;
  const bounce = React.useRef(new Animated.Value(1)).current;
  const blink = React.useRef(new Animated.Value(1)).current;
  React.useEffect(() => {
    Animated.spring(progress, {
      toValue: focused ? 1 : 0,
      speed: 20,
      bounciness: 5,
      useNativeDriver: true
    }).start();
  }, [focused, progress]);
  const tab = tabColors[routeName];
  const iconMap = {
    Dashboard: ['grid-outline', 'grid'],
    Deadlines: ['calendar-outline', 'calendar'],
    Expenses: ['wallet-outline', 'wallet'],
    Notes: ['document-text-outline', 'document-text'],
    Settings: ['settings-outline', 'settings']
  };
  const accent = theme === 'dark' ? tab.dark : tab;
  const onHoverIn = () => {
    Animated.spring(hover, { toValue: 1, speed: 26, bounciness: 3, useNativeDriver: true }).start();
    if (routeName === 'Dashboard') {
      Animated.loop(Animated.sequence([
        Animated.timing(blink, { toValue: 0.35, duration: 90, useNativeDriver: true }),
        Animated.timing(blink, { toValue: 1, duration: 100, useNativeDriver: true }),
        Animated.timing(blink, { toValue: 0.55, duration: 90, useNativeDriver: true }),
        Animated.timing(blink, { toValue: 1, duration: 100, useNativeDriver: true })
      ]), { iterations: 2 }).start();
    }
    if (routeName === 'Deadlines') {
      Animated.sequence([
        Animated.timing(bounce, { toValue: 0.9, duration: 65, useNativeDriver: true }),
        Animated.spring(bounce, { toValue: 1.12, speed: 30, bounciness: 9, useNativeDriver: true }),
        Animated.spring(bounce, { toValue: 1, speed: 24, bounciness: 4, useNativeDriver: true })
      ]).start();
    }
  };
  const onHoverOut = () => {
    Animated.spring(hover, { toValue: 0, speed: 26, bounciness: 3, useNativeDriver: true }).start();
    blink.stopAnimation();
    blink.setValue(1);
    bounce.stopAnimation();
    Animated.spring(bounce, { toValue: 1, speed: 24, bounciness: 4, useNativeDriver: true }).start();
  };
  const hoverScale = hover.interpolate({ inputRange: [0, 1], outputRange: [1, 1.1] });
  const focusScale = progress.interpolate({ inputRange: [0, 1], outputRange: [1, 1.06] });
  const rotation = routeName === 'Settings'
    ? hover.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '10deg'] })
    : routeName === 'Deadlines'
      ? hover.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '-8deg'] })
      : '0deg';
  return (
    <Animated.View style={{
      width: 42,
      height: 34,
      borderRadius: 12,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: focused ? accent.primarySoft : 'transparent',
      transform: [
        { scale: focusScale },
        { scale: hoverScale },
        ...(routeName === 'Deadlines' ? [{ scale: bounce }] : []),
        { rotate: rotation }
      ]
    }} onMouseEnter={onHoverIn} onMouseLeave={onHoverOut}>
      <Animated.View style={{ opacity: routeName === 'Dashboard' ? blink : 1 }}>
        <Ionicons name={iconMap[routeName][focused ? 1 : 0]} size={size + 1} color={color} />
      </Animated.View>
    </Animated.View>
  );
}

function Tabs() {
  const { theme } = useHub();
  const c = theme === 'dark' ? darkColors : lightColors;
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: theme === 'dark'
          ? tabColors[route.name]?.dark.primary || c.primary
          : tabColors[route.name]?.primary || c.primary,
        tabBarInactiveTintColor: c.muted,
        tabBarStyle: {
          backgroundColor: theme === 'dark' ? c.card : tabColors[route.name]?.bg || c.card,
          borderTopColor: theme === 'dark'
            ? tabColors[route.name]?.dark.primarySoft || c.border
            : tabColors[route.name]?.secondarySoft || c.border,
          height: 64,
          paddingTop: 8,
          paddingBottom: 8,
          elevation: 10
        },
        tabBarLabelStyle: { fontFamily: 'Poppins_700Bold', fontSize: 11, fontWeight: '700' },
        tabBarIcon: ({ focused, color, size }) => {
          return <TabIcon routeName={route.name} focused={focused} color={color} size={size} theme={theme} />;
        }
      })}
    >
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Deadlines" component={DeadlinesScreen} />
      <Tab.Screen name="Expenses" component={ExpensesScreen} />
      <Tab.Screen name="Notes" component={NotesScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
}

function WelcomeSplash({ colors, opacity, loading, fontReady }) {
  return (
    <Animated.View
      pointerEvents="none"
      style={[
        StyleSheet.absoluteFillObject,
        { backgroundColor: colors.bg, opacity, alignItems: 'center', justifyContent: 'center', zIndex: 10, elevation: 10 }
      ]}
    >
      <View style={{ width: 76, height: 76, borderRadius: 26, backgroundColor: colors.primarySoft, alignItems: 'center', justifyContent: 'center' }}>
        <Ionicons name="school" size={38} color={colors.primary} />
      </View>
      <NativeText style={{ color: colors.text, fontSize: 27, fontWeight: '700', fontFamily: fontReady ? 'Poppins_700Bold' : undefined, marginTop: 16 }}>
        Studora
      </NativeText>
      <NativeText style={{ color: colors.muted, fontSize: 13, fontFamily: fontReady ? 'Poppins_400Regular' : undefined, marginTop: 4 }}>
        Your study space, ready.
      </NativeText>
      {loading && <ActivityIndicator color={colors.primary} size="small" style={{ marginTop: 22 }} />}
    </Animated.View>
  );
}

function RootNavigator() {
  const { theme, ready } = useHub();
  const [fontsLoaded, fontError] = useFonts(poppinsFonts);
  const [layoutReady, setLayoutReady] = React.useState(false);
  const [splashVisible, setSplashVisible] = React.useState(true);
  const splashOpacity = React.useRef(new Animated.Value(1)).current;
  const c = theme === 'dark' ? darkColors : lightColors;
  const dashboardPalette = theme === 'dark' ? tabColors.Dashboard.dark : tabColors.Dashboard;
  const splashColors = { ...c, primary: dashboardPalette.primary, primarySoft: dashboardPalette.primarySoft };
  if (fontError) throw fontError;

  React.useEffect(() => {
    if (!ready || !fontsLoaded || !layoutReady || !splashVisible) return undefined;
    const timer = setTimeout(() => {
      Animated.timing(splashOpacity, {
        toValue: 0,
        duration: 300,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true
      }).start(({ finished }) => {
        if (finished) setSplashVisible(false);
      });
    }, 500);
    return () => clearTimeout(timer);
  }, [fontsLoaded, layoutReady, ready, splashOpacity, splashVisible]);

  const navTheme = theme === 'dark' ? DarkTheme : DefaultTheme;
  return (
    <View style={{ flex: 1, backgroundColor: c.bg }}>
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
      {ready && fontsLoaded && (
        <View style={{ flex: 1 }} onLayout={() => setLayoutReady(true)}>
          <NavigationContainer theme={{ ...navTheme, colors: { ...navTheme.colors, background: c.bg, card: c.card, text: c.text, border: c.border, primary: c.primary } }}>
            <Stack.Navigator screenOptions={{
              headerStyle: { backgroundColor: c.card },
              headerTintColor: c.text,
              headerTitleStyle: { fontFamily: 'Poppins_700Bold', fontWeight: '700' },
              contentStyle: { backgroundColor: c.bg }
            }}>
              <Stack.Screen name="MainTabs" component={Tabs} options={{ headerShown: false }} />
              <Stack.Screen name="AssignmentForm" component={AssignmentFormScreen} options={{ title: 'Assignment' }} />
              <Stack.Screen name="AssignmentDetails" component={AssignmentDetailsScreen} options={{ title: 'Assignment Details' }} />
              <Stack.Screen name="ExpenseForm" component={ExpenseFormScreen} options={{ title: 'Expense' }} />
              <Stack.Screen name="NoteForm" component={NoteFormScreen} options={{ title: 'Note' }} />
            </Stack.Navigator>
          </NavigationContainer>
        </View>
      )}
      {splashVisible && <WelcomeSplash colors={splashColors} opacity={splashOpacity} loading={!ready || !fontsLoaded} fontReady={fontsLoaded} />}
    </View>
  );
}

export default function App() {
  return <HubProvider><RootNavigator /></HubProvider>;
}
