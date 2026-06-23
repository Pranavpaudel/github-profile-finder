import type { GithubUser } from "../types/github";

interface UserCardProps {
  user: GithubUser;
}

function UserCard({ user }: UserCardProps) {
  return (
    <div className="user-card">
      <img src={user.avatar_url} alt={user.login} className="avatar" />
      <div className="user-info">
        <h2>{user.name ?? user.login}</h2>
        <p className="username">@{user.login}</p>
        {user.bio && <p className="bio">{user.bio}</p>}
        <div className="stats">
          <span>👥 {user.followers} followers</span>
          <span>➡️ {user.following} following</span>
          <span>📁 {user.public_repos} repos</span>
        </div>
        <a href={user.html_url} target="_blank" rel="noreferrer" className="profile-link">
          View on GitHub
        </a>
      </div>
    </div>
  );
}

export default UserCard;