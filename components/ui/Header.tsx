import { theme } from "@/theme"
import { Ionicons } from "@expo/vector-icons"
import type React from "react"
import { StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

interface HeaderProps {
  title: string
  showSearch?: boolean
  showMenu?: boolean
  showFilter?: boolean
  onSearchPress?: () => void
  onMenuPress?: () => void
  onFilterPress?: () => void
}

export const Header: React.FC<HeaderProps> = ({
  title,
  showSearch = false,
  showMenu = false,
  showFilter = false,
  onSearchPress,
  onMenuPress,
  onFilterPress,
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
})
