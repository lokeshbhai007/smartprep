import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { analyzeATSThunk, clearResult } from "../redux/ats/atsSlice";

const GEMINI_ERROR_MSG =
  "Gemini API key is not set or invalid. Please add your key in Settings → API Key.";

export function useATS() {
  const dispatch = useDispatch();
  const { result, loading, error } = useSelector((s) => s.ats);
  const { isSet, isValid } = useSelector((s) => s.gemini);

  const guardedAnalyze = (data) => {
    if (!isSet || !isValid) {
      toast.error(GEMINI_ERROR_MSG, { toastId: "gemini-missing" });
      return Promise.resolve(null);
    }
    return dispatch(analyzeATSThunk(data));
  };

  return {
    result, loading, error,
    analyze: guardedAnalyze,
    clear:   () => dispatch(clearResult()),
  };
}