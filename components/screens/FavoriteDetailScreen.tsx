"use client"

import { theme } from "@/theme"
import { ArrowLeft, Bookmark, Heart, MessageCircle, Share2, Trash2 } from "lucide-react-native"
import { useState } from "react"
import { ActivityIndicator, Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { Toast } from "../ui/Toast"

interface FavoriteDetail {
  id: string
  title: string
  description: string
  imageUrl?: string
  beerImageUrl?: string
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
  likes?: number
  comments?: number
  tags?: string[]
}

interface FavoriteDetailScreenProps {
  favorite?: FavoriteDetail
  onBack?: () => void
  onEdit?: () => void
  onDelete?: () => void
  onToggleFavorite?: (isFavorited: boolean) => void
}

export function FavoriteDetailScreen({
  favorite = {
    id: "1",
    title: "Buzz + Hambúrguer Artesanal",
    description: "O amargor característico da IPA corta a gordura do hambúrguer, enquanto os lúpulos cítricos complementam o queijo e molhos especiais.",
    imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
    beerImageUrl: "https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=400",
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
    createdAt: "15 de outubro, 2025",
    likes: 42,
    comments: 8,
    tags: ["IPA", "Carnes", "Casual"]
  },
  onBack,
  onDelete,
  onToggleFavorite
}: FavoriteDetailScreenProps) {
  const [isFavorited, setIsFavorited] = useState(true)
  const [isLiked, setIsLiked] = useState(false)
  const [likes, setLikes] = useState(favorite.likes || 0)
  const [isLoading, setIsLoading] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState("")

  const handleToggleFavorite = async () => {
    setIsLoading(true)
    await new Promise(resolve => setTimeout(resolve, 800))

    const newFavoritedState = !isFavorited
    setIsFavorited(newFavoritedState)
    setIsLoading(false)

    setToastMessage(newFavoritedState ? "Adicionado aos favoritos! ❤️" : "Removido dos favoritos")
    setShowToast(true)
    setTimeout(() => setShowToast(false), 2500)

    if (onToggleFavorite) {
      onToggleFavorite(newFavoritedState)
    }
  }

  const handleLike = () => {
    setIsLiked(!isLiked)
    setLikes(isLiked ? likes - 1 : likes + 1)
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Toast visible={showToast} message={toastMessage} type="success" />

      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={onBack} style={styles.backButton}>
          <ArrowLeft size={24} color={theme.colors.text.primary} strokeWidth={2} />
        </Pressable>
        <Text style={styles.headerTitle}>Favorito</Text>
        <Pressable onPress={handleToggleFavorite} disabled={isLoading}>
          {isLoading ? (
            <ActivityIndicator size="small" color={theme.colors.primary} />
          ) : (
            <Bookmark
              size={24}
              color={isFavorited ? theme.colors.primary : theme.colors.text.primary}
              fill={isFavorited ? theme.colors.primary : 'none'}
              strokeWidth={2}
            />
          )}
        </Pressable>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Split Images */}
        <View style={styles.splitImageContainer}>
          <View style={styles.imageHalf}>
            <Image source={{ uri: favorite.imageUrl }} style={styles.foodImage} resizeMode="cover" />
            <View style={styles.imageOverlay}>
              <Text style={styles.overlayCategory}>{favorite.dishType}</Text>
              <Text style={styles.overlayTitle}>{favorite.dishName}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.imageHalf}>
            <Image source={{ uri: favorite.beerImageUrl || favorite.imageUrl }} style={styles.beerImage} resizeMode="cover" />
            <View style={styles.imageOverlay}>
              <Text style={styles.overlayCategory}>{favorite.beerType}</Text>
              <Text style={styles.overlayTitle}>{favorite.beerName}</Text>
              <Text style={styles.overlayAbv}>{favorite.beerAbv} ABV</Text>
            </View>
          </View>
        </View>

        {/* Description */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Sobre essa combinação</Text>
          <Text style={styles.description}>{favorite.description}</Text>
        </View>

        {/* Tags */}
        {favorite.tags && favorite.tags.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Características</Text>
            <View style={styles.tagsContainer}>
              {favorite.tags.map((tag: string, index: number) => (
                <View key={index} style={styles.tag}>
                  <Text style={styles.tagText}>{tag}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Beer Details */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Sobre a Cerveja</Text>
          <View style={styles.detailCard}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Nome</Text>
              <Text style={styles.detailValue}>{favorite.beerName}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Estilo</Text>
              <Text style={styles.detailValue}>{favorite.beerType}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Teor Alcoólico</Text>
              <Text style={styles.detailValue}>{favorite.beerAbv}</Text>
            </View>
            {favorite.beerIbu && (
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>IBU</Text>
                <Text style={styles.detailValue}>{favorite.beerIbu}</Text>
              </View>
            )}
          </View>
        </View>

        {/* Food Details */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Sobre o Prato</Text>
          <View style={styles.detailCard}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Prato</Text>
              <Text style={styles.detailValue}>{favorite.dishName}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Categoria</Text>
              <Text style={styles.detailValue}>{favorite.dishType}</Text>
            </View>
          </View>
        </View>

        {/* Serving Info */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Como Servir</Text>
          <View style={styles.detailCard}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Temperatura</Text>
              <Text style={styles.detailValue}>{favorite.servingTemp}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Tipo de copo</Text>
              <Text style={styles.detailValue}>{favorite.glassType}</Text>
            </View>
          </View>
        </View>

        {/* Delete Button */}
        <View style={styles.section}>
          <Pressable style={styles.deleteButton} onPress={onDelete}>
            <Trash2 size={20} color={theme.colors.error} strokeWidth={2} />
            <Text style={styles.deleteButtonText}>Remover dos Favoritos</Text>
          </Pressable>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Fixed Bottom Actions */}
      <View style={styles.bottomActions}>
        <Pressable onPress={handleLike} style={styles.actionButton}>
          <Heart
            size={24}
            color={isLiked ? theme.colors.error : theme.colors.text.secondary}
            fill={isLiked ? theme.colors.error : 'none'}
            strokeWidth={2}
          />
          <Text style={[styles.actionText, isLiked && styles.likedText]}>{likes}</Text>
        </Pressable>

        <Pressable style={styles.actionButton}>
          <MessageCircle size={24} color={theme.colors.text.secondary} strokeWidth={2} />
          <Text style={styles.actionText}>{favorite.comments || 0}</Text>
        </Pressable>

        <Pressable style={styles.actionButton}>
          <Share2 size={24} color={theme.colors.text.secondary} strokeWidth={2} />
        </Pressable>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[3],
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.gray[100],
    backgroundColor: theme.colors.white,
  },
  backButton: {
    padding: theme.spacing[2],
    marginLeft: -theme.spacing[2],
  },
  headerTitle: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.text.primary,
  },

  // Split Images
  splitImageContainer: {
    flexDirection: 'row',
    height: 300,
    marginBottom: theme.spacing[4],
  },
  imageHalf: {
    flex: 1,
    position: 'relative',
  },
  foodImage: {
    width: '100%',
    height: '100%',
  },
  beerImage: {
    width: '100%',
    height: '100%',
  },
  divider: {
    width: 3,
    backgroundColor: theme.colors.white,
  },
  imageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    padding: theme.spacing[3],
  },
  overlayCategory: {
    fontSize: theme.typography.sizes.xs,
    fontWeight: theme.typography.weights.medium,
    color: theme.colors.white + 'CC',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  overlayTitle: {
    fontSize: theme.typography.sizes.base,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.white,
  },
  overlayAbv: {
    fontSize: theme.typography.sizes.xs,
    fontWeight: theme.typography.weights.medium,
    color: theme.colors.white + 'AA',
    marginTop: 2,
  },

  // Sections
  section: {
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[4],
  },
  sectionTitle: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[3],
  },
  description: {
    fontSize: theme.typography.sizes.base,
    lineHeight: 24,
    color: theme.colors.text.secondary,
  },

  // Tags
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing[2],
  },
  tag: {
    backgroundColor: theme.colors.gray[100],
    paddingHorizontal: theme.spacing[3],
    paddingVertical: theme.spacing[2],
    borderRadius: 16,
  },
  tagText: {
    fontSize: theme.typography.sizes.sm,
    fontWeight: theme.typography.weights.medium,
    color: theme.colors.text.secondary,
  },

  // Detail Cards
  detailCard: {
    backgroundColor: theme.colors.gray[50],
    borderRadius: 12,
    padding: theme.spacing[4],
    gap: theme.spacing[3],
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: theme.typography.sizes.sm,
    fontWeight: theme.typography.weights.medium,
    color: theme.colors.text.tertiary,
  },
  detailValue: {
    fontSize: theme.typography.sizes.base,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text.primary,
  },

  // Delete Button
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing[2],
    paddingVertical: theme.spacing[4],
    paddingHorizontal: theme.spacing[5],
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: theme.colors.error,
    backgroundColor: theme.colors.white,
  },
  deleteButtonText: {
    fontSize: theme.typography.sizes.base,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.error,
  },

  // Bottom Actions
  bottomActions: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[4],
    backgroundColor: theme.colors.white,
    borderTopWidth: 1,
    borderTopColor: theme.colors.gray[100],
    gap: theme.spacing[4],
    ...theme.shadows.lg,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[2],
    paddingVertical: theme.spacing[2],
    paddingHorizontal: theme.spacing[3],
    borderRadius: 20,
    backgroundColor: theme.colors.gray[50],
  },
  actionText: {
    fontSize: theme.typography.sizes.base,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text.secondary,
  },
  likedText: {
    color: theme.colors.error,
  },
})
