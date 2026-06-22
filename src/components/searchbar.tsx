import { useState } from "react";

export interface SearchbarProps {
  onSearch: (userName: string) => void;
}

function Searchbar({ onSearch }: SearchbarProps) {
  const [query, setQuery] = useState<string>("");

  return (
    <>
      <input value={query} onChange={(e) => setQuery(e.target.value)} />
      <button onClick={() => onSearch(query)}>Search</button>
    </>
  );
}

export default Searchbar;
