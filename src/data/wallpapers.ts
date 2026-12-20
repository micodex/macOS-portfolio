// export type WallpaperId = "adaptive" | "sequoia1" | "sequoia2" | "mountain";

export interface WallpaperOption {
  id: string;
  name: string;
  light: string;
  dark?: string;
  thumbnail: string;
}

export const wallpapers: WallpaperOption[] = [
  {
    id: "adaptive",
    name: "Adaptive",
    light: "wallpapers/default-light.jpg",
    dark: "wallpapers/default-dark.jpg",
    thumbnail: "wallpapers/default-dark-thumbnail.jpg",
  },
  {
    id: "ventura-light",
    name: "Ventura Light",
    light: "wallpapers/ventura-light.webp",
    thumbnail: "wallpapers/ventura-light.webp",
  },
  {
    id: "mountain",
    name: "Mountain",
    light: "wallpapers/mountain.jpg",
    thumbnail: "wallpapers/mountain-thumbnail.jpg",
  },
  {
    id: "sequoia",
    name: "Sequoia",
    light: "wallpapers/sequoia-1.jpg",
    thumbnail: "wallpapers/sequoia-1-thumbnail.jpg",
  },
];
