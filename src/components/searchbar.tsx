import { useState } from "react";

export interface SearchbarProps {
  onSearch: (userName: string) => void;
}

function Searchbar({ onSearch }: SearchbarProps) {
  const [query, setQuery] = useState<string>("");

  return (
    <div className="search-bar">
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search a GitHub username..."
        onKeyDown={(e) => e.key === "Enter" && onSearch(query)}
      />
      <button onClick={() => onSearch(query)}>Search</button>
    </div>
  );
}

export default Searchbar;
