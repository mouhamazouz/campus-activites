import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

import { useLocalSearchParams, useRouter } from "expo-router";

import { activites } from "../../data/activites";

export default function DetailActivite() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const router = useRouter();

  const activite = activites.find((a) => a.id === id);

  const retour = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/activites");
    }
  };

  if (!activite) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Activité introuvable</Text>

        <Text style={styles.text}>
          Aucun résultat pour l'identifiant : {id ?? "absent"}
        </Text>

        <Pressable style={styles.button} onPress={retour}>
          <Text style={styles.buttonText}>Retour aux activités</Text>
        </Pressable>
      </View>
    );
  }

  const complet = activite.placesRestantes === 0;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{activite.titre}</Text>

      <View style={styles.card}>
        <Text style={styles.text}>Catégorie : {activite.categorie}</Text>

        <Text style={styles.text}>Lieu : {activite.lieu}</Text>

        <Text style={styles.text}>Description : {activite.description}</Text>

        <Text style={styles.text}>Capacité : {activite.capacite}</Text>

        <Text style={styles.text}>Inscrits : {activite.inscrits}</Text>

        <Text style={styles.text}>
          Places restantes : {activite.placesRestantes}
        </Text>

        <Text
          style={[styles.status, { color: complet ? "#D32F2F" : "#188447" }]}
        >
          {complet ? "Complet" : "Places disponibles"}
        </Text>
      </View>

      <Pressable style={styles.button} onPress={retour}>
        <Text style={styles.buttonText}>Retour aux activités</Text>
      </Pressable>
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
    fontSize: 26,
    fontWeight: "bold",
    color: "#123B70",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 12,
  },
  text: {
    fontSize: 16,
    marginBottom: 15,
    color: "#333333",
  },
  status: {
    fontSize: 17,
    fontWeight: "bold",
    marginTop: 5,
  },
  button: {
    backgroundColor: "#123B70",
    padding: 16,
    borderRadius: 10,
    marginTop: 20,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },
});
