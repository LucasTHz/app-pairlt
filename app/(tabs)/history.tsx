"use client"

import { Ionicons } from "@expo/vector-icons"
import { useState } from "react"
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native"
import { EmptyState } from "../../components/ui/EmptyState"
import { Header } from "../../components/ui/Header"
import { theme } from "../../theme"

interface HistoryItem {
  id: string
  name: string
  description: string
}

export default function HistoryScreen()  {
  const [history, setHistory] = useState<HistoryItem[]>([
    {
      id: "1",
      name: "Buzz",
      description:
        "A light, crisp and bitter IPA brewed with English and American hops. A small batch brewed only once.",
    },
    {
      id: "2",
      name: "Trashy Blonde",
      description: "A titillating, neurotic, peroxide punk of a Pale Ale. Combining attitude, style and substance.",
    },
  ])

  const handleDelete = (id: string) => {
    setHistory(history.filter((item) => item.id !== id))
  }

  const handleSearch = () => {
    console.log("Search")
  }

  const handleFilter = () => {
    console.log("Filter")
  }

  const renderItem = ({ item }: { item: HistoryItem }) => (
    <View style={styles.historyItem}>
      <View style={styles.historyContent}>
        <Text style={styles.historyName}>{item.name}</Text>
        <Text style={styles.historyDescription} numberOfLines={2}>
          {item.description}
        </Text>
      </View>
      <TouchableOpacity onPress={() => handleDelete(item.id)} style={styles.deleteButton}>
        <Ionicons name="trash-outline" size={20} color={theme.colors.error} />
      </TouchableOpacity>
    </View>
  )

  return (
    <View style={styles.container}>
      <Header title="Histórico" showSearch showFilter onSearchPress={handleSearch} onFilterPress={handleFilter} />

      {history.length === 0 ? (
        <EmptyState
          icon="time-outline"
          title="Histórico limpo"
          message="Sem histórico. Faça uma pesquisa para registrar aqui"
        />
      ) : (
        <FlatList
          data={history}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
        />
      )}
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
  historyItem: {
    flexDirection: "row",
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing[4],
    marginBottom: theme.spacing[3],
    ...theme.shadows.sm,
  },
  historyContent: {
    flex: 1,
    marginRight: theme.spacing[3],
  },
  historyName: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[1],
  },
  historyDescription: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.text.secondary,
    lineHeight: theme.typography.sizes.sm * 1.5,
  },
  deleteButton: {
    padding: theme.spacing[2],
    justifyContent: "center",
  },
})
