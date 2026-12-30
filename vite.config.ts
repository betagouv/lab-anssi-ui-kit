import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import dotenv from "dotenv";
import path from "path";
import { defineConfig } from "vitest/config";
import { playwright } from "@vitest/browser-playwright";
import {
  assetsPath,
  replaceIconPaths,
  varEnv,
  viteScssPreprocessorOptions,
} from "./outils/index.ts";
import { dynamicCompileOptions } from "./outils/svelte-dynamic-compile-options.ts";

// On charge manuellement les valeurs d'environnement de la production, car pour une raison qu'on ignore
// c'est la seule façon de charger Storybook avec nos valeurs
// Cela permet de faire fonctionner la méthode JS `srcAsset` dans le cas du Storybook déployé
if (process.env.STORYBOOK_ENV === "production")
  dotenv.config({ path: path.resolve(process.cwd(), ".env.production") });

export default defineConfig({
  resolve: {
    alias: {
      src: path.resolve(import.meta.dirname, "src"),
      $lib: path.resolve(import.meta.dirname, "src/lib"),
    },
  },
  plugins: [svelte({ dynamicCompileOptions })],
  css: {
    postcss: {
      plugins: [replaceIconPaths({ assetsPath })],
    },
    preprocessorOptions: {
      scss: viteScssPreprocessorOptions(varEnv),
    },
  },
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: "unit",
          include: ["tests/outils/**/*.spec.ts"],
          environment: "node",
        },
      },
      {
        extends: true,
        plugins: [
          // Le plugin exécutera des tests pour les histoires définies dans la configuration de votre Storybook.
          // Voir les options sur le site: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon#storybooktest
          storybookTest({
            configDir: path.join(import.meta.dirname, ".storybook"),
            storybookScript: "pnpm storybook:dev --no-open",
          }),
        ],
        test: {
          name: "storybook",
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({}),
            instances: [
              {
                browser: "chromium",
              },
            ],
          },
        },
      },
      {
        extends: true,
        test: {
          name: "browser",
          include: ["tests/browser/**/*.spec.ts"],
          testTimeout: 60_000,
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({}),
            instances: [
              {
                browser: "chromium",
              },
            ],
          },
        },
      },
    ],
  },
});
