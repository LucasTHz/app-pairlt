"use client"

import { theme } from "@/theme"
import { router, useLocalSearchParams } from "expo-router"
import { ArrowLeft, Bookmark, Heart, MessageCircle, Share2 } from "lucide-react-native"
import { useState } from "react"
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

export default function PairingDetailScreen() {
  const params = useLocalSearchParams()

  // Parse data from params
  const pairing = {
    id: params.id as string,
    user: {
      name: params.userName as string,
      avatar: params.userAvatar as string,
    },
    beer: {
      name: params.beerName as string,
      type: params.beerType as string,
      abv: params.beerAbv as string,
    },
    food: {
      name: params.foodName as string,
      category: params.foodCategory as string,
    },
    matchScore: parseInt(params.matchScore as string),
    description: params.description as string,
    imageUrl: params.imageUrl as string,
    beerImageUrl: params.beerImageUrl as string,
    likes: parseInt(params.likes as string),
    comments: parseInt(params.comments as string),
    timestamp: params.timestamp as string,
    tags: JSON.parse(params.tags as string),
  }

  const [isLiked, setIsLiked] = useState(false)
  const [isSaved, setIsSaved] = useState(false)
  const [likes, setLikes] = useState(pairing.likes)

  const handleLike = () => {
    setIsLiked(!isLiked)
    setLikes(isLiked ? likes - 1 : likes + 1)
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft size={24} color={theme.colors.text.primary} strokeWidth={2} />
        </Pressable>
        <Text style={styles.headerTitle}>Pairing</Text>
        <Pressable onPress={() => setIsSaved(!isSaved)}>
          <Bookmark
            size={24}
            color={isSaved ? theme.colors.primary : theme.colors.text.primary}
            fill={isSaved ? theme.colors.primary : 'none'}
            strokeWidth={2}
          />
        </Pressable>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* User Info */}
        <View style={styles.userSection}>
          <Image source={{ uri: pairing.user.avatar }} style={styles.avatar} />
          <View>
            <Text style={styles.userName}>{pairing.user.name}</Text>
            <Text style={styles.timestamp}>{pairing.timestamp}</Text>
          </View>
        </View>

        {/* Split Images */}
        <View style={styles.splitImageContainer}>
          <View style={styles.imageHalf}>
            <Image source={{ uri: pairing.imageUrl }} style={styles.foodImage} resizeMode="cover" />
            <View style={styles.imageOverlay}>
              <Text style={styles.overlayCategory}>{pairing.food.category}</Text>
              <Text style={styles.overlayTitle}>{pairing.food.name}</Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.imageHalf}>
            <Image source={{ uri: pairing.beerImageUrl || pairing.imageUrl }} style={styles.beerImage} resizeMode="cover" />
            <View style={styles.imageOverlay}>
              <Text style={styles.overlayCategory}>{pairing.beer.type}</Text>
              <Text style={styles.overlayTitle}>{pairing.beer.name}</Text>
              <Text style={styles.overlayAbv}>{pairing.beer.abv} ABV</Text>
            </View>
          </View>
        </View>

        {/* Description */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Sobre essa combinação</Text>
          <Text style={styles.description}>{pairing.description}</Text>
        </View>

        {/* Tags */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Características</Text>
          <View style={styles.tagsContainer}>
            {pairing.tags.map((tag: string, index: number) => (
              <View key={index} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Beer Details */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Sobre a Cerveja</Text>
          <View style={styles.detailCard}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Nome</Text>
              <Text style={styles.detailValue}>{pairing.beer.name}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Estilo</Text>
              <Text style={styles.detailValue}>{pairing.beer.type}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Teor Alcoólico</Text>
              <Text style={styles.detailValue}>{pairing.beer.abv}</Text>
            </View>
          </View>
        </View>

        {/* Food Details */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Sobre o Prato</Text>
          <View style={styles.detailCard}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Prato</Text>
              <Text style={styles.detailValue}>{pairing.food.name}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Categoria</Text>
              <Text style={styles.detailValue}>{pairing.food.category}</Text>
            </View>
          </View>
        </View>

        {/* Comments Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Comentários ({pairing.comments})</Text>

          {/* Comment 1 */}
          <View style={styles.commentItem}>
            <Image
              source={{ uri: "https://i.pravatar.cc/150?img=10" }}
              style={styles.commentAvatar}
            />
            <View style={styles.commentContent}>
              <View style={styles.commentHeader}>
                <Text style={styles.commentAuthor}>Carlos Mendes</Text>
                <Text style={styles.commentTime}>1h atrás</Text>
              </View>
              <Text style={styles.commentText}>
                Experimentei essa combinação ontem e foi sensacional! A IPA realmente equilibra muito bem com o hambúrguer 🍺🍔
              </Text>
              <View style={styles.commentActions}>
                <Pressable style={styles.commentAction}>
                  <Heart size={14} color={theme.colors.text.tertiary} strokeWidth={2} />
                  <Text style={styles.commentActionText}>12</Text>
                </Pressable>
                <Pressable style={styles.commentAction}>
                  <MessageCircle size={14} color={theme.colors.text.tertiary} strokeWidth={2} />
                  <Text style={styles.commentActionText}>Responder</Text>
                </Pressable>
              </View>
            </View>
          </View>

          {/* Comment 2 */}
          <View style={styles.commentItem}>
            <Image
              source={{ uri: "https://i.pravatar.cc/150?img=20" }}
              style={styles.commentAvatar}
            />
            <View style={styles.commentContent}>
              <View style={styles.commentHeader}>
                <Text style={styles.commentAuthor}>Ana Paula</Text>
                <Text style={styles.commentTime}>3h atrás</Text>
              </View>
              <Text style={styles.commentText}>
                Alguém já tentou com uma APA? Será que funciona tão bem quanto?
              </Text>
              <View style={styles.commentActions}>
                <Pressable style={styles.commentAction}>
                  <Heart size={14} color={theme.colors.text.tertiary} strokeWidth={2} />
                  <Text style={styles.commentActionText}>5</Text>
                </Pressable>
                <Pressable style={styles.commentAction}>
                  <MessageCircle size={14} color={theme.colors.text.tertiary} strokeWidth={2} />
                  <Text style={styles.commentActionText}>Responder</Text>
                </Pressable>
              </View>

              {/* Reply */}
              <View style={styles.replyItem}>
                <Image
                  source={{ uri: "https://i.pravatar.cc/150?img=15" }}
                  style={styles.replyAvatar}
                />
                <View style={styles.replyContent}>
                  <View style={styles.commentHeader}>
                    <Text style={styles.commentAuthor}>Roberto Lima</Text>
                    <Text style={styles.commentTime}>2h atrás</Text>
                  </View>
                  <Text style={styles.commentText}>
                    Sim! APA também funciona super bem. Menos amargor mas ainda mantém o equilíbrio 👌
                  </Text>
                  <View style={styles.commentActions}>
                    <Pressable style={styles.commentAction}>
                      <Heart size={14} color={theme.colors.text.tertiary} strokeWidth={2} />
                      <Text style={styles.commentActionText}>8</Text>
                    </Pressable>
                    <Pressable style={styles.commentAction}>
                      <MessageCircle size={14} color={theme.colors.text.tertiary} strokeWidth={2} />
                      <Text style={styles.commentActionText}>Responder</Text>
                    </Pressable>
                  </View>
                </View>
              </View>
            </View>
          </View>

          {/* Comment 3 */}
          <View style={styles.commentItem}>
            <Image
              source={{ uri: "https://i.pravatar.cc/150?img=25" }}
              style={styles.commentAvatar}
            />
            <View style={styles.commentContent}>
              <View style={styles.commentHeader}>
                <Text style={styles.commentAuthor}>Fernanda Santos</Text>
                <Text style={styles.commentTime}>1d atrás</Text>
              </View>
              <Text style={styles.commentText}>
                Melhor dica que já recebi! Obrigada por compartilhar ❤️
              </Text>
              <View style={styles.commentActions}>
                <Pressable style={styles.commentAction}>
                  <Heart size={14} color={theme.colors.error} fill={theme.colors.error} strokeWidth={2} />
                  <Text style={[styles.commentActionText, { color: theme.colors.error }]}>24</Text>
                </Pressable>
                <Pressable style={styles.commentAction}>
                  <MessageCircle size={14} color={theme.colors.text.tertiary} strokeWidth={2} />
                  <Text style={styles.commentActionText}>Responder</Text>
                </Pressable>
              </View>
            </View>
          </View>

          {/* Load More Button */}
          <Pressable style={styles.loadMoreButton}>
            <Text style={styles.loadMoreText}>Ver mais comentários</Text>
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
          <Text style={styles.actionText}>{pairing.comments}</Text>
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

  // User Section
  userSection: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing[4],
    gap: theme.spacing[3],
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    borderWidth: 2,
    borderColor: theme.colors.primary + '20',
  },
  userName: {
    fontSize: theme.typography.sizes.base,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.text.primary,
  },
  timestamp: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.text.tertiary,
    marginTop: 2,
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

  // Comments
  commentItem: {
    flexDirection: 'row',
    gap: theme.spacing[3],
    marginBottom: theme.spacing[4],
  },
  commentAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  commentContent: {
    flex: 1,
  },
  commentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.spacing[1],
  },
  commentAuthor: {
    fontSize: theme.typography.sizes.sm,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text.primary,
  },
  commentTime: {
    fontSize: theme.typography.sizes.xs,
    color: theme.colors.text.tertiary,
  },
  commentText: {
    fontSize: theme.typography.sizes.sm,
    lineHeight: 20,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing[2],
  },
  commentActions: {
    flexDirection: 'row',
    gap: theme.spacing[4],
  },
  commentAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[1],
  },
  commentActionText: {
    fontSize: theme.typography.sizes.xs,
    fontWeight: theme.typography.weights.medium,
    color: theme.colors.text.tertiary,
  },
  replyItem: {
    flexDirection: 'row',
    gap: theme.spacing[2],
    marginTop: theme.spacing[3],
    paddingLeft: theme.spacing[4],
    borderLeftWidth: 2,
    borderLeftColor: theme.colors.gray[200],
  },
  replyAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
  },
  replyContent: {
    flex: 1,
  },
  loadMoreButton: {
    alignItems: 'center',
    paddingVertical: theme.spacing[3],
    marginTop: theme.spacing[2],
  },
  loadMoreText: {
    fontSize: theme.typography.sizes.sm,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.primary,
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
