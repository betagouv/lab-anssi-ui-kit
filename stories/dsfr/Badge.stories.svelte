<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect } from "storybook/test";
  import { type ComponentProps } from "svelte";

  import {
    badgeArgs,
    badgeArgTypes,
  } from "@gouvfr/dsfr/src/dsfr/component/badge/template/stories/badge-arg-types.js";

  import DsfrBadge from "$lib/dsfr/DsfrBadge.svelte";
  import webComponentSourceCode from "../utilitaires/webComponentSource.js";

  const { Story } = defineMeta({
    title: "Composants/DSFR/Badge",
    component: DsfrBadge,
    tags: ["Avec slots"],
    argTypes: {
      ...badgeArgTypes,
      slotDefault: {
        name: "default",
        description: "Contenu du badge (remplace la prop `label`)",
        control: false,
        table: { category: "Slots" },
      },
    },
    args: badgeArgs,
    parameters: {
      docs: {
        description: {
          component:
            "Le composant badge permet de mettre en avant une information de type “statut” ou “état” sur un élément du site.<br/>[Voir la documentation du composant sur le site du DSFR.](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/badge)",
        },
        source: {
          transform: webComponentSourceCode("dsfr-badge"),
        },
      },
    },
    render: template,
  });

  type Args = ComponentProps<DsfrBadge>;
</script>

{#snippet template(args: Args)}
  <DsfrBadge
    label={args.label}
    accent={args.accent}
    ellipsis={args.ellipsis || undefined}
    hasIcon={args.hasIcon || undefined}
    hasNoIcon={args.hasNoIcon || undefined}
    icon={args.icon}
    size={args.size}
    status={args.status}
    type={args.type}
  ></DsfrBadge>
{/snippet}

<Story
  name="Par défaut"
  play={async ({ args, canvasElement, step }) => {
    const el = canvasElement.querySelector("p.fr-badge");

    await step("Le badge est rendu avec la classe fr-badge", async () => {
      const badge = el;

      await expect(badge).toBeTruthy();
    });

    await step("Le badge affiche le bon libellé", async () => {
      const badge = el;

      await expect(badge?.textContent?.trim()).toBe(args.label);
    });
  }}
/>

<Story
  name="Taille SM"
  args={{
    size: "sm",
  }}
/>

<Story
  name="Statuts"
  args={{
    label: badgeArgs.label,
  }}
  play={async ({ canvasElement, step }) => {
    const badges = canvasElement.querySelectorAll("p.fr-badge");

    await step("Chaque badge a la classe de statut correspondante", async () => {
      const statuses = ["success", "warning", "error", "info", "new"];

      for (let i = 0; i < statuses.length; i++) {
        const badge = badges[i];

        await expect(badge?.classList.contains(`fr-badge--${statuses[i]}`)).toBe(true);
      }
    });
  }}
>
  {#snippet template(args: Args)}
    <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
      <DsfrBadge label={args.label} type="status" status="success"></DsfrBadge>
      <DsfrBadge label={args.label} type="status" status="warning"></DsfrBadge>
      <DsfrBadge label={args.label} type="status" status="error"></DsfrBadge>
      <DsfrBadge label={args.label} type="status" status="info"></DsfrBadge>
      <DsfrBadge label={args.label} type="status" status="new"></DsfrBadge>
    </div>
  {/snippet}
</Story>

<Story
  name="Statut sans icône"
  args={{
    label: badgeArgs.label,
  }}
>
  {#snippet template(args: Args)}
    <div style="display: flex; gap: 1rem; flex-wrap: wrap;">
      <DsfrBadge label={args.label} type="status" status="success" hasNoIcon></DsfrBadge>
      <DsfrBadge label={args.label} type="status" status="warning" hasNoIcon></DsfrBadge>
      <DsfrBadge label={args.label} type="status" status="error" hasNoIcon></DsfrBadge>
      <DsfrBadge label={args.label} type="status" status="info" hasNoIcon></DsfrBadge>
      <DsfrBadge label={args.label} type="status" status="new" hasNoIcon></DsfrBadge>
    </div>
  {/snippet}
</Story>

<Story
  name="Accent"
  args={{
    type: "accent",
    accent: "green-menthe",
  }}
/>

<Story
  name="Ellipsis"
  args={{
    ellipsis: true,
    label:
      "Label très long qui sera tronqué lorem ipsum dolor sit amet consectetur adipiscing elit ut aliquam purus sit amet luctus",
  }}
  play={async ({ args, canvasElement, step }) => {
    const el = canvasElement.querySelector("p.fr-badge");

    await step(
      "Le badge contient un span avec la classe fr-ellipsis et le bon contenu",
      async () => {
        const ellipsis = el?.querySelector(".fr-ellipsis");

        await expect(ellipsis).toBeTruthy();
        await expect(ellipsis?.textContent?.trim()).toBe(args.label);
      },
    );
  }}
/>

<Story name="Avec usage du slot par défaut">
  {#snippet template(args: Args)}
    <DsfrBadge
      accent={args.accent}
      ellipsis={args.ellipsis || undefined}
      hasIcon={args.hasIcon || undefined}
      hasNoIcon={args.hasNoIcon || undefined}
      icon={args.icon}
      size={args.size}
      status={args.status}
      type={args.type}
    >
      <strong>{args.label} (slot)</strong>
    </DsfrBadge>
  {/snippet}
</Story>
