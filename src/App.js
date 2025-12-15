import { useContext, useEffect } from "react";
import { AuthContext } from "./context/AuthContext";
import LoginForm from "./components/LoginForm";
import AdminDashboard from "./components/AdminDashboard";
import UserDashboard from "./components/UserDashboard";
import { initData } from "./utils/storage";

function App() {
  const { currentUser } = useContext(AuthContext);

  useEffect(() => {
    initData();
  }, []);

  if (!currentUser) return <LoginForm />;

  return currentUser.role === "admin"
    ? <AdminDashboard />
    : <UserDashboard />;
}

export default App;
