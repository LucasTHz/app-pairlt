"use client"

import { FavoriteDetailScreen } from "@/components/screens/FavoriteDetailScreen"
import { useRouter } from "expo-router"

export default function FavoriteDetailModal() {
  const router = useRouter()

  const handleBack = () => {
    router.back()
  }

  const handleEdit = () => {
    console.log("Edit favorite")
  }

  const handleDelete = () => {
    console.log("Delete favorite")
    // After deletion, go back
    router.back()
  }

  const handleToggleFavorite = (isFavorited: boolean) => {
    console.log("Toggle favorite:", isFavorited)
    // Aqui você pode atualizar o estado global, cache, etc
    if (!isFavorited) {
      // Se desfavoritou, pode voltar após um delay
      setTimeout(() => {
        router.back()
      }, 500)
    }
  }

  return (
    <FavoriteDetailScreen
      onBack={handleBack}
      onEdit={handleEdit}
      onDelete={handleDelete}
      onToggleFavorite={handleToggleFavorite}
    />
  )
}
