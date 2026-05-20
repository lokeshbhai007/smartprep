import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";

import MainLayout from "../layouts/MainLayout";
import DashboardLayout from "../layouts/DashboardLayout";
import AuthLayout from "../layouts/AuthLayout";

import Home from "../pages/landing/Home";
import Features from "../pages/landing/Features";
import Pricing from "../pages/landing/Pricing";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import Dashboard from "../pages/dashboard/Dashboard";
import Profile from "../pages/dashboard/Profile";
import UploadResume from "../pages/resume/UploadResume";
import ATSAnalyzer from "../pages/resume/ATSAnalyzer";
import ResumeHistory from "../pages/resume/ResumeHistory";
import MockInterview from "../pages/interview/MockInterview";
import InterviewHistory from "../pages/interview/InterviewHistory";
import ResumeGenerator from "../pages/jd/ResumeGenerator";
import ApiKeySettings from "../pages/settings/ApiKeySettings";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public landing */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/features" element={<Features />} />
        <Route path="/pricing" element={<Pricing />} />
      </Route>

      {/* Auth pages */}
      <Route element={<PublicRoute />}>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>
      </Route>

      {/* Protected dashboard */}
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard/profile" element={<Profile />} />
          <Route path="/resume/upload" element={<UploadResume />} />
          <Route path="/resume/ats" element={<ATSAnalyzer />} />
          <Route path="/resume/history" element={<ResumeHistory />} />
          <Route path="/interview" element={<MockInterview />} />
          <Route path="/interview/history" element={<InterviewHistory />} />
          <Route path="/jd" element={<ResumeGenerator />} />
          <Route path="/settings" element={<ApiKeySettings />} />
        </Route>
      </Route>
    </Routes>
  );
}



// import { Routes, Route } from "react-router-dom";

// import MainLayout from "../layouts/MainLayout";
// import DashboardLayout from "../layouts/DashboardLayout";
// import AuthLayout from "../layouts/AuthLayout";

// import Home from "../pages/landing/Home";
// import Features from "../pages/landing/Features";
// import Pricing from "../pages/landing/Pricing";
// import Login from "../pages/auth/Login";
// import Register from "../pages/auth/Register";
// import Dashboard from "../pages/dashboard/Dashboard";
// import Profile from "../pages/dashboard/Profile";
// import UploadResume from "../pages/resume/UploadResume";
// import ATSAnalyzer from "../pages/resume/ATSAnalyzer";
// import ResumeHistory from "../pages/resume/ResumeHistory";
// import MockInterview from "../pages/interview/MockInterview";
// import InterviewHistory from "../pages/interview/InterviewHistory";
// import ResumeGenerator from "../pages/jd/ResumeGenerator";
// import ApiKeySettings from "../pages/settings/ApiKeySettings";

// export default function AppRoutes() {
//   return (
//     <Routes>

//       {/* Landing */}
//       <Route element={<MainLayout />}>
//         <Route path="/" element={<Home />} />
//         <Route path="/features" element={<Features />} />
//         <Route path="/pricing" element={<Pricing />} />
//       </Route>

//       {/* Auth */}
//       <Route element={<AuthLayout />}>
//         <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<Register />} />
//       </Route>

//       {/* Dashboard */}
//       <Route element={<DashboardLayout />}>
//         <Route path="/dashboard" element={<Dashboard />} />
//         <Route path="/dashboard/profile" element={<Profile />} />
//         <Route path="/resume/upload" element={<UploadResume />} />
//         <Route path="/resume/ats" element={<ATSAnalyzer />} />
//         <Route path="/resume/history" element={<ResumeHistory />} />
//         <Route path="/interview" element={<MockInterview />} />
//         <Route path="/interview/history" element={<InterviewHistory />} />
//         <Route path="/jd" element={<ResumeGenerator />} />
//         <Route path="/settings" element={<ApiKeySettings />} />
//       </Route>

//     </Routes>
//   );
// }