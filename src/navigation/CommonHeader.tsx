import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Animated,
  Modal,
} from "react-native";
import { useTheme } from "@react-navigation/native";
import { useNavigation } from "@react-navigation/native";
import Icon from "react-native-vector-icons/MaterialIcons";
import DetailsScreen from "./Slider/Drawernavigator";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "./StackNavigator"; 

const { width } = Dimensions.get("window");

type HeaderProps = {
  isTabScreen?: boolean;
  title?: string;
};

// Type-safe navigation
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;
export default function CommonHeader({ isTabScreen = true, title }: HeaderProps) {
  const navigation = useNavigation<NavigationProp>();
  const { colors, dark } = useTheme();
  const [isDrawerOpen, setDrawerOpen] = useState(false);

  const translateX = useRef(new Animated.Value(-width * 0.7)).current; 

  const openDrawer = () => {
    setDrawerOpen(true);
    Animated.timing(translateX, {
      toValue: 0,
      duration: 250,
      useNativeDriver: true,
    }).start();
  };

  const closeDrawer = () => {
    Animated.timing(translateX, {
      toValue: -width * 0.6,
      duration: 250,
      useNativeDriver: true,
    }).start(() => setDrawerOpen(false));
  };

  return (
    <>
      {/* Header */}
      <View
        style={[
          styles.headerContainer,
          { backgroundColor: colors.card, borderBottomColor: colors.border },
        ]}
      >
        {/* Left Section */}
        {isTabScreen ? (
          <TouchableOpacity onPress={openDrawer}>
            <Image
              source={{ uri: "https://i.pravatar.cc/150?img=12" }}
              style={styles.avatar}
            />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon name="arrow-back" size={26} color={colors.text} />
          </TouchableOpacity>
        )}

        {/* Middle Section */}
        <View style={styles.centerContainer}>
          {isTabScreen ? (
            <View
              style={[
                styles.searchBox,
                {
                  backgroundColor: dark ? "#111" : "#f0f0f0",
                  borderColor: dark ? "#222" : "#ddd",
                },
              ]}
            >
              <Icon name="search" size={20} color={dark ? "#aaa" : "#555"} />
              <TextInput
                placeholder="Search"
                placeholderTextColor={dark ? "#aaa" : "#777"}
                style={[styles.searchInput, { color: colors.text }]}
              />
            </View>
          ) : (
            <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
          )}
        </View>

        {/* Right Section */}
        <View style={styles.rightContainer}>
          <TouchableOpacity onPress={() => navigation.navigate("Chats")}>
            <Icon name="chat-bubble-outline" size={24} color={colors.text} />
          </TouchableOpacity>
          <TouchableOpacity style={{ marginLeft: 15 }}>
            <Icon name="notifications" size={24} color={colors.text} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Drawer Modal */}
      <Modal transparent visible={isDrawerOpen} animationType="none">
        {/* Dimmed overlay */}
        <TouchableOpacity
          style={styles.overlay}
          activeOpacity={1}
          onPress={closeDrawer}
        />
        {/* Sliding Drawer */}
        <Animated.View
          style={[
            styles.drawerContainer,
            {
              backgroundColor: colors.card,
              transform: [{ translateX }],
            },
          ]}
        >
          <DetailsScreen />
        </Animated.View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    paddingTop: 30,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  centerContainer: {
    flex: 1,
    marginHorizontal: 10,
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 25,
    paddingHorizontal: 12,
    height: 40,
    borderWidth: 1,
  },
  searchInput: {
    marginLeft: 8,
    flex: 1,
    fontSize: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
  },
  rightContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  overlay: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(0,0,0,0.3)",
  },
  drawerContainer: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    width: width * 0.7,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 6,
    elevation: 8,
  },
});
