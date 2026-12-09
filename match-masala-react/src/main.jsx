import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { ProfilesProvider } from "./context/ProfilesContext.jsx";

// The ORIGINAL stylesheet, imported once for the whole app (unchanged).
import "./styles/style1.css";
// Makes React's #root wrapper invisible to the layout (see the file for details).
import "./styles/react-root.css";
// Styles for the navbar avatar and the My Profile page
import "./styles/extras.css";

// BrowserRouter gives us clean URLs (/explore, /quiz ...) using the browser history API.
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <ProfilesProvider>
        <App />
      </ProfilesProvider>
    </BrowserRouter>
  </StrictMode>
);
