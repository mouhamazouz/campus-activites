import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { Link } from "expo-router";
import { activites } from "../../data/activites";

export default function Accueil() {
  const total = activites.length;

  const completes = activites.filter((a) => a.placesRestantes === 0).length;

  const disponibles = activites.filter((a) => a.placesRestantes > 0).length;

  const places = activites.reduce((somme, a) => somme + a.placesRestantes, 0);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>CampusActivités</Text>

      <Text style={styles.subtitle}>Programme du campus</Text>

      <View style={styles.stats}>
        <Text style={styles.stat}>Activités : {total}</Text>
        <Text style={styles.stat}>Complètes : {completes}</Text>
        <Text style={styles.stat}>Avec des places : {disponibles}</Text>
        <Text style={styles.stat}>Places restantes : {places}</Text>
      </View>

      <Link href="/activites" asChild>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>Toutes les activités</Text>
        </Pressable>
      </Link>

      <Link
        href={{
          pathname: "/activites",
          params: {
            categorie: "atelier",
            disponibles: "1",
          },
        }}
        asChild
      >
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>Ateliers disponibles</Text>
        </Pressable>
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    justifyContent: "center",
    backgroundColor: "#F4F7FC",
  },
  title: {
    fontSize: 29,
    fontWeight: "bold",
    color: "#123B70",
    textAlign: "center",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 19,
    textAlign: "center",
    marginBottom: 25,
  },
  stats: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
  },
  stat: {
    fontSize: 17,
    marginBottom: 12,
    color: "#333333",
  },
  button: {
    backgroundColor: "#123B70",
    padding: 16,
    borderRadius: 10,
    marginBottom: 15,
  },
  buttonText: {
    color: "white",
    textAlign: "center",
    fontSize: 16,
    fontWeight: "bold",
  },
});
