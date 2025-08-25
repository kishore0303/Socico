import React from "react";
import { View, FlatList, StyleSheet, useColorScheme } from "react-native";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { Avatar, Text, Searchbar, useTheme } from "react-native-paper";

const Tab = createMaterialTopTabNavigator();

type ChatItem = {
  id: string;
  name: string;
  message: string;
  date: string;
  avatar: string;
};

const data: ChatItem[] = [
  {
    id: "1",
    name: "John Michael",
    message: "We believe this is a great match for you, and we....",
    date: "Mar 24",
    avatar: "https://randomuser.me/api/portraits/men/1.jpg",
  },
  {
    id: "2",
    name: "Savannah Nguyen",
    message: "Let’s connect tomorrow for the session!",
    date: "Mar 24",
    avatar: "https://randomuser.me/api/portraits/women/2.jpg",
  },
  {
    id: "3",
    name: "Darlene Robertson",
    message: "Fitness studio updates are here...",
    date: "Mar 24",
    avatar: "https://randomuser.me/api/portraits/men/3.jpg",
  },
];

function ChatList() {
  const theme = useTheme();
  const [search, setSearch] = React.useState("");

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Searchbar
        placeholder="Search"
        onChangeText={setSearch}
        value={search}
        style={styles.searchbar}
      />
      <FlatList
        data={data.filter(item => item.name.toLowerCase().includes(search.toLowerCase()))}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Avatar.Image size={48} source={{ uri: item.avatar }} />
            <View style={styles.textContainer}>
              <Text style={[styles.name, { color: theme.colors.onBackground }]}>{item.name}</Text>
              <Text style={{ color: theme.colors.onSurfaceVariant }} numberOfLines={1}>
                {item.message}
              </Text>
            </View>
            <Text style={[styles.date, { color: theme.colors.onSurfaceVariant }]}>
              {item.date}
            </Text>
          </View>
        )}
      />
    </View>
  );
}

function Groups() {
  const theme = useTheme();
  return (
    <View style={[styles.center, { backgroundColor: theme.colors.background }]}>
      <Text style={{ color: theme.colors.onBackground }}>Groups feature coming soon</Text>
    </View>
  );
}

function Studio() {
  const theme = useTheme();
  return (
    <View style={[styles.center, { backgroundColor: theme.colors.background }]}>
      <Text style={{ color: theme.colors.onBackground }}>Studios feature coming soon</Text>
    </View>
  );
}

export default function ChatTabs() {
  const scheme = useColorScheme();

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarLabelStyle: { fontSize: 14, fontWeight: "600" },
        tabBarIndicatorStyle: { backgroundColor: scheme === "dark" ? "white" : "black" },
        tabBarStyle: { backgroundColor: scheme === "dark" ? "#121212" : "white" },
      }}
    >
      <Tab.Screen name="Chat" component={ChatList} />
      <Tab.Screen name="Groups" component={Groups} />
      <Tab.Screen name="Studio" component={Studio} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  searchbar: { margin: 10, borderRadius: 10 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#ccc",
  },
  textContainer: { flex: 1, marginLeft: 10 },
  name: { fontSize: 16, fontWeight: "600" },
  date: { fontSize: 12 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
});
