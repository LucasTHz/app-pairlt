import { theme } from "@/theme"
import type React from "react"
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native"

interface BeerCardProps {
  name: string
  imageUrl?: string
  onPress?: () => void
}

export const BeerCard: React.FC<BeerCardProps> = ({ name, imageUrl, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.imageContainer}>
        {imageUrl ? (
          <Image source={{ uri: imageUrl }} style={styles.image} resizeMode="cover" />
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderIcon}>🍺</Text>
          </View>
        )}
      </View>
      <Text style={styles.name} numberOfLines={2}>
        {name}
      </Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    marginBottom: theme.spacing[4],
  },
  imageContainer: {
    width: "100%",
    aspectRatio: 1,
    borderRadius: theme.borderRadius.lg,
    overflow: "hidden",
    backgroundColor: theme.colors.white,
    ...theme.shadows.md,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  placeholder: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: theme.colors.gray[100], // Padronizado para cinza claro
  },
  placeholderIcon: {
    fontSize: 48,
  },
  name: {
    marginTop: theme.spacing[2],
    fontSize: theme.typography.sizes.sm,
    fontWeight: theme.typography.weights.medium,
    color: theme.colors.text.primary,
    textAlign: "center",
  },
})
