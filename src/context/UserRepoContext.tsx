import React, { createContext, useContext, useState } from "react";
import type { GithubRepo } from "../types";

type Context = {
  userRepos: GithubRepo[];
  setUserRepos: React.Dispatch<React.SetStateAction<GithubRepo[]>>;
  loading: boolean;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
  error: string | null;
  setError: React.Dispatch<React.SetStateAction<string | null>>;
  username: string;
  setUserName: React.Dispatch<React.SetStateAction<string>>;
};

const UserContext = createContext<Context | null>(null);

export function UserRepoProvider({ children }: { children: React.ReactNode }) {
  const [userRepos, setUserRepos] = useState<GithubRepo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [username, setUserName] = useState<string>("");

  return (
    <UserContext.Provider
      value={{
        loading,
        setLoading,
        error,
        setError,
        userRepos,
        setUserRepos,
        username,
        setUserName,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useUserRepoContext() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be used within <UserProvider>");
  return ctx;
}
