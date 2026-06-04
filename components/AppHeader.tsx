import React from 'react'
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { LinearGradient } from 'expo-linear-gradient'
import { Colors } from '../constants/Colors'
import { useApp } from '../context/AppContext'

interface Props { title?: string; showBack?: boolean; onBack?: () => void }

export default function AppHeader({ title, showBack, onBack }: Props) {
  const { lang, setLang, dark, setDark, theme } = useApp()

  return (
    <LinearGradient
      colors={dark ? ['#030912', '#071630'] : [Colors.navy, Colors.navyLight]}
      start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}
      style={styles.header}>

      {/* Left: back or logo */}
      <View style={styles.left}>
        {showBack ? (
          <TouchableOpacity onPress={onBack} style={styles.iconBtn} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
            <Ionicons name="arrow-back" size={22} color="#fff" />
          </TouchableOpacity>
        ) : (
          <View>
            <Text style={styles.logoMed}>Med</Text>
          </View>
        )}
        {title ? (
          <Text style={styles.pageTitle} numberOfLines={1}>{title}</Text>
        ) : !showBack ? (
          <Text style={styles.logoData}>Data</Text>
        ) : null}
      </View>

      {/* Right: lang + dark toggle */}
      <View style={styles.right}>
        <TouchableOpacity onPress={() => setLang(lang === 'tr' ? 'en' : 'tr')} style={styles.langBtn}>
          <Text style={styles.langText}>{lang === 'tr' ? 'EN' : 'TR'}</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setDark(!dark)} style={styles.iconBtn}>
          <Ionicons name={dark ? 'sunny' : 'moon'} size={18} color="rgba(255,255,255,0.85)" />
        </TouchableOpacity>
      </View>
    </LinearGradient>
  )
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 52,
    paddingBottom: 14,
  },
  left:      { flexDirection: 'row', alignItems: 'center', flex: 1, gap: 2 },
  right:     { flexDirection: 'row', alignItems: 'center', gap: 8 },
  logoMed:   { fontSize: 22, fontWeight: '800', color: '#e8edf8', letterSpacing: -0.5 },
  logoData:  { fontSize: 22, fontWeight: '800', color: Colors.brandLight, letterSpacing: -0.5 },
  pageTitle: { fontSize: 17, fontWeight: '700', color: '#fff', marginLeft: 10, flex: 1 },
  langBtn: {
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  langText: { fontSize: 11, fontWeight: '700', color: '#fff' },
  iconBtn:  { padding: 6 },
})
