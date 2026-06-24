import Searchbar from "./components/searchbar";
import UserCard from "./components/userCard";
import RepoList from "./components/repoList";
import useGithubUser from "./hooks/useGithubUser";
import "./App.css";

function App() {
  const { githubUser, repos, loading, error, search } = useGithubUser();

  return (
    <div className="app">
      <h1>GitHub Profile Finder</h1>
      <Searchbar onSearch={search} />

      {loading && <p className="status">Loading...</p>}
      {error && <p className="status error">{error}</p>}
      {githubUser && (
        <>
          <UserCard user={githubUser} />
          <RepoList repos={repos} />
        </>
      )}
    </div>
  );
}

export default App;
