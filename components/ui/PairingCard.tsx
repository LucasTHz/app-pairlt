import { theme } from "@/theme"
import { Ionicons } from "@expo/vector-icons"
import { Image, Pressable, StyleSheet, Text, View } from "react-native"

interface PairingCardProps {
  title: string
  description: string
  imageUrl?: string
  beerImageUrl?: string // Se fornecido, usa layout split
  badge?: {
    icon: keyof typeof Ionicons.glyphMap
    text: string
    color?: string
  }
  onPress?: () => void
}

export function PairingCard({
  title,
  description,
  imageUrl,
  beerImageUrl,
  badge,
  onPress
}: PairingCardProps) {
  const isSplitLayout = !!beerImageUrl

  return (
    <Pressable
      style={({ pressed }) => [
        styles.container,
        pressed && styles.pressed,
      ]}
      onPress={onPress}
    >
      {/* Image Section - Single or Split */}
      <View style={styles.imageContainer}>
        {isSplitLayout ? (
          // Split Layout (Food | Beer)
          <View style={styles.splitImageContainer}>
            <Image
              source={{ uri: imageUrl }}
              style={styles.splitImage}
              resizeMode="cover"
            />
            <View style={styles.divider} />
            <Image
              source={{ uri: beerImageUrl }}
              style={styles.splitImage}
              resizeMode="cover"
            />
          </View>
        ) : (
          // Single Image
          <>
            {imageUrl ? (
              <Image
                source={{ uri: imageUrl }}
                style={styles.image}
                resizeMode="cover"
              />
            ) : (
              <View style={styles.placeholder}>
                <Ionicons name="beer-outline" size={32} color={theme.colors.text.secondary} />
              </View>
            )}
            <View style={styles.overlay} />
          </>
        )}
      </View>

      {/* Content Section */}
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {title}
        </Text>
        <Text style={styles.description} numberOfLines={2}>
          {description}
        </Text>
      </View>

      {/* Footer Section */}
      <View style={styles.footer}>
        <View style={styles.badgeContainer}>
          {badge && (
            <View style={[styles.badge, { backgroundColor: `${badge.color || theme.colors.primary}15` }]}>
              <Ionicons name={badge.icon} size={14} color={badge.color || theme.colors.primary} />
              <Text style={[styles.badgeText, { color: badge.color || theme.colors.primary }]}>
                {badge.text}
              </Text>
            </View>
          )}
        </View>
        <Ionicons name="chevron-forward" size={18} color={theme.colors.text.secondary} />
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.spacing[3],
    marginBottom: theme.spacing[4],
    overflow: "hidden",
    ...theme.shadows.md,
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  imageContainer: {
    width: "100%",
    height: 160,
    backgroundColor: theme.colors.gray[100],
    position: "relative",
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
    backgroundColor: theme.colors.gray[100],
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.05)",
  },
  splitImageContainer: {
    flexDirection: "row",
    width: "100%",
    height: "100%",
  },
  splitImage: {
    flex: 1,
    height: "100%",
  },
  divider: {
    width: 2,
    backgroundColor: "#FFFFFF",
  },
  content: {
    padding: theme.spacing[4],
    gap: theme.spacing[2],
  },
  title: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text.primary,
    lineHeight: 22,
  },
  description: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.text.secondary,
    lineHeight: 18,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: theme.spacing[4],
    paddingBottom: theme.spacing[4],
  },
  badgeContainer: {
    flex: 1,
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing[1],
    paddingHorizontal: theme.spacing[2],
    paddingVertical: theme.spacing[1],
    borderRadius: theme.spacing[2],
    alignSelf: "flex-start",
  },
  badgeText: {
    fontSize: theme.typography.sizes.xs,
    fontWeight: theme.typography.weights.medium,
  },
})
