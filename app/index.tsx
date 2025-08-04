import { supabase } from "@/utils/supabase";
import { useEffect, useState } from "react";
import { View, Text } from "react-native";

const Home = () => {
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    const fetchQuestions = async () => {
      const { data, error } = await supabase.from("Questions").select("*");
      if (error) {
        console.error(error);
      } else {
        setQuestions(data);
      }
    };
    fetchQuestions();
  }, []);

  return (
    <View>
      <Text>Home</Text>
    </View>
  );
};

export default Home;
