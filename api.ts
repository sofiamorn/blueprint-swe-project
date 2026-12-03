import { BoardGame } from "../types/BoardGame";

export const searchGames = async (
  searchTerm: string
): Promise<BoardGame[]> => {
  const response = await fetch(
    `https://api.boardgameatlas.com/api/search?name=${searchTerm}&client_id=JLBr5npPhV`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch games");
  }

  const data = await response.json();

  return data.games.map((game: any) => ({
    id: game.id,
    name: game.name,
    image: game.image_url,
    yearPublished: game.year_published,
    minPlayers: game.min_players,
    maxPlayers: game.max_players,
    playTime: game.min_playtime,
    rating: game.average_user_rating
  }));
};