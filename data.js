export const players = [
  { id: 1, username: "NovaKnight", class: "Warrior", level: 12, score: 2400, gamesPlayed: 30 },
  { id: 2, username: "PixelPanda", class: "Mage",    level: 8,  score: 1500, gamesPlayed: 22 },
  { id: 3, username: "ShadowFox",  class: "Rogue",   level: 15, score: 3100, gamesPlayed: 41 },
  { id: 4, username: "LunaMage",   class: "Mage",    level: 5,  score: 600,  gamesPlayed: 10 },
  { id: 5, username: "IronByte",   class: "Warrior", level: 9,  score: 1800, gamesPlayed: 25 },
  { id: 6, username: "CosmicCat",  class: "Warrior", level: 3,  score: 350,  gamesPlayed: 6 },
];
// Jhanmatt!!
const topPlayers = players
  .filter((p) => p.score >= 1500)
  .map((p) => p.username);
console.log("Q1 - Top players:", topPlayers);

// DARREN!!
const totalScore = players.reduce((sum, p ) => sum + p.score, 0);
const avgScore = totalScore / players.length;
console.log(`Q2 - Total score: ${totalScore}, average: ${avgScore}`);

// Johan!!
const perClass = players.reduce((counts, p) => {
  counts[p.class] = (counts[p.class] ?? 0) + 1;
  return counts;
}, {});
console.log("Q3 - Players per class:", perClass);