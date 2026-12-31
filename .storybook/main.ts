import type { StorybookConfig } from "@storybook/svelte-vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import path from "path";
import { loadEnv } from "vite";
import viteScssPreprocessorOptions from "../outils/vite-preprocessor-options.ts";
import { dynamicCompileOptions } from "../outils/svelte-dynamic-compile-options.ts";

const varEnv = loadEnv(process.env.STORYBOOK_ENV ?? "production", process.cwd(), "VITE_");

const config: StorybookConfig = {
  staticDirs: ["../static"],
  stories: ["../stories/**/*.mdx", "../stories/**/*.stories.@(js|ts|svelte)"],
  addons: [
    "@storybook/addon-svelte-csf",
    "@storybook/addon-docs",
    "@storybook/addon-a11y",
    "@storybook/addon-vitest",
    "@storybook/addon-themes",
  ],
  framework: {
    name: "@storybook/svelte-vite",
    options: {},
  },
  viteFinal: async (config) => {
    config.server = {
      ...config.server,
      fs: {
        ...config.server?.fs,
        allow: [
          ...(config.server?.fs?.allow || []),
          "./stories",
          "./src",
          "./static",
          ".storybook",
          "node_modules",
        ],
      },
    };
    config.resolve = {
      alias: {
        src: path.resolve(import.meta.dirname, "../src"),
        $lib: path.resolve(import.meta.dirname, "../src/lib"),
      },
    };
    config.css = {
      ...config.css,
      preprocessorOptions: {
        ...config.preprocessorOptions,
        scss: viteScssPreprocessorOptions(varEnv),
      },
    };

    const plugins = config.plugins?.flat(Infinity) ?? [];
    const svelteIdx = plugins.findIndex(
      (p: unknown) =>
        p &&
        typeof p === "object" &&
        "name" in (p as Record<string, unknown>) &&
        (p as { name: string }).name === "vite-plugin-svelte",
    );
    if (svelteIdx >= 0) {
      const replacement = svelte({ dynamicCompileOptions });
      const replacementArr = Array.isArray(replacement) ? replacement : [replacement];
      const sveltePluginNames = new Set(replacementArr.map((p) => p.name));
      const filtered = plugins.filter(
        (p: unknown) =>
          !(
            p &&
            typeof p === "object" &&
            "name" in (p as Record<string, unknown>) &&
            sveltePluginNames.has((p as { name: string }).name)
          ),
      );
      config.plugins = [
        ...filtered.slice(0, svelteIdx),
        ...replacementArr,
        ...filtered.slice(svelteIdx),
      ];
    }

    return config;
  },
};
export default config;
