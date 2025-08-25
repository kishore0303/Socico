import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Icon from "react-native-vector-icons/MaterialIcons"; // Material Icons
import Ionicons from "react-native-vector-icons/Ionicons"; // Ionicons
import HomeScreen from "../screens/HomeScreen";
import ExploreScreen from "../screens/ExploreScreen";
import AddPostScreen from "../screens/AddPostScreen";
import EventScreen from "../screens/EventScreen";
import DashboardScreen from "../screens/DashboardScreen";
import CommonHeader from "./CommonHeader";

export type RootTabParamList = {
  Home: undefined;
  Explore: undefined;
  AddPost: undefined;
  Event: undefined;
  Dashboard: undefined;
};

const Tab = createBottomTabNavigator<RootTabParamList>();

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        header: () => <CommonHeader isTabScreen={true} />,
        tabBarIcon: ({ color, size }) => {
          let iconName: string = "";

          switch (route.name) {
            case "Home":
              iconName = "home";
              return <Icon name={iconName} size={size} color={color} />;
            case "Explore":
              iconName = "search";
              return <Icon name={iconName} size={size} color={color} />;
            case "AddPost":
              iconName = "add-circle-outline";
              return <Ionicons name={iconName} size={size} color={color} />;
            case "Event":
              iconName = "event";
              return <Icon name={iconName} size={size} color={color} />;
            case "Dashboard":
              iconName = "dashboard";
              return <Icon name={iconName} size={size} color={color} />;
            default:
              return null;
          }
        },
        tabBarActiveTintColor: "#007AFF", // Active tab color
        tabBarInactiveTintColor: "gray", // Inactive tab color
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Explore" component={ExploreScreen} />
      <Tab.Screen name="AddPost" component={AddPostScreen} />
      <Tab.Screen name="Event" component={EventScreen} />
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
    </Tab.Navigator>
  );
}
