import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
} from "react-native";

import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import SegundaTela from "./screens/SegundaTela";

const Stack = createNativeStackNavigator();

function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Image
        source={require("./assets/SENAI.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.titulo}>Bem Vindo!</Text>

      <Text style={styles.texto}>
        Aqui você encontra tudo que precisa sobre o SENAI!
      </Text>

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate("SegundaTela")}
      >
        <Text style={styles.textoBotao}>
          Entrar
        </Text>
      </TouchableOpacity>

      <StatusBar style="light" />
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: "Início" }}
        />

        <Stack.Screen
          name="SegundaTela"
          component={SegundaTela}
          options={{ title: "Informações" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },

  logo: {
    width: 220,
    height: 100,
    marginBottom: 30,
  },

  titulo: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#000000",
    marginBottom: 20,
  },

  texto: {
    fontSize: 18,
    color: "#050000",
    textAlign: "center",
    marginBottom: 30,
  },

  botao: {
    backgroundColor: "#ff0000",
    paddingVertical: 14,
    paddingHorizontal: 35,
    borderRadius: 12,
  },

  textoBotao: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
  },
});