import React from "react";
import { Text, TextStyle } from "react-native";
import { useSelector } from "react-redux";
import { RootState } from "../redux/store";

interface ThemedTextProps {
  type?: "heading" | "subheading" | "paragraph";
  style?: TextStyle;
  children: React.ReactNode;
}

export default function ThemedText({
  type = "paragraph",
  style,
  children,
}: ThemedTextProps) {
  const theme = useSelector((state: RootState) => state.theme);

  const fontSizes = {
    heading: theme.fonts.heading,
    subheading: theme.fonts.subheading,
    paragraph: theme.fonts.paragraph,
  };

  return (
    <Text style={[{ color: theme.colors.text, fontSize: fontSizes[type] }, style]}>
      {children}
    </Text>
  );
}
