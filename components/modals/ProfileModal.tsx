"use client"

import { theme } from "@/theme"
import { router } from "expo-router"
import {
    ChevronRight,
    Heart,
    HelpCircle,
    Info,
    List,
    LogOut,
    Settings,
    X
} from "lucide-react-native"
import { Image, Modal, Pressable, ScrollView, StyleSheet, Text, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

interface ProfileModalProps {
  visible: boolean
  onClose: () => void
}

interface MenuItem {
  icon: any
  label: string
  onPress: () => void
  color?: string
  showChevron?: boolean
}

export function ProfileModal({ visible, onClose }: ProfileModalProps) {
  const menuSections: { title?: string; items: MenuItem[] }[] = [
    {
      items: [
        {
          icon: Heart,
          label: "Meus Favoritos",
          onPress: () => {
            onClose()
            router.push("/(tabs)/favorites")
          },
          showChevron: true,
        },
        {
          icon: List,
          label: "Minha Lista",
          onPress: () => {
            onClose()
            router.push("/(tabs)/my-list")
          },
          showChevron: true,
        },
      ],
    },
    {
      title: "Configurações",
      items: [
        {
          icon: Settings,
          label: "Configurações",
          onPress: () => {
            onClose()
            router.push("/settings")
          },
          showChevron: true,
        },
        {
          icon: HelpCircle,
          label: "Ajuda & Suporte",
          onPress: () => {
            onClose()
            console.log("Abrir ajuda")
          },
          showChevron: true,
        },
        {
          icon: Info,
          label: "Sobre o App",
          onPress: () => {
            onClose()
            console.log("Abrir sobre")
          },
          showChevron: true,
        },
      ],
    },
    {
      items: [
        {
          icon: LogOut,
          label: "Sair",
          onPress: () => {
            onClose()
            console.log("Sair do app")
          },
          color: theme.colors.error,
          showChevron: false,
        },
      ],
    },
  ]

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <SafeAreaView style={styles.container} edges={['top']}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Perfil</Text>
          <Pressable onPress={onClose} style={styles.closeButton}>
            <X size={24} color={theme.colors.text.primary} strokeWidth={2} />
          </Pressable>
        </View>

        <ScrollView style={styles.scrollView}>
          {/* Profile Info */}
          <View style={styles.profileSection}>
            <Image
              source={{ uri: "https://i.pravatar.cc/150?img=68" }}
              style={styles.profileImage}
            />
            <Text style={styles.profileName}>João Silva</Text>
            <Text style={styles.profileEmail}>joao.silva@email.com</Text>

            {/* Stats */}
            <View style={styles.statsContainer}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>24</Text>
                <Text style={styles.statLabel}>Favoritos</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>8</Text>
                <Text style={styles.statLabel}>Minhas Listas</Text>
              </View>
              <View style={styles.statDivider} />
              <View style={styles.statItem}>
                <Text style={styles.statValue}>156</Text>
                <Text style={styles.statLabel}>Descobertas</Text>
              </View>
            </View>
          </View>

          {/* Menu Sections */}
          {menuSections.map((section, sectionIndex) => (
            <View key={sectionIndex} style={styles.menuSection}>
              {section.title && (
                <Text style={styles.sectionTitle}>{section.title}</Text>
              )}
              <View style={styles.menuItems}>
                {section.items.map((item, itemIndex) => (
                  <Pressable
                    key={itemIndex}
                    style={({ pressed }) => [
                      styles.menuItem,
                      pressed && styles.menuItemPressed,
                      itemIndex === section.items.length - 1 && styles.menuItemLast,
                    ]}
                    onPress={item.onPress}
                  >
                    <View style={styles.menuItemLeft}>
                      <View
                        style={[
                          styles.menuItemIconContainer,
                          { backgroundColor: `${item.color || theme.colors.primary}15` },
                        ]}
                      >
                        <item.icon
                          size={20}
                          color={item.color || theme.colors.primary}
                          strokeWidth={2}
                        />
                      </View>
                      <Text
                        style={[
                          styles.menuItemLabel,
                          item.color && { color: item.color },
                        ]}
                      >
                        {item.label}
                      </Text>
                    </View>
                    {item.showChevron && (
                      <ChevronRight
                        size={20}
                        color={theme.colors.text.tertiary}
                        strokeWidth={2}
                      />
                    )}
                  </Pressable>
                ))}
              </View>
            </View>
          ))}

          {/* App Version */}
          <View style={styles.versionContainer}>
            <Text style={styles.versionText}>Versão 1.0.0</Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </Modal>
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
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: theme.colors.text.primary,
  },
  closeButton: {
    padding: theme.spacing[2],
    marginRight: -theme.spacing[2],
  },
  scrollView: {
    flex: 1,
  },
  profileSection: {
    backgroundColor: theme.colors.white,
    alignItems: "center",
    paddingVertical: theme.spacing[6],
    paddingHorizontal: theme.spacing[4],
    marginBottom: theme.spacing[4],
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 3,
    borderColor: theme.colors.primary,
    marginBottom: theme.spacing[3],
  },
  profileName: {
    fontSize: 20,
    fontWeight: "700",
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[1],
  },
  profileEmail: {
    fontSize: 14,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing[4],
  },
  statsContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    paddingTop: theme.spacing[4],
    borderTopWidth: 1,
    borderTopColor: theme.colors.border.light,
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statValue: {
    fontSize: 24,
    fontWeight: "700",
    color: theme.colors.primary,
    marginBottom: theme.spacing[1],
  },
  statLabel: {
    fontSize: 12,
    color: theme.colors.text.secondary,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: theme.colors.border.light,
  },
  menuSection: {
    marginBottom: theme.spacing[4],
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
  menuItems: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.spacing[3],
    marginHorizontal: theme.spacing[4],
    overflow: "hidden",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: theme.spacing[4],
    paddingHorizontal: theme.spacing[4],
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border.light,
  },
  menuItemPressed: {
    backgroundColor: theme.colors.gray[50],
  },
  menuItemLast: {
    borderBottomWidth: 0,
  },
  menuItemLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing[3],
    flex: 1,
  },
  menuItemIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  menuItemLabel: {
    fontSize: 16,
    fontWeight: "500",
    color: theme.colors.text.primary,
  },
  versionContainer: {
    alignItems: "center",
    paddingVertical: theme.spacing[6],
  },
  versionText: {
    fontSize: 12,
    color: theme.colors.text.tertiary,
  },
})
