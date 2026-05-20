import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import {
  startInterviewThunk,
  submitAnswerThunk,
  fetchReportThunk,
  fetchHistoryThunk,
} from "../redux/interview/interviewThunk";
import { clearSession } from "../redux/interview/interviewSlice";

const GEMINI_ERROR_MSG =
  "Gemini API key is not set or invalid. Please add your key in Settings → API Key.";

export function useInterview() {
  const dispatch = useDispatch();
  const { session, currentQuestion, answers, report, history, loading, error } =
    useSelector((s) => s.interview);
  const { isSet, isValid } = useSelector((s) => s.gemini);

  const guardedDispatch = (thunkFn) => {
    if (!isSet || !isValid) {
      toast.error(GEMINI_ERROR_MSG, { toastId: "gemini-missing" });
      return Promise.resolve(null);
    }
    return dispatch(thunkFn);
  };

  return {
    session, currentQuestion, answers, report, history, loading, error,
    start:       (data) => guardedDispatch(startInterviewThunk(data)),
    answer:      (data) => guardedDispatch(submitAnswerThunk(data)),
    fetchReport: (id)   => guardedDispatch(fetchReportThunk(id)),
    fetchHistory: ()    => guardedDispatch(fetchHistoryThunk()),
    clear: () => dispatch(clearSession()),
  };
}