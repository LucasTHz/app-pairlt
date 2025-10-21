"use client"

import { theme } from "@/theme"
import { router } from "expo-router"
import { ArrowLeft } from "lucide-react-native"
import { Controller, useForm } from "react-hook-form"
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"

interface PairingFormData {
  beerName: string
  beerType: string
  beerAbv: string
  dishName: string
  dishType: string
  description: string
  servingTemp: string
  glassType: string
}

export default function AddPairingScreen() {
  const { control, handleSubmit, formState: { errors, isSubmitting } } = useForm<PairingFormData>({
    defaultValues: {
      beerName: "",
      beerType: "",
      beerAbv: "",
      dishName: "",
      dishType: "",
      description: "",
      servingTemp: "7-10°C",
      glassType: "Pint"
    }
  })

  const onFormSubmit = async (data: PairingFormData) => {
    // Simular API delay
    await new Promise(resolve => setTimeout(resolve, 1000))

    // Voltar para a tela anterior com os dados
    router.push({
      pathname: "/(tabs)/my-list",
      params: {
        newPairing: JSON.stringify(data)
      }
    })
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft size={24} color={theme.colors.text.primary} strokeWidth={2} />
        </Pressable>
        <Text style={styles.headerTitle}>Nova Combinação</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Beer Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🍺 Cerveja</Text>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Nome da Cerveja *</Text>
            <Controller
              control={control}
              name="beerName"
              rules={{ required: "Nome da cerveja é obrigatório" }}
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={[styles.input, errors.beerName && styles.inputError]}
                  placeholder="Ex: Punk IPA"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  placeholderTextColor={theme.colors.text.tertiary}
                />
              )}
            />
            {errors.beerName && <Text style={styles.errorText}>{errors.beerName.message}</Text>}
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Estilo *</Text>
            <Controller
              control={control}
              name="beerType"
              rules={{ required: "Estilo é obrigatório" }}
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={[styles.input, errors.beerType && styles.inputError]}
                  placeholder="Ex: American IPA"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  placeholderTextColor={theme.colors.text.tertiary}
                />
              )}
            />
            {errors.beerType && <Text style={styles.errorText}>{errors.beerType.message}</Text>}
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>ABV (Teor Alcoólico) *</Text>
            <Controller
              control={control}
              name="beerAbv"
              rules={{ required: "ABV é obrigatório" }}
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={[styles.input, errors.beerAbv && styles.inputError]}
                  placeholder="Ex: 5.6%"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  keyboardType="decimal-pad"
                  placeholderTextColor={theme.colors.text.tertiary}
                />
              )}
            />
            {errors.beerAbv && <Text style={styles.errorText}>{errors.beerAbv.message}</Text>}
          </View>
        </View>

        {/* Food Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🍽️ Comida</Text>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Nome do Prato *</Text>
            <Controller
              control={control}
              name="dishName"
              rules={{ required: "Nome do prato é obrigatório" }}
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={[styles.input, errors.dishName && styles.inputError]}
                  placeholder="Ex: Hambúrguer Gourmet"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  placeholderTextColor={theme.colors.text.tertiary}
                />
              )}
            />
            {errors.dishName && <Text style={styles.errorText}>{errors.dishName.message}</Text>}
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Categoria *</Text>
            <Controller
              control={control}
              name="dishType"
              rules={{ required: "Categoria é obrigatória" }}
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={[styles.input, errors.dishType && styles.inputError]}
                  placeholder="Ex: Carnes, Massas, Sobremesas..."
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  placeholderTextColor={theme.colors.text.tertiary}
                />
              )}
            />
            {errors.dishType && <Text style={styles.errorText}>{errors.dishType.message}</Text>}
          </View>
        </View>

        {/* Description Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📝 Descrição</Text>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Por que funciona? *</Text>
            <Controller
              control={control}
              name="description"
              rules={{
                required: "Descrição é obrigatória",
                minLength: {
                  value: 20,
                  message: "A descrição deve ter pelo menos 20 caracteres"
                }
              }}
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={[styles.textArea, errors.description && styles.inputError]}
                  placeholder="Descreva por que essa combinação funciona bem. O que equilibra? Quais sabores se complementam?"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  multiline
                  numberOfLines={5}
                  textAlignVertical="top"
                  placeholderTextColor={theme.colors.text.tertiary}
                />
              )}
            />
            {errors.description && <Text style={styles.errorText}>{errors.description.message}</Text>}
          </View>
        </View>

        {/* Serving Info Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🥂 Informações de Serviço</Text>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Temperatura de Serviço</Text>
            <Controller
              control={control}
              name="servingTemp"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={styles.input}
                  placeholder="Ex: 7-10°C"
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  placeholderTextColor={theme.colors.text.tertiary}
                />
              )}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Tipo de Copo</Text>
            <Controller
              control={control}
              name="glassType"
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  style={styles.input}
                  placeholder="Ex: Pint, Tulipa, Pilsner..."
                  value={value}
                  onChangeText={onChange}
                  onBlur={onBlur}
                  placeholderTextColor={theme.colors.text.tertiary}
                />
              )}
            />
          </View>
        </View>

        {/* Bottom spacing */}
        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Fixed Bottom Button */}
      <View style={styles.footer}>
        <Pressable
          style={[styles.submitButton, isSubmitting && styles.submitButtonDisabled]}
          onPress={handleSubmit(onFormSubmit)}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.submitButtonText}>Adicionar Combinação</Text>
          )}
        </Pressable>
      </View>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[3],
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border.light,
  },
  backButton: {
    padding: theme.spacing[2],
    marginLeft: -theme.spacing[2],
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: theme.colors.text.primary,
  },
  headerRight: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: theme.spacing[4],
  },
  section: {
    marginBottom: theme.spacing[6],
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[4],
  },
  formGroup: {
    marginBottom: theme.spacing[4],
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[2],
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: theme.colors.border.default,
    borderRadius: 8,
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[3],
    fontSize: 16,
    color: theme.colors.text.primary,
  },
  textArea: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: theme.colors.border.default,
    borderRadius: 8,
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[3],
    fontSize: 16,
    color: theme.colors.text.primary,
    minHeight: 120,
  },
  inputError: {
    borderColor: theme.colors.error,
  },
  errorText: {
    fontSize: 12,
    color: theme.colors.error,
    marginTop: theme.spacing[1],
  },
  bottomSpacing: {
    height: 80,
  },
  footer: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[3],
    borderTopWidth: 1,
    borderTopColor: theme.colors.border.light,
  },
  submitButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: 12,
    paddingVertical: theme.spacing[4],
    alignItems: "center",
    justifyContent: "center",
    minHeight: 52,
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
})
