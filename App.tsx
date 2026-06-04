import 'react-native-gesture-handler'
import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { Ionicons } from '@expo/vector-icons'
import { StatusBar } from 'expo-status-bar'

import { AppProvider, useApp } from './context/AppContext'
import { Colors } from './constants/Colors'

import HomeScreen       from './screens/HomeScreen'
import ProductsScreen   from './screens/ProductsScreen'
import ReferencesScreen from './screens/ReferencesScreen'
import AboutScreen      from './screens/AboutScreen'
import ContactScreen    from './screens/ContactScreen'
import CareerScreen     from './screens/CareerScreen'
import KvkkScreen       from './screens/KvkkScreen'

const Tab   = createBottomTabNavigator()
const Stack = createNativeStackNavigator()

const TAB_ICONS: Record<string, { active: keyof typeof Ionicons.glyphMap; inactive: keyof typeof Ionicons.glyphMap }> = {
  Home:       { active: 'home',         inactive: 'home-outline' },
  Products:   { active: 'cube',         inactive: 'cube-outline' },
  References: { active: 'map',          inactive: 'map-outline' },
  About:      { active: 'information-circle', inactive: 'information-circle-outline' },
  Contact:    { active: 'chatbubble',   inactive: 'chatbubble-outline' },
}

const TAB_LABELS: Record<string, { tr: string; en: string }> = {
  Home:       { tr: 'Ana Sayfa',  en: 'Home' },
  Products:   { tr: 'Ürünler',    en: 'Products' },
  References: { tr: 'Referanslar', en: 'References' },
  About:      { tr: 'Hakkımızda', en: 'About' },
  Contact:    { tr: 'İletişim',   en: 'Contact' },
}

function Tabs() {
  const { lang, theme } = useApp()

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          const icons = TAB_ICONS[route.name]
          return <Ionicons name={focused ? icons.active : icons.inactive} size={size} color={color} />
        },
        tabBarActiveTintColor:   Colors.brand,
        tabBarInactiveTintColor: theme.subtext,
        tabBarStyle: {
          backgroundColor:  theme.card,
          borderTopColor:   theme.border,
          borderTopWidth:   1,
          height:           62,
          paddingBottom:    10,
          paddingTop:       6,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
        tabBarLabel: TAB_LABELS[route.name]?.[lang] ?? route.name,
      })}>
      <Tab.Screen name="Home"       component={HomeScreen} />
      <Tab.Screen name="Products"   component={ProductsScreen} />
      <Tab.Screen name="References" component={ReferencesScreen} />
      <Tab.Screen name="About"      component={AboutScreen} />
      <Tab.Screen name="Contact"    component={ContactScreen} />
    </Tab.Navigator>
  )
}

function RootNavigator() {
  const { dark } = useApp()

  return (
    <>
      <StatusBar style={dark ? 'light' : 'dark'} />
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Main"   component={Tabs} />
          <Stack.Screen name="Career" component={CareerScreen} />
          <Stack.Screen name="Kvkk"   component={KvkkScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  )
}

export default function App() {
  return (
    <AppProvider>
      <RootNavigator />
    </AppProvider>
  )
}
