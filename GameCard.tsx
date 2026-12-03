import { BoardGame } from "../types/BoardGame";

interface GameCardProps {
  game: BoardGame;
}

function GameCard({ game }: GameCardProps) {
  return (
    <div className="card">
      <img
        src={game.image}
        alt={game.name}
      />

      <h3>{game.name}</h3>

      <p>⭐ Rating: {game.rating}</p>

      <p>
        Players: {game.minPlayers} - {game.maxPlayers}
      </p>

      <p>
        Play Time: {game.playTime} mins
      </p>

      <p>
        Published: {game.yearPublished}
      </p>
    </div>
  );
}

export default GameCard;