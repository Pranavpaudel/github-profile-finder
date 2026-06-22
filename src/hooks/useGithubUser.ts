import { useState } from "react";
import { fetchUser, fetchRepos } from "../services/github";
import type { GithubUser, GithubRepo } from "../types/github";

function useGithubUser() {
  const [githubUser, setGithubUser] = useState<GithubUser | null>(null);
  const [repos, setRepos] = useState<GithubRepo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function search(userName: string) {
    setLoading(true);
    setError(null);
    try {
      const user = await fetchUser(userName);
      setGithubUser(user);

      const userRepos = await fetchRepos(userName);
      setRepos(userRepos);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  }

  return { githubUser, repos, loading, error, search };
}

export default useGithubUser;
