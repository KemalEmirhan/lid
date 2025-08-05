import { View, StyleSheet } from "react-native";
import { theme } from "@/theme";

export const Card = ({ children }: React.PropsWithChildren) => {
  return <View style={styles.container}>{children}</View>;
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.white,
    padding: 16,
    borderRadius: 16,
    width: "100%",
    justifyContent: "center",
    flexDirection: "column",
    alignItems: "center",
  },
});
