"use client"

import { theme } from "@/theme"
import { Ionicons } from "@expo/vector-icons"
import { Image, Pressable, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

interface FavoriteDetail {
  id: string
  title: string
  description: string
  imageUrl?: string
  beerName: string
  beerType: string
  beerAbv: string
  beerIbu?: string
  dishName: string
  dishType: string
  pairingNotes: string[]
  servingTemp: string
  glassType: string
  createdAt: string
}

interface FavoriteDetailScreenProps {
  favorite?: FavoriteDetail
  onBack?: () => void
  onEdit?: () => void
  onDelete?: () => void
}

export function FavoriteDetailScreen({
  favorite = {
    id: "1",
    title: "Buzz + Hambúrguer Artesanal",
    description: "IPA refrescante que combina perfeitamente com o sabor defumado do hambúrguer e realça as notas cítricas.",
    imageUrl: "https://images.punkapi.com/v2/keg.png",
    beerName: "Buzz",
    beerType: "American IPA",
    beerAbv: "4.5%",
    beerIbu: "60",
    dishName: "Hambúrguer Artesanal",
    dishType: "Carnes",
    pairingNotes: [
      "O amargor da IPA corta a gordura do hambúrguer",
      "Notas cítricas complementam os temperos",
      "Carbonatação limpa o paladar entre as mordidas"
    ],
    servingTemp: "7-10°C",
    glassType: "Copo Tulipa ou Pint",
    createdAt: "15 de outubro, 2025"
  },
  onBack,
  onEdit,
  onDelete
}: FavoriteDetailScreenProps) {
  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={onBack} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={theme.colors.text.primary} />
        </Pressable>
        <Text style={styles.headerTitle}>Detalhes</Text>
        <Pressable onPress={onEdit} style={styles.iconButton}>
          <Ionicons name="create-outline" size={24} color={theme.colors.text.primary} />
        </Pressable>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Image */}
        <View style={styles.heroContainer}>
          {favorite.imageUrl ? (
            <Image
              source={{ uri: favorite.imageUrl }}
              style={styles.heroImage}
              resizeMode="cover"
            />
          ) : (
            <View style={styles.heroPlaceholder}>
              <Ionicons name="beer-outline" size={80} color={theme.colors.text.secondary} />
            </View>
          )}
          <View style={styles.favoriteBadge}>
            <Ionicons name="heart" size={20} color={theme.colors.error} />
          </View>
        </View>

        {/* Title Section */}
        <View style={styles.titleSection}>
          <Text style={styles.title}>{favorite.title}</Text>
          <Text style={styles.date}>{favorite.createdAt}</Text>
          <Text style={styles.description}>{favorite.description}</Text>
        </View>

        {/* Beer Info Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="beer" size={20} color={theme.colors.primary} />
            <Text style={styles.cardTitle}>Cerveja</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Nome</Text>
            <Text style={styles.infoValue}>{favorite.beerName}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Estilo</Text>
            <Text style={styles.infoValue}>{favorite.beerType}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>ABV</Text>
            <Text style={styles.infoValue}>{favorite.beerAbv}</Text>
          </View>
          {favorite.beerIbu && (
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>IBU</Text>
              <Text style={styles.infoValue}>{favorite.beerIbu}</Text>
            </View>
          )}
        </View>

        {/* Dish Info Card */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="restaurant" size={20} color={theme.colors.secondary} />
            <Text style={styles.cardTitle}>Prato</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Nome</Text>
            <Text style={styles.infoValue}>{favorite.dishName}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Categoria</Text>
            <Text style={styles.infoValue}>{favorite.dishType}</Text>
          </View>
        </View>

        {/* Pairing Notes */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="bulb" size={20} color={theme.colors.accent} />
            <Text style={styles.cardTitle}>Por que funciona</Text>
          </View>
          <View style={styles.notesList}>
            {favorite.pairingNotes.map((note, index) => (
              <View key={index} style={styles.noteItem}>
                <View style={styles.noteBullet} />
                <Text style={styles.noteText}>{note}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Serving Info */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="information-circle" size={20} color={theme.colors.info} />
            <Text style={styles.cardTitle}>Como servir</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Temperatura</Text>
            <Text style={styles.infoValue}>{favorite.servingTemp}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Tipo de copo</Text>
            <Text style={styles.infoValue}>{favorite.glassType}</Text>
          </View>
        </View>

        {/* Actions */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.deleteButton}
            onPress={onDelete || (() => {})}
            activeOpacity={0.7}
          >
            <Ionicons name="trash-outline" size={20} color={theme.colors.error} />
            <Text style={styles.deleteButtonText}>Remover dos Favoritos</Text>
          </TouchableOpacity>
        </View>

        {/* Bottom spacing */}
        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[4],
    backgroundColor: theme.colors.white,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border.light,
  },
  backButton: {
    padding: theme.spacing[2],
    marginLeft: -theme.spacing[2],
  },
  headerTitle: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text.primary,
  },
  iconButton: {
    padding: theme.spacing[2],
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: theme.spacing[8],
  },
  heroContainer: {
    width: "100%",
    height: 280,
    backgroundColor: theme.colors.white,
    position: "relative",
  },
  heroImage: {
    width: "100%",
    height: "100%",
  },
  heroPlaceholder: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: theme.colors.gray[100],
  },
  favoriteBadge: {
    position: "absolute",
    top: theme.spacing[4],
    right: theme.spacing[4],
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.white,
    justifyContent: "center",
    alignItems: "center",
    ...theme.shadows.md,
  },
  titleSection: {
    padding: theme.spacing[5],
    backgroundColor: theme.colors.white,
    marginBottom: theme.spacing[3],
  },
  title: {
    fontSize: theme.typography.sizes.xl,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[2],
    lineHeight: 28,
  },
  date: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.text.tertiary,
    marginBottom: theme.spacing[3],
  },
  description: {
    fontSize: theme.typography.sizes.base,
    color: theme.colors.text.secondary,
    lineHeight: 22,
  },
  card: {
    backgroundColor: theme.colors.white,
    marginHorizontal: theme.spacing[4],
    marginBottom: theme.spacing[3],
    padding: theme.spacing[4],
    borderRadius: theme.spacing[3],
    ...theme.shadows.md,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing[2],
    marginBottom: theme.spacing[4],
    paddingBottom: theme.spacing[3],
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border.light,
  },
  cardTitle: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text.primary,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: theme.spacing[2],
  },
  infoLabel: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.text.secondary,
  },
  infoValue: {
    fontSize: theme.typography.sizes.sm,
    fontWeight: theme.typography.weights.medium,
    color: theme.colors.text.primary,
  },
  notesList: {
    gap: theme.spacing[3],
  },
  noteItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: theme.spacing[3],
  },
  noteBullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: theme.colors.accent,
    marginTop: 7,
  },
  noteText: {
    flex: 1,
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.text.secondary,
    lineHeight: 20,
  },
  actions: {
    paddingHorizontal: theme.spacing[4],
    marginTop: theme.spacing[2],
  },
  deleteButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.spacing[2],
    borderColor: theme.colors.error,
    borderWidth: 1.5,
    borderRadius: theme.spacing[3],
    paddingVertical: theme.spacing[4],
    paddingHorizontal: theme.spacing[5],
    backgroundColor: theme.colors.white,
  },
  deleteButtonText: {
    fontSize: theme.typography.sizes.base,
    fontWeight: theme.typography.weights.medium,
    color: theme.colors.error,
  },
  bottomSpacer: {
    height: theme.spacing[4],
  },
})
