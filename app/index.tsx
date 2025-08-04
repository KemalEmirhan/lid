import { supabase } from "@/utils/supabase";
import { useEffect, useState } from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { Tables } from "@/database.types";

const Home = () => {
  const [questions, setQuestions] = useState<Tables<"Questions">[]>([]);

  useEffect(() => {
    const fetchQuestions = async () => {
      const { data, error } = await supabase
        .from("Questions")
        .select()
        .order("question_number", { ascending: true });

      if (error) {
        console.error(error);
      } else {
        setQuestions(data as Tables<"Questions">[]);
      }
    };
    fetchQuestions();
  }, []);

  return (
    <View style={styles.container}>
      <Text>Home</Text>

      <Text>There are {questions.length} questions</Text>
      <FlatList
        data={questions}
        keyExtractor={(item) => item.question_number.toString()}
        renderItem={({ item }) => (
          <View style={styles.questionContainer}>
            <Text style={styles.question}>{item.question}</Text>
          </View>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  question: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
  },
  questionContainer: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#ccc",
  },
});

export default Home;
