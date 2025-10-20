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

  return (
    <FavoriteDetailScreen
      onBack={handleBack}
      onEdit={handleEdit}
      onDelete={handleDelete}
    />
  )
}
