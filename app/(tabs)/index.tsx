"use client"

import { theme } from "@/theme"
import { router } from "expo-router"
import { Bookmark, Heart, MessageCircle, Share2 } from "lucide-react-native"
import { useState } from "react"
import { FlatList, Image, Pressable, StyleSheet, Text, View } from "react-native"
import { ProfileModal } from "../../components/modals/ProfileModal"
import { Header } from "../../components/ui/Header"

interface FeedItem {
  id: string
  user: {
    name: string
    avatar: string
    level: string
  }
  beer: {
    name: string
    type: string
    abv: string
  }
  food: {
    name: string
    category: string
  }
  matchScore: number
  description: string
  imageUrl: string
  beerImageUrl?: string
  likes: number
  comments: number
  isLiked: boolean
  isSaved: boolean
  timestamp: string
  tags: string[]
}

export default function HomeScreen() {
  const [profileModalVisible, setProfileModalVisible] = useState(false)
  const [feedItems, setFeedItems] = useState<FeedItem[]>([
    {
      id: "1",
      user: {
        name: "João Silva",
        avatar: "https://i.pravatar.cc/150?img=1",
        level: "Expert"
      },
      beer: {
        name: "Punk IPA",
        type: "American IPA",
        abv: "5.6%"
      },
      food: {
        name: "Hambúrguer Gourmet",
        category: "Carnes"
      },
      matchScore: 92,
      description: "O amargor característico da IPA corta a gordura do hambúrguer, enquanto os lúpulos cítricos complementam o queijo e molhos especiais.",
      imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
      beerImageUrl: "https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=400",
      likes: 42,
      comments: 8,
      isLiked: false,
      isSaved: false,
      timestamp: "2h atrás",
      tags: ["IPA", "Carnes", "Casual"]
    },
    {
      id: "2",
      user: {
        name: "Maria Costa",
        avatar: "https://i.pravatar.cc/150?img=5",
        level: "Sommelier"
      },
      beer: {
        name: "Chocolate Stout",
        type: "Imperial Stout",
        abv: "8.5%"
      },
      food: {
        name: "Brownie de Chocolate",
        category: "Sobremesas"
      },
      matchScore: 98,
      description: "Uma harmonia perfeita! Os sabores torrados e achocolatados da Stout se fundem com o brownie, criando uma experiência sensorial única.",
      imageUrl: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800",
      beerImageUrl: "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=400",
      likes: 89,
      comments: 15,
      isLiked: true,
      isSaved: true,
      timestamp: "5h atrás",
      tags: ["Stout", "Sobremesas", "Intenso"]
    },
    {
      id: "3",
      user: {
        name: "Pedro Santos",
        avatar: "https://i.pravatar.cc/150?img=3",
        level: "Iniciante"
      },
      beer: {
        name: "Bohemian Pilsner",
        type: "Czech Pilsner",
        abv: "4.8%"
      },
      food: {
        name: "Sushi Variado",
        category: "Frutos do Mar"
      },
      matchScore: 85,
      description: "A leveza e o frescor da Pilsen não mascaram os sabores delicados do peixe, criando uma combinação refrescante e equilibrada.",
      imageUrl: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800",
      beerImageUrl: "https://images.unsplash.com/photo-1618885472179-5e474019f2a9?w=400",
      likes: 67,
      comments: 12,
      isLiked: false,
      isSaved: false,
      timestamp: "1d atrás",
      tags: ["Pilsner", "Frutos do Mar", "Leve"]
    },
  ])

  const handleLike = (id: string) => {
    setFeedItems(items =>
      items.map(item =>
        item.id === id ? { ...item, isLiked: !item.isLiked, likes: item.isLiked ? item.likes - 1 : item.likes + 1 } : item
      )
    )
  }

  const handleSave = (id: string) => {
    setFeedItems(items =>
      items.map(item =>
        item.id === id ? { ...item, isSaved: !item.isSaved } : item
      )
    )
  }

  const handleCardPress = (item: FeedItem) => {
    router.push({
      pathname: '/pairing-detail',
      params: {
        id: item.id,
        userName: item.user.name,
        userAvatar: item.user.avatar,
        beerName: item.beer.name,
        beerType: item.beer.type,
        beerAbv: item.beer.abv,
        foodName: item.food.name,
        foodCategory: item.food.category,
        matchScore: item.matchScore.toString(),
        description: item.description,
        imageUrl: item.imageUrl,
        beerImageUrl: item.beerImageUrl || item.imageUrl,
        likes: item.likes.toString(),
        comments: item.comments.toString(),
        timestamp: item.timestamp,
        tags: JSON.stringify(item.tags),
      },
    })
  }

  const renderFeedItem = ({ item }: { item: FeedItem }) => (
    <View style={styles.pairingCard}>
      {/* Header with User */}
      <View style={styles.cardHeader}>
        <View style={styles.userSection}>
          <Image source={{ uri: item.user.avatar }} style={styles.avatar} />
          <Text style={styles.userName}>{item.user.name}</Text>
        </View>
      </View>

      {/* Split Image Section */}
      <Pressable style={styles.splitImageContainer} onPress={() => handleCardPress(item)}>
        <View style={styles.imageHalf}>
          <Image source={{ uri: item.imageUrl }} style={styles.foodImage} resizeMode="cover" />
          <View style={styles.imageOverlay}>
            <Text style={styles.overlayCategory}>{item.food.category}</Text>
            <Text style={styles.overlayTitle}>{item.food.name}</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.imageHalf}>
          <Image source={{ uri: item.beerImageUrl || item.imageUrl }} style={styles.beerImage} resizeMode="cover" />
          <View style={styles.imageOverlay}>
            <Text style={styles.overlayCategory}>{item.beer.type}</Text>
            <Text style={styles.overlayTitle}>{item.beer.name}</Text>
            <Text style={styles.overlayAbv}>{item.beer.abv} ABV</Text>
          </View>
        </View>
      </Pressable>

      {/* Description */}
      <View style={styles.descriptionSection}>
        <Text style={styles.description}>{item.description}</Text>
      </View>

      {/* Tags */}
      <View style={styles.tagsContainer}>
        {item.tags.map((tag: string, index: number) => (
          <View key={index} style={styles.tag}>
            <Text style={styles.tagText}>{tag}</Text>
          </View>
        ))}
      </View>

      {/* Actions Bar */}
      <View style={styles.actionsBar}>
        <Pressable onPress={() => handleLike(item.id)} style={styles.actionBtn}>
          <Heart
            size={22}
            color={item.isLiked ? theme.colors.error : theme.colors.text.secondary}
            fill={item.isLiked ? theme.colors.error : 'none'}
            strokeWidth={2}
          />
          <Text style={[styles.actionCount, item.isLiked && styles.likedCount]}>{item.likes}</Text>
        </Pressable>

        <Pressable style={styles.actionBtn}>
          <MessageCircle size={22} color={theme.colors.text.secondary} strokeWidth={2} />
          <Text style={styles.actionCount}>{item.comments}</Text>
        </Pressable>

        <Pressable style={styles.actionBtn}>
          <Share2 size={22} color={theme.colors.text.secondary} strokeWidth={2} />
        </Pressable>

        <View style={styles.spacer} />

        <Pressable onPress={() => handleSave(item.id)} style={styles.actionBtn}>
          <Bookmark
            size={22}
            color={item.isSaved ? theme.colors.primary : theme.colors.text.secondary}
            fill={item.isSaved ? theme.colors.primary : 'none'}
            strokeWidth={2}
          />
        </Pressable>

        <Text style={styles.timestamp}>{item.timestamp}</Text>
      </View>
    </View>
  )

  return (
    <View style={styles.container}>
      <Header
        title="Pairings"
        showSearch
        onSearchPress={() => {}}
        onAvatarPress={() => setProfileModalVisible(true)}
      />

      <FlatList
        data={feedItems}
        renderItem={renderFeedItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />

      <ProfileModal
        visible={profileModalVisible}
        onClose={() => setProfileModalVisible(false)}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.gray[50],
  },
  listContent: {
    padding: theme.spacing[4],
  },

  // Card Styles
  pairingCard: {
    backgroundColor: theme.colors.white,
    borderRadius: 16,
    marginBottom: theme.spacing[4],
    overflow: 'hidden',
    ...theme.shadows.lg,
  },

  // Header Section
  cardHeader: {
    padding: theme.spacing[4],
    paddingBottom: theme.spacing[3],
  },
  userSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[3],
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: theme.colors.primary + '20',
  },
  userName: {
    fontSize: theme.typography.sizes.base,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.text.primary,
  },

  // Split Image Section
  splitImageContainer: {
    flexDirection: 'row',
    height: 200,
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
    fontSize: theme.typography.sizes.sm,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.white,
  },
  overlayAbv: {
    fontSize: theme.typography.sizes.xs,
    fontWeight: theme.typography.weights.medium,
    color: theme.colors.white + 'AA',
    marginTop: 2,
  },

  // Description Section
  descriptionSection: {
    padding: theme.spacing[4],
  },
  description: {
    fontSize: theme.typography.sizes.sm,
    lineHeight: 20,
    color: theme.colors.text.secondary,
  },

  // Tags
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing[2],
    paddingHorizontal: theme.spacing[4],
    paddingBottom: theme.spacing[3],
  },
  tag: {
    backgroundColor: theme.colors.gray[100],
    paddingHorizontal: theme.spacing[3],
    paddingVertical: theme.spacing[1],
    borderRadius: 16,
  },
  tagText: {
    fontSize: theme.typography.sizes.xs,
    fontWeight: theme.typography.weights.medium,
    color: theme.colors.text.secondary,
  },

  // Actions Bar
  actionsBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[3],
    borderTopWidth: 1,
    borderTopColor: theme.colors.gray[100],
    gap: theme.spacing[4],
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[1],
  },
  actionCount: {
    fontSize: theme.typography.sizes.sm,
    fontWeight: theme.typography.weights.medium,
    color: theme.colors.text.secondary,
  },
  likedCount: {
    color: theme.colors.error,
  },
  spacer: {
    flex: 1,
  },
  timestamp: {
    fontSize: theme.typography.sizes.xs,
    color: theme.colors.text.tertiary,
  },
})
