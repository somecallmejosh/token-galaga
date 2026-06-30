import type { Level } from './types';
import { hardcodedHellscape } from './01-hardcoded-hellscape';
import { registryAwakens } from './02-registry-awakens';
import { cartographersCodex } from './03-cartographers-codex';
import { colorThe2025Way } from './04-color-the-2025-way';
import { forgeAGroup } from './05-forge-a-group';
import { selfDocumentingTokens } from './06-self-documenting-tokens';
import { readingTheRegistry } from './07-reading-the-registry';
import { echoesAndAliases } from './08-echoes-and-aliases';
import { threeTierArchitecture } from './09-three-tier-architecture';
import { typesOfTheRealm } from './10-types-of-the-realm';
import { compositeConstructs } from './11-composite-constructs';
import { borderComposite } from './12-border-composite';
import { shadowComposite } from './13-shadow-composite';
import { gradientAndTransition } from './14-gradient-and-transition';
import { translationPipeline } from './15-translation-pipeline';
import { aliasIntegrity } from './16-alias-integrity';
import { colorSpaces } from './17-color-spaces';
import { themingAndModes } from './18-theming-and-modes';
import { theGreatReformation } from './19-the-great-reformation';
import { auditTheLibrary } from './20-audit-the-library';

export const levels: Level[] = [
  hardcodedHellscape,
  registryAwakens,
  cartographersCodex,
  colorThe2025Way,
  forgeAGroup,
  selfDocumentingTokens,
  readingTheRegistry,
  echoesAndAliases,
  threeTierArchitecture,
  typesOfTheRealm,
  compositeConstructs,
  borderComposite,
  shadowComposite,
  gradientAndTransition,
  translationPipeline,
  aliasIntegrity,
  colorSpaces,
  themingAndModes,
  theGreatReformation,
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
