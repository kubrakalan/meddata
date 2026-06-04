import React, { createContext, useContext, useState, useEffect } from 'react'
import { useColorScheme } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { getTheme, ThemeColors } from '../constants/Colors'

type Lang = 'tr' | 'en'

interface AppContextType {
  lang: Lang
  setLang: (l: Lang) => void
  dark: boolean
  setDark: (d: boolean) => void
  theme: ThemeColors
}

const AppContext = createContext<AppContextType>({
  lang: 'tr',
  setLang: () => {},
  dark: false,
  setDark: () => {},
  theme: getTheme(false),
})

export function AppProvider({ children }: { children: React.ReactNode }) {
  const systemDark = useColorScheme() === 'dark'
  const [lang, setLangState] = useState<Lang>('tr')
  const [dark, setDarkState] = useState(systemDark)

  useEffect(() => {
    AsyncStorage.multiGet(['lang', 'dark']).then(pairs => {
      const l = pairs[0][1] as Lang | null
      const d = pairs[1][1]
      if (l) setLangState(l)
      if (d !== null) setDarkState(d === 'true')
    })
  }, [])

  const setLang = (l: Lang) => { setLangState(l); AsyncStorage.setItem('lang', l) }
  const setDark = (d: boolean) => { setDarkState(d); AsyncStorage.setItem('dark', String(d)) }

  return (
    <AppContext.Provider value={{ lang, setLang, dark, setDark, theme: getTheme(dark) }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => useContext(AppContext)
