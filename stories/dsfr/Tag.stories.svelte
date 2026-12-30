<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect, userEvent } from "storybook/test";
  import { type ComponentProps } from "svelte";

  import DsfrTag from "$lib/dsfr/DsfrTag.svelte";
  import webComponentSourceCode from "../utilitaires/webComponentSource.js";

  const { Story } = defineMeta({
    title: "Composants/DSFR/Tag",
    component: DsfrTag,
    argTypes: {
      label: { control: "text", description: "Libellé du tag" },
      type: {
        control: "select",
        options: ["", "clickable", "pressable", "dismissible"],
        description: "Type de tag (vide = par défaut)",
      },
      size: {
        control: "select",
        options: ["md", "sm"],
        description: "Taille du tag",
      },
      hasIcon: {
        control: "boolean",
        description: "Affiche une icône",
      },
      icon: {
        control: "text",
        description: "Icône DSFR (ex: arrow-right-line)",
      },
      href: {
        control: "text",
        description: "Lien (uniquement pour type=clickable)",
      },
      pressed: {
        control: "boolean",
        description: "État pressé (uniquement pour type=pressable)",
      },
      accent: {
        control: "text",
        description: "Couleur d'accent DSFR (ex: green-menthe)",
      },
      onselected: {
        description: "Déclenché quand un tag pressable est sélectionné.",
        table: {
          category: "Événements",
          type: { summary: "(id: string) => void" },
        },
        control: false,
      },
      onunselected: {
        description: "Déclenché quand un tag pressable est désélectionné.",
        table: {
          category: "Événements",
          type: { summary: "(id: string) => void" },
        },
        control: false,
      },
    },
    args: {
      label: "Libellé tag",
      size: "md",
      href: "[URL - à modifier]",
    },
    parameters: {
      docs: {
        description: {
          component:
            "Le tag catégorise ou attribue un mot-clé à un contenu. Il peut être également utilisé comme un filtre pour afficher ou masquer du contenu.<br/>[Voir la documentation du composant sur le site du DSFR.](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/tag)",
        },
        source: {
          transform: webComponentSourceCode("dsfr-tag"),
        },
      },
    },
  });

  type Args = ComponentProps<DsfrTag>;
</script>

{#snippet template(args: Args)}
  <DsfrTag
    label={args.label}
    type={args.type}
    size={args.size}
    hasIcon={args.hasIcon}
    icon={args.icon}
    href={args.href}
    pressed={args.pressed}
    accent={args.accent}
  ></DsfrTag>
{/snippet}

<Story
  name="Par défaut"
  render={template}
  play={async ({ args, canvasElement, step }) => {
    const tag = canvasElement.querySelector(".fr-tag");

    await step("Le label est affiché", async () => {
      await expect(tag?.textContent?.trim()).toBe(args.label);
    });

    await step("Le tag par défaut est un paragraphe", async () => {
      await expect(tag?.tagName).toBe("P");
    });
  }}
/>

<Story
  name="Taille MD"
  render={template}
  args={{
    size: "md",
  }}
/>

<Story
  name="Taille SM"
  render={template}
  args={{
    size: "sm",
  }}
  play={async ({ canvasElement, step }) => {
    const tag = canvasElement.querySelector(".fr-tag");

    await step("La classe de taille SM est appliquée", async () => {
      await expect(tag?.classList.contains("fr-tag--sm")).toBe(true);
    });
  }}
/>

<Story
  name="Avec icône"
  render={template}
  args={{
    hasIcon: true,
    icon: "arrow-right-line",
  }}
  play={async ({ canvasElement, step }) => {
    const tag = canvasElement.querySelector(".fr-tag");

    await step("La classe d'icône est appliquée", async () => {
      await expect(tag?.classList.contains("fr-tag--icon-left")).toBe(true);
    });
  }}
/>

<Story
  name="Cliquable"
  render={template}
  args={{
    type: "clickable",
    size: "md",
  }}
  play={async ({ args, canvasElement, step }) => {
    const tag = canvasElement.querySelector("a.fr-tag");

    await step("Le tag cliquable est un lien avec le bon href", async () => {
      await expect(tag?.getAttribute("href")).toBe(args.href);
    });
  }}
/>

<Story
  name="Cliquable taille SM"
  render={template}
  args={{
    type: "clickable",
    size: "sm",
  }}
/>

<Story
  name="Cliquable avec icône"
  render={template}
  args={{
    type: "clickable",
    hasIcon: true,
    icon: "arrow-right-line",
  }}
/>

<Story name="Cliquable accent">
  {#snippet template(_args: Args)}
    <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
      <DsfrTag label="libellé tag" type="clickable" size="md" href="[URL - à modifier]"></DsfrTag>
      <DsfrTag
        label="libellé tag"
        type="clickable"
        size="md"
        href="[URL - à modifier]"
        accent="green-menthe"
      ></DsfrTag>
      <DsfrTag
        label="libellé tag"
        type="clickable"
        size="md"
        href="[URL - à modifier]"
        accent="yellow-moutarde"
      ></DsfrTag>
    </div>
  {/snippet}
</Story>

<Story
  name="Pressable"
  play={async ({ canvasElement, step }) => {
    const tags = canvasElement.querySelectorAll<HTMLButtonElement>("button.fr-tag");

    await step(
      "Le tag non pressé a aria-pressed=false, le pressé a aria-pressed=true",
      async () => {
        await expect(tags[0]?.getAttribute("aria-pressed")).toBe("false");
        await expect(tags[1]?.getAttribute("aria-pressed")).toBe("true");
      },
    );

    await step("Le clic sur un tag non pressé le sélectionne", async () => {
      await userEvent.click(tags[0]);

      await expect(tags[0]?.getAttribute("aria-pressed")).toBe("true");
    });

    await step("Le clic sur un tag pressé le désélectionne", async () => {
      await userEvent.click(tags[0]);

      await expect(tags[0]?.getAttribute("aria-pressed")).toBe("false");
    });
  }}
>
  {#snippet template(_args: Args)}
    <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
      <DsfrTag label="libellé tag" type="pressable" size="md"></DsfrTag>
      <DsfrTag label="libellé tag" type="pressable" size="md" pressed></DsfrTag>
    </div>
  {/snippet}
</Story>

<Story name="Pressable taille SM">
  {#snippet template(_args: Args)}
    <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
      <DsfrTag label="libellé tag" type="pressable" size="sm"></DsfrTag>
      <DsfrTag label="libellé tag" type="pressable" size="sm" pressed></DsfrTag>
    </div>
  {/snippet}
</Story>

<Story name="Pressable avec icône">
  {#snippet template(_args: Args)}
    <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
      <DsfrTag label="libellé tag" type="pressable" size="sm" hasIcon icon="arrow-right-line"
      ></DsfrTag>
      <DsfrTag
        label="libellé tag"
        type="pressable"
        size="sm"
        hasIcon
        icon="arrow-right-line"
        pressed
      ></DsfrTag>
    </div>
  {/snippet}
</Story>

<Story
  name="Fermable"
  render={template}
  args={{
    type: "dismissible",
    size: "md",
  }}
  play={async ({ canvasElement, step }) => {
    const tag = canvasElement.querySelector("button.fr-tag");

    await step("Le tag fermable est un bouton avec la classe dismiss", async () => {
      await expect(tag?.classList.contains("fr-tag--dismiss")).toBe(true);
    });
  }}
/>

<Story
  name="Fermable taille SM"
  render={template}
  args={{
    type: "dismissible",
    size: "sm",
  }}
/>
