"use client"

import { theme } from "@/theme"
import { X } from "lucide-react-native"
import { Controller, useForm } from "react-hook-form"
import { ActivityIndicator, Modal, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native"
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

interface AddPairingModalProps {
  visible: boolean
  onClose: () => void
  onSubmit: (data: PairingFormData) => void
}

export function AddPairingModal({ visible, onClose, onSubmit }: AddPairingModalProps) {
  const { control, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<PairingFormData>({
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

  const handleClose = () => {
    reset()
    onClose()
  }

  const onFormSubmit = async (data: PairingFormData) => {
    await onSubmit(data)
    reset()
  }

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet" onRequestClose={handleClose}>
      <SafeAreaView style={styles.container} edges={['top']}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Nova Combinação</Text>
          <Pressable onPress={handleClose} style={styles.closeButton}>
            <X size={24} color={theme.colors.text.primary} strokeWidth={2} />
          </Pressable>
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
              <Text style={styles.label}>Teor Alcoólico (ABV) *</Text>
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
            <Text style={styles.sectionTitle}>🍽️ Prato</Text>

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
                    placeholder="Ex: Carnes, Frutos do Mar, Sobremesas"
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

          {/* Description */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>📝 Descrição</Text>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Sobre a combinação *</Text>
              <Controller
                control={control}
                name="description"
                rules={{
                  required: "Descrição é obrigatória",
                  minLength: { value: 20, message: "Descrição deve ter pelo menos 20 caracteres" }
                }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    style={[styles.textArea, errors.description && styles.inputError]}
                    placeholder="Descreva como a cerveja e o prato se complementam..."
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    multiline
                    numberOfLines={4}
                    textAlignVertical="top"
                    placeholderTextColor={theme.colors.text.tertiary}
                  />
                )}
              />
              {errors.description && <Text style={styles.errorText}>{errors.description.message}</Text>}
            </View>
          </View>

          {/* Serving Info */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>🥃 Como Servir</Text>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Temperatura</Text>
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
                    placeholder="Ex: Pint, Tulipa, Weizen"
                    value={value}
                    onChangeText={onChange}
                    onBlur={onBlur}
                    placeholderTextColor={theme.colors.text.tertiary}
                  />
                )}
              />
            </View>
          </View>
        </ScrollView>

        {/* Footer */}
        <View style={styles.footer}>
          <Pressable style={styles.cancelButton} onPress={handleClose}>
            <Text style={styles.cancelButtonText}>Cancelar</Text>
          </Pressable>

          <Pressable
            style={[styles.submitButton, isSubmitting && styles.submitButtonDisabled]}
            onPress={handleSubmit(onFormSubmit)}
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <ActivityIndicator size="small" color={theme.colors.white} />
            ) : (
              <Text style={styles.submitButtonText}>Adicionar</Text>
            )}
          </Pressable>
        </View>
      </SafeAreaView>
    </Modal>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[3],
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.gray[100],
  },
  headerTitle: {
    fontSize: theme.typography.sizes.xl,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.text.primary,
  },
  closeButton: {
    padding: theme.spacing[2],
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: theme.spacing[8],
  },
  section: {
    paddingHorizontal: theme.spacing[4],
    paddingTop: theme.spacing[5],
  },
  sectionTitle: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[4],
  },
  formGroup: {
    marginBottom: theme.spacing[4],
  },
  label: {
    fontSize: theme.typography.sizes.sm,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing[2],
  },
  input: {
    borderWidth: 1,
    borderColor: theme.colors.gray[200],
    borderRadius: 12,
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[3],
    fontSize: theme.typography.sizes.base,
    color: theme.colors.text.primary,
    backgroundColor: theme.colors.white,
  },
  textArea: {
    borderWidth: 1,
    borderColor: theme.colors.gray[200],
    borderRadius: 12,
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[3],
    fontSize: theme.typography.sizes.base,
    color: theme.colors.text.primary,
    backgroundColor: theme.colors.white,
    minHeight: 100,
  },
  inputError: {
    borderColor: theme.colors.error,
  },
  errorText: {
    fontSize: theme.typography.sizes.xs,
    color: theme.colors.error,
    marginTop: theme.spacing[1],
  },
  footer: {
    flexDirection: 'row',
    gap: theme.spacing[3],
    paddingHorizontal: theme.spacing[4],
    paddingVertical: theme.spacing[4],
    borderTopWidth: 1,
    borderTopColor: theme.colors.gray[100],
    backgroundColor: theme.colors.white,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: theme.spacing[4],
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.colors.gray[300],
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButtonText: {
    fontSize: theme.typography.sizes.base,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text.primary,
  },
  submitButton: {
    flex: 1,
    paddingVertical: theme.spacing[4],
    borderRadius: 12,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitButtonText: {
    fontSize: theme.typography.sizes.base,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.white,
  },
})
