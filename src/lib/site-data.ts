import raw from "@/data/space-tourism.json";
import type { SiteDataFile } from "@/types/site";
import {
  asCrewMember,
  asDestination,
  asTechnologyItem,
  type CrewMember,
  type Destination,
  type TechnologyItem,
} from "@/types/site";

const file = raw as SiteDataFile;

export function publicAssetPath(relativePath: string): string {
  return relativePath.replace(/^\.\//, "/");
}

export const destinations: Destination[] = file.destinations.map(asDestination);

export const crew: CrewMember[] = file.crew.map(asCrewMember);

export const technology: TechnologyItem[] = file.technology.map(asTechnologyItem);
