const adjectives = [
  "Silent",
  "Brave",
  "Clever",
  "Quiet",
  "Fuzzy",
  "Rapid",
  "Bold",
  "Lucky",
];
const nouns = [
  "Owl",
  "Fox",
  "Tiger",
  "Panda",
  "Falcon",
  "Wolf",
  "Otter",
  "Hawk",
];

export function generateUsername() {
  const adjective = adjectives[Math.floor(Math.random() * adjectives.length)];
  const noun = nouns[Math.floor(Math.random() * nouns.length)];
  const number = Math.floor(100 + Math.random() * 9000);
  return `${adjective}_${noun}_${number}`;
}
