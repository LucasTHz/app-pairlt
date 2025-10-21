"use client"

import { theme } from "@/theme"
import { router, useLocalSearchParams } from "expo-router"
import { useEffect, useState } from "react"
import { FlatList, StyleSheet, View } from "react-native"
import { ProfileModal } from "../../components/modals/ProfileModal"
import { EmptyState } from "../../components/ui/EmptyState"
import { FAB } from "../../components/ui/FAB"
import { Header } from "../../components/ui/Header"
import { PairingCard } from "../../components/ui/PairingCard"
import { Toast } from "../../components/ui/Toast"

interface Pairing {
  id: string
  beerName: string
  beerType: string
  beerAbv: string
  dishName: string
  dishType: string
  description: string
  imageUrl?: string
  beerImageUrl?: string
  servingTemp?: string
  glassType?: string
}

export default function MyListScreen() {
  const params = useLocalSearchParams()

  const [profileModalVisible, setProfileModalVisible] = useState(false)
  const [pairings, setPairings] = useState<Pairing[]>([
    {
      id: "1",
      beerName: "Punk IPA",
      beerType: "American IPA",
      beerAbv: "5.6%",
      dishName: "Hambúrguer Gourmet",
      dishType: "Carnes",
      description: "O amargor característico da IPA corta a gordura do hambúrguer.",
      imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
      beerImageUrl: "https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=400",
    },
    {
      id: "2",
      beerName: "Chocolate Stout",
      beerType: "Imperial Stout",
      beerAbv: "8.5%",
      dishName: "Brownie de Chocolate",
      dishType: "Sobremesas",
      description: "Os sabores torrados e achocolatados da Stout se fundem com o brownie.",
      imageUrl: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800",
      beerImageUrl: "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=400",
    },
  ])

  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState("")

  // Listen for new pairing from add-pairing screen
  useEffect(() => {
    if (params.newPairing) {
      try {
        const data = JSON.parse(params.newPairing as string)
        const newPairing: Pairing = {
          id: Date.now().toString(),
          beerName: data.beerName,
          beerType: data.beerType,
          beerAbv: data.beerAbv,
          dishName: data.dishName,
          dishType: data.dishType,
          description: data.description,
          servingTemp: data.servingTemp,
          glassType: data.glassType,
          imageUrl: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800",
          beerImageUrl: "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=400",
        }

        setPairings([newPairing, ...pairings])
        setToastMessage("Combinação adicionada com sucesso! ✨")
        setShowToast(true)
        setTimeout(() => setShowToast(false), 2500)
      } catch (error) {
        console.error("Error parsing new pairing:", error)
      }
    }
  }, [params.newPairing])

  const handleCardPress = (item: Pairing) => {
    router.push({
      pathname: '/pairing-detail',
      params: {
        id: item.id,
        userName: "Você",
        userAvatar: "https://i.pravatar.cc/150?img=50",
        beerName: item.beerName,
        beerType: item.beerType,
        beerAbv: item.beerAbv,
        foodName: item.dishName,
        foodCategory: item.dishType,
        matchScore: "90",
        description: item.description,
        imageUrl: item.imageUrl || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800",
        beerImageUrl: item.beerImageUrl || "https://images.unsplash.com/photo-1608270586620-248524c67de9?w=400",
        likes: "0",
        comments: "0",
        timestamp: "Agora",
        tags: JSON.stringify([item.beerType.split(' ')[0], item.dishType, "Pessoal"]),
      },
    })
  }

  const renderPairingCard = ({ item }: { item: Pairing }) => (
    <PairingCard
      title={`${item.beerName} + ${item.dishName}`}
      description={item.description}
      imageUrl={item.imageUrl}
      beerImageUrl={item.beerImageUrl}
      badge={{
        icon: "list",
        text: "Minha Lista",
        color: theme.colors.accent
      }}
      onPress={() => handleCardPress(item)}
    />
  )

  return (
    <View style={styles.container}>
      <Toast visible={showToast} message={toastMessage} type="success" />
      <Header
        title="Minha Lista"
        onAvatarPress={() => setProfileModalVisible(true)}
      />

      {pairings.length === 0 ? (
        <EmptyState
          icon="clipboard-outline"
          title="Lista vazia"
          message="Adicione combinações à sua lista para começar"
        />
      ) : (
        <FlatList
          data={pairings}
          renderItem={renderPairingCard}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}

      <FAB icon="add" onPress={() => router.push('/add-pairing')} />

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
    backgroundColor: theme.colors.white, // Padronizado como favoritos
  },
  listContent: {
    padding: theme.spacing[4],
  },
})
