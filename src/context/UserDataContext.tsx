// context/UserDataContext.tsx
import React, { createContext, useContext, useEffect, useState } from "react";
import type { GithubUser } from "../types";
import { useUserRepoContext } from "./UserRepoContext";

type Context = {
  userData: GithubUser | null;
  setUserData: React.Dispatch<React.SetStateAction<GithubUser | null>>;
  loading: boolean;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
  error: string | null;
  setError: React.Dispatch<React.SetStateAction<string | null>>;
};

const UserContext = createContext<Context | null>(null);
const keyFor = (username: string) => username;

export function UserDataProvider({ children }: { children: React.ReactNode }) {
  const { username } = useUserRepoContext();
  const [userData, setUserData] = useState<GithubUser | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!username) {
      setUserData(null);
      return;
    }
    try {
      const raw = localStorage.getItem(keyFor(username));
      setUserData(raw ? (JSON.parse(raw) as GithubUser) : null);
    } catch {
      setUserData(null);
    }
  }, [username]);

  useEffect(() => {
    if (!username) return;
    if (userData)
      localStorage.setItem(keyFor(username), JSON.stringify(userData));
    else localStorage.removeItem(keyFor(username));
  }, [username, userData]);

  return (
    <UserContext.Provider
      value={{ userData, setUserData, loading, setLoading, error, setError }}
    >
      {children}
    </UserContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useUserDataContext() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be used within <UserProvider>");
  return ctx;
}
