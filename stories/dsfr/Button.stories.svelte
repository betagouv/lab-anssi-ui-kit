<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect } from "storybook/test";
  import { type ComponentProps } from "svelte";
  import webComponentSourceCode from "../utilitaires/webComponentSource.js";

  import {
    buttonArgs,
    buttonArgTypes,
  } from "@gouvfr/dsfr/src/dsfr/component/button/template/stories/button-arg-types.js";

  import DsfrButton from "$lib/dsfr/DsfrButton.svelte";

  const { Story } = defineMeta({
    title: "Composants/DSFR/Button",
    component: DsfrButton,
    argTypes: {
      ...buttonArgTypes,
      kind: {
        control: {
          type: "select",
        },
        description:
          "Type du bouton<br>Valeurs :<br>- Primaire : bouton d'action principal, unique dans la page<br>- Secondaire : bouton d'action moins prioritaire<br>- Tertiaire : bouton d'action contextuelle ou alternative<br>Tertiaire sans bordure : version alternative",
        options: [
          "primary",
          "secondary",
          "tertiary",
          "tertiary-no-outline",
          "inverted-primary",
          "inverted-secondary",
          "inverted-tertiary",
          "inverted-tertiary-no-outline",
        ],
      },
      slotDefault: {
        name: "default",
        description: "Contenu personnalisé du bouton (remplace la prop `label`)",
        control: false,
        table: { category: "Slots" },
      },
    },
    args: { ...buttonArgs, kind: "primary" },
    parameters: {
      backgrounds: {
        options: {
          blueFranceLab: { name: "Blue France Lab", value: "#000091" },
        },
      },
      docs: {
        description: {
          component:
            "Le bouton est un élément d'interaction avec l'interface permettant à l'utilisateur d'effectuer une action.<br/>[Voir la documentation du composant sur le site du DSFR.](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/bouton)",
        },
        codePanel: true,
        source: {
          transform: webComponentSourceCode("dsfr-button"),
        },
      },
    },
    tags: ["Avec slots"],
    render: template,
  });

  type Args = ComponentProps<DsfrButton>;
</script>

{#snippet template(args: Args)}
  <DsfrButton
    label={args.label}
    kind={args.kind}
    size={args.size}
    id={args.id}
    title={args.title}
    disabled={args.disabled || undefined}
    hasIcon={args.hasIcon || undefined}
    icon={args.icon}
    iconPlace={args.iconPlace}
    markup={args.markup}
    type={args.type}
    href={args.href}
    target={args.target}
    centered={args.centered || undefined}
    expandable={args.expandable || undefined}
    preset={args.preset}
  />
{/snippet}

<Story
  name="Par défaut"
  play={async ({ args, canvasElement, step }) => {
    const button = canvasElement.querySelector(".fr-btn");

    await step("Le bouton affiche le bon libellé", async () => {
      await expect(button?.textContent?.trim()).toBe(args.label);
    });

    await step("Le bouton a le bon 'style'", async () => {
      await expect(button?.classList.contains(`fr-btn--${args.kind ?? "primary"}`)).toBe(true);
    });

    await step("L'icône est présente ou absente selon les props", async () => {
      if (args.hasIcon && args.icon) {
        await expect(button?.classList.contains(`fr-icon-${args.icon}`)).toBe(true);
      } else {
        await expect(button?.className).not.toContain("fr-icon-");
      }
    });
  }}
/>

<Story name="Primaire" args={{ kind: "primary", label: "Primaire" }} />

<Story name="Secondaire" args={{ kind: "secondary", label: "Secondaire" }} />

<Story name="Tertiaire">
  {#snippet template(_args: Args)}
    <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
      <DsfrButton label="Tertiaire" kind="tertiary" />
      <DsfrButton label="Tertiaire sans bordure" kind="tertiary-no-outline" />
    </div>
  {/snippet}
</Story>

<Story
  name="Désactivé"
  play={async ({ canvasElement, step }) => {
    const buttons = canvasElement.querySelectorAll(".fr-btn") as NodeListOf<HTMLButtonElement>;

    await step("Tous les boutons sont désactivés", async () => {
      for (const button of buttons) {
        await expect(button.disabled).toBe(true);
      }
    });
  }}
>
  {#snippet template(_args: Args)}
    <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
      <DsfrButton label="Primaire" kind="primary" disabled={true} />
      <DsfrButton label="Secondaire" kind="secondary" disabled={true} />
      <DsfrButton label="Tertiaire" kind="tertiary" disabled={true} />
      <DsfrButton label="Tertiaire sans bordure" kind="tertiary-no-outline" disabled={true} />
    </div>
  {/snippet}
</Story>

<Story
  name="Icône à gauche"
  play={async ({ canvasElement, step }) => {
    const buttons = canvasElement.querySelectorAll(".fr-btn");

    await step("Chaque bouton a l'icône et la position gauche", async () => {
      for (const button of buttons) {
        await expect(button.classList.contains("fr-icon-checkbox-line")).toBe(true);
        await expect(button.classList.contains("fr-btn--icon-left")).toBe(true);
      }
    });
  }}
>
  {#snippet template(args: Args)}
    <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
      <DsfrButton
        label={args.label}
        kind="primary"
        hasIcon={true}
        icon="checkbox-line"
        iconPlace="left"
      />
      <DsfrButton
        label={args.label}
        kind="secondary"
        hasIcon={true}
        icon="checkbox-line"
        iconPlace="left"
      />
      <DsfrButton
        label={args.label}
        kind="tertiary"
        hasIcon={true}
        icon="checkbox-line"
        iconPlace="left"
      />
      <DsfrButton
        label={args.label}
        kind="tertiary-no-outline"
        hasIcon={true}
        icon="checkbox-line"
        iconPlace="left"
      />
    </div>
  {/snippet}
</Story>

<Story
  name="Icône à droite"
  play={async ({ canvasElement, step }) => {
    const buttons = canvasElement.querySelectorAll(".fr-btn");

    await step("Chaque bouton a l'icône et la position droite", async () => {
      for (const button of buttons) {
        await expect(button.classList.contains("fr-icon-checkbox-line")).toBe(true);
        await expect(button.classList.contains("fr-btn--icon-right")).toBe(true);
      }
    });
  }}
>
  {#snippet template(args: Args)}
    <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
      <DsfrButton
        label={args.label}
        kind="primary"
        hasIcon={true}
        icon="checkbox-line"
        iconPlace="right"
      />
      <DsfrButton
        label={args.label}
        kind="secondary"
        hasIcon={true}
        icon="checkbox-line"
        iconPlace="right"
      />
      <DsfrButton
        label={args.label}
        kind="tertiary"
        hasIcon={true}
        icon="checkbox-line"
        iconPlace="right"
      />
      <DsfrButton
        label={args.label}
        kind="tertiary-no-outline"
        hasIcon={true}
        icon="checkbox-line"
        iconPlace="right"
      />
    </div>
  {/snippet}
</Story>

<Story
  name="Icône seule"
  play={async ({ canvasElement, step }) => {
    const buttons = canvasElement.querySelectorAll(".fr-btn");

    await step("Chaque bouton a l'icône sans position gauche ni droite", async () => {
      for (const button of buttons) {
        await expect(button.classList.contains("fr-icon-checkbox-line")).toBe(true);
        await expect(button.classList.contains("fr-btn--icon-left")).toBe(false);
        await expect(button.classList.contains("fr-btn--icon-right")).toBe(false);
      }
    });
  }}
>
  {#snippet template(args: Args)}
    <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
      <DsfrButton
        label={args.label}
        kind="primary"
        hasIcon={true}
        icon="checkbox-line"
        iconPlace="only"
      />
      <DsfrButton
        label={args.label}
        kind="secondary"
        hasIcon={true}
        icon="checkbox-line"
        iconPlace="only"
      />
      <DsfrButton
        label={args.label}
        kind="tertiary"
        hasIcon={true}
        icon="checkbox-line"
        iconPlace="only"
      />
      <DsfrButton
        label={args.label}
        kind="tertiary-no-outline"
        hasIcon={true}
        icon="checkbox-line"
        iconPlace="only"
      />
    </div>
  {/snippet}
</Story>

<Story name="Tailles">
  {#snippet template(args: Args)}
    <div style="display: flex; gap: 1rem; flex-wrap: wrap; align-items: center;">
      <DsfrButton label={args.label} size="sm" />
      <DsfrButton label={args.label} size="md" />
      <DsfrButton label={args.label} size="lg" />
    </div>
  {/snippet}
</Story>

<Story name="Fermer" args={{ label: "Fermer", preset: "close" }} />

<Story name="Affichage" args={{ label: "Paramètres d'affichage", preset: "display" }} />

<Story
  name="Contact"
  args={{
    label: "Contact",
    markup: "a",
    href: "[URL - à modifier]",
    preset: "team",
  }}
/>

<Story
  name="Espace recruteur"
  args={{
    label: "Espace recruteur",
    markup: "a",
    href: "[URL - à modifier]",
    preset: "briefcase",
  }}
/>

<Story
  name="Espace particulier"
  args={{
    label: "Espace particulier",
    markup: "a",
    href: "[URL - à modifier]",
    preset: "account",
  }}
/>

<Story name="Centered" args={{ centered: true }} />

<Story
  name="Inversé (Primaire)"
  args={{ ...buttonArgs, kind: "inverted-primary" }}
  globals={{
    backgrounds: { value: "blueFranceLab" },
  }}
/>

<Story
  name="Inversé (Secondaire)"
  args={{ ...buttonArgs, kind: "inverted-secondary" }}
  globals={{
    backgrounds: { value: "blueFranceLab" },
  }}
/>

<Story
  name="Inversé (Tertiaire)"
  args={{ ...buttonArgs, kind: "inverted-tertiary" }}
  globals={{
    backgrounds: { value: "blueFranceLab" },
  }}
/>

<Story
  name="Inversé (Tertiaire sans bordure)"
  args={{ ...buttonArgs, kind: "inverted-tertiary-no-outline" }}
  globals={{
    backgrounds: { value: "blueFranceLab" },
  }}
/>
