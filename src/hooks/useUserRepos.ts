import { useCallback } from "react";
import { getUserRepos } from "../github/api";
import { useUserRepoContext } from "../context/UserRepoContext";

export default function useUserRepos() {
  const { setUserRepos, setError, setLoading } = useUserRepoContext();

  const searchRepos = useCallback(
    async (username: string) => {
      const query = username.trim();
      if (!query) {
        setUserRepos([]);
        setError(null);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const repos = await getUserRepos(query, 1);
        setUserRepos(repos);
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
      } catch (err: any) {
        setUserRepos([]);
        setError(err?.message || "Failed to fetch user");
      } finally {
        setLoading(false);
      }
    },
    [setUserRepos, setError, setLoading]
  );

  return { searchRepos };
}
