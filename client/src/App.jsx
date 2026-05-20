import { BrowserRouter } from "react-router-dom";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { Bounce, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import AppProvider from "./app/provider";
import AppRoutes from "./routes/AppRoutes";
import { fetchProfileThunk } from "./redux/auth/authThunk";

function AppContent() {
  const dispatch = useDispatch();

  // On every fresh load/refresh, re-validate the httpOnly cookie with the server.
  // Until this resolves, ProtectedRoute will show a spinner instead of redirecting.
  useEffect(() => {
    dispatch(fetchProfileThunk());
  }, [dispatch]);

  return (
    <BrowserRouter>
      <AppRoutes />
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
        transition={Bounce}
      />
    </BrowserRouter>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;