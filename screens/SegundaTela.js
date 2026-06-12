import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
} from "react-native";

export default function SegundaTela() {
  return (
    <ScrollView style={styles.container}>
      
      <Image
        source={require("../assets/SENAI.png")}
        style={styles.banner}
        resizeMode="contain"
      />


      <Text style={styles.descricao}>
        O SENAI é uma das maiores instituições de educação profissional
        do Brasil, formando milhares de alunos para o mercado de trabalho
        através de cursos técnicos, aprendizagem industrial e qualificação
        profissional.
      </Text>

      <Text style={styles.subtitulo}>
        Cursos em Destaque
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitulo}>
          💻 Desenvolvimento de Sistemas
        </Text>
        <Text style={styles.cardTexto}>
          Aprenda programação, banco de dados, web e desenvolvimento mobile.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitulo}>
          ⚙️ Mecatrônica
        </Text>
        <Text style={styles.cardTexto}>
          Integra mecânica, eletrônica e automação industrial.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitulo}>
          🤖 Automação Industrial
        </Text>
        <Text style={styles.cardTexto}>
          Conheça CLPs, sensores e tecnologias da Indústria 4.0.
        </Text>
      </View>

      <Text style={styles.subtitulo}>
        Números do SENAI
      </Text>

      <View style={styles.infoContainer}>
        <View style={styles.infoBox}>
          <Text style={styles.numero}>+2M</Text>
          <Text style={styles.infoTexto}>Alunos</Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.numero}>+500</Text>
          <Text style={styles.infoTexto}>Cursos</Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.numero}>90%</Text>
          <Text style={styles.infoTexto}>Empregabilidade</Text>
        </View>
      </View>

      <View style={styles.destaque}>
        <Text style={styles.destaqueTitulo}>
          🚀 Curiosidade
        </Text>

        <Text style={styles.destaqueTexto}>
          O SENAI é reconhecido internacionalmente pela qualidade do ensino
          técnico e pela forte conexão com as necessidades da indústria.
        </Text>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },

 banner: {
  width: 220,
  height: 80,
  alignSelf: "center",
  marginTop: 20,
  marginBottom: 15,
},

  titulo: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    color: "#d71920",
    marginBottom: 15,
  },

  descricao: {
    fontSize: 16,
    color: "#333",
    textAlign: "justify",
    paddingHorizontal: 20,
    marginBottom: 25,
    lineHeight: 24,
  },

  subtitulo: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#111",
    marginLeft: 20,
    marginBottom: 15,
  },

  card: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginBottom: 15,
    padding: 15,
    borderRadius: 15,
    elevation: 3,
  },

  cardTitulo: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },

  cardTexto: {
    color: "#555",
    lineHeight: 20,
  },

  infoContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 20,
  },

  infoBox: {
    backgroundColor: "#d71920",
    padding: 15,
    borderRadius: 15,
    width: 95,
    alignItems: "center",
  },

  numero: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
  },

  infoTexto: {
    color: "#fff",
    marginTop: 5,
    textAlign: "center",
  },

  destaque: {
    backgroundColor: "#fff",
    margin: 20,
    padding: 20,
    borderRadius: 15,
    borderLeftWidth: 5,
    borderLeftColor: "#d71920",
  },

  destaqueTitulo: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },

  destaqueTexto: {
    color: "#444",
    lineHeight: 22,
  },
});