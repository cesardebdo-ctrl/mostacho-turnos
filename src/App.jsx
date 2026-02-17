import { AuthProvider, useAuth } from "./auth/AuthContext";
import Login from "./components/Login.jsx";
import BookingPanel from "./components/BookingPanel.jsx";
import AdminPanel from "./components/AdminPanel.jsx";

import "./App.css";

function AppContent() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-black text-white">
      {!user ? <Login /> : <AdminPanel />}
      <BookingPanel />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
