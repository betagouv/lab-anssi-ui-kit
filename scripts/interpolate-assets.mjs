#!/usr/bin/env node

import { readFileSync, writeFileSync } from "node:fs";
import { assetsPath } from "../outils/index.ts";

const expression = "import.meta.env.VITE_LAB_ANSSI_UI_KIT_ASSET_BASE";

if (assetsPath === undefined) {
  throw new Error("VITE_LAB_ANSSI_UI_KIT_ASSET_BASE doit être définie pour le build du package");
}

for (const fichier of ["dist/assets/assets.js", "dist/assets/assets.ts"]) {
  const contenu = readFileSync(fichier, "utf8");
  if (!contenu.includes(expression)) {
    throw new Error(`Expression ${expression} introuvable dans ${fichier}`);
  }
  writeFileSync(fichier, contenu.replaceAll(expression, JSON.stringify(assetsPath)));
}
