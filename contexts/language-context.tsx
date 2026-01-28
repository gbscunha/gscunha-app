"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { translations, parseMarkdown, type Language, type TranslationStrings } from "@/config"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
  tRaw: (key: string) => string
  tArray: (key: string) => string[]
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

/**
 * Get a nested value from an object using dot notation
 */
function getNestedValue(obj: unknown, path: string): unknown {
  const keys = path.split(".")
  let value = obj
  
  for (const key of keys) {
    if (value && typeof value === "object" && key in value) {
      value = (value as Record<string, unknown>)[key]
    } else {
      return undefined
    }
  }
  
  return value
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")

  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") as Language
    if (savedLanguage && (savedLanguage === "en" || savedLanguage === "pt-BR")) {
      setLanguage(savedLanguage)
    }
  }, [])

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang)
    localStorage.setItem("language", lang)
  }

  /**
   * Get translation with markdown parsing (bold/italic converted to HTML)
   */
  const t = (key: string): string => {
    const value = getNestedValue(translations[language], key)
    if (typeof value === "string") {
      return parseMarkdown(value)
    }
    return key
  }

  /**
   * Get raw translation without markdown parsing
   */
  const tRaw = (key: string): string => {
    const value = getNestedValue(translations[language], key)
    if (typeof value === "string") {
      return value
    }
    return key
  }

  /**
   * Get translation array (for bio paragraphs, cards, etc.)
   */
  const tArray = (key: string): string[] => {
    const value = getNestedValue(translations[language], key)
    if (Array.isArray(value)) {
      return value.map(item => typeof item === "string" ? parseMarkdown(item) : String(item))
    }
    return []
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t, tRaw, tArray }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}

export type { Language, TranslationStrings }
