import { PER_PAGE } from "../constants/data";
import type { GithubRepo, GithubUser } from "../types";

type GithubError = { message: string; documentation_url?: string };

function headers(): HeadersInit {
  const headers: HeadersInit = {};
  return headers;
}

async function baseFetcher<T>(url: string): Promise<T> {
  const res = await fetch(url, { headers: headers() });

  if (res.status === 404) {
    const errBody: GithubError = await res
      .json()
      .catch(() => ({ message: "Not found" }));
    throw new Error(errBody.message || "User not found");
  }
  if (!res.ok) {
    const errBody: GithubError = await res
      .json()
      .catch(() => ({ message: `HTTP ${res.status}` }));

    throw new Error(errBody.message || `HTTP ${res.status}`);
  }

  return res.json() as Promise<T>;
}

export function getUser(username: string) {
  const u = username.trim();
  if (!u) return Promise.reject(new Error("Username is required"));
  return baseFetcher<GithubUser>(`https://api.github.com/users/${u}`);
}

export function getUserRepos(username: string, page: number) {
  const u = username.trim();
  if (!u) return Promise.reject(new Error("Username is required"));
  return baseFetcher<GithubRepo[]>(
    `https://api.github.com/users/${u}/repos?per_page=${PER_PAGE}&page=${page}`
  );
}
