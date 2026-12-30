<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect } from "storybook/test";
  import { type ComponentProps } from "svelte";

  import {
    paginationArgTypes,
    paginationArgs,
  } from "@gouvfr/dsfr/src/dsfr/component/pagination/template/stories/pagination-arg-types.js";

  import DsfrPagination from "$lib/dsfr/DsfrPagination.svelte";

  const camelCaseProps = (obj: Record<string, unknown>): Record<string, unknown> => {
    return Object.keys(obj).reduce((acc: Record<string, unknown>, key: string) => {
      acc[`${key.charAt(0).toLowerCase()}${key.slice(1)}`] = obj[key];
      return acc;
    }, {});
  };

  import webComponentSourceCode from "../utilitaires/webComponentSource.js";

  const { Story } = defineMeta({
    title: "Composants/DSFR/Pagination",
    component: DsfrPagination,
    argTypes: {
      ...camelCaseProps(paginationArgTypes),
      onpagechange: {
        description: "Déclenché lors du changement de page.",
        table: {
          category: "Événements",
          type: { summary: "(page: number) => void" },
        },
        control: false,
      },
    },
    args: camelCaseProps(paginationArgs),
    parameters: {
      actions: { handles: ["pagechange"] },
      docs: {
        description: {
          component:
            "La pagination permet à l’utilisateur de naviguer entre les différentes pages d’une liste d'éléments.<br/>[Voir la documentation du composant sur le site du DSFR.](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/pagination)",
        },
        source: {
          transform: webComponentSourceCode("dsfr-pagination"),
        },
      },
    },
    render: template,
  });

  type Args = ComponentProps<DsfrPagination>;
</script>

{#snippet template(args: Args)}
  <DsfrPagination
    pages={args.pages}
    hasFirstAndLast={args.hasFirstAndLast || undefined}
    first={args.first}
    last={args.last}
    firstAndLastDisplayedLg={args.firstAndLastDisplayedLg || undefined}
    hasPrevAndNext={args.hasPrevAndNext || undefined}
    prev={args.prev}
    next={args.next}
    prevAndNextDisplayedLg={args.prevAndNextDisplayedLg || undefined}
    prevAndNextHasLgLabel={args.prevAndNextHasLgLabel || undefined}
    currentPageIndex={args.currentPageIndex}
  ></DsfrPagination>
{/snippet}

<Story
  name="Par défaut"
  play={async ({ args, canvasElement, step }) => {
    const el = canvasElement.querySelector(".fr-pagination");
    const pagesData = (args as unknown as { pages: { label: string }[] }).pages ?? [];

    await step("Les liens de page correspondent au nombre de pages", async () => {
      const pageLinks = el?.querySelectorAll(
        ".fr-pagination__link:not(.fr-pagination__link--first):not(.fr-pagination__link--last):not(.fr-pagination__link--prev):not(.fr-pagination__link--next)",
      );

      await expect(pageLinks?.length).toBe(pagesData.length);
    });

    await step("La page courante est marquée aria-current=page", async () => {
      const current = el?.querySelector('.fr-pagination__link[aria-current="page"]');

      await expect(current).toBeTruthy();
    });

    await step("Les boutons première/dernière et précédent/suivant sont présents", async () => {
      const first = el?.querySelector(".fr-pagination__link--first");
      const last = el?.querySelector(".fr-pagination__link--last");
      const prev = el?.querySelector(".fr-pagination__link--prev");
      const next = el?.querySelector(".fr-pagination__link--next");

      await expect(first).toBeTruthy();
      await expect(last).toBeTruthy();
      await expect(prev).toBeTruthy();
      await expect(next).toBeTruthy();
    });
  }}
/>

<Story
  name="Dernière page"
  args={{
    currentPageIndex: paginationArgs.pages.length,
  }}
  play={async ({ canvasElement, step }) => {
    const el = canvasElement.querySelector(".fr-pagination");

    await step("Le bouton dernière page est désactivé", async () => {
      const last = el?.querySelector(".fr-pagination__link--last");

      await expect(last?.getAttribute("aria-disabled")).toBe("true");
    });

    await step("Le bouton suivant est désactivé", async () => {
      const next = el?.querySelector(".fr-pagination__link--next");

      await expect(next?.getAttribute("aria-disabled")).toBe("true");
    });
  }}
/>
