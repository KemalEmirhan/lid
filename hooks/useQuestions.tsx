import { useEffect, useState } from "react";
import { supabase } from "@/utils/supabase";
import { Tables } from "@/database.types";

export const useQuestions = () => {
  const [questions, setQuestions] = useState<Tables<"Questions">[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchQuestions = async () => {
      try {
        const { data, error } = await supabase
          .from("Questions")
          .select()
          .limit(10)
          .order("question_number", { ascending: true });

        if (error) {
          console.error(error);
        } else {
          setQuestions(data as Tables<"Questions">[]);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchQuestions();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { questions, isLoading };
};
