// src/navigation/CustomDrawer.tsx
import React from "react";
import {
  DrawerContentScrollView,
  DrawerItem
} from "@react-navigation/drawer";
import { View, Text, Image, StyleSheet } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import { toggleTheme } from "../../redux/themeSlice";
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import Ionicons from "react-native-vector-icons/Ionicons";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";

export default function CustomDrawer(props: any) {
  const dispatch = useDispatch();
  const theme = useSelector((state: RootState) => state.theme);

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <DrawerContentScrollView {...props} contentContainerStyle={{ paddingTop: 0 }}>
        {/* Profile Section */}
        <View style={styles.profileSection}>
          <Image
            source={{ uri: "https://i.pravatar.cc/150?img=12" }}
            style={styles.profileImage}
          />
          <Text style={[styles.name, { color: theme.colors.text }]}>John Simon</Text>
          <Text style={{ color: theme.colors.text, opacity: 0.7 }}>#StayConsistent 💪</Text>
        </View>

        {/* Menu Items */}
        <DrawerItem
          label="Profile"
          labelStyle={[styles.label, { color: theme.colors.text }]}
          icon={({ size }) => <Ionicons name="person-outline" size={size} color={theme.colors.text} />}
          onPress={() => props.navigation.navigate("Profile")}
        />
        <DrawerItem
          label="Rewards & Referrals"
          labelStyle={[styles.label, { color: theme.colors.text }]}
          icon={({ size }) => <MaterialCommunityIcons name="gift-outline" size={size} color={theme.colors.text} />}
          onPress={() => {}}
        />
        <DrawerItem
          label="Settings"
          labelStyle={[styles.label, { color: theme.colors.text }]}
          icon={({ size }) => <Ionicons name="settings-outline" size={size} color={theme.colors.text} />}
          onPress={() => props.navigation.navigate("Settings")}
        />
        <DrawerItem
          label="Switch to Prohub"
          labelStyle={[styles.label, { color: theme.colors.text }]}
          icon={({ size }) => <MaterialCommunityIcons name="account-switch" size={size} color={theme.colors.text} />}
          onPress={() => {}}
        />
      </DrawerContentScrollView>

      {/* Bottom Section */}
      <View style={styles.footer}>
        <DrawerItem
          label={theme.mode === "light" ? "Switch to Dark" : "Switch to Light"}
          labelStyle={[styles.label, { color: theme.colors.text }]}
          icon={({ size }) => (
            <MaterialIcons
              name={theme.mode === "light" ? "dark-mode" : "light-mode"}
              size={size}
              color={theme.colors.text}
            />
          )}
          onPress={() => dispatch(toggleTheme())}
        />
        <DrawerItem
          label="Log Out"
          labelStyle={[styles.label, { color: theme.colors.text }]}
          icon={({ size }) => <MaterialIcons name="logout" size={size} color={theme.colors.text} />}
          onPress={() => {}}
        />
        <DrawerItem
          label="More"
          labelStyle={[styles.label, { color: theme.colors.text }]}
          icon={({ size }) => <MaterialIcons name="more-horiz" size={size} color={theme.colors.text} />}
          onPress={() => {}}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  profileSection: { padding: 20, alignItems: "flex-start" },
  profileImage: { width: 80, height: 80, borderRadius: 40, marginBottom: 10 },
  name: { fontSize: 18, fontWeight: "600" },
  label: { fontSize: 16 },
  footer: { borderTopWidth: 0.5, borderTopColor: "#ccc", paddingBottom: 10 },
});
