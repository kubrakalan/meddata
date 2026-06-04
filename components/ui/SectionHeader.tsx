import React from 'react'
import { View, Text, StyleSheet } from 'react-native'
import { useApp } from '../../context/AppContext'

interface Props { title: string; sub?: string }

export default function SectionHeader({ title, sub }: Props) {
  const { theme } = useApp()
  return (
    <View style={styles.wrap}>
      <Text style={[styles.title, { color: theme.text }]}>{title}</Text>
      {sub && <Text style={[styles.sub, { color: theme.subtext }]}>{sub}</Text>}
    </View>
  )
}

const styles = StyleSheet.create({
  wrap:  { alignItems: 'center', marginBottom: 24, paddingHorizontal: 8 },
  title: { fontSize: 26, fontWeight: '800', textAlign: 'center', marginBottom: 8, lineHeight: 34 },
  sub:   { fontSize: 15, textAlign: 'center', lineHeight: 22 },
})
