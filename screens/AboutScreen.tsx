import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Linking, StyleProp, ViewStyle } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { LinearGradient } from 'expo-linear-gradient'
import { Colors } from '../constants/Colors'
import { ABOUT, CERTS, COMPANY } from '../constants/Data'
import { useApp } from '../context/AppContext'
import SectionHeader from '../components/ui/SectionHeader'
import Card from '../components/ui/Card'
import AppHeader from '../components/AppHeader'

export default function AboutScreen() {
  const { lang, theme } = useApp()
  const d = ABOUT[lang]

  return (
    <View style={{ flex: 1, backgroundColor: theme.bg }}>
      <AppHeader />
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Hero banner */}
        <LinearGradient colors={['#060d2e', Colors.navy]} style={styles.heroBanner}>
          <View style={styles.heroBadge}>
            <Text style={styles.heroBadgeText}>{lang === 'tr' ? 'Hakkımızda' : 'About Us'}</Text>
          </View>
          <Text style={styles.heroTitle}>{d.title}</Text>
          <Text style={styles.heroSub}>{d.sub}</Text>
        </LinearGradient>

        {/* Stats */}
        <View style={[styles.section, { backgroundColor: theme.bg }]}>
          <View style={styles.statsRow}>
            {d.stats.map((s, i) => (
              <View key={i} style={styles.statItem}>
                <Text style={[styles.statN, { color: Colors.brand }]}>{s.n}</Text>
                <Text style={[styles.statL, { color: theme.subtext }]}>{s.l}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Mission & Vision */}
        <View style={[styles.section, { backgroundColor: theme.bg2 }]}>
          <SectionHeader title={lang === 'tr' ? 'Misyon & Vizyon' : 'Mission & Vision'} />
          <Card style={[styles.mvCard, { borderLeftColor: Colors.brand }]}>
            <View style={styles.mvRow}>
              <View style={[styles.mvIcon, { backgroundColor: Colors.brand + '15' }]}>
                <Ionicons name="flash" size={18} color={Colors.brand} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.mvTitle, { color: theme.text }]}>{d.mission}</Text>
                <Text style={[styles.mvText, { color: theme.subtext }]}>{d.missionText}</Text>
              </View>
            </View>
          </Card>
          <Card style={[styles.mvCard, { borderLeftColor: Colors.navy }]}>
            <View style={styles.mvRow}>
              <View style={[styles.mvIcon, { backgroundColor: Colors.navy + '20' }]}>
                <Ionicons name="time" size={18} color={Colors.navy} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.mvTitle, { color: theme.text }]}>{d.vision}</Text>
                <Text style={[styles.mvText, { color: theme.subtext }]}>{d.visionText}</Text>
              </View>
            </View>
          </Card>
        </View>

        {/* Certifications */}
        <View style={[styles.section, { backgroundColor: theme.bg }]}>
          <SectionHeader
            title={lang === 'tr' ? 'Sertifikalar & Belgeler' : 'Certifications & Documents'}
            sub={lang === 'tr'
              ? 'Kalite ve güvenlik standartlarına tam uyum sağlayan uluslararası sertifikalarımız.'
              : 'Our international certificates ensuring full compliance with quality and security standards.'}
          />
          {CERTS.map((c, i) => (
            <Card key={i} style={[styles.certCard, { borderLeftColor: c.color }]}>
              <View style={styles.certRow}>
                <View style={[styles.certDot, { backgroundColor: c.color + '20' }]}>
                  <Ionicons name="ribbon-outline" size={18} color={c.color} />
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={[styles.certCode, { color: theme.text }]}>{c.code}</Text>
                  <Text style={[styles.certName, { color: theme.subtext }]}>{lang === 'tr' ? c.tr : c.en}</Text>
                </View>
              </View>
            </Card>
          ))}
        </View>

        {/* Company info */}
        <View style={[styles.section, { backgroundColor: theme.bg2 }]}>
          <SectionHeader title={lang === 'tr' ? 'İletişim Bilgileri' : 'Contact Details'} />
          {[
            { icon: 'location-outline' as const, label: lang === 'tr' ? 'Genel Merkez' : 'Headquarters', value: COMPANY.address, onPress: undefined },
            { icon: 'flask-outline' as const, label: lang === 'tr' ? 'Ar-Ge Merkezi' : 'R&D Center', value: COMPANY.rdAddr, onPress: undefined },
            { icon: 'call-outline' as const, label: lang === 'tr' ? 'Telefon' : 'Phone', value: COMPANY.phone1, onPress: () => Linking.openURL(`tel:${COMPANY.phone1}`) },
            { icon: 'phone-portrait-outline' as const, label: lang === 'tr' ? 'Çağrı Merkezi' : 'Call Center', value: COMPANY.phone2, onPress: () => Linking.openURL(`tel:${COMPANY.phone2}`) },
            { icon: 'mail-outline' as const, label: 'E-posta', value: COMPANY.email, onPress: () => Linking.openURL(`mailto:${COMPANY.email}`) },
          ].map((item, i) => (
            <TouchableOpacity key={i} onPress={item.onPress} disabled={!item.onPress}>
              <Card style={styles.infoCard}>
                <View style={styles.infoRow}>
                  <View style={[styles.infoIcon, { backgroundColor: Colors.brand + '15' }]}>
                    <Ionicons name={item.icon} size={18} color={Colors.brand} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.infoLabel, { color: theme.subtext }]}>{item.label}</Text>
                    <Text style={[styles.infoValue, { color: item.onPress ? Colors.brand : theme.text }]}>
                      {item.value}
                    </Text>
                  </View>
                  {item.onPress && <Ionicons name="chevron-forward" size={16} color={theme.subtext} />}
                </View>
              </Card>
            </TouchableOpacity>
          ))}
        </View>

        <View style={{ height: 32 }} />
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  heroBanner: { padding: 24, paddingTop: 8, paddingBottom: 32 },
  heroBadge: {
    alignSelf: 'flex-start', backgroundColor: Colors.brand + '30',
    borderRadius: 20, paddingHorizontal: 12, paddingVertical: 5, marginBottom: 14,
    borderWidth: 1, borderColor: Colors.brand + '50',
  },
  heroBadgeText: { fontSize: 11, fontWeight: '700', color: Colors.brandLight, textTransform: 'uppercase', letterSpacing: 1 },
  heroTitle:     { fontSize: 26, fontWeight: '800', color: '#fff', lineHeight: 34, marginBottom: 12 },
  heroSub:       { fontSize: 14, color: 'rgba(255,255,255,0.65)', lineHeight: 22 },
  section:       { padding: 16 },
  statsRow:      { flexDirection: 'row', flexWrap: 'wrap', gap: 16, justifyContent: 'space-around', paddingVertical: 8 },
  statItem:      { alignItems: 'center', minWidth: 80 },
  statN:         { fontSize: 28, fontWeight: '800', marginBottom: 2 },
  statL:         { fontSize: 12, textAlign: 'center' },
  mvCard:        { marginBottom: 12, borderLeftWidth: 4 },
  mvRow:         { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  mvIcon:        { width: 36, height: 36, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  mvTitle:       { fontSize: 14, fontWeight: '700', marginBottom: 4 },
  mvText:        { fontSize: 13, lineHeight: 20 },
  certCard:      { marginBottom: 10, borderLeftWidth: 3 },
  certRow:       { flexDirection: 'row', gap: 12, alignItems: 'center' },
  certDot:       { width: 38, height: 38, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  certCode:      { fontSize: 14, fontWeight: '700', marginBottom: 2 },
  certName:      { fontSize: 12, lineHeight: 16 },
  infoCard:      { marginBottom: 10 },
  infoRow:       { flexDirection: 'row', gap: 12, alignItems: 'center' },
  infoIcon:      { width: 38, height: 38, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  infoLabel:     { fontSize: 11, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 2 },
  infoValue:     { fontSize: 14, lineHeight: 20 },
})
