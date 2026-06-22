// The shape of a GitHub user profile (only the fields we use)
export interface GithubUser {
  login: string;          // username
  name: string | null;    // display name — can be null if user didn't set one
  avatar_url: string;     // URL to their profile picture
  bio: string | null;     
  followers: number;
  following: number;
  public_repos: number;
  html_url: string;       // link to their GitHub profile page
}

// The shape of a single repository
export interface GithubRepo {
  id: number;                
  name: string;
  description: string | null;
  html_url: string;           // link to the repo
  stargazers_count: number;   // star count
}