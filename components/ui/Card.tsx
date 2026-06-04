import { View, StyleSheet, StyleProp, ViewStyle } from 'react-native'
import { useApp } from '../../context/AppContext'

interface Props { children: React.ReactNode; style?: StyleProp<ViewStyle> }

export default function Card({ children, style }: Props) {
  const { theme } = useApp()
  return (
    <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }, style]}>
      {children}
    </View>
  )
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
  },
})
