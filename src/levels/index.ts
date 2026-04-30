import type { Level } from './types';
import { hardcodedHellscape } from './01-hardcoded-hellscape';
import { registryAwakens } from './02-registry-awakens';
import { forgeAGroup } from './03-forge-a-group';
import { echoesAndAliases } from './04-echoes-and-aliases';
import { typesOfTheRealm } from './05-types-of-the-realm';
import { compositeConstructs } from './06-composite-constructs';
import { translationPipeline } from './07-translation-pipeline';
import { auditTheLibrary } from './08-audit-the-library';

export const levels: Level[] = [
  hardcodedHellscape,
  registryAwakens,
  forgeAGroup,
  echoesAndAliases,
  typesOfTheRealm,
  compositeConstructs,
  translationPipeline,
  auditTheLibrary,
];

export function getLevel(id: string): Level | undefined {
  return levels.find((l) => l.id === id);
}

export function nextLevelId(id: string): string | null {
  const idx = levels.findIndex((l) => l.id === id);
  if (idx === -1 || idx === levels.length - 1) return null;
  return levels[idx + 1].id;
}
