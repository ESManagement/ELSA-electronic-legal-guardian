/**
 * Skriver demokundernas importfiler till disk: en katalog per kund med en CSV per register.
 * Körs: npm run demokunder:export -- <utkatalog>   (standard: ./dist/demokunder)
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { DEMOKUNDER, demokundfiler, korDemokontroller, type KundId } from './index.js';

const ut = process.argv[2] ?? join('dist', 'demokunder');
for (const kund of Object.keys(DEMOKUNDER) as KundId[]) {
  const katalog = join(ut, kund);
  mkdirSync(katalog, { recursive: true });
  const filer = demokundfiler(kund);
  for (const [namn, innehall] of Object.entries(filer)) writeFileSync(join(katalog, namn), '﻿' + innehall, 'utf8');
  const k = korDemokontroller(kund);
  console.log(`${kund}: ${Object.keys(filer).length} filer i ${katalog}; facit stämmer i ${k.filter((x) => x.stammer).length} av ${k.length} kontroller`);
}
