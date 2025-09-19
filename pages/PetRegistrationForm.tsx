

import React from "react"
import { useState } from "react"
import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Alert } from "react-native"
import {
  createStaticNavigation,
  useNavigation,
} from '@react-navigation/native';

interface FormData {
  nome: string
  especie: string
  raca: string
  idadeOuDataNascimento: string
  sexo: string
  peso: string
  observacoesSaude: string
}

const PetRegistrationForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    nome: "",
    especie: "",
    raca: "",
    idadeOuDataNascimento: "",
    sexo: "",
    peso: "",
    observacoesSaude: "",
  })

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = () => {
    console.log("Pet registration data:", formData)
    Alert.alert("Sucesso", "Pet cadastrado com sucesso!")
  }

  const RadioButton = ({
    selected,
    onPress,
    label,
  }: {
    selected: boolean
    onPress: () => void
    label: string
  }) => (
    <TouchableOpacity style={styles.radioContainer} onPress={onPress}>
      <View style={[styles.radioCircle, selected && styles.radioSelected]} />
      <Text style={styles.radioLabel}>{label}</Text>
    </TouchableOpacity>
  )
  const navigation = useNavigation();

  return (
    
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Header with pet icons */}
      <View style={styles.header}>
        <View style={styles.iconsContainer}>
          <View style={[styles.petIcon, styles.dogIcon]}>
            <Text style={styles.iconEmoji}>🐕</Text>
          </View>
          <View style={[styles.petIcon, styles.catIcon]}>
            <Text style={styles.iconEmoji}>🐱</Text>
          </View>
        </View>
        <Text style={styles.shopTitle}>PET SHOP</Text>
        <Text style={styles.formTitle}>Cadastro de Pet</Text>
      </View>

      <View style={styles.formContainer}>
        <View style={styles.topSection}>
          {/* Photo placeholder */}
          <TouchableOpacity style={styles.photoContainer}>
            <Text style={styles.cameraIcon}>📷</Text>
          </TouchableOpacity>

          {/* Form fields */}
          <View style={styles.fieldsContainer}>
            {/* Nome */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Nome</Text>
              <TextInput
                style={styles.input}
                value={formData.nome}
                onChangeText={(value) => handleInputChange("nome", value)}
                placeholder=""
              />
            </View>

            {/* Espécie */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Espécie</Text>
              <TextInput
                style={styles.input}
                value={formData.especie}
                onChangeText={(value) => handleInputChange("especie", value)}
                placeholder=""
              />
            </View>

            {/* Raça */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Raça</Text>
              <TextInput
                style={styles.input}
                value={formData.raca}
                onChangeText={(value) => handleInputChange("raca", value)}
                placeholder=""
              />
            </View>

            {/* Idade ou Data de Nascimento */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Idade ou Data de Nascimento</Text>
              <TextInput
                style={styles.input}
                value={formData.idadeOuDataNascimento}
                onChangeText={(value) => handleInputChange("idadeOuDataNascimento", value)}
                placeholder=""
              />
            </View>

            {/* Sexo */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Sexo</Text>
              <View style={styles.radioGroup}>
                <RadioButton
                  selected={formData.sexo === "macho"}
                  onPress={() => handleInputChange("sexo", "macho")}
                  label="Macho"
                />
                <RadioButton
                  selected={formData.sexo === "femea"}
                  onPress={() => handleInputChange("sexo", "femea")}
                  label="Fêmea"
                />
              </View>
            </View>

            {/* Peso */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Peso</Text>
              <TextInput
                style={styles.input}
                value={formData.peso}
                onChangeText={(value) => handleInputChange("peso", value)}
                placeholder=""
                keyboardType="numeric"
              />
            </View>

            {/* Observações de saúde */}
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Observações de saúde</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={formData.observacoesSaude}
                onChangeText={(value) => handleInputChange("observacoesSaude", value)}
                placeholder=""
                multiline
                numberOfLines={4}
                textAlignVertical="top"
              />
            </View>
          </View>
        </View>

        {/* Submit button */}
        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>Cadastrar Pet</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafb",
  },
  contentContainer: {
    paddingHorizontal: 24,
    paddingVertical: 32,
  },
  header: {
    alignItems: "center",
    marginBottom: 32,
  },
  iconsContainer: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 16,
  },
  petIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
  },
  dogIcon: {
    backgroundColor: "#92400e",
  },
  catIcon: {
    backgroundColor: "#fb923c",
  },
  iconEmoji: {
    fontSize: 24,
  },
  shopTitle: {
    fontSize: 18,
    fontWeight: "500",
    color: "#6b7280",
    marginBottom: 8,
  },
  formTitle: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#1f2937",
  },
  formContainer: {
    gap: 24,
  },
  topSection: {
    flexDirection: "row",
    gap: 24,
  },
  photoContainer: {
    width: 96,
    height: 96,
    backgroundColor: "#e5e7eb",
    borderRadius: 48,
    borderWidth: 2,
    borderColor: "#d1d5db",
    alignItems: "center",
    justifyContent: "center",
  },
  cameraIcon: {
    fontSize: 32,
    color: "#9ca3af",
  },
  fieldsContainer: {
    flex: 1,
    gap: 16,
  },
  fieldGroup: {
    gap: 4,
  },
  label: {
    fontSize: 16,
    fontWeight: "500",
    color: "#374151",
  },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    backgroundColor: "#ffffff",
  },
  textArea: {
    height: 100,
    paddingTop: 12,
  },
  radioGroup: {
    flexDirection: "row",
    gap: 24,
    marginTop: 8,
  },
  radioContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#d1d5db",
    backgroundColor: "#ffffff",
  },
  radioSelected: {
    borderColor: "#3b82f6",
    backgroundColor: "#3b82f6",
  },
  radioLabel: {
    fontSize: 16,
    color: "#374151",
  },
  submitButton: {
    backgroundColor: "#16a34a",
    height: 48,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 16,
  },
  submitButtonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "600",
  },
})

export default PetRegistrationForm
