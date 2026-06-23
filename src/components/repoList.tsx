import type { GithubRepo } from "../types/github";

interface RepoListProps {
  repos: GithubRepo[];
}

function RepoList({ repos }: RepoListProps) {
  if (repos.length === 0) {
    return <p className="no-repos">No repositories found</p>;
  }

  return (
    <div className="repo-list">
      <h3>Recent Repositories ({repos.length})</h3>
      <div className="repos-container">
        {repos.map((repo) => (
          <div key={repo.id} className="repo-card">
            <h4>
              <a href={repo.html_url} target="_blank" rel="noreferrer">
                {repo.name}
              </a>
            </h4>
            {repo.description && <p>{repo.description}</p>}
            <div className="repo-footer">
              <span className="stars">⭐ {repo.stargazers_count}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RepoList;