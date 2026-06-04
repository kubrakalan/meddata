import React from 'react'
import { View, Text, ScrollView, StyleSheet, Dimensions } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { Colors } from '../constants/Colors'
import { STATS, FEATURED_REFS, INTEGRATIONS } from '../constants/Data'
import { useApp } from '../context/AppContext'
import SectionHeader from '../components/ui/SectionHeader'
import Card from '../components/ui/Card'
import AppHeader from '../components/AppHeader'

export default function ReferencesScreen() {
  const { lang, theme } = useApp()
  const stats = STATS[lang]

  return (
    <View style={{ flex: 1, backgroundColor: theme.bg }}>
      <AppHeader />
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Section header */}
        <View style={[styles.section, { backgroundColor: theme.bg }]}>
          <SectionHeader
            title={lang === 'tr' ? 'Referanslarımız' : 'Our References'}
            sub={lang === 'tr'
              ? 'Türkiye genelinde 237 sağlık kuruluşunda güvenle kullanılıyor.'
              : 'Trusted by 237 healthcare institutions across Turkey.'}
          />

          {/* Stats grid */}
          <View style={styles.statsGrid}>
            {stats.map((s, i) => (
              <Card key={i} style={styles.statCard}>
                <Text style={[styles.statN, { color: Colors.brand }]}>{s.n}</Text>
                <Text style={[styles.statL, { color: theme.subtext }]}>{s.label}</Text>
              </Card>
            ))}
          </View>
        </View>

        {/* Featured hospitals */}
        <View style={[styles.section, { backgroundColor: theme.bg2 }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            {lang === 'tr' ? 'Öne Çıkan Referanslarımız' : 'Featured References'}
          </Text>
          {FEATURED_REFS.map((r, i) => (
            <Card key={i} style={styles.refCard}>
              <View style={styles.refRow}>
                <View style={[styles.refIcon, { backgroundColor: Colors.brand + '15' }]}>
                  <Ionicons name="business-outline" size={20} color={Colors.brand} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.refName, { color: theme.text }]}>{r.name}</Text>
                  <View style={styles.refMeta}>
                    <Ionicons name="location-outline" size={12} color={theme.subtext} />
                    <Text style={[styles.refCity, { color: theme.subtext }]}>{r.city}</Text>
                    <Text style={[styles.refDot, { color: theme.subtext }]}>·</Text>
                    <Text style={[styles.refType, { color: theme.subtext }]}>{lang === 'tr' ? r.tr : r.en}</Text>
                  </View>
                </View>
                <View style={styles.sinceBadge}>
                  <Text style={styles.sinceText}>{r.since}</Text>
                </View>
              </View>
            </Card>
          ))}
        </View>

        {/* System integrations */}
        <View style={[styles.section, { backgroundColor: theme.bg }]}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            {lang === 'tr' ? 'Sistem Entegrasyonları' : 'System Integrations'}
          </Text>
          <View style={styles.intGrid}>
            {INTEGRATIONS.map((item) => (
              <Card key={item.code} style={[styles.intCard, { borderColor: item.color + '40' }]}>
                <Text style={[styles.intCode, { color: item.color }]}>{item.code}</Text>
                <Text style={[styles.intSub, { color: theme.subtext }]} numberOfLines={2}>
                  {lang === 'tr' ? item.tr : item.en}
                </Text>
              </Card>
            ))}
          </View>
        </View>

        <View style={{ height: 32 }} />
      </ScrollView>
    </View>
  )
}

const { width } = Dimensions.get('window')

const styles = StyleSheet.create({
  section:    { padding: 16 },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 12 },
  statsGrid:  { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  statCard:   { width: (width - 52) / 2, alignItems: 'center', paddingVertical: 20 },
  statN:      { fontSize: 32, fontWeight: '800', marginBottom: 4 },
  statL:      { fontSize: 13, textAlign: 'center' },
  refCard:    { marginBottom: 10 },
  refRow:     { flexDirection: 'row', alignItems: 'center', gap: 12 },
  refIcon:    { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  refName:    { fontSize: 14, fontWeight: '700', marginBottom: 4 },
  refMeta:    { flexDirection: 'row', alignItems: 'center', gap: 4 },
  refCity:    { fontSize: 12 },
  refDot:     { fontSize: 12 },
  refType:    { fontSize: 12 },
  sinceBadge: { backgroundColor: Colors.brand + '15', borderRadius: 8, paddingHorizontal: 8, paddingVertical: 4 },
  sinceText:  { fontSize: 11, fontWeight: '700', color: Colors.brand },
  intGrid:    { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  intCard:    { width: (width - 52) / 2, borderWidth: 1.5 },
  intCode:    { fontSize: 15, fontWeight: '800', marginBottom: 4 },
  intSub:     { fontSize: 11, lineHeight: 16 },
})
