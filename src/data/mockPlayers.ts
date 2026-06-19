export interface PlayerInsight {
  id: string;
  name: string;
  team: string;
  league: string;
  statValue: string | number;
  statLabel: string;
  avatarPlaceholder: string;
  photoUrl?: string;
  trend: "up" | "down" | "neutral";
}

export const topScorers: PlayerInsight[] = [
  { id: "ts-1", name: "Erling Haaland", team: "Manchester City", league: "Premier League", statValue: 27, statLabel: "Goals", avatarPlaceholder: "bg-blue-500", photoUrl: "https://upload.wikimedia.org/wikipedia/commons/0/07/Erling_Haaland_2023_%28cropped%29.jpg", trend: "up" },
  { id: "ts-2", name: "Harry Kane", team: "Bayern Munich", league: "Bundesliga", statValue: 36, statLabel: "Goals", avatarPlaceholder: "bg-red-600", photoUrl: "https://upload.wikimedia.org/wikipedia/commons/4/47/Harry_Kane_2022.jpg", trend: "neutral" },
  { id: "ts-3", name: "Kylian Mbappé", team: "Real Madrid", league: "La Liga", statValue: 24, statLabel: "Goals", avatarPlaceholder: "bg-purple-500", photoUrl: "https://upload.wikimedia.org/wikipedia/commons/b/b3/2022_FIFA_World_Cup_France_4%E2%80%931_Australia_-_%287%29_%28cropped%29.jpg", trend: "up" },
];

export const topAssists: PlayerInsight[] = [
  { id: "ta-1", name: "Kevin De Bruyne", team: "Manchester City", league: "Premier League", statValue: 14, statLabel: "Assists", avatarPlaceholder: "bg-blue-400", photoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Kevin_De_Bruyne_201807091.jpg/800px-Kevin_De_Bruyne_201807091.jpg", trend: "up" },
  { id: "ta-2", name: "Bukayo Saka", team: "Arsenal", league: "Premier League", statValue: 12, statLabel: "Assists", avatarPlaceholder: "bg-red-500", photoUrl: "https://upload.wikimedia.org/wikipedia/commons/6/6d/Bukayo_Saka_2022.jpg", trend: "neutral" },
  { id: "ta-3", name: "Jude Bellingham", team: "Real Madrid", league: "La Liga", statValue: 10, statLabel: "Assists", avatarPlaceholder: "bg-gray-800", photoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Jude_Bellingham_2022.jpg/800px-Jude_Bellingham_2022.jpg", trend: "up" },
];

export const highestRated: PlayerInsight[] = [
  { id: "hr-1", name: "Rodri", team: "Manchester City", league: "Premier League", statValue: 8.42, statLabel: "Avg Rating", avatarPlaceholder: "bg-sky-600", photoUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Rodri_2019_%28cropped%29.jpg/800px-Rodri_2019_%28cropped%29.jpg", trend: "up" },
  { id: "hr-2", name: "Vinícius Júnior", team: "Real Madrid", league: "La Liga", statValue: 8.21, statLabel: "Avg Rating", avatarPlaceholder: "bg-slate-700", photoUrl: "https://upload.wikimedia.org/wikipedia/commons/1/15/Vinicius_Jr._-_Real_Madrid_vs._Al_Hilal.jpg", trend: "up" },
  { id: "hr-3", name: "Martin Ødegaard", team: "Arsenal", league: "Premier League", statValue: 8.05, statLabel: "Avg Rating", avatarPlaceholder: "bg-red-600", photoUrl: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Martin_Odegaard_2021.jpg", trend: "neutral" },
];
