import { loadSession } from "@/utils/loadSession";
import { createContext, useContext, useEffect, useState } from "react";

const AuthUserContext = createContext(null);

export const AuthUserContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
     function getProfile() {
      try {
        const user = loadSession();
        setUser(user);
      } catch (error) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    }
    getProfile();
  }, []);

  return (
    <AuthUserContext value={{ user, loading }}>{children}</AuthUserContext>
  );
};

export const useAuthUser = () => {
  return useContext(AuthUserContext);
};
