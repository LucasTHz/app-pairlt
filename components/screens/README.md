# Favorite Detail Screen

Tela de detalhes de um favorito com design moderno e organizado.

## Características

### Layout
- **Header fixo**: Botão voltar, título e botão editar
- **Hero Image**: Imagem grande no topo (280px) com badge de favorito
- **Seção de Título**: Título, data e descrição principal
- **Cards Informativos**: Informações organizadas em cards separados

### Cards de Informação

1. **Card de Cerveja** 🍺
   - Nome, estilo, ABV e IBU
   - Ícone roxo (primary color)

2. **Card de Prato** 🍽️
   - Nome e categoria
   - Ícone laranja (secondary color)

3. **Card "Por que funciona"** 💡
   - Lista de notas de harmonização
   - Bullets azuis (accent color)
   - Explica a ciência por trás da combinação

4. **Card "Como servir"** ℹ️
   - Temperatura ideal
   - Tipo de copo recomendado
   - Ícone azul info

### Ações
- **Botão Remover**: Estilo outline vermelho com ícone

## Como Usar

### Navegação da Lista de Favoritos

```tsx
// Em favorites.tsx
const handleCardPress = (id: string) => {
  router.push("/favorite-detail")
}
```

### Com Dados Customizados

```tsx
import { FavoriteDetailScreen } from "@/components/screens/FavoriteDetailScreen"

// Passar dados completos
<FavoriteDetailScreen
  favorite={{
    id: "1",
    title: "Buzz + Hambúrguer Artesanal",
    description: "IPA refrescante...",
    imageUrl: "https://...",
    beerName: "Buzz",
    beerType: "American IPA",
    beerAbv: "4.5%",
    beerIbu: "60",
    dishName: "Hambúrguer Artesanal",
    dishType: "Carnes",
    pairingNotes: [
      "Nota 1",
      "Nota 2"
    ],
    servingTemp: "7-10°C",
    glassType: "Copo Tulipa",
    createdAt: "15 de outubro, 2025"
  }}
  onBack={() => router.back()}
  onEdit={() => console.log("Edit")}
  onDelete={() => console.log("Delete")}
/>
```

## Estrutura de Dados

```typescript
interface FavoriteDetail {
  id: string
  title: string              // Ex: "Buzz + Hambúrguer Artesanal"
  description: string        // Descrição breve da harmonização
  imageUrl?: string         // URL da imagem
  beerName: string          // Nome da cerveja
  beerType: string          // Estilo (IPA, Lager, etc)
  beerAbv: string           // Teor alcoólico
  beerIbu?: string          // Amargor (opcional)
  dishName: string          // Nome do prato
  dishType: string          // Categoria (Carnes, Massas, etc)
  pairingNotes: string[]    // Array de notas explicativas
  servingTemp: string       // Temperatura ideal
  glassType: string         // Tipo de copo
  createdAt: string         // Data de criação
}
```

## Design System

- **Cores**:
  - Cerveja: `primary` (roxo)
  - Prato: `secondary` (laranja)
  - Dicas: `accent` (azul)
  - Info: `info` (azul claro)
  - Remover: `error` (vermelho)

- **Espaçamento**: Sistema de 8px do tema
- **Sombras**: `theme.shadows.md`
- **Bordas**: `theme.spacing[3]` (12px de raio)

## Exemplo de Uso Completo

```tsx
// app/favorite-detail.tsx
"use client"

import { FavoriteDetailScreen } from "@/components/screens/FavoriteDetailScreen"
import { useRouter } from "expo-router"

export default function FavoriteDetailModal() {
  const router = useRouter()

  return (
    <FavoriteDetailScreen
      onBack={() => router.back()}
      onEdit={() => console.log("Edit")}
      onDelete={() => {
        // Lógica de deletar
        router.back()
      }}
    />
  )
}
```

## Screenshots

A tela inclui:
- ✅ Header com navegação
- ✅ Imagem hero com badge de favorito
- ✅ Seção de título destacada
- ✅ Cards informativos organizados
- ✅ Notas de harmonização em lista
- ✅ Informações de como servir
- ✅ Botão de remoção estilizado
- ✅ Scroll suave com espaçamento adequado
