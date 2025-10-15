"use client"

import { theme } from "@/theme"
import { useState } from "react"
import { FlatList, StyleSheet, View } from "react-native"
import { BeerCard } from "../../components/ui/BeerCard"
import { EmptyState } from "../../components/ui/EmptyState"
import { FAB } from "../../components/ui/FAB"
import { Header } from "../../components/ui/Header"

interface Beer {
  id: string
  name: string
  imageUrl?: string
}

export default function FavoritesScreen() {
  const [beers, setBeers] = useState<Beer[]>([
    { id: "1", name: "Buzz" },
    { id: "2", name: "Trashy Blonde" },
    { id: "3", name: "Berliner Weisse" },
    { id: "4", name: "Pilsen Lager" },
    { id: "5", name: "Avery Brown" },
    { id: "6", name: "Electric India" },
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

  return (
    <View style={styles.container}>
      <Header title="Meus Favoritos" showSearch showMenu onSearchPress={handleSearch} onMenuPress={handleMenu} />

      {beers.length === 0 ? (
        <EmptyState
          icon="heart-outline"
          title="Sem favoritos"
          message="Adicione cervejas aos seus favoritos para vê-las aqui"
        />
      ) : (
        <FlatList
          data={beers}
          renderItem={({ item }) => <BeerCard name={item.name} imageUrl={item.imageUrl} />}
          keyExtractor={(item) => item.id}
          numColumns={3}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContent}
        />
      )}

      <FAB icon="add" onPress={handleAddFavorite} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  listContent: {
    padding: theme.spacing[4],
  },
  row: {
    gap: theme.spacing[3],
  },
})
