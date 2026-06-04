import React, { useState, useEffect, useRef } from 'react'
import {
  View, Text, ScrollView, StyleSheet, TouchableOpacity,
  Animated, Dimensions,
} from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import { Ionicons } from '@expo/vector-icons'
import { NavigationProp } from '@react-navigation/native'
import { Colors } from '../constants/Colors'
import { STATS, SLIDES, FEATURES } from '../constants/Data'
import { useApp } from '../context/AppContext'
import SectionHeader from '../components/ui/SectionHeader'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import AppHeader from '../components/AppHeader'

const ICON_MAP: Record<string, keyof typeof Ionicons.glyphMap> = {
  flag:    'flag-outline',
  flash:   'flash-outline',
  phone:   'phone-portrait-outline',
  headset: 'headset-outline',
  flask:   'flask-outline',
  refresh: 'refresh-outline',
}

const ICON_COLORS = ['#2563eb', '#d97706', '#7c3aed', '#0d9488', '#16a34a', '#0284c7']

interface Props { navigation: NavigationProp<any> }

export default function HomeScreen({ navigation }: Props) {
  const { lang, theme } = useApp()
  const [slide, setSlide] = useState(0)
  const fadeAnim = useRef(new Animated.Value(1)).current
  const slides   = SLIDES[lang]
  const features = FEATURES[lang]
  const stats    = STATS[lang]

  useEffect(() => {
    const interval = setInterval(() => {
      Animated.timing(fadeAnim, { toValue: 0, duration: 300, useNativeDriver: true }).start(() => {
        setSlide(s => (s + 1) % slides.length)
        Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }).start()
      })
    }, 5000)
    return () => clearInterval(interval)
  }, [slides.length])

  const current = slides[slide]

  return (
    <View style={{ flex: 1, backgroundColor: theme.bg }}>
      <AppHeader />
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* ── Hero ── */}
        <LinearGradient colors={['#060d2e', Colors.navy, '#0e3060']} style={styles.hero}>

          {/* ECG line */}
          <View style={styles.ecgRow}>
            {[0,1,0,2,0,-1,2,-1,0,0,0,1,0,2,0,-1,2,-1,0,0].map((v, i) => (
              <View key={i} style={[styles.ecgDot, { marginTop: v * 4 }]}/>
            ))}
          </View>

          {/* Slide badge */}
          <Animated.View style={{ opacity: fadeAnim }}>
            <View style={styles.badge}>
              <View style={styles.badgeDot}/>
              <Text style={styles.badgeText} numberOfLines={1}>{current.badge}</Text>
            </View>

            <Text style={styles.heroTitle}>{current.title}</Text>
            <Text style={styles.heroSub}>{current.sub}</Text>
          </Animated.View>

          {/* Slide dots */}
          <View style={styles.dotsRow}>
            {slides.map((_, i) => (
              <TouchableOpacity key={i} onPress={() => setSlide(i)}>
                <View style={[styles.dot, i === slide && styles.dotActive]}/>
              </TouchableOpacity>
            ))}
          </View>

          {/* CTAs */}
          <View style={styles.ctaRow}>
            <TouchableOpacity style={styles.ctaPrimary} onPress={() => navigation.navigate('Contact')}>
              <Text style={styles.ctaPrimaryText}>{lang === 'tr' ? 'Demo Talep Et' : 'Request Demo'}</Text>
              <Ionicons name="arrow-forward" size={16} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.ctaOutline} onPress={() => navigation.navigate('Products')}>
              <Text style={styles.ctaOutlineText}>{lang === 'tr' ? 'Ürünleri İncele' : 'Explore Products'}</Text>
            </TouchableOpacity>
          </View>

          {/* Stats */}
          <View style={styles.statsRow}>
            {stats.map((s, i) => (
              <View key={i} style={styles.statItem}>
                <Text style={styles.statN}>{s.n}</Text>
                <Text style={styles.statL}>{s.label}</Text>
              </View>
            ))}
          </View>
        </LinearGradient>

        {/* ── Features ── */}
        <View style={[styles.section, { backgroundColor: theme.bg }]}>
          <SectionHeader title={features.title} sub={features.sub} />
          <View style={styles.featureGrid}>
            {features.items.map((item, i) => (
              <Card key={i} style={styles.featureCard}>
                <View style={[styles.featureIcon, { backgroundColor: ICON_COLORS[i] + '18' }]}>
                  <Ionicons name={ICON_MAP[item.icon] || 'checkmark-circle-outline'} size={24} color={ICON_COLORS[i]} />
                </View>
                <Text style={[styles.featureTitle, { color: theme.text }]}>{item.title}</Text>
                <Text style={[styles.featureDesc, { color: theme.subtext }]}>{item.desc}</Text>
              </Card>
            ))}
          </View>
        </View>

        {/* ── CTA Banner ── */}
        <LinearGradient colors={[Colors.navy, Colors.brand]} style={styles.ctaBanner}>
          <Text style={styles.ctaBannerTitle}>
            {lang === 'tr' ? '237 Sağlık Kuruluşunun Güvendiği Çözüm' : 'Trusted by 237 Healthcare Institutions'}
          </Text>
          <Text style={styles.ctaBannerSub}>
            {lang === 'tr' ? '1997\'den bu yana %100 yerli yazılım' : '100% domestic software since 1997'}
          </Text>
          <Button
            label={lang === 'tr' ? 'Bizimle İletişime Geçin' : 'Get in Touch'}
            onPress={() => navigation.navigate('Contact')}
            style={styles.ctaBannerBtn}
          />
        </LinearGradient>

        <View style={{ height: 32 }} />
      </ScrollView>
    </View>
  )
}

const { width } = Dimensions.get('window')

const styles = StyleSheet.create({
  hero: { paddingTop: 8, paddingHorizontal: 20, paddingBottom: 28 },
  ecgRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20, opacity: 0.2 },
  ecgDot: { width: 3, height: 3, borderRadius: 2, backgroundColor: Colors.brand, marginHorizontal: 2 },
  badge: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: 'rgba(255,255,255,0.1)', alignSelf: 'flex-start',
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)',
    borderRadius: 20, paddingHorizontal: 12, paddingVertical: 6, marginBottom: 16,
  },
  badgeDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: Colors.brandLight },
  badgeText: { fontSize: 12, fontWeight: '700', color: '#bfdbfe', flexShrink: 1 },
  heroTitle: { fontSize: 30, fontWeight: '800', color: '#fff', lineHeight: 38, marginBottom: 12 },
  heroSub:   { fontSize: 15, color: 'rgba(255,255,255,0.65)', lineHeight: 22, marginBottom: 24 },
  dotsRow:   { flexDirection: 'row', gap: 8, marginBottom: 20 },
  dot:       { width: 8, height: 8, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.25)' },
  dotActive: { width: 24, backgroundColor: '#fff' },
  ctaRow:    { flexDirection: 'row', gap: 12, marginBottom: 28, flexWrap: 'wrap' },
  ctaPrimary: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: Colors.brand, borderRadius: 12,
    paddingHorizontal: 20, paddingVertical: 13,
  },
  ctaPrimaryText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  ctaOutline: {
    borderWidth: 2, borderColor: 'rgba(255,255,255,0.3)',
    borderRadius: 12, paddingHorizontal: 20, paddingVertical: 13,
  },
  ctaOutlineText: { color: '#fff', fontWeight: '600', fontSize: 15 },
  statsRow: {
    flexDirection: 'row',
    borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.1)',
    paddingTop: 20, gap: 0,
  },
  statItem: { flex: 1, alignItems: 'center' },
  statN:    { fontSize: 26, fontWeight: '800', color: '#fff', marginBottom: 2 },
  statL:    { fontSize: 11, color: 'rgba(255,255,255,0.5)', textAlign: 'center' },

  section:      { paddingHorizontal: 16, paddingVertical: 32 },
  featureGrid:  { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  featureCard:  { width: (width - 44) / 2, gap: 8 },
  featureIcon:  { width: 44, height: 44, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 4 },
  featureTitle: { fontSize: 14, fontWeight: '700', lineHeight: 20 },
  featureDesc:  { fontSize: 12, lineHeight: 18 },

  ctaBanner:       { marginHorizontal: 16, borderRadius: 20, padding: 24, gap: 8 },
  ctaBannerTitle:  { fontSize: 20, fontWeight: '800', color: '#fff', lineHeight: 28 },
  ctaBannerSub:    { fontSize: 13, color: 'rgba(255,255,255,0.7)', marginBottom: 8 },
  ctaBannerBtn:    { backgroundColor: 'rgba(255,255,255,0.15)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.3)' },
})
