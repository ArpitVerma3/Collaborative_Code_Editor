import "./App.css";
import HomePage from "./components/home";
import EditPage from "./components/editorPage";
import AuthPage from "./components/auth";
import { getCurrentUser } from "./api";
import { Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { useEffect, useState } from "react";

function App() {
  const [user, setUser] = useState(null);
  const [authMode, setAuthMode] = useState(null);

  useEffect(() => {
    getCurrentUser().then(setUser);
  }, []);

  const logout = () => {
    localStorage.removeItem("codeforge_token");
    setUser(null);
  };

  const handleAuthenticated = (authenticatedUser) => {
    setUser(authenticatedUser);
    setAuthMode(null);
  };

  return (
    <>
      <Toaster position="top-center"></Toaster>
      <Routes>
        <Route
          path="/"
          element={
            <HomePage user={user} onLogout={logout} onAuth={setAuthMode} />
          }
        />
        <Route path="/editor/:roomId" element={<EditPage />} />
      </Routes>
      {authMode && (
        <div className="authOverlay">
          <button
            className="authClose"
            type="button"
            onClick={() => setAuthMode(null)}
            aria-label="Close authentication"
          >
            &times;
          </button>
          <AuthPage
            initialMode={authMode}
            onAuthenticated={handleAuthenticated}
          />
        </div>
      )}
    </>
  );
}

export default App;
