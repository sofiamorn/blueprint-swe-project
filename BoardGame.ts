export interface BoardGame {
  id: string;
  name: string;
  yearPublished: number;
  image: string;
  minPlayers: number;
  maxPlayers: number;
  playTime: number;
  rating: number;
}