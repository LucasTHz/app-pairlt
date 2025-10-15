"use client"

import { useState } from "react"
import { FlatList, StyleSheet, View } from "react-native"
import { BeerCard } from "../../components/ui/BeerCard"
import { EmptyState } from "../../components/ui/EmptyState"
import { FAB } from "../../components/ui/FAB"
import { Header } from "../../components/ui/Header"
import { theme } from "../../theme"

interface Beer {
  id: string
  name: string
  imageUrl?: string
}

export default function MyListScreen  ()  {
  const [beers, setBeers] = useState<Beer[]>([
    { id: "1", name: "Buzz" },
    { id: "2", name: "Trashy Blonde" },
    { id: "3", name: "Berliner Weisse" },
  ])

  const handleEdit = () => {
    console.log("Edit list")
  }

  const handleSearch = () => {
    console.log("Search")
  }

  const handleMenu = () => {
    console.log("Menu")
  }

  return (
    <View style={styles.container}>
      <Header title="Minha Lista" showSearch showMenu onSearchPress={handleSearch} onMenuPress={handleMenu} />

      {beers.length === 0 ? (
        <EmptyState icon="clipboard-outline" title="Lista vazia" message="Adicione cervejas à sua lista para começar" />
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

      <FAB icon="pencil" onPress={handleEdit} />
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
