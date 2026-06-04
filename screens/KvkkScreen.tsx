import React from 'react'
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Linking } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { Colors } from '../constants/Colors'
import { KVKK_SECTIONS, COMPANY } from '../constants/Data'
import { useApp } from '../context/AppContext'
import AppHeader from '../components/AppHeader'
import { NavigationProp } from '@react-navigation/native'

interface Props { navigation: NavigationProp<any> }

export default function KvkkScreen({ navigation }: Props) {
  const { lang, theme } = useApp()
  const isEn = lang === 'en'
  const sections = KVKK_SECTIONS[lang]

  return (
    <View style={{ flex: 1, backgroundColor: theme.bg }}>
      <AppHeader
        title={isEn ? 'Privacy Policy' : 'Gizlilik Politikası'}
        showBack onBack={() => navigation.goBack()}
      />
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Intro card */}
        <View style={styles.section}>
          <View style={[styles.introCard, { backgroundColor: Colors.brand + '10', borderColor: Colors.brand + '30' }]}>
            <View style={[styles.introIcon, { backgroundColor: Colors.brand + '20' }]}>
              <Ionicons name="shield-checkmark-outline" size={22} color={Colors.brand} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.introTitle, { color: theme.text }]}>
                {isEn ? 'Your security is important to us.' : 'Güvenliğiniz bizim için önemli.'}
              </Text>
              <Text style={[styles.introSub, { color: theme.subtext }]}>
                {isEn
                  ? 'Personal data you share with us is handled with utmost care.'
                  : 'Bizimle paylaşacağınız kişisel verileriniz hassasiyetle korunmaktadır.'}
              </Text>
              <Text style={[styles.introDate, { color: theme.subtext }]}>
                {isEn ? 'Last updated: January 2025' : 'Son güncelleme: Ocak 2025'}
              </Text>
            </View>
          </View>

          {/* Sections */}
          {sections.map((s, i) => (
            <View key={i} style={[styles.sectionCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
              <View style={[styles.sectionHeader, { borderBottomColor: theme.border }]}>
                <View style={styles.numberBadge}>
                  <Text style={styles.numberText}>{s.no}</Text>
                </View>
                <Text style={[styles.sectionTitle, { color: theme.text }]}>{s.title}</Text>
              </View>
              <Text style={[styles.sectionBody, { color: theme.subtext }]}>{s.body}</Text>
            </View>
          ))}

          {/* Contact button */}
          <TouchableOpacity
            onPress={() => Linking.openURL(`mailto:${COMPANY.email}`)}
            style={styles.emailBtn}>
            <Ionicons name="mail-outline" size={18} color="#fff" />
            <Text style={styles.emailBtnText}>{COMPANY.email}</Text>
          </TouchableOpacity>

          {/* Footer note */}
          <Text style={[styles.footerNote, { color: theme.subtext }]}>
            {isEn
              ? `This privacy policy has been prepared by ${COMPANY.full}`
              : `Bu gizlilik politikası, ${COMPANY.full} tarafından oluşturulmuştur.`}
          </Text>
        </View>

        <View style={{ height: 32 }} />
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create({
  section:     { padding: 16, gap: 14 },
  introCard: {
    borderRadius: 14, borderWidth: 1,
    padding: 16, flexDirection: 'row', gap: 12, alignItems: 'flex-start',
  },
  introIcon:   { width: 40, height: 40, borderRadius: 10, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  introTitle:  { fontSize: 15, fontWeight: '700', marginBottom: 4 },
  introSub:    { fontSize: 13, lineHeight: 18, marginBottom: 6 },
  introDate:   { fontSize: 11 },
  sectionCard: { borderRadius: 14, borderWidth: 1, overflow: 'hidden' },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 14, borderBottomWidth: 1 },
  numberBadge: { width: 28, height: 28, borderRadius: 8, backgroundColor: Colors.brand, alignItems: 'center', justifyContent: 'center' },
  numberText:  { fontSize: 13, fontWeight: '800', color: '#fff' },
  sectionTitle:  { fontSize: 15, fontWeight: '700', flex: 1 },
  sectionBody:   { fontSize: 13, lineHeight: 20, padding: 14 },
  emailBtn: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
    backgroundColor: Colors.brand, borderRadius: 12, paddingVertical: 14,
  },
  emailBtnText: { color: '#fff', fontSize: 14, fontWeight: '700' },
  footerNote:   { fontSize: 11, textAlign: 'center', lineHeight: 18 },
})
