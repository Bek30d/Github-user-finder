export type GithubUser = {
  login: string;
  avatar_url: string;
  followers: number;
  following: number;
  html_url: string;
  public_repos: number;
  name?: string;
  bio?: string;
  company?: string;
  location?: string;
  blog?: string;
  twitter_username?: string;
  email?: string;
  hireable?: boolean;
  created_at?: string;
  updated_at?: string;
  type?: string;
};

export type GithubRepo = {
  id: number;
  name: string;
  html_url: string;
  description?: string;
  stargazers_count: number;
};
