import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/landing-page";
import Login from "./pages/login";
import Register from "./pages/register";
import { AuthProvider, useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";
import FeedPage from "./pages/FeedPage";
import SettingsPage from "./pages/Settings-Page";
import Navbar from "./components/Navbar";
import CreatePostPage from "./pages/CreatePostPage";
import PostDetailPage from "./components/PostDetailPage";
import ErrorBoundary from "./components/ErrorBoundary";

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <AppRoutes />
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

// This is a separate component so that useAuth() runs INSIDE AuthProvider,
// not in the same component that renders AuthProvider itself.
function AppRoutes() {
  const { isLoading, isAuthenticated } = useAuth();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route element={<PublicRoute isAuthenticated={isAuthenticated} />}>
        <Route
          path="/login"
          element={
            <>
              <Navbar />
              <Login />
            </>
          }
        />

        <Route
          path="/register"
          element={
            <>
              <Navbar />
              <Register />
            </>
          }
        />
      </Route>

      {/* All protectesd pages go inside this wrapper as nested routes */}
      <Route element={<ProtectedRoute isAuthenticated={isAuthenticated} />}>
        <Route
          path="/feed"
          element={
            <>
              <Navbar />
              <FeedPage />
            </>
          }
        />
        <Route
          path="/settings"
          element={
            <>
              <Navbar />
              <SettingsPage />
            </>
          }
        />
        <Route
          path="/create-post"
          element={
            <>
              <Navbar />
              <CreatePostPage />
            </>
          }
        />

        <Route
          path="/post/:postId"
          element={
            <>
              <Navbar />
              <PostDetailPage />
            </>
          }
        />
      </Route>
    </Routes>
  );
}
