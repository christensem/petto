import React from 'react';
import { Text, View, StyleSheet, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import {
  createStaticNavigation,
  useNavigation,
} from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Cadastro from "./pages/PetRegistrationForm";

export default function App() {
  const MyTabs = createBottomTabNavigator({
  screens: {
    cadastro: Cadastro,
  },
});

const Navigation = createStaticNavigation(MyTabs);
  return <Navigation></Navigation>
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 40,
    padding: 20,
    fontWeight: 'bold',
  },
  containerLista: {
    flex: 1,
    marginTop: 0,
    padding: 20,
    borderWidth: 1,
    borderRadius: 8,
    borderTopWidth: 1,
    marginBottom: 0,
    height:100

  },
  pets: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  text: {
    fontSize: 40,
    textAlign: 'center',
    marginBottom: 30,
  },
  titleListPets: {
    fontSize: 25,
    textAlign: 'center',
    marginBottom: 30,
  },
  inputs: {
    width: '100%',
    fontSize: 25,
    height: 'auto',
    padding: 10,
    borderWidth: 1,
    borderRadius: 8,
    borderTopWidth: 1
  },
  labels: {
    fontSize: 25,
    marginBottom: 5,
  }
});
