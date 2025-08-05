import { View, Text, StyleSheet } from "react-native";
import { useQuestions } from "@/hooks/useQuestions";
import { Button } from "@/components/Button";
import * as Haptics from "expo-haptics";
import { theme } from "@/theme";
import { Card } from "@/components/Card";
import { useState } from "react";

const Home = () => {
  const { questions, isLoading } = useQuestions();
  const options = JSON.parse(questions.at(0)?.options as string);

  // const [currentQuestion, setCurrentQuestion] = useState(0);
  // const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  // const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const handleStartQuiz = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  return (
    <View style={styles.container}>
      <View style={styles.cardContainer}>
        <Card>
          <View style={styles.headerContainer}>
            <Text style={styles.header}>Question 1 of {questions.length}</Text>
          </View>
          <Text style={styles.question}>{questions.at(0)?.question}</Text>
          <View style={styles.answerContainer}>
            <View style={styles.answerButton}>
              <Text style={styles.answer}>{options.at(0)}</Text>
            </View>
            <View style={styles.answerButton}>
              <Text style={styles.answer}>{options.at(1)}</Text>
            </View>
            <View style={styles.answerButton}>
              <Text style={styles.answer}>{options.at(2)}</Text>
            </View>
            <View style={styles.answerButton}>
              <Text style={styles.answer}>{options.at(3)}</Text>
            </View>
          </View>
        </Card>
      </View>
      <View style={styles.buttonContainer}>
        <Button onPress={handleStartQuiz} text="Next" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.orange,
    alignItems: "center",
    justifyContent: "center",
  },
  headerContainer: {
    justifyContent: "flex-start",
    alignItems: "flex-start",
    width: "100%",
  },
  header: {
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 16,
    color: theme.colors.gray,
  },
  buttonContainer: {
    width: "100%",
    flex: 1,
  },
  cardContainer: {
    width: "100%",
    padding: 16,
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  question: {
    fontSize: 20,
    fontWeight: "500",
    color: theme.colors.black,
    textAlign: "left",
  },
  questionContainer: {
    padding: 10,
    borderBottomWidth: 1,
  },
  answerContainer: {
    flexDirection: "column",
    justifyContent: "flex-start",
    alignItems: "flex-start",
    width: "100%",
    marginTop: 16,
  },
  answer: {
    fontSize: 16,
    fontWeight: "500",
    color: theme.colors.black,
    textAlign: "left",
  },
  answerButton: {
    backgroundColor: theme.colors.white,
    padding: 16,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: theme.colors.white,
    width: "100%",
  },
});

export default Home;
