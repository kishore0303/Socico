import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import TabNavigator from "./TabNavigator";
import { Theme } from "@react-navigation/native";
import { fonts } from "../themes/fonts";
import CommonHeader from "./CommonHeader"; // import the header
import DetailsScreen from "./Slider/Drawernavigator"; // example extra screen
import Chats from "../screens/Routes/Chats";

export type RootStackParamList = {
  Main: undefined;
  Details: undefined;
  Chats:undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const customTheme: Theme = {
  dark: false,
  colors: {
    background: "#fff",
    text: "#000",
    card: "#f2f2f2",
    primary: "#000",
    border: "gray",
    notification: "tomato",
  },
  fonts: fonts.navigation,
};

export default function StackNavigator() {
  return (
  <Stack.Navigator
  screenOptions={{
    header: () => null, // default none, overridden per screen
  }}
>
  <Stack.Screen
    name="Main"
    component={TabNavigator}
    options={{ headerShown: false }}
  />

  <Stack.Screen
    name="Details"
    component={DetailsScreen}
    options={{
      header: () => <CommonHeader isTabScreen={false} title="Details" />,
    }}
  />

  <Stack.Screen
    name="Chats"
    component={Chats}
    options={{
      header: () => <CommonHeader isTabScreen={false} title="Chats" />,
    }}
  />
</Stack.Navigator>

  );
}
