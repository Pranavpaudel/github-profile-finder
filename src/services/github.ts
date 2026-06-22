import type { GithubUser, GithubRepo } from "../types/github";

const baseUrl = "https://api.github.com";

export async function fetchUser(username: string): Promise<GithubUser> {
  const response = await fetch(`${baseUrl}/users/${username}`);

  if (!response.ok) {
    throw new Error(`User not found (status ${response.status})`);
  }

  return response.json();
}

export async function fetchRepos(username: string): Promise<GithubRepo[]> {
  const response = await fetch(`${baseUrl}/users/${username}/repos?sort=updated&per_page=10`);

  if (!response.ok) {
    throw new Error(`Could not load repos (status ${response.status})`);
  }

  return response.json();
}