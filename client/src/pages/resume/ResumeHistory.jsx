import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { fetchResumeHistoryThunk } from "../../redux/resume/resumeThunk";
import ResumeHistoryList from "../../components/resume/ResumeHistory";
import { useNavigate } from "react-router-dom";

export default function ResumeHistory() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => { dispatch(fetchResumeHistoryThunk()); }, []);

  return (
    <div className="p-8 max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Resume History</h1>
        <p className="text-zinc-500 text-sm mt-1">All your previously uploaded resumes</p>
      </div>
      <ResumeHistoryList onSelect={(r) => navigate("/resume/ats", { state: { resumeId: r._id } })} />
    </div>
  );
}