import { FlatList, StyleSheet, Text, View } from "react-native";

import { useLocalSearchParams } from "expo-router";
import CarteActivite from "../../components/CarteActivite";
import { activites } from "../../data/activites";

export default function ListeActivites() {
  const params = useLocalSearchParams<{
    categorie?: string;
    disponibles?: string;
  }>();

  const categorie = Array.isArray(params.categorie)
    ? params.categorie[0]
    : params.categorie;

  const disponibles = Array.isArray(params.disponibles)
    ? params.disponibles[0]
    : params.disponibles;

  const resultat = activites.filter((a) => {
    const bonneCategorie =
      !categorie || a.categorie.toLowerCase() === categorie.toLowerCase();

    const bonneDisponibilite = disponibles !== "1" || a.placesRestantes > 0;

    return bonneCategorie && bonneDisponibilite;
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Liste des activités</Text>

      <Text style={styles.count}>{resultat.length} activité(s) trouvée(s)</Text>

      {resultat.length === 0 ? (
        <Text style={styles.empty}>
          Aucune activité ne correspond aux filtres.
        </Text>
      ) : (
        <FlatList
          data={resultat}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <CarteActivite activite={item} />}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: "#F4F7FC",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#123B70",
    marginBottom: 10,
  },
  count: {
    fontSize: 15,
    color: "#555555",
    marginBottom: 15,
  },
  empty: {
    textAlign: "center",
    marginTop: 30,
    fontSize: 16,
    color: "#D32F2F",
  },
  list: {
    paddingBottom: 20,
  },
});
