export interface TelnetGame {
  id: string;
  name: string;
  url: string;
  description: string;
  website: string;
  encoding?: "utf-8" | "latin1";
}

export const TELNET_GAMES: readonly TelnetGame[] = [
  {
    id: "stickmud",
    name: "StickMUD",
    // PLACEHOLDER: replace with StickMUD's relay address once its relay is live.
    url: "wss://stickmud.com/PLACEHOLDER",
    description: "A long-running multiplayer text game.",
    website: "https://www.stickmud.com/",
  },
];
