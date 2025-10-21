"use client"

import { theme } from "@/theme"
import { router } from "expo-router"
import {
    ArrowLeft,
    Bell,
    ChevronRight,
    Globe,
    Palette,
    Shield,
    Trash2,
    type LucideIcon
} from "lucide-react-native"
import { Pressable, ScrollView, StyleSheet, Switch, Text, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

interface SettingItemToggle {
  icon: LucideIcon
  label: string
  type: "toggle"
  value: boolean
  onToggle: (value: boolean) => void
  color?: string
}

interface SettingItemNavigation {
  icon: LucideIcon
  label: string
  type: "navigation"
  value?: string
  onPress: () => void
  color?: string
}

interface SettingItemAction {
  icon: LucideIcon
  label: string
  type: "action"
  onPress: () => void
  color?: string
}

type SettingItem = SettingItemToggle | SettingItemNavigation | SettingItemAction

export default function SettingsScreen() {
  const settingsSections: { title: string; items: SettingItem[] }[] = [
    {
      title: "Preferências",
      items: [
        {
          icon: Bell,
          label: "Notificações",
          type: "toggle" as const,
          value: true,
          onToggle: (value: boolean) => console.log("Notificações:", value),
        },
        {
          icon: Globe,
          label: "Idioma",
          type: "navigation" as const,
          value: "Português (BR)",
          onPress: () => console.log("Abrir seleção de idioma"),
        },
        {
          icon: Palette,
          label: "Tema",
          type: "navigation" as const,
          value: "Claro",
          onPress: () => console.log("Abrir seleção de tema"),
        },
      ],
    },
    {
      title: "Privacidade & Segurança",
      items: [
        {
          icon: Shield,
          label: "Privacidade",
          type: "navigation" as const,
          onPress: () => console.log("Abrir privacidade"),
        },
      ],
    },
    {
      title: "Dados",
      items: [
        {
          icon: Trash2,
          label: "Limpar Cache",
          type: "action" as const,
          onPress: () => console.log("Limpar cache"),
          color: theme.colors.text.secondary,
        },
      ],
    },
  ]

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft size={24} color={theme.colors.text.primary} strokeWidth={2} />
        </Pressable>
        <Text style={styles.headerTitle}>Configurações</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView style={styles.scrollView}>
        {settingsSections.map((section, sectionIndex) => (
          <View key={sectionIndex} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.sectionItems}>
              {section.items.map((item, itemIndex) => (
                <Pressable
                  key={itemIndex}
                  style={({ pressed }) => [
                    styles.item,
                    pressed && item.type !== "toggle" && styles.itemPressed,
                    itemIndex === section.items.length - 1 && styles.itemLast,
                  ]}
                  onPress={item.type === "navigation" || item.type === "action" ? item.onPress : undefined}
                  disabled={item.type === "toggle"}
                >
                  <View style={styles.itemLeft}>
                    <View
                      style={[
                        styles.iconContainer,
                        { backgroundColor: `${item.color || theme.colors.primary}15` },
                      ]}
                    >
                      <item.icon
                        size={20}
                        color={item.color || theme.colors.primary}
                        strokeWidth={2}
                      />
                    </View>
                    <View style={styles.itemTextContainer}>
                      <Text
                        style={[
                          styles.itemLabel,
                          item.color && { color: item.color },
                        ]}
                      >
                        {item.label}
                      </Text>
                      {item.type === "navigation" && item.value && (
                        <Text style={styles.itemValue}>{item.value}</Text>
                      )}
                    </View>
                  </View>
                  <View style={styles.itemRight}>
                    {item.type === "toggle" && (
                      <Switch
                        value={item.value}
                        onValueChange={item.onToggle}
                        trackColor={{
                          false: theme.colors.gray[300],
                          true: theme.colors.primary
                        }}
                        thumbColor="#FFFFFF"
                      />
                    )}
                    {item.type === "navigation" && (
                      <ChevronRight
                        size={20}
                        color={theme.colors.text.tertiary}
                        strokeWidth={2}
                      />
                    )}
                  </View>
                </Pressable>
              ))}
            </View>
          </View>
        ))}

        {/* Bottom spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.gray[50],
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[3],
    backgroundColor: theme.colors.white,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border.light,
  },
  backButton: {
    padding: theme.spacing[2],
    marginLeft: -theme.spacing[2],
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: theme.colors.text.primary,
  },
  headerRight: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  section: {
    marginTop: theme.spacing[6],
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: "600",
    color: theme.colors.text.secondary,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    paddingHorizontal: theme.spacing[4],
    marginBottom: theme.spacing[2],
  },
  sectionItems: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.spacing[3],
    marginHorizontal: theme.spacing[4],
    overflow: "hidden",
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: theme.spacing[4],
    paddingHorizontal: theme.spacing[4],
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border.light,
    minHeight: 60,
  },
  itemPressed: {
    backgroundColor: theme.colors.gray[50],
  },
  itemLast: {
    borderBottomWidth: 0,
  },
  itemLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing[3],
    flex: 1,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  itemTextContainer: {
    flex: 1,
  },
  itemLabel: {
    fontSize: 16,
    fontWeight: "500",
    color: theme.colors.text.primary,
  },
  itemValue: {
    fontSize: 13,
    color: theme.colors.text.secondary,
    marginTop: 2,
  },
  itemRight: {
    marginLeft: theme.spacing[2],
  },
  bottomSpacing: {
    height: theme.spacing[6],
  },
})
