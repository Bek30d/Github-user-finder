import { useCallback } from "react";
import { getUser } from "../github/api";
import { useUserDataContext } from "../context/UserDataContext";

const keyFor = (username: string) => username;

export default function useUserData() {
  const { setUserData, setError, setLoading } = useUserDataContext();

  const searchUser = useCallback(
    async (username: string) => {
      const query = username.trim();
      if (!query) {
        setUserData(null);
        setError(null);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      const cached = localStorage.getItem(keyFor(query));
      if (cached) {
        const cachedUser = JSON.parse(cached);
        setUserData(cachedUser);
        setLoading(false);
        return;
      }

      try {
        const user = await getUser(query);
        setUserData(user);

        localStorage.setItem(keyFor(query), JSON.stringify(user));
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (err: any) {
        setUserData(null);
        setError(err?.message || "Failed to fetch user");
      } finally {
        setLoading(false);
      }
    },
    [setUserData, setError, setLoading]
  );

  return { searchUser };
}
