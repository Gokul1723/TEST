import "./App.css";
import { BrowserRouter } from "react-router-dom";
import RouteConfig from "./routes/RouteConfig";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { PublicClientApplication } from "@azure/msal-browser";
import { MsalProvider } from "@azure/msal-react";
import { ToastContainer } from "react-toastify";
import { useEffect, useState } from "react";
import "react-toastify/dist/ReactToastify.css";
import { useUser } from "./contexts/UserContext";


const VITE_GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;
const VITE_MICROSOFT_CLIENT_ID = import.meta.env.VITE_MICROSOFT_CLIENT_ID;
const VITE_MICROSOFT_AUTHORITY = import.meta.env.VITE_MICROSOFT_AUTHORITY;
const VITE_MICROSOFT_REDIRECT_URI = import.meta.env.VITE_MICROSOFT_REDIRECT_URI;

const msalConfig = {
  auth: {
    clientId: VITE_MICROSOFT_CLIENT_ID,
    authority: VITE_MICROSOFT_AUTHORITY,
    redirectUri: VITE_MICROSOFT_REDIRECT_URI,
    postLogoutRedirectUri: "/",
  },
  cache: {
    cacheLocation: "localStorage",
    storeAuthStateInCookie: false,
  },
};

const msalInstance = new PublicClientApplication(msalConfig);

function App() {
  const [isMsalInitialized, setIsMsalInitialized] = useState(false);
  const { setUser, setUserAuthenticated } = useUser();

  useEffect(() => {
    const initializeMsal = async () => {
      await msalInstance.initialize();
      setIsMsalInitialized(true);
    };
    initializeMsal();
  }, []);

  useEffect(() => {
    const authTypes = ["basicauth", "googlesso", "microsoftsso"];
    for (const key of authTypes) {
      const item = localStorage.getItem(key);
      if (item) {
        try {
          const parsed = JSON.parse(item);
          if (parsed.isVerified === true) {
            console.log(`${key} is verified`);
            setUserAuthenticated(true);
            setUser({
              name: parsed.name,
              email: parsed.email,
              authenticationType: parsed.authenticationType,
            });
          } else {
            console.log(`${key} is NOT verified`);
          }
        } catch (err) {
          console.error(`Failed to parse ${key} from localStorage`, err);
        }
      }
    }
  }, []);

  if (!isMsalInitialized) {
    // return <div>Loading...</div>;
  }

  return (
    <GoogleOAuthProvider clientId={VITE_GOOGLE_CLIENT_ID}>
      <MsalProvider instance={msalInstance}>
        <BrowserRouter>
          <RouteConfig />
        </BrowserRouter>
      </MsalProvider>
    </GoogleOAuthProvider>
  );
}

export default App;
