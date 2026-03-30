import { Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Register from "./pages/Register";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import { AuthUserContextProvider } from "./context/useAuthUser";
import ProtectedRoute from "./components/ProtectedRoute";
import PostCommentPage from "./pages/PostCommentPage";

function App() {
  return (
    <Routes>
      <Route path="/auth/register" element={<Register />} />
      <Route path="/auth/login" element={<Login />} />
      <Route
        path="/"
        element={
          <AuthUserContextProvider>
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          </AuthUserContextProvider>
        }
      />
        <Route
        path="/posts/:id"
        element={
          <AuthUserContextProvider>
            <ProtectedRoute>
              <PostCommentPage />
            </ProtectedRoute>
          </AuthUserContextProvider>
        }
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default App;
