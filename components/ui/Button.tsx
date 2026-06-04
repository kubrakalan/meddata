import { TouchableOpacity, Text, StyleSheet, ActivityIndicator, StyleProp, ViewStyle } from 'react-native'
import { Colors } from '../../constants/Colors'

interface Props {
  label: string
  onPress: () => void
  variant?: 'primary' | 'outline' | 'ghost'
  loading?: boolean
  style?: StyleProp<ViewStyle>
  small?: boolean
}

export default function Button({ label, onPress, variant = 'primary', loading, style, small }: Props) {
  const isPrimary = variant === 'primary'
  const isOutline = variant === 'outline'

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      disabled={loading}
      style={[
        styles.base,
        small && styles.small,
        isPrimary && styles.primary,
        isOutline && styles.outline,
        style,
      ]}>
      {loading
        ? <ActivityIndicator color={isPrimary ? '#fff' : Colors.brand} size="small" />
        : <Text style={[styles.label, isPrimary && styles.labelPrimary, isOutline && styles.labelOutline, small && styles.labelSmall]}>
            {label}
          </Text>
      }
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  base: {
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  small: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8 },
  primary: { backgroundColor: Colors.brand },
  outline: { borderWidth: 2, borderColor: Colors.brand },
  label: { fontSize: 15, fontWeight: '700', color: Colors.brand },
  labelPrimary: { color: '#fff' },
  labelOutline: { color: Colors.brand },
  labelSmall: { fontSize: 13 },
})
