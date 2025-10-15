"use client"

import { useState } from "react"
import {
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native"
import { Button } from "../../components/ui/Button"
import { Input } from "../../components/ui/Input"
import { theme } from "../../theme"

export default function ProfileScreen () {
  const [email, setEmail] = useState("usuario@email.com")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [loading, setLoading] = useState(false)

  const handleUpdate = async () => {
    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      setLoading(false)
      alert("Perfil atualizado com sucesso!")
    }, 1000)
  }

  const handleDeleteAccount = () => {
    alert("Funcionalidade de exclusão de conta")
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView style={styles.keyboardView} behavior={Platform.OS === "ios" ? "padding" : "height"}>
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
          <View style={styles.header}>
            <Text style={styles.title}>Meu perfil</Text>
          </View>

          <View style={styles.greetingContainer}>
            <Text style={styles.greeting}>Olá usuário</Text>
          </View>

          <View style={styles.formContainer}>
            <Input
              label="Email"
              placeholder="seu@email.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              clearable
              onClear={() => setEmail("")}
            />

            <Input
              label="Senha"
              placeholder="Digite sua nova senha"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              clearable
              onClear={() => setPassword("")}
            />

            <Input
              label="Confirme a senha"
              placeholder="Confirme sua nova senha"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              secureTextEntry
              clearable
              onClear={() => setConfirmPassword("")}
              error={confirmPassword.length > 0 && password !== confirmPassword ? "As senhas não coincidem" : undefined}
            />

            <Button
              title="Atualizar"
              onPress={handleUpdate}
              loading={loading}
              disabled={!email || (password.length > 0 && password !== confirmPassword)}
              style={styles.updateButton}
            />
          </View>

          <TouchableOpacity onPress={handleDeleteAccount} style={styles.deleteAccountContainer}>
            <Text style={styles.deleteAccountText}>Caso deseje excluir sua conta, clique aqui</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: theme.spacing[6],
  },
  header: {
    marginBottom: theme.spacing[6],
    marginTop: theme.spacing[4],
  },
  title: {
    fontSize: theme.typography.sizes["2xl"],
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.text.primary,
  },
  greetingContainer: {
    backgroundColor: theme.colors.white,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing[4],
    marginBottom: theme.spacing[6],
    ...theme.shadows.sm,
  },
  greeting: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.text.primary,
  },
  formContainer: {
    marginBottom: theme.spacing[6],
  },
  updateButton: {
    marginTop: theme.spacing[4],
  },
  deleteAccountContainer: {
    alignItems: "center",
    paddingVertical: theme.spacing[4],
  },
  deleteAccountText: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.error,
    textDecorationLine: "underline",
  },
})
