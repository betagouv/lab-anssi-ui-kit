<script module lang="ts">
  import { defineMeta } from "@storybook/addon-svelte-csf";
  import { expect, userEvent, waitFor } from "storybook/test";
  import { type ComponentProps } from "svelte";

  import DsfrTooltip from "$lib/dsfr/DsfrTooltip.svelte";

  import DsfrButton from "$lib/dsfr/DsfrButton.svelte";
  import DsfrLink from "$lib/dsfr/DsfrLink.svelte";

  const { Story } = defineMeta({
    title: "Composants/DSFR/Tooltip",
    component: DsfrTooltip,
    argTypes: {
      id: {
        control: "text",
        description: "Identifiant de l'infobulle",
        type: {
          value: "string",
          required: true,
        },
      },
      content: {
        control: "text",
        description: "Contenu texte de l'infobulle",
      },
      type: {
        control: {
          type: "select",
        },
        description:
          "Type de déclenchement<br>Valeurs :<br>- hover : Information contextuelle (survol/focus)<br>- click : Infobulle (clic/focus)",
        options: ["hover", "click"],
      },
      slotDefault: {
        name: "default",
        description: "Élément déclencheur de l'infobulle (élément focusable)",
        control: false,
        table: { category: "Slots" },
      },
    },
    args: {
      content: "lorem ipsum dolor sit amet consectetur adipiscing elit",
      type: "hover",
      id: "tooltip-1",
    },
    parameters: {
      docs: {
        description: {
          component:
            "[Voir la documentation du composant](https://www.systeme-de-design.gouv.fr/version-courante/fr/composants/infobulle)",
        },
      },
    },
    render: template,
  });

  type Args = ComponentProps<DsfrTooltip>;
</script>

{#snippet template(args: Args)}
  <dsfr-tooltip content={args.content} id={args.id} type={args.type}>
    {#if args.type === "click"}
      <DsfrButton label="infobulle" preset="tooltip" />
    {:else}
      <DsfrButton label="Information contextuelle" />
    {/if}
  </dsfr-tooltip>
{/snippet}

<Story
  name="Par défaut"
  play={async ({ args, canvasElement, step }) => {
    const el = canvasElement.querySelector("dsfr-tooltip");
    const shadow = el?.shadowRoot;

    await step("Le tooltip a le rôle et le contenu attendus", async () => {
      const tooltip = shadow?.querySelector(".fr-tooltip");

      await expect(tooltip?.getAttribute("role")).toBe("tooltip");
      await expect(tooltip?.textContent?.trim()).toBe(args.content);
      await expect(el?.querySelector("button")?.getAttribute("aria-describedby")).toBe(
        `${args.id}-description`,
      );
      await expect(el?.querySelector("span[hidden]")?.textContent).toBe(args.content);
    });

    await step("Le tooltip n'est pas affiché par défaut", async () => {
      const tooltip = shadow?.querySelector(".fr-tooltip");

      await expect(tooltip?.classList.contains("fr-tooltip--shown")).toBe(false);
    });
  }}
/>

<Story name="Infobulle (clic)" args={{ type: "click", id: "tooltip-click" }}>
  {#snippet template(args: Args)}
    <dsfr-tooltip content={args.content} id={args.id} type="click">
      <DsfrButton label="infobulle" preset="tooltip" />
    </dsfr-tooltip>
  {/snippet}
</Story>

<Story name="Information contextuelle (survol)" args={{ type: "hover", id: "tooltip-hover" }}>
  {#snippet template(args: Args)}
    <dsfr-tooltip content={args.content} id={args.id} type="hover">
      <DsfrLink href="#" label="infobulle au survol" />
    </dsfr-tooltip>
  {/snippet}
</Story>

<Story
  name="Composant Svelte"
  args={{ id: "tooltip-svelte" }}
  play={async ({ args, canvasElement }) => {
    const trigger = canvasElement.querySelector<HTMLButtonElement>(".fr-tooltip-trigger button")!;
    const tooltip = canvasElement.querySelector<HTMLElement>('[role="tooltip"]')!;
    const outside = canvasElement.querySelector<HTMLButtonElement>("#tooltip-outside")!;

    await waitFor(() =>
      expect(trigger).toHaveAttribute("aria-describedby", `description-existante ${args.id}`),
    );
    await userEvent.click(trigger);
    await expect(tooltip).toHaveClass("fr-tooltip--shown");
    await waitFor(() => expect(tooltip.style.transform).toContain("translateX("));

    outside.click();
    await waitFor(() => expect(tooltip).not.toHaveClass("fr-tooltip--shown"));

    await userEvent.unhover(trigger);
    await userEvent.hover(trigger);
    await expect(tooltip).toHaveClass("fr-tooltip--shown");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(tooltip).not.toHaveClass("fr-tooltip--shown"));
  }}
>
  {#snippet template(args: Args)}
    <p id="description-existante">Description existante</p>
    <DsfrTooltip {...args}>
      <DsfrButton label="Information contextuelle" aria-describedby="description-existante" />
    </DsfrTooltip>
    <button id="tooltip-outside" type="button">Autre bouton</button>
  {/snippet}
</Story>
