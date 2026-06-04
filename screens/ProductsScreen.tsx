import React, { useState } from 'react'
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Dimensions } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { Colors } from '../constants/Colors'
import { PRODUCTS } from '../constants/Data'
import { useApp } from '../context/AppContext'
import SectionHeader from '../components/ui/SectionHeader'
import Card from '../components/ui/Card'
import AppHeader from '../components/AppHeader'

const PRODUCT_ICONS: Record<string, keyof typeof Ionicons.glyphMap> = {
  business:       'business-outline',
  settings:       'settings-outline',
  'phone-portrait': 'phone-portrait-outline',
}

export default function ProductsScreen() {
  const { lang, theme } = useApp()
  const [active, setActive] = useState(0)
  const products = PRODUCTS[lang]
  const tab = products[active]

  return (
    <View style={{ flex: 1, backgroundColor: theme.bg }}>
      <AppHeader />
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={[styles.section, { backgroundColor: theme.bg }]}>
          <SectionHeader
            title={lang === 'tr' ? 'Ürünlerimiz' : 'Our Products'}
            sub={lang === 'tr'
              ? 'Sağlık sektörünün her ihtiyacına yönelik modüler ve entegre yazılım çözümleri.'
              : 'Modular and integrated software solutions for every need of the healthcare sector.'}
          />

          {/* Tab bar */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabScroll} contentContainerStyle={styles.tabContent}>
            {products.map((p, i) => (
              <TouchableOpacity key={p.id} onPress={() => setActive(i)}
                style={[styles.tab, i === active && styles.tabActive, { borderColor: theme.border }]}>
                <Ionicons
                  name={PRODUCT_ICONS[p.icon] || 'cube-outline'}
                  size={16}
                  color={i === active ? '#fff' : theme.subtext}
                  style={{ marginRight: 6 }}
                />
                <Text style={[styles.tabText, { color: i === active ? '#fff' : theme.subtext }]}>
                  {p.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Tab content */}
          <Card style={styles.productCard}>
            {/* Icon */}
            <View style={styles.productIconWrap}>
              <Ionicons name={PRODUCT_ICONS[tab.icon] || 'cube-outline'} size={32} color={Colors.brand} />
            </View>
            <Text style={[styles.productTitle, { color: theme.text }]}>{tab.title}</Text>
            <Text style={[styles.productSub, { color: Colors.brand }]}>{tab.sub}</Text>

            {/* Features list */}
            <View style={styles.featuresList}>
              {tab.features.map((f, i) => (
                <View key={i} style={styles.featureRow}>
                  <View style={styles.featureDot}/>
                  <Text style={[styles.featureText, { color: theme.subtext }]}>{f}</Text>
                </View>
              ))}
            </View>
          </Card>
        </View>

        {/* Product cards overview */}
        <View style={[styles.section, { backgroundColor: theme.bg2 }]}>
          <Text style={[styles.overviewTitle, { color: theme.text }]}>
            {lang === 'tr' ? 'Tüm Çözümler' : 'All Solutions'}
          </Text>
          {products.map((p, i) => (
            <TouchableOpacity key={p.id} onPress={() => setActive(i)}>
              <Card style={[styles.overviewCard, i === active && styles.overviewCardActive]}>
                <View style={styles.overviewRow}>
                  <View style={[styles.overviewIcon, { backgroundColor: Colors.brand + '18' }]}>
                    <Ionicons name={PRODUCT_ICONS[p.icon] || 'cube-outline'} size={22} color={Colors.brand} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.overviewLabel, { color: theme.text }]}>{p.label}</Text>
                    <Text style={[styles.overviewSub, { color: theme.subtext }]} numberOfLines={2}>{p.sub}</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={18} color={theme.subtext} />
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
  section:     { padding: 16 },
  tabScroll:   { marginBottom: 16 },
  tabContent:  { gap: 8, paddingRight: 8 },
  tab: {
    flexDirection: 'row', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 10,
    borderRadius: 10, borderWidth: 1,
    backgroundColor: 'transparent',
  },
  tabActive:  { backgroundColor: Colors.brand, borderColor: Colors.brand },
  tabText:    { fontSize: 14, fontWeight: '600' },
  productCard: { gap: 12, marginTop: 4 },
  productIconWrap: {
    width: 60, height: 60, borderRadius: 16,
    backgroundColor: Colors.brand + '15',
    alignItems: 'center', justifyContent: 'center',
    marginBottom: 4,
  },
  productTitle: { fontSize: 20, fontWeight: '800', lineHeight: 26 },
  productSub:   { fontSize: 14, fontWeight: '600', lineHeight: 20 },
  featuresList: { gap: 10, marginTop: 4 },
  featureRow:   { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  featureDot:   { width: 7, height: 7, borderRadius: 4, backgroundColor: Colors.brand, marginTop: 5 },
  featureText:  { fontSize: 14, lineHeight: 20, flex: 1 },
  overviewTitle:  { fontSize: 16, fontWeight: '700', marginBottom: 12 },
  overviewCard:   { marginBottom: 10 },
  overviewCardActive: { borderColor: Colors.brand, borderWidth: 2 },
  overviewRow:  { flexDirection: 'row', alignItems: 'center', gap: 12 },
  overviewIcon: { width: 46, height: 46, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  overviewLabel:  { fontSize: 15, fontWeight: '700', marginBottom: 2 },
  overviewSub:    { fontSize: 12, lineHeight: 18 },
})
