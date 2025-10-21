import { theme } from "@/theme"
import { Ionicons } from "@expo/vector-icons"
import type React from "react"
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

interface HeaderProps {
  title: string
  showSearch?: boolean
  showMenu?: boolean
  showFilter?: boolean
  showAvatar?: boolean
  avatarUrl?: string
  onSearchPress?: () => void
  onMenuPress?: () => void
  onFilterPress?: () => void
  onAvatarPress?: () => void
}

export const Header: React.FC<HeaderProps> = ({
  title,
  showSearch = false,
  showMenu = false,
  showFilter = false,
  showAvatar = true,
  avatarUrl = "https://i.pravatar.cc/150?img=68",
  onSearchPress,
  onMenuPress,
  onFilterPress,
  onAvatarPress,
}) => {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        <View style={styles.actions}>
          {showSearch && (
            <TouchableOpacity onPress={onSearchPress} style={styles.iconButton}>
              <Ionicons name="search" size={24} color={theme.colors.text.primary} />
            </TouchableOpacity>
          )}
          {showFilter && (
            <TouchableOpacity onPress={onFilterPress} style={styles.iconButton}>
              <Ionicons name="filter" size={24} color={theme.colors.text.primary} />
            </TouchableOpacity>
          )}
          {showMenu && (
            <TouchableOpacity onPress={onMenuPress} style={styles.iconButton}>
              <Ionicons name="ellipsis-vertical" size={24} color={theme.colors.text.primary} />
            </TouchableOpacity>
          )}
          {showAvatar && (
            <TouchableOpacity onPress={onAvatarPress} style={styles.avatarButton}>
              <Image source={{ uri: avatarUrl }} style={styles.avatar} />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: theme.colors.white, // Padronizado para branco puro
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[3],
    backgroundColor: theme.colors.white, // Padronizado para branco puro
  },
  title: {
    fontSize: theme.typography.sizes.xl,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.text.primary,
  },
  actions: {
    flexDirection: "row",
    gap: theme.spacing[2],
  },
  iconButton: {
    padding: theme.spacing[2],
  },
  avatarButton: {
    padding: theme.spacing[1],
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: theme.colors.primary,
  },
})
