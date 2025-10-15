import { theme } from "@/theme"
import { Ionicons } from "@expo/vector-icons"
import type React from "react"
import { StyleSheet, Text, View } from "react-native"

interface EmptyStateProps {
  icon: keyof typeof Ionicons.glyphMap
  title: string
  message: string
}

export const EmptyState: React.FC<EmptyStateProps> = ({ icon, title, message }) => {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Ionicons name={icon} size={64} color={theme.colors.gray[300]} />
      </View>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: theme.spacing[8],
  },
  iconContainer: {
    marginBottom: theme.spacing[4],
  },
  title: {
    fontSize: theme.typography.sizes.xl,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[2],
    textAlign: "center",
  },
  message: {
    fontSize: theme.typography.sizes.base,
    color: theme.colors.text.secondary,
    textAlign: "center",
    lineHeight: theme.typography.sizes.base * 1.5,
  },
})
