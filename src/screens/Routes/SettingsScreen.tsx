import React from "react";
import { View, Button, StyleSheet } from "react-native";
import { useDispatch } from "react-redux";
import { toggleTheme } from "../../redux/themeSlice";
import ThemedText from "../../components/ThemedText";

export default function HomeScreen() {
  const dispatch = useDispatch();

  return (
    <View style={styles.container}>
      <ThemedText type="heading">Heading Text</ThemedText>
      <ThemedText type="subheading">Subheading Text</ThemedText>
      <ThemedText>This is a paragraph.</ThemedText>

      <Button title="Toggle Theme" onPress={() => dispatch(toggleTheme())} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
});
