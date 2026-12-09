import { Navigate, Route, Routes } from "react-router-dom";
import ScrollToHash from "./components/ScrollToHash.jsx";
import Home from "./pages/Home.jsx";
import Explore from "./pages/Explore.jsx";
import Quiz from "./pages/Quiz.jsx";
import Profile from "./pages/Profile.jsx";
import Login from "./pages/Login.jsx";
import CreateProfile from "./pages/CreateProfile.jsx";
import MyProfile from "./pages/MyProfile.jsx";
import OwnProfile from "./pages/OwnProfile.jsx";

// Each original .html file is now one route:
//   index.html           -> /
//   explore.html         -> /explore
//   quiz.html            -> /quiz
//   profile.html?id=...  -> /profile?id=...
//   login.html           -> /login
//   create-profile.html  -> /create-profile
//   my-profile.html      -> /my-profile
export default function App() {
  return (
    <>
      {/* Handles #section links (e.g. /#vibes) and scrolls to the top on page change */}
      <ScrollToHash />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/login" element={<Login />} />
        <Route path="/create-profile" element={<CreateProfile />} />
        <Route path="/my-profile" element={<MyProfile />} />
        <Route path="/me" element={<OwnProfile />} />
        {/* Unknown URLs go back to the home page */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
