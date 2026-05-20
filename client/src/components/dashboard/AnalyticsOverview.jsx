import SessionTrendChart from "../charts/SessionTrendChart";
import StatsCards from "./StatsCards";

export default function AnalyticsOverview({ stats, trendData }) {
  return (
    <div className="space-y-6">
      <StatsCards stats={stats} />
      {trendData?.length > 0 && <SessionTrendChart data={trendData} />}
    </div>
  );
}