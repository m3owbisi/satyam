export interface ImageAsset {
  src: string;
  alt: string;
}

export interface Project extends ProjectScreens {
  brand: {
    name: string;
    property: string;
    logo: ImageAsset & { width: number; height: number };
  };
  hero: {
    image: ImageAsset;
    headline: string[];
    body: string;
    cta: { label: string; href: string };
  };
}

export interface Unit {
  label: string;
  href?: string;
  hasPano?: boolean;
  image: ImageAsset;
}

export interface RoomItem {
  id: string;
  label: string;
  sceneId: string;
  image: string;
}

export interface TourConfig {
  title: string;
  /** Marzipano viewer page, relative to the release root. */
  src: string;
  defaultSceneId?: string;
  rooms: RoomItem[];
}

export interface ProjectScreens {
  units: { title: string; items: Unit[] };
  tour: TourConfig;
  tour2bhk: TourConfig;
  tour4bhk: TourConfig;
}
