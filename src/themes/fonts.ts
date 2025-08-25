export type FontWeight = "normal" | "500" | "bold" | "900";

export interface AppFonts {
  heading: number;
  subheading: number;
  paragraph: number;
  family: string;
  navigation: {
    regular: { fontFamily: string; fontWeight: FontWeight };
    medium: { fontFamily: string; fontWeight: FontWeight };
    bold: { fontFamily: string; fontWeight: FontWeight };
    heavy: { fontFamily: string; fontWeight: FontWeight };
  };
}

export const fonts: AppFonts = {
  heading: 24,
  subheading: 18,
  paragraph: 14,
  family: "System", // replace later with Poppins/Roboto etc.

  navigation: {
    regular: { fontFamily: "System", fontWeight: "normal" },
    medium: { fontFamily: "System", fontWeight: "500" },
    bold: { fontFamily: "System", fontWeight: "bold" },
    heavy: { fontFamily: "System", fontWeight: "900" },
  },
};
