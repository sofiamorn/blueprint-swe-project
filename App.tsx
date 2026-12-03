import { useEffect, useState } from "react";
import SearchBar from "./components/SearchBar";
import GameCard from "./components/GameCard";
import Loading from "./components/Loading";
import { BoardGame } from "./types/BoardGame";
import { searchGames } from "./services/api";
import "./App.css";

function App() {
  const [games, setGames] = useState<BoardGame[]>([]);
  const [searchTerm, setSearchTerm] =
    useState("catan");

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const fetchGames = async () => {
    try {
      setLoading(true);
      setError("");

      const results =
        await searchGames(searchTerm);

      setGames(results);
    } catch {
      setError(
        "Unable to load board games."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGames();
  }, []);

  return (
    <div className="container">
      <h1>🎲 Board Game Explorer</h1>

      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        onSearch={fetchGames}
      />

      {loading && <Loading />}

      {error && (
        <div className="error">
          {error}
        </div>
      )}

      <div className="game-grid">
        {games.map((game) => (
          <GameCard
            key={game.id}
            game={game}
          />
        ))}
      </div>
    </div>
  );
}

export default App;