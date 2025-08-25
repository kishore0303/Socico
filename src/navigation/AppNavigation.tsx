import React from "react";
import { NavigationContainer, Theme } from "@react-navigation/native";
import { useSelector } from "react-redux";
import { RootState } from "../redux/store";
import { fonts } from "../themes/fonts";   // ⬅️ Import centralized fonts
import StackNavigator from "./StackNavigator";

export default function AppNavigation() {
  const theme = useSelector((state: RootState) => state.theme);

  const navigationTheme: Theme = {
    dark: theme.mode === "dark",
    colors: {
      background: theme.colors.background,
      text: theme.colors.text,
      card: theme.colors.tabBar,
      primary: theme.colors.text,
      border: "gray",
      notification: "tomato",
    },
    fonts: fonts.navigation, // ⬅️ Centralized fonts
  };

  return (
    <NavigationContainer theme={navigationTheme}>
      <StackNavigator />
    </NavigationContainer>
  );
}
