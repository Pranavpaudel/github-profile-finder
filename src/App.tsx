import Searchbar from "./components/searchbar";
import UserCard from "./components/UserCard";
import useGithubUser from "./hooks/useGithubUser";

function App() {
  const { githubUser, repos, loading, error, search } = useGithubUser();

  return (
    <div className="app">
      <h1>GitHub Profile Finder</h1>
      <Searchbar onSearch={search} />

      {loading && <p className="status">Loading...</p>}
      {error && <p className="status error">{error}</p>}
      {githubUser && <UserCard user={githubUser} />}
    </div>
  );
}

export default App;
