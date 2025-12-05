import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import Contextshare from "./context/ContextShare.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <GoogleOAuthProvider clientId='783835996757-quig8im9s1sa03bs7tsvllpsjsftv4mq.apps.googleusercontent.com'>
        <Contextshare>
          <App />
        </Contextshare>
      </GoogleOAuthProvider>
    </BrowserRouter>
  </StrictMode>
);
