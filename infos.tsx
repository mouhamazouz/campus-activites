import { StyleSheet, Text, View } from "react-native";

export default function Infos() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>À propos de CampusActivités</Text>

      <Text style={styles.text}>Faculté des Sciences Appliquées</Text>

      <Text style={styles.text}>FSA Ouarzazate</Text>

      <Text style={styles.text}>Module : Développement mobile</Text>

      <Text style={styles.text}>Filière : IAIL S5</Text>

      <Text style={styles.text}>
        Les données de cette application sont locales.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 25,
    backgroundColor: "#F4F7FC",
  },
  title: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#123B70",
    textAlign: "center",
    marginBottom: 25,
  },
  text: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 16,
    color: "#333333",
  },
});
