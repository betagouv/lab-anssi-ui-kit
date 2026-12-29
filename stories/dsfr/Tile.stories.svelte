<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect } from "storybook/test";
  import { type ComponentProps } from "svelte";

  import {
    tileArgTypes,
    tileArgs,
  } from "@gouvfr/dsfr/src/dsfr/component/tile/template/stories/tile-arg-types.js";
  import CityHall from "@gouvfr/dsfr/dist/artwork/pictograms/buildings/city-hall.svg?raw";

  import DsfrBadge from "$lib/dsfr/DsfrBadge.svelte";
  import DsfrTag from "$lib/dsfr/DsfrTag.svelte";
  import DsfrTile from "$lib/dsfr/DsfrTile.svelte";
  import webComponentSourceCode from "../utilitaires/webComponentSource.js";

  const { Story } = defineMeta({
    title: "Composants/DSFR/Tile",
    component: DsfrTile,
    tags: ["Avec slots"],
    argTypes: {
      ...tileArgTypes,
      noIcon: {
        control: "boolean",
        description:
          "Si true, ajoute la classe fr-tile--no-icon pour désactiver l'icône associée au lien",
      },
      slotBadge: {
        name: "badge",
        description: "Badge personnalisé dans la tuile",
        control: false,
        table: { category: "Slots" },
      },
      slotDescription: {
        name: "description",
        description: "Description personnalisée de la tuile (remplace la prop `description`)",
        control: false,
        table: { category: "Slots" },
      },
      slotPictogram: {
        name: "pictogram",
        description: "Pictogramme SVG personnalisé (remplace la prop `pictogramName`)",
        control: false,
        table: { category: "Slots" },
      },
      slotTag: {
        name: "tag",
        description: "Tag personnalisé dans la tuile",
        control: false,
        table: { category: "Slots" },
      },
    },
    args: { ...tileArgs, href: "#" },
    parameters: {
      docs: {
        description: {
          component:
            "[Voir la documentation du composant](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/tuile)",
        },
        source: {
          transform: webComponentSourceCode("dsfr-tile"),
        },
      },
    },
    render: template,
  });

  type Args = ComponentProps<DsfrTile>;
</script>

{#snippet template(args: Args)}
  <DsfrTile
    title={args.title}
    hasDescription={args.hasDescription || undefined}
    description={args.description}
    hasDetails={args.hasDetails || undefined}
    details={args.details}
    markupLevel={args.markupLevel}
    pictogramName={args.pictogramName}
    hasBadge={args.hasBadge || undefined}
    hasTag={args.hasTag || undefined}
    enlarge={args.enlarge || undefined}
    actionMarkup={args.actionMarkup === false ? "false" : args.actionMarkup}
    href={args.href}
    actionTitle={args.actionTitle}
    noLink={args.noLink || undefined}
    disabled={args.disabled || undefined}
    blank={args.blank || undefined}
    download={args.download || undefined}
    lang={args.lang}
    assess={args.assess || undefined}
    assessBytes={args.assessBytes || undefined}
    size={args.size}
    horizontal={args.horizontal || undefined}
    verticalBreakpoint={args.verticalBreakpoint}
    variations={args.variations}
    noIcon={args.noIcon || undefined}
  >
    <DsfrBadge
      slot="badge"
      label="Libellé Badge"
      type="accent"
      accent="purple-glycine"
      size={args.size}
    ></DsfrBadge>

    <DsfrTag slot="tag" label="Libellé Tag" size={args.size}></DsfrTag>

    <span slot="pictogram">
      <!-- eslint-disable-next-line svelte/no-at-html-tags -->
      {@html CityHall}
    </span>
  </DsfrTile>
{/snippet}

<Story
  name="Par défaut"
  play={async ({ args, canvasElement, step }) => {
    const el = canvasElement.querySelector(".fr-tile");

    await step("Le titre est affiché", async () => {
      const title = el?.querySelector(".fr-tile__title");

      await expect(title?.textContent?.trim()).toBe(args.title);
    });

    await step("Le lien pointe vers le bon href", async () => {
      const link = el?.querySelector(".fr-tile__title a");

      await expect(link?.getAttribute("href")).toBe(args.href);
    });
  }}
/>

<Story
  name="Taille SM"
  args={{ size: "sm" }}
  play={async ({ canvasElement, step }) => {
    const el = canvasElement.querySelector(".fr-tile");

    await step("La classe de taille SM est appliquée", async () => {
      const tile = el;

      await expect(tile?.classList.contains("fr-tile--sm")).toBe(true);
    });
  }}
/>

<Story name="Avec Tag" args={{ enlarge: true, hasTag: true }} />

<Story name="Avec Badge" args={{ enlarge: true, hasBadge: true }} />

<Story
  name="Horizontale"
  args={{ enlarge: true, hasDescription: true, horizontal: true, hasDetails: true }}
  play={async ({ args, canvasElement, step }) => {
    const el = canvasElement.querySelector(".fr-tile");

    await step("La tuile a la classe horizontale", async () => {
      const tile = el;

      await expect(tile?.classList.contains("fr-tile--horizontal")).toBe(true);
    });

    await step("La description est affichée", async () => {
      const desc = el?.querySelector(".fr-tile__desc");

      await expect(desc?.textContent?.trim()).toBe(args.description);
    });
  }}
/>

<Story
  name="Horizontale taille SM"
  args={{ enlarge: true, size: "sm", horizontal: true, hasDetails: true }}
/>

<Story
  name="Téléchargement"
  args={{
    enlarge: true,
    title: "Télécharger le document XX",
    download: true,
    hasDetails: true,
    details: "Détail obligatoire (Extension - Poids - Langue)",
  }}
  play={async ({ args, canvasElement, step }) => {
    const el = canvasElement.querySelector(".fr-tile");

    await step("La tuile a la classe download", async () => {
      const tile = el;

      await expect(tile?.classList.contains("fr-tile--download")).toBe(true);
    });

    await step("Le détail obligatoire est affiché", async () => {
      const detail = el?.querySelector(".fr-tile__detail");

      await expect(detail?.textContent?.trim()).toBe(args.details);
    });
  }}
/>

<Story
  name="Téléchargement bouton"
  args={{
    enlarge: true,
    title: "Télécharger le document XX",
    actionMarkup: "button",
    download: true,
    hasDescription: true,
    description: "Description (optionnelle)",
    hasDetails: true,
    details: "Détail obligatoire (Extension - Poids - Langue)",
  }}
/>

<Story
  name="Horizontale verticale à partir de MD"
  args={{ enlarge: true, horizontal: true, verticalBreakpoint: "md", hasDescription: true }}
/>

<Story
  name="Sans lien"
  args={{ actionMarkup: false, noLink: true }}
  play={async ({ args, canvasElement, step }) => {
    await step("Le titre est affiché sans lien", async () => {
      const el = canvasElement.querySelector(".fr-tile");
      const title = el?.querySelector(".fr-tile__title");

      await expect(title?.textContent?.trim()).toBe(args.title);

      const link = title?.querySelector("a");

      await expect(link).toBeNull();
    });
  }}
/>

<Story
  name="Horizontale sans lien"
  args={{ actionMarkup: false, noLink: true, horizontal: true }}
/>
