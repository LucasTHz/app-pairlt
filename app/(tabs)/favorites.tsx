"use client"

import { theme } from "@/theme"
import { useRouter } from "expo-router"
import { useState } from "react"
import { FlatList, StyleSheet, View } from "react-native"
import { ProfileModal } from "../../components/modals/ProfileModal"
import { EmptyState } from "../../components/ui/EmptyState"
import { FAB } from "../../components/ui/FAB"
import { Header } from "../../components/ui/Header"
import { PairingCard } from "../../components/ui/PairingCard"

interface Beer {
  id: string
  title: string
  description: string
  imageUrl?: string
}

export default function FavoritesScreen() {
  const router = useRouter()
  const [profileModalVisible, setProfileModalVisible] = useState(false)
  const [beers, setBeers] = useState<Beer[]>([
    {
      id: "1",
      title: "Buzz + Hambúrguer Artesanal",
      description: "IPA refrescante que combina perfeitamente com o sabor defumado do hambúrguer e realça as notas cítricas.",
      imageUrl: "https://images.punkapi.com/v2/keg.png"
    },
    {
      id: "2",
      title: "Trashy Blonde + Frango Grelhado",
      description: "Cerveja leve e suave que complementa as proteínas do frango sem sobrepor os sabores delicados.",
      imageUrl: "https://images.punkapi.com/v2/2.png"
    },
    {
      id: "3",
      title: "Berliner Weisse + Salada Caesar",
      description: "A acidez refrescante da Berliner corta a cremosidade do molho Caesar criando um equilíbrio perfeito.",
    },
    {
      id: "4",
      title: "Pilsen Lager + Pizza Margherita",
      description: "Clássico que nunca falha - a leveza da Pilsen realça os sabores tradicionais italianos.",
      imageUrl: "https://images.punkapi.com/v2/4.png"
    },
  ])

  const handleAddFavorite = () => {
    console.log("Add favorite")
  }

  const handleSearch = () => {
    console.log("Search")
  }

  const handleMenu = () => {
    console.log("Menu")
  }

  const handleCardPress = (id: string) => {
    router.push("/favorite-detail")
  }

  return (
    <View style={styles.container}>
      <Header
        title="Meus Favoritos"
        showSearch
        onSearchPress={handleSearch}
        onAvatarPress={() => setProfileModalVisible(true)}
      />

      {beers.length === 0 ? (
        <EmptyState
          icon="heart-outline"
          title="Sem favoritos"
          message="Adicione cervejas aos seus favoritos para vê-las aqui"
        />
      ) : (
        <FlatList
          data={beers}
          renderItem={({ item }) => (
            <PairingCard
              title={item.title}
              description={item.description}
              imageUrl={item.imageUrl}
              badge={{
                icon: "heart",
                text: "Favorito",
                color: theme.colors.primary
              }}
              onPress={() => handleCardPress(item.id)}
            />
          )}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}

      <FAB icon="add" onPress={handleAddFavorite} />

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
    backgroundColor: theme.colors.white, // Usando white (branco puro) ao invés de background
  },
  listContent: {
    padding: theme.spacing[4],
  },
})
