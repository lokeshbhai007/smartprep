import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchResumeHistoryThunk } from "../../redux/resume/resumeThunk";
import { fetchHistoryThunk } from "../../redux/interview/interviewThunk";
import StatsCards from "../../components/dashboard/StatsCards";
import RecentInterviews from "../../components/dashboard/RecentInterviews";
import SessionTrendChart from "../../components/charts/SessionTrendChart";

export default function Dashboard() {
  const dispatch = useDispatch();
  const { history: resumes } = useSelector((s) => s.resume);
  const { history: interviews } = useSelector((s) => s.interview);
  const { user } = useSelector((s) => s.auth);

  useEffect(() => {
    dispatch(fetchResumeHistoryThunk());
    dispatch(fetchHistoryThunk());
  }, []);

  const avgScore = interviews.length
    ? Math.round(interviews.reduce((a, i) => a + (i.score || 0), 0) / interviews.length)
    : 0;

  const trendData = interviews.slice(-10).map((i) => ({
    date: new Date(i.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" }),
    score: i.score || 0,
  }));

  return (
    <div className="p-8 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">
          Good {new Date().getHours() < 12 ? "morning" : "evening"},{" "}
          <span className="text-violet-400">{user?.fullName?.split(" ")[0]}</span>
        </h1>
        <p className="text-zinc-500 text-sm mt-1">Here's your preparation overview</p>
      </div>

      <StatsCards stats={{
        resumes: resumes.length,
        analyses: resumes.length,
        interviews: interviews.length,
        avgScore,
      }} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <SessionTrendChart data={trendData} />
        </div>
        <RecentInterviews interviews={interviews} />
      </div>
    </div>
  );
}