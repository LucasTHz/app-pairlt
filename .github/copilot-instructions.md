# Punk Beer App - AI Coding Agent Instructions

## Project Overview
Hybrid React Native + Next.js beer discovery app with Expo. Uses **React Native for mobile** and **Next.js for web**, sharing components where possible.

## Hybrid Architecture
- **Entry Points**:
  - Mobile: `App.tsx` → Expo entry via `expo/AppEntry.js`
  - Web: `app/page.tsx` → Renders mobile `App.tsx` using `"use client"`
- **Navigation**: React Navigation (mobile native) coexists with Next.js (web)
- **Styling Duality**:
  - Mobile uses StyleSheet API (`src/theme/`) with React Native shadow properties
  - Web uses Tailwind CSS (`app/globals.css`) with shadcn/ui components (`components/ui/`)

## Dual Component Systems
1. **Mobile Components** (`src/components/ui/`): Custom React Native components
   - Use `theme` object from `src/theme/` for colors/spacing
   - Example: `<Button variant="primary" size="md" />` uses StyleSheet
2. **Web Components** (`components/ui/`): shadcn/ui (50+ components)
   - Use `cn()` utility for Tailwind classes
   - Configured via `components.json` with New York style

**When adding features**: Determine if mobile-only, web-only, or shared. Mobile features go in `src/`, web-only in `app/` or `components/`.

## Navigation Structure
- **Auth Flow**: Login → RegisterStep1 → RegisterStep2 → Main
  - Auth handled in `AuthNavigator.tsx` with local `isAuthenticated` state
  - Register passes `userData` between steps via route params
- **Main App**: Bottom tabs (Favorites, History, MyList, Profile)
  - Icons via `@expo/vector-icons` Ionicons
  - Tab badge example: MyList shows count `3`

## Theme System (Mobile)
Centralized in `src/theme/index.ts`:
- **Colors**: `theme.colors.primary` (#8B4513 brown), `theme.colors.background` (#E5D4E8 purple)
- **Shadows**: Use `theme.shadows.md` (includes `elevation` for Android)
- **Spacing**: 8px system via `theme.spacing[4]` = 16px
- **Typography**: `theme.typography.weights.semibold`, `theme.typography.sizes.lg`

## UI Patterns
- **Grid Layouts**: FlatList with `numColumns={3}` + `columnWrapperStyle={{ gap }}`
- **Empty States**: `<EmptyState icon="heart-outline" title="..." message="..." />`
- **FAB**: Fixed bottom-right FAB for primary actions (`<FAB icon="add" />`)
- **Loading States**: Buttons support `loading` prop showing ActivityIndicator
- **Form Patterns**: Input with `clearable` prop, KeyboardAvoidingView for auth screens

## Development Commands
```bash
# Mobile development (requires Expo Go or simulator)
pnpm start          # Start Expo dev server
pnpm android        # Android emulator
pnpm ios            # iOS simulator

# Web development
pnpm web            # Next.js on Expo infrastructure
```

## File Organization Rules
- **Screens**: Group by feature (`auth/`, `main/`) inside `src/screens/`
- **Type Safety**: Use TypeScript param lists for navigation (e.g., `AuthStackParamList`)
- **Client Components**: Mark with `"use client"` for all interactive mobile-compatible components
- **Path Aliases**: `@/` resolves to project root (tsconfig.json)

## Key Dependencies
- **Expo SDK**: ~51.0.0 (controls React Native version 0.74.0)
- **React Navigation**: v6 native stack + bottom tabs
- **shadcn/ui**: Configured with Lucide icons, New York style, neutral base color
- **Styling**: Tailwind 4.x for web, manual StyleSheet for mobile

## Common Gotchas
1. **pnpm vs npm**: Project uses pnpm (has `pnpm-lock.yaml`) but docs reference npm
2. **Next.js Config**: Disables ESLint/TS checks during builds for rapid iteration
3. **Images**: Use `Image` from react-native with `resizeMode="cover"` for mobile
4. **Platform Checks**: Use `Platform.OS === "ios"` for KeyboardAvoidingView behavior
5. **TypeScript**: Extends `expo/tsconfig.base` + Next.js compiler - strict mode enabled

## Testing/Debugging
- No test framework configured yet
- Mock data in screens (e.g., `FavoritesScreen` uses hardcoded beer array)
- Auth flow uses setTimeout to simulate API calls
