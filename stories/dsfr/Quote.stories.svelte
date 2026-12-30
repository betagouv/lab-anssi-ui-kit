<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect } from "storybook/test";
  import { type ComponentProps } from "svelte";

  import {
    quoteArgs,
    quoteArgTypes,
  } from "@gouvfr/dsfr/src/dsfr/component/quote/template/stories/quote-arg-types.js";
  import Placeholder from "@gouvfr/dsfr/example/img/placeholder.1x1.png";

  import DsfrQuote from "$lib/dsfr/DsfrQuote.svelte";
  import webComponentSourceCode from "../utilitaires/webComponentSource.js";

  const { Story } = defineMeta({
    title: "Composants/DSFR/Quote",
    component: DsfrQuote,
    args: { ...quoteArgs, src: Placeholder, sourceUrl: "www.google.com" },
    argTypes: quoteArgTypes,
    parameters: {
      docs: {
        description: {
          component:
            "La citation permet de citer un texte dans une page éditoriale. La citation peut provenir d'un extrait d’un discours oral formulé par une tierce personne ou d’un texte écrit.<br/>[Voir la documentation du composant sur le site du DSFR.](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/citation)",
        },
        source: {
          transform: webComponentSourceCode("dsfr-quote"),
        },
      },
    },
    render: template,
  });

  type Args = ComponentProps<DsfrQuote>;
</script>

{#snippet template(args: Args)}
  <DsfrQuote
    text={args.text}
    size={args.size}
    hasAuthor={args.hasAuthor || undefined}
    author={args.author}
    hasDetails={args.hasDetails || undefined}
    sources={args.sources}
    hasImage={args.hasImage || undefined}
    src={args.src}
    alt={args.alt}
    accent={args.accent}
    sourceUrl={args.sourceUrl}
  ></DsfrQuote>
{/snippet}

<Story
  name="Par défaut"
  play={async ({ args, canvasElement, step }) => {
    const el = canvasElement.querySelector(".fr-quote");
    const {
      text,
      author: authorName,
      sources: sourcesData,
    } = args as unknown as {
      text: string;
      author: string;
      sources: string[];
    };

    await step("Le texte de la citation est affiché", async () => {
      const blockquote = el?.querySelector("blockquote");

      await expect(blockquote?.textContent).toContain(text);
    });

    await step("L'auteur est affiché", async () => {
      const author = el?.querySelector(".fr-quote__author");

      await expect(author?.textContent?.trim()).toBe(authorName);
    });

    await step("Les sources sont affichées", async () => {
      const items = el?.querySelectorAll(".fr-quote__source li");

      await expect(items?.length).toBe(sourcesData?.length ?? 0);
    });

    await step("L'image est affichée avec la bonne source", async () => {
      const image = el?.querySelector(".fr-quote__image img") as HTMLImageElement;

      await expect(image?.src).toBeTruthy();
    });
  }}
/>

<Story
  name="Sans auteur"
  args={{
    hasAuthor: false,
  }}
  play={async ({ canvasElement, step }) => {
    const el = canvasElement.querySelector(".fr-quote");

    await step("L'auteur n'est pas affiché", async () => {
      const author = el?.querySelector(".fr-quote__author");

      await expect(author).toBeNull();
    });
  }}
/>

<Story
  name="Sans source"
  args={{
    sources: [],
  }}
/>

<Story
  name="Sans image"
  args={{
    hasImage: false,
  }}
  play={async ({ canvasElement, step }) => {
    const el = canvasElement.querySelector(".fr-quote");

    await step("L'image n'est pas affichée", async () => {
      const image = el?.querySelector(".fr-quote__image");

      await expect(image).toBeNull();
    });

    await step("La classe column n'est pas appliquée", async () => {
      await expect(el?.classList.contains("fr-quote--column")).toBe(false);
    });
  }}
/>

<Story
  name="Accent"
  args={{
    accent: "green-menthe",
  }}
/>
