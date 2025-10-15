import { theme } from "@/theme"
import { Ionicons } from "@expo/vector-icons"
import type React from "react"
import { StyleSheet, TouchableOpacity, type ViewStyle } from "react-native"

interface FABProps {
  icon: keyof typeof Ionicons.glyphMap
  onPress: () => void
  style?: ViewStyle
}

export const FAB: React.FC<FABProps> = ({ icon, onPress, style }) => {
  return (
    <TouchableOpacity style={[styles.fab, style]} onPress={onPress} activeOpacity={0.8}>
      <Ionicons name={icon} size={24} color={theme.colors.white} />
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  fab: {
    position: "absolute",
    right: theme.spacing[4],
    bottom: theme.spacing[4],
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: theme.colors.primary,
    justifyContent: "center",
    alignItems: "center",
    ...theme.shadows.lg,
  },
})
