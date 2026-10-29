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
  href: string;
  image: ImageAsset;
}

export interface ProjectScreens {
  units: { title: string; items: Unit[] };
  tour: { title: string; image: ImageAsset; rooms: string[] };
}
