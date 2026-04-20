export interface Fighter {
  id: string;
  name: string;
  game: string;
  image: string;
  socials: {
    youtube?: string;
    instagram?: string;
    tiktok?: string;
  };
  bgColor: string;
}

export const fighters: Fighter[] = [
  {
    id: "hector-ruiz",
    name: "Hector Ruiz",
    game: "Brawl Stars",
    image:
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400&h=500&fit=crop&crop=face",
    socials: {
      youtube: "https://youtube.com",
      instagram: "https://instagram.com",
    },
    bgColor: "#8b0000",
  },
  {
    id: "draknar",
    name: "Draknar",
    game: "Craft Artist",
    image:
      "https://images.unsplash.com/photo-1608228088998-57828365d486?w=400&h=500&fit=crop",
    socials: {
      youtube: "https://youtube.com",
      instagram: "https://instagram.com",
      tiktok: "https://tiktok.com",
    },
    bgColor: "#1a2a1a",
  },
  {
    id: "gusbars",
    name: "Gusbars",
    game: "Fortnite",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop&crop=face",
    socials: {
      youtube: "https://youtube.com",
      instagram: "https://instagram.com",
    },
    bgColor: "#1a1a2a",
  },
  {
    id: "yajo",
    name: "YAJO",
    game: "Fortnite",
    image:
      "https://images.unsplash.com/photo-1635870723802-e88d76ae324e?w=400&h=500&fit=crop",
    socials: {
      youtube: "https://youtube.com",
      instagram: "https://instagram.com",
      tiktok: "https://tiktok.com",
    },
    bgColor: "#8b0000",
  },
  {
    id: "rotrex",
    name: "RoTrex",
    game: "Fortnite / YouTube",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop&crop=face",
    socials: {
      youtube: "https://youtube.com",
      instagram: "https://instagram.com",
    },
    bgColor: "#2a1a0a",
  },
  {
    id: "shadowkai",
    name: "ShadowKai",
    game: "Valorant",
    image:
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=500&fit=crop&crop=face",
    socials: {
      youtube: "https://youtube.com",
      instagram: "https://instagram.com",
      tiktok: "https://tiktok.com",
    },
    bgColor: "#0a1a2a",
  },
];
