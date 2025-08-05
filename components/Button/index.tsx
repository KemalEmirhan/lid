import { Text, StyleSheet, Pressable } from "react-native";
import Animated, {
  useSharedValue,
  withTiming,
  Easing,
} from "react-native-reanimated";
import { theme } from "@/theme";

type ButtonProps = {
  onPress: () => void;
  text: string;
};

export const Button = ({ onPress, text }: ButtonProps) => {
  const animated = useSharedValue(1);

  const animatePressIn = () => {
    animated.value = withTiming(0.98, {
      duration: 150,
      easing: Easing.inOut(Easing.ease),
    });
  };
  const animatePressOut = () => {
    animated.value = withTiming(1, {
      duration: 150,
      easing: Easing.inOut(Easing.ease),
    });
  };

  return (
    <Animated.View
      style={[styles.container, { transform: [{ scale: animated }] }]}
    >
      <Pressable
        style={styles.button}
        onPress={onPress}
        onPressIn={animatePressIn}
        onPressOut={animatePressOut}
      >
        <Text style={styles.buttonText}>{text}</Text>
      </Pressable>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    paddingHorizontal: 20,
  },
  button: {
    backgroundColor: theme.colors.white,
    minHeight: 48,
    padding: 16,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: theme.colors.white,
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: theme.colors.black,
    fontSize: 16,
    fontWeight: "bold",
  },
});
