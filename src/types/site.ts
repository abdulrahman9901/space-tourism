export type PageKind = "destination" | "crew" | "technology";

export type PngWebpImages = {
  png: string;
  webp: string;
};

export type PortraitLandscapeImages = {
  portrait: string;
  landscape: string;
};

export type Destination = {
  kind: "destination";
  name: string;
  images: PngWebpImages;
  description: string;
  distance: string;
  travel: string;
};

export type CrewMember = {
  kind: "crew";
  name: string;
  images: PngWebpImages;
  role: string;
  bio: string;
};

export type TechnologyItem = {
  kind: "technology";
  name: string;
  images: PortraitLandscapeImages;
  description: string;
};

export type TabbedPageItem = Destination | CrewMember | TechnologyItem;

export type SiteDataFile = {
  destinations: Omit<Destination, "kind">[];
  crew: Omit<CrewMember, "kind">[];
  technology: Omit<TechnologyItem, "kind">[];
};

export function asDestination(row: SiteDataFile["destinations"][number]): Destination {
  return { kind: "destination", ...row };
}

export function asCrewMember(row: SiteDataFile["crew"][number]): CrewMember {
  return { kind: "crew", ...row };
}

export function asTechnologyItem(row: SiteDataFile["technology"][number]): TechnologyItem {
  return { kind: "technology", ...row };
}

export function isDestination(item: TabbedPageItem): item is Destination {
  return item.kind === "destination";
}

export function isCrewMember(item: TabbedPageItem): item is CrewMember {
  return item.kind === "crew";
}

export function isTechnologyItem(item: TabbedPageItem): item is TechnologyItem {
  return item.kind === "technology";
}
