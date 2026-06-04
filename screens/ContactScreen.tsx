import React, { useState } from 'react'
import {
  View, Text, ScrollView, StyleSheet, TextInput,
  TouchableOpacity, Linking, Alert, ActivityIndicator, KeyboardAvoidingView, Platform,
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { LinearGradient } from 'expo-linear-gradient'
import { Colors } from '../constants/Colors'
import { COMPANY } from '../constants/Data'
import { useApp } from '../context/AppContext'
import SectionHeader from '../components/ui/SectionHeader'
import AppHeader from '../components/AppHeader'

const INFO = [
  { iconName: 'call-outline' as const,           labelTr: 'Çağrı Merkezi',  labelEn: 'Call Center',   value: '444 1 201',     action: () => Linking.openURL('tel:44412201') },
  { iconName: 'phone-portrait-outline' as const,  labelTr: 'Telefon',         labelEn: 'Phone',         value: '+90 312 473 90 80', action: () => Linking.openURL('tel:+903124739080') },
  { iconName: 'mail-outline' as const,            labelTr: 'E-posta',         labelEn: 'Email',         value: COMPANY.email, action: () => Linking.openURL(`mailto:${COMPANY.email}`) },
  { iconName: 'location-outline' as const,        labelTr: 'Adres',           labelEn: 'Address',       value: COMPANY.address, action: undefined },
]

export default function ContactScreen() {
  const { lang, theme } = useApp()
  const isEn = lang === 'en'
  const [form, setForm]     = useState({ name: '', email: '', phone: '', subject: '', msg: '' })
  const [loading, setLoading] = useState(false)

  const set = (k: keyof typeof form) => (v: string) => setForm(f => ({ ...f, [k]: v }))

  async function submit() {
    if (!form.name || !form.email || !form.msg) {
      Alert.alert(isEn ? 'Missing fields' : 'Eksik alanlar', isEn ? 'Please fill required fields.' : 'Zorunlu alanları doldurun.')
      return
    }
    setLoading(true)
    // Simulate network delay (replace with real Formspree endpoint from env)
    await new Promise(r => setTimeout(r, 1200))
    setLoading(false)
    Alert.alert(isEn ? 'Sent!' : 'Gönderildi!', isEn ? 'Your message has been received.' : 'Mesajınız alındı, teşekkürler.')
    setForm({ name: '', email: '', phone: '', subject: '', msg: '' })
  }

  const inputStyle = [styles.input, { backgroundColor: theme.bg, borderColor: theme.border, color: theme.text }]
  const labelStyle = [styles.label, { color: theme.subtext }]

  return (
    <View style={{ flex: 1, backgroundColor: theme.bg }}>
      <AppHeader />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">

          <View style={styles.section}>
            <SectionHeader
              title={isEn ? 'Contact' : 'İletişim'}
              sub={isEn ? 'You can reach us through our official communication channels.' : 'Resmi iletişim kanallarımızdan bize her zaman ulaşabilirsiniz.'}
            />

            {/* Quick contact cards */}
            {INFO.map((item, i) => (
              <TouchableOpacity key={i} onPress={item.action} disabled={!item.action} style={styles.infoCard}>
                <View style={[styles.infoCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
                  <View style={styles.infoRow}>
                    <View style={[styles.infoIcon, { backgroundColor: Colors.brand + '15' }]}>
                      <Ionicons name={item.iconName} size={18} color={Colors.brand} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <Text style={[styles.infoLabel, { color: theme.subtext }]}>{isEn ? item.labelEn : item.labelTr}</Text>
                      <Text style={[styles.infoValue, { color: item.action ? Colors.brand : theme.text }]}>{item.value}</Text>
                    </View>
                    {item.action && <Ionicons name="chevron-forward" size={16} color={theme.subtext} />}
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {/* Support line banner */}
          <LinearGradient colors={[Colors.navy, Colors.brand]} style={styles.supportBanner}>
            <Ionicons name="call" size={28} color="#fff" />
            <View>
              <Text style={styles.supportLabel}>{isEn ? 'SUPPORT LINE' : 'DESTEK HATTI'}</Text>
              <Text style={styles.supportNumber}>444 1 201</Text>
            </View>
          </LinearGradient>

          {/* Contact form */}
          <View style={[styles.section, { backgroundColor: theme.bg2 }]}>
            <Text style={[styles.formTitle, { color: theme.text }]}>{isEn ? 'Contact Form' : 'İletişim Formu'}</Text>

            <Text style={labelStyle}>{isEn ? 'Full Name *' : 'Ad Soyad *'}</Text>
            <TextInput
              style={inputStyle} value={form.name} onChangeText={set('name')}
              placeholder={isEn ? 'Full Name' : 'Ad Soyad'} placeholderTextColor={theme.placeholder}
            />

            <Text style={labelStyle}>E-posta *</Text>
            <TextInput
              style={inputStyle} value={form.email} onChangeText={set('email')}
              placeholder="ornek@email.com" placeholderTextColor={theme.placeholder}
              keyboardType="email-address" autoCapitalize="none"
            />

            <Text style={labelStyle}>{isEn ? 'Phone' : 'Telefon'}</Text>
            <TextInput
              style={inputStyle} value={form.phone} onChangeText={set('phone')}
              placeholder="5XX XXX XX XX" placeholderTextColor={theme.placeholder}
              keyboardType="phone-pad"
            />

            <Text style={labelStyle}>{isEn ? 'Subject *' : 'Konu *'}</Text>
            <TextInput
              style={inputStyle} value={form.subject} onChangeText={set('subject')}
              placeholder={isEn ? 'Subject' : 'Mesaj konusu'} placeholderTextColor={theme.placeholder}
            />

            <Text style={labelStyle}>{isEn ? 'Message *' : 'Mesaj *'}</Text>
            <TextInput
              style={[inputStyle, styles.textarea]} value={form.msg} onChangeText={set('msg')}
              placeholder={isEn ? 'Your message...' : 'Mesajınızı yazın...'} placeholderTextColor={theme.placeholder}
              multiline numberOfLines={5} textAlignVertical="top"
            />

            <TouchableOpacity onPress={submit} disabled={loading} style={[styles.submitBtn, loading && styles.submitDisabled]}>
              {loading
                ? <ActivityIndicator color="#fff" size="small" />
                : <>
                    <Text style={styles.submitText}>{isEn ? 'Send Message' : 'Gönder'}</Text>
                    <Ionicons name="send" size={16} color="#fff" />
                  </>
              }
            </TouchableOpacity>
          </View>

          <View style={{ height: 32 }} />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  )
}

const styles = StyleSheet.create({
  section:       { padding: 16 },
  infoCard:      { borderRadius: 12, borderWidth: 1, marginBottom: 10, padding: 14 },
  infoRow:       { flexDirection: 'row', gap: 12, alignItems: 'center' },
  infoIcon:      { width: 38, height: 38, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  infoLabel:     { fontSize: 11, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 2 },
  infoValue:     { fontSize: 14, lineHeight: 20 },
  supportBanner: { marginHorizontal: 16, borderRadius: 16, padding: 20, flexDirection: 'row', alignItems: 'center', gap: 16 },
  supportLabel:  { fontSize: 11, fontWeight: '700', color: 'rgba(255,255,255,0.7)', letterSpacing: 1, marginBottom: 2 },
  supportNumber: { fontSize: 24, fontWeight: '800', color: '#fff', letterSpacing: 2 },
  formTitle:     { fontSize: 18, fontWeight: '700', marginBottom: 16 },
  label:         { fontSize: 12, fontWeight: '600', marginBottom: 6, marginTop: 12 },
  input: {
    borderWidth: 1, borderRadius: 10,
    paddingHorizontal: 14, paddingVertical: 12,
    fontSize: 14,
  },
  textarea:      { height: 110, paddingTop: 12 },
  submitBtn: {
    marginTop: 20, backgroundColor: Colors.brand,
    borderRadius: 12, paddingVertical: 15,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8,
  },
  submitDisabled: { opacity: 0.7 },
  submitText:    { color: '#fff', fontSize: 16, fontWeight: '700' },
})
