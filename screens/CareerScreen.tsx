import React, { useState } from 'react'
import {
  View, Text, ScrollView, StyleSheet, TextInput,
  TouchableOpacity, Alert, ActivityIndicator, KeyboardAvoidingView, Platform,
} from 'react-native'
import { Picker } from '@react-native-picker/picker'
import { Ionicons } from '@expo/vector-icons'
import { Colors } from '../constants/Colors'
import { POSITIONS } from '../constants/Data'
import { useApp } from '../context/AppContext'
import SectionHeader from '../components/ui/SectionHeader'
import Card from '../components/ui/Card'
import AppHeader from '../components/AppHeader'
import { NavigationProp } from '@react-navigation/native'

const BENEFITS = {
  tr: [
    { icon: 'bullseye-arrow' as any, title: '237+ Kurum, Gerçek Etki',        desc: 'Yazdığın kod, her gün gerçek hastalara hizmet eden sistemlerde çalışır.' },
    { icon: 'book-outline' as any,   title: 'Teknik Gelişim Desteği',          desc: 'Sertifikasyon bütçesi, konferans katılımı ve şirket içi eğitim.' },
    { icon: 'flask-outline' as any,  title: 'Bilkent Cyberpark Ar-Ge',         desc: 'KOSGEB destekli Ar-Ge merkezinde sağlık teknolojisi geliştir.' },
    { icon: 'people-outline' as any, title: 'Liyakat Odaklı Çalışma Kültürü', desc: 'Kariyer adımları kıdeme değil, katkı ve yetkinliğe göre şekillenir.' },
  ],
  en: [
    { icon: 'bullseye-arrow' as any, title: '237+ Institutions, Real Impact',  desc: 'Your code runs in hospitals treating real patients every day.' },
    { icon: 'book-outline' as any,   title: 'Technical Growth Support',        desc: 'Certification budget, conference attendance and in-house training.' },
    { icon: 'flask-outline' as any,  title: 'Bilkent Cyberpark R&D',           desc: 'KOSGEB-certified R&D center focused on health technology.' },
    { icon: 'people-outline' as any, title: 'Merit-Based Work Culture',        desc: 'Promotions and roles are based on contribution, not seniority.' },
  ],
}

interface Props { navigation: NavigationProp<any> }

export default function CareerScreen({ navigation }: Props) {
  const { lang, theme } = useApp()
  const isEn = lang === 'en'
  const positions = POSITIONS[lang]
  const benefits  = BENEFITS[lang]

  const [form, setForm]       = useState({ name: '', email: '', phone: '', position: '', info: '', kvkk: false })
  const [loading, setLoading] = useState(false)
  const set = (k: keyof typeof form) => (v: string | boolean) => setForm(f => ({ ...f, [k]: v }))

  async function submit() {
    if (!form.name || !form.email || !form.position) {
      Alert.alert(isEn ? 'Missing fields' : 'Eksik alanlar', isEn ? 'Please fill required fields.' : 'Zorunlu alanları doldurun.')
      return
    }
    if (!form.kvkk) {
      Alert.alert('KVKK', isEn ? 'Please accept the KVKK terms.' : 'KVKK metnini kabul etmeniz gerekiyor.')
      return
    }
    setLoading(true)
    await new Promise(r => setTimeout(r, 1200))
    setLoading(false)
    Alert.alert(isEn ? 'Application Received!' : 'Başvurunuz Alındı!', isEn ? 'We will contact you soon.' : 'En kısa sürede sizinle iletişime geçeceğiz.')
    setForm({ name: '', email: '', phone: '', position: '', info: '', kvkk: false })
  }

  const inputStyle = [styles.input, { backgroundColor: theme.bg, borderColor: theme.border, color: theme.text }]
  const labelStyle = [styles.label, { color: theme.subtext }]

  return (
    <View style={{ flex: 1, backgroundColor: theme.bg }}>
      <AppHeader title={isEn ? 'Career' : 'Kariyer'} showBack onBack={() => navigation.goBack()} />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled">
          <View style={styles.section}>
            <SectionHeader
              title={isEn ? 'Why MedData?' : 'Neden MedData?'}
              sub={isEn ? 'Join a company shaping Turkey\'s health informatics since 1997.' : '1997\'den bu yana Türkiye\'nin sağlık bilişimini şekillendiren bir şirkette yer al.'}
            />
            {benefits.map((b, i) => (
              <Card key={i} style={styles.benefitCard}>
                <View style={styles.benefitRow}>
                  <View style={[styles.benefitIcon, { backgroundColor: Colors.brand + '15' }]}>
                    <Ionicons name={b.icon} size={20} color={Colors.brand} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.benefitTitle, { color: theme.text }]}>{b.title}</Text>
                    <Text style={[styles.benefitDesc, { color: theme.subtext }]}>{b.desc}</Text>
                  </View>
                </View>
              </Card>
            ))}
          </View>

          {/* Application form */}
          <View style={[styles.section, { backgroundColor: theme.bg2 }]}>
            <Text style={[styles.formTitle, { color: theme.text }]}>{isEn ? 'Apply Now' : 'Başvuru Formu'}</Text>

            <Text style={labelStyle}>{isEn ? 'Full Name *' : 'Ad Soyad *'}</Text>
            <TextInput style={inputStyle} value={form.name} onChangeText={set('name')}
              placeholder={isEn ? 'Full Name' : 'Ad Soyad'} placeholderTextColor={theme.placeholder} />

            <Text style={labelStyle}>E-posta *</Text>
            <TextInput style={inputStyle} value={form.email} onChangeText={set('email')}
              placeholder="ornek@email.com" placeholderTextColor={theme.placeholder}
              keyboardType="email-address" autoCapitalize="none" />

            <Text style={labelStyle}>{isEn ? 'Phone *' : 'Telefon *'}</Text>
            <TextInput style={inputStyle} value={form.phone} onChangeText={set('phone')}
              placeholder="5XX XXX XX XX" placeholderTextColor={theme.placeholder} keyboardType="phone-pad" />

            <Text style={labelStyle}>{isEn ? 'Applied Position *' : 'Başvurulan Pozisyon *'}</Text>
            <View style={[styles.pickerWrap, { borderColor: theme.border, backgroundColor: theme.bg }]}>
              <Picker selectedValue={form.position} onValueChange={set('position') as any}
                style={{ color: theme.text }} dropdownIconColor={theme.subtext}>
                <Picker.Item label={isEn ? 'Select Position' : 'Pozisyon Seçiniz'} value="" />
                {positions.map(p => <Picker.Item key={p} label={p} value={p} />)}
              </Picker>
            </View>

            <Text style={labelStyle}>{isEn ? 'Additional Info' : 'Ek Bilgi'}</Text>
            <TextInput style={[inputStyle, styles.textarea]} value={form.info} onChangeText={set('info')}
              placeholder={isEn ? 'About yourself, experience...' : 'Kendiniz hakkında bilgi, deneyimleriniz...'}
              placeholderTextColor={theme.placeholder} multiline numberOfLines={4} textAlignVertical="top" />

            {/* KVKK */}
            <TouchableOpacity onPress={() => set('kvkk')(!form.kvkk)} style={styles.kvkkRow}>
              <View style={[styles.checkbox, { borderColor: theme.border }, form.kvkk && styles.checkboxChecked]}>
                {form.kvkk && <Ionicons name="checkmark" size={14} color="#fff" />}
              </View>
              <Text style={[styles.kvkkText, { color: theme.subtext }]}>
                {isEn ? 'I have read and accept the KVKK Disclosure Text.' : 'KVKK Aydınlatma Metni\'ni okudum, kabul ediyorum.'} *
              </Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={submit} disabled={loading} style={[styles.submitBtn, loading && styles.submitDisabled]}>
              {loading
                ? <ActivityIndicator color="#fff" size="small" />
                : <><Text style={styles.submitText}>{isEn ? 'Submit Application' : 'Başvuruyu Gönder'}</Text><Ionicons name="arrow-forward" size={16} color="#fff" /></>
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
  benefitCard:   { marginBottom: 10 },
  benefitRow:    { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  benefitIcon:   { width: 40, height: 40, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  benefitTitle:  { fontSize: 14, fontWeight: '700', marginBottom: 3 },
  benefitDesc:   { fontSize: 13, lineHeight: 18 },
  formTitle:     { fontSize: 18, fontWeight: '700', marginBottom: 16 },
  label:         { fontSize: 12, fontWeight: '600', marginBottom: 6, marginTop: 12 },
  input:         { borderWidth: 1, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12, fontSize: 14 },
  textarea:      { height: 100, paddingTop: 12 },
  pickerWrap:    { borderWidth: 1, borderRadius: 10, overflow: 'hidden', marginBottom: 4 },
  kvkkRow:       { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginTop: 16 },
  checkbox:      { width: 20, height: 20, borderRadius: 4, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center', marginTop: 1 },
  checkboxChecked: { backgroundColor: Colors.brand, borderColor: Colors.brand },
  kvkkText:      { flex: 1, fontSize: 13, lineHeight: 18 },
  submitBtn:     { marginTop: 20, backgroundColor: Colors.brand, borderRadius: 12, paddingVertical: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8 },
  submitDisabled: { opacity: 0.7 },
  submitText:    { color: '#fff', fontSize: 16, fontWeight: '700' },
})
